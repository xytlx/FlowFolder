import {readZip,writeZip,crc32,MAX_BYTES} from './zip.mjs';

export const maxFile=512*1024;
export const maxZip=MAX_BYTES;
const utf8=new TextEncoder();
export function packFiles(files,compress){
  const names=[],items=[];
  for(const file of files){
    const data=typeof file.data==='string'?utf8.encode(file.data):file.data;
    names.push(file.path);
    items.push({dir:false,method:compress?8:0,stamp:0x58210000,crc:crc32(data),
      full:data.length,data:compress?compress(data):data});
  }
  return writeZip(items,names);
}
async function inflate(e) {
  if(e.full>maxFile)throw Error('工作流文件过大，单份最多 512 KB。');
  const out=new Uint8Array(e.full);
  if(e.method===0)out.set(e.data);
  else {
    const r=new Blob([e.data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    let at=0;
    try {
      while(true){
        const {value,done}=await r.read();
        if(done)break;
        if(at+value.length>out.length)throw Error('size');
        out.set(value,at);at+=value.length;
      }
      if(at!==e.full)throw Error('size');
    }catch {try{await r.cancel()}catch{} throw Error('无法解压工作流，请先手动解压后选择文件夹。')}
  }
  if(crc32(out)!==e.crc)throw Error('ZIP 内的工作流校验失败，请重新下载或选择原文件夹。');
  return out;
}
export function unzip(data){
  try {
    const entries=readZip(data);
    const result=[];
    for(const e of entries){
      if(e.dir)continue;
      const path=e.name??new TextDecoder('utf-8',{fatal:true}).decode(e.raw);
      if(/[\\\0]/.test(path)||path.split('/').some(k=>!k||k==='..'||k==='.')||/^[a-z]:/i.test(path))throw Error('unsafe');
      result.push({path,size:e.full,read:()=>inflate(e)});
    }
    return result;
  }catch {
    throw Error('无法读取此 ZIP。请确认文件完好且未加密，也可以解压可信的压缩包后选择项目文件夹。');
  }
}
