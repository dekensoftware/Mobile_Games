/* ---------- Multiplayer: a TV runs the table, phones are the controllers ----------
   Nothing here shows unless a TV table is found (or this screen is the TV).
   Messages travel through a "transport": in one window (test table), between windows of one browser,
   or through the Pi's server. The game code is the same for all three. */
const NET_BETA=true; // the beta copy offers a test table in Games
const netId=(()=>{try{let v=localStorage.getItem('netId');if(!v){v=Math.random().toString(36).slice(2,10);localStorage.setItem('netId',v)}return v}catch(e){return Math.random().toString(36).slice(2,10)}})();
function netMemHub(){const subs=new Set();return{join(){const me={on:null,send:m=>{const s=JSON.stringify(m);subs.forEach(o=>{if(o!==me)setTimeout(()=>o.on&&o.on(JSON.parse(s)),0)})},close(){subs.delete(me)}};subs.add(me);return me}}}
function netBC(){ // windows of the same browser on this computer
  let bc=null;try{bc=new BroadcastChannel('games-net')}catch(e){return null}
  const me={on:null,send:m=>{try{bc.postMessage(m)}catch(e){}},close(){bc.close()}};bc.onmessage=e=>me.on&&me.on(e.data);return me;
}
/* A connection can die without saying so, most of all on a phone that was asleep or switched from Wi‑Fi. A phone hears from its table every second and a half (me.heard),
   so when that stops, or the phone wakes up or comes back online to silence, redo() makes a fresh connection. It tries less and less often when the table really is gone */
function netWatchdog(me,phone,redo){let last=Date.now(),gap=9000;const quiet=()=>Date.now()-(me.heard||0),go=()=>{last=Date.now();redo()};
  const iv=setInterval(()=>{if(me.dead)return clearInterval(iv);if(!phone||!me.heard||document.hidden)return;if(quiet()<4000)gap=9000;else if(quiet()>8000&&Date.now()-last>gap){gap=Math.min(60000,gap*1.6);go()}},1000);
  const back=()=>{if(me.dead||document.hidden)return;setTimeout(()=>{if(!me.dead&&phone&&me.heard&&quiet()>3000&&Date.now()-last>3000)go()},2500)};document.addEventListener('visibilitychange',back);addEventListener('online',back)}
function netWS(o={}){ // the Pi passes messages along: to one phone, to everyone at this table, or (all:true) to every screen in the house
  const q=new URLSearchParams({room:o.room||'',id:o.id||'',role:o.role||'phone'});
  const me={on:null,q:[],ws:null,send(m){const s=JSON.stringify(m);if(me.ws&&me.ws.readyState==1)me.ws.send(s);else if(m.type!='ping')me.q.push(s)},close(){me.dead=true;me.ws&&me.ws.close()}};
  const open=()=>{if(me.dead)return;let ws;try{ws=new WebSocket(`ws://${location.host}/ws?${q}`)}catch(e){return}me.ws=ws;
    ws.onopen=()=>{while(me.q.length)ws.send(me.q.shift())};ws.onmessage=e=>{me.heard=Date.now();try{me.on&&me.on(JSON.parse(e.data))}catch(x){}};ws.onclose=()=>setTimeout(open,2000)};
  netWatchdog(me,o.role=='phone'&&!!o.room,()=>{const w=me.ws;if(w){w.onclose=w.onmessage=null;try{w.close()}catch(e){}}open()});open();return me;
}
const netOnPi=()=>location.protocol=='http:'&&location.hostname!='localhost'&&location.hostname!='127.0.0.1';
/* Over the internet (the GitHub copy): Firebase's Realtime Database passes the messages instead of the Pi.
   Each screen has an inbox under rooms/ROOM/in/ID; the TV's is "tv". The TV's "I'm here" goes in rooms/ROOM/tv.
   Messages are stored as JSON text, read once and deleted, so the database stays nearly empty. */
const NET_FB={apiKey:"AIzaSyDfSvE7XYrLqBdYM1HfOQA-shjovQolUvw",authDomain:"deken-games.firebaseapp.com",databaseURL:"https://deken-games-default-rtdb.firebaseio.com",projectId:"deken-games",appId:"1:174252443452:web:eee5dbeac1d36e648e0039"};
const NET_FBV='10.12.2';
const netWeb=()=>!!window.__netForceWeb||(!netOnPi()&&location.protocol=='https:');
let netFBP=null;
function netFBLoad(){return netFBP=netFBP||(window.__netFBStub?Promise.resolve(window.__netFBStub):(async()=>{const b=`https://www.gstatic.com/firebasejs/${NET_FBV}/`;
  const [A,Au,Db]=await Promise.all([import(b+'firebase-app.js'),import(b+'firebase-auth.js'),import(b+'firebase-database.js')]);
  const app=A.initializeApp(NET_FB);await Au.signInAnonymously(Au.getAuth(app));
  return Object.assign({db:Db.getDatabase(app)},Db)})().catch(e=>{netFBP=null;throw e}))}
function netFB(o={}){
  const room=String(o.room||'').toUpperCase().replace(/[^A-Z0-9]/g,''),tv=o.role=='tv',id=tv?'tv':String(o.id||netId),base=`rooms/${room}/`,key=x=>String(x).replace(/[.#$\[\]\/]/g,'_');
  const me={on:null,reliable:true,q:[],F:null,off:[],stat(o){if(!tv||!me.F)return;const d=new Date(),day=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const F=me.F,w=F.push(F.ref(F.db,'stats/'+day),Object.assign(o,{room,t:Date.now()}));if(w&&w.catch)w.catch(e=>console.warn('stats',e));
    if(F.increment&&/^[a-z]{2,12}$/.test(o.g)){const u=F.update(F.ref(F.db,'totals/'+o.g),{games:F.increment(1),people:F.increment(o.n)});if(u&&u.catch)u.catch(e=>console.warn('totals',e))}},send(m){if(me.F)put(m);else if(m.type!='ping')me.q.push(m)},close(){me.dead=true;me.off.forEach(f=>{try{f()}catch(e){}});me.off=[]}};
  const put=m=>{const F=me.F;let j;try{j=JSON.stringify(m)}catch(e){return}const v={j};
    const w=tv?(m.type=='tv'?F.set(F.ref(F.db,base+'tv'),v):m.to?F.push(F.ref(F.db,base+'in/'+key(m.to)),v):null):F.push(F.ref(F.db,base+'in/'+key(m.to||'tv')),v);
    if(m.tmp&&w){const rm=()=>{try{const x=F.remove(w);x&&x.catch&&x.catch(()=>{})}catch(e){}};setTimeout(rm,25000);try{const x=F.onDisconnect(w).remove();x&&x.catch&&x.catch(()=>{})}catch(e){}} // a picture: whoever gets it deletes it at once, and if nobody does, it goes in 25 seconds or when this screen closes
    if(tv&&m.type=='tv'&&w&&w.then){const t=Date.now();me.ask=me.ask||t;w.then(()=>{me.ask=0},()=>{me.ask=0});if(t-me.ask>10000&&t-(me.redid||0)>15000){me.redid=t;netFBRedo()}} // the TV's own check: the internet hasn't answered in ten seconds
    if(w&&w.catch)w.catch(e=>netFBErr(e))};
  const deliver=v=>{if(!v||typeof v.j!='string'||!me.on)return;me.heard=Date.now();let m;try{m=JSON.parse(v.j)}catch(e){return}try{me.on(m)}catch(e){console.error(e)}};
  let tries=0;const begin=()=>netFBLoad().then(F=>{if(me.dead)return;me.F=F;const inb=F.ref(F.db,base+'in/'+key(id));
    if(tv)F.remove(F.ref(F.db,base+'in')).catch(()=>{});
    // what to tidy up if this screen goes away. It's used up each time the connection drops, so it's set again every time it comes back
    me.off.push(F.onValue(F.ref(F.db,'.info/connected'),sn=>{if(sn.val()===false)return;for(const r of tv?[F.ref(F.db,base+'tv'),inb]:[inb])try{const x=F.onDisconnect(r).remove();x&&x.catch&&x.catch(()=>{})}catch(e){}}));
    me.off.push(F.onChildAdded(inb,sn=>{const v=sn.val();F.remove(sn.ref).catch(()=>{});deliver(v)}));
    if(!tv)me.off.push(F.onValue(F.ref(F.db,base+'tv'),sn=>deliver(sn.val())));
    while(me.q.length)put(me.q.shift())}).catch(e=>{netFBErr(e);if(!me.dead)setTimeout(()=>me.dead||begin(),Math.min(15000,2500*++tries))}); // a bad moment while starting up isn't the end of it
  netWatchdog(me,!tv,netFBRedo);begin();return me}
let netFBAt=0;function netFBRedo(){if(!netFBP||Date.now()-netFBAt<4000)return;netFBAt=Date.now();netFBP.then(F=>{if(!F.goOffline)return;F.goOffline(F.db);setTimeout(()=>F.goOnline(F.db),150)}).catch(()=>{})}
function netFBErr(e){console.warn('Game Night connection:',e);if(netFBErr.t&&Date.now()-netFBErr.t<15000)return;netFBErr.t=Date.now();
  toast(/permission|PERMISSION/.test(String(e&&(e.code||e.message)))?'Game Night is blocked by the database rules':'Game Night can’t reach the internet right now')}
function netTransport(o){if(netOnPi())return netWS(o);if(o&&o.room&&netWeb())return netFB(o);return netBC()}
/* What the Pi's server offers (version 2 adds rooms, saved things and pictures). Everything here quietly does nothing without it. */
const netSrv={v:0};let netSrvP=null;
function netInfo(){return netSrvP=netSrvP||(netOnPi()?fetch('/info',{cache:'no-store'}).then(r=>r.json()).then(j=>Object.assign(netSrv,j,{v:j.version||1})).catch(()=>netSrv):Promise.resolve(netSrv))}
const netStore={ // small saved things on the Pi, by name like "draw/synonyms"
  async get(k){await netInfo();if(netSrv.v<2){if(!netWeb())return null;try{const v=localStorage.getItem('ns:'+k);return v?JSON.parse(v):null}catch(e){return null}}try{const r=await fetch('/data/'+k,{cache:'no-store'});return r.ok?await r.json():null}catch(e){return null}},
  async put(k,v){await netInfo();if(netSrv.v<2){if(!netWeb())return false;try{localStorage.setItem('ns:'+k,JSON.stringify(v));return true}catch(e){return false}}try{return(await fetch('/data/'+k,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)})).ok}catch(e){return false}}};
async function netUpload(cv){ // a picture goes to the Pi once; messages then carry only its short address
  await netInfo();if(netSrv.v<2)return null;
  try{const bl=await new Promise(r=>cv.toBlob(r,'image/png'));const r=await fetch('/blob',{method:'POST',headers:{'Content-Type':'image/png'},body:bl});return r.ok?(await r.json()).url:null}catch(e){return null}}
const netImgOk=s=>typeof s=='string'&&(/^data:image\/(png|jpeg);base64,/.test(s)&&s.length<900000||/^\/blob\/[0-9a-f]{40}\.(png|jpg)$/.test(s));

