// Standalone desktop regression. Playwright and the browser are test tools only.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const name = 'FlowFolder';
const pageFile = path.resolve(process.argv[2] || path.join(__dirname,'..',name+'.html'));
const captureDir = process.argv[4];
async function check(channel) {
 const b = await chromium.launch({channel,headless:true});
 try {
  const ctx = await b.newContext({locale:'zh-CN',offline:true,viewport:{width:1440,height:900},colorScheme:'light',reducedMotion:'reduce',acceptDownloads:true});
  const p = await ctx.newPage(), failures = [];
  p.setDefaultTimeout(7500);
  p.on('pageerror',e=>failures.push(e.message));
  p.on('request',r=>{if(/^https?:/i.test(r.url())) failures.push('External request')});
  const click = selector=>p.locator(selector).first().click();
  const text = selector=>p.locator(selector).first().innerText();
  const current = ()=>p.locator('html').getAttribute('lang');
  const capture = async key=>{
   await p.evaluate(()=>document.fonts.ready);
   await p.waitForTimeout(200);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Desktop page overflow');
   if(captureDir) {
    fs.mkdirSync(captureDir,{recursive:true});
    await p.screenshot({path:path.join(captureDir,name+'-'+key+'.png')});
   }
  };
  const locale = async id=>{
   await p.locator('#'+id).press('Enter');
   await p.waitForFunction(x=>document.documentElement.lang === x,id==='en'?'en':'zh-CN');
   assert.equal(await p.locator('#'+id).getAttribute('aria-pressed'),'true');
  };
  await p.goto(pathToFileURL(pageFile).href);
  assert.equal(await current(),'en','Use English on the first visit regardless of the system locale');
  assert((await p.title()).includes(name));
  await p.waitForTimeout(320);
  await capture('en');
assert.equal(await text('#choose'),'Choose a folder');
  await click('#sample');
  await p.waitForSelector('#rows .title');
  assert.equal(await p.locator('#rows .title').count(),12);
  await p.locator('#rows [type=checkbox]').first().check();
  await click('#move');
  await p.fill('#folderName','测试检查');
  await click('#applyGroup');
  assert.match(await text('#folders'),/测试检查/);
  await capture('action');
  await locale('zh');
  assert.match(await text('#folders'),/测试检查/);
  assert.equal(await text('#home'),'返回首页');
  await click('#home');
  await click('#conflict');
  await p.waitForSelector('#alert:visible');
  await click('#issues');
  await p.locator('#rows .title').first().click();
  await p.waitForSelector('#filename');
  await capture('zh');
  await p.fill('#filename','web-unique.yml');
  await click('#applyName');
  await p.waitForSelector('#alert',{state:'hidden'});
  await click('#export');
  assert.match(await text('#body'),/恢复原件.zip/);
  await click('#close');
  assert.equal(await current(),'zh-CN');
  await p.reload();
  assert.equal(await current(),'zh-CN','Remember the language');
  await locale('en');
  await p.reload();
  assert.equal(await current(),'en','Remember English when selected again');
  for(const [w,h] of [[1280,720],[1024,720],[760,500]]) {
   await p.setViewportSize({width:w,height:h});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Desktop window overflow at '+w);
  }
  await ctx.close();
  const blocked=await b.newContext({offline:true,locale:'zh-CN'});
  const fresh=await blocked.newPage();
  fresh.on('pageerror',e=>failures.push(e.message));
  await fresh.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Disabled','SecurityError')}}));
  await fresh.goto(pathToFileURL(pageFile).href);
  assert.equal(await fresh.locator('html').getAttribute('lang'),'en');
  await fresh.locator('#zh').click({timeout:5000});
  assert.equal(await fresh.locator('html').getAttribute('lang'),'zh-CN');
  await blocked.close();
  assert.deepEqual(failures,[]);
  console.log('PASS',name,channel,b.version(),'offline desktop workflow, language retention, storage unavailable');
 } finally {await b.close()}
}
(async()=>{for (const c of process.argv[3]?[process.argv[3]]:['msedge','chrome'])await check(c)})().catch(e=>{console.error(e);process.exitCode=1});
