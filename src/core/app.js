/* ---------- Back up and restore: progress as text you can keep in Notes or send to yourself ---------- */
let bkMode='back';
$('sBack').onclick=()=>{
  save(false);bkMode='back';$('bkT').textContent='Back up';
  $('bkN').textContent='This is all your progress as text. Copy it into Notes or text it to yourself. To bring it back, use Restore from a backup and paste it in.';
  const x=$('bkX');x.value='GAMES-BACKUP:'+JSON.stringify(D);x.readOnly=true;$('bkGo').textContent='Copy';$('bk').hidden=false;
};
$('sRest').onclick=()=>{
  bkMode='rest';$('bkT').textContent='Restore';
  $('bkN').textContent='Paste a backup below. It replaces the progress on this device.';
  const x=$('bkX');x.value='';x.readOnly=false;$('bkGo').textContent='Restore';$('bk').hidden=false;
};
$('bkClose').onclick=()=>$('bk').hidden=true;

$('bkGo').onclick=()=>{
  if(bkMode=='back')return shareText($('bkX').value);
  const t=$('bkX').value.trim().replace(/^GAMES-BACKUP:/,'');
  let d=null;try{d=JSON.parse(t)}catch(e){}
  if(!d||!d.set||!d.saves){toast('That doesn’t look like a backup');return}
  adopt(d);D.at=Date.now();save();$('bk').hidden=true;$('sheet').hidden=true;resumeCurrent();toast('Progress restored');
};

/* ---------- running as a Home Screen app: leave room under the status bar ---------- */
try{if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)document.documentElement.style.setProperty('--appTop','14px')}catch(e){}

/* ---------- keep the whole page from zooming: the games do their own pinch-zoom where it helps ---------- */
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});

/* ---------- Home Screen app: works offline, and offers updates instead of switching mid-game ---------- */
async function hardReload(){ // newest files from the server, keeping saved games (they live apart from these caches)
  try{save(false)}catch(e){}
  try{if(navigator.serviceWorker){const regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(r=>r.update().catch(()=>{})));regs.forEach(r=>{if(r.waiting)r.waiting.postMessage('skip')})}}catch(e){}
  try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
  location.reload();
}
$('sReload').onclick=()=>{$('sReload').textContent='Reloading…';hardReload()};
try{
  if('serviceWorker' in navigator&&location.protocol=='https:'&&window.top===window){
    const had=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(reg=>{
      // a TV has nobody to tap "update", and its own screen covers the button: it updates by itself, between games so nobody is cut off. The table and the phones at it carry on after the reload
      const tvGo=()=>{if(!reg.waiting)return;if(netTV&&!netTV.busy())reg.waiting.postMessage('skip');else setTimeout(tvGo,3000)};
      const show=()=>{$('upd').hidden=false;if(netIsTV())tvGo()};
      if(reg.waiting&&navigator.serviceWorker.controller)show();
      reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller)show()})});
      $('upd').onclick=()=>{save(false);$('upd').textContent='Updating…';if(reg.waiting)reg.waiting.postMessage('skip');setTimeout(hardReload,2500)};
      // the very first visit also ends with the offline copy taking over, but there's nothing newer to load then: reloading would only throw off somebody who just scanned the TV's code
      let reloading=false,first=!had;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(first){first=false;return}if(reloading)return;reloading=true;save(false);location.reload()});
      setInterval(()=>reg.update().catch(()=>{}),30*60*1000);
    }).catch(()=>{});
  }
}catch(e){}

