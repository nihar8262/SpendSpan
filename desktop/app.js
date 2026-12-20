const invoke = window.__TAURI__.core.invoke;
let paths = [], receive = '', running = false, sharing = false, polling = false;
let selectedPeer=null, waitingForAccess=false, peerConnected=false;
let lastRemoteProgress=null;
const transferRates=new Map();
let remoteDownloadActive=false;
let lastTransferSample=null;
let lastPendingRequestIds=new Set();
let pairingVisibleUntil=0;
const $ = selector => document.querySelector(selector);
const outgoingList=document.createElement('ol');outgoingList.id='outgoing-list';outgoingList.setAttribute('aria-label','Files being sent');$('.activity-heading').after(outgoingList);
const incomingList=document.createElement('ol');incomingList.id='incoming-list';incomingList.setAttribute('aria-label','Files being received');outgoingList.after(incomingList);
const receivePrompt=document.createElement('dialog');receivePrompt.id='receive-prompt';receivePrompt.className='receive-prompt';receivePrompt.setAttribute('aria-labelledby','receive-prompt-title');
receivePrompt.innerHTML='<h3 id="receive-prompt-title">Incoming transfer</h3><p id="receive-prompt-name"></p><ol id="receive-prompt-files" class="data-list"></ol><dl><div><dt>Format</dt><dd id="receive-prompt-format"></dd></div><div><dt>Size</dt><dd id="receive-prompt-size"></dd></div></dl><p>A connected device wants to send this file to your laptop.</p><div class="actions"><button id="receive-accept" type="button">Receive</button><button id="receive-reject" type="button" class="secondary">Reject</button></div>';
document.body.append(receivePrompt);
let promptedUploadId=null,promptedBatchIds=[];
async function answerUpload(accept){if(!promptedUploadId)return;const id=promptedUploadId;$('#receive-accept').disabled=true;$('#receive-reject').disabled=true;try{if(promptedBatchIds.length)await invoke('decide_batch',{ids:promptedBatchIds,accept});else await invoke('decide_upload',{id,accept});receivePrompt.close();promptedUploadId=null;promptedBatchIds=[];setTimeout(poll,0);}catch(error){receivePrompt.querySelector('p:last-of-type').textContent=String(error);}finally{$('#receive-accept').disabled=false;$('#receive-reject').disabled=false;}}
$('#receive-accept').addEventListener('click',()=>answerUpload(true));$('#receive-reject').addEventListener('click',()=>answerUpload(false));
receivePrompt.addEventListener('cancel',event=>{event.preventDefault();answerUpload(false);});
const remoteSection=document.createElement('section');
remoteSection.className='card remote-section';remoteSection.hidden=true;
const remoteHeading=document.createElement('div');remoteHeading.className='section-heading';
const remoteTitle=document.createElement('h3');remoteTitle.textContent='Connected laptop';
const remoteRefresh=document.createElement('button');remoteRefresh.className='secondary';remoteRefresh.textContent='Refresh files';
remoteHeading.append(remoteTitle,remoteRefresh);
const remoteFiles=document.createElement('ol');remoteFiles.className='data-list';
const remoteStatus=document.createElement('p');remoteStatus.className='hint';remoteStatus.setAttribute('role','status');
const remoteProgress=document.createElement('progress');remoteProgress.className='remote-progress';remoteProgress.hidden=true;remoteProgress.max=1;remoteProgress.value=0;remoteProgress.setAttribute('aria-label','Laptop transfer progress');
const remoteControls=document.createElement('div');remoteControls.className='transfer-controls';remoteControls.hidden=true;
function transferIcon(kind){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.innerHTML=kind==='pause'?'<path d="M8 5v14M16 5v14"/>':kind==='play'?'<path d="m8 5 11 7-11 7z"/>':'<path d="M6 6l12 12M18 6 6 18"/>';return svg;}
const remotePause=document.createElement('button');remotePause.type='button';remotePause.className='transfer-icon-button secondary';remotePause.setAttribute('aria-label','Pause laptop transfer');remotePause.append(transferIcon('pause'));
const remoteCancel=document.createElement('button');remoteCancel.type='button';remoteCancel.className='transfer-icon-button secondary';remoteCancel.setAttribute('aria-label','Cancel laptop transfer');remoteCancel.append(transferIcon('cancel'));
remoteControls.append(remotePause,remoteCancel);let remotePaused=false;
function showRemoteControls(){remotePaused=false;lastRemoteProgress=null;for(const key of transferRates.keys())if(key.startsWith('remote:'))transferRates.delete(key);remotePause.replaceChildren(transferIcon('pause'));remotePause.setAttribute('aria-label','Pause laptop transfer');remoteProgressRow.hidden=false;remoteControls.hidden=false;remoteProgress.hidden=false;remoteProgress.value=0;}
function hideRemoteControls(){remoteProgressRow.hidden=true;remoteControls.hidden=true;remotePaused=false;}
remotePause.addEventListener('click',async()=>{if(!selectedPeer)return;const next=!remotePaused;remotePause.disabled=true;remoteStatus.textContent=next?'Pausing transfer…':'Resuming transfer…';try{await invoke('control_remote',{id:selectedPeer,action:next?'pause':'resume'});remotePaused=next;remotePause.replaceChildren(transferIcon(next?'play':'pause'));remotePause.setAttribute('aria-label',next?'Resume laptop transfer':'Pause laptop transfer');remoteStatus.textContent=next?'Transfer paused':'Transfer resumed';}catch(error){remoteStatus.textContent=String(error);}finally{remotePause.disabled=false;}});
remoteCancel.addEventListener('click',async()=>{if(!selectedPeer)return;remoteCancel.disabled=true;remoteStatus.textContent='Cancelling transfer…';try{await invoke('control_remote',{id:selectedPeer,action:'cancel'});}catch(error){remoteStatus.textContent=String(error);remoteCancel.disabled=false;}});
const remoteSend=document.createElement('button');remoteSend.textContent='Send files';
const remoteSendFolder=document.createElement('button');remoteSendFolder.className='secondary';remoteSendFolder.textContent='Send folder';
const remoteReceive=document.createElement('button');remoteReceive.className='secondary';remoteReceive.textContent='Receive files';
const remoteActions=document.createElement('div');remoteActions.className='actions';remoteActions.append(remoteSend,remoteSendFolder,remoteReceive);
const remoteHint=document.createElement('p');remoteHint.className='hint';remoteHint.textContent='Send picks files on this laptop. Receive shows files the other laptop has shared; choose Download beside each file.';
const remoteProgressRow=document.createElement('div');remoteProgressRow.className='transfer-progress-row';remoteProgressRow.hidden=true;remoteProgressRow.append(remoteProgress,remoteControls);
remoteSection.append(remoteHeading,remoteActions,remoteHint,remoteFiles,remoteProgressRow,remoteStatus);
window.__TAURI__.event?.listen('sendspan-transfer-progress',({payload})=>{if(!payload||!(remoteSend.disabled||remoteSendFolder.disabled||remoteDownloadActive))return;const now=performance.now();const sent=Number(payload.sent)||0,total=Number(payload.total)||0;const direction=payload.direction==='receive'?'Receiving':'Sending';const speed=lastRemoteProgress&&lastRemoteProgress.file===payload.file&&lastRemoteProgress.direction===direction?Math.max(0,(sent-lastRemoteProgress.sent)/Math.max(.001,(now-lastRemoteProgress.time)/1000)):0;lastRemoteProgress={file:payload.file,direction,sent,time:now};remoteProgress.hidden=false;remoteProgress.max=Math.max(1,total);remoteProgress.value=Math.min(sent,remoteProgress.max);remoteProgress.setAttribute('aria-label',`${direction} ${payload.file}`);const eta=transferEta(`remote:${direction}:${payload.file}`,sent,total,remotePaused);remoteStatus.textContent=`${direction} ${payload.file}: ${formatSize(sent)} of ${formatSize(total)}${speed>0?` · ${(speed/1048576).toFixed(1)} MiB/s`:''} · ${eta}`;})?.catch(()=>{});
$('#view-devices .device-grid').after(remoteSection);
remoteSend.addEventListener('click',async()=>{if(!peerConnected||!selectedPeer)return;const files=await invoke('pick_files');if(!files.length)return;remoteSend.disabled=true;remoteSendFolder.disabled=true;showRemoteControls();const queue=document.createElement('ol');queue.className='data-list batch-queue';for(const path of files){const item=document.createElement('li');item.textContent=path.split(/[\\/]/).pop();queue.append(item);}remoteStatus.after(queue);try{remoteStatus.textContent=files.length===1?'Waiting for receiver approval…':`Offering ${files.length} files for one receiver approval…`;if(files.length===1)await invoke('send_remote',{id:selectedPeer,path:files[0]});else await invoke('send_remote_batch',{id:selectedPeer,paths:files});remoteStatus.textContent=`Sent ${files.length} file${files.length===1?'':'s'} successfully`;}catch(error){remoteStatus.textContent=`Send failed: ${String(error)}`;}finally{queue.remove();remoteSend.disabled=false;remoteSendFolder.disabled=false;hideRemoteControls();}});
remoteSendFolder.addEventListener('click',async()=>{if(!peerConnected||!selectedPeer)return;const path=await invoke('pick_receive');if(!path)return;remoteSendFolder.disabled=true;remoteSend.disabled=true;showRemoteControls();remoteStatus.textContent=`Sending folder ${path.split(/[\\/]/).pop()}…`;try{const count=await invoke('send_remote_folder',{id:selectedPeer,path});remoteStatus.textContent=`Sent ${count} files from ${path.split(/[\\/]/).pop()}`;}catch(error){remoteStatus.textContent=`Folder send failed: ${String(error)}`;}finally{remoteSendFolder.disabled=false;remoteSend.disabled=false;hideRemoteControls();}});
remoteReceive.addEventListener('click',async()=>{remoteStatus.textContent='Checking files available to receive…';await refreshRemote(true);remoteFiles.scrollIntoView({block:'nearest'});});
async function refreshRemote(announce=false){
  if(!peerConnected||!selectedPeer||remoteDownloadActive)return;
  try{
    const files=await invoke('remote_files',{id:selectedPeer});
    remoteFiles.replaceChildren();
    for(const file of files){
      const row=document.createElement('li');
      const label=document.createElement('span');label.textContent=`${file.name} · ${formatSize(file.size)}`;
      const button=document.createElement('button');button.className='secondary';button.textContent='Download';
      button.addEventListener('click',async()=>{
        button.disabled=true;remoteDownloadActive=true;showRemoteControls();remoteStatus.textContent=`Receiving ${file.name}…`;
        try{const saved=await invoke('download_remote',{id:selectedPeer,fileId:file.id,receive});remoteStatus.textContent=`Received ${file.name} · saved to ${saved}`;}
        catch(error){remoteStatus.textContent=`Receive failed: ${String(error)}`;}
        finally{button.disabled=false;remoteDownloadActive=false;hideRemoteControls();}
      });
      row.append(label,button);remoteFiles.append(row);
    }
    if(announce&&!remoteSend.disabled&&!remoteSendFolder.disabled)remoteStatus.textContent=files.length?`${files.length} file(s) ready to receive`:'Connected. The other laptop has not shared files yet.';
  }catch(error){
    if(String(error).includes('Connection revoked or expired')){
      selectedPeer=null;peerConnected=false;waitingForAccess=false;remoteSection.hidden=true;
      $('#peer-panel').hidden=true;$('#peer-name').textContent='';
      $('#status').textContent='The other laptop disconnected. Select it again to reconnect.';
      if(nearbySearching)refreshNearby();
      setTimeout(poll,0);
    }else if(announce&&!remoteSend.disabled&&!remoteSendFolder.disabled)remoteStatus.textContent=`Could not list files: ${String(error)}`;
  }
}
remoteRefresh.addEventListener('click',()=>refreshRemote(true));
$('#address').placeholder='192.168.1.10:0';
$('#view-guide .steps li:first-child').textContent='Connect nearby or scan the QR, then select files to share';
$('#view-guide .steps li:nth-child(2)').textContent='The app becomes available on the local network automatically; change its IPv4 address in Settings under Advanced network & security if needed';
$('#view-guide .steps li:nth-child(3)').textContent='For another laptop, open Nearby laptops and click Connect, then select its name in the map and compare the security code; for phones, create a QR when needed';
$('#view-guide .steps li:nth-child(4)').textContent='On a connected laptop, choose Send files, Send folder, or Receive files; for a phone, use its browser page';
$('#view-guide .card .hint').textContent='Stop sharing files to clear the selection without disconnecting paired devices. Use Disconnect devices from this laptop to revoke their access.';
const releaseNotes=$('#view-guide .release');const releaseHeading=document.createElement('h4');releaseHeading.textContent='Version 1.0.2 test build';const releaseText=document.createElement('p');releaseText.textContent='Phone downloads now use one direct tap per selected file. A connection check and desktop download diagnostics help identify Chrome-side pauses and server rejections. Physical Android verification is still pending.';releaseNotes.prepend(releaseHeading,releaseText);
function deviceIcon(kind){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('device-icon');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href',`icons.svg#${kind}`);svg.append(use);return svg;}
const localDevice=$('.local-device');localDevice.replaceChildren(deviceIcon('laptop'));
const localName=document.createElement('span');localName.id='local-name';localName.textContent='This laptop';
const localCaption=document.createElement('small');localCaption.textContent='Local network';localName.append(localCaption);
localDevice.append(localName);
const connectionCard=$('.connect-card');
const shareView=$('#view-share');
const shareGrid=$('.share-grid');
const hub=document.createElement('section');hub.className='connection-hub';
const hubTabs=document.createElement('div');hubTabs.className='hub-tabs';hubTabs.setAttribute('role','tablist');hubTabs.setAttribute('aria-label','Connection method');
const nearbyTab=document.createElement('button');nearbyTab.type='button';nearbyTab.textContent='Nearby laptops';nearbyTab.dataset.hub='nearby';nearbyTab.setAttribute('role','tab');
const phoneTab=document.createElement('button');phoneTab.type='button';phoneTab.textContent='Phone or browser';phoneTab.dataset.hub='phone';phoneTab.setAttribute('role','tab');
hubTabs.append(nearbyTab,phoneTab);
const nearbyPanel=document.createElement('div');nearbyPanel.className='hub-panel';nearbyPanel.id='nearby-panel';nearbyPanel.setAttribute('role','tabpanel');
const phonePanel=document.createElement('div');phonePanel.className='hub-panel';phonePanel.id='phone-panel';phonePanel.setAttribute('role','tabpanel');
hub.append(hubTabs,nearbyPanel,phonePanel);shareGrid.before(hub);
const sharingSummary=document.createElement('div');sharingSummary.className='sharing-summary card';
const summaryTitle=document.createElement('h3');summaryTitle.textContent='Sharing from this laptop';
const summaryText=document.createElement('p');summaryText.className='hint';
const summaryFiles=document.createElement('ol');summaryFiles.className='file-list';
sharingSummary.append(summaryTitle,summaryText,summaryFiles);nearbyPanel.append(sharingSummary);
nearbyPanel.append(remoteSection,$('#view-devices .device-grid'));
const phoneShareGrid=document.createElement('div');phoneShareGrid.className='phone-share-grid';phoneShareGrid.append($('.send-card'),connectionCard);phonePanel.append(phoneShareGrid);
shareGrid.remove();
let nearbySearching=false,nearbySharingEnabled=true;
function showHub(mode){nearbyPanel.hidden=mode!=='nearby';phonePanel.hidden=mode!=='phone';for(const tab of [nearbyTab,phoneTab]){const selected=tab.dataset.hub===mode;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;}}
async function startNearbySearch(){try{const firstSearch=!nearbySearching;if(firstSearch||!nearbySharingEnabled){await invoke('set_nearby_enabled',{enabled:true});nearbySharingEnabled=true;$('#allow-access').checked=true;}nearbySearching=true;showHub('nearby');nearbyMap.hidden=false;nearbySearch.hidden=false;$('#nearby').hidden=false;$('#refresh-nearby').textContent='Refresh';stopNearby.hidden=false;refreshNearby();if(firstSearch)setTimeout(()=>{if(nearbySearching)refreshNearby();},6000);}catch(error){$('#nearby-status').textContent=`Nearby discovery error: ${error}`;}}
nearbyTab.addEventListener('click',()=>showHub('nearby'));phoneTab.addEventListener('click',()=>showHub('phone'));showHub('phone');
document.querySelector('.nav[data-view="devices"]').hidden=true;
$('.device-center').replaceChildren(deviceIcon('laptop'));
$('.satellite-one').replaceChildren(deviceIcon('phone'));
$('.satellite-two').replaceChildren(deviceIcon('laptop'));
const copyLink=document.createElement('button');
copyLink.id='copy-link';
copyLink.className='secondary';
copyLink.textContent='Copy link';
copyLink.hidden=true;
$('#url').after(copyLink);
copyLink.addEventListener('click',async()=>{try{const link=$('#url').textContent;if(!link)throw new Error('No active link');if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(link);else{const field=document.createElement('textarea');field.value=link;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();if(!copied)throw new Error('Clipboard unavailable');}copyLink.textContent='Copied';setTimeout(()=>copyLink.textContent='Copy link',2000);}catch{copyLink.textContent='Copy failed';}});
const nearbySearch=document.createElement('input');
nearbySearch.id='nearby-search';
nearbySearch.type='search';
nearbySearch.placeholder='Filter discovered laptops by name';
nearbySearch.setAttribute('aria-label','Search nearby laptops');
$('#nearby').before(nearbySearch);
const nearbyMap=document.createElement('div');nearbyMap.className='nearby-map';nearbyMap.setAttribute('aria-label','Nearby laptop discovery');
nearbyMap.hidden=true;nearbySearch.hidden=true;$('#nearby').hidden=true;
const stopNearby=document.createElement('button');stopNearby.id='stop-nearby';stopNearby.type='button';stopNearby.className='secondary';stopNearby.textContent='Stop nearby sharing';stopNearby.hidden=true;$('#refresh-nearby').after(stopNearby);
stopNearby.addEventListener('click',async()=>{stopNearby.disabled=true;$('#nearby-status').textContent='Stopping nearby sharing…';try{await invoke('set_nearby_enabled',{enabled:false});nearbySharingEnabled=false;nearbySearching=false;stopNearby.hidden=true;nearbyMap.hidden=true;nearbySearch.hidden=true;$('#nearby').hidden=true;$('#nearby').replaceChildren();renderNearbyMap([]);$('#refresh-nearby').textContent='Connect';$('#allow-access').checked=false;$('#nearby-diagnostics').textContent='';$('#nearby-status').textContent='Nearby sharing stopped. Existing transfers may finish; click Connect to become discoverable again.';}catch(error){$('#nearby-status').textContent=String(error);}finally{stopNearby.disabled=false;}});
const mapCenter=document.createElement('div');mapCenter.className='nearby-map-center';mapCenter.append(deviceIcon('laptop'));
const mapName=document.createElement('span');mapName.textContent='This laptop';mapCenter.append(mapName);
const nameCard=document.createElement('section');nameCard.className='card';
const nameHeading=document.createElement('h3');nameHeading.textContent='Nearby device name';
const nameHelp=document.createElement('p');nameHelp.className='hint';nameHelp.textContent='This name appears on nearby laptops. It does not replace the security-code check.';
const nameForm=document.createElement('form');nameForm.className='device-name-form';
const nameLabel=document.createElement('label');nameLabel.htmlFor='discovery-name';nameLabel.textContent='Device name';
const nameInput=document.createElement('input');nameInput.id='discovery-name';nameInput.name='discovery-name';nameInput.maxLength=32;nameInput.required=true;nameInput.pattern='[A-Za-z0-9 -]{1,32}';nameInput.setAttribute('aria-describedby','discovery-name-status');
const saveName=document.createElement('button');saveName.type='submit';saveName.textContent='Save name';
const nameStatus=document.createElement('p');nameStatus.id='discovery-name-status';nameStatus.className='hint';nameStatus.setAttribute('role','status');
nameForm.append(nameLabel,nameInput,saveName);nameCard.append(nameHeading,nameHelp,nameForm,nameStatus);$('#view-settings .card').before(nameCard);
const advancedNetwork=$('.advanced');nameCard.nextElementSibling.replaceWith(advancedNetwork);advancedNetwork.open=true;advancedNetwork.querySelector('summary').textContent='Advanced network & security';
nameForm.addEventListener('submit',async event=>{event.preventDefault();const name=nameInput.value.trim();saveName.disabled=true;try{await invoke('set_discovery_name',{name});localStorage.setItem('sendspan-discovery-name',name);localName.firstChild.textContent=name;mapName.textContent=name;nameStatus.textContent='Device name saved';}catch(error){nameStatus.textContent=String(error);}finally{saveName.disabled=false;}});
const mapOrbits=document.createElement('div');mapOrbits.className='nearby-map-orbits';nearbyMap.append(mapOrbits,mapCenter);nearbySearch.before(nearbyMap);
async function prepareNearbyDevice(device,button){button.disabled=true;try{const prepared=await invoke('prepare_peer',{id:device.id});selectedPeer=prepared.id;peerConnected=false;remoteSection.hidden=true;waitingForAccess=false;$('#peer-panel').hidden=false;$('#peer-name').textContent=prepared.name;$('#peer-code').textContent=prepared.code;$('#peer-request').disabled=false;$('#peer-request').hidden=false;$('#peer-status').textContent='Compare this code with the receiving laptop, then request access.';$('#peer-panel').scrollIntoView({block:'nearest'});}catch(error){$('#nearby-status').textContent=String(error);}finally{button.disabled=false;}}
let renderedMapKey='';
function renderNearbyMap(devices){const key=devices.slice(0,8).map(device=>`${device.id}:${device.name}:${device.address}:${device.fingerprint}`).join('|');if(key===renderedMapKey)return;renderedMapKey=key;mapOrbits.replaceChildren();for(const [index,device] of devices.slice(0,8).entries()){const orbit=document.createElement('div');orbit.className='nearby-orbit';orbit.style.setProperty('--orbit-size',`${136+index*8}px`);orbit.style.setProperty('--orbit-delay',`${index*60}ms`);const marker=document.createElement('button');marker.type='button';marker.className='nearby-marker';marker.title=`Connect to ${device.name}`;marker.setAttribute('aria-label',`Connect to ${device.name}`);marker.append(deviceIcon('laptop'));const label=document.createElement('span');label.textContent=device.name;marker.append(label);marker.addEventListener('click',()=>prepareNearbyDevice(device,marker));orbit.append(marker);mapOrbits.append(orbit);}}
nearbySearch.addEventListener('input',()=>{if(nearbySearching)refreshNearby();});
const disconnectAll=document.createElement('button');
disconnectAll.className='secondary';
disconnectAll.textContent='Disconnect devices from this laptop';
$('#devices-empty').after(disconnectAll);
disconnectAll.addEventListener('click',async()=>{if(!confirm('Disconnect every paired device? Active transfers will stop.'))return;disconnectAll.disabled=true;$('#status').textContent='Disconnecting devices…';try{await invoke('revoke_all');selectedPeer=null;peerConnected=false;waitingForAccess=false;remoteSection.hidden=true;$('#peer-panel').hidden=true;$('#peer-name').textContent='';$('#devices').replaceChildren();$('#devices-empty').hidden=false;$('#connected-count').textContent='No devices connected';pairing({url:'',qr:'',fingerprint:$('#fingerprint').textContent.replace('Certificate SHA-256: ','')});$('#status').textContent='Devices disconnected. Click Refresh to find them again.';if(nearbySearching)refreshNearby();setTimeout(poll,0);}catch(error){$('#status').textContent=String(error);}finally{disconnectAll.disabled=false;}});
const applyNetwork=document.createElement('button');
applyNetwork.className='secondary';
applyNetwork.textContent='Apply network address';
$('#address').after(applyNetwork);
const networkStatus=document.createElement('p');networkStatus.id='network-settings-status';networkStatus.className='hint';networkStatus.setAttribute('role','status');applyNetwork.after(networkStatus);
async function rebind(address,nextReceive){
  if(running){await invoke('stop');running=false;sharing=false;lastTransferSample=null;}
  selectedPeer=null;waitingForAccess=false;peerConnected=false;remoteSection.hidden=true;
  $('#peer-panel').hidden=true;
  const result=await invoke('ensure_online',{address,receive:nextReceive});
  running=true;receive=nextReceive;paths=[];renderFiles();
  $('#receive').textContent=receive;$('#allow-access').checked=true;$('#allow-access').disabled=false;
  pairing(result);controls();
  $('#status').textContent=result.discovery_warning?`Connection restarted; nearby discovery unavailable: ${result.discovery_warning}`:'Connection restarted. Previous devices must pair again.';
}
applyNetwork.addEventListener('click',async()=>{if(running&&!confirm('Changing the network address disconnects all devices. Continue?'))return;applyNetwork.disabled=true;networkStatus.textContent='Applying network address…';try{await rebind($('#address').value.trim(),receive);networkStatus.textContent=$('#status').textContent;}catch(error){networkStatus.textContent=String(error);$('#status').textContent=String(error);}finally{applyNetwork.disabled=false;controls();}});
$('#view-settings .card:last-child .technical').textContent='Version 1.0.2';
$('footer span:last-child').textContent='SendSpan · 1.0.2';
for(const button of document.querySelectorAll('.nav')){const span=button.querySelector('span[aria-hidden]');if(!span)continue;const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href',`icons.svg#${button.dataset.view}`);svg.append(use);span.replaceChildren(svg);}
const HISTORY_KEY='lanshare.transfer-history.v1';
let historyItems=[];
try{const saved=JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]');if(Array.isArray(saved))historyItems=saved.filter(item=>item&&typeof item.id==='string'&&typeof item.message==='string').slice(0,500);}catch{}
function saveHistory(){localStorage.setItem(HISTORY_KEY,JSON.stringify(historyItems));}
function historyType(message){const name=message.replace(/^(Sending|Received) /,'').replace(/ \([\d.]+ MiB\)$/,'').split('/').pop().toLowerCase();const ext=name.match(/\.([^.]+)$/)?.[1]||'';if(ext==='pdf')return 'pdf';if(['mp4','mkv','mov','avi','webm','m4v','wmv'].includes(ext))return 'video';if(['jpg','jpeg','png','gif','webp','heic','heif','bmp','svg','avif','tif','tiff'].includes(ext))return 'image';if(['zip','7z','rar','tar','gz','tgz'].includes(ext))return 'zip';return 'other';}
function renderHistory(){const list=$('#history');list.replaceChildren();const filter=$('#history-filter').value;const search=$('#history-search')?.value.toLowerCase().trim()||'';const direction=$('#history-direction')?.value||'all';const date=$('#history-date')?.value||'all';const cutoff=date==='day'?Date.now()-86400000:date==='week'?Date.now()-604800000:0;const visible=historyItems.filter(item=>(filter==='all'||historyType(item.message)===filter)&&(!search||item.message.toLowerCase().includes(search))&&(direction==='all'||item.message.startsWith(direction))&&(!cutoff||item.time>=cutoff));for(const item of visible){const li=document.createElement('li');li.className=item.message.startsWith('Received ')?'history-received':'history-sent';const check=document.createElement('input');check.type='checkbox';check.value=item.id;check.setAttribute('aria-label',`Select ${item.message}`);check.addEventListener('change',()=>{$('#delete-selected').disabled=!list.querySelector('input:checked');$('#history-select-all').checked=!!list.querySelector('input')&&[...list.querySelectorAll('input')].every(input=>input.checked);});const directionLabel=document.createElement('span');directionLabel.className='history-direction';directionLabel.textContent=li.className==='history-received'?'Received':'Sent';const label=document.createElement('span');label.textContent=`${new Date(item.time).toLocaleString()} · ${item.message.replace(/^(Sending|Received) /,'')}`;label.title=item.message;li.append(check,directionLabel,label);list.append(li);}$('#history-select-all').checked=false;$('#delete-selected').disabled=true;$('#delete-all').disabled=!historyItems.length;$('#history-status').textContent=historyItems.length?`${visible.length} shown · ${historyItems.length} stored on this laptop`:'No transfer history yet';$('#history-total').textContent=`${historyItems.length} transfers`;$('#history-sent').textContent=`${historyItems.filter(item=>item.message.startsWith('Sending ')).length} sent`;$('#history-received').textContent=`${historyItems.filter(item=>item.message.startsWith('Received ')).length} received`;}
function recordEvents(events){let changed=false;const known=new Set(historyItems.map(item=>item.id));for(const event of events){if(known.has(event.id))continue;if(!event.message.startsWith('Sending ')&&!event.message.startsWith('Received '))continue;historyItems.unshift({id:event.id,message:event.message,time:Date.now()});known.add(event.id);changed=true;}if(changed){historyItems=historyItems.slice(0,500);saveHistory();renderHistory();}}
function showView(view){if(view==='downloads')view='history';if(view==='devices'){view='share';showHub('nearby');}for(const element of document.querySelectorAll('.view'))element.hidden=element.id!==`view-${view}`;for(const button of document.querySelectorAll('.nav')){const active=button.dataset.view===view;button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');}if(view==='history')renderHistory();if(view==='share'&&nearbySearching&&!nearbyPanel.hidden)refreshNearby();}
const nearbyDiagnostics=document.createElement('p');nearbyDiagnostics.id='nearby-diagnostics';nearbyDiagnostics.className='hint';nearbyDiagnostics.setAttribute('role','status');$('#nearby-status').after(nearbyDiagnostics);
function nearbyDiagnosis(scan){
  const address=scan.advertised_address;
  if(!address)return 'This laptop is not advertising Nearby. Check that SendSpan is online, then click Connect again.';
  const ip=address.slice(0,address.lastIndexOf(':'));
  if(!scan.available_addresses?.some(item=>item.startsWith(`${ip}:`)))return `The selected address ${ip} is no longer on an active private network adapter. Choose the current Wi-Fi or Ethernet address in Settings.`;
  if(scan.browsing_seconds<5)return 'Searching for SendSpan laptops on this local network…';
  if(!scan.search_started)return 'The local mDNS search has not started. Restart Nearby sharing; if this persists, check network permissions and restart SendSpan.';
  if(scan.incompatible)return 'A nearby SendSpan announcement uses an incompatible protocol version. Update SendSpan on both laptops.';
  if(scan.invalid_metadata)return 'A nearby announcement is missing valid security metadata. Update or restart SendSpan on the other laptop.';
  if(scan.no_private_address)return 'A nearby announcement has no usable private IPv4 address. Check the network adapter selected on the other laptop.';
  if(scan.found>scan.resolved)return 'A SendSpan announcement was detected but its address did not resolve. Check mDNS/UDP 5353 and network isolation on both laptops.';
  if(scan.own)return 'Only this laptop was discovered. On the other laptop, start Nearby sharing and check that both selected addresses are on the same LAN; then check mDNS/UDP 5353 or router isolation.';
  return 'No SendSpan announcements reached this laptop. Check Nearby is active on the other laptop, both selected addresses are on the same LAN, and mDNS/UDP 5353 is allowed. A direct link working would narrow this to discovery.';
}
async function refreshNearby(){
  if(!nearbySearching)return;
  const list=$('#nearby');$('#nearby-status').textContent='Searching for nearby laptops…';
  try{
    const scan=await invoke('nearby');
    const devices=scan.devices;
    const query=$('#nearby-search').value.toLowerCase().trim();
    const visible=devices.filter(device=>`${device.name} ${device.address}`.toLowerCase().includes(query));
    renderNearbyMap(visible);list.replaceChildren();
    for(const device of visible){const li=document.createElement('li');li.append(deviceIcon('laptop'));const label=document.createElement('span');label.textContent=`${device.name} · ${device.address}`;const button=document.createElement('button');button.className='secondary';button.textContent='Connect';button.addEventListener('click',()=>prepareNearbyDevice(device,button));li.append(label,button);list.append(li);}
    $('#nearby-status').textContent=visible.length?`${visible.length} nearby laptop(s) · select one to compare security codes`:(query&&devices.length?'No matching laptops. Clear the search field to see discovered devices.':nearbyDiagnosis(scan));
    nearbyDiagnostics.textContent=`This laptop: ${scan.advertised_address||'not advertised'} · announcements: ${scan.found} · resolved: ${scan.resolved} · accepted peers: ${devices.length}`;
  }catch(error){list.replaceChildren();renderNearbyMap([]);$('#nearby-status').textContent=`Nearby discovery error: ${error}`;nearbyDiagnostics.textContent='';}
}
$('#allow-access').closest('label').nextElementSibling.textContent='Nearby requests are on during sharing. Every new laptop still needs your explicit approval; turn this off to hide from requests.';
$('#peer-request').textContent='Codes match · Request access';
$('#peer-request').addEventListener('click',async()=>{if(!selectedPeer)return;$('#peer-request').disabled=true;try{await invoke('request_access',{id:selectedPeer});waitingForAccess=true;$('#peer-status').textContent='Waiting for the receiving laptop to approve or deny.';}catch(error){$('#peer-status').textContent=String(error);$('#peer-request').disabled=false;}});
let peerPollInFlight=false;
async function pollPeer(){if(!waitingForAccess||!selectedPeer||peerPollInFlight)return;peerPollInFlight=true;const id=selectedPeer;try{const result=await invoke('poll_access',{id});if(id!==selectedPeer)return;if(result.status==='connected'){waitingForAccess=false;peerConnected=true;$('#peer-request').hidden=true;$('#peer-status').textContent='Connected securely. Use Send files or Receive files below.';remoteTitle.textContent=`Connected to ${$('#peer-name').textContent}`;remoteSection.hidden=false;await refreshRemote(true);}else if(result.status==='denied'){waitingForAccess=false;$('#peer-request').disabled=false;$('#peer-status').textContent='Access denied. You can request access again after checking with the other laptop.';}}catch(error){if(id===selectedPeer){waitingForAccess=false;$('#peer-request').disabled=false;$('#peer-status').textContent=String(error);}}finally{peerPollInFlight=false;}}
for(const button of document.querySelectorAll('.nav'))button.addEventListener('click',()=>showView(button.dataset.view));
function addControl(parent,tag,id,properties){const element=document.createElement(tag);element.id=id;const {ariaLabel,...rest}=properties;Object.assign(element,rest);if(ariaLabel)element.setAttribute('aria-label',ariaLabel);parent.append(element);return element;}
const connectedCount=document.createElement('p');connectedCount.id='connected-count';connectedCount.className='meta';connectedCount.textContent='No devices connected';$('#pair').after(connectedCount);
const historySummary=document.createElement('div');historySummary.className='history-summary';$('#view-history .toolbar').before(historySummary);
for(const [id,label] of [['history-total','0 transfers'],['history-sent','0 sent'],['history-received','0 received']])addControl(historySummary,'span',id,{textContent:label});
const historyToolbar=$('#view-history .toolbar');addControl(historyToolbar,'input','history-search',{type:'search',placeholder:'Search history','ariaLabel':'Search history'}).addEventListener('input',renderHistory);
const historyDirection=addControl(historyToolbar,'select','history-direction',{'ariaLabel':'Filter transfer direction'});
for(const [value,label] of [['all','All directions'],['Sending ','Sent'],['Received ','Received']]){const option=document.createElement('option');option.value=value;option.textContent=label;historyDirection.append(option);}
historyDirection.addEventListener('change',renderHistory);
const historyDate=addControl(historyToolbar,'select','history-date',{'ariaLabel':'Filter history by date'});
for(const [value,label] of [['all','Any date'],['day','Past 24 hours'],['week','Past 7 days']]){const option=document.createElement('option');option.value=value;option.textContent=label;historyDate.append(option);}
historyDate.addEventListener('change',renderHistory);
const selectAllLabel=document.createElement('label');selectAllLabel.className='select-all';const selectAll=addControl(selectAllLabel,'input','history-select-all',{type:'checkbox'});selectAllLabel.append('Select all shown');historyToolbar.prepend(selectAllLabel);
selectAll.addEventListener('change',()=>{for(const check of document.querySelectorAll('#history input[type=checkbox]'))check.checked=selectAll.checked;$('#delete-selected').disabled=!selectAll.checked;});
for(const button of document.querySelectorAll('.nav-shortcut'))button.addEventListener('click',()=>{showView(button.dataset.target);$('#receive').scrollIntoView({block:'center'});$('#folder').focus();});
document.addEventListener('keydown',event=>{if(!event.ctrlKey||event.altKey||event.shiftKey||event.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||''))return;const views={'1':'share','2':'history','3':'devices'};if(views[event.key]){event.preventDefault();showView(views[event.key]);}else if(event.key.toLowerCase()==='o'){event.preventDefault();if(!$('#pick').disabled)$('#pick').click();}});
$('#refresh-nearby').addEventListener('click',async()=>{if(!nearbySearching){await startNearbySearch();return;}const button=$('#refresh-nearby');button.disabled=true;$('#nearby-status').textContent='Restarting nearby search…';try{await invoke('refresh_nearby');await refreshNearby();setTimeout(()=>{if(nearbySearching)refreshNearby();},2500);}catch(error){$('#nearby-status').textContent=`Nearby refresh failed: ${error}`;}finally{button.disabled=false;}});
function formatSize(bytes){if(bytes<1024)return `${bytes} B`;let value=bytes,index=-1;const units=['KB','MB','GB','TB'];do{value/=1024;index++;}while(value>=1024&&index<3);return `${value.toFixed(value>=10?1:2)} ${units[index]}`;}
function formatEta(seconds){if(!Number.isFinite(seconds)||seconds<0)return 'Calculating time…';if(seconds<60)return `${Math.max(1,Math.ceil(seconds))}s left`;const minutes=Math.ceil(seconds/60);if(minutes<60)return `${minutes}m left`;const hours=Math.floor(minutes/60);return `${hours}h ${minutes%60}m left`;}
function transferEta(key,bytes,total,paused=false){
  if(paused){transferRates.delete(key);return 'Paused';}
  if(total<=bytes)return 'Finishing…';
  const now=performance.now(),previous=transferRates.get(key);
  let rate=previous?.rate||0;
  if(previous&&bytes>=previous.bytes&&now>previous.time&&now-previous.time<15000){
    const instant=(bytes-previous.bytes)*1000/(now-previous.time);
    if(instant>0)rate=rate?rate*.65+instant*.35:instant;
    else if(now-previous.moved>10000)rate=0;
  }else if(previous)rate=0;
  transferRates.set(key,{bytes,time:now,moved:bytes>=(previous?.bytes??bytes)&&bytes!==(previous?.bytes??bytes)?now:previous?.moved??now,rate});
  return rate>0?formatEta((total-bytes)/rate):'Calculating time…';
}
$('#history-filter').addEventListener('change',renderHistory);
$('#delete-selected').addEventListener('click',()=>{const selected=new Set([...document.querySelectorAll('#history input:checked')].map(input=>input.value));if(!selected.size||!confirm(`Delete ${selected.size} selected history record(s)? Transferred files will stay on disk.`))return;historyItems=historyItems.filter(item=>!selected.has(item.id));saveHistory();renderHistory();});
$('#delete-all').addEventListener('click',()=>{if(!confirm('Delete all history records? Transferred files will stay on disk.'))return;historyItems=[];saveHistory();renderHistory();});
function action(id, fn) { $(id).addEventListener('click', async () => { const button=$(id);button.disabled=true;try{await fn();}catch(e){$('#status').textContent=String(e);}finally{button.disabled=false;controls();} }); }
function controls(){for(const id of ['#pick','#add-folder','#clear'])$(id).disabled=sharing;$('#start').disabled=sharing||!paths.length;$('#stop').disabled=!sharing;$('#pair').disabled=!running;$('#badge').textContent=sharing?'Sharing files':running?'Available nearby':'Offline';$('#badge').classList.toggle('is-active',running);$('.connect-card').classList.toggle('is-sharing',running);$('#connection-title').textContent=!running?'Offline':connectionCard.classList.contains('has-pairing')?'Scan to connect':'Ready to connect';}
$('#allow-access').addEventListener('change',async event=>{const enabled=event.target.checked;event.target.disabled=true;try{await invoke('set_access_requests',{enabled});$('#status').textContent=enabled?'Nearby laptop requests enabled for this session.':'Nearby laptop requests disabled.';}catch(error){event.target.checked=!enabled;$('#status').textContent=String(error);}finally{event.target.disabled=!running;}});
function renderFiles(){const list=$('#files');list.replaceChildren();summaryFiles.replaceChildren();for(const path of paths){const li=document.createElement('li');const name=document.createElement('span');name.textContent=path;name.title=path;const remove=document.createElement('button');remove.type='button';remove.className='text-button';remove.textContent='Remove';remove.setAttribute('aria-label',`Remove ${path}`);remove.disabled=sharing;remove.addEventListener('click',()=>{paths=paths.filter(item=>item!==path);renderFiles();});li.append(name,remove);list.append(li);const summaryItem=document.createElement('li');summaryItem.textContent=path.split(/[\\/]/).pop();summaryItem.title=path;summaryFiles.append(summaryItem);}summaryText.textContent=paths.length?(sharing?`${paths.length} selected item(s) available to connected devices.`:`${paths.length} selected item(s). Select Share selected files below to make them available.`):'No files are being shared. Connected devices can still send to this laptop.';$('#file-count').textContent=paths.length?`· ${paths.length}`:'';controls();}
function pairing(result){const hasLink=!!result.url&&!!result.qr;pairingVisibleUntil=hasLink?Date.now()+120000:0;$('#qr').replaceChildren();if(hasLink){const image=document.createElement('img');image.alt='Scan to pair with SendSpan';image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(result.qr);$('#qr').append(image);}$('#url').textContent=hasLink?result.url:'';copyLink.hidden=!hasLink;copyLink.disabled=false;copyLink.textContent='Copy link';$('#pair').hidden=hasLink;$('#pair').textContent='Create phone QR & link';$('#pairing-note').textContent=hasLink?'This QR works once and expires after two minutes. Create another after it is used. Paired devices can download the same shared files.':'Create a one-time QR for each new phone. Paired devices can download the same shared files.';connectionCard.classList.toggle('has-pairing',hasLink);$('#fingerprint').textContent=`Certificate SHA-256: ${result.fingerprint}`;$('#security-code').textContent=`Security code: ${result.fingerprint.slice(0,16).toUpperCase()}`;controls();}
action('#pick',async()=>{paths=[...new Set([...paths,...await invoke('pick_files')])];renderFiles();});
action('#add-folder',async()=>{const folder=await invoke('pick_receive');if(folder)paths=[...new Set([...paths,folder])];renderFiles();});
action('#clear',async()=>{paths=[];renderFiles();});
action('#folder',async()=>{const chosen=await invoke('pick_receive');if(!chosen||chosen===receive)return;if(running&&!confirm('Changing the receive folder disconnects all devices. Continue?'))return;await rebind($('#address').value.trim(),chosen);await invoke('remember_receive_folder',{folder:chosen});});
action('#start',async()=>{if(!receive)throw new Error('Choose a receive folder first');const wasOnline=running;const result=await invoke('start',{address:$('#address').value.trim(),paths,receive});running=true;const live=await invoke('status');sharing=(live?.shared_files||0)>0;renderFiles();if(!wasOnline)$('#allow-access').checked=true;$('#allow-access').disabled=false;if(!sharing)throw new Error('No shareable files were found. Check the selected files or folder and try again.');$('#status').textContent=result.discovery_warning?`${live.shared_files} file(s) shared; nearby discovery unavailable: ${result.discovery_warning}`:`${live.shared_files} file(s) available to paired devices. Nearby requests still require approval.`;refreshNearby();});
action('#pair',async()=>{pairing(await invoke('pair_again'));$('#status').textContent='Scan this QR on one phone, or copy the link to a browser.';});
action('#stop',async()=>{await invoke('clear_shared');sharing=false;paths=[];renderFiles();$('#status').textContent='Files removed from sharing. Paired devices remain connected and can still send to this laptop.';});
function renderAccessRequests(requests){const list=$('#access-requests');list.replaceChildren();for(const request of requests){const li=document.createElement('li');const label=document.createElement('span');label.textContent=`${request.name} · ${Math.ceil(request.expires_in/60)} min left · Compare code ${$('#security-code').textContent.replace('Security code: ','')}`;const approve=document.createElement('button');approve.textContent='Codes match · Accept';approve.setAttribute('aria-label',`Accept ${request.name} after comparing security codes`);approve.addEventListener('click',async()=>{approve.disabled=true;try{const connected=await invoke('approve_access',{id:request.id});if(connected){selectedPeer=connected.id;peerConnected=true;waitingForAccess=false;remoteSection.hidden=false;remoteTitle.textContent=`Connected to ${connected.name}`;remoteStatus.textContent='Connected securely in both directions. Choose Send files or Receive files.';await refreshRemote(true);}await poll();}catch(error){$('#status').textContent=String(error);approve.disabled=false;}});const deny=document.createElement('button');deny.className='secondary';deny.textContent='Decline';deny.addEventListener('click',async()=>{deny.disabled=true;try{await invoke('deny_access',{id:request.id});await poll();}catch(error){$('#status').textContent=String(error);deny.disabled=false;}});li.append(label,approve,deny);list.append(li);}}
async function poll(){
  if(polling)return;
  polling=true;
  try{
    const data=await invoke('status');
    if(!data){
      running=false;sharing=false;lastTransferSample=null;lastPendingRequestIds.clear();transferRates.clear();controls();
      $('#devices').replaceChildren();$('#access-requests').replaceChildren();
      $('#stats').textContent='No active session';$('#devices-empty').hidden=false;
      $('#connected-count').textContent='No devices connected';return;
    }
    running=data.running;
    sharing=data.shared_files>0;
    if(connectionCard.classList.contains('has-pairing')&&data.pairing_expires_in===null){if(Date.now()>=pairingVisibleUntil){pairing({url:'',qr:'',fingerprint:$('#fingerprint').textContent.replace('Certificate SHA-256: ','')});$('#status').textContent='Pairing code used or expired. Create another to connect a new phone.';}else{$('#pairing-note').textContent='This QR has been used and cannot pair another phone. It stays visible for two minutes; create a fresh QR anytime.';copyLink.disabled=true;$('#pair').hidden=false;$('#pair').textContent='Create another phone QR';}}
    controls();
    const now=performance.now();
    const speed=lastTransferSample?Math.max(0,(data.sent_bytes-lastTransferSample.bytes)/Math.max(.001,(now-lastTransferSample.time)/1000))/1048576:0;
    lastTransferSample={bytes:data.sent_bytes,time:now};
    $('#stats').textContent=`${data.active_transfers} active · ${formatSize(data.sent_bytes)} sent · ${data.active_transfers&&speed>0?`${speed.toFixed(1)} MiB/s sending`:'No active send'}`;
    outgoingList.replaceChildren();
    for(const transfer of data.outgoing||[]){
      const item=document.createElement('li');item.className='outgoing-item';
      const label=document.createElement('div');label.className='outgoing-label';
      const name=document.createElement('strong');name.textContent=transfer.name;
      const amount=document.createElement('span');amount.textContent=`${formatSize(transfer.sent)} / ${formatSize(transfer.total)} · ${transferEta(`out:${transfer.id}`,transfer.sent,transfer.total,transfer.paused)}`;
      const bar=document.createElement('progress');bar.max=Math.max(1,transfer.total);bar.value=Math.min(transfer.sent,bar.max);bar.setAttribute('aria-label',`Sending ${transfer.name}`);
      const progressRow=document.createElement('div');progressRow.className='transfer-progress-row';progressRow.append(bar);
      const actions=document.createElement('div');actions.className='transfer-controls';
      for(const [action,icon,title] of [[transfer.paused?'resume':'pause',transfer.paused?'play':'pause',transfer.paused?'Resume sending':'Pause sending'],['cancel','cancel','Cancel sending']]){
        const button=document.createElement('button');button.type='button';button.className='transfer-icon-button secondary';button.title=title;button.setAttribute('aria-label',`${title} ${transfer.name}`);button.append(transferIcon(icon));
        button.addEventListener('click',async()=>{button.disabled=true;amount.textContent=action==='cancel'?'Cancelling…':action==='pause'?'Pausing…':'Resuming…';try{await invoke('control_outgoing',{id:transfer.id,action});setTimeout(poll,0);}catch(error){showError(String(error));button.disabled=false;}});actions.append(button);
      }
      progressRow.append(actions);label.append(name,amount);item.append(label,progressRow);outgoingList.append(item);
    }
    incomingList.replaceChildren();
    for(const transfer of data.incoming||[]){
      if(transfer.decision==='rejected')continue;
      const item=document.createElement('li');item.className='outgoing-item';
      const label=document.createElement('div');label.className='outgoing-label';
      const name=document.createElement('strong');name.textContent=`${transfer.decision==='paused'?'Paused':'Receiving'} ${transfer.name}`;
      const amount=document.createElement('span');amount.textContent=`${formatSize(transfer.received)} / ${formatSize(transfer.size)} · ${transfer.decision==='pending'?'Awaiting approval':transferEta(`in:${transfer.id}`,transfer.received,transfer.size,transfer.decision==='paused')}`;
      const bar=document.createElement('progress');bar.max=Math.max(1,transfer.size);bar.value=Math.min(transfer.received,bar.max);bar.setAttribute('aria-label',`Receiving ${transfer.name}`);
      label.append(name,amount);const progressRow=document.createElement('div');progressRow.className='transfer-progress-row';progressRow.append(bar);item.append(label,progressRow);
      if(transfer.decision==='approved'||transfer.decision==='paused'){
        const actions=document.createElement('div');actions.className='transfer-controls';
        for(const [action,icon,title] of [[transfer.decision==='paused'?'resume':'pause',transfer.decision==='paused'?'play':'pause',transfer.decision==='paused'?'Resume receiving':'Pause receiving'],['cancel','cancel','Cancel receiving']]){
          const button=document.createElement('button');button.type='button';button.className='transfer-icon-button secondary';button.title=title;button.setAttribute('aria-label',`${title} ${transfer.name}`);button.append(transferIcon(icon));
          button.addEventListener('click',async()=>{button.disabled=true;amount.textContent=action==='cancel'?'Cancelling…':action==='pause'?'Pausing…':'Resuming…';try{await invoke('control_upload',{id:transfer.id,action});setTimeout(poll,0);}catch(error){showError(String(error));button.disabled=false;}});actions.append(button);
        }
        progressRow.append(actions);
      }
      incomingList.append(item);
    }
    const liveKeys=new Set([...(data.outgoing||[]).map(item=>`out:${item.id}`),...(data.incoming||[]).map(item=>`in:${item.id}`)]);
    for(const key of transferRates.keys())if((key.startsWith('out:')||key.startsWith('in:'))&&!liveKeys.has(key))transferRates.delete(key);
    const pending=(data.incoming||[]).find(item=>item.decision==='pending'&&(!item.batch_id||(data.incoming||[]).filter(other=>other.batch_id===item.batch_id&&other.decision==='pending').length===item.batch_count));
    if(receivePrompt.open&&promptedUploadId&&!(data.incoming||[]).some(item=>item.id===promptedUploadId&&item.decision==='pending')){receivePrompt.close();promptedUploadId=null;}
    if(pending&&!receivePrompt.open){const batch=pending.batch_id?(data.incoming||[]).filter(item=>item.batch_id===pending.batch_id&&item.decision==='pending').sort((a,b)=>a.batch_index-b.batch_index):[pending];promptedUploadId=pending.id;promptedBatchIds=pending.batch_id?batch.map(item=>item.id):[];$('#receive-prompt-name').textContent=batch.length>1?`${batch.length} files offered`:pending.name;const files=$('#receive-prompt-files');files.replaceChildren();for(const item of batch){const row=document.createElement('li');row.textContent=`${item.name} · ${formatSize(item.size)}`;files.append(row);}$('#receive-prompt-format').textContent=batch.length>1?'Multiple formats':pending.name.split('.').pop()?.toUpperCase()||'File';$('#receive-prompt-size').textContent=formatSize(batch.reduce((sum,item)=>sum+item.size,0));receivePrompt.querySelector('p:last-of-type').textContent=batch.length>1?'Accept or reject the complete numbered list once. Files transfer sequentially.':'A connected device wants to send this file to your laptop.';receivePrompt.showModal();}
    const requests=data.access_requests||[];
    if(requests.some(request=>!lastPendingRequestIds.has(request.id))&&!document.hidden){showView('share');showHub('nearby');hub.scrollIntoView({block:'start'});}
    lastPendingRequestIds=new Set(requests.map(request=>request.id));
    renderAccessRequests(requests);
    const devices=$('#devices');devices.replaceChildren();
    $('#connected-count').textContent=`${data.devices.length} connected device${data.devices.length===1?'':'s'}`;
    $('#devices-empty').hidden=data.devices.length>0;
    for(const device of data.devices){
      const li=document.createElement('li');const label=document.createElement('span');
      label.textContent=`${device.name||`Phone or browser ${device.id.slice(0,8)}`} · ${Math.ceil(device.expires_in/60)} min remaining `;
      const button=document.createElement('button');button.textContent='Revoke';
      button.addEventListener('click',async()=>{button.disabled=true;label.textContent='Disconnecting…';try{const peerId=peerConnected&&device.name&&remoteTitle.textContent===`Connected to ${device.name}`?selectedPeer:null;await invoke('revoke',{id:device.id,peerId});li.remove();if(peerId){selectedPeer=null;peerConnected=false;waitingForAccess=false;remoteSection.hidden=true;$('#peer-panel').hidden=true;$('#peer-name').textContent='';}$('#status').textContent='Device disconnected. Click Refresh to reconnect.';if(nearbySearching)refreshNearby();setTimeout(poll,0);}catch(error){label.textContent=`Disconnect failed: ${error}`;button.disabled=false;}});
      li.append(deviceIcon('devices'),label,button);devices.append(li);
    }
    const events=$('#events');events.replaceChildren();
    for(const event of data.events.slice(-15).reverse()){const li=document.createElement('li');li.textContent=event.message;events.append(li);}
    $('#activity-empty').hidden=events.childElementCount>0;recordEvents(data.events);
  }catch(error){$('#status').textContent=String(error);}finally{polling=false;}
}
invoke('defaults').then(async data=>{receive=data.receive;$('#receive').textContent=receive;$('#address').value=data.addresses[0]||'127.0.0.1:0';for(const address of data.addresses){const option=document.createElement('option');option.value=address;$('#addresses').append(option);}try{const result=await invoke('ensure_online',{address:$('#address').value,receive});running=true;$('#allow-access').checked=true;$('#allow-access').disabled=false;pairing(result);const savedName=localStorage.getItem('sendspan-discovery-name');if(savedName)await invoke('set_discovery_name',{name:savedName});localName.firstChild.textContent=savedName||data.name;mapName.textContent=savedName||data.name;nameInput.value=savedName||data.name;$('#status').textContent=result.discovery_warning?`Available for QR pairing; nearby discovery unavailable: ${result.discovery_warning}`:'Available nearby. Choose files whenever you are ready.';controls();}catch(error){$('#status').textContent=`Could not become available: ${error}`;}}).catch(e=>$('#status').textContent=String(e));
$('#pair').textContent='Create phone QR & link';$('#start').textContent='Share selected files';$('#stop').textContent='Stop sharing files';setInterval(poll,2000);setInterval(pollPeer,2000);setInterval(()=>{if(!$('#view-share').hidden&&!nearbyPanel.hidden&&nearbySearching&&!document.hidden)refreshNearby();},10000);setInterval(()=>{if(peerConnected&&!document.hidden)refreshRemote();},5000);controls();renderHistory();
