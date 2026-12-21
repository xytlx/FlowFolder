// Optional read-only preflight. No command from a workflow is ever run.
import {lstat,readFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {openProject,review} from '../src/flow.mjs';
const root=resolve(process.argv[2]||'.');
async function check(){
 const files=[];
 async function scan(rel){
  const path=join(root,rel);
  let stat;
  try {stat=await lstat(path)}catch(e){if(e.code==='ENOENT')return;throw e}
  if(stat.isSymbolicLink())throw Error('请先检查符号链接 '+rel);
  if(stat.isDirectory()){
   if(rel.split('/').length>6)throw Error('工作流目录层级过深。');
   for(const name of (await readdir(path)).sort())if(!rel&&['.github','FlowFolder'].includes(name)||
    rel==='.github'&&name==='workflows'||rel==='FlowFolder'&&['map.json','groups'].includes(name)||
    rel.startsWith('.github/workflows')||rel.startsWith('FlowFolder/groups'))await scan(rel?rel+'/'+name:name);
  }else if(stat.isFile())files.push({path:rel,size:stat.size,read:()=>readFile(path)});
 }
 await scan('');
 const p=await openProject(files);
 review(p);
 for(const r of p.rows){
  const reasons=r.issues.slice();
  if(r.changed)reasons.push('清单中的版本已发生变化');
  if(p.rawMap&&!r.managed)reasons.push('新增任务尚未分组');
  if(reasons.length){console.error(r.target+': '+reasons.join(' '));process.exitCode=1}
 }
 if(!process.exitCode)console.log('通过基础检查，共 '+p.rows.length+' 个任务。'+(p.rawMap?'两侧副本与分组清单一致。':'没有分组清单，仅检查工作流。'));
}
try{await check()}catch(e){console.error(e.message);process.exitCode=2}
