/* input */
function hit(x,y){
  const r=board.getBoundingClientRect(),bx=x-r.left,by=y-r.top;
  const col=Math.max(0,Math.min(L.n-1,Math.floor((bx-L.ox+L.g/2)/(L.cw+L.g))));
  if(by<L.ty-L.g){
    if(isFC())return col<4?{t:'cell',i:col}:{t:'found',i:col-4};
    return isK()&&col>=3?{t:'found',i:col-3}:null;
  }
  return{t:'tab',i:col};
}
board.addEventListener('pointerdown',e=>{
  if(gm().tap)return gm().tap(e);
  if(won||fin||drag)return;
  clearTimeout(hintT);clearHints();
  const ce=e.target.closest('.card');
  if(!ce){if(e.target.closest('.slot')?.dataset.p=='stock')drawStock();else scheduleHint();return}
  const w=where(+ce.dataset.id);if(!w)return;
  if(w.t=='stock'){drawStock();return}
  if(!movable(w)){if(w.t=='tab'&&pile(w)[w.k].up)shake([+ce.dataset.id]);else scheduleHint();return}
  drag={w,ids:pile(w).slice(w.k).map(c=>c.id),x0:e.clientX,y0:e.clientY,moved:false,pid:e.pointerId};
  board.setPointerCapture(e.pointerId);
});
board.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!=drag.pid)return;
  const dx=e.clientX-drag.x0,dy=e.clientY-drag.y0;
  if(!drag.moved){if(Math.hypot(dx,dy)<9)return;drag.moved=true;drag.ids.forEach((id,j)=>{els[id].classList.add('drag');els[id].style.zIndex=1000+j})}
  drag.ids.forEach(id=>els[id].style.transform=`translate(${P[id][0]+dx}px,${P[id][1]+dy}px)`);
});
function endDrag(e,cancel){
  if(!drag||e.pointerId!=drag.pid)return;
  const d=drag;drag=null;
  if(!d.moved){if(!cancel)autoMove(d.w);else render();return}
  d.ids.forEach(id=>els[id].classList.remove('drag'));
  const t=cancel?null:hit(e.clientX,e.clientY);
  if(!t||!doMove(d.w,t)){if(t&&!(t.t==d.w.t&&t.i==d.w.i))shake(d.ids);render()}
}
board.addEventListener('pointerup',e=>endDrag(e,false));
board.addEventListener('pointercancel',e=>endDrag(e,true));

function restart(){touched=true;stopFin();if(gm().freshStart&&gm().freshStart())return newGame();start(decS(S0),true)}
$('bNew').onclick=()=>openPicker();
$('bAgain').onclick=()=>{touched=true;if(gm().again&&gm().again())return;newGame()};
$('bRetry').onclick=()=>{if(gm().retry&&gm().retry())return;restart()};
$('win').addEventListener('click',e=>{if(e.target.id=='win')$('win').hidden=true});
$('bUndo').onclick=()=>{if(!hist.length||won||!gm().undo)return;if(gm().beforeUndo)gm().beforeUndo();stopFin();S=decS(hist.pop());moves++;touched=true;render();save()};
$('bHint').onclick=()=>{
  const g=gm();if(S.daily&&!g.dailyHint)return;
  if(g.hint)return g.hint();
  clearTimeout(hintT);showHints(true);
};
$('bAlt').onclick=()=>{if(gm().alt)gm().alt()




};
$('bFin').onclick=()=>{if(!fin)fin={stall:0,id:setInterval(finishStep,110)}};

function syncSettings(){
  document.querySelectorAll('#segMode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==S.mode));
  document.querySelectorAll('#segDelay button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d==D.set.delay));
  $('sHints').checked=D.set.hints;$('sSfx').checked=D.set.sfx!==false;
  $('rowNet').hidden=!(netSeen||netPh||netTV);$('sNetName').value=D.set.netName||'';
  $('rowDisp').hidden=!((netDisp())!='auto'||/tv/i.test(location.pathname+location.hash+location.search));document.querySelectorAll('#segDisp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d==(netDisp())));
  document.querySelectorAll('#segSide button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==(D.set.wgSide||'r')));
  // only the settings that matter for the game on screen
  const g=gm(),hints=!!g.autoHint,side=g.settings=='side',fc=g.settings=='freecell'&&!S.daily,pk=/^poker/.test(g.settings||'');$('sgPK').hidden=!pk;$('rowAnte').hidden=$('rowProg').hidden=g.settings=='poker-limit';
  if(pk){const ps=pkSet();document.querySelectorAll('#segAnte button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==ps.ante));document.querySelectorAll('#segMax button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==ps.max));$('sProg').checked=ps.prog}
  $('sGameH').textContent=g.name+' settings';
  $('sgHints').hidden=!hints;$('sgSide').hidden=!side;$('sgFC').hidden=!fc;const hk=g.settings=='mahjong4',mj=g.settings=='mahjong'||hk;$('sgMJ').hidden=!mj;$('hkTutGo').hidden=$('hkNote').hidden=!hk;$('rowMjz').hidden=$('mjNote').hidden=hk;if(mj)mjSync();$('sgNone').hidden=hints||side||fc||pk||mj;
  $('sHintNote').textContent=g.hintNote||'Highlights every card with a move that makes progress, after you stop playing for that long. Moves to an empty column aren’t shown.';
  $('sfcCount').textContent=done.size.toLocaleString()+' of 32,000';
}
$('bSet').onclick=()=>{syncSettings();$('sheet').hidden=false};
$('sClose').onclick=()=>{$('sheet').hidden=true;scheduleHint()};
$('sheet').addEventListener('click',e=>{if(e.target.id=='sheet')$('sClose').onclick()});
$('sHints').onchange=e=>{D.set.hints=e.target.checked;touched=true;save()};
$('sSfx').onchange=e=>{D.set.sfx=e.target.checked;touched=true;save(false);if(e.target.checked)sfx('whoosh')};
const pkSave=(k,v)=>{D.set.pk=Object.assign(pkSet(),{[k]:v});touched=true;syncSettings();save(false)};
$('segAnte').onclick=e=>{const b=e.target.closest('button');if(b)pkSave('ante',+b.dataset.v)};
$('segMax').onclick=e=>{const b=e.target.closest('button');if(b)pkSave('max',+b.dataset.v)};
$('sProg').onchange=e=>pkSave('prog',e.target.checked);
$('segSide').onclick=e=>{const b=e.target.closest('button');if(!b)return;D.set.wgSide=b.dataset.s;touched=true;syncSettings();save(false);if(isWG())wgRender()};
$('segDelay').onclick=e=>{const b=e.target.closest('button');if(!b)return;D.set.delay=+b.dataset.d;touched=true;syncSettings();save()};
$('sList').onclick=()=>{
  $('fcCount').textContent=done.size.toLocaleString()+' of 32,000';
  const r=$('rng');r.textContent=done.size?ranges(done):'None yet. Win a FreeCell game and its number shows up here.';r.classList.toggle('empty',!done.size);
  const fin=D.fin||{},n=x=>(x||0).toLocaleString(),ms=MODES.filter(m=>D.wins[m]||fin[m]);
  $('myStats').innerHTML=`<div class="stat"><span>Games you’ve won</span><b>${n(MODES.reduce((t,m)=>t+(D.wins[m]||0),0))}</b></div><div class="stat"><span>Games you’ve finished since Dec. 6</span><b>${n(MODES.reduce((t,m)=>t+(fin[m]||0),0))}</b></div>`+
    `<h3>By game · won${ms.some(m=>fin[m])?' of finished':''}</h3>`+(ms.length?ms.map(m=>`<div class="stat"><span>${NAMES[m]}${/^[mnwq]/.test(m)&&D.best&&D.best[m]?' · best '+fmt(D.best[m]):''}</span><b>${n(D.wins[m])}${fin[m]?' of '+n(Math.max(fin[m],D.wins[m]||0)):''}</b></div>`).join(''):'<p class="note">Nothing yet.</p>')+
    ['g1','g4','g16'].filter(m=>D.wgDist&&D.wgDist[m]).map(m=>`<h3>${NAMES[m]} · all games by guesses</h3>${wgDistHTML(m)}`+(D.wgDistD&&D.wgDistD[m]?`<h3>${NAMES[m]} · dailies only</h3>${wgDistHTML(m,null,true)}`:'')).join('');
  $('ngList').innerHTML=[...Object.keys(ngDone),...Object.keys(wwDone)].map(m=>{const st=ngDone[m]||wwDone[m];return `<h3>${NAMES[m]} puzzles solved</h3><div class="nums${st.size?'':' empty'}">${st.size?ranges(st):'None yet.'}</div>`}).join('');
  $('list').hidden=false;
};
function showList(){$('sList').onclick();setTimeout(()=>$('fcSec').scrollIntoView({block:'start'}),30)}
$('addGo').onclick=()=>{
  const v=$('addNums').value;if(!parseRanges(v).size){toast('Use numbers like 7001-7050, 7100');return}
  const n=mergeDone(v);touched=true;save();$('addNums').value='';syncSettings();toast(n?`Marked ${n} more game${n==1?'':'s'} completed`:'Those were already marked');
};
$('lBack').onclick=()=>$('list').hidden=true;
$('sStats').onclick=()=>openStats();$('stBack').onclick=()=>$('stats').hidden=true;
$('list').addEventListener('click',e=>{if(e.target.id=='list')$('list').hidden=true});
let relT=0;const relayout=()=>{cancelAnimationFrame(relT);relT=requestAnimationFrame(()=>{if(S){layout();render()}})};
addEventListener('resize',relayout);
try{window.visualViewport&&visualViewport.addEventListener('resize',relayout)}catch(e){}
/* keep the whole app inside the part of the screen you can actually see, even when the page
   is opened inside another app and pushed partly below the bottom edge */
let vsKey='';
try{
  const vs=document.createElement('div');vs.style.cssText='position:fixed;left:0;top:0;width:1px;height:100%;pointer-events:none;opacity:0';document.documentElement.appendChild(vs);
  const th=[];for(let i=0;i<=100;i++)th.push(i/100);
  new IntersectionObserver(es=>{
    const en=es[es.length-1],r=en.intersectionRect,b=en.boundingClientRect,st=document.documentElement.style;
    if(!en.isIntersecting||r.height<240)return;
    const key=r.height<b.height-4?Math.round(Math.max(0,r.top))+'/'+Math.round(r.height):'';
    if(key==vsKey)return;vsKey=key;
    if(key){st.setProperty('--vt',Math.max(0,r.top)+'px');st.setProperty('--vh',r.height+'px')}
    else{st.removeProperty('--vt');st.removeProperty('--vh')}
    relayout();
  },{threshold:th}).observe(vs);
}catch(e){}

