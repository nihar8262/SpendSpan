const $ = selector => document.querySelector(selector);
$('#view-guide .panel .hint').textContent='If the laptop clears its shared files, this phone stays paired. If the laptop closes or disconnects everyone, scan a fresh QR code.';
function headingDeviceIcon(selector,path){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('device-heading-icon');svg.innerHTML=path;$(selector).prepend(svg);}
headingDeviceIcon('#view-downloads .page-heading h2','<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M2 19h20l-2-3H4l-2 3Z"/>');
headingDeviceIcon('#view-send .page-heading h2','<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>');
const filesEmpty=document.createElement('p');filesEmpty.className='files-empty';filesEmpty.textContent='No files shared in this session';filesEmpty.hidden=true;$('#files').after(filesEmpty);
let listing=[],shown=0,queue=[],busy=false,paused=false,controller=null;
const selectedDownloads=new Set();
let separateDownloadIndex=0;
function archiveName(files){
  const custom=$('#zip-name').value.trim().replace(/\.zip$/i,'');
  const first=files[0]?.name.split('/').pop()?.replace(/\.[^.]+$/,'')||'SendSpan';
  return `${custom|| (files.length===1?first:`SendSpan-${files.length}-files`)}.zip`;
}
function archiveUrl(files){return `/api/archive?${new URLSearchParams({ids:files.map(file=>file.id).join(','),name:archiveName(files)})}`;}
function updateDownloadSelection(){
  const count=selectedDownloads.size;
  $('#selected-count').textContent=count>64?`${count} selected · choose at most 64 per ZIP`:count>4?`${count} selected · separate downloads support up to 4; ZIP supports up to 64`:`${count} selected`;
  const files=listing.filter(file=>selectedDownloads.has(file.id));
  const link=$('#download-selected');
  link.setAttribute('aria-disabled',String(count===0||count>64));
  link.href=count>0&&count<=64?archiveUrl(files):'#';
  link.download=archiveName(files);
  const separate=$('#download-selected-files');
  separate.setAttribute('aria-disabled',String(count===0||count>4||separateDownloadIndex>=count));
  separate.textContent=separateDownloadIndex?separateDownloadIndex>=count?'All files requested':`Download next file (${separateDownloadIndex+1}/${count})`:`Download selected files (${count})`;
  const next=files[separateDownloadIndex];
  separate.href=next&&count<=4?`/api/files/${encodeURIComponent(next.id)}`:'#';
  separate.download=next?.name.split('/').pop()||'';
  $('#clear-selection').disabled=count===0;
  $('#download-check').disabled=listing.length===0;
  const all=$('#download-all');all.href=`/api/archive?${new URLSearchParams({name:archiveName(listing)})}`;all.download=archiveName(listing);
}
$('#zip-name').addEventListener('input',updateDownloadSelection);
function selectionChanged(){separateDownloadIndex=0;updateDownloadSelection();}
$('#clear-selection').addEventListener('click',()=>{selectedDownloads.clear();for(const input of document.querySelectorAll('#files input[type=checkbox]'))input.checked=false;selectionChanged();});
$('#download-selected-files').addEventListener('click',event=>{
  const files=listing.filter(file=>selectedDownloads.has(file.id));
  if(files.length===0||files.length>4||separateDownloadIndex>=files.length){event.preventDefault();return;}
  const file=files[separateDownloadIndex];
  separateDownloadIndex++;
  downloadProgress.hidden=true;
  downloadState('browser',`Requested ${separateDownloadIndex} of ${files.length}: ${file.name}. Check Chrome Downloads${separateDownloadIndex<files.length?'; tap Download next file when ready': ' for completion'}.`,`${separateDownloadIndex}/${files.length}`);
  // Keep this click's native href intact until Chrome has started its download.
  setTimeout(updateDownloadSelection,0);
});
$('#download-selected').addEventListener('click',event=>{
  if($('#download-selected').getAttribute('aria-disabled')==='true'){event.preventDefault();return;}
  downloadProgress.hidden=true;
  downloadState('browser',`Preparing ${selectedDownloads.size} selected files as ${archiveName(listing.filter(file=>selectedDownloads.has(file.id)))}. Chrome will show the download when preparation finishes.`,'In Chrome');
});
$('#download-check').addEventListener('click',async()=>{
  const file=listing[0];if(!file)return;
  const check=$('#download-check');check.disabled=true;
  $('#download-percent').textContent='';
  downloadState('checking','Checking the paired download connection…','');
  try{
    const response=await fetch(`/api/files/${encodeURIComponent(file.id)}`,{headers:{Range:'bytes=0-0'},cache:'no-store'});
    if(response.status!==206)throw new Error(response.ok?`Unexpected response ${response.status}`:`Server returned ${response.status}: ${await response.text()}`);
    const bytes=await response.arrayBuffer();
    if(bytes.byteLength!==1)throw new Error('The test download ended before its byte arrived.');
    downloadState('complete','Download connection works. If Chrome still shows Paused, retry from Chrome Downloads or check its site download permission.','Connection OK');
  }catch(error){downloadState('error',`Download connection failed: ${error.message}`,'Check failed');}
  finally{check.disabled=false;}
});
function showView(view){for(const element of document.querySelectorAll('.view'))element.hidden=element.id!==`view-${view}`;for(const button of document.querySelectorAll('.nav')){const active=button.dataset.view===view;button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');}}
for(const button of document.querySelectorAll('.nav'))button.addEventListener('click',()=>showView(button.dataset.view));
function size(bytes){if(bytes<1024)return `${bytes} B`;const units=['KB','MB','GB','TB'];let value=bytes;let index=-1;do{value/=1024;index++;}while(value>=1024&&index<units.length-1);return `${value.toFixed(value>=10?1:2)} ${units[index]}`;}
function timeLeft(seconds){if(!Number.isFinite(seconds)||seconds<0)return 'Calculating time…';if(seconds<60)return `${Math.max(1,Math.ceil(seconds))}s left`;const minutes=Math.ceil(seconds/60);if(minutes<60)return `${minutes}m left`;return `${Math.floor(minutes/60)}h ${minutes%60}m left`;}
function etaTracker(){let lastBytes=null,lastTime=0,lastMove=0,rate=0;return (bytes,total)=>{if(!total||bytes>=total)return '';const now=performance.now();if(lastBytes!==null&&bytes>=lastBytes&&now-lastTime<15000){const instant=(bytes-lastBytes)*1000/Math.max(1,now-lastTime);if(instant>0){rate=rate?rate*.65+instant*.35:instant;lastMove=now;}else if(now-lastMove>10000)rate=0;}else if(lastBytes!==null)rate=0;lastBytes=bytes;lastTime=now;return rate>0?timeLeft((total-bytes)/rate):'Calculating time…';};}
async function api(url,options={}){const response=await fetch(url,options);if(!response.ok){const error=new Error(await response.text());error.status=response.status;throw error;}return response;}
const MAX_MEMORY_DOWNLOAD=128*1024*1024;
let downloading=false;
const downloadProgress=$('#download-progress');
const downloadActivity=$('#download-activity');
function downloadState(state,message,percent=''){
  downloadActivity.hidden=false;
  downloadActivity.dataset.state=state;
  $('#download-status').textContent=message;
  if(percent!=='')$('#download-percent').textContent=percent;
}
function showDownloadProgress(received,expected){$('#download-activity').hidden=false;downloadProgress.hidden=false;if(expected){downloadProgress.value=Math.min(100,received/expected*100);downloadProgress.setAttribute('aria-valuetext',`${Math.round(downloadProgress.value)}%`);$('#download-percent').textContent=`${Math.round(downloadProgress.value)}%`;}else{downloadProgress.removeAttribute('value');downloadProgress.setAttribute('aria-valuetext',`${size(received)} received`);$('#download-percent').textContent=size(received);}}
function downloadFile(event,url,name,knownSize){
  if(downloading){event.preventDefault();return;}
  // Android's file picker / streamed writes bypass Chrome's Downloads UI and
  // can spend a long time finalizing a large file after network progress ends.
  // Let the original link gesture go straight to Chrome's download manager.
  const archive=new URL(url,location.href).pathname==='/api/archive';
  if(/Android/i.test(navigator.userAgent)||archive){
    downloadProgress.hidden=true;
    downloadState('browser',archive?`Preparing ${name} on the laptop. Chrome will show it after preparation; wait for Chrome to report completion.`:`Chrome is downloading ${name}. Check Chrome Downloads for progress and time remaining; wait for its completion notification before opening the file.`,'In Chrome');
    return;
  }
  const picker=typeof window.showSaveFilePicker==='function';
  // Browsers without direct-to-disk saving still need their native manager for
  // game-sized files. Small files stay inside the paired browser session.
  if(!picker&&knownSize>MAX_MEMORY_DOWNLOAD){downloadProgress.hidden=true;downloadState('browser','Chrome is saving this file. Wait for its download notification to say complete before opening it.','In Chrome');return;}
  event.preventDefault();
  downloading=true;
  const status=$('#download-status');
  downloadActivity.dataset.state='active';
  showDownloadProgress(0,knownSize);
  status.textContent=`Preparing ${name}…`;
  // The picker must be opened directly from the click gesture, before fetch.
  let handle;
  try{handle=picker?window.showSaveFilePicker({suggestedName:name}):null;}
  catch(error){if(knownSize>MAX_MEMORY_DOWNLOAD){downloading=false;downloadProgress.hidden=true;status.textContent=`Cannot open save picker: ${error.message}`;return;}handle=null;}
  (async()=>{
    let writer;
    try{
      let fileHandle;
      try{fileHandle=handle?await handle:null;}
      catch(error){if(error.name==='AbortError')throw error;if(knownSize>MAX_MEMORY_DOWNLOAD)throw error;fileHandle=null;}
      const response=await api(url,{cache:'no-store'});
      const expected=Number(response.headers.get('content-length'))||knownSize||0;
      showDownloadProgress(0,expected);
      if(!fileHandle&&expected>MAX_MEMORY_DOWNLOAD){await response.body?.cancel();downloadProgress.hidden=true;downloadState('browser','Chrome is saving this file. Wait for its download notification to say complete before opening it.','In Chrome');const link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();return;}
      const reader=response.body?.getReader();
      if(!reader)throw new Error('This browser cannot stream the download.');
      if(fileHandle)writer=await fileHandle.createWritable();
      const chunks=[];let received=0;const estimate=etaTracker();
      while(true){const {done,value}=await reader.read();if(done)break;received+=value.byteLength;
        if(!writer&&received>MAX_MEMORY_DOWNLOAD){await reader.cancel();throw new Error('Download exceeds this browser’s in-memory limit. Use a browser with direct file saving.');}
        if(writer)await writer.write(value);else chunks.push(value);
        showDownloadProgress(received,expected);
        const remaining=estimate(received,expected);status.textContent=`Downloading ${name}: ${size(received)}${expected?` / ${size(expected)} (${Math.floor(received/expected*100)}%)${remaining?` · ${remaining}`:''}`:''}`;
      }
      if(expected&&received!==expected)throw new Error(`Download stopped early at ${size(received)} of ${size(expected)}.`);
      if(writer){downloadState('saving',`Saving ${name} to this device…`);await writer.close();writer=null;showDownloadProgress(received,received);downloadState('complete',`Successfully downloaded ${name} (${size(received)}).`,'Complete');}
      else{const blob=new Blob(chunks,{type:response.headers.get('content-type')||'application/octet-stream'});const objectUrl=URL.createObjectURL(blob);const link=document.createElement('a');link.href=objectUrl;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);downloadProgress.hidden=true;downloadState('browser',`${name} transferred to Chrome. Wait for Chrome’s download notification to say complete before opening it.`,'In Chrome');}
    }catch(error){if(writer)await writer.abort().catch(()=>{});downloadProgress.hidden=true;downloadState('error',error.name==='AbortError'?'Download cancelled.':`Download failed: ${error.message}`);}
    finally{downloading=false;}
  })();
}
function more(){
  const list=$('#files');list.replaceChildren();
  const root={folders:new Map(),files:[]};
  for(const file of listing){const parts=file.name.split('/').filter(Boolean);let node=root;for(const part of parts.slice(0,-1)){if(!node.folders.has(part))node.folders.set(part,{folders:new Map(),files:[]});node=node.folders.get(part);}node.files.push({file,name:parts.at(-1)||file.name});}
  let number=0;
  function render(node,target){
    for(const [name,child] of node.folders){const li=document.createElement('li');li.className='folder-row';const details=document.createElement('details');const summary=document.createElement('summary');const select=document.createElement('input');select.type='checkbox';select.setAttribute('aria-label',`Select folder ${name}`);select.addEventListener('click',event=>event.stopPropagation());select.addEventListener('change',()=>{for(const input of details.querySelectorAll('.file-row input[type=checkbox]')){input.checked=select.checked;input.dispatchEvent(new Event('change'));}});summary.append(select,document.createTextNode(name));details.append(summary);const children=document.createElement('ol');children.className='file-list tree-children';render(child,children);details.append(children);li.append(details);target.append(li);}
    for(const {file,name} of node.files){const li=document.createElement('li');li.className='file-row';const select=document.createElement('input');select.type='checkbox';select.checked=selectedDownloads.has(file.id);select.setAttribute('aria-label',`Select ${name}`);select.addEventListener('change',()=>{if(select.checked)selectedDownloads.add(file.id);else selectedDownloads.delete(file.id);selectionChanged();});const link=document.createElement('a');const index=document.createElement('span');index.className='file-number';index.textContent=String(++number);const title=document.createElement('span');title.textContent=name;const meta=document.createElement('small');meta.textContent=size(file.size);link.append(index,title,meta);link.href=`/api/files/${encodeURIComponent(file.id)}`;link.download=name;link.addEventListener('click',event=>downloadFile(event,link.href,name,file.size));li.append(select,link);target.append(li);}
  }
  render(root,list);shown=listing.length;$('#more').hidden=true;
}
async function refresh(){listing=await(await api('/api/files')).json();selectedDownloads.clear();selectionChanged();shown=0;$('#files').replaceChildren();more();filesEmpty.hidden=listing.length>0;$('#status').textContent='Connected. Session lasts one hour.';}
setInterval(()=>{if(listing.length===0&&!$('#view-downloads').hidden&&!document.hidden)refresh().catch(error=>$('#status').textContent=error.message);},5000);
async function boot(){const secret=new URLSearchParams(location.hash.slice(1)).get('pair');history.replaceState(null,'','/');if(secret)await api('/api/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret})});await refresh();}
$('#refresh').addEventListener('click',()=>refresh().catch(e=>$('#status').textContent=e.message));$('#more').addEventListener('click',more);
$('#download-all').addEventListener('click',event=>downloadFile(event,$('#download-all').href,$('#download-all').download,0));
function controls(){$('#send').disabled=busy||!queue.some(item=>!item.done);$('#pause').disabled=!busy;$('#cancel').disabled=!queue.length;$('#upload').disabled=busy||queue.some(item=>item.id&&!item.done);$('#folder').disabled=$('#upload').disabled;}
function renderSendList(){const list=$('#send-list');list.replaceChildren();queue.forEach((item,index)=>{const row=document.createElement('li');const number=document.createElement('span');number.className='file-number';number.textContent=String(index+1);const name=document.createElement('span');name.className='queue-name';name.textContent=item.file.webkitRelativePath||item.file.name;const meta=document.createElement('small');meta.textContent=`${size(item.file.size)} · ${item.done?'Sent':item.id?'Queued':'Ready'}`;row.append(number,name,meta);list.append(row);});}
function select(input){queue=Array.from(input.files,file=>({file,id:null,done:false}));$('#selection').textContent=`${queue.length} file(s) selected`;$('#progress').value=0;renderSendList();controls();}
$('#upload').addEventListener('change',()=>select($('#upload')));$('#folder').addEventListener('change',()=>select($('#folder')));
$('#pause').addEventListener('click',()=>{paused=true;controller?.abort();});
$('#cancel').addEventListener('click',async()=>{paused=true;controller?.abort();$('#transfer').textContent='Cancelling transfer…';while(busy)await new Promise(r=>setTimeout(r,50));for(const item of queue){if(item.id)try{await api(`/api/uploads/${item.id}`,{method:'DELETE'});}catch{}}queue=[];renderSendList();$('#upload').value='';$('#folder').value='';$('#transfer').textContent='Cancelled. Completed files remain on the laptop.';controls();});
$('#send').addEventListener('click',async()=>{
  busy=true;paused=false;controls();const started=performance.now();let sent=0;const estimate=etaTracker();const batchSize=queue.reduce((sum,item)=>sum+item.file.size,0);
  try{
    if(queue.length>64)throw new Error('Choose at most 64 files per transfer batch.');
    if(queue.length>1&&queue.every(item=>!item.id&&!item.done)){
      const batchId=crypto.randomUUID();
      for(const [index,item] of queue.entries()){
        if(paused)break;
        $('#transfer').textContent=`Preparing file ${index+1} of ${queue.length} for one approval…`;
        const result=await(await api('/api/uploads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:item.file.webkitRelativePath||item.file.name,size:item.file.size,batch_id:batchId,batch_count:queue.length,batch_index:index})})).json();item.id=result.id;
      }
      renderSendList();
    }
    for(const item of queue){if(item.done)continue;if(paused)break;
    if(!item.id){const result=await(await api('/api/uploads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:item.file.webkitRelativePath||item.file.name,size:item.file.size})})).json();item.id=result.id;}
    let state=await(await api(`/api/uploads/${item.id}`)).json();let failures=0;
    const approvalDeadline=performance.now()+300000;
    while(state.decision==='pending'&&!paused){
      if(performance.now()>=approvalDeadline)throw new Error('Receiver did not accept the transfer within five minutes.');
      $('#transfer').textContent=`Waiting for the laptop to accept ${item.file.name} (${size(item.file.size)})…`;
      await new Promise(resolve=>setTimeout(resolve,750));
      if(!paused)state=await(await api(`/api/uploads/${item.id}`)).json();
    }
    if(paused)break;
    if(state.decision!=='approved')throw new Error(`The laptop rejected ${item.file.name}.`);
    while(state.offset<item.file.size&&!paused){
      const buffer=await item.file.slice(state.offset,state.offset+4*1024*1024).arrayBuffer();const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),b=>b.toString(16).padStart(2,'0')).join('');
      controller=new AbortController();
      try{state=await(await api(`/api/uploads/${item.id}`,{method:'PUT',headers:{'Upload-Offset':String(state.offset),'X-Chunk-SHA256':hash},body:buffer,signal:controller.signal})).json();sent+=buffer.byteLength;failures=0;}
      catch(e){
        if(paused)break;
        if(e.status===429){
          const pauseDeadline=performance.now()+300000;
          do{
            if(performance.now()>=pauseDeadline)throw new Error('The laptop paused this transfer for over five minutes. Tap Send / resume to retry.');
            $('#transfer').textContent=`Paused by the laptop: ${item.file.name}`;
            await new Promise(r=>setTimeout(r,750));
            if(paused)break;
            state=await(await api(`/api/uploads/${item.id}`)).json();
          }while(state.decision==='paused');
          if(paused)break;
          if(state.decision!=='approved')throw new Error(`The laptop cancelled ${item.file.name}.`);
          continue;
        }
        if(e.status&&e.status!==409)throw e;
        if(++failures>3)throw new Error('Connection interrupted. Tap Send / resume to continue.');
        await new Promise(r=>setTimeout(r,1000));state=await(await api(`/api/uploads/${item.id}`)).json();
        if(state.decision==='rejected')throw new Error(`The laptop cancelled ${item.file.name}.`);
        continue;
      }
      $('#progress').value=item.file.size?state.offset/item.file.size*100:100;const speed=sent/Math.max(.001,(performance.now()-started)/1000)/1048576;const batchDone=queue.reduce((sum,queued)=>sum+(queued.done?queued.file.size:queued===item?state.offset:0),0);const remaining=estimate(batchDone,batchSize);$('#transfer').textContent=`${item.file.name}: ${Math.round($('#progress').value)}% · ${speed.toFixed(1)} MiB/s${remaining?` · ${remaining}`:''}`;
    }
    if(paused)break;
    await api(`/api/uploads/${item.id}/complete`,{method:'POST'});item.done=true;renderSendList();$('#progress').value=100;$('#transfer').textContent=`Saved ${item.file.name} (${size(item.file.size)}).`;
    await api(`/api/uploads/${item.id}`,{method:'DELETE'});item.id=null;
  }if(paused)$('#transfer').textContent='Paused. Tap Send / resume within 15 minutes.';else if(queue.every(item=>item.done)){$('#selection').textContent=`All ${queue.length} files saved. Choose files again to send more.`;$('#upload').value='';$('#folder').value='';}
  }catch(e){$('#transfer').textContent=e.message;}finally{if(queue.length>1&&queue.some(item=>!item.id&&!item.done)&&queue.some(item=>item.id)){for(const item of queue){if(item.id)try{await api(`/api/uploads/${item.id}`,{method:'DELETE'});}catch{}item.id=null;}renderSendList();}busy=false;controller=null;controls();}
});
boot().catch(e=>$('#status').textContent=e.message);
