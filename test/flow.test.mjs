import {test} from 'node:test';
import assert from 'node:assert/strict';
import {deflateRawSync} from 'node:zlib';
import {openProject,review,archive,validPart,summary,classify} from '../src/flow.mjs';
import {unzip,packFiles} from '../src/archive.mjs';
const wf='.github/workflows/';
const enc=new TextEncoder(), bytes=s=>enc.encode(s), text=b=>new TextDecoder().decode(b);
const asItem=(path,v)=>({path,data:typeof v==='string'?bytes(v):v});
const task=(title='Build',events='[push, pull_request]')=>'name: '+title+'\non: '+events+'\njobs:\n  job:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo "demo"\n';
const base=()=>[asItem('app/'+wf+'build.yml',task()),asItem('app/'+wf+'test.yaml',task('Tests')),asItem('app/'+wf+'security.yml',task('CodeQL','schedule'))];
const round=async p=>unzip(new Uint8Array(await (await archive(p)).arrayBuffer()));
const get=async (files,path)=>await files.find(f=>f.path===path).read();
const expanded=async p=>await Promise.all((await round(p)).map(async f=>asItem(f.path,await f.read())));
test('only read Actions files in a project, never other YAML or secrets',async()=>{
 const p=await openProject([...base(),{path:'app/.env',read:()=>assert.fail('secret read')},{path:'app/settings.yaml',read:()=>assert.fail('config read')}]);
 assert.equal(p.rows.length,3);assert.deepEqual(p.rows[0].meta.events,['push','pull_request']);
 assert.equal(p.rows[0].meta.title,'Build');
 assert.equal(p.rows[0].group,'构建打包');
 assert.equal(p.rows[1].group,'测试检查');
 assert.equal(p.rows[2].group,'安全扫描');
 assert.equal(review(p),0);
});
for(const [input,expected] of [['docs-preview.yml','文档网站'],['lint.yml','测试检查'],['deploy_prod.yml','发布部署'],['issue-triage.lock.yml','项目维护'],['random.yml','其他任务'],['生产发布.yml','发布部署']]){
 test('classify '+input,()=>assert.equal(classify(input,''),expected));
}
test('empty or unrelated projects prompt for correct location',async()=>{
 await assert.rejects(openProject([asItem('src/app.yml',task())]),/工作流/);
 await assert.rejects(openProject([]),/工作流/);
});
test('preserve bytes including BOM, comments, CRLF; roundtrip folders + full rollback',async()=>{
 const raw=bytes('\uFEFF# note\r\n'+task('工具').replaceAll('\n','\r\n'));
 const p=await openProject([asItem(wf+'中文.yml',raw)]);
 p.rows[0].group='我的文件夹';
 const zip=await round(p);
 for(const path of ['project/'+wf+'中文.yml','project/FlowFolder/groups/我的文件夹/中文.yml','backup/001/中文.yml'])
  assert.deepEqual(await get(zip,path),raw);
 assert.ok(text(await get(zip,'backup/index.json')).includes(wf+'中文.yml'));
 const back=await openProject(zip);
 assert.equal(back.rows.length,1);assert.equal(back.rows[0].group,'我的文件夹');assert.equal(review(back),0);assert.equal(back.rows[0].changed,false);
});
test('two-sided updates require explicit source; archived originals both retained',async()=>{
 const files=await expanded(await openProject(base()));
 const newer=bytes(task('Updated'));
 files.find(f=>f.path.endsWith('/groups/构建打包/build.yml')).data=newer;
 const p=await openProject(files),r=p.rows.find(r=>r.target==='build.yml');
 assert.equal(r.changed,true);assert.equal(r.choice,-1);assert.equal(review(p),1);
 await assert.rejects(archive(p),/核对/);
 r.choice=r.sides.findIndex(s=>s.role==='group');
 assert.equal(review(p),0);
 const result=await round(p);
 assert.deepEqual(await get(result,'project/'+wf+'build.yml'),newer);
 assert.deepEqual(await get(result,'backup/001/build.yml'),bytes(task()));
 assert.deepEqual(await get(result,'backup/002/build.yml'),newer);
});
test('deleted managed files never silently reappear',async()=>{
 const files=await expanded(await openProject(base()));
 const p=await openProject(files.filter(f=>f.path!=='project/'+wf+'build.yml'));
 assert.equal(review(p),1);
 await assert.rejects(archive(p));
 await assert.rejects(openProject(files.filter(f=>!f.path.endsWith('/build.yml'))),/缺失/);
});
test('detect filename conflicts after flattening, including case-only variants',async()=>{
 const p=await openProject([asItem('one/A.yml',task()),asItem('two/a.yml',task('Other'))],{loose:true});
 assert.equal(review(p),2);await assert.rejects(archive(p));
 p.rows[1].target='two-a.yml';assert.equal(review(p),0);
 const files=await round(p);
 assert.deepEqual(await get(files,'project/'+wf+'two-a.yml'),bytes(task('Other')));
});
test('top-level originals and reserved entrypoints cannot be renamed',async()=>{
 const p=await openProject(base());p.rows[0].target='other.yml';assert.equal(review(p),1);
 const q=await openProject([asItem('copilot-setup-steps.yml',task())],{loose:true});
 q.rows[0].target='other.yml';assert.equal(review(q),1);
});
test('missing or non-callable local references block export, remote names stay remote',async()=>{
 const uses='name: release\non: push\njobs:\n  a:\n    uses: ./.github/workflows/common.yml\n  b:\n    uses: someone/repo/.github/workflows/a.yml@v1';
 const first=asItem(wf+'caller.yml',uses);
 for(const extra of [[],[asItem(wf+'common.yml',task())]]){
   const p=await openProject([first,...extra]);assert.equal(review(p),1);
 }
 const p=await openProject([first,asItem(wf+'common.yml',task('Reusable','workflow_call'))]);
 assert.equal(review(p),0);assert.deepEqual(p.rows[0].meta.refs,['common.yml']);
});
test('workflow_run matches workflow titles, never guessed from filename',async()=>{
 const file=asItem('app/'+wf+'watch.yml','on:\n  workflow_run:\n    workflows: [Tests]\n    types: [completed]\njobs:\n  watch:\n    runs-on: ubuntu-latest\n    steps: [{run: echo}]');
 assert.equal(review(await openProject([file])),1);
 assert.equal(review(await openProject([file,...base()])),0);
 assert.ok(review(await openProject([file,...base(),asItem('app/'+wf+'more.yml',task('Tests'))]))>0);
});
test('cyclic calls block both tasks',async()=>{
 const ref=(a,b)=>asItem(wf+a+'.yml','on: workflow_call\njobs:\n  a:\n    uses: ./.github/workflows/'+b+'.yml');
 assert.equal(review(await openProject([ref('a','b'),ref('b','a')])),2);
});
for(const data of ['bad: [','jobs: {}','name: Test\nname: Other\non: push\njobs: {x: {}}','!unknown here','on: push\njobs: []',new Uint8Array([245,255])]){
 test('bad workflow blocked '+String(data).slice(0,20),async()=>{
 const p=await openProject([asItem(wf+'fail.yml',data)]);
 assert.equal(review(p),1);await assert.rejects(archive(p));
 });
}
test('reject ambiguous roots, nested workflows and broken maps instead of partial export',async()=>{
 await assert.rejects(openProject([...base(),asItem('other/'+wf+'x.yml',task())]));
 await assert.rejects(openProject([...base(),asItem('app/'+wf+'deep/x.yml',task())]));
 await assert.rejects(openProject([...base(),asItem('app/FlowFolder/map.json','{}')]));
});
test('group names are portable components',()=>{
 for(const x of ['','a/b','../x','\\\\network','CON','a.','x?','<b>','a:','x\n','..','.git'])assert.equal(validPart(x),false,x);
 assert.equal(validPart('我的分组 02'),true);
});
test('never put workflow commands or their text in the Markdown index',async()=>{
 const secret=task('OK').replace('echo','PRIVATE_LITERAL');
 const p=await openProject([asItem(wf+'release.yml',secret)]);
 assert.ok(summary(p).includes('release.yml'));
 assert.ok(!summary(p).includes('PRIVATE_LITERAL'));
});
test('UTF8 names in a real DEFLATE zip with data check',async()=>{
 const entries=[{path:'test/文件.yaml',data:bytes(task())}];
 const blob=packFiles(entries,data=>deflateRawSync(data));
 const a=new Uint8Array(await blob.arrayBuffer());
 assert.deepEqual(await get(unzip(a),entries[0].path),entries[0].data);
 const b=a.slice();b[38+bytes(entries[0].path).length]^=1;
 await assert.rejects(async()=>get(unzip(b),entries[0].path));
});
test('refuse over-limit input and corrupt archives',async()=>{
 await assert.rejects(openProject([{path:wf+'large.yml',size:20*1024*1024,read:()=>assert.fail('over budget')}]),/过大/);
 assert.throws(()=>unzip(new Uint8Array(50)));
 assert.throws(()=>packFiles([asItem('../file.yml','')]));
});
