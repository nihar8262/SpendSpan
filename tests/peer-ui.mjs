import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=path.resolve('desktop');
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{
  const relative=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/, '')||'index.html';
  const file=path.resolve(root,relative);
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  try{res.setHeader('content-type',mime[path.extname(file)]||'application/octet-stream');res.end(await readFile(file));}
  catch{res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
  const page=await browser.newPage({viewport:{width:1100,height:760}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{
    window.__TAURI__={
      event:{listen:async(_,callback)=>{window.testProgress=callback;return ()=>{};}},
      core:{invoke:async(command)=>{
        if(command==='defaults')return {receive:'C:\\Temp\\Received',addresses:['192.168.1.20:0'],name:'Test laptop'};
        if(command==='ensure_online')return {url:'',qr:'',fingerprint:'0123456789abcdef',discovery_warning:null};
        if(command==='nearby'){window.nearbyCalls=(window.nearbyCalls||0)+1;return [{id:'peer',name:'Other laptop',address:'https://192.168.1.21:12345'}];}
        if(command==='prepare_peer')return {id:'peer',name:'Other laptop',code:'0123456789ABCDEF'};
        if(command==='poll_access')return {status:'connected'};
        if(command==='remote_files')return [{id:'00000000-0000-0000-0000-000000000001',name:'sample.txt',size:4}];
        if(command==='pick_files')return window.pickBatch?['C:\\Temp\\one.txt','C:\\Temp\\two.txt']:['C:\\Temp\\sample.txt'];
        if(command==='send_remote')return new Promise(resolve=>{window.finishSend=()=>{window.testProgress?.({payload:{file:'sample.txt',sent:4,total:4}});resolve('sample.txt');};});
        if(command==='download_remote')return 'C:\\Temp\\Received\\sample.txt';
        if(command==='received_files')return [{name:'sample.txt',size:4}];
        if(command==='status')return {running:true,shared_files:0,active_transfers:0,sent_bytes:0,devices:[],access_requests:[],events:[],incoming:window.testIncoming||[],outgoing:window.testOutgoing||[]};
        if(command==='decide_upload'){window.testIncoming[0].decision='approved';return null;}
        if(command==='decide_batch'){window.batchDecision=true;for(const item of window.testIncoming.filter(item=>item.batch_id))item.decision='approved';return null;}
        if(command==='send_remote_batch'){window.sentBatch=true;return 2;}
        if(command==='control_upload'){window.testIncoming[0].decision='paused';return null;}
        if(command==='control_outgoing'){window.testOutgoing[0].paused=!window.testOutgoing[0].paused;return null;}
        return null;
      }}
    };
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(()=>document.querySelector('#app-shell').classList.contains('intro-complete'),{},{timeout:20000});
  assert.equal(await page.evaluate(()=>window.nearbyCalls||0),0);
  assert(await page.locator('#phone-panel').isVisible());
  assert.equal(await page.locator('#view-share .page-heading #share-connect').count(),0);
  await page.locator('[data-hub="nearby"]').click();
  assert(await page.locator('#nearby-panel').isVisible());
  assert.equal(await page.evaluate(()=>window.nearbyCalls||0),0);
  assert.equal(await page.locator('#refresh-nearby').textContent(),'Connect');
  assert.equal(await page.locator('.nearby-map').isVisible(),false);
  await page.locator('#refresh-nearby').click();
  assert.equal(await page.locator('#refresh-nearby').textContent(),'Refresh');
  assert(await page.locator('.nearby-map').isVisible());
  await page.locator('.nearby-marker[aria-label="Connect to Other laptop"]').click();
  assert(await page.evaluate(()=>window.nearbyCalls>0));
  assert(await page.locator('#peer-code').isVisible());
  await page.locator('#peer-request').click();
  await page.locator('.remote-section').waitFor({state:'visible',timeout:10000});
  assert(await page.locator('.remote-section').textContent().then(text=>text.includes('Send files')&&text.includes('Receive files')));
  await page.locator('.remote-section button').filter({hasText:'Send files'}).click();
  assert(await page.locator('.remote-section .transfer-progress-row').isVisible());
  assert.equal(await page.locator('.remote-section .transfer-progress-row > progress').count(),1);
  await page.screenshot({path:'test-results/active-transfer-layout.png'});
  await page.locator('.remote-section button[aria-label="Pause laptop transfer"]').click();
  await page.locator('.remote-section button[aria-label="Resume laptop transfer"]').click();
  await page.evaluate(()=>window.finishSend());
  await page.waitForFunction(()=>document.querySelector('.remote-section [role=status]').textContent.includes('Sent 1 file successfully'));
  assert.equal(await page.locator('.remote-progress').evaluate(element=>element.value),4);
  await page.locator('.remote-section button').filter({hasText:'Receive files'}).click();
  await page.locator('.remote-section button').filter({hasText:'Download'}).click();
  await page.waitForFunction(()=>document.querySelector('.remote-section [role=status]').textContent.includes('Received sample.txt'));
  await page.evaluate(()=>{window.testIncoming=[{id:'offer',name:'incoming.pdf',size:1024,received:0,decision:'pending'}];});
  await page.locator('#receive-prompt-name').waitFor({state:'visible',timeout:10000});
  assert.equal(await page.locator('#receive-prompt-name').textContent(),'incoming.pdf');
  assert.equal(await page.locator('#receive-prompt-size').textContent(),'1.00 KB');
  await page.locator('#receive-accept').click();
  assert(await page.locator('#incoming-list .transfer-progress-row').isVisible());
  assert(await page.locator('#incoming-list .transfer-progress-row progress').isVisible());
  await page.locator('#incoming-list button[aria-label="Pause receiving incoming.pdf"]').click();
  await page.locator('#incoming-list button[aria-label="Resume receiving incoming.pdf"]').waitFor();
  await page.evaluate(()=>{window.testIncoming.push({id:'batch-one',name:'one.txt',size:10,received:0,decision:'pending',batch_id:'batch',batch_count:2,batch_index:0},{id:'batch-two',name:'two.txt',size:20,received:0,decision:'pending',batch_id:'batch',batch_count:2,batch_index:1});});
  await page.waitForFunction(()=>document.querySelector('#receive-prompt-name')?.textContent==='2 files offered');
  assert.equal(await page.locator('#receive-prompt-files li').count(),2);
  await page.locator('#receive-accept').click();
  assert(await page.evaluate(()=>window.batchDecision===true));
  await page.evaluate(()=>window.pickBatch=true);
  await page.locator('.remote-section button').filter({hasText:'Send files'}).click();
  await page.waitForFunction(()=>window.sentBatch===true);
  await page.evaluate(()=>{window.testOutgoing=[{id:'phone-download',name:'game.zip',total:2048,sent:1024,paused:false}];});
  await page.locator('#outgoing-list button[aria-label="Pause sending game.zip"]').waitFor();
  await page.locator('#outgoing-list button[aria-label="Pause sending game.zip"]').click();
  await page.locator('#outgoing-list button[aria-label="Resume sending game.zip"]').waitFor();
  assert.equal(await page.locator('#outgoing-list .transfer-progress-row > progress').count(),1);
  await page.locator('#stop-nearby').click();
  assert.equal(await page.locator('#refresh-nearby').textContent(),'Connect');
  assert.equal(await page.locator('.nearby-map').isVisible(),false);
  await page.locator('#refresh-nearby').click();
  assert.equal(await page.locator('#refresh-nearby').textContent(),'Refresh');
  await page.locator('[data-view="settings"]').click();
  await page.locator('#discovery-name').fill('Renamed laptop');
  await page.locator('.device-name-form button').click();
  assert.equal(await page.locator('#local-name').first().textContent(),'Renamed laptopLocal network');
  assert.equal(await page.locator('#discovery-name-status').textContent(),'Device name saved');
  assert.deepEqual(errors,[]);
  console.log('Nearby pairing, send, receive, consent, and pause UI passed');
}finally{await browser.close();server.close();}
