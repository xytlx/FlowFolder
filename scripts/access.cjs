const {chromium}=require('playwright'),path=require('node:path'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({channel:'msedge'});
try{fs.mkdirSync('.qa',{recursive:true});const p=await b.newPage({viewport:{width:1280,height:900},offline:true});
await p.goto(require('node:url').pathToFileURL(path.resolve(process.argv[2]||'FlowFolder.html')).href);
await p.addScriptTag({path:process.argv[3]||require.resolve('axe-core/axe.min.js')});
let count=0;
for(const [step,click] of [['home'],['help','#help'],['dashboard','#sample'],['detail','.task .title'],['groups','.task .group'],['export','#export'],['night','#theme'],['conflict','#home,#conflict'],['small']]){
 if(click) for(const i of click.split(','))await p.click(i);
 if(step==='small')await p.setViewportSize({width:375,height:810});
 if(step==='dashboard')await p.waitForSelector('.task');
 if(step==='conflict')await p.waitForSelector('#issues');
 fs.writeFileSync(path.resolve('.qa',step+'-tree.txt'),await p.locator('body').ariaSnapshot());
 const audit=await p.evaluate(async()=>{const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return [r.passes.length,r.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary?.slice(0,165)])])]});
 console.log(step,JSON.stringify(audit));count+=audit[1].length;
 await p.keyboard.press('Escape');
}
if(count)process.exitCode=1;
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
