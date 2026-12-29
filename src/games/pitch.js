/* ---------- Pitch: bid for the right to name trumps, then win the cards that score. hp is 10-point pitch (jokers, the off-jack, a 3 worth 3); hi is High, Low, Jack and Game; h9 is High Nine (both 9s of the trump color worth 9 each, 25 points a hand) ---------- */
const PNN=['spades','hearts','diamonds','clubs'];
const PNMOON=26; // High Nine: a bid to take all 25, for the whole game
const pnTen=st=>({hp:1,h9:9})[st.mode]||0,pnNine=st=>st.mode=='h9',pnGoal=st=>pnTen(st)?52:11,pnMin=st=>pnNine(st)?10:pnTen(st)?5:2,pnMax=st=>pnNine(st)?25:pnTen(st)?10:4,pnSay=n=>n==PNMOON?'the moon':n;
const pnSuit=(c,t,ten)=>ten&&t>=0&&(c.r==0||(c.r==11||ten==9&&c.r==9)&&c.s==3-t)?t:c.s,pnVal=(c,t,ten)=>ten&&t>=0?c.r==0?(c.hi?10.7:10.4):c.r==11&&c.s==3-t?10.9:ten==9&&c.r==9&&c.s==3-t?8.9:hv(c):hv(c);
const pnBeats=(a,b,t,ten)=>{const x=pnSuit(a,t,ten),y=pnSuit(b,t,ten);return x==y?pnVal(a,t,ten)>pnVal(b,t,ten):x==t},pnRank=(c,t,ten)=>(pnSuit(c,t,ten)==t?20:0)+pnVal(c,t,ten);
const pnPts=(c,t,ten)=>!ten||pnSuit(c,t,ten)!=t?0:ten==9&&c.r==9?9:c.r==3?ten==9?0:3:[1,2,10,11,0].includes(c.r)?1:0,pnGame=c=>({1:4,13:3,12:2,11:1,10:10})[c.r]||0;
function pnSort(h,t,ten){return h.sort((a,b)=>{const x=pnSuit(a,t,ten),y=pnSuit(b,t,ten);return (x==t)-(y==t)||(SORD[x]??4)-(SORD[y]??4)||pnVal(a,t,ten)-pnVal(b,t,ten)})}
function pnNew(seed,mode){const st={mode,seed,handNo:0,ts:[0,0],hx:[],d0:Math.floor((seed!=null?prng(seed+5):Math.random)()*4)};pickPersonas(st,['bold','steady','careful']);pnDeal(st);return st}
function pnDeck(ten){const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});if(ten)d.push({id:104,s:4,r:0,hi:1,up:false},{id:105,s:4,r:0,hi:0,up:false});return d}
function pnDeal(st){
  const ten=pnTen(st),d=shuffle(pnDeck(ten),st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  Object.assign(st,{hands:[[],[],[],[]],won:[[],[],[],[]],trick:[],trickNo:0,trump:-1,bids:[null,null,null,null],high:0,maker:-1,voids:[[],[],[],[]],played:[[],[],[],[]],cap:[0,0],stock:[],disc:[],sel:[],fresh:null,msg:'',last:null,forced:false});
  for(let j=0;j<(ten?9:6);j++)for(let p=0;p<4;p++){const c=d.pop();c.up=p==0;st.hands[p].push(c)}
  st.stock=d;pnSort(st.hands[0],-1,ten);st.dealer=(st.d0+st.handNo)%4;st.turn=(st.dealer+1)%4;st.phase='bid'}
/* High Nine keeps going around until three have passed (a pass is for good); the others go around once */
function pnBid(p,n){if(S.net&&p==0)return netAct('pnBid',[n]);const st=S,nine=pnNine(st);if(st.phase!='bid'||st.turn!=p)return;const last=p==st.dealer;
  if(n&&(n<=st.high||n<pnMin(st)||n>pnMax(st)&&!(nine&&n==PNMOON)))return;if(!n&&last&&!st.high){n=pnMin(st);st.forced=true} // everyone passed: the dealer has to take it
  st.bids[p]=n||0;if(n){st.high=n;st.maker=p}if(p==0)touched=true;let q=(p+1)%4;if(nine)while(q!=p&&st.bids[q]===0)q=(q+1)%4;
  if(nine?st.high==PNMOON||q==p||q==st.maker:last||n==pnMax(st)){st.turn=st.maker;st.phase=pnTen(st)?'trump':'play';st.msg=`${SEAT[st.maker]} ${st.forced?'had to take it for':st.high==PNMOON?'is shooting for':'won the bid at'} ${pnSay(st.high)}`;startTimer()}else st.turn=q;
  render();save();pnKick()}
function pnTrump(p,s){if(S.net&&p==0)return netAct('pnTrump',[s]);const st=S;if(st.phase!='trump'||st.maker!=p||!(s>=0&&s<4))return;st.trump=s;
  pnRefill(st);st.phase='play';st.msg=`${SEAT[p]} named ${PNN[s]}, for ${pnSay(st.high)}`;pnSort(st.hands[0],s,pnTen(st));paintFaces();render();save();pnKick()}
function pnKeep(h,t,ten){ // the best six: every trump that scores, then the highest trumps, then whatever's left
  return h.slice().sort((a,b)=>{const k=c=>(pnSuit(c,t,ten)==t?100:0)+pnPts(c,t,ten)*20+pnVal(c,t,ten);return k(b)-k(a)}).slice(0,6)}
function pnRefill(st){ // everyone throws away what isn't a trump and draws back up to six. Whoever goes last gets the pile: the dealer, for the trumps in it, or in High Nine the bidder, who keeps the best six of everything
  const t=st.trump,ten=pnTen(st),nine=pnNine(st),p=nine?st.maker:st.dealer,isT=c=>pnSuit(c,t,ten)==t;for(let q=0;q<4;q++){if(nine&&q==p)continue;const keep=pnKeep(st.hands[q].filter(isT),t,ten);st.disc.push(...st.hands[q].filter(c=>!keep.includes(c)));st.hands[q]=keep}
  const give=(q,c)=>{st.hands[q].push(c)};
  for(let k=1;k<5;k++){const q=(st.dealer+k)%4;if(q!=p)while(st.hands[q].length<6&&st.stock.length)give(q,st.stock.pop())}
  const all=st.hands[p].concat(nine?st.stock:st.stock.filter(isT)),rest=nine?[]:st.stock.filter(c=>!isT(c)),keep=pnKeep(all,t,ten);st.disc.push(...all.filter(c=>!keep.includes(c)));st.hands[p]=keep;
  while(st.hands[p].length<6)give(p,rest.length?rest.pop():st.disc.splice(st.disc.findIndex(c=>!isT(c)),1)[0]);st.disc.push(...rest);st.stock=[];
  st.disc.forEach(c=>c.up=false);st.hands.forEach((h,q)=>h.forEach(c=>c.up=q==0))}
function pnLegal(st,p){const h=st.hands[p],t=st.trump,ten=pnTen(st),tr=h.filter(c=>pnSuit(c,t,ten)==t);
  if(!st.trick.length)return ten==1&&!st.trickNo&&tr.length?tr:h;const s=pnSuit(st.trick[0].c,t,ten),f=h.filter(c=>pnSuit(c,t,ten)==s);return f.length?s==t||ten==9?f:h.filter(c=>f.includes(c)||tr.includes(c)):h}
function pnWin(tk,t,ten){let w=tk[0];for(const x of tk)if(pnBeats(x.c,w.c,t,ten))w=x;return w}
function pnPlay(p,c){if(S.net&&p==0)return netAct('pnPlay',[c]);const st=S,ten=pnTen(st);if(st.phase!='play'||st.turn!=p)return;
  if(st.trump<0){st.trump=c.s;st.msg=`${SEAT[p]} pitched ${PNN[c.s]}, for ${st.high}`;if(p)pnSort(st.hands[0],c.s,ten)}else st.msg='';
  if(st.trick.length){const s=pnSuit(st.trick[0].c,st.trump,ten),x=pnSuit(c,st.trump,ten);if(x!=s&&(x!=st.trump||ten==9)&&!st.voids[p].includes(s))st.voids[p].push(s)}
  const h=st.hands[p];h.splice(h.indexOf(c),1);c.up=true;st.trick.push({p,c});st.played[p].push({s:c.s,r:c.r,hi:c.hi});if(ten==1&&c.r==2&&c.s==st.trump)st.cap[p%2]++;st.fresh=null;if(p==0){touched=true;startTimer()}
  if(st.trick.length<4){st.turn=(p+1)%4;render();save();return pnKick()}
  st.phase='collect';render();save();hhLater(pnCollect,1100)}
function pnTake(tk,w,t,ten,cap){for(const x of tk)if(ten&&(ten==9||x.c.r!=2))cap[w%2]+=pnPts(x.c,t,ten)}
function pnCollect(){const st=S,ten=pnTen(st);if(st.phase!='collect')return;const w=pnWin(st.trick,st.trump,ten);pnTake(st.trick,w.p,st.trump,ten,st.cap);
  st.trick.forEach(x=>{x.c.up=false;st.won[w.p].push(x.c)});st.trick=[];st.trickNo++;if(st.trickNo==6)return pnEnd();st.phase='play';st.turn=w.p;render();save();pnKick()}
/* High and Low go to whoever was dealt them, the Jack to whoever won it, Game to the most card points (10s 10, aces 4, kings 3, queens 2, jacks 1) */
function pnFour(played,won,t){const all=[];played.forEach((l,p)=>l.forEach(c=>{if(c.s==t)all.push({p,v:hv(c)})}));const out=[];if(!all.length)return out;
  out.push(['High',all.reduce((a,b)=>b.v>a.v?b:a).p%2],['Low',all.reduce((a,b)=>b.v<a.v?b:a).p%2]);won.forEach((w,p)=>{if(w.some(c=>c.r==11&&c.s==t))out.push(['Jack',p%2])});
  const g=[0,1].map(i=>[...won[i],...won[i+2]].reduce((n,c)=>n+pnGame(c),0));if(g[0]!=g[1])out.push(['Game',g[0]>g[1]?0:1,g]);return out}
function pnEnd(){const st=S,ten=pnTen(st),m=st.maker%2;let list=null;if(!ten){list=pnFour(st.played,st.won,st.trump);st.cap=[0,1].map(i=>list.filter(x=>x[1]==i).length)}
  const add=[0,1].map(i=>i==m&&st.cap[i]<st.high?-st.high:st.cap[i]);if(st.high==PNMOON){const ok=st.cap[m]==25,i=ok?m:1-m;add[m]=ok?25:-25;add[i]=Math.max(add[i],pnGoal(st)-st.ts[i])} // the moon is for the whole game
  st.ts=st.ts.map((v,i)=>v+add[i]);st.last={maker:st.maker,bid:st.high,cap:st.cap.slice(),add,list};st.hx.push([m,add[m]>0,add[0]]);if(st.ts[0]<st.ts[1])st.trail=1;
  const g=pnGoal(st),over=st.ts.some(v=>v>=g),w=st.ts[m]>=g?m:1-m;tbEnd(over,w,pnShowEnd)}
function pnShowEnd(){if(netHL)return;const st=S;if(st.phase!='done'&&st.phase!='over')return;const l=st.last,m=l.maker%2,made=l.add[m]>0,over=st.phase=='over';
  const who={High:'High',Low:'Low',Jack:'Jack',Game:'Game'},tm=i=>i?'them':'you';
  tbShow(over?(st.winner==0?'You win!':`${tbNames(1)} win`):made?(m?'They made it':'You made it!'):m?'You set them!':'You were set',`<p>${SEAT[l.maker]} ${l.bid==PNMOON?'shot for the moon':'bid '+l.bid}, and ${m?'they':'your team'} took ${l.cap[m]}.${l.list?` ${l.list.map(x=>`${who[x[0]]}: ${tm(x[1])}${x[2]?` (${x[2][0]} to ${x[2][1]})`:''}`).join(' · ')}`:''}</p>`+
    `<table class="sc"><tr><th></th><th>Took</th><th>Hand</th><th>Total</th></tr>${[0,1].map(i=>`<tr${i?'':' class="me"'}><td>${tbNames(i)}</td><td>${l.cap[i]}</td><td>${l.add[i]>0?'+':''}${String(l.add[i]).replace('-','−')}</td><td>${String(st.ts[i]).replace('-','−')}</td></tr>`).join('')}</table>`+(over?'':`<p>First to ${pnGoal(st)} wins.</p>`),over,st.winner==0)}
function pnNextHand(){if(S.net){$('win').hidden=true;return netCardsSend({type:'next'})}S.handNo++;pnDeal(S);$('win').hidden=true;paintFaces();render();save();pnKick()}
// ---- the computer players ----
function pnCost(c,g){return pnRank(c,g.t,g.ten)+(g.ten?pnPts(c,g.t,g.ten)*(c.r==2&&g.ten!=9?-6:9):(c.r==10?7:pnGame(c)*.6)+(c.r==11&&c.s==g.t?12:0))} // how much you'd hate to throw this card away
function pnQuick(g,p){const t=g.t,ten=g.ten,L_=pnLegal({hands:g.hands,trump:t,trick:g.trick,trickNo:g.n,mode:ten==9?'h9':ten?'hp':'hi'},p),rk=c=>pnRank(c,t,ten),cost=c=>pnCost(c,g);if(L_.length==1)return L_[0];
  if(!g.trick.length){const T=L_.filter(c=>pnSuit(c,t,ten)==t),hi=T.length?tbHigh(T,rk):null;
    if(hi&&(rk(hi)>=33||p%2==g.maker%2&&g.n<2))return hi;const o=L_.filter(c=>pnSuit(c,t,ten)!=t);if(o.length){const A=o.find(c=>c.r==1);return A||tbLow(o,cost)}return tbLow(T,cost)}
  const w=pnWin(g.trick,t,ten),last=g.trick.length==3,wins=L_.filter(c=>pnBeats(c,w.c,t,ten)),worth=g.trick.reduce((n,x)=>n+(ten?pnPts(x.c,t,ten)*3:pnGame(x.c)*.5+(x.c.r==11&&x.c.s==t?6:0)),0);
  if(w.p%2==p%2&&(last||rk(w.c)>=33)){const gift=L_.filter(c=>ten?pnPts(c,t,ten)&&(ten==9||c.r!=2)&&rk(c)<33:c.r==10);return gift.length?tbHigh(gift,c=>ten?pnPts(c,t,ten):1):tbLow(L_,cost)}
  if(wins.length&&(worth>0||g.trick.length<2||wins.some(c=>pnSuit(c,t,ten)!=t))){const sure=last?wins:wins.filter(c=>rk(c)>=33);
    if(last)return tbHigh(wins,c=>(ten?pnPts(c,t,ten)*(c.r==2&&ten!=9?0:10):pnGame(c))-rk(c)*.1);if(sure.length&&worth>0)return tbLow(sure,rk);if(worth>2)return tbHigh(wins,rk)}
  return tbLow(L_,cost)}
function pnRun(g){ // play an imagined deal to the end; what each team takes
  const played=g.played,won=g.won,cap=g.cap;while(true){if(g.trick.length==4){const w=pnWin(g.trick,g.t,g.ten);pnTake(g.trick,w.p,g.t,g.ten,cap);if(!g.ten)g.trick.forEach(x=>won[w.p].push(x.c));g.trick=[];g.turn=w.p;g.n++}
    const h=g.hands[g.turn];if(!h.length)break;const p=g.turn,c=pnQuick(g,p);if(g.t<0)g.t=c.s;h.splice(h.indexOf(c),1);g.trick.push({p,c});if(g.ten){if(g.ten==1&&c.r==2&&c.s==g.t)cap[p%2]++}else played[p].push(c);g.turn=(p+1)%4}
  if(!g.ten)pnFour(played,won,g.t).forEach(x=>cap[x[1]]++);return cap}
function pnTry(p,s,n){ // take this hand with s as trumps, n times: how many points the team took each time
  const st=S,ten=pnTen(st),mine=st.hands[p],ids=new Set(mine.map(c=>c.id)),pool=pnDeck(ten).filter(c=>!ids.has(c.id)),need={};[0,1,2,3].forEach(q=>{if(q!=p)need[q]=mine.length});const out=[];
  for(let i=0;i<n;i++){const d=tbDeal(pool,need,()=>true),x={mode:st.mode,trump:s,dealer:st.dealer,maker:p,hands:[0,1,2,3].map(q=>q==p?mine.slice():d[q]),stock:d.rest,disc:[]};
    if(ten){x.hands[p]=mine.map(c=>Object.assign({},c));pnRefill(x)}
    const g={hands:x.hands,trick:[],t:s,ten,maker:p,turn:p,n:0,cap:[0,0],played:[[],[],[],[]],won:[[],[],[],[]]};
    if(!ten){const T=x.hands[p].filter(c=>c.s==s),c=T.some(c=>hv(c)>=13)?tbHigh(T,hv):T.length>2?T.sort((a,b)=>hv(a)-hv(b))[1]:tbLow(T,hv);x.hands[p]=x.hands[p].filter(y=>y!==c);g.hands=x.hands;g.trick=[{p,c}];g.played[p].push(c);g.turn=(p+1)%4}
    out.push(pnRun(g)[p%2])}
  return out}
function pnPlan(p,n=50){ // the best suit, and the most this hand can fairly bid
  const st=S,pe=st.persona&&st.persona[p],bar=(pe=='bold'?.5:pe=='careful'?.72:.6)+(pnNine(st)?.1:0),lo=pnMin(st),hi=pnMax(st);let b=null;
  for(let s=0;s<4;s++){if(!st.hands[p].some(c=>c.s==s))continue;const r=pnTry(p,s,n);let bid=0;for(let k=lo;k<=hi;k++)if(r.filter(x=>x>=k).length/r.length>=bar)bid=k;const avg=r.reduce((a,x)=>a+x,0)/r.length,v=bid*10+avg;if(!b||v>b.v)b={s,bid,avg,v,all:r.filter(x=>x==25).length/r.length}}
  return b}
function pnBidPick(p,n){const st=S,x=pnPlan(p,n),mate=(p+2)%4,go=Math.max(st.high+1,pnMin(st)),nine=pnNine(st);if(nine&&st.high<PNMOON&&x.all>=.94)return PNMOON;if(nine&&go>25)return 0;if(x.bid<go)return 0;if(st.maker==mate&&x.bid<go+(nine?6:pnTen(st)?2:1))return 0; // no fighting with your partner
  if(nine)return Math.min(x.bid,go+Math.floor(Math.random()*3)); // it comes around again, so there's no need to say it all at once
  const need=pnGoal(st)-st.ts[p%2];return p==st.dealer?go:Math.max(go,Math.min(x.bid-(x.bid>go+1?1:0),Math.max(go,need)))}
function pnPick(p,n=36){const st=S,ten=pnTen(st),t=st.trump;let L_=pnLegal(st,p);if(L_.length==1)return L_[0];
  if(t<0){const s=pnPlan(p,n).s;L_=st.hands[p].filter(c=>c.s==s);if(L_.length==1)return L_[0]}
  const T=t<0?L_[0].s:t,seen=new Set([...st.hands[p],...st.won.flat(),...st.trick.map(x=>x.c)].map(c=>c.id)),pool=pnDeck(ten).filter(c=>!seen.has(c.id)),need={};[0,1,2,3].forEach(q=>{if(q!=p)need[q]=st.hands[q].length});
  const isT=c=>pnSuit(c,T,ten)==T,ok=(q,c)=>!st.voids[q].includes(pnSuit(c,T,ten));
  const deal=()=>{if(!ten)return tbDeal(pool,need,ok); // in 10-point, every trump that's left is in somebody's hand, and the dealer probably has the most
    const tr=shuffle(pool.filter(isT)),out={0:[],1:[],2:[],3:[]};for(const c of tr){const qs=[0,1,2,3].filter(q=>q!=p&&out[q].length<need[q]&&!st.voids[q].includes(T));if(!qs.length)break;const w=qs.map(q=>(need[q]-out[q].length)*(ten==9?q==st.maker?1.8:1:q==st.dealer?1.8:q==st.maker?1.3:1));let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;while((r-=w[i])>0&&i<qs.length-1)i++;out[qs[i]].push(c)}
    const left={};Object.keys(need).forEach(q=>left[q]=need[q]-out[q].length);const o=tbDeal(pool.filter(c=>!isT(c)),left,ok);Object.keys(need).forEach(q=>out[q].push(...o[q]));return out};
  const m=st.maker%2;return tbThink(L_,n,deal,(c,d)=>{const cap=st.cap.slice();if(ten==1&&c.r==2&&c.s==T)cap[p%2]++;
    const g={hands:[0,1,2,3].map(q=>q==p?st.hands[p].filter(x=>x!==c):(d[q]||[]).slice()),trick:[...st.trick,{p,c}],t:T,ten,maker:st.maker,turn:(p+1)%4,n:st.trickNo,cap,played:st.played.map((l,q)=>q==p?[...l,c]:l.slice()),won:st.won.map(w=>w.slice())},r=pnRun(g);
    const a=[0,1].map(i=>i==m&&r[i]<Math.min(st.high,25)?-st.high:r[i]);return a[p%2]-a[1-p%2]+(r[p%2]-r[1-p%2])*.15})}
function pnKick(){hhTok++;const st=S;if(won&&!netHL||st.phase=='over'||st.net)return;if(st.phase=='done')return hhLater(pnShowEnd,300);if(st.phase=='collect')return hhLater(pnCollect,900);
  const p=st.turn;if(netHum(p))return;const ph=st.phase;hhLater(()=>{if(S.phase!=ph||S.turn!=p)return;if(ph=='bid')return pnBid(p,pnBidPick(p));if(ph=='trump')return pnTrump(p,pnPlan(p).s);pnPlay(p,pnPick(p))},ph=='play'?800:1000)}
// ---- your moves ----
function pnTap(e){const st=S,ce=e.target.closest('.card');if(!ce||st.turn!=0||st.phase!='play')return;const c=st.hands[0].find(x=>x.id==+ce.dataset.id);if(!c)return;
  if(!pnLegal(st,0).includes(c)){shake([c.id]);return toast(st.trick.length?'Follow suit, or play a trump':'Your first card has to be a trump')}pnPlay(0,c)}
function pnMsgClick(b){const d=b.dataset;if(d.n!=null)return pnBid(0,+d.n);if(d.s!=null)return pnTrump(0,+d.s)}
function pnHint(){const st=S;if(st.turn!=0)return toast('Wait for your turn');if(st.phase=='bid'){const n=pnBidPick(0,120);return toast(n?`${n==PNMOON?'Shoot the moon':'Bid '+n}. ${PNN[pnPlan(0,60).s].replace(/^./,x=>x.toUpperCase())} look best`:st.dealer==0&&!st.high?`Everyone passed, so you have to bid ${pnMin(st)}`:'Pass this one')}
  if(st.phase=='trump')return toast(`Name ${PNN[pnPlan(0,120).s]}`);if(st.phase=='play'){clearHints();els[pnPick(0,100).id].classList.add('hint')}}
function pnRender(){const st=S,ten=pnTen(st),me=st.turn==0;let msg='';
  if(st.phase=='bid'){const lo=Math.max(st.high+1,pnMin(st)),hi=pnMax(st),stuck=st.dealer==0&&!st.high,nine=pnNine(st),ns=[];for(let k=nine?lo:pnMin(st);k<=hi;k++)if(!nine||k<lo+6||k%5==0)ns.push(k);
    msg=me?`<span>${st.high?`${SEAT[st.maker]} bid ${pnSay(st.high)}. `:stuck?'Everyone passed, so you have to bid. ':''}How many of the ${hi} points will your team take?</span><div class="eus bidn">${ns.map(k=>`<button data-n="${k}"${k<lo?' disabled':''}>${k}</button>`).join('')}${nine?`<button data-n="${PNMOON}" aria-label="Shoot the moon">🌙</button>`:''}</div>${stuck?'':'<button data-n="0" class="alt">Pass</button>'}`:`<span>${st.high?`${SEAT[st.maker]} bid ${st.high}. `:''}${SEAT[st.turn]} is bidding…</span>`}
  else if(st.phase=='trump')msg=me?`<span>You got it for ${pnSay(st.high)}. Name trumps:</span><div class="eus four">${[0,1,2,3].map(s=>`<button data-s="${s}" class="${red(s)?'rs':''}">${SU[s]}</button>`).join('')}</div>`:`<span>${st.msg}. ${SEAT[st.turn]} is naming trumps…</span>`;
  else if(st.phase=='play'&&!st.trickNo&&!st.trick.length)msg=`<span>${st.msg}.${me?ten==9?' You lead anything you like.':ten?' You lead a trump.':' The suit you lead is trumps.':''}</span>`;
  tbRender({trump:st.trump,isTr:c=>st.trump>=0&&pnSuit(c,st.trump,ten)==st.trump,legal:st.phase=='play'&&me?pnLegal(st,0):null,msg,msgAt:me&&st.phase!='play'?1.1:.35,
    label:(p,br)=>`${SEAT[p]}${p==st.dealer?' (D)':''}${st.maker==p&&st.phase!='bid'?`${br}bid ${pnSay(st.high)}${st.trump>=0?' '+SU[st.trump]:''}`:st.phase=='bid'&&st.bids[p]!=null?br+(st.bids[p]?'bid '+st.bids[p]:'passed'):''}`,
    gold:p=>ten&&st.maker>=0&&st.phase!='bid'&&st.maker%2==p%2&&st.cap[p%2]>=Math.min(st.high,25),
    extra:({cw,ch,cx,cy,seat})=>{[...st.stock,...st.disc].forEach((c,i)=>{c.up=false;put(c,cx-cw/2,-ch*2,1+i,'')})}})}
addGame({
  id:'pitch',name:'Pitch & High Nine',cat:'Against the computer',
  modes:{hp:['Pitch · 10 points','10 points, to 52'],hi:['Pitch · High, Low, Jack, Game','High, Low, Jack, Game'],h9:['Pitch · High Nine','High Nine, 25 points, to 52']},
  base:'hearts',ownOrder:true,netHead:true,
  svg:'<svg viewBox="0 0 44 44"><g transform="rotate(12 22 22)"><rect x="12" y="6" width="22" height="32" rx="3" fill="#fff" stroke="#16181d"/><text x="23" y="28" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="19" text-anchor="middle" fill="#c8102e">3♥︎</text></g><path d="M3 15h9M1 23h8M4 31h8" stroke="#ffd75e" stroke-width="2.6" stroke-linecap="round"/></svg>',
  deal(mode){return pnNew(undefined,mode)},
  daily(mode,{seed}){return pnNew(seed,mode)},
  render(){pnRender()},
  head(B){const m=x=>String(x).replace('-','−');$('ttl').textContent=(pnNine(S)?'High Nine':'Pitch')+(S.trump>=0?` · ${SU[S.trump]}`:'');$('stat').textContent=(S.net?S.room+' · ':'')+`Us ${m(S.ts[0])} · Them ${m(S.ts[1])}${pnTen(S)&&S.trump>=0&&S.phase!='bid'?` · hand ${S.cap[0]}–${S.cap[1]}`:S.net?'':` · to ${pnGoal(S)}`}`},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'stock',p:S.stock},{t:'pdisc',p:S.disc},{t:'trick',p:S.trick.map(x=>x.c)});S.won.forEach((p,i)=>a.push({t:'won',i,p}));return a},
  kick(){pnKick()},
  tap(e){clearHints();pnTap(e)},
  msgClick(b){pnMsgClick(b)},
  hint(){pnHint()},
  handEnd(){pnShowEnd()},
  again(){if(S.phase!='done')return false;pnNextHand();return true},
  points({win}){return Math.max(0,Math.min(1200,Math.round(600+(S.ts[0]-S.ts[1])*400/pnGoal(S)+(win?100:0))))},
  line({win,p}){return `Pitch${p} · ${win?'won':'lost'} ${S.ts[0]} to ${S.ts[1]}`},
  pic(){return(S.hx||[]).map(x=>x[0]==0?x[1]?'🎯':'💥':x[1]?'▫️':'🛡️').join('')},
  mini({win}){return `${win?'🏆':'😬'} ${S.ts[0]}–${S.ts[1]}`},
  close(){return Math.abs(S.ts[0]-S.ts[1])<=(pnTen(S)?5:1)},
  help:m=>m=='h9'?{t:'Pitch · High Nine',goal:'You and North play as partners. There are 25 points in every hand, and 18 of them are in two 9s. Be the first team to 52.',
	 rules:['Everyone gets nine cards. Bidding starts at the dealer’s left, from 10 up to 25, and keeps going around until three players have passed. Once you pass, you’re out of the bidding. If nobody bids, the dealer has to bid 10.','The highest bidder names trumps. Everyone else throws away the cards that aren’t trumps and draws back up to six. The bidder takes all the cards that are left and keeps the best six.','Trumps from the top: ace, king, queen, jack, off-jack (the other jack of the same color), high joker, low joker, 10, 9, off-9 (the other 9 of the same color), and on down to the 2.','The 9 and the off-9 are worth nine points each. The ace, jack, off-jack, both jokers, 10 and 2 are worth one each. That makes 25.','All the points go to the team that wins the trick, the 2 included. Lots of trumps beat a 9, so look after yours.','The bidder leads any card. After that you have to follow suit. If you can’t, play anything.','Make your bid and score everything you took. Miss it and lose the amount you bid. The other team always scores what it took.','🌙 shoots the moon: take all 25 points and win the game on the spot. Miss even one and you lose it.'],
	 ui:['The throwing away and drawing is done for you.','Trumps are tinted in your hand. The top line shows the points each team has taken this hand.','Hint suggests a bid, a suit, or a card.','The computer players each have a style: bold, steady or careful. They never look at your cards.']}
	 :m=='hp'?{t:'Pitch · 10 points',goal:'You and North play as partners. Bid on how many of the hand’s 10 points your team will take, and be the first team to 52.',
 rules:['Everyone gets nine cards. Going once around from the dealer’s left, each player bids 5 to 10 or passes. If everyone passes, the dealer has to bid 5.','The highest bidder names trumps. Everyone throws away the cards that aren’t trumps and draws back up to six. The dealer draws last and gets every trump left in the pile.','Trumps from the top: ace, king, queen, jack, off-jack (the other jack of the same color), high joker, low joker, 10, and on down to the 2.','Worth a point each: the ace, jack, off-jack, both jokers, 10 and 2. The 3 is worth three points. That makes 10.','Points go to the team that wins the trick, except the 2, which always counts for the team that played it.','The bidder leads a trump first. After that, follow suit or play a trump. If you can’t follow suit, play anything.','Make your bid and score everything you took. Miss it and lose the amount you bid. The other team always scores what it took.','If both teams reach 52 on the same hand, the bidders win.'],
 ui:['The throwing away and drawing is done for you.','Trumps are tinted in your hand. The top line shows the points each team has taken this hand.','Hint suggests a bid, a suit, or a card.','The computer players each have a style: bold, steady or careful. They never look at your cards.']}
 :{t:'Pitch · High, Low, Jack, Game',goal:'You and North play as partners. Bid on how many of the four points your team will take, and be the first team to 11.',
 rules:['Everyone gets six cards. Going once around from the dealer’s left, each player bids 2, 3 or 4, or passes. If everyone passes, the dealer has to bid 2.','The highest bidder leads, and the suit of that first card is trumps.','Follow suit or play a trump. If you can’t follow suit, play anything. The highest trump wins, otherwise the highest card of the suit led.','High: a point for the team dealt the highest trump that was in play. Low: a point for the team dealt the lowest.','Jack: a point for the team that wins the jack of trumps, if anyone had it.','Game: a point for the most in card points. A 10 counts 10, an ace 4, a king 3, a queen 2 and a jack 1. Nobody gets it on a tie.','Make your bid and score everything you took. Miss it and lose the amount you bid. The other team always scores what it took.','If both teams reach 11 on the same hand, the bidders win.'],
 ui:['Trumps are tinted in your hand once they’re set.','Hint suggests a bid or a card.','The computer players each have a style: bold, steady or careful. They never look at your cards.']}
});
