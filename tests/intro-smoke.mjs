import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=path.resolve('desktop');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'};
const server=createServer(async(req,res)=>{
  const name=req.url==='/'?'index.html':decodeURIComponent(req.url.slice(1));
  const file=path.resolve(root,name);
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  try{const body=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}).end(body);}catch{res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
  const page=await browser.newPage({viewport:{width:1100,height:760}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async command=>command==='defaults'?{addresses:['127.0.0.1:0'],receive:'C:\\Downloads'}:null}};});
  await page.goto(`http://127.0.0.1:${server.address().port}/`,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#intro-layer')?.classList.contains('playing')||document.querySelector('#app-shell')?.classList.contains('intro-complete'));
  await mkdir('test-results',{recursive:true});
  await page.waitForTimeout(700);
  await page.screenshot({path:'test-results/intro.png'});
  await page.waitForFunction(()=>document.querySelector('#app-shell').classList.contains('intro-complete'));
  assert.equal(await page.locator('#intro-layer').evaluate(element=>element.hidden),true);
  assert.equal(await page.title(),'SendSpan');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#app-shell').classList.contains('intro-complete'));
  assert.equal(await page.locator('#intro-layer').evaluate(element=>element.hidden),true);
  assert.deepEqual(errors,[]);
  console.log('Intro animation and reduced-motion fallback passed');
}finally{await browser.close();server.close();}
