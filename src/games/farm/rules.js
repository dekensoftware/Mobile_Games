/* ---------- Family Farm: the rules ----------
   One township, 7 by 7 squares. Four families and a company that wants all of it. Four seasons a year:
   winter (land sales, hiring, building, improving land), spring (planting), summer (trouble, hay, wheat harvest), fall (harvest, selling, planting wheat).
   Nothing here or in families.js touches the screen, so whole games can be run without one (tests/farm.js, and the Balance lab).

   G.sq the 49 squares, G.w across (36 and 6 in games saved before Dec. 23, 2026) · G.P families (0 is the person playing) · G.C the company · G.old the older farmers · G.R this game's numbers
   agDo(G,p,order)  one order, or a bit of paperwork, for family p. Returns '' or the reason it can't be done.
   agNext(G)        everybody's season plays out and the next one begins.
   Owner numbers: 0-3 families, AG_CO the company, -1 an older farmer, AG_CTY the county, which sells undeveloped land (sq.wild) to anybody. Money is in thousands of dollars.
   Crops are measured by what they bring at a normal price, so a price of 1.2 simply means 20% more money. */
const AG_CO=4,AG_CTY=-2,AG_Q=['Winter','Spring','Summer','Fall'];
const AG_DIALS=[
  ['The game',[['years','Years in a game',15,5,30,1],['orders','Orders a season',5,2,12,1],['perhand','Extra orders per hired hand',2,1,5,1],['events','Chance of an event each season, %',25,0,100,5],['start','Money each family starts with',35,0,150,5]]],
  ['Crops',[['corn','A square of corn earns',34,8,60,1],['soy','A square of soybeans earns',23,8,60,1],['wheat','A square of wheat earns',22,8,60,1],['cattle','A square of cattle earns',15,4,40,1],['herd','Buying a herd for one square, at a normal price',10,0,40,1],['resale','What a herd sells for, % of buying one',90,0,100,5],['seed','Cost of seed, %',100,0,300,10],['side','Saved on a square for each side it shares with the same crop, %',35,0,60,5],['travel','Cost of a trip to land apart from the home farm, for each square of distance',1,0,6,.1],['wear','How hard crops are on the soil, %',100,0,300,10],['again','Lost by planting the same crop twice, %',14,0,60,2]]],
  ['Work',[['stand','Lost from a crop nobody had time to bring in, %',25,0,100,5],['town','What an order left over in winter earns in town',2,0,8,.2],['hay','Hay from a square of pasture',4,0,15,.5],['shop','Farm stand earns, for each kind of crop',1.5,0,6,.1],['late','Chance of late pests for each touching square, %',3,0,15,1],['build','Cost of buildings and land work, %',100,0,300,10],['timber','Chance a stand of timber sells, %',60,0,100,5],['logs','What good timber sells for',15,0,60,1]]],
  ['The market',[['glut','How much a big crop drops the price, %',65,0,150,5],['noise','How much prices wander, %',9,0,40,1],['rot','Stored grain lost each season, %',4,0,30,1],['bins','How much grain a family can store',45,0,200,5]]],
  ['Hands and money',[['wage','A hired hand’s pay each season',1.4,.2,8,.1],['scarce','Extra pay for each hand already working in the county, %',9,0,40,1],['pool','Hands for hire in the county',10,0,30,1],['living','What a family lives on each season',9.7,0,15,.5],['tax','Tax on a square each season',.9,0,3,.1],['mach','Cost of machinery, %',100,20,300,10],['bank','Bank interest each season, %',2,0,8,.5]]],
  ['Land',[['land','What a good square is worth',42,10,120,2],['wild','Undeveloped squares at the start',8,0,16,1],['claim','What the county charges for them, % of cleared land',60,10,150,5],['kin','How much a seller’s friendship counts, %',25,0,100,5]]],
  ['Weather and trouble',[['dry','Chance of a dry year, %',22,0,100,2],['wet','Chance of a wet year, %',16,0,100,2],['pest','Chance of pests for each touching square, %',5,0,20,1],['bite','Crop lost to pests left alone, %',45,0,100,5]]],
  ['The company',[['goal','Squares that win it the county',24,12,40,1],['csquares','Squares it starts with',8,0,16,1],['cgrow','Money it’s sent each season',13,0,40,1],['cper','Money it makes from each square a season',2,0,8,.1],['greed','What it will pay for land, %',118,50,250,2],['squeeze','What its grain elevator takes off prices, %',14,0,50,2],['bulk','To buy it all out: price of its land, % of what it’s worth',125,50,300,5],['hqask','To buy it all out: extra for the headquarters, times its worth',1,0,8,.1],['fee','The elevator’s fee, % of all the grain grown in the county',2,0,10,.5],['coop','Cost of building the co-op',150,20,400,10]]],
  ['Neighbors',[['skill','Neighbors’ harvests, %',100,50,200,5]]]
];
const AG_DEF={};AG_DIALS.forEach(g=>g[1].forEach(d=>AG_DEF[d[0]]=d[2]));
const AG_LEVEL={a1:{living:9.2,cgrow:11,start:50,skill:92,pest:4},a2:{},a3:{skill:106,living:10.3,start:30}};
const agElevAt=G=>Math.round(agW(G)**2*.277),agHandsAt=G=>Math.round(agW(G)**2*.388); // squares at which the company buys the elevator, and starts hiring hands away
/* soil adds to or takes from the ground; fit is how well each kind of land suits it */
const AG_CROP={
  corn:{n:'Corn',dial:'corn',seed:6,soil:-12,dry:.5,wet:.95,norm:360},
  soy:{n:'Soybeans',dial:'soy',seed:4,soil:5,dry:.68,wet:.95,norm:165},
  wheat:{n:'Wheat',dial:'wheat',seed:3,soil:-4,dry:.85,wet:.8,norm:72},
  cattle:{n:'Cattle',dial:'cattle',seed:5,soil:7,dry:.75,wet:1,norm:42}
};
/* buildings: n orders over one winter or several, paid for as they go up */
const AG_BLD={
  barn:{n:'A big barn',o:4,cost:16,d:'Cattle earn 40% more, and hay keeps from year to year.'},
  bins:{n:'More grain bins',o:2,cost:8,d:'Room for twice the grain, and half as much spoils.'},
  glass:{n:'A greenhouse',o:4,cost:20,d:'Brings in $2k every winter and spring, with no orders needed.'},
  shop:{n:'A farm stand',o:3,cost:11,d:'Open it in summer or fall for one order. It earns $1.5k for each kind of crop or animal you raise. Shut for two years, it falls into disrepair.'}
};
/* undeveloped land has to be cleared before anything will grow: o orders, any season. Timber can sell, and there's sometimes something in an old barn */
const AG_WILD={
  wood:{n:'Timber',d:'Nobody has ever cut it. The soil underneath is as good as it gets.',o:3,cost:10,h:90},
  junk:{n:'An old homestead',d:'A fallen-in house, a barn that’s mostly roof, and forty years of junk.',o:2,cost:12,h:58}
};
const AG_LAND={
  bottom:{n:'Bottomland',d:'Rich, flat and close to the creek. It floods in wet years.',v:1.15,corn:1.2,soy:1.1,wheat:.95,cattle:1},
  prairie:{n:'Prairie',d:'Good all-around ground.',v:1.05,corn:1.05,soy:1.05,wheat:1.05,cattle:1},
  upland:{n:'Upland',d:'Thinner soil, but wheat likes it.',v:.92,corn:.85,soy:.95,wheat:1.2,cattle:1.05},
  hill:{n:'Hill ground',d:'Too steep to plow well. Cattle don’t mind.',v:.78,corn:.6,soy:.65,wheat:.75,cattle:1.35}
};
const AG_MACH=[{n:'Hand tools and an old tractor',b:1,cost:0},{n:'A good tractor',b:2,cost:42},{n:'A tractor and planter',b:3,cost:65},{n:'A combine and the works',b:4,cost:85}];
/* land: how keen to buy · debt: how much of their credit they'll use · help: how neighborly · sell: how many times its worth they'd want for a square */
const AG_WHO=[
  {n:'Your family',s:'You',w:{land:1,debt:.4,help:1,sell:1.6}},
  {n:'The Smiths',s:'Smith',d:'They’ll help anyone, and they remember who helped them.',w:{land:1,debt:.3,help:1.6,sell:1.6}},
  {n:'The Joneses',s:'Jones',d:'They want the biggest farm in the county, and the bank’s money to buy it with.',w:{land:1.18,debt:.75,help:.5,sell:1.9}},
  {n:'The Millers',s:'Miller',d:'They have never owed anyone a dime. Everything they own has a price, though.',w:{land:1.06,debt:0,help:.9,sell:1.4}},
  {n:'Consolidated Harvest',s:'The company',d:'Nobody has ever met the owner. The mail goes to an island.'}
];
const AG_OLD=['Walt Pruitt','Edna Voss','Hank Tillman','Lottie Crane','Orville Beck','Mabel Dunn','Gus Lindqvist','Otis Barlow','Fern Maddox'];
/* ---- little helpers ---- */
function agRnd(G){let t=G.rs=(G.rs+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
const agW=G=>G.w||6; // squares across. Games saved before the county grew have no w
const agNear=(G,i)=>{const n=agW(G),x=i%n,y=i/n|0,a=[];if(x)a.push(i-1);if(x<n-1)a.push(i+1);if(y)a.push(i-n);if(y<n-1)a.push(i+n);return a};
const agMine=(G,p)=>G.sq.reduce((a,s,i)=>(s.o==p&&a.push(i),a),[]),agCount=(G,p)=>agMine(G,p).length;
const agR1=n=>Math.round(n*10)/10,agM=n=>{n=agR1(n);if(!n)return'$0';return(n<0?'−':'')+'$'+(Math.abs(n)%1&&Math.abs(n)<20?Math.abs(n).toFixed(1):Math.round(Math.abs(n)).toLocaleString('en-US'))+'k'};
const agHasB=(P,b)=>((P.bld||{})[b]||0)>=AG_BLD[b].o,agBldCost=(G,b)=>agR1(AG_BLD[b].cost/AG_BLD[b].o*(G.R.build??100)/100),agBins=(G,p)=>G.R.bins*(agHasB(G.P[p],'bins')?2:1),agKinds=(G,p)=>new Set(agMine(G,p).map(i=>G.sq[i].c).filter(c=>c)).size;
const agDigCost=(G,i)=>agR1((G.sq[i].t=='hill'?2:1)*(G.R.build??100)/100),agCanDig=s=>!s.wild&&(s.t=='hill'||s.t=='bottom'&&!s.dr); // hill ground becomes upland, bottomland gets drained: three orders each
const agWhoN=p=>AG_WHO[p].n,agWho1=p=>agWhoN(p).replace(/^The/,'the')+'’',agPct=x=>Math.round(x*100)+'%',agLow=s=>s[0].toLowerCase()+s.slice(1),agThe=p=>p?p==AG_CO?'the company':'the '+agWhoN(p).slice(4):'you';
const agFull=(G,i)=>{const s=G.sq[i];return G.R.land*AG_LAND[s.t].v*(.6+.4*s.h/75)},agValue=(G,i)=>agFull(G,i)*(G.sq[i].wild?.4:1); // what a square is worth today
const agBlock=(G,p)=>AG_MACH[G.P[p].mach].b,agOrders=(G,p)=>G.R.orders+G.P[p].hands*G.R.perhand+(G.P[p].extra||0);
const agHired=G=>G.P.reduce((n,P)=>n+P.hands,0),agPool=G=>Math.max(0,G.R.pool-(agCount(G,AG_CO)>=agHandsAt(G)?4:0));
const agWage=G=>G.R.wage*(1+G.R.scarce/100*agHired(G))*(agCount(G,AG_CO)>=agHandsAt(G)?1.3:1);
const agMachCost=(G,l)=>Math.round(AG_MACH[l].cost*G.R.mach/100);
const agLandWorth=(G,p)=>agMine(G,p).reduce((n,i)=>n+agValue(G,i),0);
const agCredit=(G,p)=>Math.max(0,agLandWorth(G,p)*.5-G.P[p].debt-G.P[p].cdebt);
const agGrain=(G,p)=>['corn','soy','wheat'].reduce((n,c)=>n+G.P[p].grain[c],0);
const agOwes=(G,p)=>G.loans.reduce((n,l)=>n+(l.b==p?l.amt:0)-(l.a==p?l.amt:0),0);
const agBills=(G,p)=>{const P=G.P[p];return P.hands*agWage(G)+G.R.living+agCount(G,p)*G.R.tax+P.mach*.8+P.debt*G.R.bank/100+P.cdebt*.04};
function agWorth(G,p){const P=G.P[p];if(!P.alive)return 0;let m=0;for(let l=1;l<=P.mach;l++)m+=agMachCost(G,l)*.6;
  return agLandWorth(G,p)+P.cash+m+P.coop+['corn','soy','wheat'].reduce((n,c)=>n+P.grain[c]*G.price[c],0)+(P.grain.hay||0)*(G.price.hay||1)+agHerdSale(G,agMine(G,p).filter(i=>G.sq[i].c=='cattle').length)+Object.keys(AG_BLD).reduce((n,b)=>n+agBldCost(G,b)*((P.bld||{})[b]||0)*.6,0)-P.debt-P.cdebt-agOwes(G,p)}
const agTouch=(G,i,ok,max)=>{const out=[i],seen=new Set(out);for(let k=0;k<out.length&&out.length<max;k++)for(const j of agNear(G,out[k]))if(!seen.has(j)&&ok(j)&&out.length<max){seen.add(j);out.push(j)}return out};
const agRel=(G,a,b)=>G.rel[a<b?a+'-'+b:b+'-'+a]||0,agBond=(G,a,b,n)=>{const k=a<b?a+'-'+b:b+'-'+a;G.rel[k]=Math.max(-100,Math.min(100,(G.rel[k]||0)+n))};
function agNews(G,k,t,o){G.news.push(Object.assign({k,t},o))}
/* what a square would give this fall, at a normal price. sure: leave out weather and trouble */
function agYield(G,i,c,sure){const s=G.sq[i],R=G.R,C=AG_CROP[c],w=G.wx;let y=R[C.dial]*AG_LAND[s.t][c]*(.42+.58*s.h/75);
  if(c!='cattle'&&s.pc==c)y*=1-R.again/100;if(c=='corn'&&s.pc=='soy')y*=1.06;if(s.o>0&&s.o<4)y*=R.skill/100;if(sure)return y;
  if(w=='dry'){const l=c=='cattle'&&s.fed?0:1-C.dry;y*=1-(s.wat?l*.4:l)}if(w=='wet'){y*=C.wet;if(s.t=='bottom'&&!s.dr)y*=.6}if(w=='good')y*=1.12;
  if(s.tr)y*=1-(s.fix?.1:R.bite/100);if(s.late)y*=.75;if(s.hail)y*=.5;return y}
/* ---- a new game ---- */
function agNew(mode,o={}){
  const R=Object.assign({},AG_DEF,AG_LEVEL[mode]||{},o.rules||{}),G={mode,seed:o.seed||Math.floor(Math.random()*2e9)+1,R,year:1,q:0,sq:[],P:[],C:{cash:20},old:[],rel:{},loans:[],lots:[],offers:[],needs:[],inbox:[],news:[],hist:[],wx:'',price:{corn:1,soy:1,wheat:1,cattle:1,hay:1},v:4,coop:0,built:false,left:R.orders};
  G.rs=G.seed;const rnd=()=>agRnd(G),mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  // the creek wanders from the top to the bottom; bottomland lies along it
  const W=G.w=7,L=W*W,last=W-1;let cx=1+Math.floor(rnd()*5);const creek=[];for(let y=0;y<W;y++){creek.push(cx);if(rnd()<.45&&y<last)cx=Math.max(1,Math.min(W-2,cx+(rnd()<.5?1:-1)))}G.creek=creek;
  for(let i=0;i<L;i++){const x=i%W,y=i/W|0,d=Math.abs(x-creek[y]),t=d==0?'bottom':d==1?(rnd()<.75?'prairie':'upland'):rnd()<.35?'prairie':rnd()<.6?'upland':'hill';
    G.sq.push({o:-1,t,h:Math.round(66+rnd()*18),c:'',pc:'',f:-1,look:Math.floor(rnd()*1e6)})}
  // a family in each corner, on much the same ground
  const homes=mix([[0,0],[W-2,0],[0,W-2],[W-2,W-2]].map(([x,y])=>[0,1,W,W+1].map(k=>y*W+x+k)));
  homes.forEach((h,p)=>{const kinds=mix(['bottom','prairie','prairie','upland']);h.forEach((i,k)=>{Object.assign(G.sq[i],{o:p,t:kinds[k],h:75})});G.sq[[0,last,L-W,L-1].find(i=>h.includes(i))].home=1});
  // the company sits in the exact middle, with land around it and here and there
  const hq=(L-1)/2,mid=mix(agNear(G,hq)),rest=mix(G.sq.map((s,i)=>i).filter(i=>G.sq[i].o<0&&i!=hq&&!mid.includes(i)));
  [hq].concat(mid.slice(0,3),rest).slice(0,R.csquares).forEach((i,k)=>{G.sq[i].o=AG_CO;if(!k)G.sq[i].hq=G.sq[i].el=1});
  // the rest belongs to older farmers, two squares or so each, who will retire one by one
  // some of it has never been farmed, or not for a long time. It's the county's to sell
  {const w=mix(G.sq.map((s,i)=>i).filter(i=>G.sq[i].o==-1)).sort((a,b)=>(G.sq[a].t=='bottom')-(G.sq[b].t=='bottom')).slice(0,R.wild??8);w.forEach((i,k)=>{const s=G.sq[i],j=k%3==2;Object.assign(s,{o:AG_CTY,wild:j?'junk':'wood',clr:0,h:AG_WILD[j?'junk':'wood'].h,t:s.t=='bottom'||j&&s.t=='hill'?'prairie':s.t})})}
  const free=mix(G.sq.map((s,i)=>i).filter(i=>G.sq[i].o==-1)),n=Math.ceil(free.length/2),yrs=mix([...Array(n)].map((_,k)=>1+Math.floor(k*(R.years*.62)/n)));
  mix(AG_OLD.slice()).concat(mix(['Clyde Rusk','Ida Fenn','Roy Sutter','Bess Harlan','Amos Pike','Nell Tobin'])).slice(0,n).forEach((nm,k)=>G.old.push({n:nm,like:[0,0,0,0],yr:yrs[k]}));
  free.forEach((i,k)=>G.sq[i].f=k%n);
  for(let p=0;p<4;p++)G.P.push({ai:p>0||!!o.allAI,cash:R.start,debt:0,cdebt:0,due:0,hands:0,mach:0,grain:{corn:0,soy:0,wheat:0,hay:0},bld:{},coop:0,left:R.orders,extra:0,alive:true,short:0,con:null,out:{}});
  G.sq.forEach(s=>s.pc=['corn','soy','wheat'][Math.floor(rnd()*3)]);
  // winter wheat went in last fall: one square on every family's place, and some of the older farmers'
  for(let p=0;p<4;p++){const i=agMine(G,p).find(i=>!G.sq[i].home);G.sq[i].c='wheat'}G.sq.forEach(s=>{if(s.o==-1&&s.t!='hill'&&rnd()<.22)s.c='wheat'});
  agNews(G,'start',`Your grandfather bought this ground one square at a time. Now a company nobody has heard of has bought ${['no','one','two','three','four','five','six','seven','eight','nine','ten'][R.csquares]||R.csquares} squares in one summer, paid cash, and left no phone number. It would like to buy yours.`,{big:1});
  agBegin(G);agTally(G);return G;
}
function agTally(G){G.hist.push([0,1,2,3].map(p=>Math.round(agWorth(G,p))).concat(agCount(G,AG_CO)))}

/* ---- orders and paperwork ---- */
const AG_FREE=['hire','fire','mach','unmach','borrow','repay','cloan','crepay','sell'];
function agDo(G,p,o){
  const P=G.P[p],s=G.sq[o.i],free=AG_FREE.includes(o.k),me=p==0&&!P.ai;
  if(!P.alive)return'That family is gone.';if(!free&&(me?G.left:P.left)<1)return'You have no orders left this season.';
  const pay=n=>{if(P.cash<n-1e-9)return`That costs ${agM(n)} and you have ${agM(P.cash)}.${agCredit(G,p)>n?' The bank could lend you more: see Money.':''}`;P.cash-=n;return''};let e='';
  if(o.k=='plant'){
    if(G.q!=1)return'Planting is done in spring.';const q=o.sq||[],C=AG_CROP[o.c];if(!C||!q.length)return'Choose some squares first.';
    if(q.length>agBlock(G,p))return`Your machinery can plant ${agBlock(G,p)} squares with one order.`;if(q.some(i=>G.sq[i].o!=p))return'You can only plant your own land.';if(q.some(i=>G.sq[i].done))return'That’s already planted.';if(q.some(i=>G.sq[i].c=='cattle'))return'There are cattle there. Sell them off first.';if(o.c=='wheat')return'Wheat goes in the ground in fall.';
    if(agTouch(G,q[0],i=>q.includes(i),99).length!=q.length)return'The squares have to touch each other.';
    if((e=pay(agSeed(G,o.c,q)+agTrip(G,p,q))))return e;q.forEach(i=>{const x=G.sq[i];x.c=o.c;x.done=1});
  }else if(o.k=='cull'){
    const q=(o.sq||[o.i]).slice();if(!q.length||q.some(i=>G.sq[i].o!=p||G.sq[i].c!='cattle'))return'There are no cattle of yours there.';if(q.length>agBlock(G,p))return`One order clears ${agBlock(G,p)} fields.`;if(agTouch(G,q[0],i=>q.includes(i),99).length!=q.length)return'The fields have to touch each other.';
    if((e=pay(agTrip(G,p,q))))return e;P.cash+=agHerdSale(G,q.length);q.forEach(i=>{const x=G.sq[i];x.c='';x.pc='cattle';x.done=x.tr=x.fix=x.wat=0});
  }else if(o.k=='treat'||o.k=='water'){
    if(G.q!=2)return'That’s a summer job.';const w=o.k=='water',ok=i=>{const x=G.sq[i];return x.o==p&&x.c&&(w?agThirsty(x):agSick(x))};if(w&&G.wx!='dry')return'There’s no need. It has rained.';if(!ok(o.i))return w?'Nothing there needs water.':'Nothing there needs treating.';
    const q=agTouch(G,o.i,ok,agBlock(G,p));if((e=pay(agTreatCost(G,p,q,w)+agTrip(G,p,q))))return e;q.forEach(i=>G.sq[i][w?'wat':'fix']=1);
  }else if(o.k=='cover'){
    if(G.q!=3)return'Cover crops go in after the harvest, in fall.';const ok=i=>agCoverOK(G,p,i);if(!ok(o.i))return s.o==p&&s.c&&s.c!='cattle'&&!s.got?'Bring in what’s growing there first.':'That can’t be done there.';const q=agTouch(G,o.i,ok,agBlock(G,p));if((e=pay(agCoverCost(G,p,q)+agTrip(G,p,q))))return e;q.forEach(i=>G.sq[i].cov=1);
  }else if(o.k=='harvest'){
    const ok=i=>agRipe(G,p,i);if(!ok(o.i))return'There’s nothing ready to bring in there.';const q=agTouch(G,o.i,j=>ok(j)&&G.sq[j].c==s.c,agBlock(G,p));if((e=pay(agTrip(G,p,q))))return e;q.forEach(i=>agReap(G,p,i,1));
  }else if(o.k=='wheat'){
    if(G.q!=3)return'Wheat goes in the ground in fall.';const ok=i=>agWheatOK(G,p,i);if(!ok(o.i))return s.o==p&&s.c&&s.c!='cattle'&&!s.got?'Bring in what’s growing there first.':'Wheat can’t go there.';const q=(o.sq||agTouch(G,o.i,ok,agBlock(G,p))).slice(0,agBlock(G,p));if((e=pay(agWheatCost(G,p,q)+agTrip(G,p,q))))return e;q.forEach(i=>G.sq[i].nx=1);
  }else if(o.k=='hayc'){
    if(G.q!=2)return'Hay is cut in summer.';const ok=i=>agHayOK(G,p,i);if(!ok(o.i))return'There’s no hay to cut there.';const q=agTouch(G,o.i,ok,agBlock(G,p));if((e=pay(agTrip(G,p,q))))return e;q.forEach(i=>{P.grain.hay=(P.grain.hay||0)+agHayYield(G,i);G.sq[i].hay=1});
  }else if(o.k=='scout'){
    if(G.q!=2)return'Scouting is a summer job.';const ok=i=>G.sq[i].o==p&&agScoutable(G.sq[i])&&G.sq[i].c==s.c;if(!ok(o.i))return'There’s nothing there to scout.';const q=agTouch(G,o.i,ok,99);if((e=pay(agTrip(G,p,q))))return e;q.forEach(i=>G.sq[i].sc=1);
  }else if(o.k=='dig'){
    if(G.q)return'That’s winter work.';if(s.o!=p||!agCanDig(s))return'That ground is as good as it gets.';if((e=pay(agDigCost(G,o.i)+agTrip(G,p,[o.i]))))return e;s.dig=(s.dig||0)+1;if(s.dig>=3){s.dig=0;if(s.t=='hill')s.t='upland';else s.dr=1}
  }else if(o.k=='build'){
    if(G.q)return'Building is winter work.';P.bld=P.bld||{};if(agHasB(P,o.b))return'You already have one.';if((e=pay(agBldCost(G,o.b))))return e;P.bld[o.b]=(P.bld[o.b]||0)+1;if(o.b=='shop'&&agHasB(P,'shop')){P.shop=G.year-1;P.ruin=0}
  }else if(o.k=='open'){
    if(G.q<2)return'The stand opens in summer and fall.';if(!agHasB(P,'shop'))return'You don’t have a farm stand.';if(P.ruin)return'The stand needs fixing first.';if(P.opened)return'It’s already open this season.';P.opened=1;P.shop=G.year;P.cash+=agShopPay(G,p);
  }else if(o.k=='mend'){
    if(!P.ruin)return'It doesn’t need fixing.';if((e=pay(agMendCost(G))))return e;P.ruin=0;P.shop=G.year-1;
  }else if(o.k=='bid'){
    const l=G.lots.find(x=>x.i==o.i);if(!l||G.q)return'That isn’t for sale.';if(l.p===p)return'You’re the one selling it.';const old=l.bids[p]||0;if(o.amt>P.cash+old)return`You have ${agM(P.cash+old)} to bid with.`;P.cash+=old-o.amt;l.bids[p]=o.amt;
  }else if(o.k=='claim'){
    if(s.o!=AG_CTY)return'The county doesn’t own that.';if((e=pay(agAsk(G,o.i,p))))return e;agDeed(G,o.i,p);s.done=1;if(!me)agNews(G,'sold',`${agWhoN(p)} bought some undeveloped land from the county.`,{i:o.i,p});
  }else if(o.k=='clear'){
    if(s.o!=p||!s.wild)return'There’s nothing to clear there.';if((e=pay(agR1(agClearCost(G,o.i)+agTrip(G,p,[o.i])))))return e;s.clr=(s.clr||0)+1;if(s.clr>=AG_WILD[s.wild].o)agCleared(G,o.i,p);
  }else if(o.k=='auction'){
    if(G.q)return'Land is auctioned in winter.';if(s.o!=p)return'That isn’t yours to sell.';if(s.home)return'Nobody sells the home place.';if(G.lots.some(l=>l.p===p))return'You can put one square a winter up for auction.';G.lots.push({i:o.i,p,nb:o.nb?1:0,bids:{}});
  }else if(o.k=='buyco'){
    if(!agCount(G,AG_CO)||!G.sq.some(x=>x.hq))return'There’s no company to buy.';const b=agBuyPlan(G,p);if(b.short>0)return`You’re ${agM(b.short)} short, even with a loan.`;agBuyout(G,p);
  }else if(o.k=='offer'){
    if(s.o==AG_CTY)return'The county sells that at a set price.';if(s.hq&&s.o==AG_CO)return'The headquarters only comes with the whole company.';
    if(s.o==p)return'That’s already yours.';if(!G.q&&G.lots.some(x=>x.i==o.i))return'It’s up for sale. Put in a bid instead.';if(s.home)return'Nobody sells the home place.';if(G.offers.some(x=>x.p==p&&x.i==o.i))return'You already have an offer in on that.';if((e=pay(o.amt)))return e;G.offers.push({p,i:o.i,amt:o.amt});
  }else if(o.k=='help'){
    const n=G.needs[o.n];if(!n||n.done!=null)return'Somebody already took care of it.';n.done=p;if(n.f!=null)G.old[n.f].like[p]=Math.min(100,G.old[n.f].like[p]+30);else agBond(G,p,n.p,22);
  }else if(o.k=='coop'){
    if(G.built)return'The co-op is already built.';if(G.C.gone)return'There’s no need for one now.';const a=Math.min(o.amt,G.R.coop-G.coop);if((e=pay(a)))return e;P.coop+=a;G.coop+=a;if(p==0)for(let q=1;q<4;q++)agBond(G,0,q,4);
  }else if(o.k=='hire'){
    if(G.q)return'Hands are hired in winter, for the whole year.';if(agHired(G)>=agPool(G))return'There’s nobody left to hire.';P.hands++;if(me)G.left+=G.R.perhand;else P.left+=G.R.perhand;
  }else if(o.k=='fire'){
    if(G.q)return'You promised them the year. Winter is the time to let someone go.';if(!P.hands)return'You have no hired hands.';if((me?G.left:P.left)<G.R.perhand)return'They’ve already done their work this winter.';P.hands--;if(me)G.left-=G.R.perhand;else P.left-=G.R.perhand;
  }else if(o.k=='mach'){if(P.mach>2)return'You have the best there is.';if((e=pay(agMachCost(G,P.mach+1))))return e;P.mach++
  }else if(o.k=='unmach'){if(!P.mach)return'There’s nothing to sell.';P.cash+=agMachCost(G,P.mach)*.6;P.mach--
  }else if(o.k=='borrow'){const a=Math.min(o.amt,agCredit(G,p));if(a<1)return'The bank won’t lend you any more.';P.debt+=a;P.cash+=a
  }else if(o.k=='repay'){const a=Math.min(o.amt,P.debt,P.cash);if(a<=0)return P.debt?'You have no money to pay it with.':'You don’t owe the bank anything.';P.debt-=a;P.cash-=a
  }else if(o.k=='cloan'){if(P.cdebt)return'You already owe the company.';P.cdebt=o.amt;P.due=G.year+2;P.cash+=o.amt;if(P.short){const a=Math.min(P.short,P.cash);P.short-=a;P.cash-=a}
  }else if(o.k=='crepay'){const a=Math.min(P.cdebt,P.cash);if(a<=0)return P.cdebt?'You have no money to pay it with.':'You don’t owe the company anything.';P.cdebt-=a;P.cash-=a
  }else if(o.k=='sell'){const a=Math.min(o.amt,P.grain[o.c]);if(a<=0)return'You have none to sell.';P.grain[o.c]-=a;P.cash+=a*G.price[o.c]
  }else return'?';
  if(!free){if(me)G.left--;else P.left--}return'';
}
/* the home farm is the home place and everything of yours that joins up with it. Working land apart from it means a trip:
   one charge for each order, by how many squares lie in between. Land left alone costs nothing extra */
const agHomeFarm=(G,p)=>{const m=agMine(G,p),ok=j=>G.sq[j].o==p,h=m.find(i=>G.sq[i].home);if(h!=null)return agTouch(G,h,ok,99);let b=[];m.forEach(i=>{if(!b.includes(i)){const t=agTouch(G,i,ok,99);if(t.length>b.length)b=t}});return b};
const agGap=(G,home,q)=>{const n=agW(G);let d=99;for(const a of home)for(const b of q)d=Math.min(d,Math.abs(a%n-b%n)+Math.abs((a/n|0)-(b/n|0)));return d>98?0:Math.max(0,d-1)};
const agTrip=(G,p,q,home=agHomeFarm(G,p))=>agR1(agGap(G,home,q)*(G.R.travel??1));
/* working fields side by side is cheaper: every side shared by two squares on the same job saves part of one square's cost */
const agSides=(G,q,did)=>q.reduce((n,i)=>n+agNear(G,i).filter(j=>q.includes(j)?j>i:did(j)).length,0);
const agJob=(G,unit,q,did)=>agR1(Math.max(q.length*unit*.25,unit*(q.length-agSides(G,q,did)*(G.R.side??35)/100)));
const agSeedSides=(G,c,q)=>agSides(G,q,j=>{const x=G.sq[j];return x.o==G.sq[q[0]].o&&x.c==c&&(x.done||c=="cattle")});
/* a herd is bought at today's cattle price and sells back for a little less. seed for cattle is the fencing, which isn't got back */
const agHerd=G=>(G.R.herd??10)*G.price.cattle,agHerdSale=(G,n)=>agR1(n*agHerd(G)*(G.R.resale??90)/100),agHerds=(G,p,i,max)=>agTouch(G,i,j=>G.sq[j].o==p&&G.sq[j].c=='cattle',max);
/* ---- undeveloped land ---- */
const agClearCost=(G,i)=>{const X=AG_WILD[G.sq[i].wild];return agR1(X.cost/X.o*(G.R.build??100)/100)};
function agCleared(G,i,p){const s=G.sq[i],w=s.wild,P=G.P[p],r=agRnd(G)*100,x=agRnd(G),me=p==0&&!P.ai;let v=0,t;
  s.wild='';s.clr=0;s.pc='';s.done=0;if(p>3)return;
  if(w=='wood'){if(r<(G.R.timber??60)){v=(G.R.logs??15)*(.6+x*.8);t=`The timber was good oak. The sawmill paid ${agM(v)} for it.`}else if(r<(G.R.timber??60)+25){v=1.5+x*1.5;t=`The sawmill didn’t want the timber, but it brought ${agM(v)} as firewood.`}else t='The trees were hollow, and nobody would take them.'}
  else if(r<20){v=5+x*7;t=`There was a 1938 tractor under the barn roof. A collector paid ${agM(v)} for it.`}else t='You hauled off eleven loads of junk.';
  P.cash+=v;if(me)agNews(G,'cleared',`${t} The land is ready to plant.`,{i,p:0,big:1,s:v?`Cleared! ${w=='wood'?v>4?'The timber':'The firewood':'An old tractor'} brought ${agM(v)}.`:w=='wood'?'Cleared. Nobody wanted the timber.':'Cleared and ready to plant.'})}
/* land changing hands goes without its cattle: whoever owned them sells them */
function agDeed(G,i,o){const s=G.sq[i];if(s.c=='cattle'&&s.o!=o){if(s.o>=0&&s.o<4)G.P[s.o].cash+=agHerdSale(G,1);s.c='';s.tr=s.fix=s.done=0}const was=s.o;s.o=o;if(was==AG_CO&&o!=AG_CO)s.hq=0;}
/* buying the headquarters buys the whole company: every square it has left, for less than they'd cost one at a time.
   The bank will lend against the land being bought. The grain elevator stands on the headquarters square and earns its owner a fee */
const agElev=G=>{const s=G.sq.find(x=>x.el);return s?s.o:AG_CO},agSqueezed=G=>agCount(G,AG_CO)>=agElevAt(G)&&!G.built&&agElev(G)==AG_CO;
const agBuyCost=G=>{const n=Math.max(0,agCount(G,AG_CO)-G.R.goal+3)*.04;return Math.ceil(agMine(G,AG_CO).reduce((t,i)=>t+agValue(G,i)*((G.R.bulk??125)/100+n+(G.sq[i].hq?G.R.hqask??1:0)),0))};
function agBuyPlan(G,p){const P=G.P[p],cost=agBuyCost(G),most=agCredit(G,p)+agLandWorth(G,AG_CO)*.5,keep=Math.min(P.cash,agBills(G,p)),loan=Math.max(0,Math.min(cost,Math.max(cost-P.cash+keep,0)));
  const l=Math.min(loan,most);return{cost,loan:Math.ceil(l*10)/10,short:Math.max(0,cost-l-P.cash),n:agCount(G,AG_CO)}}
function agBuyout(G,p){
  const P=G.P[p],b=agBuyPlan(G,p);P.debt+=b.loan;P.cash=Math.max(0,P.cash+b.loan-b.cost);
  G.offers=G.offers.filter(o=>{if(G.sq[o.i].o!=AG_CO)return true;G.P[o.p].cash+=o.amt;return false});agMine(G,AG_CO).forEach(i=>{agDeed(G,i,p);G.sq[i].f=-1});
  G.C.gone=1;G.C.cash=0;G.P.forEach(x=>{x.cdebt=0;x.con=null;if(!G.built){x.cash+=x.coop;x.coop=0}});if(!G.built)G.coop=0; // nobody needs a co-op now, so everyone gets back what they put in
 G.inbox=G.inbox.filter(m=>m.done||!['buyout','contract','cloan'].includes(m.k));
  G.old.forEach(f=>f.like[p]=Math.min(100,f.like[p]+20));for(let q=0;q<4;q++)if(q!=p)agBond(G,p,q,20);agSoldNews(G,p,b.n);
}
function agSoldNews(G,p,n){const i=G.sq.findIndex(s=>s.el);
  agNews(G,'hq',`${p?agWhoN(p)+' have':'You'} bought out Consolidated Harvest: the headquarters, the grain elevator and ${n==1?'its last square':`all ${n} squares`}. Half the county came to watch the sign come down. ${p?'Prices are fair again, and':'Prices are fair again, every harvest will earn you a fee on the county’s grain, and'} whatever anyone owed the company is forgotten.`,{i,p,big:1})}
/* with the company gone, a family that can't pay sells to whichever neighbor has the most money. If there's nobody, a retired farmer takes it on for a couple of years */
function agForced(G,i,p,v){
  const q=G.C.gone?[1,2,3].filter(x=>x!=p&&G.P[x].alive&&G.P[x].cash>=v*.6).sort((a,b)=>G.P[b].cash-G.P[a].cash)[0]:null;
  if(!G.C.gone){agDeed(G,i,AG_CO);return AG_CO}
  if(q==null){const k=Math.max(0,G.old.findIndex(f=>f.gone));Object.assign(G.old[k],{gone:0,yr:G.year+2});agDeed(G,i,-1);G.sq[i].f=k;return-1}const Q=G.P[q],x=Math.max(0,v-Q.cash);Q.cash+=x-v;Q.debt+=x;agDeed(G,i,q);return q}
const agSeedCost=(G,c,n)=>agR1(n*(AG_CROP[c].seed*G.R.seed/100+(c=='cattle'?agHerd(G):0)));
const agSeed=(G,c,q)=>{q=q.filter(i=>!(c=='cattle'&&G.sq[i].c=='cattle'));if(!q.length)return 0;const o=G.sq[q[0]].o;return agR1((c=='cattle'?q.length*agHerd(G):0)+agJob(G,AG_CROP[c].seed*G.R.seed/100,q,j=>{const x=G.sq[j];return x.o==o&&x.c==c&&(x.done||c=='cattle')}))};
const agTreatCost=(G,p,q,w)=>agJob(G,w?1.5:1.2,q,j=>G.sq[j].o==p&&!!G.sq[j][w?'wat':'fix']),agCoverCost=(G,p,q)=>agJob(G,1,q,j=>G.sq[j].o==p&&!!G.sq[j].cov);

/* ---- field work outside of spring ---- */
const agShopPay=(G,p)=>agR1((G.R.shop??1.5)*agKinds(G,p)),agMendCost=G=>agR1(AG_BLD.shop.cost*.5*(G.R.build??100)/100);
const agRipe=(G,p,i)=>{const s=G.sq[i];return s.o==p&&!s.got&&(G.q==2?s.c=='wheat':G.q==3&&(s.c=='corn'||s.c=='soy'))};
const agSick=s=>!!s.c&&!!s.tr&&!s.fix&&!s.got,agThirsty=s=>!!s.c&&s.c!='wheat'&&!s.wat; // wheat is ripe before the drought really bites
const agEmpty=s=>s.c!='cattle'&&(!s.c||s.got);
const agWheatOK=(G,p,i)=>{const s=G.sq[i];return s.o==p&&G.q==3&&agEmpty(s)&&!s.nx&&!s.cov},agCoverOK=(G,p,i)=>{const s=G.sq[i];return s.o==p&&G.q==3&&agEmpty(s)&&!s.nx&&!s.cov};
const agWheatCost=(G,p,q)=>agJob(G,AG_CROP.wheat.seed*G.R.seed/100,q,j=>G.sq[j].o==p&&!!G.sq[j].nx);
const agHayOK=(G,p,i)=>{const s=G.sq[i];return s.o==p&&!s.wild&&G.q==2&&!s.hay&&(s.c=='cattle'||!s.c)},agHayYield=(G,i)=>(G.R.hay??4)*(G.wx=='dry'?.6:G.wx=='good'?1.2:1)*(G.sq[i].t=='bottom'?1.15:1);
const agScoutable=s=>(s.c=='corn'||s.c=='soy')&&!s.sc;
function agReap(G,p,i,on){ // bring in one square. Late, it's lost some
  const s=G.sq[i],P=G.P[p],y=agYield(G,i,s.c)*(on?1:1-(G.R.stand??25)/100);s.got=1;if(P.con&&s.c=='corn'){P.cash+=y*P.con.price;P.con.got=(P.con.got||0)+y}else P.grain[s.c]+=y}
function agMarket(G,cs){ // the price is set by how much of it there is
  const R=G.R,co=agCount(G,AG_CO),sq=agSqueezed(G)?1-R.squeeze/100:1;G.supply=G.supply||{};
  for(const c of cs){let t=0;G.sq.forEach((s,i)=>{if(s.c==c)t+=agYield(G,i,c)});const norm=AG_CROP[c].norm*G.sq.filter(s=>!s.wild).length/36*R[AG_CROP[c].dial]/AG_DEF[AG_CROP[c].dial],k=c=='cattle'?.5:1,p=Math.pow(norm/Math.max(norm*.2,t),R.glut/100*k)*(1+(agRnd(G)-.5)*2*R.noise/100*1.5)*sq;G.supply[c]=t/norm;G.price[c]=Math.round(Math.max(.5,Math.min(1.8,p))*100)/100}
  const e=agElev(G);if(e>=0&&e<4&&G.P[e].alive){const v=cs.filter(c=>c!='cattle').reduce((n,c)=>n+G.sq.reduce((m,s,i)=>m+(s.c==c?agYield(G,i,c):0),0)*G.price[c],0)*(R.fee??2)/100;G.P[e].cash+=v;if(!e&&v>.3)agNews(G,'fee',`Your grain elevator took in ${agM(v)} in fees.`,{p:0})}}

/* ---- a season begins ---- */
function agBegin(G){
  const R=G.R,rnd=()=>agRnd(G),pick=a=>a[Math.floor(rnd()*a.length)],co=agCount(G,AG_CO);G.needs=[];G.inbox=[];
  G.P.forEach((P,p)=>{P.opened=0;if(!G.q&&P.alive&&!P.ruin&&agHasB(P,'shop')){const idle=G.year-1-(P.shop??G.year);if(idle>=2){P.ruin=1;if(!p)agNews(G,'shop','Your farm stand has been shut for two years. The roof leaks and something lives in the cash box. It needs fixing before it can open again.',{p:0,big:1})}else if(idle==1&&!p)agNews(G,'shop','The farm stand didn’t open last year. One more like that and it’ll need repairs.',{p:0})}P.extra=0;if(P.alive)for(let q=1;q<4;q++)if(q!=p&&G.P[q].alive&&agRel(G,p,q)>25&&rnd()<agRel(G,p,q)/100*.24*AG_WHO[q].w.help){P.extra=2;agBond(G,p,q,-4);if(!p)agNews(G,'friend',`${agWhoN(q)} came over to lend a hand. You have two extra orders this season.`,{p:q});break}P.left=agOrders(G,p)});G.left=G.P[0].alive?agOrders(G,0):0;
  if(G.q==0){ // who's retiring
    G.lots=G.lots.filter(l=>l.keep&&G.sq[l.i].o==-1);G.lots.forEach(l=>{l.bids={};l.keep=0});
    G.old.forEach((f,k)=>{if(!f.gone&&f.yr<=G.year){f.gone=1;const l=G.sq.map((s,i)=>i).filter(i=>G.sq[i].o==-1&&G.sq[i].f==k);l.forEach(i=>G.lots.push({i,f:k,bids:{}}));if(l.length)agNews(G,'sale',`${f.n} is retiring and selling ${l.length==1?'the last square':'both squares'}.`,{i:l[0],big:1})}});
    // now and then a family that's stretched thin sells some land
    for(let q=0;q<4;q++){const Q=G.P[q];if(!Q.ai||!Q.alive||Q.cash-Q.debt>-agLandWorth(G,q)*.3||rnd()>.2||G.lots.length>1)continue;const m=agMine(G,q).filter(i=>!G.sq[i].home).sort((a,b)=>agValue(G,a)-agValue(G,b));if(m.length<3)continue;G.lots.push({i:m[0],p:q,bids:{}});agNews(G,'sale',`${agWhoN(q)} are short of money and auctioning a square. There’s no minimum, so it goes to whoever bids the most.`,{i:m[0],p:q,big:1})}
    const P=G.P[0];if(!P.ai&&P.alive&&co&&rnd()<.4){const m=agMine(G,0).filter(i=>!G.sq[i].home);if(m.length>1){const i=pick(m);G.inbox.push({k:'buyout',i,amt:Math.round(agValue(G,i)*(1.25+rnd()*.35))})}}
    if(!P.ai&&P.alive&&G.P[2].alive&&G.P[2].cash>70&&rnd()<.35){const m=agMine(G,0).filter(i=>!G.sq[i].home&&agNear(G,i).some(j=>G.sq[j].o==2));if(m.length)G.inbox.push({k:'jones',i:m[0],amt:Math.round(agValue(G,m[0])*(1.1+rnd()*.2))})}
  }
  G.sq.forEach(s=>{if(s.wild)s.done=1}); // nothing to plant there yet
  if(G.q==1)G.sq.forEach(s=>{if(s.c=='wheat')s.done=1}); // it's been in the ground since fall
  if(G.q==1){ // the almanac, and the company's contracts
    const r=rnd()*100;G.wx='';G.next=r<R.dry?'dry':r<R.dry+R.wet?'wet':r<R.dry+R.wet+(100-R.dry-R.wet)*.4?'good':'fair';
    const hint=rnd()<.65?G.next:pick(['dry','wet','good','fair']);G.hint=hint;agNews(G,'almanac',{dry:'The almanac says to expect a dry summer. It’s right more often than not.',wet:'The almanac says it’ll be a wet one. It’s right more often than not.',good:'The almanac promises a fine growing year. It’s right more often than not.',fair:'The almanac has nothing much to say about this summer.'}[hint]);
    if(!G.P[0].ai&&G.P[0].alive&&co&&rnd()<.45)G.inbox.push({k:'contract',price:Math.round((1.08+rnd()*.17)*100)/100});
  }
  if(G.q==2){
    G.wx=G.next;G.price.hay={dry:2.2,wet:1.2,good:.8,fair:1}[G.wx];agNews(G,'wx',{dry:'No rain since May. Corn is curling in the fields. Watering a block saves more than half of what it would lose.',wet:'It won’t stop raining. The bottomland is under water.',good:'Rain every week and sun between. You can hear the corn growing.',fair:'An ordinary summer, with no complaints yet.'}[G.wx],{big:G.wx=='dry'||G.wx=='wet'});
    // pests run through whatever touches, no matter whose it is
    const seen=new Set();G.sq.forEach((s,i)=>{if(!s.c||seen.has(i))return;const g=agTouch(G,i,j=>G.sq[j].c==s.c,99);g.forEach(j=>seen.add(j));if(rnd()*100<Math.min(65,g.length*R.pest*(s.c=='cattle'?.6:1))){const hit=agTouch(G,pick(g),j=>G.sq[j].c==s.c,Math.min(g.length,2+Math.floor(rnd()*7)));hit.forEach(j=>G.sq[j].tr=1);const m=hit.filter(j=>G.sq[j].o==0);if(m.length)agNews(G,'pest',`${{corn:'Rootworm is in your corn',soy:'Beetles are in your soybeans',wheat:'Rust is on your wheat',cattle:'Your cattle are coughing'}[s.c]}: ${m.length} square${m.length==1?'':'s'}. Leave it and you’ll lose about ${R.bite}%.`,{i:m[0],p:0,big:1})}});
    agMarket(G,['wheat']);
    if(rnd()<.3){const i=Math.floor(rnd()*G.sq.length);G.sq[i].hail=1;if(G.sq[i].o==0&&G.sq[i].c)agNews(G,'hail','Hail took half of one square in ten minutes. There was nothing to be done.',{i,p:0})}
  }
  if(G.q==3)agFall(G);
  // somebody always needs a hand
  const who=[];G.old.forEach((f,k)=>{if(!f.gone)who.push({f:k})});for(let q=0;q<4;q++)if(G.P[q].alive&&!(q==0&&!G.P[0].ai))who.push({p:q});
  for(let k=rnd()<.5?1:2;k--&&who.length;){const w=who.splice(Math.floor(rnd()*who.length),1)[0];G.needs.push(Object.assign({t:pick(AG_NEED[G.q]),done:null},w))}
  // a family that couldn't pay last season
  G.P.forEach((P,p)=>{if(!P.alive||P.short<=0)return;
    if(P.ai){for(let q=1;q<4&&P.short>0;q++)if(q!=p&&G.P[q].ai&&G.P[q].alive&&G.P[q].cash>P.short+25&&rnd()<.35*AG_WHO[q].w.help+agRel(G,p,q)/200)agLend(G,q,p,Math.ceil(P.short));
      if(P.short>0&&!G.P[0].ai&&G.P[0].alive)G.inbox.push({k:'lend',p,amt:Math.ceil(P.short)+3})}
    else{for(let q=1;q<4;q++)if(G.P[q].alive&&agRel(G,0,q)>=20&&G.P[q].cash>P.short+20){agLend(G,q,0,Math.ceil(P.short));agNews(G,'friend',`${agWhoN(q)} heard you were short and lent you ${agM(Math.ceil(P.short+0))} to get by.`,{p:q,big:1});break}
      if(P.short>0){agNews(G,'short',`You’re ${agM(P.short)} behind on your bills. Find the money this season or ${G.C.gone?'you’ll have to sell a square cheaply':'the company will take a square and pay them for you'}.`,{big:1});if(!P.cdebt&&!G.C.gone)G.inbox.push({k:'cloan',amt:Math.ceil(P.short+25)})}}});
  if(!G.P[0].ai&&G.P[0].alive&&rnd()*100<R.events){const ks=Object.keys(AG_EV).filter(k=>k!=G.lastEv&&!(AG_EV[k].co&&G.C.gone)&&(AG_EV[k].q==null||AG_EV[k].q.includes(G.q)));G.lastEv=pick(ks);G.inbox.push({k:'ev',ev:G.lastEv})}
}
/* a second wave of pests at the end of summer. Scouted fields are caught in time */
function agLate(G){const seen=new Set();G.sq.forEach((s,i)=>{if(seen.has(i)||s.c!='corn'&&s.c!='soy')return;const g=agTouch(G,i,j=>G.sq[j].c==s.c,99);g.forEach(j=>seen.add(j));if(agRnd(G)*100<Math.min(60,g.length*(G.R.late??3)))g.forEach(j=>{const x=G.sq[j];if(!x.sc&&agRnd(G)<.75)x.late=1})})}
/* games saved before there was work for every season */
function agUpgrade(G){if(G.v==4)return G;G.R=Object.assign({},AG_DEF,G.R);if(G.v>1){if(G.v==2)agUpgrade3(G);G.v=4;return G}G.v=2;G.R=Object.assign({},AG_DEF,G.R);G.price.hay=G.price.hay||1;G.P.forEach(P=>{P.bld=P.bld||{};P.grain.hay=P.grain.hay||0});G.sq.forEach(s=>{if(G.q==3&&s.c!='cattle')s.got=s.c?1:0;if(G.q==2&&s.c=='wheat')s.done=1});agUpgrade3(G);G.v=4;return G}
function agUpgrade3(G){const i=G.sq.findIndex(s=>s.hq);if(i<0)return;const s=G.sq[i];s.el=1;if(s.o==AG_CO)return;
  // it used to be possible to buy the headquarters by itself. Whoever did keeps the elevator, and the office is somewhere else now
  s.hq=0;const l=agMine(G,AG_CO).sort((a,b)=>agValue(G,b)-agValue(G,a));if(l.length)G.sq[l[0]].hq=1;else G.C.gone=1;if(s.o==0)agNews(G,'fee',`The grain elevator came with the headquarters you bought. The company can’t push prices down any more, and every harvest you’ll earn ${G.R.fee??2}% of all the grain grown in the county.${l.length?' Its office moved to another square. Buy that, and you buy the whole company.':''}`,{i,p:0,big:1})}
function agLend(G,a,b,amt){const A=G.P[a],B=G.P[b];A.cash-=amt;B.cash+=amt;const l=G.loans.find(x=>x.a==a&&x.b==b);if(l)l.amt+=amt;else G.loans.push({a,b,amt});const pay=Math.min(B.short,B.cash);B.short-=pay;B.cash-=pay;agBond(G,a,b,25)}
/* fall: corn and beans are ready, prices are set, and the cattle go to the sale barn */
function agFall(G){
  if(G.wx=='dry')G.P.forEach((P,p)=>agMine(G,p).forEach(i=>{const s=G.sq[i];if(s.c=='cattle'&&P.grain.hay>=2){P.grain.hay-=2;s.fed=1}}));
  agMarket(G,['corn','soy','cattle']);
  G.P.forEach((P,p)=>{if(!P.alive)return;const beef=agMine(G,p).reduce((n,i)=>n+(G.sq[i].c=='cattle'?agYield(G,i,'cattle'):0),0)*G.price.cattle*(agHasB(P,'barn')?1.4:1);P.cash+=beef;if(!p&&beef>.5)agNews(G,'beef',`Your cattle brought ${agM(beef)} at the sale barn.${agMine(G,p).some(i=>G.sq[i].fed)?' Your hay carried them through the drought.':''}`,{p:0});
    const l=agMine(G,p).filter(i=>G.sq[i].late);if(!p&&l.length)agNews(G,'pest',`Late pests got into ${l.length} square${l.length==1?'':'s'} nobody had scouted. That cost a quarter of the crop there.`,{i:l[0],p:0})});
  const nm={corn:'corn',soy:'soybeans',wheat:'wheat'},hi=['corn','soy'].sort((a,b)=>G.price[b]-G.price[a]);
  if(G.price[hi[0]]>1.15)agNews(G,'price',`Hardly anyone planted ${nm[hi[0]]} this year. It’s bringing ${Math.round(G.price[hi[0]]*100)}% of the normal price.`);if(G.price[hi[1]]<.85)agNews(G,'price',`The county is buried in ${nm[hi[1]]}. It’s only bringing ${Math.round(G.price[hi[1]]*100)}% of normal.`);
}

/* ---- a season ends ---- */
function agNext(G){
  const R=G.R,rnd=()=>agRnd(G);G.inbox.forEach((m,i)=>{if(!m.done)agAnswer(G,i,false)});
  G.news=[];for(let p=0;p<4;p++)if(G.P[p].ai&&G.P[p].alive)agThink(G,p);
  G.P.forEach((P,p)=>{if(P.alive)P.cash+=(p==0&&!P.ai?G.left:P.left)*(G.q?.3:G.R.town??2);
    if(!P.alive)return;if(agHasB(P,'glass')&&G.q<2)P.cash+=2}); // odd jobs, or work in town over the winter
  if(!G.P[0].ai&&G.P[0].alive&&!G.q&&G.left)agNews(G,'town',`You spent the slow days working in town and brought home ${agM(G.left*(G.R.town??2))}.`,{p:0});
  if(G.q==0)agAuction(G);agOffers(G);
  // the co-op
  if(!G.built&&G.coop>=R.coop-.01){G.built=true;agNews(G,'coop','The co-op elevator is open! The company can’t set the price of grain here any more, and everyone who paid for it earns a share every season.',{big:1})}
  if(G.built)G.P.forEach(P=>P.cash+=P.coop*.02);
  // whatever is still standing comes in late
  if(G.q>1)G.P.forEach((P,p)=>{if(!P.alive)return;const l=agMine(G,p).filter(i=>agRipe(G,p,i));l.forEach(i=>agReap(G,p,i,0));if(l.length&&!p&&!P.ai)agNews(G,'lateh',`There weren’t enough hands to bring everything in. ${l.length} square${l.length==1?'':'s'} came in late and lost ${G.R.stand??25}%.`,{p:0,big:1});
    if(G.q==3&&P.con){const ok=(P.con.got||0)>=30;if(!ok)P.cash-=10;if(!p)agNews(G,'con',ok?`The company took all your corn at ${agPct(P.con.price)} of normal, as agreed. The market was paying ${agPct(G.price.corn)}.`:'You didn’t grow enough corn for the company’s contract. That cost you $10k.',{big:1});P.con=null}});
  if(G.q==2)agLate(G);
  if(G.q==2)G.sq.forEach(s=>{if(s.o==AG_CO&&s.tr)s.fix=1;if(s.o==-1&&s.tr&&rnd()<.6)s.fix=1});
  if(G.q==3)G.sq.forEach(s=>{if(s.wild)return;const C=AG_CROP[s.c];s.h=Math.max(12,Math.min(100,s.h+(C?C.soil*(C.soil<0?R.wear/100:1)*(s.o==AG_CO?1.3:1):5)+(s.cov?8:0)+1));s.pc=s.c||'';if(s.c!='cattle')s.c=s.nx?'wheat':'';s.done=s.tr=s.fix=s.wat=s.hail=s.cov=s.got=s.nx=s.hay=s.sc=s.late=s.fed=0;
    if(s.o==-1&&s.t!='hill')s.c=s.pc=='wheat'?'':rnd()<.24?'wheat':''});
  if(G.q==1)G.sq.forEach((s,i)=>{if(s.c=='wheat'||s.wild)return;if(s.o==-1)s.c=s.t=='hill'?'cattle':['corn','soy'][(s.look+G.year)%2];else if(s.o==AG_CO)s.c=s.pc=='corn'&&rnd()<.35?'soy':'corn'});
  // bills
  G.P.forEach((P,p)=>{if(!P.alive)return;const b=agBills(G,p);P.bill=b;P.cash-=b;G.loans.forEach(l=>{if(l.b==p){const x=l.amt*.02;P.cash-=x;G.P[l.a].cash+=x}});if(P.short>0){P.cash-=P.short;P.late=1;P.short=0}else P.late=0});
  const co0=agCount(G,AG_CO);if(!G.C.gone)G.C.cash+=R.cgrow+co0*R.cper;
  G.P.forEach((P,p)=>{if(!P.alive)return;
    if(P.cdebt&&G.q==0&&G.year>=P.due){P.cash-=P.cdebt;P.cdebt=0;P.late=1;if(!p)agNews(G,'due','The company’s loan came due today.',{big:1})}
    if(P.cash<0){const g=['corn','soy','wheat'].sort((a,c)=>G.price[c]-G.price[a]);for(const c of g)if(P.cash<0&&P.grain[c]>0){const a=Math.min(P.grain[c],-P.cash/G.price[c]);P.grain[c]-=a;P.cash+=a*G.price[c]}}
    if(P.cash<0){const a=Math.min(-P.cash,agCredit(G,p));if(a>0){P.debt+=a;P.cash+=a;if(!p&&a>.5)agNews(G,'bank',`You were short, so the bank covered ${agM(a)} of your bills.`,{big:1})}}
    while(P.cash<-.01){const i=agMine(G,p).find(i=>G.sq[i].c=='cattle');if(i==null)break;P.cash+=agHerdSale(G,1);Object.assign(G.sq[i],{c:'',pc:'cattle',tr:0,fix:0});if(!p)agNews(G,'bank','You had to sell a field of cattle to pay the bills.',{i,big:1})}
    while(P.cash<-.01&&P.mach){P.cash+=agMachCost(G,P.mach)*.6;P.mach--;if(!p)agNews(G,'bank','You had to sell machinery to pay the bills.',{big:1})}
    if(P.cash<-.01){if(!P.late){P.short=-P.cash;P.cash=0;if(p)agNews(G,'short',`${agWhoN(p)} can’t pay their bills. If nobody helps, ${G.C.gone?'they’ll have to sell':'the company will take'} a square.`,{p,big:1})}
      else while(P.cash<-.01){const m=agMine(G,p);if(!m.length)break;const i=m.sort((a,b)=>(G.sq[a].home||0)-(G.sq[b].home||0)||agValue(G,b)-agValue(G,a))[0],v=agValue(G,i)*.75,to=agForced(G,i,p,v);P.cash+=v;const d=Math.min(P.debt,Math.max(0,P.debt+P.cdebt-agLandWorth(G,p)*.5));P.debt-=d;P.cash-=d;agNews(G,'taken',to!=AG_CO?`${p?agWhoN(p):'You'} had to sell a square to ${to<0?G.old[G.sq[i].f].n:agThe(to)} to pay the bills.`:p?`The company paid off ${agThe(p)}’ bills and took a square for it.`:'The company paid your bills and took a square for it.',{i,p,big:1})}}
    P.cash=Math.max(0,P.cash);
    if(!agCount(G,p)){P.alive=false;P.cash=0;P.hands=0;P.short=0;G.loans=G.loans.filter(l=>l.a!=p&&l.b!=p);agNews(G,'gone',p?`${agWhoN(p)} have sold up and moved to town.`:'Your last square is gone.',{p,big:1})}
    // stored grain
    const tot=agGrain(G,p),cap=G.q>1?agBins(G,p):1e9;['corn','soy','wheat'].forEach(c=>{if(tot>cap){const x=P.grain[c]*(1-cap/tot);P.grain[c]-=x;P.cash+=x*G.price[c]*.95}P.grain[c]*=1-R.rot/100*(agHasB(P,'bins')?.5:1);if(P.grain[c]<.05)P.grain[c]=0});P.grain.hay=(P.grain.hay||0)*(agHasB(P,'barn')?.98:.75);if(P.grain.hay<.05)P.grain.hay=0;if(tot>cap&&!p&&!P.ai)agNews(G,'bins','Your bins were full, so the rest of the grain was sold.',{p:0});
    if(P.ai&&P.cash>45)G.loans.filter(l=>l.b==p).forEach(l=>{const x=Math.min(l.amt,P.cash-35);l.amt-=x;P.cash-=x;G.P[l.a].cash+=x;if(l.amt<.1){l.amt=0;if(!l.a)agNews(G,'friend',`${agWhoN(p)} paid back everything they owed you.`,{p})}});});
  G.loans=G.loans.filter(l=>l.amt>.05);{const l=G.loans.find(x=>x.b==0);if(l&&!G.P[0].ai&&G.P[0].cash>40){const x=Math.min(l.amt,G.P[0].cash-35);l.amt-=x;G.P[0].cash-=x;G.P[l.a].cash+=x}}
  // prices drift back toward normal until the next harvest
  G.price.hay=Math.round((G.price.hay+(1-G.price.hay)*.3)*100)/100;
  if(G.q!=3)for(const c of ['corn','soy','wheat'])G.price[c]=Math.round(Math.max(.5,Math.min(1.8,G.price[c]+(1-G.price[c])*.3+(rnd()-.5)*2*R.noise/100))*100)/100;
  for(const k in G.rel)G.rel[k]*=.985;
  const co=agCount(G,AG_CO);
  if(co0<agElevAt(G)&&co>=agElevAt(G)&&agSqueezed(G))agNews(G,'elev',`The company handles most of the county’s grain now, and its elevator pays what it likes. Every price in the county just dropped ${R.squeeze}%. A farmers’ co-op would put a stop to it. So would buying the company out.`,{big:1});
  if(co0<agHandsAt(G)&&co>=agHandsAt(G))agNews(G,'elev','The company is hiring every hand it can find. Wages are going up.',{big:1});
  if(co>=R.goal&&G.q!=3)agNews(G,'elev',`The company holds ${co} squares. If it still has ${R.goal} after the harvest, it’s over for everyone. Somebody has to buy land back.`,{big:1});
  if(G.q==3){agTally(G);agWin(G)}
  if(!G.P[0].ai&&!G.P[0].alive&&!G.over){G.over=1;G.how='gone';G.win=[1,2,3].filter(p=>G.P[p].alive).sort((a,b)=>agWorth(G,b)-agWorth(G,a))[0]??AG_CO}
  if(G.over){G.inbox=[];return G}
  G.q=(G.q+1)%4;if(!G.q)G.year++;agBegin(G);return G;
}
/* after the last year, for anyone who isn't ready to stop. Only the company taking the county, or losing the farm, ends it now */
const agCanGoOn=G=>!!G.over&&G.how=='best'&&G.P[0].alive;
function agGoOn(G){if(!agCanGoOn(G))return false;G.over=0;G.more=1;G.first=G.win;G.how='';G.q=0;G.year++;agBegin(G);return true}
const agYearsLeft=G=>G.more?8:G.R.years-G.year;
function agWin(G){
  const al=[0,1,2,3].filter(p=>G.P[p].alive);
  if(agCount(G,AG_CO)>=G.R.goal||!al.length){G.over=1;G.win=AG_CO;G.how='company'}
  else if(G.year>=G.R.years&&!G.more){G.over=1;G.win=al.sort((a,b)=>agWorth(G,b)-agWorth(G,a))[0];G.how='best'}
}
/* sealed bids. A seller who likes you will take less from you */
const agPull=(G,l,p)=>l.p===0?1:p==AG_CO?.9:l.f!=null?1+G.old[l.f].like[p]/100*G.R.kin/100:1+agRel(G,p,l.p)/100*G.R.kin/100;
function agAuction(G){
  const R=G.R;G.lots.forEach(l=>{const v=agValue(G,l.i),c=Math.min(G.C.cash,Math.round(v*(R.greed/100)*(.72+agRnd(G)*.5)*(1+G.year*.012)));if(c>=(l.p!=null?1:v*.6)&&!G.C.gone&&!l.nb)l.bids[AG_CO]=c;
    // an auction has no minimum, so everybody with a little money tries for a bargain
    if(l.p!=null)for(let p=0;p<4;p++){const P=G.P[p];if(!P.ai||!P.alive||p==l.p||l.bids[p])continue;const a=Math.floor(Math.min(P.cash-agBills(G,p)*1.5,v*(.25+agRnd(G)*.35)));if(a>=1){P.cash-=a;l.bids[p]=a}}
    const b=Object.entries(l.bids).map(([p,a])=>({p:+p,a})).filter(x=>x.a>=(l.p!=null?1:v*.55)).sort((x,y)=>y.a*agPull(G,l,y.p)-x.a*agPull(G,l,x.p));
    const w=b[0];for(const p in l.bids)if(+p!=AG_CO&&(!w||+p!=w.p))G.P[p].cash+=l.bids[p];
    if(!w){if(l.p!=null){if(!l.p)agNews(G,'sale','Nobody had any money to bid with, so your square is still yours.',{i:l.i,big:1});return}l.keep=1;return agNews(G,'sale',`Nobody offered enough for ${l.f!=null?G.old[l.f].n+'’s':'the'} square. It will be back next winter.`,{i:l.i})}
    if(w.p==AG_CO)G.C.cash-=w.a;if(l.p!=null)G.P[l.p].cash+=w.a;agDeed(G,l.i,w.p);G.sq[l.i].f=-1;if(l.nb)G.sq[l.i].nb=G.year;const mine=l.bids[0],top=b[1];if(l.p===0){if(w.p==AG_CO){G.old.forEach(f=>f.like[0]-=5);for(let q=1;q<4;q++)agBond(G,0,q,-4)}else agBond(G,0,w.p,6);return agNews(G,w.p==AG_CO?'colost':'sold',`Your square sold for ${agM(w.a)} to ${agThe(w.p)}.${top?` The next best bid was ${agM(top.a)}.`:' It was the only bid.'}${w.p==AG_CO?' The neighbors aren’t happy about who got it.':''}`,{i:l.i,p:w.p,big:1})}const from=l.p!=null?agWho1(l.p):l.f!=null?G.old[l.f].n+'’s':'a';
    agNews(G,w.p==0?'won':w.p==AG_CO?'colost':'sold',w.p==0?`Sold! The square is yours for ${agM(w.a)}.${top?` The next best offer was ${agM(top.a)}.`:''}`:`${agWhoN(w.p)} bought ${from} square for ${agM(w.a)}.${mine?w.a<mine?' You bid more, but the seller liked them better.':` You bid ${agM(mine)}.`:''}`,{i:l.i,p:w.p,big:!w.p||!!mine});});
  G.lots=G.lots.filter(l=>l.keep);
}
function agAsk(G,i,p){ // the least the owner would take from p for a square
  const s=G.sq[i],v=agValue(G,i);if(s.o==AG_CO)return v*(2.1+Math.max(0,agCount(G,AG_CO)-G.R.goal+3)*.06);
  if(s.o==AG_CTY)return Math.ceil(agFull(G,i)*(G.R.claim??60)/100);if(s.o==-1)return p==AG_CO?v*2:v*(1.75-G.old[s.f].like[p]*.006);const P=G.P[s.o];return v*(AG_WHO[s.o].w.sell-(P.cash<12?.25:0)-(P.debt>agLandWorth(G,s.o)*.35?.15:0)-(p<4?agRel(G,p,s.o)*.002:0)+(agCount(G,s.o)<4?.25:0))}
function agOffers(G){
  G.offers.forEach(o=>{const s=G.sq[o.i],own=s.o,P=G.P[o.p],ok=own!=o.p&&!(s.hq&&own==AG_CO)&&!(own==0&&!G.P[0].ai)&&o.amt>=agAsk(G,o.i,o.p);
    if(!ok){P.cash+=o.amt;if(!o.p)agNews(G,'no',`${own==-1?G.old[s.f].n:agWhoN(own)} turned down your ${agM(o.amt)}.${own==AG_CO?' A lawyer sent the letter.':''}`,{i:o.i,p:own,big:1});return}
    agDeed(G,o.i,o.p);s.f=-1;if(own==AG_CO)G.C.cash+=o.amt*.5;else if(own>=0)G.P[own].cash+=o.amt;agNews(G,o.p?'sold':'won',o.p?`${agWhoN(o.p)} bought a square from ${own==-1?'one of the old farmers':agThe(own)}.`:`${own==-1?G.old[s.f>=0?s.f:0].n&&'They':agWhoN(own)} took your ${agM(o.amt)}. The square is yours.`,{i:o.i,p:o.p,big:!o.p||own==AG_CO})});G.offers=[];
  // the company clears whatever wild land it has over a winter, and sometimes buys more from the county
  if(G.q==0&&!G.C.gone){agMine(G,AG_CO).forEach(i=>{if(G.sq[i].wild)agCleared(G,i,AG_CO)});const w=agMine(G,AG_CTY).sort((a,b)=>agNear(G,b).filter(j=>G.sq[j].o==AG_CO).length-agNear(G,a).filter(j=>G.sq[j].o==AG_CO).length)[0];
    if(w!=null&&G.C.cash>agAsk(G,w,AG_CO)*1.4&&agRnd(G)<.35){G.C.cash-=agAsk(G,w,AG_CO)*1.2;agDeed(G,w,AG_CO);agNews(G,'colost','The company bought some undeveloped land from the county.',{i:w,p:AG_CO})}}
  // the company goes door to door too
  if(G.q==0&&G.C.cash>30&&!G.C.gone)for(let p=1;p<4;p++){const P=G.P[p];if(!P.alive)continue;const m=agMine(G,p).filter(i=>!G.sq[i].home&&G.sq[i].nb!=G.year).sort((a,b)=>agValue(G,a)-agValue(G,b));if(m.length<2)continue;const i=m[0],amt=agValue(G,i)*(1+agRnd(G)*.5)*G.R.greed/118;if(amt<=G.C.cash&&amt>=agAsk(G,i,AG_CO)&&agRnd(G)<.5){G.C.cash-=amt;P.cash+=amt;agDeed(G,i,AG_CO);agNews(G,'colost',`${agWhoN(p)} sold a square to the company for ${agM(amt)}.`,{i,p,big:1})}}
}
/* ---- a hand for a neighbor ---- */
const AG_NEED=[['The barn roof came down in the snow.','The water pump froze solid.','The firewood is gone and it’s only January.','There’s a calf coming the hard way.'],['The tractor won’t start and there’s seed in the shed.','A quarter mile of fence washed out.','There’s a stump in the new field the size of a car.','The planter broke on the first row.'],['The hay is down and rain is coming.','The cows are out on the road.','The well has gone dry.','There are weeds as high as the porch.'],['The combine is on fire. Again.','There’s frost tonight and beans still in the field.','The grain truck is in the ditch.','Apples are rotting on the ground faster than anyone can pick.']];
/* ---- mail, offers and things that happen. What's ignored gets the second answer ---- */
const AG_EV={
  college:{t:'Your oldest got into the state university. They could also stay and work the farm.',a:['Pay for college ($12k)',(G,P)=>{if(P.cash<12)return'There wasn’t enough in the bank this time. They said they understood.';P.cash-=12;P.kid=G.year+3;return'You drove them up in the pickup. They’ll be home in three years, full of ideas.'}],b:['Keep them home',(G,P)=>{G.left+=2;return'They were up before you this morning. Two extra orders this season.'}]},
  fair:{q:[2,3],t:'The county fair needs a sponsor. It’s $6k, and your name would be on the tent.',a:['Sponsor it ($6k)',(G,P)=>{if(P.cash<6)return'You couldn’t spare it. They used a bedsheet for the sign.';P.cash-=6;G.old.forEach(f=>f.like[0]=Math.min(100,f.like[0]+14));for(let q=1;q<4;q++)agBond(G,0,q,8);return'Your pie took second. Everybody in the county shook your hand.'}],b:['Not this year',G=>G.C.gone?'The feed store sponsored it instead.':'The company sponsored it instead. The balloons had a logo on them.']},
  drifter:{t:'A man with a toolbox says he can make your tractor run like new for $5k. He won’t say where he learned.',a:['Let him try ($5k)',(G,P)=>{if(P.cash<5)return'You had to say no. He tipped his hat.';P.cash-=5;if(agRnd(G)<.6){G.left+=3;return'It purrs. Three extra orders this season.'}return'It ran like new for an hour. He was gone by then.'}],b:['Send him on',()=>'He walked off toward the Smiths’ place.']},
  manure:{q:[0,3],t:'The stockyard in town has a mountain of manure and will truck it out for $4k.',a:['Spread it on your fields ($4k)',(G,P)=>{if(P.cash<4)return'You couldn’t cover the trucking.';P.cash-=4;agMine(G,0).forEach(i=>G.sq[i].h=Math.min(100,G.sq[i].h+6));return'The smell will pass by April. The soil is better on every square.'}],b:['No, thank you',()=>'The wind shifted. You think you made the right call.']},
  reporter:{co:1,t:'A reporter from the city is writing about the company and wants you on the record.',a:['Tell her everything',(G)=>{G.C.cash*=.6;return'It ran on the front page. The company spent the season talking to lawyers instead of buying land.'}],b:['Say nothing',(G)=>{const P=G.P[0];P.cash+=6;return'An envelope with $6k came in the mail. No return address.'}]},
  storm:{q:[1,2],t:'The sky has gone green. You can move the cattle and equipment under cover, but it’ll take the whole day.',a:['Get everything inside (2 orders)',(G)=>{G.left=Math.max(0,G.left-2);return'The barn held. Everything in it is fine.'}],b:['It’ll blow over',(G,P)=>{if(agRnd(G)<.5){P.cash=Math.max(0,P.cash-11);return'It did not blow over. Repairs cost $11k.'}return'It blew over.'}]},
  heir:{q:[0,3],t:'You find your grandfather’s coin collection behind the furnace. A dealer offers $9k.',a:['Sell it ($9k)',(G,P)=>{P.cash+=9;return'It paid for the seed. You kept one silver dollar.'}],b:['Keep it',(G)=>{agMine(G,0).forEach(i=>G.sq[i].h=Math.min(100,G.sq[i].h+2));return'His old notebook was underneath, with thirty years of notes on every field. You learned something.'}]}
};
function agMail(G,m){const v=m.i!=null?agValue(G,m.i):0;return m.k=='ev'?{t:AG_EV[m.ev].t,a:AG_EV[m.ev].a[0],b:AG_EV[m.ev].b[0]}:
  m.k=='buyout'?{p:AG_CO,t:`A man in a very clean truck offers ${agM(m.amt)} for one of your squares. It’s worth about ${agM(v)}.`,a:`Sell it for ${agM(m.amt)}`,b:'Show him the road'}:
  m.k=='jones'?{p:2,t:`The Joneses want one of the squares next to theirs. They’ll pay ${agM(m.amt)}, and it’s worth about ${agM(v)}.`,a:`Sell it for ${agM(m.amt)}`,b:'Not for sale'}:
  m.k=='contract'?{p:AG_CO,t:`The company will take all your corn this fall at ${Math.round(m.price*100)}% of the normal price, whatever the market does. It wants at least $30k worth. The deal makes the company richer, and the neighbors won’t like it.`,a:'Sign the contract',b:'Take your chances'}:
  m.k=='lend'?{p:m.p,t:`${agWhoN(m.p)} can’t pay their bills. Lend them ${agM(m.amt)} at 2% a season, or the company takes one of their squares.`,a:`Lend them ${agM(m.amt)}`,b:'You can’t help everyone'}:
  {p:AG_CO,t:`The company has heard about your trouble. It will lend you ${agM(m.amt)} today, at 4% a season. All of it is due in two years, or it takes land.`,a:`Take the ${agM(m.amt)}`,b:'Never'}}
function agAnswer(G,i,yes){
  const m=G.inbox[i],P=G.P[0];if(!m||m.done)return;m.done=1;m.yes=yes;
  if(m.k=='ev')m.res=AG_EV[m.ev][yes?'a':'b'][1](G,P);
  else if(m.k=='buyout'||m.k=='jones'){if(!yes){m.res=m.k=='jones'?'They took it well enough.':'He left a card on the porch rail anyway.';return}const co=m.k=='buyout',b=co?AG_CO:2;if(G.sq[m.i].o!=0)return m.res='It isn’t yours any more.';agDeed(G,m.i,b);P.cash+=m.amt;if(co){G.C.cash=Math.max(0,G.C.cash-m.amt);G.old.forEach(f=>f.like[0]-=10);for(let q=1;q<4;q++)agBond(G,0,q,-8)}else{G.P[2].cash=Math.max(0,G.P[2].cash-m.amt);agBond(G,0,2,10)}m.res=co?'The sign was up by morning. The neighbors have noticed.':'You shook on it at the fence line.'}
  else if(m.k=='contract'){if(!yes)return m.res='The pen went back in his pocket.';P.con={price:m.price};G.C.cash+=14;G.old.forEach(f=>f.like[0]-=6);for(let q=1;q<4;q++)agBond(G,0,q,-5);m.res='Signed, in three places. Now you have to grow it.'}
  else if(m.k=='lend'){if(!yes)return m.res='You looked at your boots for a while.';if(P.cash<m.amt){m.done=0;return m.res='You don’t have that much.'}agLend(G,0,m.p,m.amt);m.res=`${agWhoN(m.p)} won’t forget this.`}
  else{if(!yes)return m.res='You closed the door.';agDo(G,0,{k:'cloan',amt:m.amt});m.res='The money was in your account before he reached the road.'}
}
