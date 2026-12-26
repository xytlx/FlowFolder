import {lx,lxInstall,inputError} from '../src/locale.js';
import {openProject,review,archive,summary,validPart,sections,parse,refreshSections} from '../src/flow.mjs';
import {maxZip,unzip} from '../src/archive.mjs';
import {examples} from '../src/examples.mjs';
import {icon} from './icons.mjs';

const $=id=>document.getElementById(id);
const dlg=$('modal'), body=$('body'), actions=$('buttons');
let current=null, filter='',page=0,selected=new Set(),extra=[],history=[],demo=false;
let timer, busy=false, dark=matchMedia('(prefers-color-scheme:dark)').matches;
const per=12;
const colors=['#486cd9','#8958c1','#118367','#ae7221','#b64672','#297399','#637088'];
const triggers=()=>({push:lx("Push","推送代码"),pull_request:lx("Pull request","合并请求"),workflow_dispatch:lx("Manual","手动运行"),workflow_call:lx("Called by another workflow","被其他任务调用"),schedule:lx("Schedule","定时"),workflow_run:lx("After a workflow","其他任务完成"),issues:lx("Issue update","议题变动"),release:lx("Release","发布版本"),issue_comment:lx("New comment","新增评论"),pull_request_target:lx("Pull request update","合并请求更新")});
const unique=a=>[...new Set(a)];
function el(tag,text,cls,parent=body){
 const n=document.createElement(tag);
 if(text!=null)n.textContent=text;
 if(cls)n.className=cls;
 parent.append(n);return n;
}
function svg(n,name){
 const span=document.createElement('span');
 span.innerHTML=icon(name);
 n.prepend(span.firstChild);return n;
}
function button(parent,text,cls,fn,id){
 const b=el('button',text,cls,parent);b.onclick=fn;if(id)b.id=id;return b;
}
function paint(node,name){
 node.style.setProperty('--color',colors[sections.indexOf(name)]||'#6573ce');
}
function showTheme(){
 document.documentElement.dataset.theme=dark?'dark':'light';
 $('theme').innerHTML=icon(dark?'sun':'moon');
 $('theme').title=dark?lx("Use light theme","切换到浅色"):lx("Use dark theme","切换到深色");
 $('theme').setAttribute('aria-label',$('theme').title);
}
lxInstall(()=>{
 refreshSections();
 showTheme();
 notice();
 if(current){
   for(const row of current.rows)for(const side of row.sides) {
     if(side.meta.errors.length)side.meta=parse(side.data,side.name);
   }
   render();
 }
});
$('theme').onclick=()=>{dark=!dark;showTheme()};showTheme();

function notice(msg='',error=false){
 clearTimeout(timer);$('notice').textContent=msg;$('notice').className=error?'error':'';
 if(msg&&!busy)timer=setTimeout(()=>notice(),error?10000:3800);
}
function message(e){
 const s=String(e.message||'');
 return e.flowFolderInput?s:lx("Could not read these files. Check the input or select the workflow files directly.","无法处理这些文件。请检查文件是否完整，或直接多选工作流文件。");
}
function close(){if(!busy)dlg.close()}
$('close').onclick=close;
dlg.oncancel=e=>{if(busy)e.preventDefault()};
function modal(title,done=lx("Close","关闭")){
 body.replaceChildren();actions.replaceChildren();$('dialogError').textContent='';
 $('modalTitle').textContent=title;
 if(done)button(actions,done,'outline',close);
 dlg.showModal();body.scrollTop=0;
}
const error=s=>{$('dialogError').textContent=s};
function inputField(id,label,value){
 el('label',label).htmlFor=id;
 const n=el('input');n.id=id;n.value=value;n.autocomplete='off';n.spellcheck=false;return n;
}
function save(data,file,type){
 const a=document.createElement('a');
 const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));
 a.download=file;a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),45000);
}
const folderNames=()=>unique([...current.rows.map(r=>r.group),...extra]);
const counts=()=>current.rows.filter(r=>r.issues.length).length;
const events=r=>r.meta.events.map(k=>Object.hasOwn(triggers(),k)?triggers()[k]:k).join(lx(', ','、'))||lx("Unknown","未识别");
function matches(r){
 const s=$('query').value.toLowerCase().trim();
 return (!filter||(filter==='!'?r.issues.length:r.group===filter))&&
 [r.target,r.meta.title,r.group,events(r),...r.meta.events].some(f=>f.toLowerCase().includes(s));
}
const visible=()=>current.rows.filter(matches);
function applyFilter(value){
 filter=value;page=0;selected.clear();$('query').value='';render();
}
function controls(){
 const list=visible();
 $('checkAll').checked=!!list.length&&list.every(r=>selected.has(r.id));
 $('checkAll').indeterminate=selected.size>0&&!$('checkAll').checked;
 $('checkAll').disabled=!list.length;
 $('move').disabled=!selected.size;
 $('picked').textContent=selected.size?lx("Selected ","已选择 ")+selected.size+lx(" items"," 项"):lx("Showing ","共 ")+list.length+lx(" items"," 项");
 $('move').lastElementChild.textContent=selected.size?lx("Move ","移动 ")+selected.size+lx(" items"," 项"):lx("Move to group","移动分组");
 $('deselect').hidden=!selected.size;
}
function table(){
 const list=visible();
 const num=Math.ceil(list.length/per);
 page=Math.max(0,Math.min(page,num-1));
 $('rows').replaceChildren();
 $('total').textContent=lx("Workflow (","任务名称 (")+list.length+')';
 $('empty').hidden=!!list.length;
 for(const r of list.slice(page*per,(page+1)*per)){
   const row=el('div',null,'task grid',$('rows'));
   const c=el('input',null,null,row);c.type='checkbox';c.checked=selected.has(r.id);c.setAttribute('aria-label',lx("Select ","选择 ")+r.target);
   c.onchange=()=>{if(c.checked)selected.add(r.id);else selected.delete(r.id);controls()};
   const b=button(row,r.meta.title,'title',()=>details(r));
   b.setAttribute('aria-haspopup','dialog');
   el('small',r.target,null,b);
   el('span',events(r),'events',row);
   const g=svg(button(row,r.group,'group',()=>groupDialog([r])),'folder');
   g.title=lx("Move to a different group","移动到其他分组");g.setAttribute('aria-label',lx("Change the group for ","更改 ")+r.target+lx(". Current group is "," 的分组，当前为")+r.group);paint(g,r.group);
   const bad=!!r.issues.length;
   const btn=svg(button(row,bad?lx("Review","核对"):r.changed?lx("Chosen","已选"):lx("OK","通过"),'status'+(bad?' bad':''),()=>details(r)),bad?'alert':'ok');
   btn.title=r.issues.join('\n')||lx("Basic checks passed. View details.","通过基础检查，点击查看详情");
   btn.setAttribute('aria-label',r.target+' · '+btn.textContent);
 }
 $('page').textContent=(page+1)+' / '+num;
 $('pager').hidden=num<=1;
 $('prev').disabled=!page;$('next').disabled=page>=num-1;
 controls();
}
function render(){
 const n=review(current),names=folderNames();
 if((filter==='!'&&!n)||(filter&&filter!=='!'&&!names.includes(filter)))filter='';
 $('project').textContent=current.label;
 $('stats').textContent=current.rows.length+lx(" workflows · "," 个任务　·　")+unique(current.rows.map(r=>r.group)).length+lx(" groups · "," 个分组　·　")+(n?n+lx(" to review"," 项需核对"):lx("Basic checks passed","基础检查通过"));
 $('warning').textContent=lx("Review ","还有 ")+n+lx(" workflows before export. Select each name for details."," 个任务需要确认。点任务名称查看原因，处理后才能导出。");
 $('alert').hidden=!n;
 $('export').disabled=n>0;
 $('undo').disabled=!history.length;
 $('all').lastElementChild.textContent=current.rows.length;
 $('all').setAttribute('aria-pressed',filter==='');
 $('folders').replaceChildren();
 for(const name of names){
   const f=svg(button($('folders'),name,'filter',()=>applyFilter(name)),'folder');
   paint(f,name);
   f.setAttribute('aria-pressed',filter===name);
   el('span',current.rows.filter(r=>r.group===name).length,null,f);
 }
 table();
}
function store(){
 history.push({rows:current.rows.map(r=>[r.group,r.target,r.choice]),extra:extra.slice()});
 if(history.length>40)history.shift();
}
function changed(msg){
 close();selected.clear();page=0;filter='';$('query').value='';render();notice(msg);
}
$('undo').onclick=()=>{
 const old=history.pop();if(!old)return;
 current.rows.forEach((r,i)=>{[r.group,r.target,r.choice]=old.rows[i]});
 extra=old.extra;changed(lx("Last change undone.","已撤销上一步。"));
};
$('query').oninput=()=>{page=0;selected.clear();table()};
$('all').onclick=$('reset').onclick=()=>applyFilter('');
$('issues').onclick=()=>applyFilter('!');
$('checkAll').onchange=e=>{selected=new Set(e.target.checked?visible().map(r=>r.id):[]);table()};
$('deselect').onclick=()=>{selected.clear();table()};
$('next').onclick=()=>{page++;table()};
$('prev').onclick=()=>{page--;table()};
function groupDialog(rows){
 modal(rows.length?lx("Move to group","移动到分组"):lx("New group","新建分组"),lx("Cancel","取消"));
 if(rows.length){
   el('p',rows.length===1?rows[0].target:lx("Selected ","已选择 ")+rows.length+lx(" workflows"," 个任务"));
   el('label',lx("Existing group","已有分组")).htmlFor='existing';
   const sel=el('select');sel.id='existing';
   for(const n of unique([...folderNames(),...sections]))sel.add(new Option(n,n));
   sel.value=rows[0].group;
 }
 const field=inputField('folderName',rows.length?lx("Or enter a new group","或输入新分组名称"):lx("Group name","分组名称"),'');
 field.placeholder=lx("For example, Desktop","例如，Windows 版");
 el('p',rows.length?lx("A new group name overrides the selection. Filenames stay the same.","填写新名称时，以新名称为准。任务文件名不变。"):lx("Create a group, then use Move to group. Empty groups are excluded from exports.","先建分组，再通过“移动分组”放入任务。空分组不导出。"));
 function apply(){
   const g=field.value.trim()||$('existing')?.value;
   if(!validPart(g)||g.length>60||g==='!')return error(lx("Use 1–60 characters without slashes, reserved names or special symbols.","请填写 1 至 60 个字符，避免斜杠、保留名或特殊符号。"));
   const same=folderNames().find(s=>s.normalize('NFC').toUpperCase()===g.normalize('NFC').toUpperCase());
   if(same&&(!rows.length||same!==g))return error(lx("Similar group “","已有相近分组 “")+same+lx("” found. Use the existing spelling.","”，请使用同一个名称。"));
   store();
   if(rows.length)for(const r of rows)r.group=g;else extra.push(g);
   changed(rows.length?lx("Moved to “","已移动到“")+g+lx("”. You can undo this.","”，可撤销。"):lx("Created “","已创建“")+g +lx('”.','”。'));
 }
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)apply()};
 button(actions,rows.length?lx("Move","确认移动"):lx("Create group","创建分组"),'primary',apply,'applyGroup');
 if(!rows.length)field.focus();
}
$('move').onclick=()=>groupDialog(current.rows.filter(r=>selected.has(r.id)));
$('newFolder').onclick=()=>groupDialog([]);
function previewSide(side,title,open=false){
 const d=el('details');d.open=open;el('summary',title,null,d);
 try{
  const src=new TextDecoder('utf-8',{fatal:true}).decode(side.data);
  const pre=el('pre',src,null,d);pre.tabIndex=0;
 }catch{el('p',lx("Unable to display this file as UTF-8. Check its encoding.","无法按 UTF-8 显示。请检查文件编码。"),null,d)}
}
function details(r){
 modal(lx("Workflow details","任务详情"));
 el('h3',r.meta.title);
 el('p',lx("File · ","文件　")+r.target);
 el('p',lx("Triggers · ","触发　")+events(r)+'　·　'+r.meta.jobs+lx(" jobs"," 个作业"));
 el('p',lx("Group · ","分组　")+r.group);
 if(r.meta.refs.length)el('p',lx("Local calls · ","本地调用　")+r.meta.refs.join(lx(', ','、')));
 if(r.meta.watches.length)el('p',lx("Watches · ","监听任务　")+r.meta.watches.join(lx(', ','、')));
 const inbound=current.rows.filter(x=>x.meta.refs.includes(r.target));
 if(inbound.length)el('p',lx("Called by · ","被以下任务调用　")+inbound.map(x=>x.target).join(lx(', ','、')));
 for(const problem of r.issues)el('p',problem,'problem');
 if(r.diverged){
    el('h3',lx("Compare versions","核对两个版本"));
    el('p',lx("Expand the files below and choose a version. Both originals stay in the backup.","打开下方内容对照，再选要导出的版本。原始副本都会留在备份中。"));
    for(const [idx,s] of r.sides.entries()){
      const label=s.role==='flat'?lx("GitHub copy","GitHub 版"):lx("Grouped copy","分组版");
      const tag=s.hash===r.base?lx("Unchanged","与上次一致"):lx("Modified","已修改");
      previewSide(s,label+' · '+tag+lx(" · Show contents"," · 展开内容"));
      const b=button(body,lx("Use ","采用")+label,'outline selectSide',()=>{
        store();r.choice=idx;changed(lx("Selected ","已采用")+label+lx(". We will check again before export.","，导出前会再次核对。"));
      });
      b.dataset.side=s.role;b.setAttribute('aria-pressed',r.choice===idx);
    }
 }else{
    if(!r.fixed){
     const field=inputField('filename',lx("Name of the exported copy","导出文件名（仅影响副本）"),r.target);
     el('p',lx("Keep .yml or .yaml. External references will not change automatically.","请保留 .yml 或 .yaml 后缀。外部引用不会自动更改。"));
     const apply=()=>{
      const name=field.value.trim();
      if(!validPart(name)||!/^.+\.ya?ml$/.test(name))return error(lx("Enter a valid filename such as web-test.yml.","请填写有效的文件名，例如 web-test.yml。"));
      if(current.rows.some(x=>x!==r&&x.target.normalize('NFC').toUpperCase()===name.normalize('NFC').toUpperCase()))return error(lx("This name is taken. Choose another.","这个文件名已经被使用，请换一个。"));
      store();r.target=name;changed(lx("Export name updated. Original kept.","已设置导出文件名，原件不变。"));
     };
     field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)apply()};
     button(actions,lx("Apply name","应用文件名"),'primary',apply,'applyName');
    }
    el('h3',lx("Export locations","导出位置"));
    el('p',lx("GitHub copy · .github/workflows/","GitHub 版　.github/workflows/")+r.target);
    el('p',lx("Grouped copy · FlowFolder/groups/","分组版　FlowFolder/groups/")+r.group+'/'+r.target);
    if(r.changed)el('p',lx("Both copies agree and differ from the previous record.","两侧内容一致，和上次记录相比已有更新。"));
    const s=r.sides[0];
    previewSide(s,lx("View source · ","查看原文 · ")+s.path);
 }
}
$('list').onclick=()=>{
 save('\uFEFF'+summary(current),lx("FlowFolder-list.md","FlowFolder-清单.md"),'text/markdown;charset=utf-8');
 notice(lx("List download requested.","已请求保存分组和文件名清单。"));
};
$('export').onclick=()=>{
 if(review(current))return render();
 modal(lx("Export ZIP","导出整理包"),lx("Cancel","取消"));
 el('p',lx("Save copies of ","将导出 ")+current.rows.length+lx(" workflows. Extract the ZIP first. Your project stays intact."," 个工作流的副本。下载后请先解压，原项目保持不变。"));
 if(demo)el('p',lx("Practice data. Keep this example out of real projects.","这是练习数据，仅用于体验，请勿提交到真实项目。"),'problem');
 el('h3',lx("Grouped copies","按分组查看"));
 el('p',lx("project/FlowFolder/groups holds your groups. The map records their locations.","project/FlowFolder/groups　按照你选的分组存放，清单记录对应关系。"));
 el('h3',lx("GitHub layout","供 GitHub 读取"));
 el('p',lx("project/.github/workflows holds every file at one level. Review before committing. Nothing syncs automatically.","project/.github/workflows　所有工作流放在同一层。提交前请先人工检查，不会自动同步到 GitHub。"));
 el('h3',lx("Restore originals","恢复整理前的版本"));
 el('p',lx("Extract Originals.zip to an empty folder. Loose files use numbered subfolders. Keep the original backup.","恢复原件.zip　解压到空文件夹即可查看本次导入前的工作流。零散文件按编号保存。请保留最初的备份。"));
 el('p',lx("Includes full workflow text. Check for secrets before sharing. Reopen this ZIP to continue.","压缩包内含工作流全文，请先确认没有需要保密的配置。下次可直接重新打开下载的 ZIP。"),'problem');
 const b=button(actions,lx("Download ZIP","下载 ZIP"),'primary',async()=>{
    b.disabled=true;busy=true;b.textContent=lx("Packing…","正在打包…");
    try{
       const data=await archive(current);
       save(data,'FlowFolder-'+(demo?lx("Example-","示例-"):'')+Date.now()+'.zip');dlg.close();
       notice(lx("Look for the ZIP in your browser downloads.","已请求下载整理包。可在浏览器的下载列表中找到 ZIP 文件。"));
    }catch(e){error(message(e))}
    finally{busy=false;b.disabled=false;b.textContent=lx("Download ZIP","下载 ZIP")}
 },'build');
};
$('home').onclick=()=>{
 if(busy)return;
 $('board').hidden=true;$('start').hidden=false;$('resume').hidden=false;notice();
 $('choose').focus();
};
function enter(){
 $('start').hidden=true;$('board').hidden=false;notice();render();
 $('project').focus({preventScroll:true});window.scrollTo(0,0);
}
$('resume').onclick=enter;
async function load(loader,options={},practice=false){
 if(busy||dlg.open)return;
 busy=true;notice(lx("Reading workflows locally…","正在本机读取任务…"));
 try{
   const result=await openProject(await loader(),{...options,demo:practice});
   current=result;filter='';page=0;selected.clear();history=[];extra=[];demo=result.demo;
   $('query').value='';enter();
 }catch(e){busy=false;notice(message(e),true)}
 finally{busy=false}
}
$('sample').onclick=()=>load(()=>examples(false),{loose:true,label:lx("Example · Starbridge","示例 · 星桥应用")},true);
$('conflict').onclick=()=>load(()=>examples(true),{loose:true,label:lx("Example · Duplicate names","示例 · 同名文件")},true);
function fileItem(file,path=file.webkitRelativePath||file.name){
 return {path,size:file.size,read:async()=>new Uint8Array(await file.arrayBuffer())};
}
async function fromFiles(items,folder=false){
 if(!items.length)return notice(lx("The folder is empty or inaccessible.","文件夹为空，或浏览器未读取到文件。"),true);
 const zip=items.find(s=>/\.zip$/i.test(s.path));
 if(!folder&&zip){
  if(items.length!==1)return notice(lx("Open one ZIP file at a time.","一次请只打开一个 ZIP 文件。"),true);
  return load(async()=>{
   if(zip.size>maxZip)throw inputError(lx("ZIP exceeds 128 MB. Extract it first, then choose the project folder.","压缩包超过 128 MB。请解压后选择项目文件夹。"));
   return unzip(await zip.read());
  },{label:zip.path.split('/').at(-1).slice(0,-4)});
 }
 return load(()=>items,{loose:!folder,label:folder?items[0].path.split('/')[0]:lx("Selected workflows","已选工作流")});
}
for(const [id,target] of [['choose','folder'],['pick','files']]){
 $(id).onclick=()=>{if(!busy)$(target).click()};
 $(target).onchange=async e=>{
   const files=Array.from(e.target.files,f=>fileItem(f));e.target.value='';
   await fromFiles(files,target==='folder');
 };
}
async function droppedFolder(root){
 const result=[];
 async function visit(entry,base,depth){
   if(depth>6)return;
   if(entry.isFile){
     if(!/\.ya?ml$|^map\.json$/i.test(entry.name))return;
     const f=await new Promise((resolve,reject)=>entry.file(resolve,reject));
     result.push(fileItem(f,base+entry.name));
     return;
   }
   if(!entry.isDirectory)return;
   const reader=entry.createReader();
   for(;;){
     const children=await new Promise((resolve,reject)=>reader.readEntries(resolve,reject));
     if(!children.length)break;
     for(const child of children){
       if(!depth&&entry.name!=='workflows'&&!['.github','FlowFolder'].includes(child.name))continue;
       if(entry.name==='.github'&&child.name!=='workflows')continue;
       if(entry.name==='FlowFolder'&&depth===1&&!['groups','map.json'].includes(child.name))continue;
       await visit(child,base+entry.name+'/',depth+1);
     }
   }
 }
 await visit(root,'',0);return result;
}
document.addEventListener('dragover',e=>{
 e.preventDefault();if(!$('start').hidden)document.body.classList.add('drag');
});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('drag')});
document.addEventListener('drop',async e=>{
 e.preventDefault();document.body.classList.remove('drag');
 if(dlg.open||busy)return;
 if($('start').hidden)return notice(lx("Return home before choosing another project.","请先返回首页，再选择另一个项目。"),true);
 const entries=Array.from(e.dataTransfer.items,s=>s.webkitGetAsEntry?.()).filter(Boolean);
 try{
   if(entries.some(entry=>entry.isDirectory)){
     if(entries.length!==1)return notice(lx("Choose one project folder at a time.","一次请选择一个项目文件夹。"),true);
     await fromFiles(await droppedFolder(entries[0]),true);
   }else await fromFiles(Array.from(e.dataTransfer.files,f=>fileItem(f)));
 }catch{notice(lx("Cannot read the dropped folder. Try Choose a folder.","无法读取拖入的文件夹，请点击“选择项目文件夹”。"),true)}
});
$('help').onclick=()=>{
 modal(lx("Help","使用帮助"));
 for(const [h,p] of [
  [lx("1. Open a project","1. 选择项目"),lx("Try an example, open a source ZIP, choose a folder containing .github/workflows or select individual .yml and .yaml files. Keep your original project.","先用示例练习，或打开 GitHub 下载的源码 ZIP，或选含有 .github/workflows 的项目文件夹。也可多选 .yml 或 .yaml 文件。不要只选分组版去替换原项目。")],
  [lx("2. Organize workflows","2. 调整分组"),lx("The suggested groups use filenames, names and triggers. Choose a group to move one workflow, or select several to move them together. Undo reverses a change. Empty groups are skipped.","自动分组主要参考文件名、任务名称和触发条件。点分组名称移动任务。多选后可批量移动，点“撤销”可回退。空分组不会导出。")],
  [lx("3. Save a copy","3. 下载副本"),lx("The ZIP contains originals, grouped copies and a flat layout. Reopen the ZIP or the extracted project folder later. Review differences after editing a copy.","导出整理包会保留原件、分组版和 GitHub 版。以后可重新导入 ZIP 或解压后的 project 文件夹。修改一侧后需重新核对。")],
  [lx("Why does a row need review?","遇到“核对”怎么办？"),lx("Choose the name for details. Rename copies of loose files if they collide. Keep names inside projects. For missing references, open the full project. Correct invalid workflow settings before reopening.","点任务名看原因。单独导入的同名文件可给副本改名。项目内的任务保留原文件名。缺少引用时请导入完整项目。配置有误时请先在原文件中修正再打开。")],
  [lx("Can I commit the results?","我可以放心提交吗？"),lx("This tool checks common issues only. Review differences and trust the workflows before committing. Local group names have no effect on the GitHub website.","程序不检查所有语法和外部引用，也不保证运行成功。仅在信任工作流并检查差异后才考虑提交。按用途分组不会改变 GitHub 网站的展示。")],
  [lx("Limits","处理范围"),lx("UTF-8, 512 KB per workflow, up to 300 workflows and 12 MB in total. Standard unencrypted ZIP files up to 128 MB. Export before closing the tab or opening another project.","支持 UTF-8、单份 512 KB、最多 300 个工作流、合计 12 MB。ZIP 上限 128 MB，仅支持常规未加密 ZIP。新项目成功打开后会替换当前整理记录，关闭页面前请导出。")]
 ]){el('h3',h);el('p',p)}
};
$('about').onclick=()=>{
 modal(lx("About FlowFolder","关于 FlowFolder"));
 el('p',lx("An open-source local tool under the MIT License. It never uploads, runs or commits workflows.","本地开源工具 · MIT 许可证。工具不会上传项目、执行任务或自动提交。"));
 el('h3',lx("Open-source components","开源组件"));
 el('p',lx("Configuration parsing uses js-yaml 4.3.3. Archive tools are adapted from LXZipReed.","使用 js-yaml 4.3.3 读取配置，压缩包组件改编自 LXZipReed。"));
 const d=el('details');el('summary',lx("View licenses","查看许可证"),null,d);el('pre',licenses,null,d);
};
