/* ===== Hooking it into the page ===== */
var netTV=null,netPh=null,netSeen=0,netListen=null;
const netName=()=>(D.set.netName||'').trim()||'Player';
// tablets: the player screens grow (bigger text, bigger cards) instead of stretching edge to edge
function netZ(){const z=Math.max(1,Math.min(1.45,innerWidth/560,innerHeight/720));return Math.round(z*100)/100}
function netTablet(){const z=netZ(),r=document.documentElement;r.style.setProperty('--nz',z);r.classList.toggle('ntab',innerWidth>=700&&innerHeight>=560)}
addEventListener('resize',netTablet);netTablet();
// keep the screen awake while the TV table is open (a tablet used as the TV, or a phone mid-game)
let netWake=null;
async function netAwake(){try{if(!('wakeLock' in navigator)||document.hidden||netWake)return;netWake=await navigator.wakeLock.request('screen');netWake.addEventListener('release',()=>{netWake=null})}catch(e){}}
function netKeepAwake(){netAwake();document.addEventListener('visibilitychange',()=>{if(!document.hidden)netAwake()});addEventListener('pointerdown',netAwake,{passive:true})}
/* "This screen is" lasts only until the app is closed: closing and reopening it always goes back to Automatic */
function netDisp(){try{return sessionStorage.getItem('netDisp')||'auto'}catch(e){return 'auto'}}
function netIsTV(){const d=netDisp();return d=='tv'||(d=='auto'&&/(^|[\/#?&])tv\b/i.test(location.pathname+location.hash+location.search))}
/* A browser won't make a sound until somebody clicks or presses a key, so a TV opens with a "come on in" box, and that press turns the sound on.
   It isn't needed when sound already works, and it never blocks a game that's going (a TV that reloads by itself): then it steps aside, and the small note is there instead */
function netDoor(){if(D.set.sfx===false)return;const on=()=>!!actx&&actx.state=='running',wake=()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();return actx.resume()}catch(e){}};wake();
  setTimeout(()=>{if(on())return;const o=document.createElement('div'),t0=Date.now();o.id='netDoor';o.innerHTML='<div role="dialog" aria-label="Welcome"><h1>Game Night</h1><p>Press OK on the remote, or click anywhere, to come in and turn on the sound.</p><button>Let’s play</button></div>';document.body.appendChild(o);const b=o.querySelector('button');b.focus();
    const shut=()=>{if(!o.isConnected)return;clearInterval(iv);removeEventListener('keydown',go,true);o.remove();if(netTV&&netTV.redraw)netTV.redraw()},go=e=>{e.stopPropagation();if(e.type=='keydown'&&e.key!='F5')e.preventDefault();Promise.resolve(wake()).then(()=>{if(on()&&o.isConnected){shut();tvSound('win')}})};
    o.addEventListener('click',go);addEventListener('keydown',go,true);
    const iv=setInterval(()=>{if(on()||netTV&&netTV.busy&&netTV.busy()&&Date.now()-t0>15000)shut()},500)},400)}
async function netOpenTV(){ // this screen is the TV
  window.netBlock=true;netKeepAwake();
  const o=document.createElement('div');o.id='netTV';document.body.appendChild(o);
  let k='menu';
  const carry={room:netRoom(),cl:{},host:null};
  // a TV that reloads keeps its room (so phones stay joined), and within half an hour picks its game back up
  const sv=await netStore.get('tables/tv');
  if(sv&&sv.room&&Date.now()-(sv.at||0)<12*3600e3){carry.room=sv.room;if(sv.state&&sv.kind&&Date.now()-sv.at<30*60e3){k=sv.kind;carry.state=sv.state;carry.host=sv.host;carry.bots=sv.bots}}
  netTV=netMakeTV(k,o,netTransport({room:carry.room,id:'tv',role:'tv'})||netMemHub().join(),carry);netDoor();
}
var netSeenRoom=null,netSeenGame=null;
function netWatch(){ // a phone: listen for a TV table on the network, and only then offer to join
  const tr=netTransport({role:'watch'});if(!tr)return;netListen=tr;
  tr.on=m=>{if(m.type=='tv'&&m.room){netSeen=Date.now();netSeenRoom=m.room;netSeenGame=m.game;netPill(m.room)}};
  setInterval(()=>{if(Date.now()-netSeen>5000)netPill(null)},2000);
}
function netPill(room){
  let p=$('netPill');
  if(!room||netPh){if(p)p.remove();return}
  if(!p){p=document.createElement('button');p.id='netPill';p.onclick=()=>netJoin();document.body.appendChild(p)}
  p.textContent=`TV table ${room} · Join`;
}
function netJoin(){netKeepAwake();
  const o=document.createElement('div');o.id='netPh';document.body.appendChild(o);netPill(null);
  const g=NET_GAMES.find(x=>x.id==netSeenGame)||NET_GAMES.find(x=>x.id=='menu'),room=netSeenRoom;
  netPh=g.phone()(o,netTransport({room,id:netId,role:'phone'}),netId,netName,room);netPh.setName=n=>{D.set.netName=n;save(false)};netPh.onLeave=function(){this.stop();o.remove();netPh=null;if(netPocketOn){netPocketOn=false;try{netTV&&netTV.stop()}catch(e){}netTV=null;const q=document.getElementById('netPocket');if(q)q.remove()}};
}
const NTDEV=[['iPhone 15',393,852],['Pixel 8',412,915],['iPhone 15 Pro Max',430,932]];
function netTest(n=3){ // the test table: the TV and three phones side by side in this window
  window.netBlock=true;const hub=netMemHub(),o=document.createElement('div');o.id='netTest';
  o.innerHTML=`<div class="ntbar"><b>Test table</b><span>The TV and ${n} phones in one window. Empty seats get a computer.</span><button id="ntClose">Close</button></div><div class="ntgrid"><div class="nttv"></div>${['Brad','Renee','Sam','Grandma'].slice(0,n).map((x,i)=>{const d=NTDEV[i%NTDEV.length];return `<div class="ntph"><small>${x}’s phone · ${d[0]}</small><div class="ntwrap"><div class="ntscr" data-i="${i}" style="width:${d[1]}px;height:${d[2]}px"></div></div></div>`}).join('')}</div>`;
  document.body.appendChild(o);const tv=netMakeTV('menu',o.querySelector('.nttv'),hub.join());
  // each phone keeps its real screen size (in CSS pixels) and is shrunk to fit its column, never stretched
  const fitPh=()=>o.querySelectorAll('.ntwrap').forEach(w=>{const sc=w.firstChild,k=Math.min(1,w.clientWidth/sc.offsetWidth,w.clientHeight/sc.offsetHeight);sc.style.transform=`scale(${k})`;sc.style.left=Math.max(0,(w.clientWidth-sc.offsetWidth*k)/2)+'px'});
  const ro=new ResizeObserver(fitPh);o.querySelectorAll('.ntwrap').forEach(w=>ro.observe(w));setTimeout(fitPh,50);
  const names=['Brad','Renee','Sam','Grandma'],ph=[...o.querySelectorAll('.ntscr')].map((r,i)=>{const p=NetMenuPhone(r,hub.join(),'test'+i,()=>names[i]);p.onLeave=()=>{};p.setName=n=>{names[i]=n};return p});
  o.querySelector('#ntClose').onclick=()=>{tv.stop();ph.forEach(p=>p.stop());o.remove();S=null;location.reload()};
}
if(netIsTV())setTimeout(netOpenTV,50);else setTimeout(netWatch,500);

$('sNetName').onchange=e=>{D.set.netName=e.target.value.trim().slice(0,16);save(false)};
$('segDisp').onclick=e=>{const b=e.target.closest('button');if(!b)return;try{b.dataset.d=='auto'?sessionStorage.removeItem('netDisp'):sessionStorage.setItem('netDisp',b.dataset.d)}catch(e){}syncSettings();toast('Reloading for the new setting');setTimeout(()=>location.reload(),700)};
document.addEventListener('click',e=>{if(e.target.id=='pNetTest'){closePicker();netTest(3)}
  if(e.target.id=='pGnTV'){location.href=location.pathname+'?tv'}
  if(e.target.id=='pGnPocket'){closePicker();netPocketStart()}
  if(e.target.id=='pGnJoin'){const c=($('pGnCode').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!=4)return toast('Type the 4-letter code shown on the TV');closePicker();netSeenRoom=c;netSeenGame=null;netJoin()}});
// scanned the TV's code: join that table straight away
{const tq=new URLSearchParams(location.search).get('table');if(tq&&!netIsTV()){try{history.replaceState(null,'',location.pathname)}catch(e){}setTimeout(()=>{if(netPh)return;netSeenRoom=tq.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);netSeenGame=null;netJoin()},700)}}
}
