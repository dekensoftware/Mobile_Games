/* ---------- Meow: the rules, with no screens in here (tests/meow.js plays them). Mao's friendlier cousin: no secret rules.
   Match the color or the number. Besides skip, reverse, draw two, wild and wild draw four there are swap (trade hands with somebody) and pass (everybody passes their hand along).
   Draw twos pile up on draw twos, and draw fours on draw fours, until somebody can't add one and takes them all. If you hold exactly the card that was just played you can jump in, even when it isn't your turn.
   Down to one card? Hit Meow before somebody else does, or draw two. Each round scores the cards left in your hand; the lowest total wins.
   A card is a number: its place in MEOW_D, plus 116 for the second deck. ---------- */
const MEOW_D=(()=>{const d=[];for(let c=0;c<4;c++){d.push([c,'0']);for(let k=1;k<10;k++)d.push([c,''+k],[c,''+k]);['skip','rev','d2'].forEach(k=>d.push([c,k],[c,k]));d.push([c,'swap'],[c,'pass'])}for(let i=0;i<4;i++)d.push([-1,'wild'],[-1,'d4']);return d})();
const MEOW={turn:25000,ask:15000,done:9000},MEOW_C=['red','blue','green','yellow'],MEOW_N={skip:'Skip',rev:'Reverse',d2:'Draw 2',swap:'Swap',pass:'Pass',wild:'Wild',d4:'Wild draw 4'};
const meowC=c=>MEOW_D[c%116][0],meowK=c=>MEOW_D[c%116][1],meowNm=c=>{const k=meowK(c),n=MEOW_N[k]||k;return meowC(c)<0?n:MEOW_C[meowC(c)]+' '+n.toLowerCase()};
function meowNew(names,ids,now,o={}){const n=names.length,G={n,names,ids,kid:o.kid?1:0,rounds:o.rounds||4,score:names.map(()=>0),round:0,first:maoR(n),ev:[],away:[],log:[]};meowRound(G,now);return G}
function meowRound(G,now){const d=[];for(let k=0;k<(G.n>6?2:1);k++)for(let i=0;i<116;i++)d.push(k*116+i);maoMix(d);
  Object.assign(G,{phase:'play',round:G.round+1,deck:d,hands:G.names.map(()=>d.splice(0,7)),dir:1,turnNo:0,plays:0,due:0,ask:null,drawn:null,un:null,pre:{},by:-1,mt:{},log:[]});
  const i=d.findIndex(c=>/\d/.test(meowK(c))&&meowC(c)>=0&&meowK(c)!='d2');G.pile=[d.splice(i,1)[0]];G.col=meowC(G.pile[0]);G.turn=(G.first+G.round-1)%G.n;meowClock(G,now);G.ev.push({k:'deal'})}
const meowClock=(G,now,ms)=>{G.turnAt=now;G.dur=maoMs(G,ms||MEOW.turn);G.turnEnd=now+G.dur},meowSay=(G,p,t,now)=>{G.log.unshift({p,x:t,t:now});G.log=G.log.slice(0,4)};
const meowTop=G=>G.pile[G.pile.length-1],meowSame=(G,c)=>G.by>=0&&meowC(c)==meowC(meowTop(G))&&meowK(c)==meowK(meowTop(G));
const meowCan=(G,c)=>G.due?meowK(c)==meowK(meowTop(G)):meowC(c)<0||meowC(c)==G.col||meowK(c)==meowK(meowTop(G)); // does it go on the pile in turn?
function meowGive(G,p,n){let k=0;for(;k<n;k++){if(!G.deck.length){if(G.pile.length<2)break;const t=G.pile.pop();G.deck=maoMix(G.pile);G.pile=[t]}G.hands[p].push(G.deck.pop())}if(k)G.ev.push({k:'give',p,n:k});if(G.un&&G.un.p==p)G.un=null;G.pre[p]=0;return k}
function meowNext(G,now,k=1){for(let i=0;i<k;i++)G.turn=maoStepTo(G,G.turn);G.turnNo++;G.drawn=null;G.ask=null;meowClock(G,now)}
function meowPlay(G,p,c,now){const h=G.hands[p],k=meowK(c),jump=p!=G.turn;h.splice(h.indexOf(c),1);G.pile.push(c);G.plays++;G.by=p;G.byAt=now;G.turn=p;G.drawn=null;G.un=null;if(meowC(c)>=0)G.col=meowC(c);
  G.ev.push({k:'play',p,c,jump});if(jump)meowSay(G,p,'jumped in!',now);if(k=='d2'||k=='d4')G.due+=k=='d2'?2:4;
  if(!h.length){const q=maoStepTo(G,p);if(G.due){const n=meowGive(G,q,G.due);meowSay(G,q,`takes ${n} cards`,now);G.due=0}return meowEnd(G,p,now)}
  if(h.length==1&&!G.pre[p])G.un={p,at:now};
  if(k=='wild'||k=='d4'){G.ask={p,k:'col'};return meowClock(G,now,MEOW.ask)}
  if(k=='swap'){if(G.n==2)return meowSwap(G,p,1-p,now);G.ask={p,k:'swap'};return meowClock(G,now,MEOW.ask)}
  if(k=='pass'){G.hands=G.hands.map((_,i)=>G.hands[maoStepTo(G,i,-1)]);G.un=null;G.pre={};G.ev.push({k:'pass'});meowSay(G,p,'made everybody pass their cards along',now)}
  if(k=='rev'&&G.n>2)G.dir=-G.dir;const sk=k=='skip'||k=='rev'&&G.n==2;if(sk)meowSay(G,maoStepTo(G,p),'gets skipped',now);meowNext(G,now,sk?2:1)}
function meowSwap(G,p,q,now){[G.hands[p],G.hands[q]]=[G.hands[q],G.hands[p]];G.un=null;G.pre={};G.ev.push({k:'swap',p,q});meowSay(G,p,`traded hands with ${G.names[q]}`,now);meowNext(G,now)}
function meowAct(G,p,a,v,now){if(G.phase!='play'||!(p>=0&&p<G.n))return false;
  if(a=='meow'){if(now-(G.mt[p]||-1e9)<700)return false;G.mt[p]=now;const u=G.un;
    if(u&&u.p==p){G.un=null;meowSay(G,p,'says Meow!',now)}else if(u){if(now-u.at<1000)return false;G.un=null;meowSay(G,u.p,`forgot to meow! ${G.names[p]} caught it. Two cards`,now);G.ev.push({k:'caught',p:u.p,q:p});meowGive(G,u.p,2)}
    else if(p==G.turn&&!G.ask&&G.hands[p].length==2&&!G.pre[p]){G.pre[p]=1;meowSay(G,p,'says Meow!',now)}else if(G.hands[p].length!=1)return false;G.ev.push({k:'meow',p});return true}
  if(G.ask){if(p!=G.ask.p)return false;if(a=='col'&&G.ask.k=='col'&&MEOW_C[+v]){G.col=+v;meowSay(G,p,`picks ${MEOW_C[+v]}`,now);G.ev.push({k:'col'});meowNext(G,now);return true}
    if(a=='swap'&&G.ask.k=='swap'&&v!=null&&v!==''&&+v!=p&&G.hands[+v]){meowSwap(G,p,+v,now);return true}return false}
  if(a=='card'){const c=+v;if(!G.hands[p].includes(c))return false;if(p==G.turn?G.drawn!=null&&c!=G.drawn||!meowCan(G,c):!meowSame(G,c)){G.ev.push({k:'no',p});G.nak=[p,p==G.turn?G.drawn!=null&&meowCan(G,c)?'You can only play the card you just drew':G.due?`Add a ${MEOW_N[meowK(meowTop(G))].toLowerCase()}, or take the ${G.due}`:'That one doesn’t match':'It’s not your turn. You can only jump in with exactly the same card',now];return true}meowPlay(G,p,c,now);return true}
  if(a=='draw'){if(p!=G.turn)return false;if(G.drawn!=null){meowNext(G,now);return true}
    if(G.due){const n=meowGive(G,p,G.due);meowSay(G,p,`takes ${n} cards`,now);G.due=0;meowNext(G,now);return true}
    if(meowGive(G,p,1)){const c=G.hands[p][G.hands[p].length-1];if(meowCan(G,c)){G.drawn=c;meowClock(G,now,12000);return true}}meowNext(G,now);return true}
  return false}
const meowMost=(G,p)=>{const n=[0,0,0,0];G.hands[p].forEach(c=>{if(meowC(c)>=0)n[meowC(c)]++});return n.indexOf(Math.max(...n))},meowFew=(G,p)=>G.hands.map((h,i)=>[h.length,i]).filter(x=>x[1]!=p).sort((a,b)=>a[0]-b[0])[0][1];
function meowStep(G,now){if(G.phase=='done'){if(now>=G.readyEnd){meowRound(G,now);return true}return false}if(G.phase!='play')return false;const p=G.turn;
  if(now<G.turnEnd&&!(G.away[p]&&now-G.turnAt>3500))return false;
  if(G.ask)meowAct(G,p,G.ask.k,G.ask.k=='col'?meowMost(G,p):meowFew(G,p),now);else if(G.due||G.drawn!=null)meowAct(G,p,'draw',0,now);else{meowGive(G,p,1);meowNext(G,now)}
  if(G.phase=='play'&&G.turnNo>60*G.n)meowEnd(G,-1,now);return true}
function meowEnd(G,w,now){G.left=G.hands.map(h=>h.length);G.left.forEach((n,i)=>G.score[i]+=n);Object.assign(G,{won:w,ask:null,drawn:null,un:null,due:0});G.phase=G.round>=G.rounds?'over':'done';G.readyEnd=now+MEOW.done;G.ev.push({k:G.phase})}
/* the computer players: [what, with what, how long to think] */
function meowBot(G,p,now){if(G.phase!='play')return null;const s=(q,m)=>((q*97.31+p*.377)%1+1)%1*m,u=G.un;
  if(u){const d=u.p==p?700+s(G.plays,1700):1900+s(G.plays+3,3500);if(s(G.plays+7,1)<(u.p==p?.9:.65)&&now-u.at>=d)return['meow',0,120]}
  if(G.ask)return G.ask.p!=p?null:G.ask.k=='col'?['col',meowMost(G,p),1300+maoR(900)]:['swap',meowFew(G,p),1600+maoR(1200)];
  if(p!=G.turn){const c=G.hands[p].find(c=>meowSame(G,c));return c!=null&&s(G.plays+1,1)<.5&&now-G.byAt<6000?['card',c,900+maoR(1500)]:null}
  if(G.drawn!=null)return['card',G.drawn,1100+maoR(700)];const f=G.hands[p].filter(c=>meowCan(G,c)),me=G.hands[p].length;if(!f.length)return['draw',0,1300+maoR(1300)];
  const near=G.hands[maoStepTo(G,p)].length<3,few=Math.min(...G.hands.filter((_,i)=>i!=p).map(h=>h.length)),w=c=>{const k=meowK(c);return k=='d4'?near||G.due?9:1:k=='wild'?1.5:k=='swap'?few<me-1?8:.5:k=='pass'?G.hands[maoStepTo(G,p,-1)].length<me?6:.7:/^(d2|skip|rev)$/.test(k)?near?8:4:3+G.hands[p].filter(d=>meowC(d)==meowC(c)).length*.3+Math.random()};
  return['card',f.sort((a,b)=>w(b)-w(a))[0],1500+maoR(1900)]}
