/* ---------- Keep your progress: how to install the app on each kind of device ---------- */
const ILL=(()=>{
  const F=(c,h=150)=>`<svg class="ill" viewBox="0 0 280 ${h}" role="img"><rect x="1" y="1" width="278" height="${h-2}" rx="16" fill="#f2f2f5" stroke="#c7cad1"/>${c}</svg>`,
    T=(x,y,t,o='')=>`<text x="${x}" y="${y}" font-family="system-ui,-apple-system,sans-serif" ${/font-size=/.test(o)?'':'font-size="13"'} ${/fill=/.test(o)?'':'fill="#1d1f24"'} ${o}>${t}</text>`,
    HL=(x,y,w,h,r=10)=>`<rect class="hl" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#e0a800" stroke-width="3.5"/>`,
    share=(x,y)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#1a73e8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 -2h-3v13h18V-2h-3"/><path d="M0 -10v13M-4 -6l4-4 4 4"/></g>`,
    plusSq=(x,y)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#1d1f24" stroke-width="1.8"><rect x="-8" y="-8" width="16" height="16" rx="4"/><path d="M0 -4v8M-4 0h8"/></g>`,
    icon=(x,y,s=46)=>`<g transform="translate(${x} ${y})"><rect width="${s}" height="${s}" rx="${s*.23}" fill="#0f5c36"/><rect x="${s*.28}" y="${s*.18}" width="${s*.44}" height="${s*.62}" rx="4" fill="#fff"/><text x="${s/2}" y="${s*.62}" font-size="${s*.36}" text-anchor="middle" fill="#16181d">♠︎</text></g>`,
    url=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="#fff" stroke="#d6d8de"/>`+T(x+14,y+20,'dekensoftware.github.io','fill="#555"');
  return {
  ios1:F(`<rect x="12" y="14" width="256" height="70" rx="8" fill="#e4e6ea"/>${T(24,54,'Games page','font-size="16" font-weight="700" fill="#888"')}<rect x="12" y="98" width="256" height="40" rx="20" fill="#fff" stroke="#d6d8de"/>${T(28,123,'‹','font-size="22" fill="#1a73e8"')}${T(54,123,'dekensoftware.github.io','fill="#555"')}${T(232,124,'⋯','font-size="22" font-weight="700"')}${HL(222,102,38,32,16)}`),
  ios1b:F(`<rect x="12" y="14" width="256" height="70" rx="8" fill="#e4e6ea"/>${T(24,54,'Games page','font-size="16" font-weight="700" fill="#888"')}<rect x="12" y="98" width="256" height="40" fill="#f9f9fb"/>${T(30,124,'‹','font-size="22" fill="#1a73e8"')}${T(76,124,'›','font-size="22" fill="#bbb"')}${share(140,118)}${T(196,124,'▭','font-size="18" fill="#1a73e8"')}${T(238,124,'⧉','font-size="18" fill="#1a73e8"')}${HL(122,100,36,36)}`),
  ios2:F(`<rect x="12" y="12" width="256" height="126" rx="12" fill="#fff"/>${T(26,36,'Copy')}${T(26,66,'Add to Reading List')}<line x1="26" x2="254" y1="78" y2="78" stroke="#e3e3e8"/>${T(26,104,'Add to Home Screen','font-weight="600"')}${plusSq(240,99)}${HL(16,84,248,32)}${T(26,130,'(scroll down if you don’t see it)','font-size="11" fill="#888"')}`),
  ios3:F(`<rect x="12" y="12" width="256" height="126" rx="12" fill="#fff"/>${T(26,36,'Cancel','fill="#1a73e8"')}${T(140,36,'Add to Home Screen','font-size="11" font-weight="600" text-anchor="middle"')}${T(234,36,'Add','fill="#1a73e8" font-weight="700"')}${HL(224,18,42,26,8)}${icon(26,50,40)}${T(78,76,'Games','font-size="15"')}<line x1="26" x2="254" y1="100" y2="100" stroke="#e3e3e8"/>${T(26,124,'Open as Web App')}<rect x="214" y="109" width="40" height="22" rx="11" fill="#34c759"/><circle cx="243" cy="120" r="9" fill="#fff"/>`),
  home:F(`<rect x="1" y="1" width="278" height="148" rx="16" fill="#2b3a55"/>${[0,1,2,3].map(i=>`<rect x="${32+i*58}" y="16" width="46" height="46" rx="11" fill="rgba(255,255,255,.18)"/>`).join('')}${icon(32,74)}${T(55,136,'Games','fill="#fff" font-size="11" text-anchor="middle"')}${[1,2,3].map(i=>`<rect x="${32+i*58}" y="74" width="46" height="46" rx="11" fill="rgba(255,255,255,.18)"/>`).join('')}${HL(26,68,58,74,14)}`),
  and1:F(`${url(12,14,212)}${T(246,36,'⋮','font-size="22" font-weight="700"')}${HL(234,12,34,34,17)}<rect x="12" y="56" width="256" height="80" rx="8" fill="#e4e6ea"/>${T(24,100,'Games page','font-size="16" font-weight="700" fill="#888"')}`),
  and2:F(`<rect x="70" y="10" width="198" height="130" rx="8" fill="#fff" stroke="#d6d8de"/>${T(86,36,'New tab')}${T(86,62,'Bookmarks')}${T(86,88,'Add to Home screen','font-weight="600"')}${HL(74,70,190,28,6)}${T(86,114,'Share…')}${T(86,134,'(may say “Install app”)','font-size="11" fill="#888"')}`),
  and3:F(`<rect x="22" y="14" width="236" height="122" rx="18" fill="#fff" stroke="#d6d8de"/>${T(40,44,'Install app?','font-size="16" font-weight="700"')}${icon(40,58,36)}${T(86,82,'Games')}${T(150,122,'Cancel','fill="#1a73e8"')}${T(212,122,'Install','fill="#1a73e8" font-weight="700"')}${HL(202,104,52,26,8)}`),
  sam1:F(`<rect x="12" y="14" width="256" height="70" rx="8" fill="#e4e6ea"/>${T(24,54,'Games page','font-size="16" font-weight="700" fill="#888"')}<rect x="12" y="98" width="256" height="40" fill="#fff" stroke="#d6d8de"/>${T(30,124,'‹','font-size="22"')}${T(76,124,'›','font-size="22" fill="#bbb"')}${T(122,124,'⌂','font-size="18"')}${T(176,124,'▭','font-size="16"')}${T(232,125,'☰','font-size="20"')}${HL(222,100,38,36)}`),
  sam2:F(`<rect x="12" y="12" width="256" height="126" rx="12" fill="#fff"/>${T(26,40,'Add page to','font-weight="600"')}${HL(16,22,140,28,6)}${T(26,74,'→  Home screen','font-weight="600"')}${HL(16,56,160,28,6)}${T(26,106,'Bookmarks','fill="#888"')}${T(26,128,'Quick access','fill="#888"')}`),
  pc1:F(`<rect x="12" y="14" width="256" height="34" rx="17" fill="#fff" stroke="#d6d8de"/>${T(28,36,'dekensoftware.github.io','fill="#555"')}<g transform="translate(228 31)" fill="none" stroke="#1d1f24" stroke-width="1.6"><rect x="-10" y="-8" width="20" height="13" rx="2"/><path d="M0 -6v7M-3 -2l3 3 3-3M-4 8h8"/></g>${HL(212,16,34,30,15)}<rect x="12" y="60" width="256" height="76" rx="8" fill="#e4e6ea"/>${T(24,102,'Games page','font-size="16" font-weight="700" fill="#888"')}`),
  pc2:F(`<rect x="40" y="14" width="200" height="122" rx="12" fill="#fff" stroke="#d6d8de"/>${T(56,42,'Install app?','font-size="15" font-weight="700"')}${icon(56,56,32)}${T(98,78,'Games')}${T(136,120,'Cancel','fill="#555"')}<rect x="186" y="102" width="44" height="26" rx="13" fill="#1a73e8"/>${T(208,120,'Install','fill="#fff" font-size="11" text-anchor="middle"')}${HL(182,99,52,32,14)}`),
  mac1:F(`<rect x="12" y="12" width="256" height="126" rx="10" fill="#fff" stroke="#d6d8de"/>${T(26,32,'File','font-weight="700"')}${T(26,60,'New Window')}${T(26,86,'Add to Dock…','font-weight="600"')}${HL(18,68,160,28,6)}${T(26,112,'Share')}${T(26,130,'(macOS Sonoma or newer)','font-size="11" fill="#888"')}`)
  };
})();
const INST={
 ios:{name:'iPhone / iPad',why:'Safari can clear a website’s saved data if you don’t visit it for a week. Games added to your Home Screen are kept like an app, and open full screen.',
  steps:[['Open the game in <b>Safari</b>.','In another browser, Chrome for example, look for Share in its menu; the steps after that are the same.'],
   ['Tap <b>⋯</b> next to the address, then <b>Share</b>.','ios1'],['On older iPhones, tap the Share button <b>□↑</b> at the bottom instead.','ios1b'],
   ['Scroll down and tap <b>Add to Home Screen</b>.','ios2'],['Leave <b>Open as Web App</b> on and tap <b>Add</b>.','ios3'],['From now on, open the game from its new icon.','home']]},
 and:{name:'Android',why:'Installing the game keeps your progress safe, gives it its own icon, and lets it work offline.',
  steps:[['Open the game in <b>Chrome</b>.',''],['Tap <b>⋮</b> at the top right.','and1'],['Tap <b>Add to Home screen</b> (on some phones it says <b>Install app</b>).','and2'],['Tap <b>Install</b>.','and3'],['Open the game from its new icon. It also shows up in your app drawer.','home']]},
 sam:{name:'Samsung Internet',why:'Adding the game to your home screen keeps your progress safe and opens it full screen.',
  steps:[['Open the game in <b>Samsung Internet</b>.',''],['Tap <b>☰</b> in the bottom bar.','sam1'],['Tap <b>Add page to</b>, then <b>Home screen</b>, then <b>Add</b>.','sam2'],['Open the game from its new icon.','home']]},
 pc:{name:'Computer',why:'Installing the game gives it its own window and keeps it from getting lost among your tabs.',
  steps:[['<b>Chrome or Edge:</b> click the install icon at the right end of the address bar. You can also open the browser menu and choose <b>Install</b>; in Chrome it may be under <b>Cast, save and share</b>.','pc1'],['Click <b>Install</b>.','pc2'],['<b>Safari on a Mac:</b> choose <b>File → Add to Dock</b>.','mac1']]}
};
function instGuess(){
  const u=navigator.userAgent;
  if(/iPhone|iPad|iPod/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1)return 'ios';
  if(/SamsungBrowser/.test(u))return 'sam';
  if(/Android/.test(u))return 'and';
  return 'pc';
}
function openInstall(k){
  const g=instGuess(),cur=k||g,d=INST[cur],inst=matchMedia('(display-mode: standalone)').matches||navigator.standalone,inClaude=/claude/.test(location.hostname)||window.top!==window;
  let h='';
  if(inClaude&&!k)h+='<p class="inote">You’re playing inside Claude, where your progress is saved to your Claude account. These steps are for the version on the web, at <b>dekensoftware.github.io/Mobile_Games</b>.</p>';
  else if(inst&&!k)h+='<p class="inote ok">You’re already using the installed app, so your progress is safe on this device.</p>';
  h+=`<div class="itabs">${Object.keys(INST).map(x=>`<button data-k="${x}" aria-pressed="${x==cur}">${INST[x].name}</button>`).join('')}</div>`;
  if(!k)h+=`<p class="note" style="margin:6px 0 0">${inClaude?'Pick the kind of device you’ll play on.':`Looks like you’re on ${g=='pc'?'a computer':g=='and'?'an Android phone':g=='sam'?'a Samsung phone':'an iPhone or iPad'}. Not right? Pick yours above.`}</p>`;
  h+=`<p class="hgoal" style="margin-top:12px">${d.why}</p><ol class="isteps">${d.steps.map(([t,ill])=>`<li><div>${t}</div>${ill&&ILL[ill]?ILL[ill]:ill?`<p class="note">${ill}</p>`:''}</li>`).join('')}</ol>`;
  h+='<h3>Other things that can erase progress</h3><ul><li>Private or Incognito browsing forgets everything when the tab closes.</li><li>Opening the link inside another app (a text preview, Facebook) keeps a separate copy. Open it in your browser instead.</li><li>Clearing your browser’s history or website data erases it too.</li><li>Settings → <b>Back up progress</b> saves a copy you can restore on any device.</li></ul><p class="note">The pictures are simplified; your screens may look a little different.</p>';
  $('inB').innerHTML=h;$('inst').hidden=false;if(!k)$('inst').querySelector('.sh').scrollTop=0;
}
$('inB').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)openInstall(b.dataset.k)});
$('inBack').onclick=()=>$('inst').hidden=true;
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist()})}catch(e){} // ask the browser to keep saves
