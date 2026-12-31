/* ---------- Hearts ---------- */
const HH_PASSDIR=['to West','to East','across to North',''];
const isQS=c=>c.s==0&&c.r==12,hhPts=c=>c.s==1?1:isQS(c)?13:0;
let hhTok=0;
function hhDeal(st){
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  const sp=st.mode=='hs';st.hands=[[],[],[],[]];d.forEach((c,i)=>{c.up=i%4==0;st.hands[i%4].push(c)});st.hands.forEach(h=>hsort(h));
  st.trick=[];st.won=[[],[],[],[]];st.taken=[0,0,0,0];st.broken=false;st.trickNo=0;st.sel=[];st.recv=[];st.last=[0,0,0,0];st.moon=-1;
  st.shoot=[];  st.phase=st.handNo%4==3?'play':'pass';if(st.phase=='play')hhLead(st);
  if(sp){st.dealer=st.handNo%4;st.turn=st.leader=(st.dealer+1)%4;st.bids=[null,null,null,null];st.tk=[0,0,0,0];st.phase='bid';st.blind=[false,false,false,false];st.bx=null;
    st.peek=!(st.ts&&st.ts[1]-st.ts[0]>=100);if(!st.peek)st.hands[0].forEach(c=>c.up=false)}
  if(st.mode=='ho'){
    const n=st.n=st.handNo<12?st.handNo+1:25-st.handNo;st.hands=[[],[],[],[]];
    for(let i=0;i<4*n;i++){const c=d[i];c.up=i%4==0;st.hands[i%4].push(c)}
    st.flip=st.handNo<12?d[4*n]:null;st.trump=st.flip?st.flip.s:-1;
    st.hands.forEach(h=>hsort(h));
    st.dealer=st.handNo%4;st.turn=st.leader=(st.dealer+1)%4;st.bids=[null,null,null,null];st.tk=[0,0,0,0];st.phase='bid';
  }
}
function hhLead(st){st.leader=st.turn=st.hands.findIndex(h=>h.some(c=>c.s==3&&c.r==2))}
const HH_PERS={hh:['bold','steady','careful'],h4:['bold','steady','careful'],hs:['gambler','steady','careful'],ho:['optimist','realist','pessimist']};
function hhNew(seed,mode){if(mode=='hb')return bsNew(seed);if(mode=='hr'||mode=='hq'||mode=='h5'||mode=='h6')return ruNew(seed,mode);if(mode=='hk'||mode=='hn')return caNew(seed,mode);if(mode=='hm'||mode=='hj')return smNew(seed,mode);const st={mode:mode||'hh',handNo:0,scores:[0,0,0,0],seed};pickPersonas(st,HH_PERS[st.mode]||HH_PERS.hh);if(mode=='hs'){st.ts=[0,0];st.bags=[0,0]}hhDeal(st);return st}
function hhLegal(p){
  const h=S.hands[p],t=S.trick;
  if(isOH()){if(!t.length)return h.slice();const f=h.filter(c=>c.s==t[0].c.s);return f.length?f:h.slice()}
  if(isSPD()){ // spades: follow suit if you can; spades can't be led until one has been played (unless that's all you have)
    if(!t.length){if(!S.broken){const ns=h.filter(c=>c.s!=0);if(ns.length)return ns}return h.slice()}
    const f=h.filter(c=>c.s==t[0].c.s);return f.length?f:h.slice();
  }
  if(!t.length){
    if(S.trickNo==0)return h.filter(c=>c.s==3&&c.r==2);
    if(!S.broken){const nh=h.filter(c=>c.s!=1);if(nh.length)return nh}
    return h.slice();
  }
  const f=h.filter(c=>c.s==t[0].c.s);if(f.length)return f;
  if(S.trickNo==0){const np=h.filter(c=>!hhPts(c));if(np.length)return np}
  return h.slice();
}
function hhPick(p){ // the computer players' strategy (also used for your hints)
  if(isSPD())return spadePick(p);
  if(isOH())return ohPick(p);
  const L_=hhLegal(p),h=S.hands[p],t=S.trick,cnt=s=>h.filter(c=>c.s==s).length;
  hhMoonCheck(p);
  if(S.shoot&&S.shoot[p])return hhMoonPick(p,L_);
  const stop=hhStopMoon(p,L_);if(stop)return stop;
  const qOut=!S.won.some(w=>w.some(isQS))&&!t.some(x=>isQS(x.c)),haveQ=h.some(isQS);
  const best=f=>L_.reduce((a,b)=>f(b)<f(a)?b:a);
  const pe=S.persona[p]||'steady',lowSp=h.filter(c=>c.s==0&&hv(c)<12),bigSp=h.filter(c=>c.s==0&&hv(c)>12);
  if(!t.length){
    // hunting the queen: keep leading spades under the queen, the jack and ten first, so the low ones are left to lead again later
    const hunt=!haveQ&&qOut&&lowSp.length&&(pe=='bold'?(!bigSp.length||lowSp.length>=3):pe=='steady'?lowSp.length>=2&&(!bigSp.length||lowSp.length>=4):lowSp.length>=3&&!bigSp.length);
    if(hunt&&L_.some(c=>c.s==0))return lowSp.reduce((a,c)=>hv(c)>hv(a)?c:a);
    // lead the card most likely to lose the trick: lots of higher cards still out, counting only what has been seen
    const seen=new Set([...h,...S.won.flat(),...t.map(x=>x.c)].map(c=>c.id));
    const out=c=>{let n=0;for(let r=1;r<=13;r++){const id=c.s*13+r-1,v=r==1?14:r;if(v>hv(c)&&!seen.has(id))n++}return n};
    return best(c=>{const o=out(c);let v=-o*3+hv(c)*.5;
      if(o==0)v+=50;                                   // would surely win the trick
      if(isQS(c))v+=100;
      if(c.s==0&&!haveQ&&qOut)v+=hv(c)>12?60:-4;       // flush the queen out with low spades, never with the ace or king
      if(c.s==0&&haveQ&&!isQS(c))v+=14;                // keep spades back to guard the queen
      return v});
  }
  const ls=t[0].c.s;
  if(L_[0].s==ls&&L_.every(c=>c.s==ls)){
    if(hhFree(p,ls)){const big=L_.filter(c=>!isQS(c));if(big.length)return big.reduce((a,b)=>hv(b)>hv(a)?b:a)} // it can't cost anything, so get rid of the biggest
    const win=Math.max(...t.filter(x=>x.c.s==ls).map(x=>hv(x.c))),under=L_.filter(c=>hv(c)<win);
    if(under.length)return under.reduce((a,b)=>hv(b)>hv(a)?b:a);
    const safe=L_.filter(c=>!isQS(c)),pool=safe.length?safe:L_;
    return t.length==3?pool.reduce((a,b)=>hv(b)>hv(a)?b:a):pool.reduce((a,b)=>hv(b)<hv(a)?b:a);
  }
  return best(c=>-(isQS(c)?1000:c.s==1?200+hv(c):c.s==0&&hv(c)>12&&qOut?150+hv(c):hv(c)+(6-cnt(c.s))*3));
}
// is winning this trick free, or nearly? Nobody can put points on the first trick, and the first time a suit goes around everybody almost surely has one
function hhFree(p,s){const t=S.trick;if(s==1||t.some(x=>hhPts(x.c)))return false;if(!S.trickNo)return true;
  const past=S.won.flat(),mine=S.hands[p];if(s==0&&t.length<3&&!mine.concat(past).some(isQS))return false; // the queen could still land on it
  if(t.length==3)return S.trickNo<7; // going last, with nothing on it: free, but later on it's a bad time to have to lead
  return !past.some(c=>c.s==s)&&13-mine.filter(c=>c.s==s).length-t.length>=7}
function hhMoonCheck(p){ // decide (once per hand) whether to go for all 26, and give up as soon as anyone else takes a point
  S.shoot=S.shoot||[];
  if(S.shoot[p]&&S.taken.some((v,q)=>q!=p&&v>0))S.shoot[p]=false;
  if(p==0)return;
  if(S.shoot[p]===false){ // already said no: look again mid-hand if every point so far is yours and your cards now run the table
    const pe=S.persona[p]||'steady',mine=S.taken[p],tot=S.taken.reduce((a,v)=>a+v,0);
    if(mine==tot&&mine>=(pe=='bold'?2:pe=='steady'?5:13)&&S.trickNo>=3&&S.trickNo<=10){
      const h=S.hands[p],seen=new Set([...h,...S.won.flat(),...S.trick.map(x=>x.c)].map(c=>c.id));
      const boss=h.filter(c=>{for(let r=1;r<=13;r++){const v=r==1?14:r;if(v>hv(c)&&!seen.has(c.s*13+r-1))return false}return true}).length;
      if(boss/h.length>=(pe=='bold'?.55:pe=='steady'?.7:.85))S.shoot[p]=true}
    return}
  if(S.shoot[p]!=null)return;
  const h=S.hands[p],hv2=c=>hv(c),H=h.filter(c=>c.s==1),hiH=H.filter(c=>hv2(c)>=11).length,aces=h.filter(c=>c.s!=1&&hv2(c)==14).length,kings=h.filter(c=>c.s!=1&&hv2(c)==13).length;
  const qs=h.some(isQS)?2:h.some(c=>c.s==0&&hv2(c)>=13)&&h.filter(c=>c.s==0).length>=4?1:0;
  const power=hiH*2+(H.length>=6?2:H.length>=4?1:0)+aces*1.5+kings*.6+qs;
  const pe=S.persona[p]||'steady';let bar=pe=='bold'?8:pe=='careful'?11:9.5;
  // the score: a moon gives everyone else 26. Great if that ends the game with you lowest; desperate when you're far behind
  const me=S.scores[p],others=S.scores.filter((v,q)=>q!=p),after=others.map(v=>v+26),end=S.mode=='h4'?S.handNo>=3:Math.max(...after)>=100;
  if(end&&after.every(v=>v>me))bar-=3;
  if(end&&!after.every(v=>v>me))bar+=6;
  if(me>=75&&me>Math.min(...others))bar-=2;
  S.shoot[p]=power>=bar&&S.trickNo<=1;
}
function hhMoonPick(p,L_){ // trying to take every trick
  const t=S.trick,hi=a=>a.reduce((x,y)=>hv(y)>hv(x)?y:x),lo=a=>a.reduce((x,y)=>hv(y)<hv(x)?y:x);
  if(!t.length){ // lead the sure winners first (pulling out everyone's cards), then the hearts
    const seen=new Set([...S.hands[p],...S.won.flat()].map(c=>c.id)),boss=c=>{for(let r=1;r<=13;r++){const v=r==1?14:r;if(v>hv(c)&&!seen.has(c.s*13+r-1))return false}return true};
    const sure=L_.filter(boss),nh=sure.filter(c=>c.s!=1);if(nh.length)return hi(nh);if(sure.length)return hi(sure);
    const hearts=L_.filter(c=>c.s==1);return hi(hearts.length&&S.broken?hearts:L_)}
  const ls=t[0].c.s,fol=L_.filter(c=>c.s==ls);
  if(fol.length)return hi(fol);
  const keep=L_.filter(c=>c.s!=1&&!isQS(c));return lo(keep.length?keep:L_); // void: throw away junk, never the points you want
}
function hhStopMoon(p,L_){ // one player has every point so far: make sure somebody else takes at least one
  const pts=S.taken.reduce((a,b)=>a+b,0),q=S.taken.findIndex(v=>v>0),pe=S.persona[p]||'steady';
  if(q<0||q==p||S.taken[q]!=pts||pts<(pe=='careful'?3:pe=='steady'?5:7)||S.trickNo<2)return null;
  const h=S.hands[p],t=S.trick,seen=new Set([...h,...S.won.flat(),...t.map(x=>x.c)].map(c=>c.id));
  const boss=c=>{for(let r=1;r<=13;r++){const v=r==1?14:r;if(v>hv(c)&&!seen.has(c.s*13+r-1))return false}return true};
  const hi=a=>a.reduce((x,y)=>hv(y)>hv(x)?y:x),lo=a=>a.reduce((x,y)=>hv(y)<hv(x)?y:x);
  if(!t.length){const sure=L_.filter(c=>c.s==1&&boss(c));return sure.length?lo(sure):null} // a heart nobody can beat takes a point for you
  const ls=t[0].c.s;let w=t[0];t.forEach(x=>{if(x.c.s==ls&&hv(x.c)>hv(w.c))w=x});
  const qIn=t.some(x=>x.p==q),fol=L_.filter(c=>c.s==ls);
  if(fol.length){
    if(w.p!=q)return null;
    const beat=fol.filter(c=>hv(c)>hv(w.c));
    if(beat.length&&(t.some(x=>hhPts(x.c))||t.length==3||fol.some(c=>c.s==1)))return lo(beat);
    return null}
  // you can't follow: points go to anyone but the shooter, and nothing goes to the shooter
  const pc=L_.filter(c=>hhPts(c)),junk=L_.filter(c=>!hhPts(c));
  if(w.p!=q&&qIn&&pc.length)return pc.some(isQS)?pc.find(isQS):hi(pc);
  if(junk.length)return hi(junk);
  return null;
}
function hhPassPick(p){
  const h=S.hands[p].slice(),sp=h.filter(c=>c.s==0).length,cnt=s=>h.filter(c=>c.s==s).length,hasQ=h.some(isQS);
  const sc=c=>isQS(c)?(sp<=4?100:5):c.s==0&&hv(c)>12?(hasQ?12:sp<=3?90:20):c.s==1?hv(c)*2+10:hv(c)+(5-cnt(c.s))*3;
  return h.sort((a,b)=>sc(b)-sc(a)).slice(0,3);
}
function hhLater(f,ms){if(netHL)return netHL.later(f,ms);const tok=hhTok;setTimeout(()=>{if(tok==hhTok&&S&&(isHH()||isPK()))f()},ms)}
function hhCanClaim(p){ // the leader wins every trick if, in each suit they hold, nobody else has a higher card
  const h=S.hands[p];if(!h.length)return false;
  return h.every(c=>S.hands.every((o,q)=>q==p||!o.some(x=>x.s==c.s&&hv(x)>hv(c))));
}
function hhAutoFinish(claim){ // the rest of the hand can't change the score, so finish it at once
  const p=S.leader;
  if(claim)S.taken[p]+=S.hands.flat().reduce((a,c)=>a+hhPts(c),0);
  S.hands.forEach(h=>{h.forEach(c=>{c.up=false;S.won[p].push(c)});h.length=0});
  S.trickNo=13;S.phase='auto';render();save();
  const e=document.createElement('div');e.className='spop pass';e.style.animationDuration='2.4s';
  e.innerHTML=claim?`<b>${p?SEAT[p]+' claims':'You claim'} the rest</b><span>${p?'Their':'Your'} cards win every trick left</span>`:'<b>Hand over</b><span>No points left to take</span>';
  e.style.left=(L.cx||board.clientWidth/2)+'px';e.style.top=(L.cy||board.clientHeight/2)+'px';
  board.appendChild(e);setTimeout(()=>e.remove(),2500);
  hhLater(hhEndHand,1800);
}
function hhKick(){
  if(S&&S.net)return;
  if(S.phase=='auto')return hhLater(hhEndHand,600);
  if(S.phase=='collect')return hhLater(hhCollect,900);
  if(S.phase=='done'||S.phase=='over')return hhLater(hhShowEnd,300);
  if(S.phase=='bx')return hhLater(spadeBxStep,600);
  if(S.phase=='bid'&&isSPD()&&!S.peek)return; // waiting on your blind nil choice
  if(S.phase=='bid'&&S.turn==0&&S.preBlind){S.preBlind=false;return spadeBid(0,0,true)}
  if(S.phase=='bid'&&S.turn!=0){const t=S.turn;return hhLater(()=>{if(S.phase=='bid'&&S.turn==t){if(isSPD()&&spadeBlindAI(t))return spadeBid(t,0,true);spadeBid(t,isOH()?ohBidPick(t):spadeBidPick(t))}},700)}
  if(S.phase=='play'&&S.turn!=0){const t=S.turn,k=S.trickNo*4+S.trick.length;hhLater(()=>{if(S.phase=='play'&&S.turn==t&&S.trickNo*4+S.trick.length==k)hhPlay(t,hhPick(t))},600)}
}
// hearts breaking sounds like glass, and the queen of spades gets a sad trombone
const hhSound=(st,c)=>{if(isQS(c))tvSound('sad');else if(c.s==1&&!st.broken)tvSound('glass')};
function hhPlay(p,c){
  const h=S.hands[p];h.splice(h.findIndex(x=>x.id==c.id),1);c.up=true;S.trick.push({p,c});if(p==0)S.recv=[];
  if(!isSPD()&&!isOH())hhSound(S,c);if(c.s==(isSPD()?0:1))S.broken=true;
  if(S.trick.length==4){S.phase='collect';render();save();hhLater(hhCollect,1100)}
  else{S.turn=(p+1)%4;render();save();hhKick()}
}
function hhCollect(){
  if(S.phase!='collect')return;
  const ls=S.trick[0].c.s;let w=S.trick[0];S.trick.forEach(x=>{if(isSPD()?spadeBeats(x.c,w.c):isOH()?ohBeats(x.c,w.c):x.c.s==ls&&hv(x.c)>hv(w.c))w=x});
  if(isSPD()||isOH()){S.tk[w.p]++;S.trick.forEach(x=>{x.c.up=false;S.won[w.p].push(x.c)});S.trick=[];S.trickNo++;S.leader=S.turn=w.p;if(S.trickNo==(isOH()?S.n:13))return hhEndHand();S.phase='play';render();save();hhKick();return}
  S.taken[w.p]+=S.trick.reduce((a,x)=>a+hhPts(x.c),0);S.trick.forEach(x=>{x.c.up=false;S.won[w.p].push(x.c)});
  S.trick=[];S.trickNo++;S.leader=S.turn=w.p;
  if(S.trickNo==13)return hhEndHand();
  if(S.hands.every(h=>!h.some(c=>hhPts(c))))return hhAutoFinish(false);
  if(hhCanClaim(S.leader))return hhAutoFinish(true);
  S.phase='play';render();save();hhKick();
}
function hhEndHand(){
  if(isSPD())return spadeEndHand();
  if(isOH())return ohEndHand();
  const moon=S.taken.indexOf(26),add=moon>=0?S.taken.map((v,i)=>i==moon?0:26):S.taken.slice();
  S.last=add;S.moon=moon;S.scores=S.scores.map((v,i)=>v+add[i]);
  S.hx=(S.hx||[]).concat([{p:add[0],moon:moon==0?'me':moon>0?'other':null,q:S.won[0].some(isQS)}]);if(S.scores[0]>Math.min(...S.scores))S.trail=1;
  const over=S.mode=='h4'?S.handNo>=3:Math.max(...S.scores)>=100;S.phase=over?'over':'done';
  if(over){won=true;stopTimer();D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(S.scores[0]==Math.min(...S.scores))D.wins[S.mode]=(D.wins[S.mode]||0)+1}
  render();save();
  if(over&&S.scores[0]==Math.min(...S.scores))celebrate('confetti',hhShowEnd);else hhLater(hhShowEnd,700);
}
function hhShowEnd(){
  if(S.phase!='done'&&S.phase!='over')return;
  if(isSPD())return spadeShowEnd();
  if(isOH())return ohShowEnd();
  if(S.phase=='over'&&S.daily)return dailyFinish(S.scores[0]==Math.min(...S.scores));
  const over=S.phase=='over',lo=Math.min(...S.scores);
  $('wttl').textContent=over?(S.scores[0]==lo?'You win!':SEAT[S.scores.indexOf(lo)]+' wins'):`Hand ${S.handNo+1} done`;
  $('wtxt').innerHTML=(S.moon>=0?`<p><b>${SEAT[S.moon]} shot the moon!</b> Everyone else takes 26.</p>`:'')+
    '<table class="sc"><tr><th></th><th>This hand</th><th>Total</th></tr>'+SEAT.map((n,i)=>`<tr${i==0?' class="me"':''}><td>${n}</td><td>${S.last[i]}</td><td>${S.scores[i]}</td></tr>`).join('')+'</table>'+
    (over?`<p>Lowest score wins. Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`:S.mode=='h4'?`<p>${3-S.handNo} hand${S.handNo==2?'':'s'} left. Lowest score after 4 hands wins.</p>`:'<p>The game ends when someone reaches 100.</p>');
  $('bAgain').textContent=over?'New game':'Next hand';$('bRetry').hidden=true;$('win').hidden=false;
}
function hhNextHand(){S.handNo++;hhDeal(S);if(isSPD()||isOH())stopTimer();$('win').hidden=true;paintFaces();render();save();hhKick()}
function hhDoPass(){
  if(S.net){if(S.phase=='pass'&&S.sel.length==3)netCardsSend({type:'answer',vals:{sel:S.sel.map(String)}});return}
  if(S.phase!='pass'||S.sel.length!=3)return;
  const d=[1,3,2][S.handNo%4],give=[S.sel.map(id=>S.hands[0].find(c=>c.id==id))];
  for(let p=1;p<4;p++)give.push(hhPassPick(p));
  give.forEach((g,p)=>g.forEach(c=>S.hands[p].splice(S.hands[p].indexOf(c),1)));
  S.recv=[];give.forEach((g,p)=>{const q=(p+d)%4;g.forEach(c=>{c.up=q==0;S.hands[q].push(c);if(q==0)S.recv.push(c.id)})});
  S.hands.forEach(h=>hsort(h));S.sel=[];S.phase='play';hhLead(S);touched=true;startTimer();render();save();hhKick();
}
function hhTap(e){
  if(S.net){const ce=e.target.closest('.card');if(!ce)return;const id=+ce.dataset.id,c=S.hands[0].find(x=>x.id==id);if(!c)return;
    if(S.phase=='pass'){const i=S.sel.indexOf(id);if(i>=0)S.sel.splice(i,1);else{if(S.sel.length>=3)S.sel.shift();S.sel.push(id)}return render()}
    if(S.phase=='bx'){S.sel=S.sel[0]==id?[]:[id];return render()}
    if(S.phase!='play'||S.turn!=0)return;
    if(!hhLegal(0).some(x=>x.id==id)){shake([id]);const t=S.trick;return toast(isSPD()?(t.length?'You have to follow suit':'Spades haven’t been broken yet'):t.length?(S.hands[0].some(x=>x.s==t[0].c.s)?'You have to follow suit':'No points on the first trick'):S.trickNo==0?'The 2 of clubs leads the first trick':'Hearts haven’t been broken yet')}
    return netCardsSend({type:'answer',vals:{sel:[String(id)]}})}
  if(S.phase=='done'||S.phase=='over')return hhShowEnd();
  const ce=e.target.closest('.card');if(!ce)return;
  const id=+ce.dataset.id,c=S.hands[0].find(x=>x.id==id);if(!c)return;
  if(S.phase=='pass'){const i=S.sel.indexOf(id);if(i>=0)S.sel.splice(i,1);else{if(S.sel.length>=3)S.sel.shift();S.sel.push(id)}render();save(false);return}
  if(S.phase=='bx'){if(!c.up)return;S.sel=S.sel[0]==id?[]:[id];render();save(false);return}
  if(S.phase!='play'||S.turn!=0)return;
  if(!hhLegal(0).some(x=>x.id==id)){
    const t=S.trick;shake([id]);
    if(isSPD()){toast(t.length?'You have to follow suit':'Spades haven’t been broken yet');return}
    if(isOH()){toast('You have to follow suit');return}
    toast(t.length?(S.hands[0].some(x=>x.s==t[0].c.s)?'You have to follow suit':'No points on the first trick'):S.trickNo==0?'The 2 of clubs leads the first trick':'Hearts haven’t been broken yet');return;
  }
  touched=true;startTimer();hhPlay(0,c);
}
function hhHint(){
  clearHints();let ids=[];
  if(S.phase=='bid'){if(S.turn==0)return toast('Suggested bid: '+(isOH()?ohBidPick(0):spadeBidPick(0)||'Nil'));return toast('Wait for your turn')}
  if(S.phase=='pass')ids=hhPassPick(0).map(c=>c.id);
  else if(S.phase=='play'&&S.turn==0)ids=[hhPick(0).id];
  else return toast('Wait for your turn');
  ids.forEach(id=>els[id].classList.add('hint'));
}
/* the mark in the middle of the table: a heart, a spade, or for Oh Hell the trump suit with the swearing inside it (the whole speech bubble when there's no trump) */
const HH_TSUIT=[ // by suit: shape, and the height its lettering sits at
  ['<path d="M50 5C54 18 95 40 95 61 95 73 85 81 74 81 66 81 59 78 54 72 55 83 59 91 67 95H33C41 91 45 83 46 72 41 78 34 81 26 81 15 81 5 73 5 61 5 40 46 18 50 5Z"/>',59],
  ['<path d="M50 93C20 68 5 51 5 32 5 17 16 8 29 8 38 8 46 13 50 22 54 13 62 8 71 8 84 8 95 17 95 32 95 51 80 68 50 93Z"/>',38],
  ['<path d="M50 3Q66 29 90 50 66 71 50 97 34 71 10 50 34 29 50 3Z"/>',50],
  ['<circle cx="50" cy="27" r="22"/><circle cx="27" cy="59" r="22"/><circle cx="73" cy="59" r="22"/><path d="M40 40H60L56 66Q57 88 67 95H33Q43 88 44 66Z"/>',58]];
function hhLogo(){
  if(isBS()){const e=L.logo;if(e.dataset.k=='bs')return;e.dataset.k='bs';const z=Math.min(L.cw*3.4,L.yb*.5);e.style.cssText=`width:${z}px;height:${z}px;left:${L.cx-z/2}px;top:${L.cy-z*.55}px`;e.innerHTML='<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><g><path d=\"M20 82c-9 0-13-9-6-14-3-7 3-13 10-12 0-8 8-13 16-10 2-9 13-12 19-5 4-6 14-3 13 5 8 0 12 9 6 14 7 4 5 14-4 15H22Z\" fill=\"#7a4a24\"/><path d=\"M26 68c10 4 38 4 48 0M30 54c8 3 30 3 38 0\" stroke=\"#5c3518\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"40\" cy=\"62\" rx=\"6\" ry=\"7\" fill=\"#fff\"/><ellipse cx=\"60\" cy=\"62\" rx=\"6\" ry=\"7\" fill=\"#fff\"/><circle cx=\"41\" cy=\"63\" r=\"3\" fill=\"#16181d\"/><circle cx=\"59\" cy=\"63\" r=\"3\" fill=\"#16181d\"/><path d=\"M40 72q10 8 20 0\" stroke=\"#16181d\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M52 18c4 2 2 6-1 7\" stroke=\"#7a4a24\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/></g></svg>';return}
  const s=isOH()?S.trump:isSPD()?0:1,k=(isOH()?'o':'')+s,e=L.logo;if(e.dataset.k==k)return;e.dataset.k=k;
  const z=Math.min(L.cw*4.2,Math.max(L.cw*3,L.yb*.6)),word=(y,f,w,c)=>`<text x="50" y="${y+f*.35}" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${c}">#@$%!</text>`;
  const my=s>=0&&isOH()?HH_TSUIT[s][1]:50; // what sits at the exact centre, in the gap between the four played cards
  e.style.cssText=`width:${z}px;height:${z}px;left:${L.cx-z/2}px;top:${L.cy-z*my/100}px`;
  e.innerHTML='<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">'+(s<0?'<path d="M8 31H92a7 7 0 0 1 7 7V65a7 7 0 0 1-7 7H40L24 89V72H8a7 7 0 0 1-7-7V38a7 7 0 0 1 7-7Z" fill="#fff"/>'+word(51,36,84,'#c8102e')
    :`<g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2">${HH_TSUIT[s][0]}</g><g fill="${s==1||s==2?'#ff1f3d':'#16181d'}">${HH_TSUIT[s][0]}</g>`+(isOH()?word(my,[27,30,25,27][s],[66,70,58,66][s],'#fff'):''))+'</svg>';
}
function hhLayout(){
  slots.forEach(e=>e.remove());slots=[];
  const BW=board.clientWidth,BH=board.clientHeight,W=Math.min(BW,560);
  const cw=Math.floor(Math.min(86,(W-16)/5.4,BH*.3/1.42)),ch=Math.round(cw*1.42),sp=(W-16-cw)/6;
  const yb=BH-8-ch,ya=yb-ch*.5,cy=Math.max(ch*1.35,(ya-28)/2+ch*.15),cx=BW/2;
  L={hh:true,cw,ch,sp,BW,BH,ya,yb,cx,cy,n:0,g:0,ox:0,top:0,ty:0};
  board.style.setProperty('--cw',cw+'px');board.style.setProperty('--ch',ch+'px');
  const pos=[`left:12px;top:${ya-36}px`,`left:8px;top:${cy-ch*.5-6}px`,cy-ch*1.2<ch*.28+38?`left:${cx+cw*.6}px;top:${ch*.28+8}px`:`left:50%;transform:translateX(-50%);top:${ch*.28+8}px`,`right:8px;top:${cy-ch*.5-6}px`];
  if(!gm().ownOrder)hsort(S.hands[0]);
  L.lab=pos.map((css,p)=>{const e=document.createElement('div');e.className=p%2?'seat two':'seat'; // West and East sit on two lines, clear of North's card
    e.style.cssText=css;board.appendChild(e);slots.push(e);return e});
  L.logo=document.createElement('div');L.logo.className='tlogo';board.appendChild(L.logo);slots.push(L.logo);
  L.msg=document.createElement('div');L.msg.className='hmsg';L.msg.style.left=cx+'px';L.msg.style.top=cy+'px';board.appendChild(L.msg);slots.push(L.msg);
  L.msg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(gm().msgClick)return gm().msgClick(b);if(b.dataset.a=='blind')return spadePeek(true);if(b.dataset.a=='peek')return spadePeek(false);if(b.dataset.a=='bx')return spadeBxMine();if(b.dataset.b!=null)return spadeBid(0,+b.dataset.b);hhDoPass()});
  paintFaces();
}
function hhRender(){
  const {cw,ch,sp,BW,BH,ya,yb,cx,cy}=L;
  const seat=[[cx-cw/2,BH+ch],[-cw*.72,cy-ch*.5],[cx-cw/2,-ch*.72],[BW-cw*.28,cy-ch*.5]];
  const spot=[[cx-cw/2,cy+ch*.2],[cx-cw*1.5,cy-ch*.5],[cx-cw/2,cy-ch*1.2],[cx+cw*.5,cy-ch*.5]];
  hhLogo();
  els.forEach((e,id)=>{e.classList.remove('dim');e.classList.toggle('tr',id<52&&(isOH()&&S.trump>=0&&Math.floor(id/13)==S.trump||isSPD()&&Math.floor(id/13)==0))});
  for(let p=1;p<4;p++)S.hands[p].forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,''));
  S.won.forEach((w,p)=>w.forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,'')));
  S.trick.forEach((x,i)=>put(x.c,spot[x.p][0],spot[x.p][1],200+i,'full'));
  const h=S.hands[0],n=h.length,r1=n>7?Math.ceil(n/2):0,legal=S.phase=='play'&&S.turn==0?new Set(hhLegal(0).map(c=>c.id)):null;
  h.forEach((c,i)=>{
    const row2=i>=r1,k=row2?i-r1:i,cnt=row2?n-r1:r1,x=cx-((cnt-1)*sp+cw)/2+k*sp;
    const y=(row2?yb:ya)-(S.sel.includes(c.id)||S.recv.includes(c.id)?ch*.22:0);
    put(c,x,y,(row2?60:20)+k,'');
    if(legal&&!legal.has(c.id))els[c.id].classList.add('dim');
  });
  if(isOH())L.lab.forEach((e,p)=>{e.textContent=`${SEAT[p]}${p==S.dealer?' (D)':''} · ${S.scores[p]}${p%2?'\n':' · '}${S.bids[p]==null?'bid –':'bid '+S.bids[p]} · won ${S.tk[p]}`;e.classList.toggle('pts',S.bids[p]!=null&&S.tk[p]==S.bids[p]&&(S.bids[p]>0||S.phase=='done'||S.phase=='over'))});
  else if(isSPD())L.lab.forEach((e,p)=>{e.textContent=`${SEAT[p]}${p%2?'\n':' · '}${S.bids[p]==null?'bid –':S.bids[p]===0?(S.blind&&S.blind[p]?'Blind nil':'Nil'):'bid '+S.bids[p]} · won ${S.tk[p]}`;e.classList.toggle('pts',S.bids[p]!=null&&(S.bids[p]===0?S.tk[p]>0:S.tk[p]>=S.bids[p]))});
  else L.lab.forEach((e,p)=>{e.textContent=`${SEAT[p]} · ${S.scores[p]}${S.taken[p]?` (+${S.taken[p]})`:''}`;e.classList.toggle('pts',S.taken[p]>0)});
  L.lab.forEach((e,p)=>{e.classList.toggle('on',(S.phase=='play'||S.phase=='collect')&&S.turn==p&&S.trick.length<4)});
  if(S.phase=='bid'&&isSPD()&&!S.peek){L.msg.hidden=false;L.msg.classList.add('bid');
    L.msg.innerHTML=`<span>Your team is behind by ${S.ts[1]-S.ts[0]}. Bid <b>blind nil</b> before looking at your cards? It’s +200 if you take no tricks, −200 if you take any, and you and North trade one card.</span><div class="bids" style="grid-template-columns:1fr 1fr"><button data-a="blind">Blind nil</button><button data-a="peek">Look at my cards</button></div>`}
  else if(S.phase=='bx'&&S.bx&&S.bx[0]){L.msg.hidden=false;L.msg.classList.add('bid');const x=S.bx[0],q=(x.b+2)%4,giver=x.step=='give'?x.b:q;
    L.msg.innerHTML=giver==0?`<span>${x.step=='give'?'Pick a card to pass to North (usually your highest)':`North bid blind nil. Pick a card to pass back (usually a low one)`}</span><button data-a="bx" ${S.sel.length==1?'':'disabled'}>${S.sel.length==1?'Pass this card':'Tap a card'}</button>`:`<span>${SEAT[x.b]} bid blind nil · trading a card with ${q==0?'you':SEAT[q]}…</span>`}
  else if(S.phase=='bid'){L.msg.hidden=false;L.msg.classList.add('bid');
    L.msg.innerHTML=isOH()?(S.turn==0?`<span>Your bid · ${S.trump<0?'no trump':SU[S.trump]+' trump'}${S.dealer==0?` · you can’t bid ${ohHook()}`:''}</span><div class="bids">${[...Array(S.n+1).keys()].map(b=>`<button data-b="${b}" ${S.dealer==0&&b==ohHook()?'disabled':''}>${b}</button>`).join('')}</div>`:`<span>${SEAT[S.turn]} is bidding…</span>`):S.turn==0?`<span>Your bid · ${S.bids[2]==null?'North hasn’t bid yet':'North bid '+(S.bids[2]||'Nil')}</span><div class="bids">${[...Array(14).keys()].map(b=>`<button data-b="${b}">${b||'Nil'}</button>`).join('')}</div>`:`<span>${SEAT[S.turn]} is bidding…</span>`}
  else if(S.phase=='pass'){L.msg.classList.remove('bid');L.msg.hidden=false;L.msg.innerHTML=`<span>Pick 3 cards to pass ${HH_PASSDIR[S.handNo%4]}</span><button ${S.sel.length==3?'':'disabled'}>Pass ${S.sel.length}/3</button>`}
  else L.msg.hidden=true;
}


addGame({
  id:'hearts',name:'Hearts',cat:'Against the computer',
  modes:{hh:["Hearts · To 100","To 100"],h4:["Hearts · 4 hands","4 hands"]},
  svg:'<svg viewBox="0 0 44 44"><rect x="10" y="5" width="24" height="34" rx="4" fill="#fff"/><text x="22" y="31" font-size="20" text-anchor="middle" fill="#c8102e">♥︎</text></svg>',
  plainSave:true, // jokers don't survive the one-character card packing
  deal(mode,num){return hhNew(undefined,mode);},
  daily(mode,{seed,rnd,dn}){return hhNew(seed,mode);},
  layout(){hhLayout()},
  render(){hhRender();},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`Hand ${S.handNo+1}${S.mode=='h4'?' of 4':''} · ${fmt(secs)}`;},
  piles(a){if(S.pile)a.push({t:'pile',p:S.pile});S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'trick',p:S.trick.map(x=>x.c)});S.won.forEach((p,i)=>a.push({t:'won',i,p}));return a},
  kick(){hhKick()},
  clockOn(){return S.handNo||S.trickNo;},
  tap(e){clearHints();hhTap(e)},
  hint(){hhHint()},
  again(){if(S.phase!='done')return false;hhNextHand();return true;},
  busy(){return S.phase!='over'&&(S.handNo>0||S.trickNo>0||S.trick.length>0);},
  begun(x){return x.phase!='over'&&(x.handNo>0||x.trickNo>0||(x.trick||[]).length>0||!!(x.bids&&x.bids[0]!=null));},
  points({win,t,par}){return Math.max(0,Math.round(1000-8*S.scores[0]+(win?150:0)));},
  line({win,nm,p,t}){return `Hearts${p} · ${win?'won':'lost'} with ${S.scores[0]} (W ${S.scores[1]}, N ${S.scores[2]}, E ${S.scores[3]})`;},
  pic({win,t}){const h=S.hx||[],rank=S.scores.filter(v=>v<S.scores[0]).length;return h.map(x=>x.moon=='me'?'🌙':x.q?`${x.p}(Q♠️)`:x.p).join(' · ')+'  '+['🥇','🥈','🥉','4️⃣'][rank]},
  mini({win}){const rank=S.scores.filter(v=>v<S.scores[0]).length;return `${['🥇','🥈','🥉','4️⃣'][rank]} ${S.scores[0]} pts${(S.hx||[]).some(x=>x.moon=='me')?' 🌙':''}`},
  close(){return false;},
  help:m=>({t:'Hearts',goal:m=='h4'?'Take as few points as you can over four hands.':'Take as few points as you can. The game ends when someone reaches 100; the lowest score wins.',
 rules:['Each heart is 1 point and the Q♠ is 13.','Before each hand, pass three cards: to West, then East, then across to North, then no passing.','The 2♣ leads the first trick. Follow suit if you can; otherwise play anything.','No points can be played on the first trick.','Hearts can’t be led until a heart has been played on another suit.','The highest card of the suit led takes the trick and leads next.','Take all 26 points (shoot the moon) and everyone else gets 26 instead.','The computer players each get a style every game (bold, steady or careful). They go for the moon when their hand and the scores make it worth it (sometimes partway through a hand, when everything is falling their way). They watch for someone else’s moon and take a point, or give one away, to stop it, and they hunt for the queen by leading spades under it, the jack and ten first.'],
 ui:['Tap three cards and then Pass to pass them.','Tap a card to play it. Cards you can’t play shake and say why.','A player’s name turns gold when they’ve taken points this hand.','Claim the rest appears when your cards are sure to win every trick left; the hand also finishes on its own once no points are left.']})
});
