// Real UI in a temporary, offline profile. Operates only on test copies.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'), fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const file=path.resolve(process.argv[2]||path.join(root,'FlowFolder.html'));
const out=path.join(root,'.qa',process.env.BROWSER||'msedge');
const url=pathToFileURL(file).href;
const enc=s=>Buffer.from(s,'utf8');
const yml=n=>'name: '+n+'\non: push\njobs:\n  a:\n    runs-on: ubuntu-latest\n    steps: [{run: echo}]\n';
const fake=(name,s)=>({name,mimeType:'text/yaml',buffer:enc(s)});
async function run(){
 assert.ok(fs.existsSync(file),'Single HTML file is missing');
 const dir=path.join(out,'本地项目');
 const data=path.join(dir,'.github/workflows');
 fs.mkdirSync(data,{recursive:true});
 fs.writeFileSync(path.join(data,'test.yml'),yml('测试一'));
 fs.writeFileSync(path.join(data,'release.yaml'),yml('发布二'));
 fs.writeFileSync(path.join(dir,'private.txt'),'DO_NOT_EXPORT');
 const b=await chromium.launch({channel:process.env.BROWSER||'msedge'});
 try{
 const ctx=await b.newContext({offline:true,viewport:{width:1380,height:900},reducedMotion:'reduce',acceptDownloads:true});
 const p=await ctx.newPage(),errors=[],outside=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(!r.url().startsWith('file:'))outside.push(r.url())});
 p.setDefaultTimeout(5000);
 const fit=async name=>{
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)),name+' overflow');
  assert.equal(await p.getByRole('button',{name:'',exact:true}).count(),0,name+' missing name');
  await p.screenshot({path:path.join(out,name+'.png'),fullPage:true});
 };
 const rows=p.locator('#rows .task');
 const done=async()=>p.waitForFunction(()=>document.getElementById('board').hidden===false);
 const close=async()=>p.keyboard.press('Escape');
 const open=async()=>{await p.goto(url);await p.reload()};
 const save=async name=>{
  await p.click('#export');const wait=p.waitForEvent('download');
  await p.click('#build');const d=await wait;
  const dest=path.join(out,name+'.zip');await d.saveAs(dest);
  assert.ok(fs.statSync(dest).size>100);
  return dest;
 };
 await open();assert.equal(await p.locator('html').getAttribute('lang'),'en');await fit('home');await p.click('#zh');
 await p.locator('#help').press('Enter');await p.waitForSelector('dialog[open]');await close();
 assert.equal(await p.evaluate(()=>document.activeElement.id),'help');
 await p.locator('#sample').press('Enter');await done();
 assert.equal(await rows.count(),12);await fit('workspace');
 await p.fill('#query','发布正式');assert.equal(await rows.count(),1);
 await p.fill('#query','no match xyz');assert.equal(await rows.count(),0);
 await p.fill('#query','');await rows.first().locator('.title').click();
 await p.waitForSelector('dialog[open]');await fit('detail');await close();
 await rows.first().locator('input').check();await rows.nth(1).locator('input').check();
 await p.click('#move');await p.fill('#folderName','../非法');await p.click('#applyGroup');
 assert.ok(await p.isVisible('dialog[open]'));
 await p.fill('#folderName','我的任务');await p.click('#applyGroup');
 assert.ok((await p.innerText('#folders')).includes('我的任务'));
 await p.click('#undo');assert.ok(!(await p.innerText('#folders')).includes('我的任务'));
 await rows.first().locator('.group').click();await p.fill('#folderName','每天检查');await p.click('#applyGroup');
 const z=await save('demo');
 await p.click('#home');await p.setInputFiles('#files',z);await done();
 assert.equal(await rows.count(),12);
 assert.match(await p.innerText('#folders'),/每天检查/);
 await p.click('#home');await p.click('#conflict');await done();
 assert.equal(await rows.count(),5);assert.ok(await p.isDisabled('#export'));
 await p.click('#issues');assert.equal(await rows.count(),2);
 await rows.first().locator('.title').click();
 await p.fill('#filename','web-check.yml');await p.click('#applyName');
 await p.click('#all');assert.ok(await p.isEnabled('#export'));
 await save('resolved');
 await p.click('#home');await p.setInputFiles('#folder',dir);await done();
 assert.equal(await rows.count(),2);
 const zip=await save('project');
 assert.equal(fs.readFileSync(path.join(data,'test.yml'),'utf8'),yml('测试一'));
 assert.ok(!fs.readFileSync(zip).includes(enc('DO_NOT_EXPORT')));
 const {unzip,packFiles}=await import('../src/archive.mjs');
 const unpack=async z=>Promise.all(unzip(fs.readFileSync(z)).map(async f=>({path:f.path,data:await f.read()})));
 const changes=await unpack(zip);
 const revised=enc(yml('更新后的测试'));
 changes.find(f=>f.path.endsWith('groups/测试检查/test.yml')).data=revised;
 const packed=packFiles(changes,data=>require('node:zlib').deflateRawSync(data));
 await p.click('#home');
 await p.setInputFiles('#files',{name:'修改过的副本.zip',mimeType:'application/zip',buffer:Buffer.from(await packed.arrayBuffer())});
 await done();assert.ok(await p.isDisabled('#export'));
 await p.click('#issues');assert.equal(await rows.count(),1);
 await rows.first().locator('.title').click();await p.click('[data-side=group]');
 assert.ok(await p.isEnabled('#export'));await p.click('#undo');
 assert.ok(await p.isDisabled('#export'));await p.click('#issues');
 await rows.first().locator('.title').click();await p.click('[data-side=group]');
 const synced=await unpack(await save('synced'));
 for(const f of ['project/.github/workflows/test.yml','project/FlowFolder/groups/测试检查/test.yml'])
  assert.equal(Buffer.compare(synced.find(s=>s.path===f).data,revised),0);
 const original=unzip(synced.find(s=>s.path==='恢复原件.zip').data);
 const before=await original.find(f=>f.path==='.github/workflows/test.yml').read();
 assert.equal(Buffer.compare(before,enc(yml('测试一'))),0);
 await p.click('#home');
 await p.evaluate(raw=>{
   const dt=new DataTransfer();dt.items.add(new File([raw],'drag-test.yml'));
   document.dispatchEvent(new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true}));
 },yml('拖放示例'));
 await done();assert.ok((await rows.first().innerText()).includes('拖放示例'));
 await p.fill('#query','无关');await p.click('#reset');assert.equal(await rows.count(),1);
 await p.click('#newFolder');await p.fill('#folderName','手机端');await p.click('#applyGroup');
 assert.match(await p.innerText('#folders'),/手机端/);
 await p.click('#home');await p.click('#resume');assert.match(await p.innerText('#folders'),/手机端/);
 const listed=p.waitForEvent('download');await p.click('#list');const listFile=await listed;
 const saved=fs.readFileSync(await listFile.path(),'utf8');
 assert.ok(saved.includes('drag-test.yml')&&!saved.includes('runs-on'));
 await p.click('#home');
 await p.setInputFiles('#files',Array.from({length:15},(_,i)=>fake('test'+i+'.yml',yml('测试'+i))));
 await done();assert.equal(await rows.count(),12);
 await p.click('#next');assert.equal(await rows.count(),3);
 await p.check('#checkAll');await p.click('#move');await p.fill('#folderName','批量');
 await p.click('#applyGroup');assert.match(await p.innerText('#folders'),/批量/);
 await p.click('#undo');assert.ok(!(await p.innerText('#folders')).includes('批量'));
 await p.click('#home');await p.setInputFiles('#files',fake('broken.zip','bad'));
 await p.waitForSelector('#notice:not(:empty)');assert.ok(await p.isVisible('#start'));
 await p.setInputFiles('#files',fake('broken.yml','on: ['));
 await done();assert.ok(await p.isDisabled('#export'));
 await p.click('#home');await p.setInputFiles('#files',[fake('test.yml',yml('"<img src=x>"')),fake('docs.yaml',yml('安全'))]);await done();
 assert.equal(await rows.count(),2);assert.equal(await p.locator('#rows img').count(),0);
 await p.click('#home');await p.click('#theme');
 await fit('dark');await p.click('#theme');
 for(const [w,h] of [[1440,900],[1024,768],[768,900],[1050,600]]){
  await p.setViewportSize({width:w,height:h});await fit('home-'+w);
  await p.click('#sample');await done();await fit('work-'+w);
  if(w===375||w===320){
    await rows.first().locator('.title').click();await fit('detail-'+w);await close();
    await p.click('#export');await fit('export-'+w);await close();
    await rows.first().locator('.group').click();await fit('move-'+w);await close();
    await p.evaluate(()=>document.documentElement.style.fontSize='200%');await fit('large-'+w);
    await p.evaluate(()=>document.documentElement.style.fontSize='');
  }
  await p.click('#home');
 }
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);
 console.log('PASS',process.env.BROWSER||'Edge','folder, files, ZIP import + export, rollback setup, empty/broken states, query, change group, undo, collisions, keyboard, 4 desktop sizes, offline.');
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
