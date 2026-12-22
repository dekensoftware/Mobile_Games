/* ---------- Oh Hell (also on the Hearts table): bid exactly, every player for themselves ---------- */
const ohBeats=(a,b)=>a.s==b.s?hv(a)>hv(b):a.s==S.trump;
const ohHook=()=>S.n-S.bids.reduce((t,b,i)=>t+(i!=S.dealer&&b!=null?b:0),0); // the dealer's forbidden bid
function ohBidPick(p){
  const h=S.hands[p],n=S.n,tr=S.trump;let e=0;
  for(const c of h){const v=hv(c),len=h.filter(x=>x.s==c.s).length;
    if(c.s==tr)e+=v==14?1:v==13?.85:v==12?.65:v==11?.45:n>=6?.3:.18;
    else e+=v==14?(n<=2?.55:len>5?.6:.85):v==13?(n<=3?.2:len>=2&&len<=4?.45:.15):v==12&&len>=3&&len<=4&&n>=8?.2:0;}
  if(tr<0)e*=1.08;
  const pe=S.persona&&S.persona[p];e+=pe=='optimist'?.3:pe=='pessimist'?-.3:0;
  let b=Math.max(0,Math.min(n,Math.round(e-.1)));
  if(p==S.dealer&&b==ohHook())b=b+(e>b||b==0?1:-1);
  return Math.max(0,Math.min(n,b));
}
function ohPick(p){
  const L_=hhLegal(p),t=S.trick,need=S.bids[p]-S.tk[p],tr=S.trump;
  const rank=c=>(c.s==tr?100:0)+hv(c),low=a=>a.reduce((x,y)=>rank(y)<rank(x)?y:x),high=a=>a.reduce((x,y)=>rank(y)>rank(x)?y:x);
  if(!t.length){
    if(need>0){const seen=new Set([...S.hands[p],...S.won.flat()].map(c=>c.id));
      const sure=L_.filter(c=>{for(let v=hv(c)+1;v<=14;v++){const r=v==14?1:v;if(!seen.has(c.s*13+r-1))return false}return c.s==tr||tr<0});
      return sure.length?high(sure):high(L_.filter(c=>c.s!=tr).length?L_.filter(c=>c.s!=tr):L_)}
    return low(L_);
  }
  let w=t[0];t.forEach(x=>{if(ohBeats(x.c,w.c))w=x});
  const wins=L_.filter(c=>ohBeats(c,w.c)),loses=L_.filter(c=>!ohBeats(c,w.c));
  if(need>0&&wins.length)return t.length==3?low(wins):high(wins);
  if(need<=0&&loses.length)return high(loses);
  if(need<=0)return high(L_); // forced to win: spend the biggest card
  return low(L_);
}
function ohEndHand(){
  S.last=S.tk.map((k,p)=>k==S.bids[p]?10+k:0);S.last.forEach((v,p)=>S.scores[p]+=v);
  S.hx=(S.hx||[]).concat([S.tk[0]==S.bids[0]?'✅':'❌']);if(S.scores[0]<Math.max(...S.scores))S.trail=1;
  const over=S.handNo>=24;S.phase=over?'over':'done';const win=S.scores[0]>=Math.max(...S.scores);
  if(over){won=true;stopTimer();D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(win)D.wins[S.mode]=(D.wins[S.mode]||0)+1}
  render();save();
  if(over&&win)celebrate('confetti',hhShowEnd);else hhLater(hhShowEnd,700);
}
function ohShowEnd(){
  const over=S.phase=='over',win=S.scores[0]>=Math.max(...S.scores);
  if(over&&S.daily)return dailyFinish(win);
  $('wttl').textContent=over?(win?'You win!':SEAT[S.scores.indexOf(Math.max(...S.scores))]+' wins'):`Round ${S.handNo+1} done`;
  $('wtxt').innerHTML='<table class="sc"><tr><th></th><th>Bid</th><th>Won</th><th>Round</th><th>Total</th></tr>'+[0,1,2,3].map(p=>`<tr${p==0?' class="me"':''}><td>${SEAT[p]}</td><td>${S.bids[p]}</td><td>${S.tk[p]}</td><td>${S.last[p]?'+'+S.last[p]:'0'}</td><td>${S.scores[p]}</td></tr>`).join('')+'</table>'+
    (over?`<p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`:`<p>Next: ${S.handNo+1<12?`${S.handNo+2} cards with a trump card`:`${S.handNo<12?13:24-S.handNo} card${24-S.handNo==1?'':'s'}, no trump`}.</p>`);
  $('bAgain').textContent=over?'New game':'Next round';$('bRetry').hidden=true;$('win').hidden=false;
}
addGame({
  id:'ohell',name:'Oh Hell',cat:'Against the computer',
  modes:{ho:["Oh Hell · Up and down","Up and down"]},
  base:'hearts',
  svg:'<svg viewBox="0 0 44 44"><path d="M5 8h34a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H19l-8 7v-7H5a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="#fff"/><text x="22" y="25" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="13" text-anchor="middle" fill="#c8102e">#@$%!</text></svg>',
  head(B){$('ttl').textContent='Oh Hell · '+(S.trump<0?'no trump':SU[S.trump]+' trump');$('stat').textContent=`Round ${S.handNo+1} of 25 · ${S.n} card${S.n>1?'s':''}`;},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(3*S.scores[0]+(win?150:0))));},
  line({win,nm,p,t}){return `Oh Hell${p} · ${S.scores[0]} points, ${win?'1st':'best rival '+Math.max(...S.scores.slice(1))}`;},
  pic({win,t}){const h=S.hx||[];return `📈${h.slice(0,12).join('')}\n📉${h.slice(12).join('')}`},
  mini({win}){const h=S.hx||[];return `🎯 ${h.filter(x=>x=='✅').length}/${h.length} bids`},
  help:()=>({t:'Oh Hell',goal:'Bid exactly how many tricks you’ll take, then take exactly that many. Most points after 25 rounds wins.',
 rules:['Every player plays for themselves.','Round 1 deals 1 card each, round 2 deals 2, and so on up to 12. The next card is turned up and its suit is trump.','Then back down with no trump: 13 cards, 12, and so on to 1.','Each player bids, starting left of the dealer. The dealer bids last and can’t make the bids add up to the number of cards (the hook), so someone always misses.','Follow the suit led if you can; if not, play anything. The highest trump wins, otherwise the highest card of the suit led.','Make your bid exactly: 10 points plus your bid (a bid of 0 made is 10). Take more or fewer and you get 0 for the round.','The dealer moves one seat each round, and the player left of the dealer leads.'],
 ui:['Tap a number to bid. As dealer, the number you can’t bid is grayed out. Hint suggests a bid.','The title and the middle of the table show the trump suit for the round. A speech bubble means no trump.','Each name shows the player’s score, bid and tricks won, and turns gold once their tricks match their bid. (D) marks the dealer.','Tap a card to play it. Cards you can’t play are dimmed.']})
});
