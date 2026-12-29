import addFinder from '../workspace.cjs';
import fs from 'node:fs';
import {icon} from '../ui/icons.mjs';
const uri=p=>new URL('../'+p,import.meta.url);
const read=p=>fs.readFileSync(uri(p),'utf8').replace(/\r\n/g,'\n');
const check=process.argv.includes('--check');
const version=JSON.parse(read('package.json')).version;
const logo=read('ui/logo.svg').trim();
const license=['LICENSE','vendor/js-yaml.LICENSE.txt','vendor/LXZipReed.LICENSE.txt'].map(read).join('\n\n');
const page=read('ui/page.html').replace('@@VERSION@@',version).replace('@@LOGO@@',logo)
  .replace(/:([a-z]+):/g,(_,s)=>icon(s));
const vendor=read('vendor/js-yaml.min.js').split('//# sourceMappingURL')[0];
function plain(p){return read(p).replace(/^import .+;$/gm,'').replace(/^export /gm,'')}
const modules=['src/locale.js','src/paths.mjs','src/zip.mjs','src/archive.mjs','src/flow.mjs','src/examples.mjs','ui/icons.mjs'];
const code=vendor+"\n;(()=>{\n'use strict';\nconst licenses="+JSON.stringify(license)+';\n'+modules.map(plain).join('\n')+
 '\n;(()=>{\n'+plain('ui/app.mjs')+'\n})();\n})();\n';
if(/<\/script/i.test(code))throw Error('unexpected script end');
function emit(path,content){
 if (path==='FlowFolder.html') content=addFinder(content);
 if(check){
  if(!fs.existsSync(uri(path))||read(path)!==content)throw Error(path+' needs rebuilding');
 }else fs.writeFileSync(uri(path),content);
}
const csp="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
emit('FlowFolder.html',page.replace('@@CSP@@','<meta http-equiv="Content-Security-Policy" content="'+csp+'"><link rel="icon" href="data:image/svg+xml,'+encodeURIComponent(logo)+'">')
 .replace('@@CSS@@',()=>'<style>\n'+read('ui/style.css')+'</style>').replace('@@JS@@',()=>'<script>\n'+code+'</script>'));
emit('extension/index.html',page.replace('@@CSP@@','').replace('@@CSS@@','<link rel="stylesheet" href="style.css">').replace('@@JS@@','<script src="app.js"></script>'));
emit('extension/app.js',code);
emit('extension/style.css',read('ui/style.css'));
emit('extension/manifest.json',JSON.stringify({
 manifest_version:3,name:'FlowFolder',version,
 description:'Group GitHub Actions workflows locally and export a reversible copy.',
 action:{default_title:'Open FlowFolder'},icons:Object.fromEntries([16,32,48,128].map(n=>[n,'icon-'+n+'.png'])),
 background:{service_worker:'open.js'},
 content_security_policy:{extension_pages:"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"}
},null,2)+'\n');
console.log('FlowFolder '+version+(check?' verified':' built'));
