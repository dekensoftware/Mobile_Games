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
/* A TV opens with a "come on in" box. A browser won't make a sound until somebody clicks or presses a key, so that press turns the sound on.
   On the internet it's also where this TV can join another house's table, by the code on their TV: arrows and OK on a remote, a mouse, or a keyboard all work.
   It steps aside by itself when there's nothing left to ask: people are already joining and the sound works, or a game is going (a TV that reloads by itself). */
const NET_LET='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function netDoor(){const on=()=>D.set.sfx===false||!!actx&&actx.state=='running',can=()=>netWeb()&&!!netTV&&netTV.kind=='menu',T=()=>netTV;
  const wake=()=>{if(D.set.sfx===false)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();return actx.resume()}catch(e){}};wake();
  setTimeout(()=>{const here=()=>!!T()&&(T().kind!='menu'||T().players().length>0);if(on()&&(!can()||here()))return;
    const o=document.createElement('div'),t0=Date.now(),both=can();let code='',view='',want=0;o.id='netDoor';document.body.appendChild(o);
    const show=(v,msg='')=>{view=v;o.innerHTML=`<div role="dialog" aria-label="Welcome"><h1>Game Night</h1>${v=='code'?`<p>${msg||'Type the code on the other house’s TV.'}</p><div class="ndc">${[0,1,2,3].map(i=>`<b>${code[i]||''}</b>`).join('')}</div><div class="ndk">${[...NET_LET].map(c=>`<button data-k="${c}">${c}</button>`).join('')}<button class="w" data-k="del">⌫</button><button class="w" data-k="back">Back</button></div>`
        :v=='wait'?`<p>Joining ${code}…</p>`:`<p>${both?'Press OK on the remote to start your own table, or join a game on a TV in another house.':'Press OK on the remote, or click anywhere, to come in and turn on the sound.'}</p><div class="ndb"><button data-k="start">${both?'Start our own':'Let’s play'}</button>${both?'<button class="alt" data-k="join">🏠 Join another house</button>':''}</div>`}</div>`;
      const b=o.querySelector('button');if(b)b.focus()};show('start');
    const shut=()=>{if(!o.isConnected)return;clearInterval(iv);removeEventListener('keydown',key,true);o.remove();if(T()&&T().redraw)T().redraw()};
    const letter=c=>{if(code.length<4)code+=c;const i=o.querySelectorAll('.ndc b');i.forEach((e,k)=>e.textContent=code[k]||'');if(code.length==4){show('wait');want=Date.now();netLinkTo(T(),code)}};
    const press=k=>{Promise.resolve(wake()).then(()=>{if(k=='start'&&on()&&o.isConnected){shut();tvSound('win')}});if(k=='join'&&can()){code='';show('code')}else if(k=='back')show('start');else if(k=='del'){code=code.slice(0,-1);o.querySelectorAll('.ndc b').forEach((e,i)=>e.textContent=code[i]||'')}else if(k&&k.length==1)letter(k)};
    // the arrows go to the nearest button that way
    const move=(dx,dy)=>{const bs=[...o.querySelectorAll('button')],c=document.activeElement;if(!bs.includes(c))return bs[0]&&bs[0].focus();const r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;let best=null,d0=1e9;
      for(const b of bs){if(b==c)continue;const q=b.getBoundingClientRect(),a=q.left+q.width/2-x,e=q.top+q.height/2-y,al=a*dx+e*dy,ac=Math.abs(a*dy)+Math.abs(e*dx);if(al<4||dx&&ac>q.height*.6)continue;const d=al+ac*2;if(d<d0){d0=d;best=b}}if(best)best.focus()};
    const key=e=>{if(e.key=='F5'||e.ctrlKey||e.metaKey)return;e.stopPropagation();const A={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(A){e.preventDefault();wake();return move(...A)}
      const c=e.key.length==1?e.key.toUpperCase():'';if(view=='code'&&NET_LET.includes(c)&&c)return e.preventDefault(),press(c);if(view=='code'&&e.key=='Backspace')return e.preventDefault(),press('del');if(view=='code'&&e.key=='Escape')return press('back');
      e.preventDefault();if(e.repeat)return;const b=document.activeElement;press(o.contains(b)&&b.dataset.k&&(e.key=='Enter'||e.key==' ')?b.dataset.k:view=='start'?'start':'')};
    o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(b)return press(b.dataset.k);if(view=='start'&&(!both||e.target==o))press('start')});addEventListener('keydown',key,true);
    const iv=setInterval(()=>{const t=T();if(!t)return;if(t.kind=='mirror'&&want){shut();tvSound('win');return}if(view=='wait'&&!t.linking&&t.linkMsg){const m=t.linkMsg;t.linkMsg='';code='';return show('code',dtEsc(m))}
      if(view=='start'&&on()&&(!can()||here())||t.busy&&t.busy()&&Date.now()-t0>15000)shut()},400)},400)}
async function netOpenTV(){ // this screen is the TV
  window.netBlock=true;netKeepAwake();
  const o=document.createElement('div');o.id='netTV';document.body.classList.add('nettv');document.body.appendChild(o); // (nettv: the single-player table under it is put away, so the TV isn't also holding 52 cards)
 
  let k='menu';
  const carry={room:netRoom(),cl:{},host:null};
  // a TV that reloads keeps its room (so phones stay joined), and within half an hour picks its game back up
  const sv=await netStore.get('tables/tv');
  if(sv&&sv.mirror&&netWeb()&&Date.now()-(sv.at||0)<12*3600e3){const x=sv.mirror;netTV=netMirrorTV(o,netFB({room:x.room,id:x.id,role:'phone'}),x);netDoor();return} // this TV was showing another house's table
  if(sv&&sv.room&&Date.now()-(sv.at||0)<12*3600e3){carry.room=sv.room;if(sv.state&&sv.kind&&Date.now()-sv.at<30*60e3){k=sv.kind;carry.state=sv.state;carry.imp=sv.imp;carry.host=sv.host;carry.bots=sv.bots}}
  const tr=netTransport({room:carry.room,id:'tv',role:'tv'})||netMemHub().join();if(sv&&sv.mir&&carry.room==sv.room&&Date.now()-sv.at<30*60e3){tr.mir={};for(const i in sv.mir)tr.mir[i]=Object.assign({cs:{},im:{},n:0,last:Date.now()},sv.mir[i])}
  netTV=netMakeTV(k,o,tr,carry);netDoor();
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
// the table this phone is at, for as long as this tab is open: a reload (an update, or a phone that put the page away) comes straight back to it
function netKeepSeat(on){try{if(on)sessionStorage.netSeat=JSON.stringify({r:netSeenRoom,h:netHouse,at:Date.now()});else sessionStorage.removeItem('netSeat')}catch(e){}}
function netJoin(){netKeepAwake();if(netSeenRoom&&!netPocketOn)netKeepSeat(1);
  const o=document.createElement('div');o.id='netPh';document.body.appendChild(o);netPill(null);
  const g=NET_GAMES.find(x=>x.id==netSeenGame)||NET_GAMES.find(x=>x.id=='menu'),room=netSeenRoom;
  // nobody has answered yet: say so, with a way out (the first thing the table sends takes this off again)
  setTimeout(()=>{if(o.isConnected&&!o.querySelector('button,input'))o.innerHTML=`<div class="nph mnph"><div class="ncard"><b>Looking for table ${dtEsc(room||'')}…</b><p class="nnote">If the TV or phone running it is closed, there’s nothing to join yet.</p></div><button class="nleave" data-a="leave">Leave the table</button></div>`},2500);
  netPh=g.phone()(o,netTransport({room,id:netId,role:'phone'}),netId,netName,room);netPh.setName=n=>{D.set.netName=n;save(false)};netPh.onLeave=function(){netKeepSeat(0);this.stop();o.remove();netPh=null;netTblBtn({});netSaySet(null,null);netGearSet(null,null);if(netPocketOn){netPocketOn=false;try{netTV&&netTV.stop()}catch(e){}netTV=null;const q=document.getElementById('netPocket');if(q)q.remove()}};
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
  if(e.target.id=='pGnJoin'){const c=netCode($('pGnCode').value);if(!c.ok)return toast('Type the code shown on the TV');closePicker();netHouse=c.house;netSeenRoom=c.room;netSeenGame=null;netJoin()}});
// scanned the TV's code: join that table straight away
{const tq=new URLSearchParams(location.search).get('table');if(tq&&!netIsTV()){try{history.replaceState(null,'',location.pathname)}catch(e){}setTimeout(()=>{if(netPh)return;{const c=netCode(tq);netSeenRoom=c.room;netHouse=c.house}netKeepSeat(1);netSeenGame=null;netJoin()},700)}
  else if(!netIsTV()&&!window.netDemo){let s=null;try{s=JSON.parse(sessionStorage.netSeat||'null')}catch(e){}if(s&&s.r&&Date.now()-s.at<3*3600e3)setTimeout(()=>{if(netPh||netTV)return;netSeenRoom=s.r;netHouse=s.h||1;netSeenGame=null;netJoin()},700)}}
}
