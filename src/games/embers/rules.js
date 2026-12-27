/* ---------- Embers: the rules ----------
   A galactic empire has fallen. Four governors, each giving a handful of orders a year, compete for what is left.
   Nothing in this file or rivals.js touches the screen, so whole games can be run without one (tests/embers.js, and the Balance lab in the game).

   G is one game:   G.W worlds · G.P governors (0 is the person playing) · G.F fleets on the move · G.R this game's numbers
   emDo(G,p,order)  carries out one order for governor p. It returns '' or the reason it can't be done.
   emYear(G)        everybody's fleets move, worlds produce, news is written, and the next year begins.
   Owner numbers: 0-3 governors, EM_OLD the Old Empire, -1 independent. */
const EM_OLD=4;
/* every number worth arguing about: [key, what it is, normal value, lowest, highest, step] */
const EM_DIALS=[
  ['The game',[['years','Years in a game',50,15,80,5],['orders','Orders a year',5,2,12,1],['worlds','Worlds on the map',36,24,44,2],['events','Chance of an event each year, %',35,0,100,5],['grace','Years before rivals attack you unprovoked',8,0,30,1]]],
  ['Worlds',[['food','Food per person, farming',3,1,6,.1],['eat','Food each person eats',.8,.2,2,.1],['mine','Metal per person, mining',2.4,.5,5,.1],['ember','Ember per person, refining',1.2,.2,4,.1],['trade','Credits per person, markets',2.2,.5,5,.1],['lab','Research per person, labs',2,.3,5,.1],['tax','Credits per person, every world',.4,0,1.5,.05],['luxury','Credits per person each age adds to upkeep',.09,0,.4,.01],['growth','Population growth, %',7,0,20,1],['deposit','Size of ember deposits, %',100,20,300,10]]],
  ['Supply lines',[['range','How far a supply line reaches',22,12,40,1],['hop','Output lost per link from the capital, %',5,0,20,1],['cut','Output of a cut-off world, %',30,0,100,5]]],
  ['Ships and war',[['yard','Ship work per person, shipyards',3,.5,6,.1],['raider','Metal for a raider',6,2,30,1],['cruiser','Metal for a cruiser',17,6,60,1],['troop','Metal for a troopship',8,2,40,1],['fuel','Ember to move a fleet, %',100,0,300,10],['wage','Credits to keep ships, %',100,0,300,10],['speed','How far ships go in a year',13,6,40,1],['guns','Planet guns, %',100,20,300,10],['luck','Luck in battle, %',15,0,50,5]]],
  ['The Old Empire',[['throne','Cruisers guarding the Throneworld',30,5,100,1],['decay','How fast they crumble each year, %',4,0,15,.5]]],
  ['Research and wonders',[['age1','Research for the First Age',50,10,400,10],['age2','Research for the Second Age',110,20,800,10],['age3','Research for the Third Age',180,30,1200,10],['age4','Research for the Fourth Age',270,40,2000,10],['wonder','Cost of wonders, %',100,20,300,10]]],
  ['Winning',[['hold','Years to hold the Throneworld',4,1,15,1],['bank','Credits that buy the crown',3000,500,10000,100],['beacon','Years to light the Beacon',6,2,15,1]]],
  ['Rivals',[['rival','Rival output, %',100,40,200,5],['anger','How warlike rivals are, %',100,0,300,10],['rsee','How far rivals see, next to you, %',175,50,500,25],['treaty','Years a treaty lasts',8,2,30,1]]]
];
const EM_DEF={};EM_DIALS.forEach(g=>g[1].forEach(d=>EM_DEF[d[0]]=d[2]));
const EM_LEVEL={e0:{rival:75,anger:60,grace:12},e1:{rival:75,anger:60,grace:12},e2:{},e3:{rival:125,anger:140,grace:5}};
const EM_JOBS={farm:['Farms','food'],mine:['Mines','metal'],ember:['Refinery','ember'],trade:['Markets','cred'],lab:['Labs','sci'],yard:['Shipyard','hull'],fort:['Fortress','']};
/* what each kind of world is good at; cap is the most people it holds (millions), em its ember */
const EM_T={
  garden:{n:'Garden world',cap:12,em:40,farm:1.5,mine:.7,ember:.3,trade:1.1,lab:1,yard:.9},
  ocean:{n:'Ocean world',cap:11,em:50,farm:1.3,mine:.5,ember:.5,trade:1.3,lab:1.1,yard:.9},
  desert:{n:'Desert world',cap:8,em:100,farm:.5,mine:1.2,ember:.8,trade:1.2,lab:1,yard:1},
  iron:{n:'Iron world',cap:8,em:80,farm:.4,mine:1.6,ember:.6,trade:.8,lab:.8,yard:1.3},
  lava:{n:'Volcanic world',cap:7,em:280,farm:.3,mine:1.2,ember:1.6,trade:.7,lab:.9,yard:1.1},
  ice:{n:'Ice world',cap:7,em:220,farm:.4,mine:.8,ember:1.4,trade:.8,lab:1.3,yard:.9},
  city:{n:'Old city world',cap:10,em:30,farm:.5,mine:.7,ember:.4,trade:1.3,lab:1.7,yard:1},
  throne:{n:'The Throneworld',cap:16,em:60,farm:.6,mine:.8,ember:.4,trade:1.8,lab:1.8,yard:1.4}
};
const EM_SHIPS={r:{n:'raider',pw:1,sp:1.6,sz:1,wage:.3,dial:'raider'},c:{n:'cruiser',pw:3,sp:1,sz:3,wage:.9,dial:'cruiser'},t:{n:'troopship',pw:.2,sp:1,sz:1,wage:.3,dial:'troop'}};
/* one of each pair is learned and the other is lost for good */
const EM_AGES=[
  [['green','Green Worlds','Farms grow 40% more and people multiply half again as fast.'],['auto','Automation','Mines and refineries turn out 30% more.']],
  [['lanes','Long Lanes','Supply lines and ships both reach 40% further.'],['ports','Free Ports','Markets earn 35% more and envoys are twice as persuasive.']],
  [['great','Great Ships','Cruisers fight twice as hard but cost half again as much.'],['swarm','The Swarm','Raiders and troopships cost 40% less, and shipyards work 50% faster.']],
  [['synth','Ember Synthesis','Fleets burn half the ember, and labs brew a little of their own.'],['bureau','The Grand Bureau','Two more orders every year, and distance costs half as much.']]
];
const EM_WON={
  archive:{n:'The Great Archive',age:1,cred:140,metal:80,yrs:4,d:'Your labs do half again as much research.'},
  exchange:{n:'The Grand Exchange',age:2,cred:180,metal:120,yrs:4,d:'Your markets earn 30% more.'},
  gate:{n:'The Star Gate',age:3,cred:220,metal:200,yrs:5,d:'Your fleets reach any of your own worlds in a year and burn no ember.'},
  beacon:{n:'The Beacon',age:4,cred:350,metal:250,yrs:0,d:'Light it and you win. Everyone will see you building it.'}
};
const EM_WHO=[
  {n:'You',s:'You',home:'',w:{war:1,trade:1,sci:1}},
  {n:'Marshal Vorn Kade',s:'Kade',f:'the Iron March',d:'A soldier who thinks the empire fell because it stopped fighting.',ship:.8,perk:'His ships cost a fifth less.',w:{war:1.3,trade:1.15,sci:1.2}},
  {n:'Madame Oriel Sant',s:'Sant',f:'the Gilded League',d:'She never fires a shot she could charge someone else for.',perk:'She puts her worlds to work as markets, and saves.',w:{war:.95,trade:1.05,sci:.95}},
  {n:'Archivist Teo Lume',s:'Lume',f:'the Lantern Order',d:'He is patient and polite, and certain that knowledge will win in the end.',perk:'He builds labs first and everything else second.',w:{war:.95,trade:1,sci:1.25}},
  {n:'The Old Empire',s:'The Old Empire'}
];
const EM_NAMES='Aldara Brisk Calder Dunmere Eskil Farrow Galen Harrow Istra Jorvik Kestrel Lorne Marrow Nerida Ostrin Pell Quill Rook Sable Tamsin Umber Vesper Wick Yarrow Zephra Ashby Birch Cinder Dray Elowen Fennick Gale Hollin Ivory Juniper Kell Larkin Mossgate Nettle Orrin Pike Rushmoor Solace Thistle Verity Winnow'.split(' ');

/* ---- little helpers ---- */
function emRnd(G){let t=G.rs=(G.rs+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
const emDist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const emHas=(P,k)=>!!P&&P.tech.includes(k);
const emWonder=(G,p,k)=>{const w=G.wonders[k];return w!=null&&G.W[w].own==p};
const emMine=(G,p)=>G.W.reduce((a,w,i)=>(w.own==p&&a.push(i),a),[]);
const emNo=()=>({r:0,c:0,t:0});
const emShips=(w,p)=>w.st[p]||emNo();
const emCount=s=>s.r+s.c+s.t;
const emKey=(a,b)=>a<b?a+'-'+b:b+'-'+a;
const emRel=(G,a,b)=>G.rel[emKey(a,b)];
const emWar=(G,a,b)=>a!=b&&(a==EM_OLD||b==EM_OLD||(emRel(G,a,b)||{}).s=='war');
const emPeace=(G,a,b)=>a!=b&&a>=0&&b>=0&&a<4&&b<4&&emRel(G,a,b).s=='peace';
const emPower=(G,p,s)=>s.r*EM_SHIPS.r.pw+s.c*EM_SHIPS.c.pw*(emHas(G.P[p],'great')?2:1)+s.t*EM_SHIPS.t.pw;
const emGunMax=(G,w,job=w.job)=>w.pop*(job=='fort'?2.6:.8)*(w.t=='throne'?2.2:1)*G.R.guns/100;
const emTroopsNeeded=(G,w)=>Math.ceil(w.pop*.45*(w.job=='fort'?1.6:1)*(w.own>=0&&w.own<4&&G.P[w.own].cap==G.W.indexOf(w)?1.4:1));
const emCost=(G,p,k)=>G.R[EM_SHIPS[k].dial]*(EM_WHO[p].ship||1)*(k=='c'?(emHas(G.P[p],'great')?1.5:1):(emHas(G.P[p],'swarm')?.6:1));
const emAgeCost=(G,p)=>G.P[p].age<4?G.R['age'+(G.P[p].age+1)]:Infinity;
const emWonCost=(G,k)=>({cred:Math.round(EM_WON[k].cred*G.R.wonder/100),metal:Math.round(EM_WON[k].metal*G.R.wonder/100),yrs:k=='beacon'?G.R.beacon:EM_WON[k].yrs});
const emOrders=(G,p)=>G.R.orders+(emHas(G.P[p],'bureau')?2:0);
const emEnvoyCost=w=>Math.round(18+w.pop*6);
const emAdd=(a,b,k=1)=>{a.r+=b.r*k;a.c+=b.c*k;a.t+=b.t*k;return a};
const emRange=(G,p)=>G.R.range*(emHas(G.P[p],'lanes')?1.4:1);
const emNm=(G,p)=>p<0?'the locals':EM_WHO[p].s;
/* who is in orbit: whichever side has ships there (only one ever does) */
const emOrbit=w=>{for(const k in w.st)if(emCount(w.st[k])>0)return +k;return -1};
const emBlockaded=(G,w)=>{const o=emOrbit(w);return o>=0&&o!=w.own};
function emNews(G,k,t,o){G.news.push(Object.assign({k,t,see:1},o))}

/* ---- a new game ---- */
function emNew(mode,o={}){
  const R=Object.assign({},EM_DEF,EM_LEVEL[mode]||{},o.rules||{}),G={mode,seed:o.seed||Math.floor(Math.random()*2e9)+1,R,year:1,W:[],P:[],F:[],rel:{},wonders:{},news:[],inbox:[],seen:{},hist:[],spy:{},left:R.orders,rage:[0,0,0,0]};
  G.rs=G.seed;const rnd=()=>emRnd(G),pick=a=>a[Math.floor(rnd()*a.length)];
  const names=EM_NAMES.slice();for(let i=names.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[names[i],names[j]]=[names[j],names[i]]}
  const mk=(x,y,t,pop,own=-1)=>{const T=EM_T[t];return{n:t=='throne'?'Throneworld':names.pop(),x,y,t,pop,job:'trade',b:'c',prog:0,own,guns:0,un:0,sh:0,em:Math.round(T.em*(.7+rnd()*.6)*R.deposit/100),inf:{},st:{},look:Math.floor(rnd()*1e6)}};
  for(let tries=0;tries<200;tries++){
    G.W=[mk(50,58,'throne',14,EM_OLD)];
    const spots=[[14,15],[86,15],[14,101],[86,101]].map(c=>[c[0]+rnd()*6-3,c[1]+rnd()*6-3]);
    for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]]}
    // every governor starts with the same three worlds: a capital, a farm and a mine
    spots.forEach(([x,y],p)=>{const cap=mk(x,y,'ocean',8,p),a=Math.atan2(58-y,50-x)+(rnd()<.5?1:-1)*.75,b=a+(rnd()<.5?1:-1)*1.5;G.W.push(cap);
      [[a,'garden','farm'],[b,'iron','mine']].forEach(([an,t,job])=>{const q=mk(Math.max(6,Math.min(94,x+Math.cos(an)*13)),Math.max(6,Math.min(110,y+Math.sin(an)*13)),t,4,p);q.job=job;G.W.push(q)})});
    let miss=0;while(G.W.length<R.worlds&&miss<900){const x=6+rnd()*88,y=6+rnd()*104;if(G.W.some(w=>Math.hypot(w.x-x,w.y-y)<11.5)){miss++;continue}
      G.W.push(mk(x,y,pick(['garden','ocean','desert','desert','iron','lava','lava','ice','ice','city']),2+Math.floor(rnd()*5)))}
    if(G.W.every(w=>G.W.some(v=>v!=w&&emDist(v,w)<Math.min(20,R.range)))&&G.W.every((w,i)=>G.W.every((v,j)=>i==j||emDist(v,w)>10)))break;
    names.length=0;names.push(...EM_NAMES);for(let i=names.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[names[i],names[j]]=[names[j],names[i]]}
  }
  // the Old Empire keeps the Throneworld and the five nearest worlds
  G.W[0].st[EM_OLD]={r:0,c:R.throne,t:0};
  G.W.map((w,i)=>i).filter(i=>i&&G.W[i].own<0).sort((a,b)=>emDist(G.W[a],G.W[0])-emDist(G.W[b],G.W[0])).slice(0,5).forEach((i,k)=>{const w=G.W[i];w.own=EM_OLD;w.pop=Math.min(EM_T[w.t].cap,w.pop+2);w.job=k%2?'fort':'trade';w.st[EM_OLD]={r:0,c:3+Math.floor(rnd()*3),t:0}});
  G.W.forEach(w=>w.guns=emGunMax(G,w));
  for(let p=0;p<4;p++){const cap=G.W.findIndex(w=>w.own==p);G.P.push({ai:p>0||!!o.allAI,food:40,metal:50,ember:60,cred:90,sci:0,age:0,tech:[],cap,alive:true,rep:0,hold:0,won:[],mul:p>0?R.rival/100:1});G.W[cap].st[p]={r:4,c:3,t:4}}
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)G.rel[emKey(a,b)]={s:'none',till:0,pact:0,map:0,att:{[a]:0,[b]:0}};
  emLook(G);emTally(G);
  emNews(G,'start','The Old Empire has gone quiet. No fleets, no taxes, no orders. You are governor of '+G.W[G.P[0].cap].n+' and two small worlds, and nobody is coming to tell you what to do.',{w:G.P[0].cap,big:1});
  return G;
}

/* ---- supply lines: a world counts as linked if a chain of your worlds, none under blockade, leads to the capital ---- */
function emSupply(G,p){
  const hop=G.W.map(()=>-1),link=[],cap=G.P[p].cap,rg=emRange(G,p);if(cap<0||G.W[cap].own!=p||emBlockaded(G,G.W[cap]))return{hop,link};
  hop[cap]=0;const q=[cap],mine=emMine(G,p);
  while(q.length){const a=q.shift(),A=G.W[a],r=rg*(A.job=='fort'?1.3:1);for(const b of mine)if(hop[b]<0&&!emBlockaded(G,G.W[b])&&emDist(A,G.W[b])<=r){hop[b]=hop[a]+1;link.push([a,b]);q.push(b)}}
  return{hop,link};
}
/* what one world makes in a year doing a job. settled: as if it had finished changing over */
function emOut(G,w,hop,job=w.job,settled){
  const R=G.R,P=G.P[w.own],T=EM_T[w.t],o={food:0,metal:0,ember:0,cred:0,sci:0,hull:0};
  let e=hop<0?R.cut/100:Math.max(.25,1-hop*R.hop/100*(emHas(P,'bureau')?.5:1));
  e*=1-Math.min(100,w.un)/140;if(w.sh&&!settled)e*=.5;if(w.proj)e*=.6;
  const m=e*w.pop*P.mul;
  o.cred=w.pop*e*P.mul*R.tax;
  if(job=='farm')o.food=e*w.pop*R.food*T.farm*(emHas(P,'green')?1.4:1);
  else if(job=='mine')o.metal=m*R.mine*T.mine*(emHas(P,'auto')?1.3:1);
  else if(job=='ember')o.ember=Math.min(w.em,m*R.ember*T.ember*(emHas(P,'auto')?1.3:1));
  else if(job=='trade')o.cred+=m*R.trade*T.trade*(emHas(P,'ports')?1.35:1)*(emWonder(G,w.own,'exchange')?1.3:1);
  else if(job=='lab'){o.sci=m*R.lab*T.lab*(emWonder(G,w.own,'archive')?1.5:1);if(emHas(P,'synth'))o.ember=m*.5}
  else if(job=='yard'&&hop>=0)o.hull=m*R.yard*T.yard*(emHas(P,'swarm')?1.5:1);
  return o;
}
function emPactPay(G,a,b){const s=p=>emMine(G,p).reduce((n,i)=>n+G.W[i].pop,0);return Math.sqrt(s(a)*s(b))*.28}
/* the whole budget for one governor: what comes in, what goes out */
function emFlow(G,p,sup=emSupply(G,p),settled){
  const f={food:0,metal:0,ember:0,cred:0,sci:0,hull:0,eat:0,wage:0,lux:0,pact:0,metalUse:0},P=G.P[p],R=G.R;
  G.W.forEach((w,i)=>{if(w.own!=p)return;const o=emOut(G,w,sup.hop[i],w.job,settled);for(const k in o)f[k]+=o[k];f.eat+=w.pop*R.eat;f.lux+=w.pop*R.luxury*P.age;
    if(w.job=='yard'&&w.b&&!emBlockaded(G,w))f.metalUse+=o.hull});
  const pay=s=>['r','c','t'].reduce((n,k)=>n+s[k]*EM_SHIPS[k].wage,0)*R.wage/100;
  G.W.forEach(w=>{if(w.st[p])f.wage+=pay(w.st[p])});G.F.forEach(x=>{if(x.p==p)f.wage+=pay(x.s)});
  for(let q=0;q<4;q++)if(q!=p&&emRel(G,p,q).pact&&G.P[q].alive)f.pact+=emPactPay(G,p,q);
  f.netFood=f.food-f.eat;f.netCred=f.cred+f.pact-f.wage-f.lux;return f;
}

const emStore=f=>40+f.eat*3;
/* ---- fleets ---- */
function emTrip(G,p,a,b,s){ // years and ember for a trip
  const A=G.W[a],B=G.W[b],d=emDist(A,B),gate=emWonder(G,p,'gate')&&B.own==p;
  const slow=Math.min(...['r','c','t'].filter(k=>s[k]>0).map(k=>EM_SHIPS[k].sp),9),sp=G.R.speed*(slow==9?1:slow)*(emHas(G.P[p],'lanes')?1.4:1);
  const sz=s.r*EM_SHIPS.r.sz+s.c*EM_SHIPS.c.sz+s.t*EM_SHIPS.t.sz;
  return{d,yrs:gate?1:Math.max(1,Math.ceil(d/sp-.02)),ember:gate?0:Math.ceil(sz*d*.018*G.R.fuel/100*(emHas(G.P[p],'synth')?.5:1))};
}
function emBreak(G,p,q){ // p attacks q, whatever they had agreed
  const r=emRel(G,p,q);if(r.s=='war')return;
  const broke=r.s=='peace';r.s='war';r.till=0;r.pact=0;r.map=0;r.since=G.year;r.att[q]=Math.max(-100,r.att[q]-60);
  if(broke){G.P[p].rep-=30;for(let k=0;k<4;k++)if(k!=p&&k!=q)emRel(G,p,k).att[k]-=20}
  emNews(G,'war',broke?`${p?EM_WHO[p].n+' has':'You have'} torn up the treaty with ${q?emNm(G,q):'you'}. Nobody will forget it.`:`${p?EM_WHO[p].n+' is':'You are'} at war with ${q?emNm(G,q):'you'}.`,{p,q,big:!p||!q});
}
/* one order. Costs are paid at once; what it does shows up when the year ends */
function emDo(G,p,o){
  const P=G.P[p],w=G.W[o.w],free=o.free||o.k=='tech'||o.k=='pause';
  if(!free&&(p==0&&!P.ai?G.left:P.left)<1)return'You have no orders left this year.';
  if(o.k=='job'){
    if(w.own!=p)return'That isn’t your world.';if(w.job==o.job&&(o.job!='yard'||w.b==o.b))return'It’s already doing that.';
    if(w.job!=o.job){w.sh=2;w.chg=G.year}w.job=o.job;if(o.job=='yard'){w.b=o.b||'c';w.bc=G.year}
  }else if(o.k=='pause'){if(w.own!=p||w.job!='yard')return'No shipyard there.';w.b=w.b?'':'c'
  }else if(o.k=='move'){
    const s=o.s,at=emShips(w,p);if(['r','c','t'].some(k=>s[k]<0||s[k]>at[k])||!emCount(s))return'You don’t have those ships there.';
    if(o.w==o.to)return'They’re already there.';const T=G.W[o.to];if(T.own>=0&&T.own<4&&emPeace(G,p,T.own))return`Your treaty with ${emNm(G,T.own)} forbids it.`;
    const tr=emTrip(G,p,o.w,o.to,s);if(tr.ember>P.ember)return`That needs ${tr.ember} ember and you have ${Math.floor(P.ember)}.`;
    P.ember-=tr.ember;emAdd(at,s,-1);w.st[p]=at;if(!emCount(at))delete w.st[p];G.F.push({p,a:o.w,b:o.to,s:{r:s.r,c:s.c,t:s.t},left:tr.yrs,tot:tr.yrs});
  }else if(o.k=='envoy'){
    const c=emEnvoyCost(w);if(w.own!=-1){if(p==0&&!P.ai&&G.seen[o.w])Object.assign(G.seen[o.w],{own:w.own,y:G.year});return`${w.n} isn’t independent any more.`}if((w.env||{})[p]==G.year)return'You’ve already sent an envoy there this year.';if(P.cred<c)return`An envoy there costs ${c} credits.`;
    if(!emMine(G,p).some(i=>emDist(G.W[i],w)<=emRange(G,p)*1.3))return'That world is too far away to care.';
    P.cred-=c;(w.env=w.env||{})[p]=G.year;w.inf[p]=(w.inf[p]||0)+(emHas(P,'ports')?2:1)*(26+Math.round(emRnd(G)*16));
  }else if(o.k=='wonder'){
    const X=EM_WON[o.x],c=emWonCost(G,o.x);if(w.own!=p)return'That isn’t your world.';if(P.age<X.age)return'You need a later age for that.';if(G.wonders[o.x]!=null)return'Somebody has already built it.';
    if(w.proj)return'Something is already being built there.';if(G.W.some(v=>v.own==p&&v.proj&&v.proj.x==o.x))return'You’re already building it.';
    if(P.cred<c.cred||P.metal<c.metal)return`It costs ${c.cred} credits and ${c.metal} metal.`;
    P.cred-=c.cred;P.metal-=c.metal;w.proj={x:o.x,left:c.yrs,tot:c.yrs};
    if(o.x=='beacon'){emNews(G,'beacon',`${p?EM_WHO[p].n+' has':'You have'} begun the Beacon on ${w.n}. It will be lit in ${c.yrs} years unless somebody stops it.`,{w:o.w,p,big:1});for(let q=0;q<4;q++)if(q!=p){const r=emRel(G,p,q);r.att[q]-=50;if(r.s=='peace')r.till=Math.min(r.till,G.year+2)}}
  }else if(o.k=='spy'){
    const c=40;if(P.cred<c)return`Spies cost ${c} credits.`;P.cred-=c;G.spy[o.to]=G.year+5;
  }else if(o.k=='deal'){const e=emDeal(G,p,o.to,o.d);if(e)return e
  }else if(o.k=='tech'){
    const t=EM_AGES[P.age],c=emAgeCost(G,p);if(!t||!t.some(x=>x[0]==o.x))return'Not yet.';if(P.sci<c)return'More research is needed first.';
    P.sci-=c;P.age++;P.tech.push(o.x);
    if(p||P.ai)emNews(G,'age',`${EM_WHO[p].n} has entered the ${['First','Second','Third','Fourth'][P.age-1]} Age with ${t.find(x=>x[0]==o.x)[1]}.`,{p});
  }else return'?';
  if(!free){if(p==0&&!P.ai)G.left--;else P.left--}
  return'';
}
/* ---- deals. A positive number means they'd say yes ---- */
function emStrength(G,p){let n=0;G.W.forEach(w=>{if(w.st[p])n+=emPower(G,p,w.st[p]);if(w.own==p)n+=w.pop*.5});G.F.forEach(f=>{if(f.p==p)n+=emPower(G,p,f.s)});return n}
function emWilling(G,q,p,d){ // would q agree to this with p?
  const r=emRel(G,p,q),W=EM_WHO[q].w,att=r.att[q]+G.P[p].rep,ratio=emStrength(G,p)/Math.max(1,emStrength(G,q));
  if(G.W.some(w=>w.own==p&&w.proj&&w.proj.x=='beacon'))return -99;
  if(d=='peace')return att+Math.max(-30,Math.min(45,(ratio-1)*35))+(r.s=='war'?Math.min(40,(G.year-(r.since||0))*6)+25:12)-(W.war-1)*50*G.R.anger/100;
  if(d=='pact')return r.s=='war'?-99:att+8+(W.trade-1)*50;
  if(d=='maps')return r.s=='war'?-99:att-10+(W.sci-1)*20;
  return 0;
}
function emSeal(G,p,q,d){const r=emRel(G,p,q);
  if(d=='peace'){r.s='peace';r.till=G.year+G.R.treaty}else if(d=='pact')r.pact=1;else if(d=='maps')r.map=G.year+10;
  r.att[p]=Math.min(100,r.att[p]+10);r.att[q]=Math.min(100,r.att[q]+10);
  // fleets on their way to each other's worlds turn back, and blockades end
  if(d=='peace')G.F.forEach(f=>{const o=G.W[f.b].own;if((f.p==p&&o==q)||(f.p==q&&o==p)){[f.a,f.b]=[f.b,f.a];f.left=Math.max(1,f.tot-f.left)}});
  if(d=='peace')emWithdraw(G);
}
function emWithdraw(G){ // nobody keeps ships over a world they have a treaty with
  G.W.forEach((w,i)=>{for(const k in w.st)if(!emCount(w.st[k]))delete w.st[k];const a=emOrbit(w);if(a<0||a>3||w.own<0||w.own>3||!emPeace(G,a,w.own))return;const h=emNearest(G,a,w);if(h>=0)G.F.push({p:a,a:i,b:h,s:w.st[a],left:1,tot:1});delete w.st[a]});
}
function emDeal(G,p,q,d){
  const r=emRel(G,p,q),P=G.P[p];if(!G.P[q].alive)return'There’s nobody left to talk to.';
  if(d=='war'){if(r.s=='war')return'You’re already at war.';emBreak(G,p,q);return''}
  if(d=='gift'){if(P.cred<60)return'A gift costs 60 credits.';P.cred-=60;G.P[q].cred+=60;r.att[q]=Math.min(100,r.att[q]+22);G.reply={q,ok:1,t:emPickLine(G,q,'gift')};return''}
  if(d=='peace'&&r.s=='peace'&&r.till>G.year+2)return'You already have a treaty.';if(d=='pact'&&r.pact)return'You already trade with them.';if(d=='maps'&&r.map>G.year)return'You already share maps.';
  const ok=emWilling(G,q,p,d)>0;if(ok)emSeal(G,p,q,d);else r.att[q]-=2;
  G.reply={q,ok,t:emPickLine(G,q,ok?'yes':'no')};return'';
}
const EM_SAY={1:{yes:['Fine. My guns have other places to point.','Agreed. Don’t make me regret it.'],no:['I don’t sign things. I take them.','Ask me again when you have a fleet.'],gift:['Tribute? I’ll allow it.','Useful. I’ll remember this.']},
  2:{yes:['Delighted. My clerks will send the papers.','A pleasure doing business.'],no:['The numbers don’t work, darling.','What exactly would I be getting?'],gift:['How thoughtful. I do keep records, you know.','You’ve gone up in my ledger.']},
  3:{yes:['Good. There is so much to do, and war is such a distraction.','I had hoped you would ask.'],no:['Not now. I’ve read how this chapter ends.','I must decline. History advises it.'],gift:['The library thanks you.','Kindness is so rarely recorded. I’ll write it down.']}};
function emPickLine(G,q,k){const a=(EM_SAY[q]||EM_SAY[3])[k];return a[Math.floor(emRnd(G)*a.length)]}
const emNearest=(G,p,w)=>{let b=-1,bd=1e9;emMine(G,p).forEach(i=>{const d=emDist(G.W[i],w);if(d<bd&&G.W[i]!=w){bd=d;b=i}});return b};

/* ---- battle: the bigger force wins and is hurt less the bigger it is. Returns true if the attackers win ---- */
function emLose(G,s,f){for(const k of ['r','c','t']){const x=s[k]*Math.min(1,f);s[k]-=Math.min(s[k],Math.floor(x)+(emRnd(G)<x%1?1:0))}}
function emOdds(G,p,s,dp,ds,guns){const a=emPower(G,p,s),d=(ds?emPower(G,dp,ds):0)+guns*1.2;return d?a/d:99}
function emFight(G,p,s,dp,ds,w,useGuns){
  const L=G.R.luck/100,q=emOdds(G,p,s,dp,ds,useGuns?w.guns:0)*(1-L+2*L*emRnd(G))/(1-L+2*L*emRnd(G));
  if(q>1){emLose(G,s,.85*Math.pow(1/q,1.5));if(ds){ds.r=ds.c=ds.t=0}if(useGuns)w.guns=0;return true}
  if(ds)emLose(G,ds,.85*Math.pow(q,1.5));if(useGuns)w.guns*=1-.7*Math.pow(q,1.5);emLose(G,s,.7);return false;
}
function emArrive(G,f){
  const w=G.W[f.b],p=f.p,me=p==0,own=w.own,at=emOrbit(w),name=EM_WHO[p].n,before=emCount(f.s),see=me||own==0||emSees(G,f.b);
  const news=(k,t,big)=>emNews(G,k,t,{w:f.b,p,q:own,see,big:big||me||own==0});
  const settle=()=>{w.st[p]=emAdd(emShips(w,p),f.s);if(!emCount(w.st[p]))delete w.st[p]};
  const home=()=>{if(!(f.s.r+f.s.c)){return}const h=emNearest(G,p,w);if(h>=0){const d=Math.max(1,Math.ceil(emDist(G.W[h],w)/G.R.speed));G.F.push({p,a:f.b,b:h,s:f.s,left:d,tot:d})}};
  if(own>=0&&own<4&&own!=p&&p<4&&emPeace(G,p,own))return home();
  // somebody else's fleet is blockading: fight that first
  if(at>=0&&at!=p&&at!=own){
    if(p<4&&at<4&&emPeace(G,p,at))return home();
    if(p<4&&at<4)emBreak(G,p,at);
    if(!emFight(G,p,f.s,at,w.st[at],w,false)){news('lost',`${me?'Your fleet':name+'’s fleet'} was beaten back from ${w.n} by ${at?emNm(G,at):'yours'}.`);return home()}
    delete w.st[at];if(own==p){news('won',`${me?'Your fleet has':name+' has'} broken the blockade of ${w.n}.`);return settle()}
  }
  if(own==p)return settle();
  if(own>=0&&own<4&&p<4)emBreak(G,p,own);
  if(own==EM_OLD&&p<4)G.rage[p]+=w.t=='throne'?3:1;
  const ds=own>=0?w.st[own]:null,odds=emOdds(G,p,f.s,own,ds,w.guns),had=ds?emCount(ds):0;
  if(had||w.guns>.5){
    if(!emFight(G,p,f.s,own,ds,w,true)){if(ds&&!emCount(ds))delete w.st[own];
      news('lost',me?`The attack on ${w.n} failed. ${emCount(f.s)} of ${before} ships are limping home.`:own==0?`${w.n} held! ${name}’s attack was driven off.`:`${name} attacked ${w.n} and was driven off.`);if(own>=0&&own<4&&p<4)emRel(G,p,own).att[own]-=10;return home()}
    delete w.st[own]}
  const need=emTroopsNeeded(G,w),luck=.9+emRnd(G)*.2;
  if(f.s.t>=need*luck){
    const pr=w.own,cap=pr>=0&&pr<4&&G.P[pr].cap==f.b;f.s.t=Math.max(0,f.s.t-need);w.own=p;w.pop=Math.max(1,w.pop*.9);w.un=pr==-1?25:45;w.sh=2;w.proj=null;w.inf={};w.guns=0;if(w.job=='fort')w.job='mine';
    if(pr>=0&&pr<4&&p<4)emRel(G,p,pr).att[pr]-=25;settle();
    news(me?'took':pr==0?'fell':'took2',me?`${w.n} is yours.${w.t=='throne'?' You sit on the throne of the Old Empire. Hold it for '+G.R.hold+' years and it stays yours.':cap?' It was '+emNm(G,pr)+'’s capital.':''}`:pr==0?`${w.n} has fallen to ${name}.`:`${name} has taken ${w.n}${pr>=0?' from '+(pr==EM_OLD?'the Old Empire':emNm(G,pr)):''}.`,w.t=='throne'||cap);
    if(w.t=='throne')G.news[G.news.length-1].see=1;
  }else{const had=f.s.t;f.s.t=0;w.un=Math.min(95,w.un+12);settle();
    news('siege',me?`You hold the sky over ${w.n}, but ${had?`${had} troopship${had==1?' was':'s were'} not enough to take the ground (about ${need} needed)`:`you brought no troopships to take the ground (about ${need} needed)`}.`:own==0?`${name} is blockading ${w.n}. It is cut off.`:`${name} is blockading ${w.n}.`)}
}

/* ---- what the person playing can see ---- */
const emOpenly=w=>!!w.proj&&w.proj.x=='beacon'||w.t=='throne'&&w.own>=0&&w.own<4; // too big to hide: a Beacon going up, or a governor on the throne
function emSees(G,i){const w=G.W[i];if(emOpenly(w))return true;if(w.own==0||w.st[0]||G.spy[w.own]>=G.year)return true;
  if(w.own>0&&w.own<4&&emRel(G,0,w.own).map>G.year)return true;
  return G.W.some(v=>v.own==0&&emDist(v,w)<=G.R.range*1.15)}
function emRivalSees(G,p,i){ // the same rules for a rival, who sees farther (the rsee dial) but has no spies
  const w=G.W[i];if(w.own==p||w.st[p]||emOpenly(w)||w.own>=0&&w.own<4&&emRel(G,p,w.own).map>G.year)return true;
  const r=G.R.range*1.15*(G.R.rsee||175)/100;return G.W.some(v=>v.own==p&&emDist(v,w)<=r)}
/* the game as governor p knows it: what's in sight is real, the rest is as it was last seen, and worlds never seen are marked unk */
function emKnown(G,p){
  const me=p==0&&!G.P[0].ai,mem=me?G.seen:(G.mem=G.mem||{})[p]||(G.mem[p]={}),r=G.R.range*1.15*(me?1:(G.R.rsee||175)/100);
  const W=G.W.map((w,i)=>{const sees=me?emSees(G,i):emRivalSees(G,p,i);if(sees||!me&&emLostTouch(mem[i],p)){if(!me){const o=emOrbit(w);mem[i]={y:G.year,own:w.own,pop:w.pop,job:w.job,guns:w.guns,o,s:o>=0?Object.assign({},w.st[o]):null}}if(sees)return w}
    const k=mem[i];return Object.assign({},w,k?{own:k.own,pop:k.pop,job:k.job,guns:k.guns,st:k.o>=0&&k.s?{[k.o]:Object.assign({},k.s)}:{},proj:null}:{own:EM_OLD,st:{},proj:null,unk:1})});
  const F=G.F.filter(f=>{if(f.p==p)return true;const a=G.W[f.a],b=G.W[f.b],t=(f.tot-f.left)/f.tot,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;return G.W.some(v=>v.own==p&&Math.hypot(v.x-x,v.y-y)<=r)});
  return Object.assign({},G,{W,F})}
const emLostTouch=(k,p)=>!!k&&(k.own==p||k.o==p); // the last news of a world you just lost is who took it
function emLook(G){G.W.forEach((w,i)=>{if(emSees(G,i)||emLostTouch(G.seen[i],0)){const o=emOrbit(w);G.seen[i]={y:G.year,own:w.own,pop:w.pop,job:w.job,guns:w.guns,o,s:o>=0?Object.assign({},w.st[o]):null,proj:w.proj?w.proj.x:''}}})}
function emScore(G,p){const P=G.P[p];if(!P.alive)return 0;let n=P.age*20+Math.min(25,P.cred/50);emMine(G,p).forEach(i=>{const w=G.W[i];n+=6+w.pop*1.5+(w.t=='throne'?40:0)});for(const k in G.wonders)if(emWonder(G,p,k))n+=35;return Math.round(n)}
function emTally(G){G.hist.push([0,1,2,3].map(p=>emScore(G,p)))}

/* ---- the year ---- */
function emYear(G){
  const R=G.R;G.news=[];G.inbox=[];G.reply=null;
  for(let p=0;p<4;p++){const P=G.P[p];if(P.ai&&P.alive){P.left=emOrders(G,p);emThink(G,p)}}
  // fleets move. Ships of one side reaching a world in the same year fight together
  const land=[];G.F=G.F.filter(f=>{if(--f.left>0)return true;const m=land.find(x=>x.p==f.p&&x.b==f.b);if(m)emAdd(m.s,f.s);else land.push(f);return false});
  land.sort((a,b)=>(G.W[b.b].own==b.p)-(G.W[a.b].own==a.p));land.forEach(f=>{if(f.p==EM_OLD||G.P[f.p].alive)emArrive(G,f)});
  emOldEmpire(G);
  // envoys
  G.W.forEach((w,i)=>{if(w.own!=-1)return;const b=Object.entries(w.inf).sort((x,y)=>y[1]-x[1])[0];if(b&&b[1]>=100){const p=+b[0];w.own=p;w.inf={};w.un=5;w.sh=1;w.guns=Math.max(w.guns,emGunMax(G,w)*.6);
    emNews(G,p?'took2':'joined',p?`${w.n} has joined ${EM_WHO[p].f} of its own accord.`:`${w.n} has decided to join you. Not a shot was fired.`,{w:i,p,big:!p,see:!p||emSees(G,i)})}
    else for(const k in w.inf)w.inf[k]=Math.max(0,w.inf[k]-3)});
  emWithdraw(G);
  for(let p=0;p<4;p++)if(G.P[p].alive)emProduce(G,p);
  G.W.forEach((w,i)=>{if(w.sh)w.sh--;const mx=emGunMax(G,w);if(!emBlockaded(G,w))w.guns=w.guns<mx?Math.min(mx,w.guns+mx*.2):mx;
    if(w.own<0||w.own==EM_OLD){w.pop=Math.min(EM_T[w.t].cap,w.pop*(1+R.growth/100*.35*(1-w.pop/EM_T[w.t].cap)));w.un=Math.max(0,w.un-5)}
    if(w.own>=0&&w.own<4&&w.un>=100){const p=w.own;w.own=-1;w.un=20;w.proj=null;w.guns=w.pop*.8;delete w.st[p];emNews(G,'rebel',p?`${w.n} has thrown out ${emNm(G,p)}’s people.`:`${w.n} has rebelled. Your officials left on the last shuttle.`,{w:i,p,big:!p,see:!p||emSees(G,i)})}});
  emEvents(G);
  // capitals, survivors
  for(let p=0;p<4;p++){const P=G.P[p];if(!P.alive)continue;const m=emMine(G,p);
    if(!m.length){P.alive=false;G.F=G.F.filter(f=>f.p!=p);G.W.forEach(w=>delete w.st[p]);emNews(G,'dead',p?`${EM_WHO[p].n} has lost ${p==2?'her':'his'} last world. ${EM_WHO[p].f[0].toUpperCase()+EM_WHO[p].f.slice(1)} is no more.`:'Your last world is gone.',{p,big:1});continue}
    if(G.W[P.cap].own!=p){P.cap=m.sort((a,b)=>G.W[b].pop-G.W[a].pop)[0];m.forEach(i=>G.W[i].un=Math.min(90,G.W[i].un+15));emNews(G,'cap',`${p?emNm(G,p)+'’s':'Your'} government has fled to ${G.W[P.cap].n}.`,{w:P.cap,p,big:!p,see:!p||emSees(G,P.cap)})}
    P.hold=G.W[0].own==p?P.hold+1:0;if(P.ai)emPickTech(G,p)}
  emTalk(G);
  emTally(G);emLook(G);emCheckWin(G);
  if(G.over)G.inbox=[];else{G.year++;G.left=G.P[0].alive?emOrders(G,0):0}
  return G;
}
function emProduce(G,p){
  const P=G.P[p],sup=emSupply(G,p),f=emFlow(G,p,sup),R=G.R;
  P.food+=f.netFood;P.metal+=f.metal;P.ember+=f.ember;P.cred+=f.netCred;P.sci+=f.sci;
  const keep=emStore(f);if(P.food>keep){P.cred+=(P.food-keep)*.4;P.food=keep} // what won't fit in the stores is sold
  const hungry=P.food<0,broke=P.cred<0;
  if(hungry){P.food=0;if(!P.ai)emNews(G,'hungry','There isn’t enough food to go around. People are angry on every world.',{p,big:1})}
  if(broke){P.cred=0;if(!P.ai)emNews(G,'broke','You can’t pay your crews. Some have taken their ships and gone.',{p,big:1});G.W.forEach(w=>{if(w.st[p]){emLose(G,w.st[p],.12);if(!emCount(w.st[p]))delete w.st[p]}})}
  emMine(G,p).forEach(i=>{const w=G.W[i],T=EM_T[w.t],hop=sup.hop[i],o=emOut(G,w,hop);
    if(w.job=='ember'&&o.ember>0){w.em=Math.max(0,w.em-o.ember);if(w.em<.5){w.em=0;if(!P.ai)emNews(G,'dry',`The last ember on ${w.n} is gone. It needs a new job.`,{w:i,p,big:1})}}
    if(w.job=='yard'&&w.b&&o.hull>0){w.prog+=Math.min(o.hull,P.metal);P.metal-=Math.min(o.hull,P.metal);const c=emCost(G,p,w.b),n=Math.floor(w.prog/c+1e-6);if(n>0){w.prog-=n*c;const s=emShips(w,p);s[w.b]+=n;w.st[p]=s;if(!P.ai)emNews(G,'built',`${w.n} launched ${n} ${EM_SHIPS[w.b].n}${n==1?'':'s'}.`,{w:i,p})}}
    if(w.proj&&hop>=0&&--w.proj.left<=0){const x=w.proj.x;w.proj=null;if(G.wonders[x]==null){G.wonders[x]=i;emNews(G,'wonder',`${EM_WON[x].n} stands complete on ${w.n}${p?', built by '+emNm(G,p):''}.`,{w:i,p,x,big:1});
      G.W.forEach(v=>{if(v.proj&&v.proj.x==x&&v.own<4&&v.own>=0){const c=emWonCost(G,x);G.P[v.own].cred+=c.cred/2;G.P[v.own].metal+=c.metal/2;v.proj=null;if(!v.own)emNews(G,'late',`Your own work on it stops. Half of what you spent has been salvaged.`,{big:1})}})}}
    w.un+=(hop<0?9:-5)+(hungry?14:0)+(broke?7:0)-(w.st[p]?2:0)-(w.job=='fort'?2:0);w.un=Math.max(0,Math.min(100,w.un));
    const g=R.growth/100*(emHas(P,'green')?1.5:1);w.pop=hungry?Math.max(1,w.pop*.96):Math.min(T.cap,w.pop+w.pop*g*(1-w.pop/T.cap));
    if(hop<0&&!P.ai)emNews(G,'cut',`${w.n} is cut off from the capital.`,{w:i,p})});
}
function emOldEmpire(G){
  const th=G.W[0],R=G.R;G.W.forEach((w,i)=>{const s=w.st[EM_OLD];if(s&&w.own==EM_OLD){const x=s.c*R.decay/100;s.c=Math.max(0,s.c-Math.floor(x)-(emRnd(G)<x%1?1:0));if(!emCount(s))delete w.st[EM_OLD]}
    if(i&&w.own==EM_OLD&&G.year>6&&emRnd(G)<.035){w.own=-1;delete w.st[EM_OLD];emNews(G,'free',`${w.n} has stopped answering the Throneworld. It calls itself free.`,{w:i,big:0})}});
  if(th.own!=EM_OLD)return;
  for(let p=0;p<4;p++)if(G.rage[p]>0&&G.P[p].alive&&emRnd(G)<.5){const s=emShips(th,EM_OLD),n=Math.floor(s.c*.22),b=emNearest(G,p,th);G.rage[p]=Math.max(0,G.rage[p]-1);
    if(n>=2&&b>=0){s.c-=n;const y=Math.max(1,Math.ceil(emDist(G.W[b],th)/R.speed));G.F.push({p:EM_OLD,a:0,b,s:{r:0,c:n,t:Math.ceil(n/2)},left:y,tot:y});if(!p)emNews(G,'wrath',`The Throneworld has noticed you. An old imperial fleet is on its way to ${G.W[b].n}.`,{w:b,big:1})}}
}
function emCheckWin(G){
  const alive=[0,1,2,3].filter(p=>G.P[p].alive),end=(p,how)=>{G.over=1;G.win=p;G.how=how};
  if(emMine(G,0).length==0&&!G.P[0].ai)return end(alive.sort((a,b)=>emScore(G,b)-emScore(G,a))[0],'gone');
  const b=G.wonders.beacon;if(b!=null)return end(G.W[b].own,'beacon');
  for(const p of alive)if(G.P[p].hold>=G.R.hold)return end(p,'throne');
  const rich=alive.filter(p=>G.P[p].cred>=G.R.bank).sort((a,b)=>G.P[b].cred-G.P[a].cred);if(rich.length)return end(rich[0],'bank');
  if(alive.length==1)return end(alive[0],'last');
  if(G.year>=G.R.years)return end(alive.slice().sort((a,b)=>emScore(G,b)-emScore(G,a))[0],'score');
}
/* ---- things that happen. The person playing gets a choice; b is what happens if it's ignored ---- */
const EM_EV={
  admiral:{t:(G,w)=>`An imperial admiral has arrived at ${w.n} with four old cruisers and no one left to report to. Her crews want paying: 80 credits.`,a:['Hire them (80 credits)',(G,w,P)=>{if(P.cred<80)return'You couldn’t pay, so she moved on.';P.cred-=80;w.st[0]=emAdd(emShips(w,0),{r:0,c:4,t:0});return`Four old cruisers now fly your colors over ${w.n}.`}],b:['Send her away',()=>'She saluted, and left for somebody else’s war.']},
  refugees:{t:(G,w)=>`Nine ships full of refugees are asking to land on ${w.n}. They have nothing, and they’re hungry.`,a:['Let them land',(G,w,P)=>{P.food-=15;w.pop+=1.5;return`${w.n} is crowded and noisy, and growing.`}],b:['Turn them away',(G,w)=>{w.un+=10;return`They moved on. People on ${w.n} watched them go.`}]},
  strike:{t:(G,w)=>`Prospectors on ${w.n} swear there’s a second ember seam under the first. Drilling costs 40 credits.`,a:['Drill (40 credits)',(G,w,P)=>{if(P.cred<40)return'There was no money to drill.';P.cred-=40;if(emRnd(G)<.65){w.em+=140;return`They were right. ${w.n} has 140 more ember in the ground.`}return'They were wrong. It’s an expensive hole.'}],b:['Save the money',()=>'The prospectors shrugged and went back to work.']},
  strikers:{t:(G,w)=>`The dock workers of ${w.n} have stopped work. They want a holiday, and they want it named after them.`,a:['Give it to them (30 credits)',(G,w,P)=>{P.cred=Math.max(0,P.cred-30);w.un=0;return`Everyone on ${w.n} had a lovely day off.`}],b:['Refuse',(G,w)=>{w.un+=22;return`${w.n} went back to work, slowly and with a great deal of muttering.`}]},
  vault:{t:(G,w)=>`A sealed imperial vault has been found on ${w.n}. The label says either “archive” or “arsenal”. The word is worn away.`,a:['Open it like an archive',(G,w,P)=>{if(emRnd(G)<.5){P.sci+=35;return'Books! Your scholars have not slept since. (+35 research)'}P.metal+=15;return'It was an arsenal. Your scholars sold the shelves. (+15 metal)'}],b:['Open it like an arsenal',(G,w,P)=>{if(emRnd(G)<.5){P.metal+=60;return'Armor plate, stacked to the ceiling. (+60 metal)'}P.sci+=8;return'It was an archive, and you used explosives. (+8 research)'}]},
  fever:{t:(G,w)=>`A fever is spreading on ${w.n}. Closing the port would stop it, and stop everything else for two years.`,a:['Close the port',(G,w)=>{w.sh=Math.max(w.sh,3);return`${w.n} is quiet, and the fever is gone.`}],b:['Keep it open',(G,w)=>{w.pop=Math.max(1,w.pop*.8);return`The fever ran its course. ${w.n} lost a fifth of its people.`}]},
  duel:{t:(G,w)=>`A smuggler on ${w.n} offers you charts of every rival’s patrols for 25 credits. He is sweating.`,a:['Buy them (25 credits)',(G,w,P)=>{P.cred=Math.max(0,P.cred-25);if(emRnd(G)<.7){[1,2,3].forEach(q=>G.spy[q]=G.year+4);return'The charts are real. For a few years, you can see everything your rivals own.'}return'The charts are of a different galaxy.'}],b:['Have him arrested',(G,w,P)=>{P.cred+=12;return'His ship sold for 12 credits.'}]}
};
function emEvents(G){
  if(G.P[0].ai||!G.P[0].alive)return;const R=G.R;
  if(emRnd(G)*100<R.events){const m=emMine(G,0).filter(i=>!emBlockaded(G,G.W[i]));if(!m.length)return;const ks=Object.keys(EM_EV).filter(k=>k!=G.lastEv);let k=ks[Math.floor(emRnd(G)*ks.length)],i=m[Math.floor(emRnd(G)*m.length)];
    if(k=='strike'){const e=m.filter(j=>['lava','ice'].includes(G.W[j].t));if(!e.length)k='vault';else i=e[0]}
    G.lastEv=k;G.inbox.push({ev:k,w:i})}
  // pirates go for a world with nobody watching it
  if(G.year>3&&emRnd(G)*100<R.events*.4){const m=emMine(G,0).filter(i=>!G.W[i].st[0]&&G.W[i].job!='fort'&&i!=G.P[0].cap);if(m.length){const i=m[Math.floor(emRnd(G)*m.length)],P=G.P[0],n=Math.round(8+emRnd(G)*14),k=emRnd(G)<.5?'cred':'metal';P[k]=Math.max(0,P[k]-n);emNews(G,'pirate',`Pirates raided ${G.W[i].n} and got away with ${n} ${k=='cred'?'credits':'metal'}. No ships were there to stop them.`,{w:i,p:0,big:1})}}
}
function emAnswer(G,i,yes){ // an event's choice, or a rival's offer
  const m=G.inbox[i];if(!m||m.done)return;m.done=1;
  if(m.ev){m.res=EM_EV[m.ev][yes?'a':'b'][1](G,G.W[m.w],G.P[0])}
  else if(yes){emSeal(G,0,m.q,m.d);m.res=emPickLine(G,m.q,'yes')}else{emRel(G,0,m.q).att[m.q]-=6;m.res='You let the offer pass.'}
}
/* the person playing ends the year */
function emEndYear(G){G.inbox.forEach((m,i)=>{if(!m.done)emAnswer(G,i,false)});return emYear(G)}
