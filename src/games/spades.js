/* ---------- Spades (runs on the Hearts table): you and North against West and East ---------- */
const spadeBeats=(a,b)=>a.s==b.s?hv(a)>hv(b):a.s==0; // does card a beat the card b that is winning the trick
function spadeBlindOK(p){const tm=p%2;return S.ts[1-tm]-S.ts[tm]>=100&&!S.blind[(p+2)%4]&&S.bids[(p+2)%4]!==0}
function spadeBlindAI(p){ // decided from the scores alone: the computer never looks at its cards first
  if(!spadeBlindOK(p))return false;const tm=p%2,gap=S.ts[1-tm]-S.ts[tm],danger=S.ts[1-tm]>=400;
  const pe=S.persona[p],base=pe=='gambler'?.55:pe=='steady'?.25:.1;
  const R_=prng((S.seed||7)+S.handNo*131+p*17);return R_()<base+(gap>=200?.2:0)+(danger?.2:0);
}
function spadePeek(blind){ // you decide on blind nil, then see your cards
  if(S.net)return netCardsSend({type:blind?'blind':'look'});
  if(S.peek)return;S.peek=true;S.hands[0].forEach(c=>c.up=true);touched=true;
  if(blind){S.blind[0]=true;S.preBlind=true}
  render();save();hhKick();
}
function spadeBid(p,b,blind){
  if(S.net){if(p==0&&S.phase=='bid'&&S.turn==0)netCardsSend({type:'answer',vals:{bid:b}});return}
  if(S.phase!='bid'||S.turn!=p)return;
  if(blind)S.blind[p]=true;
  if(isOH()&&p==S.dealer&&b==ohHook())return p==0&&toast(`As dealer, you can’t bid ${b}: the bids can’t add up to ${S.n}`);
  S.bids[p]=b;S.turn=(p+1)%4;if(p==0)touched=true;
  if(S.bids.every(x=>x!=null)){
    L.msg&&L.msg.classList.remove('bid');
    const bx=isSPD()?[0,1,2,3].filter(q=>S.blind[q]):[];
    if(isSPD()&&bx.length){S.phase='bx';S.bx=bx.map(q=>({b:q,step:'give'}));S.sel=[]}
    else{S.phase='play';S.turn=S.leader=(S.dealer+1)%4;startTimer()}
  }
  render();save();hhKick();
}
/* blind nil: the bidder passes one card to their partner, who passes one back */
function spadeGiveCard(from,to,c){const h=S.hands[from];h.splice(h.findIndex(x=>x.id==c.id),1);c.up=to==0;S.hands[to].push(c);hsort(S.hands[to],true);S.got=S.got||{};S.got[to]=c.id}
function spadeBxStep(){
  const x=S.bx&&S.bx[0];if(!x){S.bx=null;S.phase='play';S.turn=S.leader=(S.dealer+1)%4;startTimer();render();save();return hhKick()}
  const q=(x.b+2)%4,giver=x.step=='give'?x.b:q,taker=x.step=='give'?q:x.b;
  if(giver==0)return render(); // waiting for you to pick a card
  const h=S.hands[giver],c=x.step=='give'?h.reduce((a,b)=>(b.s==0)-(a.s==0)||hv(b)-hv(a)>0?b:a):h.reduce((a,b)=>(b.s==0)-(a.s==0)||hv(b)-hv(a)<0?b:a); // blind nil gives its biggest card, partner returns its smallest
  spadeGiveCard(giver,taker,c);
  if(taker==0)toast(`${SEAT[giver]} passed you the ${RK[c.r]}${SU[c.s]}`);
  if(x.step=='give')x.step='ret';else S.bx.shift();
  if(!S.bx.length)return spadeBxStep();
  render();save();hhLater(spadeBxStep,900);
}
function spadeBxMine(){
  if(S.net){if(S.sel.length==1)netCardsSend({type:'answer',vals:{sel:[String(S.sel[0])]}});return}
  const x=S.bx&&S.bx[0];if(!x||S.sel.length!=1)return;const q=(x.b+2)%4,c=S.hands[0].find(y=>y.id==S.sel[0]);
  spadeGiveCard(0,x.step=='give'?q:x.b,c);S.sel=[];if(x.step=='give')x.step='ret';else S.bx.shift();if(!S.bx.length)return spadeBxStep();render();save();hhLater(spadeBxStep,700);
}
function spadeBidPick(p){ // estimate the tricks this hand should take
  const h=S.hands[p],cnt=s=>h.filter(c=>c.s==s).length,has=(s,v)=>h.some(c=>c.s==s&&hv(c)==v),ns=cnt(0);
  let e=0;
  for(const s of [1,2,3]){const n=cnt(s);
    if(has(s,14))e+=n>6?.7:1;if(has(s,13))e+=n>=2&&n<=5?.75:n==1?.2:.4;if(has(s,12)&&n>=3&&n<=4)e+=.3;
    if(ns>=2)e+=n==0?.9:n==1?.5:0;}
  const hi=[14,13,12].filter(v=>has(0,v));
  if(has(0,14))e+=1;if(has(0,13))e+=ns>=2?.9:.4;if(has(0,12))e+=ns>=3?.6:.2;
  e+=Math.max(0,ns-3-Math.max(0,hi.length-1))*.8;
  const part=S.bids[(p+2)%4],tm=p%2,pe=S.persona[p]||'steady',us=S.ts[tm],them=S.ts[1-tm];
  // personality and the score: gamblers stretch, careful players trim; lots of bags means bid up to use the tricks; near 500, bid what's safe
  let adj=pe=='gambler'?.2:pe=='careful'?-.2:0;if(S.bags[tm]>=7)adj+=.25;if(us>=430)adj-=.25;
  if(part===0)adj+=.5; // cover a partner who went nil
  const nilBar=(pe=='gambler'?1.5:pe=='careful'?.9:1.2)+(them-us>=150?.4:0)+(them>=420&&them>us?.3:0);
  if(e<nilBar&&!hi.length&&![1,2,3].some(s=>has(s,14))&&part!==0&&!S.blind[(p+2)%4])return 0;
  // the team as a whole: don't let the two bids promise more than the deck allows
  const b=Math.max(1,Math.min(13,Math.round(e+.45+adj)));return part>0?Math.min(b,13-part):b;
}
function spadePick(p){
  const L_=hhLegal(p),t=S.trick,part=(p+2)%4,low=a=>a.reduce((x,y)=>((y.s==0)-(x.s==0)||hv(y)-hv(x))<0?y:x),high=a=>a.reduce((x,y)=>((y.s==0)-(x.s==0)||hv(y)-hv(x))>0?y:x);
  const nonNil=[p,part].filter(q=>S.bids[q]!==0),need=nonNil.reduce((a,q)=>a+S.bids[q]-S.tk[q],0);
  const myNil=S.bids[p]===0&&!S.tk[p],partNil=S.bids[part]===0&&!S.tk[part],opNil=[(p+1)%4,(p+3)%4].find(q=>S.bids[q]===0&&!S.tk[q]);
  if(!t.length){
    if(myNil)return low(L_);
    const seen=new Set([...S.hands[p],...S.won.flat()].map(c=>c.id));
    const sure=L_.filter(c=>{for(let r=1;r<=13;r++){const v=r==1?14:r,id=c.s*13+r-1;if(v>hv(c)&&!seen.has(id))return false}return true});
    if((need>0||partNil)&&sure.length)return high(sure);
    if(opNil!=null&&need<=0)return low(L_); // low leads make it hard for an opponent's nil to duck
    const side=L_.filter(c=>c.s!=0);if(!side.length)return need>0?high(L_):low(L_);
    const cnt=s=>S.hands[p].filter(c=>c.s==s).length;
    return side.reduce((a,b)=>cnt(b.s)>cnt(a.s)||cnt(b.s)==cnt(a.s)&&hv(b)<hv(a)?b:a);
  }
  let w=t[0];t.forEach(x=>{if(spadeBeats(x.c,w.c))w=x});
  const wins=L_.filter(c=>spadeBeats(c,w.c)),loses=L_.filter(c=>!spadeBeats(c,w.c));
  if(myNil)return loses.length?high(loses):low(L_);
  if(partNil&&w.p==part&&wins.length)return t.length==3?low(wins):high(wins);
  if(opNil!=null&&w.p==opNil&&loses.length)return high(loses); // leave the trick with the nil bidder to break their nil
  const partSafe=w.p==part&&(t.length==3||hv(w.c)>=13||w.c.s==0&&t[0].c.s!=0);
  if(partSafe)return low(L_);
  if(need>0&&wins.length){if(t.length==3)return low(wins);const fol=wins.filter(c=>c.s==t[0].c.s);return fol.length?high(fol):low(wins)}
  if(need<=0&&loses.length)return high(loses);
  return low(L_);
}
function spadeEndHand(){
  const add=[0,0],bags=[0,0],note=[];
  for(const tm of [0,1]){let bid=0,tr=0;
    for(const p of [tm,tm+2]){if(S.bids[p]===0){const v=S.blind[p]?200:100;add[tm]+=S.tk[p]?-v:v;bags[tm]+=S.tk[p];note.push(`${SEAT[p]} ${S.tk[p]?'missed':'made'} ${S.blind[p]?'blind nil':'nil'}`)}else{bid+=S.bids[p];tr+=S.tk[p]}}
    if(bid){if(tr>=bid){add[tm]+=10*bid+tr-bid;bags[tm]+=tr-bid}else add[tm]-=10*bid}
    S.bags[tm]+=bags[tm];if(S.bags[tm]>=10){S.bags[tm]-=10;add[tm]-=100;note.push(`${tm?'West & East':'You & North'} hit 10 bags: −100`)}
    S.ts[tm]+=add[tm];}
  {const ps=[0,2].filter(p=>S.bids[p]!==0),b=ps.reduce((a,p)=>a+S.bids[p],0),t=ps.reduce((a,p)=>a+S.tk[p],0),nil=[0,2].find(p=>S.bids[p]===0);
   S.hx=(S.hx||[]).concat([nil!=null?(S.tk[nil]?'💥':S.blind[nil]?'🙈':'🕳️'):b&&t==b?'🎯':b&&t>b?'✅':'❌']);if(S.ts[0]<S.ts[1])S.trail=1}
  S.lastT=add;S.note=note;
  const over=(Math.max(...S.ts)>=500||Math.min(...S.ts)<=-200)&&S.ts[0]!=S.ts[1];S.phase=over?'over':'done';
  const win=S.ts[0]>S.ts[1];
  if(over){won=true;stopTimer();D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(win)D.wins[S.mode]=(D.wins[S.mode]||0)+1}
  render();save();
  if(over&&win)celebrate('confetti',hhShowEnd);else hhLater(hhShowEnd,700);
}
function spadeShowEnd(){
  const over=S.phase=='over',win=S.ts[0]>S.ts[1];
  if(over&&S.daily)return dailyFinish(win);
  const tb=tm=>{const ps=[tm,tm+2];return{bid:ps.map(p=>S.bids[p]===0?(S.blind[p]?'Blind nil':'Nil'):S.bids[p]).join(' + '),won:ps.map(p=>S.tk[p]).join(' + ')}};
  $('wttl').textContent=over?(win?'You win!':'West & East win'):`Hand ${S.handNo+1} done`;
  $('wtxt').innerHTML=(S.note.length?`<p>${S.note.join('. ')}.</p>`:'')+'<table class="sc"><tr><th></th><th>Bid</th><th>Won</th><th>Hand</th><th>Bags</th><th>Total</th></tr>'+
    [0,1].map(tm=>{const r=tb(tm);return `<tr${tm==0?' class="me"':''}><td>${tm?'West & East':'You & North'}</td><td>${r.bid}</td><td>${r.won}</td><td>${S.lastT[tm]>0?'+':''}${S.lastT[tm]}</td><td>${S.bags[tm]}</td><td>${S.ts[tm]}</td></tr>`}).join('')+'</table>'+
    (over?`<p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`:'<p>First team to 500 wins.</p>');
  $('bAgain').textContent=over?'New game':'Next hand';$('bRetry').hidden=true;$('win').hidden=false;
}

addGame({
  id:'spades',name:'Spades',cat:'Against the computer',
  modes:{hs:["Spades · To 500","To 500"]},
  base:'hearts',
  svg:'<svg viewBox="0 0 44 44"><rect x="10" y="5" width="24" height="34" rx="4" fill="#fff"/><text x="22" y="31" font-size="20" text-anchor="middle" fill="#16181d">♠︎</text></svg>',
  head(B){$('ttl').textContent='Spades';$('stat').textContent=`Us ${S.ts[0]} · Them ${S.ts[1]} · Hand ${S.handNo+1}`;},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(600+(S.ts[0]-S.ts[1])/2+(win?200:0))));},
  line({win,nm,p,t}){return `Spades${p} · ${win?'won':'lost'} ${S.ts[0]} to ${S.ts[1]}`;},
  pic({win,t}){return (S.hx||[]).join('')+(S.bags?` 🎒${S.bags[0]}`:'');},
  mini({win}){return `${win?'🏆':'😬'} ${S.ts[0]}–${S.ts[1]} ${(S.hx||[]).slice(-4).join('')}`;},
  close(){return Math.abs(S.ts[0]-S.ts[1])<=30;},
  help:()=>({t:'Spades',goal:'You and North play as a team against West and East. First team to 500 points wins.',
 rules:['Everyone gets 13 cards. Spades are trump: a spade beats any card of another suit.','Before play, each player bids how many tricks they expect to take. A team’s two bids are added together.','Bid Nil (zero) to promise you’ll take no tricks at all: +100 if you make it, −100 if you take even one.','Follow the suit that was led if you can; if not, play anything, including a spade.','Spades can’t be led until one has been played, unless you have nothing else.','Make your team’s bid and score 10 points per trick bid, plus 1 for each extra trick (a bag). Fall short and lose 10 per trick bid.','Every 10 bags your team piles up costs 100 points, so taking far more than you bid hurts.','Blind nil: when your team is behind by 100 or more, a player can bid nil before looking at their cards. It’s worth +200 or −200. The blind nil bidder then passes one card to their partner, who passes one card back.','The first player left of the dealer leads, and the dealer moves around the table each hand. A team at −200 loses.'],
 ui:['When blind nil is allowed, you choose before your cards turn over. To trade, tap a card and then Pass this card.','Tap a number to bid when it’s your turn. Hint suggests a bid.','Tap a card to play it. Cards you can’t play are dimmed.','Each name shows that player’s bid and tricks won, and turns gold once their bid is made.','The top line shows both team totals.','The computer players each get a style every game (a gambler, a steady player, a careful one). They play for the game, not just the hand: bidding up with lots of bags, playing safe near 500, covering a partner’s nil and trying to break yours.']})
});
