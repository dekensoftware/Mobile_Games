/* ---------- Tripoli: poker for one jar, then Michigan-style runs for the rest; pennies in glass jars ---------- */
const isTR=()=>!!S&&S.mode=='pr';
const TRJ=['A','K','Q','J','T','KQ','R','kitty','poker'],TRPAY={1:'A',13:'K',12:'Q',11:'J',10:'T'};
const TRL={A:'A♥︎',K:'K♥︎',Q:'Q♥︎',J:'J♥︎',T:'10♥︎',KQ:'K♥︎Q♥︎',R:'8 9 10',kitty:'Kitty',poker:'Pot'};
const TRPER={bold:{take:.3,bid:1.4,lead:.6},steady:{take:-.1,bid:1,lead:.3},careful:{take:-.5,bid:.6,lead:.15}};
const cardName=c=>RK[c.r]+SU[c.s];
function trBest(cs){ // best five-card poker hand out of any number of cards
  const n=cs.length;if(n<=7)return pkBest(cs);let b=-1;const ix=[0,1,2,3,4];
  for(;;){const k=pk5(ix.map(i=>cs[i]));if(k>b)b=k;let i=4;while(i>=0&&ix[i]==n-5+i)i--;if(i<0)break;ix[i]++;for(let j=i+1;j<5;j++)ix[j]=ix[j-1]+1}
  return b;
}
function trBest5(cs){ // the five cards that make the best poker hand
  const n=cs.length;if(n<5)return cs.slice();let b=-1,bi=null;const ix=[0,1,2,3,4];
  for(;;){const k=pk5(ix.map(i=>cs[i]));if(k>b){b=k;bi=ix.slice()}let i=4;while(i>=0&&ix[i]==n-5+i)i--;if(i<0)break;ix[i]++;for(let j=i+1;j<5;j++)ix[j]=ix[j-1]+1}
  return bi.map(i=>cs[i]);
}
function trEV(h){ // roughly how many cents a hand should bring in: the Pot, heart jars, K-Q, 8-9-10, less for low cards that are hard to get rid of
  const pot=S.pots,has=(s,r)=>h.some(c=>c.s==s&&c.r==r),PR={1:.85,13:.75,12:.7,11:.65,10:.6};
  let v=Math.pow(trPct(trBest(h)),3)*(pot.poker+12);
  for(const r of [1,13,12,11,10])if(has(1,r))v+=PR[r]*(pot[TRPAY[r]]+1);
  if(has(1,13)&&has(1,12))v+=.6*(pot.KQ+1);
  for(let s=0;s<4;s++)if(has(s,8)&&has(s,9)&&has(s,10))v+=.55*(pot.R+1);
  v-=.5*h.filter(c=>hv(c)<=4).length;
  return v;
}
function trDeadEV(p){ // what an unseen hand is worth on average, dealt from the cards this player can't see
  const mine=new Set(S.hands[p].map(c=>c.id)),pool=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)if(!mine.has(s*13+r-1))pool.push({s,r});
  const n=S.dead.length,R_=Math.random;let t=0;const K=40;for(let i=0;i<K;i++){shuffle(pool,R_);t+=trEV(pool.slice(0,n))}return t/K;
}
function trVal(h){ // rough worth of a hand: its poker strength, the heart jars it could collect, and how easy it is to get rid of
  const cat=Math.floor(trBest(h)/759375);let v=cat*1.1;
  h.forEach(c=>{if(c.s==1&&TRPAY[c.r])v+=.45;if(hv(c)<=5)v-=.22});
  const by=[0,0,0,0];h.forEach(c=>by[c.s]++);v+=Math.max(...by)*.12;
  return v;
}
let TRAVG=null;
function trAvg(){if(TRAVG!=null)return TRAVG;const r=prng(777);let t=0;for(let i=0;i<120;i++){const d=[];for(let s=0;s<4;s++)for(let q=1;q<=13;q++)d.push({s,r:q});shuffle(d,r);t+=trVal(d.slice(0,10))}return TRAVG=t/120}
const trIn=p=>!(S.out&&S.out[p]); // still in the game
const trNx=p=>{for(let k=1;k<=4;k++){const q=(p+k)%4;if(trIn(q))return q}return p};
function trNew(seed){
  const R_=seed!=null?prng(seed+5):Math.random,ps=['bold','steady','careful'];for(let i=2;i>0;i--){const j=Math.floor(R_()*(i+1));[ps[i],ps[j]]=[ps[j],ps[i]]}
  const st={mode:'pr',seed,short:seed!=null,stacks:[100,100,100,100],pots:{},dealer:Math.floor(R_()*4),handNo:0,persona:[null,...ps],hx:[],phase:'idle',out:[false,false,false,false]};
  TRJ.forEach(k=>st.pots[k]=st.short&&(k=='KQ'||k=='R')?10:0); // the daily: the two jars that usually grow start with 10¢
  trDeal(st);return st;
}
function trDeal(st){
  const R_=st.seed!=null?prng(st.seed+st.handNo*7919+13):Math.random;
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,R_);
  const out=st.out||[false,false,false,false],nx=p=>{for(let k=1;k<=4;k++){const q=(p+k)%4;if(!out[q])return q}return p};
  st.dealer=nx(st.dealer);st.start=st.stacks.slice();
  for(let p=0;p<4;p++)if(!out[p])TRJ.forEach(k=>{if(st.stacks[p]>0){st.stacks[p]--;st.pots[k]++}});
  const hands=[[],[],[],[]],dead=[],order=['d'];for(let q=nx(st.dealer);;q=nx(q)){order.push(q);if(q==st.dealer)break}
  d.forEach((c,i)=>{const w=order[i%order.length];c.up=w===0;(w=='d'?dead:hands[w]).push(c)});
  Object.assign(st,{deck:[],hands,dead,played:[],run:[],waitId:null,by:{},cont:false,need:null,last:null,passes:0,turn:st.dealer,phase:'dead',
    bid:{hi:0,who:null,i:0},swapped:null,rDone:false,pb:null,say:['','','',''],gain:[0,0,0,0],news:[],msg:'',anted:false,pokerWin:null,outP:null,deadEnd:false,amt:1,sel:[]});
  hsort(st.hands[0]);
}
const trJarXY=k=>{const j=L.jars&&L.jars[k];if(!j)return [L.cx,L.cy];return [j._x,j._y]};
function trFlyJar(p,k,n,delay){pkFly(pkSeatXY(p),trJarXY(k),n,delay)}
function trPourJar(k,p,amt,delay=150){if(netHL)return;if(amt>0)pkFly(trJarXY(k),pkSeatXY(p),Math.min(14,Math.max(2,Math.ceil(amt/2))),delay);const j=L.jars&&L.jars[k];if(j&&j.animate)j.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:500,delay})}
function trCollect(p,k){const a=S.pots[k];if(!a)return;S.pots[k]=0;S.stacks[p]+=a;S.gain[p]+=a;S.news.push(`${SEAT[p]} ${p?'collects':'collect'} the ${TRL[k]} jar (${money(a)})`);trPourJar(k,p,a)}
function trSwap(p){const h=S.hands[p];S.hands[p]=S.dead;S.dead=h;S.dead.forEach(c=>{c.up=false;c.mine=false});S.hands[p].forEach(c=>c.up=p==0);if(p==0)hsort(S.hands[0]);S.swapped=p}
function trDeadChoice(p,take){ // the dealer takes the dead hand, or keeps theirs and puts the dead hand up for sale
  if(S.net&&p==0)return netAct('trDeadChoice',[take]);
  if(S.phase!='dead'||S.turn!=p)return;
  if(take){trSwap(p);S.say[p]='took dead hand';S.msg=`${p?SEAT[p]+' takes':'You take'} the dead hand.`;return trPoker()}
  S.say[p]='selling';S.phase='sell';const ord=[];for(let q=trNx(S.dealer);q!=S.dealer;q=trNx(q))ord.push(q);S.bid={hi:0,who:null,i:0,ord};S.turn=ord[0];render();save();trKick();
}
function trBidAI(p){
  const P=TRPER[S.persona[p]],gain=trDeadEV(p)-trEV(S.hands[p]),cap=Math.max(0,Math.min(S.stacks[p],Math.floor(gain*.6*P.bid)));
  return cap>S.bid.hi?Math.min(cap,S.bid.hi+1+(Math.random()<.3?1:0)):0;
}
function trBid(p,x){
  if(S.net&&p==0)return netAct('trBid',[x]);
  if(S.phase!='sell'||S.turn!=p)return;
  if(x>S.bid.hi&&x<=S.stacks[p]){S.bid.hi=x;S.bid.who=p;S.say[p]=`bid ${money(x)}`;S.bid.np=0}else{S.say[p]='pass';S.bid.np=(S.bid.np||0)+1}
  S.bid.i++;
  const ord=S.bid.ord||[1,2,3].map(k=>(S.dealer+k)%4),nxt=ord[S.bid.i%ord.length];
  // the bidding goes around until it comes back to the high bidder (or nobody bids at all)
  if(S.bid.who!=null?nxt==S.bid.who:S.bid.np>=ord.length){const w=S.bid.who,dl=S.dealer;
    if(w!=null){S.stacks[w]-=S.bid.hi;S.stacks[dl]+=S.bid.hi;pkFly(pkSeatXY(w),pkSeatXY(dl),Math.min(8,S.bid.hi),0);trSwap(w);S.say[dl]=`sold for ${money(S.bid.hi)}`;S.say[w]='bought it';
      S.msg=`${w?SEAT[w]+' buys':'You buy'} the dead hand from ${dl?SEAT[dl]:'you'} for ${money(S.bid.hi)}.`}
    else S.msg='Nobody wanted the dead hand.';
    return trPoker()}
  S.turn=nxt;render();save();trKick();
}
let TRDIST=null;
function trPct(v){ // how a poker hand ranks against hands of this size
  if(!TRDIST){const r=prng(4242);TRDIST=[];for(let i=0;i<260;i++){const d=[];for(let s=0;s<4;s++)for(let q=1;q<=13;q++)d.push({s,r:q});shuffle(d,r);TRDIST.push(trBest(d.slice(0,10)))}TRDIST.sort((a,b)=>a-b)}
  let lo=0;while(lo<TRDIST.length&&TRDIST[lo]<=v)lo++;return lo/TRDIST.length;
}
const trUnit=()=>{const m=pkSet().max;return m||10};
function trPoker(){ // a betting round for the poker jar: it goes on until everyone still in has called or checked
  S.phase='pbet';S.pb={bet:[0,0,0,0],fold:[0,1,2,3].map(p=>!trIn(p)),hi:0,raises:0,act:[0,1,2,3].map(p=>!trIn(p)),pre:'',log:[]};S.msg='';
  S.turn=trNx(S.dealer);S.say=['','','',''];trPbSkip();render();save();trKick();
}
function trPbLive(){return [0,1,2,3].filter(p=>!S.pb.fold[p])}
function trPbSkip(){ // pass over anyone who has folded or has no money left to act with
  for(let k=0;k<4;k++){const p=S.turn,b=S.pb;if(!b.fold[p]&&S.stacks[p]>0&&!(b.act[p]&&b.bet[p]==b.hi))return;
    if(!b.fold[p]&&S.stacks[p]==0)b.act[p]=true;S.turn=(p+1)%4}
}
function trPbDone(){const b=S.pb,live=trPbLive();return live.length<2||live.every(p=>b.act[p]&&(b.bet[p]==b.hi||S.stacks[p]==0))}
function trPbPay(p,x){x=Math.min(x,S.stacks[p]);if(x<=0)return 0;S.stacks[p]-=x;S.pb.bet[p]+=x;S.pots.poker+=x;trFlyJar(p,'poker',Math.min(6,x),0);return x}
function trPbAct(p,a,amt){ // a: 'fold' | 'call' (also check) | 'raise'
  if(S.net&&p==0)return netAct('trPbAct',[a,amt]);
  const b=S.pb;if(S.phase!='pbet'||S.turn!=p)return;const owe=b.hi-b.bet[p];
  if(a=='fold'&&owe>0){b.fold[p]=true;S.say[p]='folds'}
  else if(a=='raise'&&S.stacks[p]>owe){const r=Math.max(1,Math.min(amt||trUnit(),S.stacks[p]-owe,pkSet().max||Infinity));trPbPay(p,owe+r);b.hi=b.bet[p];b.raises++;b.act=b.act.map((v,q)=>q==p);S.say[p]=`${b.hi==r?'bets':'raises'} ${money(r)}`}
  else{const x=trPbPay(p,owe);S.say[p]=owe>0?(x<owe?`all in ${money(x)}`:`calls ${money(x)}`):'checks'}
  b.act[p]=true;(b.log=b.log||[]).push(`${p?SEAT[p]:'You'} ${p?S.say[p]:S.say[p].startsWith('all')?'go '+S.say[p]:S.say[p].replace(/s( |$)/,'$1')}`);
  if(trPbDone())return trPbEnd();
  S.turn=trNx(p);trPbSkip();if(trPbDone())return trPbEnd();
  render();save();trKick();
}
function trPbEnd(){ // a pause so everyone can see how the betting ended before the hands are compared
  const b=S.pb,live=trPbLive();S.turn=-1;S.phase='pwait';
  S.msg=live.length<2?'Everyone else folded.':b.hi?'Everyone still in has called.':'Everyone checked.';render();save();
  hhLater(()=>{if(S.phase=='pwait')trShowdown()},1500);
}
function trPbAI(p){
  const b=S.pb,P=TRPER[S.persona[p]],pc=trPct(trBest(S.hands[p])),owe=b.hi-b.bet[p],agg=P.take+.3,pot=S.pots.poker;
  const tired=b.raises*.035;
  if(S.stacks[p]>owe&&pc>.88-agg*.08+tired+Math.random()*.06)return ['raise',trUnit()];
  if(owe==0)return Math.random()<.06*agg&&pc>.4?['raise',trUnit()]:['call'];
  const need=owe/(pot+owe);if(pc>.35+need*.9-agg*.1)return ['call'];
  return ['fold'];
}
function trShowdown(){
  const b=S.pb,live=trPbLive(),v=[0,1,2,3].map(p=>b.fold[p]?-1:trBest(S.hands[p])),top_=Math.max(...v),ws=live.filter(p=>v[p]==top_);
  // the jar holds the antes plus every bet; a player who went all in can only win what they matched from each player
  const base=S.pots.poker-b.bet.reduce((a,x)=>a+x,0),mx=Math.max(...ws.map(p=>b.bet[p]));let back=[0,0,0,0],won=base;
  for(let q=0;q<4;q++){const take=Math.min(b.bet[q],mx);won+=take;back[q]=b.bet[q]-take}
  S.pots.poker=0;const each=Math.floor(won/ws.length);S.pots.poker=won-each*ws.length;
  ws.forEach(p=>{S.stacks[p]+=each;S.gain[p]+=each;trPourJar('poker',p,each,300)});
  back.forEach((x,q)=>{if(x){S.stacks[q]+=x;pkFly(trJarXY('poker'),pkSeatXY(q),Math.min(5,x),500)}});
  const cat=live.length>1?pkCat(top_).toLowerCase():'';S.pokerWin={ws,cat,amt:each};S.phase='poker';S.turn=-1;
  S.msg=`${ws.map(p=>p?SEAT[p]:'You').join(' and ')} ${ws.length>1?'split':ws[0]?'wins':'win'} the Pot (${money(each)}${ws.length>1?' each':''})${cat?' with '+cat+(ws.length>1?'; the winners show their hands':ws[0]?' and must show it':', shown to the table'):', everyone else folded'}.`;
  S.say=['','','',''];if(live.length>1)ws.forEach(p=>{const five=trBest5(S.hands[p]);five.forEach(c=>{c.shown=true;if(p)c.up=true});S.say[p]='showed '+cat});
  render();save();trKick();
}
function trStartPlay(){if(S.phase!='poker')return;if(S.net)return netAct('trStartPlay',[]);S.hands.forEach((h,p)=>h.forEach(c=>{c.shown=false;if(p)c.up=false}));S.phase='play';S.say=S.say.map(t=>t.startsWith('showed')?t:'');S.need=null;S.cont=false;S.passes=0;S.msg='';S.run=[];S.news=[];
  const miss=[];
  for(let v=2;v<=14;v++)for(const su of [3,2,0,1]){const f=trHolder(su,v);if(!f){miss.push(RK[v==14?1:v]+SU[su]);continue}
    S.msg=`${miss.length?`Nobody has the ${miss.join(', ')} (${miss.length>1?'they’re':'it’s'} in the dead hand), so the ${cardName(f[1])} starts. `:''}${f[0]?SEAT[f[0]]+' has':'You have'} the ${cardName(f[1])}.`;
    S.waitId=f[1].id;S.turn=f[0];S.cont=true;S.starting=true;render();save();
    S.startDelay=miss.length?2600:1400;return trStep()}
}
function trLegal(p){const h=S.hands[p];return h.filter(c=>S.need==null||+red(c.s)==S.need)}
function trLow(p,s){return S.hands[p].filter(c=>c.s==s).sort((a,b)=>hv(a)-hv(b))[0]}
function trPickSuit(p){ // which suit to start a run in
  const P=TRPER[S.persona[p]||'steady'],h=S.hands[p],suits=[...new Set(trLegal(p).map(c=>c.s))];let best=null,bs=-1e9;
  for(const s of suits){const mine=h.filter(c=>c.s==s).map(hv).sort((a,b)=>a-b);let k=1;while(k<mine.length&&mine[k]==mine[k-1]+1)k++;
    let sc=k*1+(14-mine[0])*.15+mine.length*.25;
    if(s==1)h.forEach(c=>{if(c.s==1&&TRPAY[c.r])sc+=.6+(S.pots[TRPAY[c.r]]||0)*.04});
    sc+=(p?Math.random()*P.lead:0);if(sc>bs){bs=sc;best=s}}
  return best;
}
function trLead(p,s){
  if(S.net&&p==0)return netAct('trLead',[s]);
  if(S.phase!='play'||S.cont||S.turn!=p)return;const c=trLow(p,s);if(!c||(S.need!=null&&+red(s)!=S.need))return;
  S.run=[];S.passes=0;S.say=['','','',''];S.news=[];trPlay(p,c);
}
function trPlay(p,c){
  if(S.net&&p==0)return netAct('trPlay',[c]);
  const h=S.hands[p],i=h.findIndex(x=>x.id==c.id);if(i<0)return;S.waitId=null;S.startDelay=0;h.splice(i,1);c.up=true;c.mine=false;
  S.played.push(c);S.run.push(c);S.by[c.id]=p;S.last=p;S.cont=true;S.turn=-1;clink(1);
  if(c.s==1&&TRPAY[c.r])trCollect(p,TRPAY[c.r]);
  if(c.s==1&&c.r==13&&S.by[1*13+12-1]==p)trCollect(p,'KQ');
  if(c.r==10&&!S.rDone&&S.by[c.s*13+8-1]==p&&S.by[c.s*13+9-1]==p){S.rDone=true;trCollect(p,'R')}
  if(!h.length)return trOut(p);
  render();save();trStep();
}
function trHolder(s,v){for(let p=0;p<4;p++){const c=S.hands[p].find(x=>x.s==s&&hv(x)==v);if(c)return [p,c]}return null}
function trStep(){ // what happens next in the runs part
  if(S.phase!='play')return;
  if(S.waitId!=null){const q=S.turn;if(q>=0&&!netHum(q)){const c=S.hands[q].find(x=>x.id==S.waitId);if(c)hhLater(()=>{if(S.phase=='play'&&S.waitId==c.id)trPlay(q,c)},S.startDelay||900)}return}
  if(S.cont){const c=top(S.run),nx=hv(c)<14?trHolder(c.s,hv(c)+1):null;
    if(nx&&netHum(nx[0])){S.waitId=nx[1].id;S.turn=nx[0];S.msg='';render();save();return} // your card: you tap it
    if(nx)return hhLater(()=>{if(S.phase=='play'&&S.cont&&top(S.run)==c)trPlay(nx[0],nx[1])},430);
    S.cont=false;S.need=red(c.s)?0:1;S.turn=S.last;S.passes=0;
    S.msg=hv(c)==14?`${cardName(c)} ends the run.`:`Nobody has the ${RK[hv(c)==13?1:c.r+1]}${SU[c.s]}.`;
    render();save();return hhLater(trStep,500)}
  const p=S.turn;if(p<0)return;
  if(!trLegal(p).length)return hhLater(()=>{if(S.phase=='play'&&!S.cont&&S.turn==p)trPass(p)},p?800:1300);
  if(!netHum(p))hhLater(()=>{if(S.phase=='play'&&!S.cont&&S.turn==p)trLead(p,trPickSuit(p))},900);
}
function trPass(p){ // no card of the color: a penny in the kitty, and the turn moves on
  const col=S.need?'red':'black',paid=S.stacks[p]>0;if(paid){S.stacks[p]--;S.pots.kitty++;trFlyJar(p,'kitty',1,0)}
  S.say[p]=`no ${col}`;S.passes++;S.msg=`${p?SEAT[p]+' has':'You have'} no ${col} card${paid?' (1¢ to the kitty)':''}.`;
  if(S.passes>=[0,1,2,3].filter(trIn).length){S.deadEnd=true;S.msg=`Nobody has a ${col} card, so the hand is dead. No going-out bonus.`;return trEnd()}
  S.turn=trNx(p);render();save();trStep();
}
function trOut(p){
  let t=0;for(let q=0;q<4;q++)if(q!=p){const a=Math.min(S.stacks[q],S.hands[q].length);S.stacks[q]-=a;t+=a;if(a)pkFly(pkSeatXY(q),pkSeatXY(p),Math.min(6,a),200)}
  S.stacks[p]+=t;S.gain[p]+=t;S.outP=p;const k=S.pots.kitty;
  S.msg=`${p?SEAT[p]+' goes':'You go'} out and ${p?'collects':'collect'} ${money(t)} for cards left${k?` plus the kitty (${money(k)})`:''}.`;
  if(k){S.pots.kitty=0;S.stacks[p]+=k;S.gain[p]+=k;trPourJar('kitty',p,k,500)}
  trEnd();
}
function trEnd(){
  S.hands.forEach(h=>h.forEach(c=>c.up=true));S.cont=false;S.turn=-1;S.phase='done';S.handNo++;
  S.hx.push(S.stacks[0]-S.start[0]);stopTimer();
  S.broke=[0,1,2,3].filter(p=>trIn(p)&&S.stacks[p]<TRJ.length); // can't go around (ante every jar) next hand
  if(S.broke.length||S.short){S.phase='over';if(!netHL)won=true;if(!S.counted&&!netHL){S.counted=true;D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(trWon())D.wins[S.mode]=(D.wins[S.mode]||0)+1}}
  render();save();if(S.phase=='over')hhLater(trShowEnd,2200);
}
const trWon=()=>S.short?S.stacks[0]>=100:trIn(0)&&!(S.broke||[]).includes(0)&&S.stacks[0]>=Math.max(...S.stacks);
function trShowEnd(){if(netHL)return;
  const w=trWon();if(S.daily)return dailyFinish(w);
  const br=S.broke||[],bust=br.map(p=>p?SEAT[p]:'You'),me=br.includes(0),act=[0,1,2,3].filter(p=>trIn(p)&&!br.includes(p)),best=Math.max(...act.map(p=>S.stacks[p])),lead=act.filter(p=>S.stacks[p]==best).map(p=>p?SEAT[p]:'You');
  $('wttl').textContent=me?'You’re out':w?'You win!':`${lead.join(' and ')} ${lead.length>1?'win':'wins'}`;
  $('wtxt').innerHTML=`<p>${bust.join(' and ')} can’t go around another hand, so ${br.length>1?'they’re':me?'you’re':'they’re'} out after ${S.handNo} hands. ${me?'':`You have ${money(S.stacks[0])}${w?', the most at the table':''}.`}</p><p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`;
  $('bAgain').textContent='New game';const keep=!me&&act.length>=2;$('bRetry').textContent='Keep playing';$('bRetry').hidden=!keep;$('win').hidden=false;
}
function trKeep(){ // play on without whoever couldn't go around
  touched=true;(S.broke||[]).forEach(p=>S.out[p]=true);S.broke=[];S.phase='done';$('win').hidden=true;trNext()}
function trNext(){if(S.phase!='done')return;if(S.net)return netCardsSend({type:'next'});trDeal(S);paintFaces();render();save();trKick()}
function trAnteFx(){for(let p=0;p<4;p++){if(trIn(p))TRJ.forEach((k,i)=>{pkFly(pkSeatXY(p),trJarXY(k),1,p*260+i*45)})}}
function trKick(){
  if(!L.jars&&!netHL)return;if(!S.anted){S.anted=true;save(false);trAnteFx()}
  const t=S.turn,ai=t>=0&&!netHum(t);
  if(S.phase=='dead'&&ai)return hhLater(()=>{if(S.phase=='dead'&&S.turn==t){const P=TRPER[S.persona[t]];trDeadChoice(t,trDeadEV(t)-trEV(S.hands[t])>1.5-P.take*3)}},1100);
  if(S.phase=='pwait')return hhLater(()=>{if(S.phase=='pwait')trShowdown()},600);
  if(S.phase=='pbet'&&ai)return hhLater(()=>{if(S.phase=='pbet'&&S.turn==t){const [a,x]=trPbAI(t);trPbAct(t,a,x)}},900);
  if(S.phase=='sell'&&ai)return hhLater(()=>{if(S.phase=='sell'&&S.turn==t)trBid(t,trBidAI(t))},900);
  if(S.phase=='play')trStep();
}
function trRender(){
  const {cw,ch,BW,BH,ya,yb,cx,cy}=L,mini=.6,mw=cw*mini,mh=ch*mini;
  if(L.logo.dataset.k!='tr'){L.logo.dataset.k='tr';L.logo.innerHTML=''}
  els.forEach(e=>e.classList.remove('dim','tr','mini','hint'));
  // names first, so cards and piles can sit under them
  L.lab.forEach((e,p)=>{const k=S.hands[p].length,tag=[p==S.dealer?'dealer':'',S.say[p]].filter(Boolean).join(', ');
    e.textContent=trIn(p)?`${p?SEAT[p]:'You'} · ${money(S.stacks[p])}${p?(p%2?'\n':' · ')+k+' cards':''}${tag?(p?' · ':' · ')+tag:''}`:`${p?SEAT[p]:'You'} · out`;
    e.classList.toggle('on',S.turn==p&&S.phase!='done'&&S.phase!='over');e.classList.toggle('pts',(S.phase=='done'||S.phase=='over')&&S.gain[p]>0)});
  L.lab[2].style.cssText=`left:50%;transform:translateX(-50%);top:${ch*.28+4}px;max-width:${BW-2*(mw+22)}px;white-space:normal;text-align:center;font-size:13px;border-radius:12px;padding:4px 10px`;
  const ny=Math.max(ch*.28+40,L.lab[2].offsetTop+L.lab[2].offsetHeight+4); // North's cards sit under its name, however many lines it takes
  // the jars
  const top0=ny+mh+10,cols=3,jw=Math.min(64,(BW-40)/3.4),jh=jw*.95,gap=5,gx=cx-(cols*jw+(cols-1)*gap)/2;
  if(!L.jars){L.jars={};TRJ.forEach(k=>{const j=document.createElement('div');j.className='jar';j.innerHTML=`<b>${TRL[k]}</b><div class="jg"><div class="jc"></div></div><span></span>`;board.appendChild(j);slots.push(j);L.jars[k]=j})}
  const CELL={Q:0,K:1,A:2,J:3,poker:4,R:5,T:6,kitty:7,KQ:8}; // the Pot in the middle, the other jars around it in order
  TRJ.forEach(k=>{const i=CELL[k],j=L.jars[k],x=gx+(i%3)*(jw+gap),y=top0+Math.floor(i/3)*(jh+gap);j.style.cssText=`left:${x}px;top:${y}px;width:${jw}px;height:${jh}px`;j._x=x+jw/2;j._y=y+jh*.62;
    const n=S.pots[k],v=Math.min(n,20);let coins='';for(let q=0;q<v;q++){const row=Math.floor(q/4),col=q%4;coins+=`<i style="left:${4+col*22+(row%2)*9}%;bottom:${2+row*15}%"></i>`}
    j.querySelector('.jc').innerHTML=coins;j.querySelector('span').textContent=money(n)});
  const runY=top0+3*(jh+gap)+4;
  const fy=top0+4,spot=[null,[8,fy,1],[cx,ny,0],[BW-8,fy,-1]];
  const side=`top:${fy+mh+6}px;transform:none;max-width:${Math.max(70,gx-10)}px;white-space:pre-wrap;font-size:13px;padding:4px 8px`;L.lab[1].style.cssText=`left:6px;${side}`;L.lab[3].style.cssText=`right:6px;${side}`;L.lab[0].style.cssText=`left:8px;top:${yb-30}px`;
  // opponents: backs in a tidy stack, with any cards they had to show face up on top
  const sw=[0,0,0,0];
  for(let p=1;p<4;p++){const h=S.hands[p],end=S.phase=='done'||S.phase=='over',shown=end?h:h.filter(c=>c.shown),backs=end?[]:h.filter(c=>!c.shown),[ax,ay,dir]=spot[p];
    const room=p==2?BW*.42:gx-14,sg=shown.length>1?Math.min(14,(room-mw)/(shown.length-1)):0,bg=2,w=Math.max(mw+Math.max(0,backs.length-1)*bg,mw+Math.max(0,shown.length-1)*sg);sw[p]=w;
    const x0=dir==1?ax:dir==-1?ax-w:ax-w/2;
    backs.forEach((c,i)=>{c.up=false;put(c,x0+i*bg,ay,20+i,'');const e=els[c.id];e.classList.add('mini');e.style.transform+=` scale(${mini})`});
    shown.forEach((c,i)=>{c.up=true;put(c,x0+i*sg,ay,40+i,'');const e=els[c.id];e.classList.add('mini');e.style.transform+=` scale(${mini})`})}
  // dead hand, top left
  S.dead.forEach((c,i)=>{put(c,8+i*3,ch*.28+8,10+i,'');const e=els[c.id];e.classList.add('mini');e.style.transform+=` scale(${mini})`});
  if(!L.dlab){L.dlab=document.createElement('div');L.dlab.className='dlab';board.appendChild(L.dlab);slots.push(L.dlab)}
  L.dlab.style.cssText=`left:8px;top:${ch*.28+8+mh+2}px`;L.dlab.textContent=S.dead.length?'Dead hand':'';
  // everyone's own discard pile: tossed a little crooked; the card the next one must follow is gold
  const ps=.66,pw=cw*ps,ph=ch*ps,labB=q=>L.lab[q].offsetTop+L.lab[q].offsetHeight+8;
  const pileAt=[[cx-pw/2,runY],[8+(gx-14-pw)/2,labB(1)],[Math.min(BW-pw-12,cx+sw[2]/2+44),ny-4],[BW-8-(gx-14-pw)/2-pw,labB(3)]];
  const act=S.phase=='play'?top(S.run):null;
  S.played.forEach((c,i)=>{const q=S.by[c.id],[px,py]=pileAt[q],h_=(c.id*37+S.handNo*11+i*7)%51,a=h_-25,dx=(c.id*13%9)-4,dy=(c.id*7%7)-3;
    c.up=true;put(c,px+dx,py+dy,30+i,'');const e=els[c.id];e.classList.add('mini');e.style.transform+=` rotate(${a}deg) scale(${ps})`;e.style.transformOrigin='50% 50%';if(c===act)e.classList.add('tr')});
  // your hand
  const h=S.hands[0],n=h.length,sp=Math.min(L.sp*1.1,(Math.min(BW,560)-16-cw)/Math.max(1,n-1)),x0=cx-((n-1)*sp+cw)/2;
  const legal=S.phase=='play'&&S.waitId!=null&&S.turn==0?new Set([S.waitId]):S.phase=='play'&&!S.cont&&S.turn==0?new Set(trLegal(0).map(c=>c.id)):null;
  h.forEach((c,i)=>{c.up=true;put(c,x0+i*sp,yb,60+i,sp<cw*.62?'side':'');const e=els[c.id];e.classList.toggle('shown',!!c.shown);if(legal&&!legal.has(c.id))e.classList.add('dim')});
  // messages and your choices
  const m=L.msg;m.hidden=false;m.classList.add('bid');m.style.zIndex=900;m.style.top=(yb-34)+'px';m.style.transform='translate(-50%,-100%)';
  const news=S.news.length?`<small class="trn">${S.news.slice(-2).join('<br>')}</small>`:'';
  if(S.phase=='dead')m.innerHTML=S.turn==0?`<span>You dealt. Take the dead hand without looking, or keep yours and sell the dead hand?</span><div class="pkrow"><button data-a="tkeep" class="alt">Keep mine, sell it</button><button data-a="ttake">Take dead hand</button></div>`:`<span>${SEAT[S.turn]} dealt and is deciding about the dead hand…</span>`;
  else if(S.phase=='sell'){
    if(S.turn==0){const cap=S.stacks[0];S.amt=Math.max(S.bid.hi+1,Math.min(S.wantBid??lastAmt('trd',1),cap));
      m.innerHTML=`<span>${SEAT[S.dealer]} is selling the dead hand. ${S.bid.who!=null?`High bid: ${money(S.bid.hi)} (${S.bid.who?SEAT[S.bid.who]:'you'}).`:'No bids yet.'} Bidding goes around until nobody tops the high bid.</span>${S.bid.hi<cap?`<div class="pkrow"><button data-a="tdn" class="sq">−</button><button data-a="tbid">Bid ${money(S.amt)} / ${money(cap)}</button><button data-a="tup" class="sq">+</button></div>`:''}<button data-a="tpass" class="alt">Pass</button>`}
    else m.innerHTML=`<span>${S.dealer?SEAT[S.dealer]+' is':'You are'} selling the dead hand. ${S.bid.who!=null?`High bid ${money(S.bid.hi)} (${S.bid.who?SEAT[S.bid.who]:'you'}).`:''} ${SEAT[S.turn]} is thinking…</span>`}
  else if(S.phase=='pwait')m.innerHTML=`<span>${S.msg}</span><small class="trn">${(S.pb.log||[]).slice(-4).join(' · ')}</small>`;
  else if(S.phase=='pbet'){const b=S.pb,pt=`Pot ${money(S.pots.poker)}.`,cat=pkCat(trBest(S.hands[0])).toLowerCase(),lg=(b.log||[]).length?`<small class="trn">${b.log.slice(-4).join(' · ')}</small>`:'';
    if(S.turn==0){const owe=b.hi-b.bet[0],cap=Math.min(pkSet().max||Infinity,S.stacks[0]-owe);S.amt=Math.max(1,Math.min(S.want??lastAmt('trb',trUnit()),cap));
      m.innerHTML=`<span>Poker: you have ${cat}. ${pt}${owe?` ${money(owe)} to call.`:''}</span>${lg}<div class="pkrow">${owe?'<button data-a="pfold" class="alt">Fold</button>':''}<button data-a="pcall">${owe?(owe>=S.stacks[0]?'All in':'Call '+money(owe)):'Check'}</button></div>${cap>=1?`<div class="pkrow"><button data-a="tdn" class="sq">−</button><button data-a="praise">${b.hi?'Raise':'Bet'} ${money(S.amt)} / ${money(cap)}</button><button data-a="tup" class="sq">+</button></div>`:''}`}
    else m.innerHTML=`<span>Poker: you have ${cat}. ${pt} ${b.fold[0]?'You folded. ':''}${SEAT[S.turn]} is thinking…</span>${lg}`}
  else if(S.phase=='poker')m.innerHTML=`<span>${S.msg}</span><button data-a="tplay">Play the runs</button>`;
  else if(S.phase=='play'){
    const col=S.need==null?'':S.need?'red':'black';
    if(S.waitId!=null&&S.turn==0){const w=S.hands[0].find(x=>x.id==S.waitId);m.innerHTML=`<span>${S.msg&&!S.run.length?S.msg+' ':''}Your ${w?cardName(w):'card'} is next: tap it.</span>${news}`}
    else if(S.waitId!=null&&!S.run.length)m.innerHTML=`<span>${S.msg}</span>`
    else if(S.cont){if(news)m.innerHTML=news;else m.hidden=true}
    else if(S.turn==0)m.innerHTML=trLegal(0).length?`<span>${S.msg?S.msg+' ':''}${col?`Switch to ${col}: tap a ${col} card.`:'Your lead: tap a card.'} The lowest card of that suit is played.</span>${news}`:`<span>${S.msg} You have no ${col} card.</span>`;
    else m.innerHTML=`<span>${S.msg?S.msg+' ':''}${SEAT[S.turn]} ${col?`must start a ${col} run`:'leads'}…</span>${news}`}
  else if(S.phase=='done'||S.phase=='over'){const d=S.stacks[0]-S.start[0];m.innerHTML=`<span>${S.msg}</span><small class="trn">This hand you ${d>=0?'won':'lost'} ${money(Math.abs(d))}.</small>${S.phase=='done'?'<button data-a="tnext">Next hand</button>':''}`}
  else m.hidden=true;
}
function trTap(e){
  const ce=e.target.closest('.card');if(!ce)return;const id=+ce.dataset.id,c=S.hands[0].find(x=>x.id==id);if(!c)return;
  if(S.phase=='play'&&S.waitId!=null){if(S.turn!=0)return;const w=S.hands[0].find(x=>x.id==S.waitId);if(c.id==S.waitId)return trPlay(0,c);return toast(`Play your ${cardName(w)}`)}
  if(S.phase=='play'&&!S.cont&&S.turn==0){if(S.need!=null&&+red(c.s)!=S.need)return toast(`You need a ${S.need?'red':'black'} card`);trLead(0,c.s)}
}
function trMsgClick(b){
  const a=b.dataset.a;
  if(a=='ttake')return trDeadChoice(0,true);if(a=='tkeep')return trDeadChoice(0,false);
  if(a=='tbid'){keepAmt('trd',S.amt);return trBid(0,S.amt)}if(a=='tpass')return trBid(0,0);
  if(a=='pfold')return trPbAct(0,'fold');if(a=='pcall')return trPbAct(0,'call');if(a=='praise'){keepAmt('trb',S.amt);return trPbAct(0,'raise',S.amt)}
  if(a=='tup'||a=='tdn'){const st=S.phase=='pbet'?(pkSet().max?1:5):1;S.amt+=a=='tup'?st:-st;
    if(S.phase=='pbet')S.want=Math.max(1,Math.min(S.amt,pkSet().max||Infinity,S.stacks[0]-(S.pb.hi-S.pb.bet[0])));else S.wantBid=Math.max(S.bid.hi+1,Math.min(S.amt,S.stacks[0]));render();return}
  if(a=='tplay')return trStartPlay();if(a=='tnext')return trNext();
}
function trHint(){
  const ev=trEV(S.hands[0]);
  if(S.phase=='dead'&&S.turn==0){const d=trDeadEV(0);return toast(d-ev>1.5?`Take the dead hand: yours should earn about ${money(Math.max(0,Math.round(ev)))}, an unseen one about ${money(Math.round(d))}.`:`Keep yours and sell the dead hand: yours should earn about ${money(Math.max(0,Math.round(ev)))}.`)}
  if(S.phase=='sell'&&S.turn==0){const w=Math.floor((trDeadEV(0)-ev)*.6);return toast(w>S.bid.hi?`Worth up to about ${money(w)} to you.`:'Pass: your hand should earn more than an unseen one.')}
  if(S.phase=='pbet'&&S.turn==0){const pc=trPct(trBest(S.hands[0]));return toast(pc>.8?'Strong hand: raise.':pc>.45?'Middling hand: call or check.':'Weak hand: check, or fold to a bet.')}
  if(S.phase=='play'&&S.waitId!=null&&S.turn==0){els[S.waitId].classList.add('hint');return toast('Play the highlighted card')}
  if(S.phase=='play'&&!S.cont&&S.turn==0){const s=trPickSuit(0);if(s==null)return toast('No card of that color');const c=trLow(0,s);els[c.id].classList.add('hint');return toast(`Lead ${SU[s]}: your ${cardName(c)}`)}
  toast('Wait for your turn');
}
addGame({
  id:'tripoli',name:'Tripoli',cat:'Against the computer',
  modes:{pr:["Tripoli","4 players"]},
  base:'poker',settings:'poker-limit',
  svg:'<svg viewBox="0 0 44 44"><rect x="11" y="5" width="22" height="5" rx="1.5" fill="#c9a44a"/><path d="M10 12h24v22a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5z" fill="rgba(255,255,255,.22)" stroke="#f4f1ea" stroke-width="2"/><g fill="#c8763a" stroke="#7a3e15" stroke-width=".8"><ellipse cx="17" cy="34" rx="4.5" ry="2"/><ellipse cx="26" cy="34" rx="4.5" ry="2"/><ellipse cx="21.5" cy="31" rx="4.5" ry="2"/><ellipse cx="17" cy="28" rx="4.5" ry="2"/><ellipse cx="26.5" cy="28.5" rx="4.5" ry="2"/><ellipse cx="22" cy="25" rx="4.5" ry="2"/></g><path d="M14 15v14" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/></svg>',
  render(){trRender()},
  head(B){$('ttl').textContent='Tripoli';B('bHint',!S.daily);$('stat').textContent=`${S.short?'Daily hand':'Hand '+(S.handNo+(S.phase=='done'||S.phase=='over'?0:1))} · jars ${money(TRJ.reduce((a,k)=>a+S.pots[k],0))}`;},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'dead',p:S.dead},{t:'played',p:S.played});return a},
  kick(){trKick()},
  tap(e){clearHints();trTap(e)},
  msgClick(b){trMsgClick(b)},
  hint(){trHint()},
  retry(){if(S.phase!='over')return false;trKeep();return true;},
  busy(){return S.phase!='over'&&(S.handNo>0||S.played.length>0||S.phase=='play');},
  begun(x){return x.phase!='over'&&(x.handNo>0||(x.played||[]).length>0||x.phase=='play');},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(500+(S.stacks[0]-100)*12)));},
  line({win,nm,p,t}){const d=S.stacks[0]-100;return `Tripoli${p} · ${d>=0?'up':'down'} ${money(Math.abs(d))}`},
  pic({win,t}){const g=S.gain[0],d=S.stacks[0]-100;return `${g?'🪙'.repeat(Math.min(10,Math.ceil(g/5))):'⚪'} ${d>=0?'+':'−'}${money(Math.abs(d))}${S.outP==0?' 🏁 went out':''}`},
  mini({win}){const d=S.stacks[0]-100;return `${d>=0?'🫙':'💸'} ${d>=0?'+':'−'}${money(Math.abs(d))}`},
  help:m=>({t:'Tripoli',goal:'Win pennies from the nine glass jars. The game ends when someone runs out of money, and the most money wins.',
 rules:['Each hand, everyone antes 1¢ into each jar: A♥, K♥, Q♥, J♥, 10♥, K♥ Q♥, 8 9 10♥, the Kitty and the Pot.','The deal makes an extra dead hand. The dealer can take it (sight unseen) or keep their own and sell the dead hand to the highest bidder.','Poker: everyone bets on the best five-card poker hand in their cards. Betting goes around until everyone still in has called or checked; raises have no cap (the “Most you can bet” setting limits each raise). Best hand takes the Pot. If anyone called, the winner shows the five cards they used.','Runs: whoever has the 2♣ starts (no 2♣? then 2♦, 2♠, 2♥, then the 3s, and so on). Whoever has the next card up in that suit plays it, and so on, until the run stops (an Ace, or nobody has the next card).','Whoever played last starts a new run in the other color, with the lowest card of a suit of that color. If they have none, they put 1¢ in the Kitty and the next player must.','Play a heart that has a jar (A, K, Q, J, 10) and you collect it. Play both K♥ and Q♥ for that jar. The first player to play an 8, 9 and 10 of the same suit (any suit) takes the 8 9 10 jar.','First one out collects 1¢ for every card left in each other hand, plus the Kitty. If nobody has the color needed, the hand is dead and nobody gets that bonus.','Jars nobody collects carry over to the next hand.','When someone can’t ante into every jar at the start of a hand, they’re out and the game ends; you can choose to keep playing without them.'],
 ui:['Tap a card to start a run in its suit; the lowest card of that suit is played for you.','Cards you hold in a run are played for you. Everyone’s played cards land on their own pile; the gold card is the one the next card must follow.','The daily is one hand; the K♥ Q♥ and 8 9 10 jars start with an extra 10¢, since those are the ones that grow.']})
});
