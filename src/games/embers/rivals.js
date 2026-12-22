/* ---------- Embers: how the computer governors think ----------
   Every possible order gets a score, the best one is given, and the list is scored again, until the orders run out.
   The same scoring is the player's advisor (Hint). A governor only knows what emKnown says: what's in sight now, and the rest as it was last seen.
   Each governor's leanings are the war, trade and sci numbers in EM_WHO: 1 is ordinary. */
const EM_VAL={garden:1.15,ocean:1.15,desert:1,iron:1.1,lava:1.15,ice:1.05,city:1.35,throne:3};
/* what a unit of each thing is worth to p right now: plenty is cheap, a shortage is dear */
function emPrices(G,p,f){
  const P=G.P[p],W=EM_WHO[p].w,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),last=G.R.years-G.year,n=emMine(G,p).length;
  const mil=emStrength(G,p),best=Math.max(...[0,1,2,3].filter(q=>q!=p&&G.P[q].alive&&emRel(G,p,q).s!='peace').map(q=>emStrength(G,q)),0);
  const v={food:cl(1.1-(P.food+f.netFood*7)/(f.eat*2.2),.12,3.2),metal:cl(1.5-(P.metal+f.metal*3-f.metalUse*3)/90,.15,1.9),ember:P.ember+f.ember*3<18?5:cl(2.1-(P.ember+f.ember*5)/(50+n*8),.1,2.6),cred:.62*W.trade,sci:P.age<4&&last>5?1.25*W.sci:.08};
  if(f.netCred<4)v.cred+=1.2;if(P.cred<30)v.cred+=.35;if(P.cred>400&&P.cred<G.R.bank*.45)v.cred*=.65;if(P.cred>=G.R.bank*.45)v.cred*=1.6;
  v.hull=(P.metal>120?1.5:f.metalUse<f.metal+P.metal/6?.95:.25)*(W.war*.55+.45)*cl(1.35-(mil/Math.max(20,best)-1)*.5,.55,1.7);
  if(f.netCred<2)v.hull*=.35;
  // in the last age, save up for the Beacon
  if(P.age>3&&last>G.R.beacon&&G.wonders.beacon==null){v.hull*=.4;v.cred+=.4;v.metal=P.metal<emWonCost(G,'beacon').metal?1.6:.3}
  return v;
}
function emCands(real,p,lim){
  const G=emKnown(real,p);
  const P=G.P[p],W=EM_WHO[p].w,R=G.R,out=[],sup=emSupply(G,p),f=emFlow(G,p,sup,true),v=emPrices(G,p,f),mine=emMine(G,p),last=R.years-G.year,tp=mine.reduce((n,i)=>n+G.W[i].pop,0),lean={lab:W.sci*1.15,yard:W.war,trade:W.trade,mine:1,ember:1,farm:1},share=(j,x)=>mine.reduce((n,i)=>n+(i!=x&&G.W[i].job==j?G.W[i].pop:0),0)/tp;
  const put=(sc,o,why)=>{if(sc>0)out.push({sc,o,why})};
  // 1. a better job for a world
  if(last>2)for(const i of mine){const w=G.W[i];if(w.sh||w.proj||(w.chg>G.year-6&&!(w.job=='ember'&&w.em<5)&&f.netFood>=0&&!(P.ember+f.ember*3<18)&&!(w.job=='mine'&&P.metal>150)))continue;const h=sup.hop[i],fd=emOut(G,w,h,w.job,true).food,hungry=f.netFood<0||P.food<f.eat*.5&&f.netFood<2,val=j=>{const o=emOut(G,w,h,j,true);if(j!=w.job&&j!='farm'&&f.netFood-fd+o.food<f.eat*.04)return-1;let n=0;for(const k in v)n+=o[k]*v[k];if(j!='farm')n*=Math.max(.25,1.3-share(j,i)*2.4/lean[j]);if(j=='ember'&&w.em<o.ember*4)n*=.4;return n};
    const now=val(w.job);let bj='',bv=now;for(const j in EM_JOBS)if(j!=w.job&&j!='fort'){const x=val(j);if(x>bv){bv=x;bj=j}}
    if(bj&&bv-now>Math.max(2.5,now*.3)&&lim.job<2)put((bv-now)*(hungry&&bj=='farm'?4:1.5),{k:'job',w:i,job:bj,b:'c'},{farm:'Food is short.',mine:'You need more metal.',ember:'Ember is running low.',trade:'You need the credits.',lab:'More research means the next age comes sooner.',yard:'You need more ships.'}[bj])}
  // 2. shipyards: keep troopships and cruisers in step
  const tot=emNo();G.W.forEach(w=>w.st[p]&&emAdd(tot,w.st[p]));G.F.forEach(x=>x.p==p&&emAdd(tot,x.s));
  const want=emHas(P,'swarm')?(tot.t<3+tot.r*.35?'t':'r'):tot.t<Math.max(4,tot.c*.9)?'t':tot.r<tot.c*.4?'r':'c';
  if(lim.build<1)for(const i of mine){const w=G.W[i];if(w.job=='yard'&&w.b&&w.b!=want&&!(w.bc>G.year-3))put(7,{k:'job',w:i,job:'yard',b:want},want=='t'?'Without troopships you can’t take worlds.':'Your fleet needs balance.')}
  // 3. attacks
  const going=new Set(G.F.filter(x=>x.p==p).map(x=>x.b)),posts=G.W.map((w,i)=>i).filter(i=>G.W[i].st[p]&&emCount(G.W[i].st[p])>0);
  const threat=i=>G.F.filter(x=>x.b==i&&x.p!=p&&(G.W[i].own==p)&&emWar(G,p,x.p)).reduce((n,x)=>n+emPower(G,x.p,x.s),0);
  G.W.forEach((w,i)=>{
    if(w.own==p||w.unk||going.has(i))return;const gov=w.own>=0&&w.own<4;if(gov&&emPeace(G,p,w.own))return;
    let k=1;if(gov){const r=emRel(G,p,w.own);if(r.s!='war'){const bc=w.proj&&w.proj.x=='beacon';if(!bc&&G.year<R.grace)return;k=bc?1.5:Math.max(0,Math.min(1,(25-r.att[p]-(r.pact?35:0))/55))*W.war*R.anger/100*.8;if(k<.15)return}else k=1.25;if(w.proj&&w.proj.x=='beacon')k*=4}
    if(w.t=='throne')k*=G.year<10?.5:1.3;
    const o=emOrbit(w),ds=o>=0&&o!=p?w.st[o]:null,D=(ds?emPower(G,o,ds):0)+w.guns*1.2,need=Math.ceil(emTroopsNeeded(G,w)*1.15);
    for(const a of posts){const A=G.W[a],s=A.st[p];const d=emDist(A,w);if(d>emRange(G,p)*2.6)continue;
      if(s.t<need)continue;const th=threat(a),full=emPower(G,p,s);if(full<D*1.3||(!D&&!s.t))continue;
      const fr=th>0?1:Math.min(1,Math.max((D*1.9+2)/full,.25)),send={r:Math.ceil(s.r*fr),c:Math.ceil(s.c*fr),t:0},q=emPower(G,p,send)/Math.max(.1,D);
      send.t=Math.ceil(need/(1-.85*Math.pow(Math.max(q,1.05),-1.5))+.3); // some troopships won't survive the battle
      if(send.t>s.t||q<1.45||(send.r+send.c==0&&D>1))continue;const tr=emTrip(G,p,a,i,send);if(tr.ember>P.ember||tr.yrs>=last)continue;
      const linked=mine.some(m=>sup.hop[m]>=0&&emDist(G.W[m],w)<=emRange(G,p));
      put((w.pop*2.6*EM_VAL[w.t]*(linked?1:.45)*k*(.5+W.war*.5)+(o==p?14:0))/(1+tr.yrs*.18)-tr.ember*.12*v.ember-(D*.35),{k:'move',w:a,to:i,s:send},gov?`${w.n} is weakly held.`:`${w.n} is there for the taking.`)}
    // a fleet already in orbit just needs troops
  });
  // troops for a world whose sky is already ours
  G.W.forEach((w,i)=>{if(w.own==p||!w.st[p]||going.has(i)||emPeace(G,p,w.own))return;const need=Math.ceil(emTroopsNeeded(G,w)*1.15);
    for(const a of posts){const s=G.W[a].st[p];if(a==i||s.t<need)continue;const send={r:0,c:0,t:need},tr=emTrip(G,p,a,i,send);if(tr.ember<=P.ember)put(w.pop*3.5/(1+tr.yrs*.2),{k:'move',w:a,to:i,s:send},'You already hold the sky there. It only needs troops.')}});
  // 4. defense: get there in time, if it makes a difference
  for(const i of mine){const th=threat(i);if(!th)continue;const w=G.W[i],have=emPower(G,p,emShips(w,p))+w.guns*1.2,eta=Math.min(...G.F.filter(x=>x.b==i&&x.p!=p).map(x=>x.left));if(have>th*1.15||going.has(i))continue;
    for(const a of posts)if(a!=i){const s=G.W[a].st[p],send={r:s.r,c:s.c,t:0};if(!emCount(send)||threat(a))continue;const tr=emTrip(G,p,a,i,send);if(tr.yrs<=eta&&tr.ember<=P.ember&&have+emPower(G,p,send)>th*.9)put(w.pop*3*(P.cap==i?2:1),{k:'move',w:a,to:i,s:send},`${w.n} is about to be attacked.`)}}
  // 5. bring idle ships together where they'll be useful
  if(lim.gather<2&&posts.length>1){const big=posts.filter(i=>G.W[i].own==p&&emSupply).sort((a,b)=>emCount(G.W[b].st[p])*1-emCount(G.W[a].st[p])*1)[0];
    if(big!=null)for(const a of posts)if(a!=big&&!threat(a)&&(G.W[a].own==p)){const s=G.W[a].st[p],n=emCount(s);if(n<4)continue;const tr=emTrip(G,p,a,big,s);if(tr.ember<P.ember*.35)put(2.5+n*.7-tr.yrs*.6,{k:'move',w:a,to:big,s:{r:s.r,c:s.c,t:s.t}},`Your ships are stronger together at ${G.W[big].n}.`)}}
  // 6. envoys
  G.W.forEach((w,i)=>{if(w.own!=-1||w!==real.W[i]||going.has(i)||(w.env||{})[p]==G.year)return;const c=emEnvoyCost(w);if(P.cred<c+15||!mine.some(m=>emDist(G.W[m],w)<=emRange(G,p)))return;const got=w.inf[p]||0,riv=Math.max(0,...Object.entries(w.inf).filter(e=>e[0]!=p).map(e=>e[1]));if(riv>got+45)return;
    put((w.pop*1.5*EM_VAL[w.t]*W.trade*(emHas(P,'ports')?1.7:1)+got*.09)*(P.cred>c*3?1.15:.75)-c*.09*v.cred,{k:'envoy',w:i},`${w.n} could be talked into joining you.`)});
  // 7. wonders
  for(const x in EM_WON){const X=EM_WON[x],c=emWonCost(G,x);if(G.wonders[x]!=null||P.age<X.age||P.cred<c.cred||P.metal<c.metal||c.yrs>=last||G.W.some(w=>w.own==p&&w.proj&&w.proj.x==x))continue;
    const at=mine.filter(i=>sup.hop[i]>=0&&!G.W[i].proj&&!threat(i)).sort((a,b)=>(P.cap==b)-(P.cap==a)||sup.hop[a]-sup.hop[b])[0];if(at!=null)put(x=='beacon'?60:24,{k:'wonder',w:at,x},x=='beacon'?'Light the Beacon and you win.':`You can afford ${X.n}.`)}
  return out.sort((a,b)=>b.sc-a.sc);
}
function emThink(G,p){
  const lim={job:0,build:0,gather:0};let guard=20;
  while(G.P[p].left>0&&guard--){const c=emCands(G,p,lim).find(x=>x.sc>1.2&&!emDo(G,p,x.o));if(!c)break;
    if(c.o.k=='job')c.o.job=='yard'&&G.W[c.o.w].sh<2?lim.build++:lim.job++;if(c.o.k=='move'&&G.W[c.o.to].own==p)lim.gather++}
}
function emPickTech(G,p){const P=G.P[p];if(P.sci<emAgeCost(G,p))return;const W=EM_WHO[p].w,a=EM_AGES[P.age],bias=[W.sci-W.war,W.war+.1-W.trade,W.sci+.3-W.war*.9,W.trade-W.sci][P.age]; // positive: the first of the pair
  emDo(G,p,{k:'tech',x:a[bias+emRnd(G)*.8-.4>0?0:1][0]})}
/* offers, treaties running out, and moods */
function emTalk(G){
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){const r=emRel(G,a,b);if(!G.P[a].alive||!G.P[b].alive)continue;
    if(r.s=='peace'&&G.year>=r.till){r.s='none';if(!a)emNews(G,'end',`Your treaty with ${EM_WHO[b].n} has run out.`,{q:b,big:1})}
    const near=emMine(G,a).reduce((n,i)=>n+emMine(G,b).filter(j=>emDist(G.W[i],G.W[j])<17).length,0),s=[emScore(G,a),emScore(G,b)];
    for(const [x,y,me,you] of [[a,b,s[0],s[1]],[b,a,s[1],s[0]]]){let t=r.att[x];t+=t>0?-1:1;t-=Math.min(3,near*.4);if(you>me*1.35)t-=1.5*G.R.anger/100;if(r.pact)t+=2.2;if(r.s=='peace')t+=1;r.att[x]=Math.max(-100,Math.min(100,t))}
    const ask=(q,p,d)=>{ // q would like d with p
      if(p==0&&!G.P[0].ai){if(!G.inbox.some(m=>m.q==q))G.inbox.push({q,d})}else if(emWilling(G,p,q,d)>0){emSeal(G,p,q,d);if(d=='peace'&&r.since)emNews(G,'peace',`${EM_WHO[p].n} and ${EM_WHO[q].n} have made peace.`,{p,q})}};
    const q=a==0&&!G.P[0].ai?b:emRnd(G)<.5?a:b,p=q==a?b:a;
    if(r.s=='war'&&emWilling(G,q,p,'peace')>12&&emRnd(G)<.3)ask(q,p,'peace');
    else if(r.s=='none'&&G.year>2&&emWilling(G,q,p,'peace')>18&&emRnd(G)<.1)ask(q,p,'peace');
    else if(r.s!='war'&&!r.pact&&emWilling(G,q,p,'pact')>14&&emRnd(G)<.12)ask(q,p,'pact');
  }
}
/* the player's advisor: the best thing it can think of, skipping what was already turned down */
function emAdvice(G,skip=[]){
  if(G.P[0].sci>=emAgeCost(G,0))return{o:{k:'age'},why:'Your scholars have finished. Choose what they learned.'};
  return emCands(G,0,{job:0,build:0,gather:0}).find(x=>x.sc>1&&!skip.includes(JSON.stringify(x.o)))||null;
}
/* whole games without a person: what the Balance lab and tests/embers.js use */
function emAuto(mode,rules,seed){const G=emNew(mode,{rules,seed,allAI:true});while(!G.over)emYear(G);return G}
