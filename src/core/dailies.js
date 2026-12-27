/* ---------- Dailies: the same games for everyone on the same (local) date ---------- */
const pad2=n=>String(n).padStart(2,'0');
function today(){const d=new Date();return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`}
function dayNum(ds){const [y,m,d]=(ds||today()).split('-').map(Number);return Math.floor(Date.UTC(y,m-1,d)/864e5)}
function dateLabel(ds){const [y,m,d]=ds.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
function hstr(t){let h=2166136261;for(const ch of t){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const SK=st=>st.daily?st.mode+'@d':st.mode;
function ensureDay(){if(!D.daily||D.daily.date!=today()){if(D.daily&&D.daily.res){const pl=D.set.playlist||[],r=D.daily.res;D.yday={date:D.daily.date,tot:pl.reduce((a,x)=>a+((r[x]&&r[x].score)||0),0)}}D.daily={date:today(),res:{},shown:{}}}}
function msDaily(mode,rnd){ // fixed mines, and everyone starts from the same opened patch in the middle
  const st=msBlankMS(mode),{w,h,n}=st;
  const nbs=i=>{const x=i%w,y=(i/w)|0,o=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X>=0&&X<w&&Y>=0&&Y<h)o.push(Y*w+X)}return o};
  const i0=((h/2)|0)*w+((w/2)|0),keep=new Set([i0,...nbs(i0)]),c=[];for(let j=0;j<w*h;j++)if(!keep.has(j))c.push(j);
  shuffle(c,rnd).slice(0,n).forEach(j=>st.g[j]|=1);st.placed=true;
  const near=j=>nbs(j).reduce((a,k)=>a+(st.g[k]&1),0),q=[i0];
  while(q.length){const j=q.pop();if(st.g[j]&2)continue;st.g[j]|=2;if(!near(j))nbs(j).forEach(k=>{if(!(st.g[k]&2))q.push(k)})}
  st.open0=st.g.filter(v=>v&2).length;return st;
}
function makeDaily(mode){
  const t=today(),seed=hstr(t+'|'+mode),rnd=prng(seed),dn=dayNum(t);
  const st=gameOf(mode).daily(mode,{seed,rnd,dn});
  st.daily=t;return st;
}
function playDaily(mode){
  ensureDay();
  if(D.daily.res[mode]){dpQ=[['one',mode]];dpAfter='today';return showDp()}
  $('today').hidden=true;touched=true;save(false);resume(mode,true);save();
}
/* games finished: counted on this phone, and sent (with no personal details) to the shared counter when online */
function gcPlayer(){ // count each phone once, the first time it runs this version
  D.once=D.once||{};if(D.once.gcp||!window.goatcounter||!goatcounter.count)return;
  try{goatcounter.count({path:'player',title:'New player',event:true});D.once.gcp=1;save(false)}catch(e){}
}
setTimeout(gcPlayer,4000);
function gameFinished(){
  S.fin=1;D.fin=D.fin||{};D.fin[S.mode]=(D.fin[S.mode]||0)+1;
  const w=S.w0!=null&&(D.wins[S.mode]||0)>S.w0;
  try{if(window.goatcounter&&goatcounter.count){goatcounter.count({path:'finish-'+S.mode,title:NAMES[S.mode]+(S.daily?' (daily)':''),event:true});if(w)goatcounter.count({path:'won-'+S.mode,title:NAMES[S.mode]+' won',event:true})}}catch(e){}
}
const GC='https://dekensoftware.goatcounter.com/counter/';
async function gcCount(path){try{const r=await fetch(GC+encodeURIComponent(path)+'.json');if(r.status==404)return 0;if(!r.ok)return null;const j=await r.json();return parseInt(String(j.count).replace(/\D/g,''),10)||0}catch(e){return null}}
function openStats(){ // everyone's totals, from the shared counter
  const n=x=>(x||0).toLocaleString();
  const draw=(all,people)=>{
    let h;
    if(all===undefined)h='<p class="note">Loading totals for everyone…</p>';
    else if(all===null)h='<p class="note">Everyone’s totals show in the version on the web, when you’re online.</p>';
    else{
      const ms=MODES.filter(m=>all.f[m]||all.w[m]);
      h=`<div class="stat"><span>Phones that have played</span><b>${people==null?'–':n(people)}</b></div><div class="stat"><span>Games won</span><b>${n(MODES.reduce((t,m)=>t+(all.w[m]||0),0))}</b></div><div class="stat"><span>Games finished</span><b>${n(MODES.reduce((t,m)=>t+(all.f[m]||0),0))}</b></div>`+
        `<h3>By game · won of finished</h3>`+(ms.length?ms.map(m=>`<div class="stat"><span>${NAMES[m]}</span><b>${n(all.w[m])} of ${n(Math.max(all.f[m],all.w[m]))}</b></div>`).join(''):'<p class="note">No games counted yet.</p>')+
        '<p class="note">Totals update every few hours. Phones count from Dec. 8, 2026, games finished from Dec. 6 and wins from Dec. 7. Someone finishing the same game several times in one sitting counts once.</p>';
    }
    $('stBody').innerHTML=h;
  };
  draw(undefined,null);$('stats').hidden=false;netStatsShow();
  if(!window.goatcounter){draw(null,null);return}
  Promise.all([gcCount('player'),...MODES.map(m=>gcCount('finish-'+m)),...MODES.map(m=>gcCount('won-'+m))]).then(([tot,...a])=>{
    if(a.every(x=>x==null))return draw(null,null);
    const all={f:{},w:{}};MODES.forEach((m,i)=>{all.f[m]=a[i]||0;all.w[m]=a[i+MODES.length]||0});draw(all,tot);
  });
}
/* Game Night totals for everyone, from Firebase: games started and people playing, by game */
function netStatsShow(){const el=$('stNet');el.innerHTML='';if(!netWeb())return;
  el.innerHTML='<h3>Game Night online</h3><p class="note">Loading…</p>';
  netFBLoad().then(F=>F.get(F.ref(F.db,'totals'))).then(sn=>{const t=sn&&sn.val?sn.val():null,n=x=>(x||0).toLocaleString();
    const rows=Object.entries(t||{}).filter(([g,v])=>v&&v.games).sort((a,b)=>b[1].games-a[1].games);
    if(!rows.length){el.innerHTML='<h3>Game Night online</h3><p class="note">No online games counted yet.</p>';return}
    const G=rows.reduce((a,[,v])=>a+v.games,0),P=rows.reduce((a,[,v])=>a+(v.people||0),0);
    el.innerHTML=`<h3>Game Night online</h3><div class="stat"><span>Games started</span><b>${n(G)}</b></div><div class="stat"><span>Players in those games</span><b>${n(P)}</b></div>`+
      `<h3>By game · games · average players</h3>`+rows.map(([g,v])=>{const x=NET_GAMES.find(y=>y.id==g);return `<div class="stat"><span>${x?x.icon+' '+escHtml(x.name):escHtml(g)}</span><b>${n(v.games)} · ${(v.people/v.games).toFixed(1)}</b></div>`}).join('')+
      '<p class="note">Counts games started over the internet since Dec. 20, 2026. Games on the Pi and single-player games aren’t included.</p>'})
  .catch(()=>{el.innerHTML='<h3>Game Night online</h3><p class="note">Can’t reach Game Night right now.</p>'})}
/* look back at a daily you've finished today: the final board, with play turned off */
function viewDaily(m){
  const g=D.saves[m+'@d'];
  if(!g||!g.S||g.S.daily!=today())return toast('That board wasn’t saved');
  $('today').hidden=true;$('dpop').hidden=true;endNow();$('win').hidden=true;stopTimer();stopFin();hhTok++;
  S=g.S;S0=g.S0||encS(g.S);moves=g.moves||0;secs=g.secs||0;won=true;hist=[];
  layout();render();ui();toast('Your finished daily');
}
function canGiveUp(){ // puzzles with an answer to show, and every solo daily
  if(won||!S)return false;



  return gm().canGiveUp?!!gm().canGiveUp():!!gm().solitaire;
}
function giveUpScore(){ // partial credit for what was done before giving up
  if(gm().giveScore)return gm().giveScore();





  return 0;
}
function giveUpDetail(){
  const v=gm().giveDetail&&gm().giveDetail();if(v)return v;




  return '';
}
function revealSnap(){ // what's showing before the answer is filled in
  return gm().snap?gm().snap():null}
function revealAnim(snap){ // fill in the answer a piece at a time so it can be seen; returns how long it takes
  const els=gm().revealed?gm().revealed(snap):[];
  if(!els.length)return 0;
  const step=Math.max(18,Math.min(90,1600/els.length));
  els.forEach((e,i)=>{e.style.animation='none';void e.offsetWidth;e.style.animation=`rvl .38s ease-out ${Math.round(i*step)}ms both`;setTimeout(()=>{e.style.animation=''},i*step+600)});
  return els.length*step+450;
}
function giveUp(){
  if(!canGiveUp())return;
  const snap=revealSnap();
  const daily=!!S.daily;
  if(daily){S.gaveUp=true;S.gaveScore=giveUpScore();S.gaveDetail=giveUpDetail()}
  stopTimer();stopFin();clearHints();
  if(gm().giveUp)gm().giveUp();
  won=true;render();save();
  const wait=revealAnim(snap)+(gm().solitaire?300:1100); // a moment to look at the finished board
  if(daily)return endLater(()=>dailyFinish(false),wait);
  if(gm().solitaire){$('wttl').textContent='Game over';$('wtxt').textContent='This one’s done. Deal a new game, or try the same deal again.';$('bAgain').textContent='New game';$('bRetry').textContent='Try this deal again';$('bRetry').hidden=false;$('win').hidden=false;return}
  $('wttl').textContent='Here’s the answer';
  $('wtxt').textContent=gm().answerText();
  $('bAgain').textContent='Next puzzle';$('bRetry').hidden=true;endLater(()=>$('win').hidden=false,wait);
}
function dailyScore(win){ // roughly 0-1000 for a typical result; faster and cleaner scores higher
  if(S.gaveUp&&S.gaveScore!=null)return S.gaveScore;
  const t=secs,par=(p)=>Math.round(2000*p/(p+t));

















  return gm().points({win,t,par});
}
function dailyLine(win,sc){
  const nm=NAMES[S.mode],t=fmt(secs),p=` — ${sc.toLocaleString()} pts`;
  if(S.gaveUp)return `${gm().dailyLabel?gm().dailyLabel():nm}${p} · gave up${S.gaveDetail?' · '+S.gaveDetail:''}`;

















  return gm().line({win,nm,p,t});
}
