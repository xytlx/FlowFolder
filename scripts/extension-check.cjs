// Optional check using an ephemeral profile. Opens the unpacked UI and exercises its download.
const {chromium}=require('playwright'), path=require('node:path'), assert=require('node:assert/strict');
const dir=path.resolve(process.argv[2]||path.join(__dirname,'../extension'));
(async()=>{
 const ctx=await chromium.launchPersistentContext('',{channel:'msedge',headless:true,offline:true,
    args:['--disable-extensions-except='+dir,'--load-extension='+dir]});
 try{
   const worker=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker',{timeout:9000});
   assert.ok(await worker.evaluate(()=>chrome.action.onClicked.hasListeners()));
   const p=await ctx.newPage(),errors=[],requests=[];
   p.setDefaultTimeout(6000);
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{if(!r.url().startsWith('chrome-extension:'))requests.push(r.url())});
   await p.goto(worker.url().replace('open.js','index.html'));
   await p.click('#sample');await p.waitForSelector('.task');
   assert.equal(await p.locator('.task').count(),12);
   await p.locator('.task .group').first().click();await p.fill('#folderName','周末');await p.click('#applyGroup');
   assert.ok((await p.innerText('#folders')).includes('周末'));
   await p.click('#undo');assert.ok(!(await p.innerText('#folders')).includes('周末'));
   await p.click('#export');
   const event=p.waitForEvent('download');await p.click('#build');const file=await event;
   assert.equal(await file.failure(),null);
   assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
   console.log('PASS Edge extension loaded in clean profile, action listener, offline regroup, undo and download.');
 }finally{await ctx.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
