import {lx,inputError} from './locale.js';
import '../vendor/js-yaml.min.js';
import {inspect} from './paths.mjs';
import {packFiles,maxFile} from './archive.mjs';

const flat='.github/workflows/', groupDir='FlowFolder/groups/', mapPath='FlowFolder/map.json';
const LIMIT=300,totalBytes=12*1024*1024;
const decoder=new TextDecoder('utf-8',{fatal:true});
const key=s=>s.normalize('NFC').toLowerCase().toUpperCase().normalize('NFC');
const yamlFile=name=>/^.+\.ya?ml$/.test(name);
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export function validPart(name){
 return typeof name==='string'&&name.length>0&&name.trim()===name&&!name.includes('/')&&key(name)!=='.GIT'&&
   inspect([{name}])[0].length===0;
}
export const sections=[];
export function refreshSections() {
 sections.splice(0,sections.length,lx("Tests","测试检查"),lx("Builds","构建打包"),lx("Deployment","发布部署"),lx("Docs","文档网站"),lx("Security","安全扫描"),lx("Maintenance","项目维护"),lx("Other","其他任务"));
}
refreshSections();
const rules=[
 [4,/\b(codeql|security|vulnerabilit\w*|audit|gosec|snyk|trivy|zizmor|govulncheck|scorecard)\b|安全|漏洞/],
 [3,/\b(docs?|documentation|wiki|pages|website|mkdocs|storybook)\b|文档|网站/],
 [2,/\b(release\w*|deploy\w*|publish\w*|production|staging|distribute|rollout)\b|部署|发布/],
 [5,/\b(issues?|triage|stale|dependabot|renovate|label\w*|sync|maintenance|cleanup|cache|prune|backport|bump|copilot|dependenc\w*)\b|维护|清理|依赖/],
 [0,/\b(tests?|testing|ci|lint\w*|checks?|format|e2e|coverage|integration|validation|verify|analysis|acceptance|tsc|typecheck)\b|测试|检查|校验/],
 [1,/\b(build\w*|compile\w*|docker|image|package|bundle|binary|make|pack)\b|编译|打包|构建/]
];
export function classify(file,title,events=[]){
 for(const str of [file.replace(/\.ya?ml$/i,''),title]){
   const s=String(str).toLowerCase().replace(/[_./-]+/g,' ');
   for(const [idx,pattern] of rules)if(pattern.test(s))return sections[idx];
 }
 if(events.includes('release'))return sections[2];
 if(events.some(x=>['issues','issue_comment','schedule'].includes(x)))return sections[5];
 return sections[6];
}
export function parse(data,name){
 const m={title:name,events:[],refs:[],watches:[],errors:[],jobs:0};
 let doc;
 try {
   const text=decoder.decode(data);
   // No custom YAML tags or executable schema. Only inspect the fields needed here.
   doc=globalThis.jsyaml.load(text,{schema:globalThis.jsyaml.FAILSAFE_SCHEMA,maxDepth:80,maxAliasCount:100});
 }catch(e){
   const at=e.mark?lx("near line ","第 ")+(e.mark.line+1)+lx(""," 行附近"):lx("encoding or format","文件编码或格式");
   m.errors.push(lx("Could not parse YAML. Check ","无法解析 YAML，请检查")+at +lx('.','。'));return m;
 }
 if(!obj(doc)||!obj(doc.jobs)||!Object.keys(doc.jobs).length){
   m.errors.push(lx("Missing or unreadable jobs. Check the file.","缺少可识别的 jobs 任务列表，请核对文件。"));return m;
 }
 if(typeof doc.name==='string'&&doc.name.trim())m.title=doc.name.trim().slice(0,512);
 const on=doc.on;
 const events=typeof on==='string'?[on]:Array.isArray(on)?on:obj(on)?Object.keys(on):[];
 if(!events.length||events.some(e=>typeof e!=='string'||!e))m.errors.push(lx("No valid on trigger found.","没有识别到触发条件 on。"));
 else m.events=events;
 const watches=on?.workflow_run?.workflows;
 if(watches!=null){
   const list=Array.isArray(watches)?watches:[watches];
   if(list.every(s=>typeof s==='string'))m.watches=list;
   else m.errors.push(lx("Check the workflow_run names.","需要核对 workflow_run 的任务名。"));
 }
 const jobs=Object.values(doc.jobs);
 m.jobs=jobs.length;
 if(jobs.length>512){m.errors.push(lx("Too many jobs to check fully.","任务过多，无法完整检查。"));return m}
 for(const job of jobs){
   if(!obj(job)){m.errors.push(lx("A job has invalid settings.","有任务没有有效配置。"));continue}
   if('uses' in job){
     const v=job.uses;
     if(typeof v!=='string'||!v.trim()||v.includes('$'+'{{'))m.errors.push(lx("A workflow reference needs manual review.","有工作流引用无法静态判断。"));
     else if(v.startsWith('./'+flat)&&validPart(v.slice(flat.length+2))&&yamlFile(v))m.refs.push(v.slice(flat.length+2));
     else if(v.startsWith('.')||!v.includes('@')||!v.includes('/'+flat))m.errors.push(lx("Local links must use ./.github/workflows/filename.yml.","请核对本地引用，应写成 ./.github/workflows/文件名.yml。"));
   }else if(!Array.isArray(job.steps)||!job.steps.length)m.errors.push(lx("A job lacks steps or uses.","有任务缺少 steps 或 uses。"));
 }
 m.refs=[...new Set(m.refs)];
 m.errors=[...new Set(m.errors)];
 return m;
}
async function fingerprint(data){
 const hash=new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',data));
 return Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('');
}
const must=(ok,reason)=>{if(!ok)throw inputError(reason)};
async function readItem(f){
 must((f.size??f.data?.length??0)<=maxFile,lx("Keep each workflow or map under 512 KB.","单份工作流或清单过大，请限制在 512 KB 内。"));
 const b=f.data??await f.read();
 must(b instanceof Uint8Array&&b.length<=maxFile,lx("File too large or unsupported.","文件过大或格式不支持。"));
 return b;
}
function parseMap(raw){
 let m;
 try{m=JSON.parse(decoder.decode(raw))}catch{}
 must(m?.version===1&&Array.isArray(m.entries)&&m.entries.length<=LIMIT&&m.entries.length,lx("Cannot read the group map. Check FlowFolder/map.json.","分组清单无法读取，请检查 FlowFolder/map.json。"));
 const names=new Set();
 for(const e of m.entries){
   must(validPart(e?.name)&&yamlFile(e.name)&&validPart(e.group)&&/^[a-f0-9]{64}$/.test(e.sha256)&&!names.has(key(e.name)),lx("Duplicate or invalid group map entries.","分组清单含有重复或无效记录。"));
   names.add(key(e.name));
 }
 return m;
}
function locate(files,loose){
 const roots=new Set();
 if(!loose)for(const f of files){
   const matched=/^(.*?)(?:\.github\/workflows\/.+\.ya?ml|FlowFolder\/map\.json|FlowFolder\/groups\/.+\.ya?ml)$/i.exec(f.path);
   if(matched&&(!matched[1]||matched[1].endsWith('/')))roots.add(matched[1]);
 }
 must(roots.size<=1,lx("Multiple projects found. Choose one folder.","找到了多个项目。请一次选择一个项目文件夹。"));
 const prefix=[...roots][0]??'';
 const bare=!roots.size&&!loose&&files.some(f=>/^workflows\/[^/]+\.ya?ml$/i.test(f.path));
 const list=[];
 for(const file of files){
   const orig=file.path;
   if(!orig.startsWith(prefix))continue;
   let path=orig.slice(prefix.length);
   if(!loose&&path===mapPath){list.push({file,path,role:'map'});continue}
   if(!/\.ya?ml$/i.test(path))continue;
   if(bare&&path.startsWith('workflows/'))path='.github/'+path;
   if(!loose&&!path.startsWith(flat)&&!path.startsWith(groupDir))continue;
   const role=loose?'loose':path.startsWith(flat)?'flat':'group';
   const name=path.split('/').at(-1);
   must(!/^[a-z]:/i.test(orig)&&!orig.includes('\\')&&orig.split('/').every(s=>s&&s!=='.'&&s!=='..'),lx("Unsafe path detected. Choose a different input.","输入含有不安全的路径，请重新选择。"));
   must(validPart(name)&&yamlFile(name),lx("Use valid filenames with lowercase .yml or .yaml extensions.","文件名不适用或后缀不是小写 .yml / .yaml，请先改名。"));
   if(role==='flat')must(path===flat+name,lx("GitHub cannot use subfolders here. Select the workflow files directly.","工作流目录中存在子目录。GitHub 无法直接使用，请改为多选其中的工作流文件。"));
   list.push({file,path,name,role});
 }
 must(list.length>0,lx("No workflows found. Choose a project containing .github/workflows or select .yml or .yaml files.","没有找到工作流。请选择含 .github/workflows 的项目，或直接选择 .yml 或 .yaml 文件。"));
 must(list.length<=LIMIT*2+1,lx("Too many files. Select up to 300 workflows.","文件过多。一次最多整理 300 个任务。"));
 return {prefix,list};
}

export async function openProject(files,{loose=false,label='',demo=false}={}){
 const {prefix,list}=locate(files,loose);
 const maps=list.filter(f=>f.role==='map');
 must(maps.length<2,lx("Multiple group maps found. Choose one source.","发现多个分组清单，无法确定来源。"));
 const rawMap=maps.length?await readItem(maps[0].file):null;
 const mapping=rawMap?parseMap(rawMap):{entries:[]};
 const entries=mapping.entries;
 must(list.length<=LIMIT+maps.length+entries.length,lx("Select at most 300 workflows.","一次最多整理 300 个工作流。"));
 const sides=[];
 let total=0;
 for(const f of list){
   if(f.role==='map')continue;
   const data=await readItem(f.file);
   total+=data.length;
   must(total<=totalBytes*(rawMap?2:1),lx("Workflow contents exceed 12 MB. Try a smaller batch.","工作流内容合计过大。一次最多处理 12 MB。"));
   sides.push({path:f.path,name:f.name,role:f.role,data,meta:parse(data,f.name)});
 }
 const rows=[];
 function add(parts,entry){
   const a=parts[0];
   const differ=!!entry&&(parts.length<2||parts.some(s=>s.hash!==a.hash));
   const changed=!!entry&&(differ||a.hash!==entry.sha256);
   const group=entry?.group??classify(a.name,a.meta.title,a.meta.events);
   rows.push({id:rows.length,sides:parts,target:a.name,original:a.name,group,choice:differ?-1:0,
     fixed:!!entry||a.role==='flat'||/^copilot-(setup-steps|code-review)\.yml$/i.test(a.name),
     managed:!!entry,changed,diverged:differ,base:entry?.sha256,meta:a.meta,issues:[]});
 }
 const used=new Set();
 if(rawMap){
   const byPath=new Map(sides.map(s=>[s.path,s]));
   must(byPath.size===sides.length,lx("Multiple files share the same path. Check the source.","资料有同路径重名。请先确认来源。"));
   for(const e of entries){
     const parts=[byPath.get(flat+e.name),byPath.get(groupDir+e.group+'/'+e.name)].filter(Boolean);
     must(parts.length,lx("Both copies of ","清单中的 ")+e.name+lx(" are missing. Reopen the full export."," 两份都缺失，请用完整副本重新打开。"));
     for(const s of parts){s.hash=await fingerprint(s.data);used.add(s)}
     add(parts,e);
   }
 }
 for(const s of sides){
   if(used.has(s))continue;
   must(s.role!=='group',lx("The group differs from the map. Select the project folder with its original map.","分组与清单不一致。请重新选择带有原始清单的 project 文件夹。"));
   add([s]);
 }
 must(rows.length>=1&&rows.length<=LIMIT,lx("Select between 1 and 300 workflows.","一次可整理 1 至 300 个工作流。"));
 const project={label:label||prefix.split('/').filter(Boolean).at(-1)||lx("Local workflows","本地工作流"),rows,rawMap,demo:demo||mapping.demo===true};
 review(project);
 return project;
}
export function review(project){
 const {rows}=project;
 const targets=new Map(),titles=new Map(),groups=new Map(),byName=new Map(),edges=new Map();
 for(const r of rows){
   const side=r.sides[r.choice];
   r.meta=(side??r.sides[0]).meta;
   r.issues=side?[...r.meta.errors]:[r.sides.length===2?lx("Copies differ. Choose which version to use.","两份内容不一致，请选择要采用的版本。"):lx("A copy is missing. Confirm whether to keep the remaining file.","一个版本缺失，请确认是否保留剩下的一份。")];
   if(!validPart(r.target)||!yamlFile(r.target))r.issues.push(lx("Use a valid .yml or .yaml filename.","请输入有效的 .yml 或 .yaml 文件名。"));
   if(r.fixed&&r.target!==r.original)r.issues.push(lx("Existing workflows and special files must keep their original names.","原有任务及专用文件需要保留原文件名。"));
   if(r.target!==r.original&&/^copilot-(setup-steps|code-review)\.yml$/i.test(r.target))r.issues.push(lx("Reserved workflow name. Choose another.","这是专用任务名，请另选名称。"));
   if(!validPart(r.group))r.issues.push(lx("Choose another folder name.","请更换文件夹名称。"));
   for(const [map,k] of [[targets,key(r.target)],[groups,key(r.group)],[titles,r.meta.title]]){
     if(!map.has(k))map.set(k,[]);
     map.get(k).push(r);
   }
   byName.set(r.target,r);
 }
 for(const items of targets.values())if(items.length>1)for(const r of items)r.issues.push(lx("Files with this name would overwrite each other.","文件名重合，放在同一目录会相互覆盖。"));
 for(const items of groups.values())if(new Set(items.map(r=>r.group)).size>1)for(const r of items)r.issues.push(lx("Group names differ only by case or character form. Use one spelling.","分组名称仅大小写或字符形式不同，请使用统一写法。"));
 for(const r of rows){
   const refs=[];
   for(const ref of r.meta.refs){
     const to=byName.get(ref);
     if(!to)r.issues.push(lx("Missing workflow ","缺少引用的工作流 ")+ref+lx(". Import the full project.","，请导入完整项目。"));
     else {
       refs.push(to);
       if(!to.meta.events.includes('workflow_call'))r.issues.push(ref+lx(" does not declare workflow_call."," 没有声明可被其他任务调用。"));
     }
   }
   for(const name of r.meta.watches)if(titles.get(name)?.length!==1)r.issues.push(lx("Trigger “","触发来源 “")+name+lx("” is missing or ambiguous.","” 缺失或同名，无法确定。"));
   edges.set(r,refs);
 }
 const seen=new Set(),stack=[];
 function visit(r){
   const cycle=stack.indexOf(r);
   if(cycle>=0){for(const c of stack.slice(cycle))if(!c.issues.includes(lx("Circular workflow calls detected.","任务之间存在循环调用。")))c.issues.push(lx("Circular workflow calls detected.","任务之间存在循环调用。"));return}
   if(seen.has(r))return;
   seen.add(r);stack.push(r);
   for(const next of edges.get(r))visit(next);
   stack.pop();
 }
 rows.forEach(visit);
 return rows.filter(r=>r.issues.length).length;
}
function literalMD(s){
 const n=1+Math.max(0,...[...s.matchAll(/\x60+/g)].map(m=>m[0].length));
 const quote='\x60'.repeat(n);
 return quote+' '+s+' '+quote;
}
export function summary(p){
 review(p);
 return [lx("# FlowFolder · Workflow list","# FlowFolder · 任务清单"),'',...p.rows.map(r=>'- '+literalMD(r.group)+' / '+literalMD(r.target)+(r.issues.length?lx(" (review)","（需核对）"):'')),''].join('\n');
}
export async function archive(p){
 must(!review(p),lx("Review flagged workflows first.","请先核对所有标记的工作流。"));
 const files=[],entries=[],originals=[],rollback=[];
 const put=(path,data)=>files.push({path,data});
 const list=summary(p);
 let total=0;
 // Capture every choice before the first await, so a UI change cannot mix two versions.
 const snapshot=p.rows.map(r=>({name:r.target,group:r.group,chosen:r.sides[r.choice],sides:r.sides}));
 for(const {name,group,chosen,sides} of snapshot){
   total+=chosen.data.length;
   must(total<=totalBytes,lx("Selection too large. Work in batches.","选中内容过大，请分批处理。"));
   put('project/'+flat+name,chosen.data);
   put('project/'+groupDir+group+'/'+name,chosen.data);
   entries.push({name,group,sha256:await fingerprint(chosen.data)});
   for(const original of sides){
     const backup=String(originals.length+1).padStart(3,'0')+'/'+original.name;
     put('backup/'+backup,original.data);
     rollback.push({path:original.role==='loose'?backup:original.path,data:original.data});
     originals.push({from:original.path,backup});
   }
 }
 if(p.rawMap){
   put('backup/previous-map.json',p.rawMap);
   rollback.push({path:mapPath,data:p.rawMap});
 }
 put(lx("Originals.zip","恢复原件.zip"),new Uint8Array(await packFiles(rollback).arrayBuffer()));
 put('backup/index.json',JSON.stringify(originals,null,2));
 put('project/'+mapPath,JSON.stringify({version:1,demo:p.demo,entries},null,2));
 put(lx("Workflows.md","任务清单.md"),list);
 put(lx("Readme.txt","使用说明.txt"),(p.demo?lx("Example data. Keep out of real repositories.\r\n","当前为练习数据，不要直接提交到真实仓库。\r\n"):'')+instructions());
 return packFiles(files);
}
const instructions=()=>lx("This export contains workflow copies. It leaves your project untouched.\r\n","这是工作流副本，不包含整个项目。原项目没有被写入。\r\n")+
 lx("Extract Originals.zip to an empty folder. Loose files use numbered directories.\r\n","恢复原件.zip 可解压到空文件夹查看本次导入前的工作流。多选零散文件时按编号隔开同名文件。\r\n")+
 lx("project/FlowFolder/groups holds grouped files. project/.github/workflows holds the flat layout.\r\n","project/FlowFolder/groups 是按文件夹整理的副本。project/.github/workflows 是供 GitHub 读取的单层副本。\r\n")+
 lx("Reopen the ZIP or its project folder to compare edits and choose which version to keep. Retain map.json.\r\n","下次打开此 ZIP 或选择解压后的 project 目录。修改任一版本后，重新导入，对照差异，选择要保留的一份，再导出新包。请保留 map.json。\r\n")+
 lx("For recovery, backup/index.json maps original paths (from) to backup names (backup). Numbered directories preserve original bytes. The prior map, if any, is in previous-map.json.\r\n","需要还原时，backup/index.json 记录原位置 from 和备份 backup，编号目录内是原始字节。原分组清单如存在则在 previous-map.json。\r\n")+
 lx("Review changes on a separate branch. Keep the full ZIP outside your repository. Commit only trusted workflows you have permission to run.\r\n","应用到真实仓库前请在单独分支检查差异。不要把整个导出包提交到仓库。只有在确认内容可信且获准运行后才提交工作流。\r\n");
