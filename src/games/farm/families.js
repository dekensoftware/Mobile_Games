/* ---------- Family Farm: how the other families think ----------
   They play by the same rules as the person: they can see the land and the prices, but not anyone's bids, bank balance or planting plans.
   Their leanings are the w numbers in AG_WHO. agAdvice uses the same thinking for the player's Advisor button. */
function agCropVal(G,p,i,c){ // what planting c here is worth to p, counting what it does to the ground
  const R=G.R,s=G.sq[i],C=AG_CROP[c],rem=agYearsLeft(G),pr=c=='cattle'?.5+.5*G.price.cattle:G.price[c]*.55+.45,wx=G.hint=='dry'?.6+.4*C.dry:G.hint=='wet'&&s.t=='bottom'?.85:1;
  return agYield(G,i,c,1)*pr*wx-(c=='cattle'&&s.c=='cattle'?0:C.seed*R.seed/100+(c=='cattle'?agHerd(G)*.15:0))+C.soil*(C.soil<0?R.wear/100:1)*(R.land*.4/75+Math.min(rem,5)*.055)+(c=='cattle'?Math.min(rem,2)*1.4+1.5:0)}
function agPlan(G,p,max){ // the best next blocks to plant
  const R=G.R,mine=agMine(G,p),home=agHomeFarm(G,p),b=agBlock(G,p),used=new Set(mine.filter(i=>G.sq[i].done||G.sq[i].c=='cattle')),val={},out=[];
  const cs=['corn','soy','cattle'];mine.forEach(i=>cs.forEach(c=>val[i+c]=agCropVal(G,p,i,c)));const save=c=>AG_CROP[c].seed*R.seed/100*(R.side??35)/100,kin=(c,j,q)=>agNear(G,j).filter(k=>q.includes(k)||G.sq[k].o==p&&G.sq[k].c==c&&(G.sq[k].done||c=='cattle')||out.some(x=>x.c==c&&x.sq.includes(k))).length*save(c);
  const best=i=>Math.max(...cs.map(c=>val[i+c])),keep=i=>G.sq[i].c=='cattle'?val[i+'cattle']:0;
  const base=G.P[p].taste=G.P[p].taste||{};if(base.y!=G.year){base.y=G.year;cs.forEach(c=>base[c]=(agRnd(G)-.5)*4)}
  while(out.length<max){let bst=null;
    for(const s of mine)if(!used.has(s))for(const c of cs){if(c=='cattle'&&G.sq[s].c=='cattle')continue;const q=[s];
      while(q.length<b){let nb=-1,nv=0;for(const a of q)for(const j of agNear(G,a))if(G.sq[j].o==p&&!used.has(j)&&!q.includes(j)&&!(c=='cattle'&&G.sq[j].c=='cattle')){const v=val[j+c]+kin(c,j,q)-keep(j)-Math.max(0,best(j)-val[j+c]-5);if(v>nv){nv=v;nb=j}}if(nb<0)break;q.push(nb)}
      const v=q.reduce((n,i,k)=>n+val[i+c]+kin(c,i,q.slice(0,k))-keep(i)+(base[c]||0),0)-G.R.pest/100*q.length*q.length*1.6-agTrip(G,p,q,home);if(v>.8&&(!bst||v>bst.v))bst={v,c,sq:q}}
    if(!bst)break;out.push(bst);bst.sq.forEach(i=>used.add(i))}
  return out;
}
/* everything p could sensibly do this season, best first */
function agIdeas(G,p){
  const P=G.P[p],W=AG_WHO[p].w,R=G.R,out=[],put=(v,o,why)=>{if(v>0)out.push({v,o,why})},rem=agYearsLeft(G),co=agCount(G,AG_CO),mine=agMine(G,p),b=agBlock(G,p),bills=agBills(G,p),row=mine.filter(i=>!G.sq[i].wild&&G.sq[i].c!='cattle'&&G.sq[i].t!='hill').length;
  const me=p==0&&!P.ai,left=me?G.left:P.left;
  if(G.q==0){
    const need=Math.ceil(row/b*(b>1?1.12:1)),have=R.orders+P.hands*R.perhand,w=agWage(G)*4;
    if(need>=have+R.perhand&&agHired(G)<agPool(G)&&P.cash>w*.8+bills&&b*9*Math.min(R.perhand,need-have)>w*1.1)put(30,{k:'hire'},'You have more land than you can plant with the orders you have.');
    if(P.hands&&need<=have-R.perhand&&left>=R.perhand)put(28,{k:'fire'},'You’re paying for more help than you need.');
    if(P.mach<3&&rem>4&&need>have+(P.mach?1:0)&&P.cash>agMachCost(G,P.mach+1)+bills+12)put(40,{k:'mach'},'Better machinery plants more with each order.');
    const room=()=>P.cash-bills*2-12-row*3+agCredit(G,p)*W.debt*.6,urgent=co>=R.goal-5?1.3:co>=agElevAt(G)-1?1.12:1;
    G.lots.forEach(l=>{if(l.bids[p]||l.p===p)return;const v=agValue(G,l.i),adj=agNear(G,l.i).some(j=>G.sq[j].o==p),amt=Math.round(Math.min(room(),v*(.8+.42*agTaste(G,p,l.i))*W.land*urgent*(1+Math.min(3,agNear(G,l.i).filter(j=>G.sq[j].o==p).length)*.06-Math.min(4,agGap(G,agHomeFarm(G,p),[l.i]))*.05*(R.travel??1))*(rem>5?1.12:1)));if(amt>=v*.72)put(20+v*.2+(adj?6:0),{k:'bid',i:l.i,amt},adj?'This square touches your land.':'Land doesn’t come up often.')});
    if(P.debt>5&&P.cash>bills*3+30&&!G.lots.length)put(8,{k:'repay',amt:Math.floor(P.cash-bills*3-20)},'You’re paying interest you don’t need to.');
  }
  if(!G.q){const town=R.town??2,add=(g,n,o,w)=>{const v=g/n;if(v>town+.8)put(3+v*.5,o,w)};
    // improving land and building, when it beats a paycheck in town
    mine.forEach(i=>{const s=G.sq[i];if(!agCanDig(s))return;const k=agDigCost(G,i)+agTrip(G,p,[i]),n=3-(s.dig||0);if(P.cash<k+bills+(G.lots.length?60:30))return;add(s.t=='hill'?rem*1.9+4-k*n:rem*2.4*(R.wet/16)-k*n,n,{k:'dig',i},s.t=='hill'?'That hill could be terraced and planted.':'Drained, that bottomland won’t flood.')});
    const cow=mine.filter(i=>G.sq[i].c=='cattle').length,ann={barn:cow*5+(cow>1?1:0),bins:mine.length>5?2.2:.8,glass:4,shop:2*((R.shop??1.5)*2.6-2.2)};
    for(const x in AG_BLD){const n=AG_BLD[x].o-(P.bld[x]||0),k=agBldCost(G,x);if(n<1||P.cash<k+bills+26)continue;add(ann[x]*(rem+.5)-k*n*.7,n,{k:'build',b:x},{barn:'With that many cattle, a barn will pay.',bins:'You could hold grain for a better price.',glass:'It earns a little every winter, for good.',shop:'People will pay for something fresh.'}[x])}}
  // clear pasture that would do better under the plow, if there are hands to plant it
  if(G.q==0&&rem>0){const seen=new Set(),room=b*(R.orders+P.hands*R.perhand)-row;mine.forEach(i=>{if(G.sq[i].c!='cattle'||seen.has(i)||room<1)return;const q=agHerds(G,p,i,Math.min(b,room));q.forEach(j=>seen.add(j));const v=q.reduce((n,j)=>n+Math.max(agCropVal(G,p,j,'corn'),agCropVal(G,p,j,'soy'))-agCropVal(G,p,j,'cattle'),0)-agTrip(G,p,q)-q.length*3;if(v>4)put(2+v*.5,{k:'cull',sq:q},'That ground would earn more planted.')})}
  if(G.q==1)agPlan(G,p,left).forEach(x=>{const c=agR1(agSeed(G,x.c,x.sq)+agTrip(G,p,x.sq));if(P.cash>=c)put(x.v,{k:'plant',c:x.c,sq:x.sq},`${AG_CROP[x.c].n} should do well there.`);else if(agCredit(G,p)>c)put(x.v+50,{k:'borrow',amt:Math.ceil(c-P.cash+4)},'You need money for seed.')});
  if(G.q==2){
    const done=new Set();mine.forEach(i=>{const s=G.sq[i];if(!s.c)return;
      if(agSick(s)&&!done.has(i)){const q=agTouch(G,i,j=>{const x=G.sq[j];return x.o==p&&agSick(x)},b);q.forEach(j=>done.add(j));const v=q.reduce((n,j)=>n+agYield(G,j,G.sq[j].c)*.6,0);const k=agTreatCost(G,p,q,0)+agTrip(G,p,q);if(P.cash>=k)put(v-k,{k:'treat',i},'Untreated, that field is mostly lost.')}
      if(G.wx=='dry'&&agThirsty(s)){const q=agTouch(G,i,j=>G.sq[j].o==p&&agThirsty(G.sq[j]),b),v=q.reduce((n,j)=>{const x=G.sq[j],a=agYield(G,j,x.c);x.wat=1;const z=agYield(G,j,x.c);x.wat=0;return n+z-a},0),k=agTreatCost(G,p,q,1)+agTrip(G,p,q);if(P.cash>=k+2)put(v-k,{k:'water',i},'Watering will save a good part of it.')}})}
  if(G.q>1){const seen=new Set();mine.forEach(i=>{if(!agRipe(G,p,i)||seen.has(i)||agSick(G.sq[i])&&left>1&&P.cash>4)return;const c=G.sq[i].c,q=agTouch(G,i,j=>agRipe(G,p,j)&&G.sq[j].c==c,b);q.forEach(j=>seen.add(j));const k=agTrip(G,p,q);if(P.cash>=k)put(q.reduce((n,j)=>n+agYield(G,j,c),0)*G.price[c]*(R.stand??25)/100-k+4,{k:'harvest',i},`${AG_CROP[c].n} ${c=='soy'?'are':'is'} ready, and it won’t wait.`)})}
  if(agHasB(P,'shop')){if(P.ruin){if(rem>3&&P.cash>agMendCost(G)+bills+15)put(6,{k:'mend'},'It’s cheaper to fix the stand than to build one.')}else if(G.q>1&&!P.opened)put(agShopPay(G,p),{k:'open'},'There are people driving by with money in their pockets.')}
  if(G.q==2){const seen=new Set();mine.forEach(i=>{const s=G.sq[i];if(agHayOK(G,p,i)&&!seen.has(i)){const q=agTouch(G,i,j=>agHayOK(G,p,j),b);q.forEach(j=>seen.add(j));const k=agTrip(G,p,q);if(P.cash>=k)put(q.reduce((n,j)=>n+agHayYield(G,j),0)*G.price.hay*.85-k,{k:'hayc',i},'There’s hay standing there.')}
      if(agScoutable(s)&&!seen.has(i)){const q=agTouch(G,i,j=>G.sq[j].o==p&&agScoutable(G.sq[j])&&G.sq[j].c==s.c,99),n=agTouch(G,i,j=>G.sq[j].c==s.c,99).length;q.forEach(j=>seen.add(j));const k=agTrip(G,p,q);if(P.cash>=k)put(Math.min(.6,n*(R.late??3)/100)*.75*.25*q.reduce((t,j)=>t+agYield(G,j,s.c),0)-k-.8,{k:'scout',i},'A field that size ought to be looked over.')}})}
  if(G.q==3&&rem>0){const ok=i=>agWheatOK(G,p,i),short=row>b*(R.orders+P.hands*R.perhand);let bi=-1,bv=0;mine.forEach(i=>{if(!ok(i))return;const q=agTouch(G,i,ok,b),v=q.reduce((n,j)=>n+agCropVal(G,p,j,'wheat')-(short?6:Math.max(agCropVal(G,p,j,'corn'),agCropVal(G,p,j,'soy'))-5),0)-agTrip(G,p,q);if(v>bv){bv=v;bi=i}});
    if(bi>=0&&P.cash>AG_CROP.wheat.seed*b+bills*.5)put(Math.min(14,2+bv*.5),{k:'wheat',i:bi},short?'You have more ground than you can plant in spring.':'Wheat has been bringing a good price.')}
  if(G.q==3){const t=new Set();mine.forEach(i=>{if(G.sq[i].h>62||!agCoverOK(G,p,i)||rem<2||P.cash<b+bills+4)return;put(3+(62-G.sq[i].h)*.2-agTrip(G,p,[i])*1.5,{k:'cover',i},'That ground is wearing thin.')})}
  // sell high, wait when low
  {const g=(P.grain.hay||0)-(agHasB(P,'barn')?mine.filter(i=>G.sq[i].c=='cattle').length*2:0);if(g>.5&&(G.q!=1||G.price.hay>1.1))put(25,{k:'sell',c:'hay',amt:agR1(g)},'Hay sells better than it keeps.')}
  if(G.q==3||G.q<3)['corn','soy','wheat'].forEach(c=>{const g=P.grain[c];if(g<.5)return;const pr=G.price[c],late=!G.more&&G.year==R.years&&G.q==3;if(late||pr>=.97||G.q==2||G.q==1&&pr>.9||P.cash<bills*2+(G.q==0?16:8)||G.q>1&&agGrain(G,p)>agBins(G,p))put(26,{k:'sell',c,amt:Math.ceil(g*10)/10},pr>=1?`${AG_CROP[c].n} ${c=='soy'?'are':'is'} bringing a good price.`:'You need the money, and it won’t keep.')});
  G.needs.forEach((n,k)=>{if(n.done!=null||n.p===p)return;put((G.q?0:-.9)+(n.f!=null?2.4+(G.old[n.f].yr-G.year<4?2:0):1.8)*W.help,{k:'help',n:k},n.f!=null?`${G.old[n.f].n} will be selling one day, and will remember who came.`:'Good neighbors come back around.')});
  if(!G.built&&P.cash>bills*3+(G.q==0?45:30)&&rem>2&&(co>=agElevAt(G)?1:W.help>1.2&&co>=agElevAt(G)-1))put(co>=agElevAt(G)?9:4,{k:'coop',amt:10},'The co-op would break the company’s hold on prices.');
  // undeveloped land: buy it from the county when there's money and time to clear it
  {const mw=mine.filter(i=>G.sq[i].wild),home=mw.length?null:agHomeFarm(G,p);mw.forEach(i=>{const k=agR1(agClearCost(G,i)+agTrip(G,p,[i]));if(rem>0&&P.cash>k+bills+(G.q==0?8+row*3:6))put(8+(G.sq[i].clr||0)*2,{k:'clear',i},G.sq[i].wild=='wood'?'That timber won’t cut itself, and it might sell.':'It’s an eyesore, and there’s good ground under it.')});
    if(home&&rem>3&&left>1)agMine(G,AG_CTY).forEach(i=>{const X=AG_WILD[G.sq[i].wild],a=agAsk(G,i,p),gap=agGap(G,home,[i]);if(gap>1||P.cash<a+X.cost+bills*2+(G.q==0?row*3:0)+6)return;const g=agFull(G,i)+Math.min(rem-1,8)*11*AG_LAND[G.sq[i].t].v*W.land-a-X.cost-X.o*3-gap*8+(X.h>80?6:0);if(g>25)put(4+g*.08,{k:'claim',i},'It’s cheap ground, if you don’t mind the work.')})}
  // buying out a neighbor, or the company, when there's money lying idle
  if(rem>3&&G.q!=1&&P.cash>70&&!G.lots.length&&!G.offers.some(o=>o.p==p)){let bi=-1,bv=0,ba=0;for(const i of new Set(mine.flatMap(i=>agNear(G,i)))){const s=G.sq[i];if(s.o==p||s.home||s.hq||s.o==AG_CTY)continue;const v=agValue(G,i),k=s.o==AG_CO?2.3:s.o<0?1.75-G.old[s.f].like[p]*.006:AG_WHO[s.o].w.sell+.05,a=Math.ceil(v*k),g=v+Math.min(rem,9)*13*AG_LAND[s.t].v*W.land-a+(s.o==AG_CO?(co-agElevAt(G)*.6)*4:0);if(a<P.cash-bills*2-10&&g>bv){bv=g;bi=i;ba=a}}
    if(bi>=0&&bv>12)put(6+bv*.1,{k:'offer',i:bi,amt:ba},'You have money lying idle, and that square touches yours.')}
  if(co&&rem>4&&P.cash>60){const b=agBuyPlan(G,p);if(b.n&&!b.short&&P.cash+b.loan-b.cost>=bills&&P.debt+b.loan<(agLandWorth(G,p)+agLandWorth(G,AG_CO))*.38&&G.sq.some(x=>x.hq))put(58,{k:'buyco'},'You can afford to be rid of the company for good.')}
  if(co>=R.goal-1&&G.q!=1){const i=G.sq.map((s,j)=>j).filter(j=>G.sq[j].o==AG_CO&&!G.sq[j].hq&&!G.offers.some(o=>o.i==j)).sort((x,y)=>agAsk(G,x,p)-agAsk(G,y,p))[0],need=i!=null?Math.ceil(agValue(G,i)*2.35):1e9;
    if(P.cash+agCredit(G,p)*.8>need+bills&&!G.offers.some(o=>o.p==p)){if(P.cash<need)put(60,{k:'borrow',amt:Math.ceil(need-P.cash+3)},'Somebody has to stop the company.');else put(55,{k:'offer',i,amt:need},'If nobody buys land back, the company wins.')}}
  return out.sort((x,y)=>y.v-x.v);
}
function agTaste(G,p,i){let h=(G.seed^(p+1)*7919^i*104729^G.year*1299709)|0;h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return(h>>>0)/4294967296} // a family's private opinion of a square this year
function agThink(G,p){let n=40;const bad=new Set();while(n--){const c=agIdeas(G,p).find(x=>!bad.has(JSON.stringify(x.o))&&(AG_FREE.includes(x.o.k)||G.P[p].left>0));if(!c)break;
  if(c.o.k=='bid'&&c.o.amt>G.P[p].cash)agDo(G,p,{k:'borrow',amt:Math.ceil(c.o.amt-G.P[p].cash)});if(agDo(G,p,c.o))bad.add(JSON.stringify(c.o))}}
function agAdvice(G,skip=[]){return agIdeas(G,0).find(x=>!skip.includes(JSON.stringify(x.o))&&(AG_FREE.includes(x.o.k)||G.left>0)&&(x.o.k!='bid'||x.o.amt<=G.P[0].cash))||null}
