/* ---------- Minesweeper ---------- */
const grid=$('grid');let gridKey='',mcs=[];
function blankMS(mode){const l=LV[mode];return{mode,w:l.w,h:l.h,n:l.n,g:new Array(l.w*l.h).fill(0),placed:false,over:0,boom:-1}}
function nb(i){const {w,h}=S,x=i%w,y=(i/w)|0,o=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X>=0&&X<w&&Y>=0&&Y<h)o.push(Y*w+X)}return o}
const near=i=>nb(i).reduce((a,j)=>a+(S.g[j]&1),0);
function msBuild(){
  const ms=$('ms'),{w,h}=S;
  const cs=Math.max(24,Math.min(46,Math.floor((ms.clientWidth-20-(w-1)*2)/w),h<=9?Math.floor((ms.clientHeight-20-(h-1)*2)/h):99));
  grid.style.setProperty('--cs',cs+'px');grid.style.gridTemplateColumns=`repeat(${w},${cs}px)`;
  if(gridKey!=w+'x'+h){
    gridKey=w+'x'+h;grid.innerHTML='';mcs=[];
    for(let i=0;i<w*h;i++){const c=document.createElement('div');c.className='mc';c.dataset.i=i;grid.appendChild(c);mcs.push(c)}
    MV={s:1,x:0,y:0};msHidePop();
  }
  msApply();
}
let MV={s:1,x:0,y:0};
const msMode=()=>D.set.msm!=null?D.set.msm:D.set.flag?1:0;
function msApply(){ // keep the board on screen; when it fits, centre it
  const ms=$('ms'),W=ms.clientWidth,H=ms.clientHeight,gw=grid.offsetWidth,gh=grid.offsetHeight;
  const minS=Math.min(1,(W-8)/gw,(H-8)/gh);MV.s=Math.max(minS,Math.min(3,MV.s));
  const bw=gw*MV.s,bh=gh*MV.s;
  MV.x=bw<=W?(W-bw)/2:Math.min(0,Math.max(W-bw,MV.x));
  MV.y=bh<=H?(H-bh)/2:Math.min(0,Math.max(H-bh,MV.y));
  grid.style.transform=`translate(${MV.x}px,${MV.y}px) scale(${MV.s})`;
}
let msSel=-1;
function msHidePop(){$('mspop').hidden=true;if(msSel>=0&&mcs[msSel])mcs[msSel].classList.remove('sel');msSel=-1}
function msShowPop(i){
  msHidePop();if(S.over)return;
  const v=S.g[i],opts=[];
  if(v&2){const ns=nb(i),f=ns.filter(j=>S.g[j]&4).length,n=near(i);if(n&&f==n&&ns.some(j=>!(S.g[j]&6)))opts.push(['chord','Open around','pf']);else return}
  else if(v&4)opts.push(['flag','Unflag','']);
  else opts.push(['open','Open','pf'],['flag','Flag','']);
  msSel=i;mcs[i].classList.add('sel');
  const pop=$('mspop');pop.innerHTML=opts.map(o=>`<button data-a="${o[0]}" class="${o[2]}">${o[1]}</button>`).join('');pop.hidden=false;
  const r=$('ms').getBoundingClientRect(),c=mcs[i].getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
  let x=c.left-r.left+c.width/2-pw/2,y=c.top-r.top-ph-8;if(y<4)y=c.bottom-r.top+8;
  pop.style.left=Math.max(6,Math.min(r.width-pw-6,x))+'px';pop.style.top=Math.min(r.height-ph-6,y)+'px';
}
$('mspop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||msSel<0)return;const i=msSel;msHidePop();msAct(i,b.dataset.a=='flag')});
function msRender(){
  S.g.forEach((v,i)=>{
    let cls='mc',t='';
    if(v&2){cls+=' o';if(v&1){t='●';if(i==S.boom)cls+=' boom'}else{const n=near(i);if(n){t=n;cls+=' n'+n}}}
    else if(S.over==1&&(v&1)&&!(v&4)){cls+=' o';t='●'}
    else if(v&4){if(S.over==1&&!(v&1)){cls+=' bad';t='✕'}else{cls+=' f';t='⚑︎'}}
    const c=mcs[i];if(c.className!=cls)c.className=cls;if(c.textContent!=String(t))c.textContent=t;
  });
}
function place(i){
  const keep=new Set([i,...nb(i)]),c=[];for(let j=0;j<S.g.length;j++)if(!keep.has(j))c.push(j);
  shuffle(c).slice(0,S.n).forEach(j=>S.g[j]|=1);S.placed=true;S0=JSON.stringify(S);touched=true;startTimer();
}
function open(i){
  if(!S.placed)place(i);
  if(S.g[i]&6)return;
  if(S.g[i]&1){S.g[i]|=2;S.boom=i;S.over=1;return}
  const st=[i];
  while(st.length){const j=st.pop();if(S.g[j]&6)continue;S.g[j]|=2;if(!near(j))nb(j).forEach(k=>{if(!(S.g[k]&6))st.push(k)})}
}
function chord(i){
  if(!(S.g[i]&2)||S.g[i]&1)return false;
  const ns=nb(i),f=ns.filter(j=>S.g[j]&4).length;if(f!=near(i))return false;
  let any=false;ns.forEach(j=>{if(!(S.g[j]&6)&&!S.over){open(j);any=true}});return any;
}
function msAct(i,flag){
  if(S.over)return;
  const v=S.g[i];
  if(v&2){if(!chord(i))return}
  else if(flag){S.g[i]^=4}
  else{if(v&4)return;open(i)}
  moves++;touched=true;if(!S.over)startTimer();
  if(S.over==1){stopTimer();render();save();if(S.daily){msBoom(()=>dailyFinish(false));return}msBoom(()=>{$('wttl').textContent='Boom!';$('wtxt').textContent='You hit a mine. Try the same board again, or deal a new one.';$('bAgain').textContent='New game';$('bRetry').textContent='Try this board again';$('bRetry').hidden=false;$('win').hidden=false});return}
  if(S.g.every(x=>(x&1)||(x&2))){
    S.over=2;won=true;stopTimer();S.g=S.g.map(x=>x&1?x|4:x);
    D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};const nb_=!D.best[S.mode]||secs<D.best[S.mode];if(nb_)D.best[S.mode]=secs;
    render();save();
    $('wttl').textContent='Cleared!';$('wtxt').textContent=`${NAMES[S.mode].split(' · ')[1]} in ${fmt(secs)}. ${nb_?'New best time!':'Best: '+fmt(D.best[S.mode])+'.'} Wins: ${D.wins[S.mode]}.`;
    $('bAgain').textContent='Next game';$('bRetry').hidden=true;celebrate('confetti',()=>S.daily?dailyFinish(true):$('win').hidden=false);return;
  }
  render();save();
}
/* one finger taps or drags the board; two fingers pinch and move; hold for the other action */
const msW=$('ms'),mptr=new Map();let mp=null,mg=null,mlock=false;
msW.addEventListener('pointerdown',e=>{
  if(e.target.closest('#mspop'))return;
  if(msSel>=0)msHidePop();
  mptr.set(e.pointerId,{x:e.clientX,y:e.clientY});try{msW.setPointerCapture(e.pointerId)}catch(_){}
  if(mptr.size==2){if(mp){clearTimeout(mp.t);mp=null}const [a,b]=[...mptr.values()];mg={d0:Math.hypot(a.x-b.x,a.y-b.y)||1,m0:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},v0:{...MV}};mlock=true;return}
  if(mptr.size>2||mlock)return;
  const c=e.target.closest('.mc'),i=c?+c.dataset.i:-1;
  mp={i,x:e.clientX,y:e.clientY,pid:e.pointerId,v0:{...MV},moved:false,done:false,t:null};
  if(i>=0&&!S.over&&msMode()!=2)mp.t=setTimeout(()=>{if(!mp||mp.moved)return;mp.done=true;try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}msAct(mp.i,msMode()==0)},380);
});
msW.addEventListener('pointermove',e=>{
  if(!mptr.has(e.pointerId))return;mptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(mg&&mptr.size>=2){
    const [a,b]=[...mptr.values()],r=msW.getBoundingClientRect(),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    const s2=Math.max(.3,Math.min(3,mg.v0.s*Math.hypot(a.x-b.x,a.y-b.y)/mg.d0));
    const bx=(mg.m0.x-r.left-mg.v0.x)/mg.v0.s,by=(mg.m0.y-r.top-mg.v0.y)/mg.v0.s;
    MV.s=s2;MV.x=m.x-r.left-bx*s2;MV.y=m.y-r.top-by*s2;msApply();return;
  }
  if(mp&&e.pointerId==mp.pid){
    const dx=e.clientX-mp.x,dy=e.clientY-mp.y;
    if(!mp.moved&&Math.hypot(dx,dy)>10){mp.moved=true;clearTimeout(mp.t)}
    if(mp.moved){MV.x=mp.v0.x+dx;MV.y=mp.v0.y+dy;msApply()}
  }
});
function msUp(e){
  mptr.delete(e.pointerId);if(mg&&mptr.size<2)mg=null;if(!mptr.size)mlock=false;
  if(!mp||e.pointerId!=mp.pid)return;
  const m=mp;mp=null;clearTimeout(m.t);
  if(e.type=='pointercancel'||m.moved||m.done||m.i<0||S.over)return;
  const md=msMode();if(md==2)return msShowPop(m.i);
  msAct(m.i,md==1);
}
msW.addEventListener('pointerup',msUp);msW.addEventListener('pointercancel',msUp);
msW.addEventListener('contextmenu',e=>e.preventDefault());

addGame({
  id:'minesweeper',name:'Minesweeper',cat:'Words and Puzzles',
  modes:{m1:["Minesweeper · Beginner","Beginner"],m2:["Minesweeper · Intermediate","Intermediate"],m3:["Minesweeper · Expert","Expert"]},
  view:'ms',plainSave:true,
  svg:'<svg viewBox="0 0 44 44"><g fill="#45a874"><rect x="4" y="4" width="11" height="11" rx="2"/><rect x="17" y="4" width="11" height="11" rx="2"/><rect x="30" y="4" width="10" height="11" rx="2"/><rect x="4" y="17" width="11" height="11" rx="2"/><rect x="30" y="30" width="10" height="10" rx="2"/></g><g fill="#f4f1ea"><rect x="17" y="17" width="11" height="11" rx="2"/><rect x="30" y="17" width="10" height="11" rx="2"/><rect x="4" y="30" width="11" height="10" rx="2"/><rect x="17" y="30" width="11" height="10" rx="2"/></g><text x="22.5" y="26" font-size="9" font-weight="700" text-anchor="middle" fill="#1f5fd1">1</text><circle cx="9.5" cy="35" r="3" fill="#16181d"/><path d="M33 34v-9l5 2.5-5 2.5" fill="#ffd75e"/></svg>',
  deal(mode,num){return blankMS(mode);},
  daily(mode,{seed,rnd,dn}){return msDaily(mode,rnd);},
  layout(){msBuild()},
  render(){msRender();},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`Mines ${S.n-S.g.filter(v=>v&4).length} · ${fmt(secs)}`;
    B('bHint',false);B('bAlt',true,['Mode: Open','Mode: Flag','Mode: Pick'][msMode()]);},
  clockOn(){return S.placed&&(moves||!S.daily);},
  alt(){D.set.msm=(msMode()+1)%3;delete D.set.flag;msHidePop();save(false);ui();toast(['Tap opens a square. Hold to flag one.','Tap flags a square. Hold to open one.','Tap a square to choose open or flag. Drag to move the board.'][D.set.msm]);},
  freshStart(){return !S.placed;},
  ended(){return (won||S.over)&&S.placed;},
  busy(){return S.placed&&!S.over;},
  begun(x){return !!x.placed&&!x.over;},
  canGiveUp(){return !S.over;},
  snap(){return mcs.map(c=>c.className);},
  revealed(snap){return mcs.filter((c,i)=>snap[i]!=c.className);},
  giveScore(){return null},
  giveUp(){S.over=1;S.gaveUp=true},
  answerText(){return 'All the mines are shown.';},
  points({win,t,par}){const pr={m1:60,m2:180,m3:420}[S.mode];
    if(win)return par(pr);
    const o0=S.open0||0,safe=S.g.length-S.n-o0,open=S.g.filter(v=>(v&2)&&!(v&1)).length-o0;return Math.max(0,Math.round(500*open/Math.max(1,safe)));},
  line({win,nm,p,t}){return `${nm}${p} · ${win?'cleared in '+t:'hit a mine'}`;},
  pic({win,t}){const o0=S.open0||0,safe=S.g.length-S.n-o0,open=S.g.filter(v=>(v&2)&&!(v&1)).length-o0,fl=S.g.filter(v=>v&4).length;
    return win?`🚩×${S.n} all clear ✨ ⏱ ${t}`:`${bar(open/Math.max(1,safe))} ${Math.round(100*open/Math.max(1,safe))}% 💥`},
  help:()=>({t:'Minesweeper',goal:'Open every square that doesn’t hide a mine.',
 rules:['A number shows how many of the eight squares around it have mines.','Open a mine and the game is over.','Flag squares you’re sure are mines so you don’t open them by mistake.'],
 ui:['The Mode button switches how a tap works. Open: tap opens, hold flags. Flag: tap flags, hold opens. Pick: tap a square for a small menu.','Tap a number that already has all its mines flagged to open the squares around it.','Pinch to zoom and drag to move around bigger boards.']})
});
