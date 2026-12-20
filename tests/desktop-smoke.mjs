import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import net from 'node:net';
import tls from 'node:tls';
import https from 'node:https';
import { createHash, X509Certificate } from 'node:crypto';
import assert from 'node:assert/strict';

const results=path.resolve('test-results');await mkdir(results,{recursive:true});
const root=await mkdtemp(path.join(results,'desktop-'));const receive=path.join(root,'received');await mkdir(receive);
const shared=path.join(root,"report's.txt");await writeFile(shared,'LanShare desktop download fixture\n');
const upload=path.join(root,'phone.txt');await writeFile(upload,'LanShare phone upload fixture\n');
const largeUpload=path.join(root,'resume.bin');const largeBytes=Buffer.alloc(5*1024*1024,0x5a);await writeFile(largeUpload,largeBytes);
const port=await new Promise(resolve=>{const listener=net.createServer();listener.listen(0,'127.0.0.1',()=>{const p=listener.address().port;listener.close(()=>resolve(p));});});
const exe=path.resolve(process.env.LANSHARE_EXE||'target/debug/lanshare-desktop.exe');
const child=spawn(exe,[],{windowsHide:true,env:{...process.env,WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS:`--remote-debugging-port=${port} --remote-debugging-address=127.0.0.1`,WEBVIEW2_USER_DATA_FOLDER:path.join(root,'webview')},stdio:['ignore','pipe','pipe']});
let processError;child.on('error',e=>processError=e);let diagnostics='';child.stderr.on('data',b=>diagnostics+=b.toString());
let desktop,phoneBrowser,desktopPage,phonePage;
try{
  for(let i=0;i<120;i++){if(processError)throw processError;if(child.exitCode!==null)throw new Error(`Desktop exited: ${child.exitCode}\n${diagnostics}`);try{desktop=await chromium.connectOverCDP(`http://127.0.0.1:${port}`);break;}catch{await new Promise(r=>setTimeout(r,500));}}
  assert(desktop,'Desktop WebView2 did not start');
  const context=desktop.contexts()[0];let page;
  for(let i=0;i<40;i++){page=context.pages().find(p=>!p.url().startsWith('devtools:'));if(page)break;await new Promise(r=>setTimeout(r,250));}
  assert(page,'No desktop webview');desktopPage=page;page.setDefaultTimeout(20000);page.on('console',m=>{if(m.type()==='error')console.error('WEBVIEW',m.text());});page.on('pageerror',e=>console.error('WEBVIEW ERROR',e.message));await page.waitForSelector('#start',{state:'attached',timeout:60000});await page.waitForFunction(()=>document.querySelector('#app-shell').classList.contains('intro-complete'),{},{timeout:30000});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.waitForFunction(()=>Boolean(document.querySelector('#receive').textContent.trim()));
  await page.evaluate(receiveDir=>rebind('127.0.0.1:0',receiveDir),receive);
  await page.waitForFunction(()=>document.querySelector('#badge').textContent==='Available nearby',{},{timeout:15000});
  await page.evaluate(({receiveDir,share})=>{receive=receiveDir;paths=[share];document.querySelector('#receive').textContent=receive;renderFiles();},{receiveDir:receive,share:shared});
  await page.locator('[data-view="share"]').click();await page.locator('#start').click();
  await page.waitForFunction(()=>document.querySelector('#badge').textContent==='Sharing files',{},{timeout:15000});
  await page.locator('[data-hub="phone"]').click();await page.locator('#pair').click();await page.waitForSelector('#qr img');await page.waitForFunction(()=>document.querySelector('#qr img').complete&&document.querySelector('#qr img').naturalWidth>0);
  const pairing=await page.locator('#url').textContent();const fingerprint=(await page.locator('#fingerprint').textContent()).split(': ')[1];
  const url=new URL(pairing);
  // Trust only the ephemeral certificate whose fingerprint matches the desktop.
  const certificate=await new Promise((resolve,reject)=>{const socket=tls.connect({host:url.hostname,port:Number(url.port),rejectUnauthorized:false},()=>{const raw=socket.getPeerCertificate().raw;socket.end();resolve(raw);});socket.on('error',reject);});
  assert.equal(createHash('sha256').update(certificate).digest('hex'),fingerprint);
  const spki=new X509Certificate(certificate).publicKey.export({type:'spki',format:'der'});const pin=createHash('sha256').update(spki).digest('base64');
  phoneBrowser=await chromium.launch({channel:'msedge',headless:true,args:[`--ignore-certificate-errors-spki-list=${pin}`]});
  const phoneContext=await phoneBrowser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
  const phone=await phoneContext.newPage();phone.setDefaultTimeout(20000);phonePage=phone;phone.on('pageerror',e=>errors.push(e.message));
  await phone.goto(pairing);await phone.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Connected'));
  await page.waitForFunction(()=>document.querySelector('#connected-count').textContent.includes('1 connected'));
  assert.equal(await phone.locator('#files a').count(),1,'A paired phone must see the shared file');
  assert.equal(await page.title(),'SendSpan');assert.equal(await phone.title(),'SendSpan');assert(await phone.locator('.brand-logo').evaluate(img=>img.complete&&img.naturalWidth>0));
  assert.equal(new URL(phone.url()).hash,'');assert.equal(await phone.evaluate(()=>localStorage.length),0);
  await phone.evaluate(()=>Object.defineProperty(window,'showSaveFilePicker',{value:undefined,configurable:true,writable:true}));
  const downloadWait=phone.waitForEvent('download');await phone.locator('#files a').click();const download=await downloadWait;assert.equal(download.suggestedFilename(),"report's.txt");const downloaded=path.join(root,'downloaded.txt');await download.saveAs(downloaded);assert.equal(await readFile(downloaded,'utf8'),await readFile(shared,'utf8'));
  await phone.waitForFunction(()=>document.querySelector('#download-activity').dataset.state==='browser');
  assert((await phone.locator('#download-status').textContent()).includes('Chrome'));
  const zipWait=phone.waitForEvent('download');await phone.locator('#download-all').click();const zipDownload=await zipWait;assert.equal(zipDownload.suggestedFilename(),"report's.zip");await zipDownload.saveAs(path.join(root,'downloaded.zip'));
  await phone.evaluate(()=>{window.savedChunks=[];window.showSaveFilePicker=()=>Promise.resolve({createWritable:async()=>({write:async chunk=>window.savedChunks.push(...chunk),close:async()=>{},abort:async()=>{}})});});
  await phone.locator('#files a').click();await phone.waitForFunction(()=>document.querySelector('#download-activity').dataset.state==='complete');assert.equal(await phone.locator('#download-progress').evaluate(element=>element.value),100);assert.equal(await phone.evaluate(()=>new TextDecoder().decode(new Uint8Array(window.savedChunks))),await readFile(shared,'utf8'));
  await phone.locator('[data-view="send"]').click();
  await phone.locator('#upload').setInputFiles(upload);await phone.locator('#send').click();await page.locator('.receive-prompt').waitFor({state:'visible'});await page.locator('#receive-accept').click();await phone.waitForFunction(()=>document.querySelector('#selection').textContent.startsWith('All '));assert.equal(await readFile(path.join(receive,'phone.txt'),'utf8'),await readFile(upload,'utf8'));
  // Pause after the server commits a chunk but before the browser receives its
  // acknowledgment. Resume must query the server offset instead of duplicating bytes.
  let committed,release;const firstCommitted=new Promise(r=>committed=r);const released=new Promise(r=>release=r);let intercepted=false;
  await phone.route('**/api/uploads/*',async route=>{if(route.request().method()==='PUT'&&!intercepted){intercepted=true;const request=route.request();const headers=await request.allHeaders();const response=await new Promise((resolve,reject)=>{const req=https.request(request.url(),{method:'PUT',headers,ca:new X509Certificate(certificate).toString()},res=>{const chunks=[];res.on('data',chunk=>chunks.push(chunk));res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body:Buffer.concat(chunks)}));});req.on('error',reject);req.end(request.postDataBuffer());});assert.equal(response.status,200);committed();await released;await route.fulfill(response).catch(()=>{});}else await route.continue();});
  await phone.locator('#upload').setInputFiles(largeUpload);await phone.locator('#send').click();await page.locator('.receive-prompt').waitFor({state:'visible'});await page.locator('#receive-accept').click();await Promise.race([firstCommitted,new Promise((_,reject)=>setTimeout(()=>reject(new Error('First upload chunk did not commit')),15000))]);
  await phone.locator('#pause').click();release();await phone.waitForFunction(()=>document.querySelector('#transfer').textContent.startsWith('Paused'));
  await phone.unroute('**/api/uploads/*');await phone.locator('#send').click();await phone.waitForFunction(()=>document.querySelector('#selection').textContent.startsWith('All '));assert.deepEqual(await readFile(path.join(receive,'resume.bin')),largeBytes);
  assert(!(await phone.locator('#transfer').textContent()).includes('SHA-256'));
  assert.equal(await phone.locator('#files').evaluate(element=>element.tagName),'OL');
  await page.waitForFunction(()=>document.querySelector('#devices button')!==null);assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Phone layout must not scroll horizontally');await page.screenshot({path:path.join(results,'desktop.png'),fullPage:true});await phone.screenshot({path:path.join(results,'phone.png'),fullPage:true});
  assert.equal(await page.locator('[data-view="downloads"]').count(),0);
  await page.locator('[data-view="history"]').click();await page.waitForFunction(()=>document.querySelector('#history').textContent.includes('phone.txt'));assert(await page.locator('#history .history-received').count()>0);
  await page.locator('#history-filter').selectOption('pdf');assert.equal(await page.locator('#history li').count(),0);
  await page.locator('#history-filter').selectOption('other');assert(await page.locator('#history li').count()>0);
  await page.locator('#history input').first().check();page.once('dialog',dialog=>dialog.accept());await page.locator('#delete-selected').click();
  page.once('dialog',dialog=>dialog.accept());await page.locator('#delete-all').click();assert.equal(await page.locator('#history li').count(),0);
  await page.locator('[data-view="share"]').click();await page.locator('[data-hub="nearby"]').click();await page.locator('#devices button').first().click();await page.waitForFunction(()=>document.querySelector('#connected-count').textContent.startsWith('0 connected'));const revokedStatus=await phone.evaluate(async()=>(await fetch('/api/files')).status);assert.equal(revokedStatus,401,'Revoked phone must lose API access');await phone.locator('[data-view="downloads"]').click();await phone.locator('#refresh').click();await phone.waitForFunction(()=>document.querySelector('#status').textContent.includes('Pair this device'));
  await page.locator('[data-hub="phone"]').click();await page.locator('#pair').click();await page.waitForFunction(previous=>document.querySelector('#url').textContent!==previous,pairing);const next=await page.locator('#url').textContent();assert.notEqual(next,pairing);
  await page.locator('#stop').click();await page.waitForFunction(()=>document.querySelector('#badge').textContent==='Available nearby');
  await page.waitForFunction(()=>document.querySelector('#pick').disabled===false);
  assert.equal(await page.locator('#files li').count(),0);
  await page.evaluate(share=>{paths=[share];renderFiles();},shared);
  await page.locator('#start').click();await page.waitForFunction(()=>document.querySelector('#badge').textContent==='Sharing files');
  await page.locator('#stop').click();await page.waitForFunction(()=>document.querySelector('#badge').textContent==='Available nearby');
  assert.deepEqual(errors,[]);console.log(JSON.stringify({passed:true,checks:['native window and IPC','branded startup completes','start/stop/reselect/start','QR pairing URL','certificate fingerprint','mobile viewport without horizontal overflow','download bytes and filename','upload bytes','pause/resume after lost chunk acknowledgment','separate views and received-file listing','history single and multiple delete','device revocation','new pairing QR','no JavaScript errors'],screenshots:['test-results/desktop.png','test-results/phone.png']},null,2));
}catch(error){console.error(error);for(const [name,page] of [['desktop',desktopPage],['phone',phonePage]]){if(page){await page.screenshot({path:path.join(results,`${name}-failure.png`),fullPage:true}).catch(()=>{});console.error(name,await page.locator('#status').textContent().catch(()=>''),await page.locator('#transfer').textContent({timeout:1000}).catch(()=>''),await page.evaluate(()=>({shell:document.querySelector('#app-shell')?.className,layer:document.querySelector('#intro-layer')?.outerHTML.slice(0,160),scripts:[...document.scripts].map(s=>s.src)})).catch(()=>''));}}throw error;}finally{child.kill();await Promise.race([Promise.allSettled([phoneBrowser?.close(),desktop?.close()]),new Promise(r=>setTimeout(r,3000))]);}
