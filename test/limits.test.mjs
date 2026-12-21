import test from 'node:test';
import assert from 'node:assert/strict';
import {archive,openProject,review} from '../src/flow.mjs';
import {examples} from '../src/examples.mjs';
import {unzip,packFiles} from '../src/archive.mjs';
const encode=s=>new TextEncoder().encode(s);
const item=(path,v)=>({path,data:encode(v)});
const scan=items=>openProject(items,{loose:true});
test('300 workflows roundtrip preserving every filename',async()=>{
 const files=Array.from({length:300},(_,i)=>({path:'文件-'+i+'.yml',data:examples(false)[0].data}));
 const p=await scan(files);assert.equal(review(p),0);
 const zip=await archive(p);
 const back=await openProject(unzip(new Uint8Array(await zip.arrayBuffer())));
 assert.deepEqual(back.rows.map(x=>x.target),files.map(f=>f.path));
});
test('YAML with a composite action and checkout in steps is not a local workflow reference',async()=>{
 const p=await scan([item('ci.yml','on: push\njobs:\n  sample:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: ./.github/actions/test\n      - uses: actions/checkout@v7')]);
 assert.equal(review(p),0);assert.equal(p.rows[0].meta.refs.length,0);
});
test('confusing dynamic reference is not guessed',async()=>{
 const p=await scan([item('run.yml','on: push\njobs:\n  deploy:\n    uses: ./.github/workflows/$'+'{{ inputs.name }}.yml')]);
 assert.equal(review(p),1);await assert.rejects(archive(p));
});
test('a declared size over the ZIP file budget is rejected before inflation',async()=>{
 const blob=packFiles([item('.github/workflows/test.yml','x'.repeat(512*1024+1))]);
 await assert.rejects(openProject(unzip(new Uint8Array(await blob.arrayBuffer()))),/过大/);
});
test('invalid mapping cannot escape the project',async()=>{
 for(const group of ['..','X/Y','aux','X.','A:B','.git','group\\file']){
   const p=await scan(examples(false).slice(0,1));
   p.rows[0].group=group;
   await assert.rejects(archive(p),/核对/);
 }
});
test('case or Unicode differences cannot overwrite siblings on export',async()=>{
 for(const [l,r] of [['ABC','abc'],['é','e\u0301']]){
  const p=await scan(examples(false).slice(0,2));
  p.rows[0].group=l;p.rows[1].group=r;
  assert.equal(review(p),2);
  await assert.rejects(archive(p));
 }
});
test('workflow subfolder selected directly maps back to GitHub directory',async()=>{
 const p=await openProject(examples(false).slice(0,1).map(f=>({...f,path:'workflows/'+f.path})));
 assert.equal(p.rows[0].fixed,true);assert.equal(p.rows[0].sides[0].path,'.github/workflows/test.yml');
});
test('new source has no unwanted files in ZIP or recovery data',async()=>{
 const f=examples(false)[0];
 const p=await openProject([{...f,path:'root/.github/workflows/test.yml'},item('root/settings.json','private')]);
 const bundle=new Uint8Array(await (await archive(p)).arrayBuffer());
 assert.ok(!Buffer.from(bundle).includes('private'));
});
