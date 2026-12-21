import {test} from 'node:test';
import assert from 'node:assert/strict';
import {openProject,archive,review} from '../src/flow.mjs';
import {unzip} from '../src/archive.mjs';
import {examples} from '../src/examples.mjs';
import {spawnSync} from 'node:child_process';
import {writeFile,mkdir,mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('example pack can be reopened, explicit filename fix for conflicting imports',async()=>{
 const a=await openProject(examples(false),{loose:true});
 assert.ok(a.rows.length>=8);
 assert.equal(review(a),0);
 const b=await openProject(examples(true),{loose:true});
 assert.equal(review(b),2);
 b.rows.find(r=>r.issues.length).target='checks-new.yml';
 assert.equal(review(b),0);
 assert.equal(review(await openProject(unzip(new Uint8Array(await (await archive(b)).arrayBuffer())))),0);
});
test('offline project check rejects edits until exported again and never rewrites user files',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'FlowFolder-'));
 t.after(()=>rm(dir,{recursive:true,force:true}));
 const p=await openProject(examples(false),{loose:true});
 const entries=unzip(new Uint8Array(await (await archive(p)).arrayBuffer()));
 for(const f of entries.filter(f=>f.path.startsWith('project/'))){
  const path=join(dir,f.path);await mkdir(join(path,'..'),{recursive:true});await writeFile(path,await f.read());
 }
 const check=()=>spawnSync(process.execPath,['scripts/check-project.mjs',join(dir,'project')],{encoding:'utf8'});
 const good=check();
 assert.equal(good.status,0,good.stderr+good.stdout);
 const path=join(dir,entries.find(f=>f.path.includes('groups/')).path);
 const altered=Buffer.concat([await readFile(path),Buffer.from('\n# local change\n')]);
 await writeFile(path,altered);
 const drift=check();assert.equal(drift.status,1,drift.stderr+drift.stdout);
 assert.deepEqual(await readFile(path),altered);
});
test('large project ignored source files do not get copied in export',async()=>{
 const p=await openProject([...examples(false),...Array.from({length:2000},(_,i)=>({path:'app/docs/'+i+'.md',read:()=>assert.fail()}))],{loose:true});
 const entries=unzip(new Uint8Array(await (await archive(p)).arrayBuffer()));
 assert.equal(entries.filter(f=>f.path.endsWith('.md')).length,1);
});
test('repository scope handles real check workflow shape with quoted keys and job names',async()=>{
 const cfg='"on": [push, pull_request]\nname: 回归验证\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n      - run: node --test\n';
 const p=await openProject([{path:'my project/.github/workflows/check.yml',data:new TextEncoder().encode(cfg)}]);
 assert.equal(review(p),0);assert.equal(p.rows[0].meta.jobs,1);
});
