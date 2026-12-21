import {test} from 'node:test';
import assert from 'node:assert/strict';
import {openProject,review,archive} from '../src/flow.mjs';
import {unzip} from '../src/archive.mjs';
import {examples} from '../src/examples.mjs';
const read=async p=>unzip(new Uint8Array(await (await archive(p)).arrayBuffer()));
const bytes=async (fs,name)=>{const f=fs.find(s=>s.path===name);assert.ok(f,name);return f.read()};
test('restore a full previous revision by extracting the nested recovery archive',async()=>{
 const files=examples(false).slice(0,3).map(f=>({...f,path:'repo/.github/workflows/'+f.path}));
 const a=await openProject(files);
 const first=await read(a);
 const back=unzip(await bytes(first,'恢复原件.zip'));
 assert.equal(back.length,files.length);
 for(const f of files)assert.deepEqual(await bytes(back,f.path.slice(5)),f.data);
 const reopened=await openProject(first);reopened.rows[0].group='reclassified';
 const next=unzip(await bytes(await read(reopened),'恢复原件.zip'));
 assert.deepEqual(await bytes(next,'FlowFolder/map.json'),await bytes(first,'project/FlowFolder/map.json'));
 assert.equal((await openProject(next)).rows[0].group,'测试检查');
});
test('demo marker survives reimport',async()=>{
 const p=await openProject(examples(false),{loose:true,demo:true});
 assert.equal((await openProject(await read(p))).demo,true);
});
test('restoring two unrelated inputs with identical names cannot overwrite either',async()=>{
 const files=examples(false).slice(0,2).map(f=>({...f,path:'test.yml'}));
 const p=await openProject(files,{loose:true});
 p.rows[1].target='second.yml';
 const before=unzip(await bytes(await read(p),'恢复原件.zip'));
 assert.deepEqual(await bytes(before,'001/test.yml'),files[0].data);
 assert.deepEqual(await bytes(before,'002/test.yml'),files[1].data);
});
test('recognize preexisting copies and detect changes even when both copies match again',async()=>{
 const p=await openProject(examples(false).slice(0,2),{loose:true});
 const v=await read(p);
 const items=await Promise.all(v.map(async f=>({path:f.path,data:f.path.startsWith('project/')&&f.path.endsWith('test.yml')?examples(false)[3].data:await f.read()})));
 const q=await openProject(items);
 assert.ok(q.rows[0].changed);assert.equal(review(q),0);
});
test('a corrupt nested map cannot select an arbitrary path',async()=>{
 const raw={version:1,entries:[{name:'a.yml',group:'../etc',sha256:'a'.repeat(64)}]};
 await assert.rejects(openProject([{path:'FlowFolder/map.json',data:new TextEncoder().encode(JSON.stringify(raw))}]),/无效/);
});
test('reserved infrastructure names and stale maps block risky edits',async()=>{
 const items=examples(false);items[0].path='copilot-setup-steps.yml';
 const p=await openProject(items,{loose:true});
 p.rows[1].target='copilot-code-review.yml';
 assert.equal(review(p),1);
});
test('workflow count budget is checked before content is opened',async()=>{
 await assert.rejects(openProject(Array.from({length:301},(_,i)=>({path:'w'+i+'.yml',read:()=>assert.fail('read too early')})),{loose:true}),/300/);
});
test('do not interpret a project with a hidden workflow-like config as a direct workflow collection',async()=>{
 await assert.rejects(openProject([{path:'project/.github/ISSUE_TEMPLATE/bug.yml',data:examples(false)[0].data}]),/工作流/);
});
