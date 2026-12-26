/* ---------- Mao: the rules, with no screens in here (tests/mao.js plays them).
   Match the color or the number, and get rid of your cards. There are also secret rules: a condition ("a blue kitten is played") and a result ("whoever played it honks").
   Nobody is told what they are, only what they did wrong. How likely each condition and each result is to be picked depends on its own score (MAO_WC and MAO_WD).
   After every round, whoever has the most cards adds one more. Four rounds; the fewest cards left over wins.
   G.ob is who owes a button (or a card) and by when. G.hold is a stretch when nobody may do anything. maoStep moves time along, maoAct is a person doing something, and both leave G.ev for the screen. ---------- */
const MAO={rounds:4,turn:20000,owe:5000,last:3200,early:1300},maoR=n=>Math.floor(Math.random()*n),maoPick=a=>a[maoR(a.length)],maoMix=a=>{for(let i=a.length-1;i>0;i--){const j=maoR(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const maoS=c=>(c%52)/13|0,maoN=c=>c%13+1,MAO_SU=['red','blue','green','yellow'],MAO_P2=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],maoNm=r=>({11:'kitten',12:'queen',13:'tom'})[r]||String(r),maoA=r=>(r==8?'an ':'a ')+maoNm(r);
/* the buttons: name, what to do, what you get told for forgetting, and for doing it when nobody asked */
const MAO_B={honk:['Ah-oo-ga','honk the horn','failure to honk','honking for no reason'],conf:['Confetti','throw confetti','failure to throw confetti','throwing confetti for no reason'],disco:['Disco','start the disco','failure to disco','dancing for no reason'],knock:['Knock','knock','failure to knock','knocking for no reason']},MAO_BK=Object.keys(MAO_B);
/* conditions, by how often they come up. h is the cards in the order they were played, newest last; x says a little more about the moment */
const maoL=(h,n)=>h[h.length-n],maoRun=(h,n,f)=>h.length>=n&&[...Array(n-1)].every((_,i)=>f(maoL(h,i+2),maoL(h,i+1)));
const MAO_C={
  color:{t:0,mk:()=>({v:maoR(6)}),ok:(c,h)=>MAO_P2[c.v].includes(maoS(maoL(h,1))),tx:c=>`a ${MAO_P2[c.v].map(s=>MAO_SU[s]).join(' or ')} card is played`},
  suit:{t:0,mk:()=>({v:maoR(4)}),ok:(c,h)=>maoS(maoL(h,1))==c.v,tx:c=>`a ${MAO_SU[c.v]} card is played`},
  ranks:{t:0,mk:()=>({v:maoMix([1,2,3,4,5,6,7,8,9,10,11,12,13]).slice(0,3).sort((a,b)=>a-b)}),ok:(c,h)=>c.v.includes(maoN(maoL(h,1))),tx:c=>`${maoA(c.v[0])}, ${maoNm(c.v[1])} or ${maoNm(c.v[2])} is played`},
  match:{t:0,ok:(c,h)=>maoRun(h,2,(a,b)=>maoN(a)==maoN(b)),tx:()=>'a card is played on the same number or picture'},
  samec:{t:0,ok:(c,h)=>maoRun(h,2,(a,b)=>maoS(a)==maoS(b)),tx:()=>'a card is played on the same color'},
  drew:{t:0,ok:(c,h,x)=>x.drew,tx:()=>'a card is played right after somebody drew'},
  step2:{t:1,ok:(c,h)=>maoRun(h,2,(a,b)=>Math.abs(maoN(a)-maoN(b))==1),tx:()=>'two cards in a row are next to each other, like a 5 and a 6'},
  rank:{t:1,mk:()=>({v:1+maoR(13)}),ok:(c,h)=>maoN(maoL(h,1))==c.v,tx:c=>`${maoA(c.v)} is played`},
  add:{t:1,mk:()=>({v:9+maoR(3)}),ok:(c,h)=>maoRun(h,2,(a,b)=>maoN(a)<11&&maoN(b)<11&&maoN(a)+maoN(b)==c.v),tx:c=>`two number cards in a row add up to ${c.v}`},
  lap:{t:1,mk:n=>({v:Math.max(3,Math.min(5,n))}),ok:(c,h,x)=>x.run>0&&x.run%c.v==0,tx:c=>`${['three','four','five'][c.v-3]} cards in a row are the same color`}, // once around the table, for 3 to 5 people
  face2:{t:1,ok:(c,h)=>maoRun(h,2,(a,b)=>maoN(a)>10&&maoN(b)>10),tx:()=>'two cat pictures are played in a row (kitten, queen or tom)'},
  eye:{t:2,ok:(c,h)=>maoN(maoL(h,1))==11&&maoS(maoL(h,1))<2,tx:()=>'a one-eyed kitten is played (the red or the blue one)'},
  same3:{t:2,ok:(c,h)=>maoRun(h,3,(a,b)=>maoN(a)==maoN(b)),tx:()=>'three of the same number or picture are played in a row'},
  skip1:{t:2,ok:(c,h)=>h.length>2&&maoN(maoL(h,1))==maoN(maoL(h,3)),tx:()=>'a card has the same number or picture as the one before last'},
  paint:{t:2,only:'green',ok:(c,h)=>maoRun(h,2,(a,b)=>maoS(a)+maoS(b)==4&&maoS(a)!=2),tx:()=>'yellow is played on blue, or blue on yellow'}, // blue is 1 and yellow is 3
  face3:{t:3,ok:(c,h)=>maoRun(h,3,(a,b)=>maoN(a)>10&&maoN(b)>10),tx:()=>'three cat pictures are played in a row (kitten, queen or tom)'},
  royal:{t:3,ok:(c,h)=>maoRun(h,2,(a,b)=>maoN(a)+maoN(b)==25&&maoN(a)>11&&maoN(b)>11),tx:()=>'a queen and a tom are played together, either way around'},
  step3:{t:3,ok:(c,h)=>maoRun(h,3,(a,b)=>maoN(b)-maoN(a)==1)||maoRun(h,3,(a,b)=>maoN(a)-maoN(b)==1),tx:()=>'three cards in a row count up or down, like 5, 6, 7'},
  one:{t:-1,ok:(c,h,x)=>x.left==1,tx:()=>'somebody is down to one card'}};
const MAO_T=['Comes up a lot','Comes up sometimes','Rare','Very rare'];
/* results. auto: it just happens, and nobody says why. hold: these can't be mixed in one game */
const MAO_D={btn:{b:1,tx:r=>`whoever played it has to ${MAO_B[r.b][1]}`},next:{b:1,tx:r=>`the next player has to ${MAO_B[r.b][1]}`},all:{b:1,tx:r=>`everybody has to ${MAO_B[r.b][1]}, and the last one draws a card`},each:{b:1,tx:r=>`everybody has to ${MAO_B[r.b][1]}`},
  draw:{tx:()=>'whoever played it has to draw a card'},rev:{auto:1,tx:()=>'play turns around'},skip:{auto:1,tx:()=>'the next player is skipped'},
  green:{tx:()=>'the next card has to be green (any green will do)'}, // blue and yellow make green. Only goes with paint
  wait:{hold:1,mk:()=>({v:3+maoR(3)}),tx:r=>`nobody may do anything for ${r.v} seconds`},fast:{hold:1,mk:()=>({v:4+maoR(3)}),tx:r=>`the next player has ${r.v} seconds to play`},gong:{hold:1,tx:()=>'nobody may do anything until the gong'},
  rotate:{auto:1,tx:()=>'everybody passes their whole hand along'},mix:{auto:1,tx:()=>'everybody’s cards are mixed together and dealt back out'},down:{auto:1,tx:()=>'everybody’s cards flip face down for 5 seconds'},show:{auto:1,tx:()=>'the player’s hand is shown to everybody for 5 seconds'}};
/* how likely each trigger and each result is to be picked: bigger is more likely.
   A trigger's score comes from two things: how often it comes up (per 100 cards played, measured in tests/mao.js games) and how easily a person would spot it, 1 to 10.
   "Every tenth card" comes up plenty but nobody would ever catch it, so it isn't here at all. Score = spotting it x the square root of how often.
   A trigger and a result are drawn together by the two scores multiplied, so a rare trigger with a rare result hardly ever happens (and a twentieth as often as that, to be sure) */
const MAO_SEE={suit:[25,10],color:[50,6],samec:[76,5],match:[26,8],rank:[7,9],ranks:[23,4],drew:[25,3],step2:[11,5],face2:[9,6],lap:[15,4],paint:[4,6],eye:[4,4],same3:[5,6],face3:[3,4],step3:[1,4],royal:[1,4],add:[5,1],skip1:[6,1]};
const MAO_WC=Object.fromEntries(Object.entries(MAO_SEE).map(([k,[often,see]])=>[k,Math.round(see*Math.sqrt(often))])),MAO_WD={btn:10,next:4,skip:3,rev:3,draw:3,each:2,all:1.5,wait:1.5,fast:1.5,gong:.7,rotate:.6,show:.5,down:.5,mix:.3};
const MAO_OFT=['btn','next','skip','rev']; // the only ones that go with something that comes up every few cards. Mixing up everybody's cards on every red card wouldn't be a game
const maoText=r=>{const c=MAO_C[r.c.k].tx(r.c),d=MAO_D[r.d.k].tx(r.d);return `When ${c}, ${r.c.k=='one'?'they have to '+MAO_B[r.d.b][1]:d}.`};
/* clues: a rule that keeps getting missed gives itself away. 5 misses, a hint about what sets it off; 10, exactly what sets it off; 15, the whole rule. Everybody forgetting at once is one miss */
const MAO_MISS=[5,10,15],MAO_HN={color:'look at the color of the card',suit:'look at the color of the card',ranks:'look at the number or picture on the card',rank:'look at the number or picture on the card',eye:'look at the number or picture on the card',match:'compare the number or picture with the card before it',step2:'compare the number with the card before it',add:'compare the number with the card before it',face2:'compare the picture with the card before it',royal:'compare the picture with the card before it',samec:'compare the color with the card before it',paint:'compare the color with the card before it',skip1:'look back more than one card',lap:'watch the colors of the last few cards',same3:'watch the numbers and pictures of the last few cards',face3:'watch the numbers and pictures of the last few cards',step3:'watch the numbers and pictures of the last few cards',drew:'think about what happened just before the card was played',one:'count the cards somebody has left'};
const maoWhat=r=>r.d.b?MAO_B[r.d.b][0]:({draw:'Drawing a card',wait:'Waiting',gong:'Waiting',fast:'Hurrying',green:'Playing green'})[r.d.k]||'A rule',maoClue=r=>r.tell>2?maoText(r):r.tell>1?`${maoWhat(r)}: it’s when ${MAO_C[r.c.k].tx(r.c)}`:`${maoWhat(r)}: ${MAO_HN[r.c.k]}`;
function maoMiss(G,ri){[].concat(ri).forEach(i=>{const r=G.rules[i];if(!r)return;r.miss=(r.miss||0)+1;const k=MAO_MISS.filter(n=>r.miss>=n).length;if(k>(r.tell||0)){r.tell=k;maoEv(G,'clue',{i})}})}
/* a new rule that gets along with the ones already in the game: no condition twice, no surprise twice, and never both "wait" and "hurry" */
function maoRule(set,n,no=[]){const has=d=>set.some(r=>r.d.k==d),l=[];
  for(const k in MAO_WC)if(!set.some(r=>r.c.k==k)&&!no.includes(k))for(const d in MAO_WD){const o=MAO_C[k].only,x=MAO_D[d];if(o&&d!='btn'||MAO_C[k].t==0&&!MAO_OFT.includes(d)||!x.b&&has(d)||x.hold&&set.some(r=>MAO_D[r.d.k].hold)||d=='rev'&&n==2||(k=='color'||k=='samec')&&(d=='skip'||d=='rev')||(d=='all'||d=='each')&&(has('all')||has('each')))continue;l.push([k,o||d,MAO_WC[k]*MAO_WD[d]*(MAO_WC[k]<=12&&MAO_WD[d]<=1.5?.05:1)])}
  if(!l.length)return null;let x=Math.random()*l.reduce((s,e)=>s+e[2],0),q=l[l.length-1];for(const e of l)if((x-=e[2])<0){q=e;break}const [k,d]=q,t=MAO_C[k].t;
  const r={c:Object.assign({k},MAO_C[k].mk?MAO_C[k].mk(n):{}),d:Object.assign({k:d},MAO_D[d].mk?MAO_D[d].mk():{}),t,by:null,n:0,broke:{}};
  if(MAO_D[d].b){const use=b=>set.filter(z=>z.d.b==b).length,lo=Math.min(...MAO_BK.map(use));r.d.b=maoPick(MAO_BK.filter(b=>use(b)==lo))} // spread the buttons around
  return r}
/* a game starts with three: the one about being down to a single card, and two more. Each round adds one, so there are six by the end */
const MAO_START=2;
function maoSet(n){const s=[{c:{k:'one'},d:{k:'btn',b:maoPick(MAO_BK)},t:-1,by:null,n:0,broke:{}}];for(let i=0;i<MAO_START;i++){const r=maoRule(s,n);if(r)s.push(r)}return s}
function maoOpts(G){const o=[];for(let i=0;i<3;i++){const r=maoRule(G.rules,G.n,o.map(z=>z.c.k));if(r)o.push(r)}return o}
function maoNew(names,ids,now,kid){const n=names.length,G={n,names,ids,kid:kid?1:0,rules:maoSet(n),score:names.map(()=>0),got:names.map(()=>0),hist:[],round:0,first:maoR(n),ev:[],away:[],color:0};maoRound(G,now);return G}
const maoMs=(G,ms)=>G.kid?ms*1.5:ms;
function maoRound(G,now){const d=[];const h=G.n>7?5:G.n>5?6:7;for(let k=0;k<Math.ceil(G.n*h*1.6/52);k++)for(let i=0;i<52;i++)d.push(k*52+i);maoMix(d);
  Object.assign(G,{phase:'play',round:G.round+1,deck:d,hands:G.names.map(()=>d.splice(0,h)),dir:1,turnNo:0,plays:0,ob:[],early:[],must:null,all:null,hold:null,fast:null,last:null,down:0,show:null,drew:false,pens:[],grace:{},fp:{},pt:{},opts:null,pick:-1,run:0,hn:0,hk:'i',try:null,quit:[],cid:1});
  G.pile=[G.deck.pop()];G.hist=G.pile.slice();G.hl=[{p:-1,c:G.pile[0],id:0}];G.turn=(G.first+G.round-1)%G.n;G.was=-1;maoClock(G,now);maoEv(G,'deal')}
const maoEv=(G,k,o)=>G.ev.push(Object.assign({k},o)),maoClock=(G,now)=>{G.turnAt=now;G.dur=maoMs(G,MAO.turn);G.turnEnd=now+G.dur};
const maoStepTo=(G,p,k=1)=>((p+G.dir*k)%G.n+G.n)%G.n,maoFits=(G,c)=>{const t=G.pile[G.pile.length-1];return maoS(c)==maoS(t)||maoN(c)==maoN(t)};
function maoGive(G,p,n){for(let i=0;i<n;i++){if(!G.deck.length){if(G.pile.length<2)return;const t=G.pile.pop();G.deck=maoMix(G.pile);G.pile=[t]}G.hands[p].push(G.deck.pop())}}
/* id is the played card it was about (see G.hl): it gets a mark in that player's color. late: the last one to press, which isn't a miss */
function maoPen(G,p,n,why,now,ri,id,late){const e=id!=null&&G.hl.find(x=>x.id==id);if(e&&!(e.x=e.x||[]).includes(p)){e.x.push(p);if(!G.try)G.hk='s'}if(ri!=null&&!late)maoMiss(G,ri);maoGive(G,p,n);G.got[p]+=n;if(ri!=null)[].concat(ri).forEach(i=>{const b=G.rules[i].broke;b[p]=(b[p]||0)+1});G.pens.unshift({p,n,why,t:now});G.pens=G.pens.slice(0,6);maoEv(G,'pen',{p,n,why})}
function maoNext(G,now,k=1){G.was=G.turn;G.wasAt=now;G.turn=maoStepTo(G,G.turn,k);G.turnNo++;maoClock(G,now);if(G.hold)G.turnEnd=Math.max(G.turnEnd,G.hold.until+G.dur)}
function maoOwe(G,p,b,ri,now){const id=maoTop(G).id;const o=G.ob.find(o=>o.p==p&&o.b==b),t=now+maoMs(G,MAO.owe);if(o){o.until=t;o.c=id;o.ri.push(ri)}else G.ob.push({p,b,c:id,ri:[ri],until:t,s:Math.random()})}
/* the row of cards everybody can see: what was played and by whom, newest first. A card that isn't allowed shows up too, and goes back a moment later */
/* G.hl is the row of cards everybody sees: the ones that were played and, marked bad, the ones that had to be taken back. Those stay in the row, grayed out, because a mistake is a clue too */
const maoTop=G=>G.hl.find(x=>!x.bad),maoRow=(G,k)=>{G.hn++;G.hk=k},maoTry=(G,p,c,now)=>{const id=G.cid=(G.cid||0)+1;G.try={p,c,id,until:now+1900};G.hl.unshift({p,c,id,x:[p],bad:1});G.hl=G.hl.slice(0,12);maoRow(G,'i');maoEv(G,'try',{p,c})};
/* a card goes down: see which rules it sets off */
function maoPlay(G,p,c,now){const h=G.hands[p];h.splice(h.indexOf(c),1);G.pile.push(c);G.hist.push(c);G.hist=G.hist.slice(-4);G.plays++;G.try=null;const id=G.cid=(G.cid||0)+1;G.hl.unshift({p,c,id});G.hl=G.hl.slice(0,12);maoRow(G,'i');G.run=G.run&&maoS(c)==maoS(maoL(G.hist,2))?G.run+1:1;const x={drew:G.drew,run:G.run,left:h.length,plays:G.plays},hit=G.rules.map((r,i)=>i).filter(i=>{const r=G.rules[i];return MAO_C[r.c.k].ok(r.c,G.hist,x)}),out=!h.length;
  G.drew=false;G.fast=null;G.must=null;maoEv(G,'play',{p,c});const D={};hit.forEach(i=>{const r=G.rules[i];r.n++;D[r.d.k]=i});let k=1;
  if(D.rev!=null)G.dir=-G.dir;if(D.skip!=null)k=2;const nx=maoStepTo(G,p,k);
  hit.forEach(i=>{const d=G.rules[i].d;if(d.k=='btn')maoOwe(G,p,d.b,i,now);else if(d.k=='draw')maoOwe(G,p,'draw',i,now);else if(d.k=='next'&&!out)maoOwe(G,nx,d.b,i,now);else if(d.k=='all'||d.k=='each')G.all={b:d.b,ri:i,each:d.k=='each',c:id,done:[],until:now+maoMs(G,MAO.owe)+1500,s:Math.random()}});
  if(out){G.last={p,until:now+(G.ob.some(o=>o.p==p)||G.all?maoMs(G,MAO.owe)+1700:MAO.last)};G.turnEnd=G.last.until+G.dur;maoEv(G,'last',{p})}
  else{if(D.green!=null){G.must=D.green;G.mustC=id}if(D.wait!=null)G.hold={k:'wait',c:id,ri:D.wait,until:now+G.rules[D.wait].d.v*1000,fined:[],s:Math.random()};if(D.gong!=null)G.hold={k:'gong',c:id,ri:D.gong,until:now+4000+maoR(4500),fined:[],s:Math.random()};
    if(D.rotate!=null){G.hands=G.hands.map((_,i)=>G.hands[maoStepTo(G,i,-1)]);maoEv(G,'rotate',{dir:G.dir})}
    if(D.mix!=null){const l=G.hands.map(z=>z.length),a=maoMix(G.hands.flat());G.hands=l.map(z=>a.splice(0,z));maoEv(G,'mix')}
    if(D.down!=null){G.down=now+5000;maoEv(G,'down')}if(D.show!=null){G.show={p,until:now+5000};maoEv(G,'show',{p})}}
  maoSoon(G,now);maoNext(G,now,k);if(D.fast!=null&&!out)G.fast={p:G.turn,c:id,ri:D.fast,until:now+maoMs(G,G.rules[D.fast].d.v*1000),s:Math.random()}}
/* somebody presses a button they owe. true if they did owe it */
function maoHit(G,p,v,now){const i=G.ob.findIndex(o=>o.p==p&&o.b==v),al=G.all&&G.all.b==v&&!G.all.done.includes(p);
  if(i>=0){G.ob.splice(i,1);G.grace[p]={b:v,t:now+2500};if(G.last&&G.last.p==p&&!G.all&&!G.ob.some(o=>o.p==p))G.last.until=now+700}
  if(al){G.all.done.push(p);G.grace[p]={b:v,t:now+2500};const left=G.names.map((_,q)=>q).filter(q=>!G.all.done.includes(q)&&!G.away[q]);if(left.length<=(G.all.each?0:1)){if(left.length)maoPen(G,left[0],1,`being the last to ${MAO_B[v][1]}`,now,G.all.ri,G.all.c,1);if(left.length)G.grace[left[0]]={b:v,t:now+2500};G.all=null}}
  return i>=0||al}
/* A button nobody asked for isn't a mistake right away. It waits a moment in G.early, because a quick thumb can press the button before the card it goes with has left the phone (or while it's still on its way). If that card comes, the button counts */
function maoSoon(G,now){G.early=(G.early||[]).filter(e=>now>=e.until||!maoHit(G,e.p,e.b,now))}
const maoTooSoon=(G,p,now)=>{if(!G.hold)return false;if(!G.hold.fined.includes(p)&&!(p==G.was&&now-G.wasAt<900)){G.hold.fined.push(p);maoPen(G,p,1,'not waiting',now,G.hold.ri,G.hold.c)}return true};
function maoAct(G,p,a,v,now){if(a=='pick'){if(G.phase!='add'||p!=G.pick||!G.opts[+v])return false;const r=G.opts[+v];r.by=p;G.rules.push(r);G.phase='ready';G.readyEnd=now+5000;maoEv(G,'added',{p});return true}
  if(a=='deal'){if(G.phase!='told')return false;G.rules=maoSet(G.n);maoRound(G,now);return true}
  if(G.phase!='play'||!(p>=0&&p<G.n))return false;if(a=='quit')return maoQuit(G,p,now);
  if(a=='btn'){if(!MAO_B[v]||now-(G.pt[p]||-1e9)<350)return false;G.pt[p]=now;maoEv(G,'btn',{p,b:v});
    if(maoHit(G,p,v,now)||G.grace[p]&&G.grace[p].b==v&&now<G.grace[p].t)return true;if(maoTooSoon(G,p,now))return true;
    if(G.fp[p]!==G.turnNo&&!(G.early=G.early||[]).some(e=>e.p==p&&e.b==v))G.early.push({p,b:v,n:G.turnNo,id:maoTop(G).id,until:now+MAO.early});return true}
  if(a=='draw'){const i=G.ob.findIndex(o=>o.p==p&&o.b=='draw');if(i>=0){G.ob.splice(i,1);maoGive(G,p,1);maoEv(G,'drew',{p});return true}
    if(G.last)return false;if(maoTooSoon(G,p,now))return true;if(p!=G.turn){if(p==G.was&&now-G.wasAt<900||G.fp[p]===G.turnNo)return false;G.fp[p]=G.turnNo;maoPen(G,p,1,'drawing out of turn',now);return true}
    G.fast=null;maoGive(G,p,1);maoEv(G,'drew',{p});G.drew=true;maoNext(G,now);return true}
  if(a=='card'){const c=+v;if(G.last||!G.hands[p].includes(c))return false;const q=G.pens[0];if(maoTooSoon(G,p,now)){if(G.pens[0]!==q)maoTry(G,p,c,now);return true}
    if(p!=G.turn){if(p==G.was&&now-G.wasAt<900||G.fp[p]===G.turnNo)return false;G.fp[p]=G.turnNo;maoTry(G,p,c,now);maoPen(G,p,1,'playing out of turn',now);return true}
    const m=G.must!=null;if(m?maoS(c)!=2:!maoFits(G,c)){G.fast=null;maoTry(G,p,c,now);maoPen(G,p,1,m?'failure to play green':'playing the wrong color',now,m?G.must:null,m?G.mustC:null);maoNext(G,now);return true}
    maoPlay(G,p,c,now);return true}
  return false}
function maoStep(G,now){if(G.phase=='add'){if(now>=G.addEnd||G.away[G.pick]&&now>G.addEnd-39000){maoAct(G,G.pick,'pick',maoR(G.opts.length),now);return true}return false}
  if(G.phase=='told')return now>=G.tellEnd?maoAct(G,0,'deal',0,now):false;
  if(G.phase=='ready'){if(now>=G.readyEnd){maoRound(G,now);return true}return false}if(G.phase!='play')return false;let did=false;if(G.try&&now>=G.try.until){G.try=null;G.hk='s';did=true}
  G.ob.filter(o=>now>=o.until||G.away[o.p]).forEach(o=>{G.ob.splice(G.ob.indexOf(o),1);did=true;if(G.away[o.p])return;G.grace[o.p]={b:o.b,t:now+2500};maoPen(G,o.p,o.b=='draw'?2:1,o.b=='draw'?'failure to draw a card':MAO_B[o.b][2],now,o.ri,o.c)});
  if(G.early&&G.early.some(e=>now>=e.until)){const l=G.early.filter(e=>now>=e.until);G.early=G.early.filter(e=>now<e.until);l.forEach(e=>{if(G.fp[e.p]===e.n||G.away[e.p])return;G.fp[e.p]=e.n;did=true;maoPen(G,e.p,1,MAO_B[e.b][3],now,null,e.id)})}
  if(G.all&&now>=G.all.until){const a=G.all;G.all=null;did=true;let any=0;G.names.forEach((_,q)=>{if(!a.done.includes(q)&&!G.away[q]){any=1;G.grace[q]={b:a.b,t:now+2500};maoPen(G,q,1,MAO_B[a.b][2],now,a.ri,a.c,1)}});if(any)maoMiss(G,a.ri)}
  if(G.hold&&now>=G.hold.until){if(G.hold.k=='gong'){G.color=(G.color+1)%6;maoEv(G,'gong')}G.hold=null;did=true}
  if(G.down&&now>=G.down){G.down=0;did=true}if(G.show&&now>=G.show.until){G.show=null;did=true}
  if(G.last){if(now>=G.last.until){const p=G.last.p;G.last=null;did=true;if(!G.hands[p].length)maoEnd(G,p,now);else{maoClock(G,now);maoEv(G,'back',{p})}}return did}
  if(G.fast&&now>=G.fast.until){const f=G.fast;G.fast=null;if(!G.away[f.p])maoPen(G,f.p,1,'playing too slowly',now,f.ri,f.c);did=true}
  if(now>=G.turnEnd||G.away[G.turn]&&now-G.turnAt>3500&&!G.hold){if(!G.away[G.turn])maoPen(G,G.turn,1,'falling asleep',now);else maoGive(G,G.turn,1);G.fast=null;G.drew=true;maoNext(G,now);did=true}
  if(G.turnNo>30*G.n){maoEnd(G,-1,now);did=true}return did}
/* giving up: more than half the people (computers don't get a say) and the round is over. Everybody sees the rules, and since the secret's out, the next round gets a new set */
const maoNeed=G=>{const h=G.names.map((_,i)=>i).filter(i=>(!G.hum||G.hum.includes(i))&&!G.away[i]);return{have:h.filter(i=>G.quit.includes(i)).length,need:Math.floor(h.length/2)+1}};
function maoQuit(G,p,now){G.quit=G.quit.includes(p)?G.quit.filter(x=>x!=p):[...G.quit,p];const q=maoNeed(G);if(q.have>=q.need)maoEnd(G,-2,now);return true}
function maoEnd(G,w,now){G.left=G.hands.map(h=>h.length);G.left.forEach((n,i)=>G.score[i]+=n);G.won=w;Object.assign(G,{ob:[],early:[],all:null,hold:null,fast:null,last:null,down:0,show:null});
  if(G.round>=MAO.rounds){G.phase='over';return maoEv(G,'over')}
  if(w==-2){G.phase='told';G.tellEnd=now+90000;return maoEv(G,'told')}
  const on=G.names.map((_,i)=>i).filter(i=>!G.away[i]),l=on.length?on:[0],mx=Math.max(...l.map(i=>G.left[i])),t=l.filter(i=>G.left[i]==mx),ms=Math.max(...t.map(i=>G.score[i]));G.pick=maoPick(t.filter(i=>G.score[i]==ms));G.opts=maoOpts(G);G.phase='add';G.addEnd=now+45000;maoEv(G,'round',{w})}
/* the computer players: they catch on to a rule the more often somebody breaks it. Gives [what, with what, how long to think] */
function maoBot(G,p){const kn=(ri,s)=>[].concat(ri).some(i=>{const r=G.rules[i];return r.by==p||(s*97+p*.37)%1<Math.min(.92,.35+.15*Object.values(r.broke).reduce((a,b)=>a+b,0))});
  if(G.phase=='add')return p==G.pick?['pick',maoR(G.opts.length),4000]:null;if(G.phase!='play')return null;
  const o=G.ob.find(o=>o.p==p&&kn(o.ri,o.s));if(o)return[o.b=='draw'?'draw':'btn',o.b,900+maoR(1900)];if(G.all&&!G.all.done.includes(p)&&kn(G.all.ri,G.all.s))return['btn',G.all.b,800+maoR(2600)];
  if(p!=G.turn||G.last)return null;if(G.hold&&(G.hold.fined.includes(p)||kn(G.hold.ri,G.hold.s)))return null;const f=G.hands[p].filter(c=>G.must!=null&&kn(G.must,(G.plays*.618+.21)%1)?maoS(c)==2:maoFits(G,c)),ms=G.fast&&kn(G.fast.ri,G.fast.s)?900+maoR(900):1700+maoR(2400);if(!f.length)return['draw',0,ms];
  const cnt=c=>G.hands[p].filter(d=>maoS(d)==maoS(c)).length;f.sort((a,b)=>cnt(b)-cnt(a));return['card',f[Math.random()<.7?0:maoR(f.length)],ms]}
