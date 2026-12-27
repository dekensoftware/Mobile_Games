/* saving: this browser right away, plus your claude.ai account so other visits and devices pick up where you left off */
let booting=true,cloud=null,cloudBase=null,cloudBusy=false,cloudDirty=false,cloudT=null;
const HM={},histDirty=new Set(),histKey=m=>KEY+'-h-'+m;
function save(changed=true){if(netHL)return;
  if(!S||window.netBlock)return;
  if(S.mode&&(!D.recent||D.recent[0]!=S.mode)){D.recent=[S.mode,...(D.recent||[]).filter(m=>m!=S.mode)].slice(0,10)}
  if(!S.fin&&(gm().ended?gm().ended():won))gameFinished();
  const key=SK(S);D.set.mode=S.mode;D.set.daily=!!S.daily;
  D.saves[key]={S,S0,moves,secs,won,t:Date.now()};D.done=ranges(done);D.ngDone={};for(const m in ngDone)D.ngDone[m]=ranges(ngDone[m]);D.wDone={};for(const m in wwDone)D.wDone[m]=ranges(wwDone[m]);
  if(changed&&gm().undo){HM[key]={key:S0,moves,h:hist};try{localStorage.setItem(histKey(key),JSON.stringify(HM[key]))}catch(e){}}
  if(changed&&!booting){D.at=Date.now();cloudDirty=true;if(gm().undo)histDirty.add(key);clearTimeout(cloudT);cloudT=setTimeout(pushCloud,2000)}
  try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}
}
function savedHist(m,g){
  let o=HM[m];
  if(!o)try{o=JSON.parse(localStorage.getItem(histKey(m)))}catch(e){}
  if(o&&o.key==g.S0&&o.moves==g.moves&&Array.isArray(o.h))return o.h.slice();
  return Array.isArray(g.hist)?g.hist:[];
}
function cloudBody(){
  const saves={};for(const m in D.saves){saves[m]=Object.assign({},D.saves[m]);delete saves[m].hist}
  return{v:JSON.stringify(Object.assign({},D,{saves})),at:D.at};
}
async function pushCloud(){
  if(!cloud||cloudBusy||(!cloudDirty&&!histDirty.size))return;
  cloudBusy=true;
  try{
    if(cloudDirty){cloudDirty=false;await cloud.set(cloudBody())}
    for(const m of [...histDirty]){histDirty.delete(m);if(HM[m])await cloudBase.doc('h-'+m).set({key:HM[m].key,moves:HM[m].moves,h:HM[m].h.slice(-300)})}
  }catch(e){}
  cloudBusy=false;if(cloudDirty||histDirty.size)cloudT=setTimeout(pushCloud,1500);
}
async function fetchHist(m){
  try{
    if(!cloudBase||!gm().undo)return;
    const sn=await cloudBase.doc('h-'+m).get();if(!sn.exists)return;
    const o=sn.data();
    if(SK(S)==m&&o&&o.key==S0&&o.moves==moves&&Array.isArray(o.h)&&o.h.length>hist.length){hist=o.h.slice();HM[m]={key:S0,moves,h:hist};ui()}
  }catch(e){}
}
function adopt(d){
  if(!d||!d.set)return;
  D=Object.assign({set:{},saves:{},wins:{},done:'',at:0},d);
  D.set=Object.assign({mode:'k1',hints:false,delay:5},d.set);
  if(!NAMES[D.set.mode])D.set.mode='k1';
  done=parseRanges(D.done);mergeDone(EARLIER);
  for(const m in ngDone)ngDone[m]=parseRanges(D.ngDone&&D.ngDone[m]);
  for(const m in wwDone)wwDone[m]=parseRanges(D.wDone&&D.wDone[m]);
}
function mergeDone(str){const add=parseRanges(str);let n=0;add.forEach(x=>{if(!done.has(x)){done.add(x);n++}});D.done=ranges(done);return n}
async function connectCloud(){
  try{
    for(let i=0;i<40&&!(window.claude&&typeof claude.use=='function');i++)await new Promise(r=>setTimeout(r,100));
    if(!window.claude||typeof claude.use!='function')return;
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user)return;
    const uid=await user.id();if(!uid)return;
    const ref=db.doc('data/users/'+uid+'/state'),snap=await ref.get();
    if(snap.exists){
      const b=snap.data();
      if(b&&typeof b.v=='string'&&(b.at||0)>(D.at||0)&&!touched){
        adopt(JSON.parse(b.v));
        try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}
        $('sheet').hidden=true;$('list').hidden=true;onceClearOther();onceResetWW();resumeCurrent();
      }
    }
    cloud=ref;cloudBase=db.collection('data/users/'+uid);fetchHist(S.mode);if((D.at||0)>((snap.exists&&snap.data().at)||0))cloudDirty=true;pushCloud();
  }catch(e){}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){endNow(true);save(false);clearTimeout(cloudT);pushCloud()}else if(D.daily&&D.daily.date!=today()){ensureDay();save(false);openToday()}});

function start(state,animate){
  endNow();hhTok++;stopTimer();stopFin();S=state;state.w0=D.wins[state.mode]||0;S0=gm().plainSave?JSON.stringify(state):encS(state);secs=0;moves=0;hist=[];won=false;$('win').hidden=true;
  layout();
  if(animate&&gm().solitaire){
    const sx=colX(gm().stockCol||0);
    els.forEach(e=>{e.classList.add('drag');e.classList.remove('up','full','side');e.style.transform=`translate(${sx}px,${L.top}px)`});
    void board.offsetWidth;els.forEach(e=>e.classList.remove('drag'));
    S.tab.flat().forEach((c,i)=>els[c.id].style.transitionDelay=i*14+'ms');
    setTimeout(()=>els.forEach(e=>e.style.transitionDelay=''),1300);
  }
  render();save();kickGame();
}
function kickGame(){if(gm().kick)gm().kick()} // set the computer players (or a loading word list) going
function nextFC(n){for(let i=1;i<=32000;i++){const x=(n+i-1)%32000+1;if(!done.has(x))return x}return n%32000+1}
function newGame(mode,num,seq){
  mode=mode||S.mode;
  if(mode=='fc'&&!num&&S.mode=='fc'&&S.seq&&won){num=nextFC(S.num);seq=true}
  start(gameOf(mode).deal(mode,num),true);
  if(seq){S.seq=true;S0=encS(S);save()}
}
function resume(mode,daily){
  endNow();
  const key=daily?mode+'@d':mode,g=D.saves[key];
  hhTok++;
  if(g&&g.S&&g.S.mode==mode&&(!g.won&&!g.S.over||gameOf(mode).keeps&&gameOf(mode).keeps(g.S))&&!(gameOf(mode).stale&&gameOf(mode).stale(g.S))&&(!daily||g.S.daily==today())){
    stopTimer();stopFin();S=g.S;S0=g.S0||encS(g.S);moves=g.moves||0;secs=g.secs||0;won=false;$('win').hidden=true;
    hist=gm().undo?savedHist(key,g):[];
    if(gm().clockOn&&gm().clockOn())startTimer();
    layout();render();save(false);fetchHist(key);kickGame();if(gm().resumed)gm().resumed();
  }else if(daily)start(makeDaily(mode),true);
  else newGame(mode);
}
function resumeCurrent(){
  const g=D.saves[D.set.mode+'@d'],done=D.daily&&D.daily.res&&D.daily.res[D.set.mode];
  const d=D.set.daily&&!done&&(g?g.S&&g.S.daily==today():D.set.mode[0]=='w'&&resetWW);
  resume(D.set.mode,!!d);
}
function finishStep(){
  if(won)return stopFin();
  const c=[];
  if(isFC())S.cells.forEach((p,i)=>p.length&&c.push({t:'cell',i,k:0}));else if(S.waste.length)c.push({t:'waste',k:S.waste.length-1});
  S.tab.forEach((p,i)=>p.length&&c.push({t:'tab',i,k:p.length-1}));
  c.sort((a,b)=>pile(a)[a.k].r-pile(b)[b.k].r);
  for(const w of c)for(let i=0;i<4;i++)if(fits(w,{t:'found',i})){fin.stall=0;doMove(w,{t:'found',i});return}
  if(isFC()||++fin.stall>S.stock.length+S.waste.length+3||!drawStock()){stopFin();toast('No more automatic moves')}
}
function stopFin(){if(fin){clearInterval(fin.id);fin=null}}
function toast(t){if(netHL)return;const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1900)}

