/* ---------- Mao: the rules, with no screens in here (tests/mao.js plays them).
   Match the color or the number, and get rid of your cards. There are also secret rules: a condition ("a blue kitten is played") and a result ("whoever played it honks").
   Nobody is told what they are, only what they did wrong. Each game has 2 that come up often, 1 sometimes, 1 rarely and 1 very rarely, plus one for being down to a single card.
   After every round, whoever has the most cards adds one more. Four rounds; the fewest cards left over wins.
   G.ob is who owes a button (or a card) and by when. G.hold is a stretch when nobody may do anything. maoStep moves time along, maoAct is a person doing something, and both leave G.ev for the screen. ---------- */
const MAO={rounds:4,turn:20000,owe:5000,last:3200},maoR=n=>Math.floor(Math.random()*n),maoPick=a=>a[maoR(a.length)],maoMix=a=>{for(let i=a.length-1;i>0;i--){const j=maoR(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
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
  nth:{t:1,mk:()=>({v:8+maoR(3)}),ok:(c,h,x)=>x.plays%c.v==0,tx:c=>`every ${c.v}th card is played`},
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
const MAO_W=[{btn:6,next:2,skip:1},{draw:3,btn:2,next:2,rev:2,skip:2,wait:2,fast:2},{gong:2,rotate:2,all:3,each:4,rev:1},{mix:4,down:2,show:2,rotate:1,gong:1}]; // which results go with how common a condition is
const maoText=r=>{const c=MAO_C[r.c.k].tx(r.c),d=MAO_D[r.d.k].tx(r.d);return `${/^every/.test(c)?`On ${c.replace(' is played','')} played`:'When '+c}, ${r.c.k=='one'?'they have to '+MAO_B[r.d.b][1]:d}.`};
/* a new rule that gets along with the ones already in the game: no condition twice, no surprise twice, and never both "wait" and "hurry" */
function maoRule(t,set,n,no=[]){const cs=Object.keys(MAO_C).filter(k=>MAO_C[k].t==t&&!set.some(r=>r.c.k==k)&&!no.includes(k));if(!cs.length)return null;const k=maoPick(cs),has=d=>set.some(r=>r.d.k==d);
  const w=Object.entries(MAO_W[t]).filter(([d])=>!(!MAO_D[d].b&&has(d)||MAO_D[d].hold&&set.some(r=>MAO_D[r.d.k].hold)||d=='rev'&&n==2||(k=='color'||k=='samec')&&d=='skip'||(d=='all'||d=='each')&&(has('all')||has('each'))));if(!w.length)return null;
  if(MAO_C[k].only)w.splice(0,99,[MAO_C[k].only,1]);let x=maoR(w.reduce((s,e)=>s+e[1],0)),d=w[0][0];for(const [q,m] of w){if((x-=m)<0){d=q;break}}
  const r={c:Object.assign({k},MAO_C[k].mk?MAO_C[k].mk(n):{}),d:Object.assign({k:d},MAO_D[d].mk?MAO_D[d].mk():{}),t,by:null,n:0,broke:{}};
  if(MAO_D[d].b){const use=b=>set.filter(z=>z.d.b==b).length,lo=Math.min(...MAO_BK.map(use));r.d.b=maoPick(MAO_BK.filter(b=>use(b)==lo))} // spread the buttons around
  return r}
function maoSet(n){const s=[{c:{k:'one'},d:{k:'btn',b:maoPick(MAO_BK)},t:-1,by:null,n:0,broke:{}}];[3,2,1,0,0].forEach(t=>{for(let i=0;i<30;i++){const r=maoRule(t,s,n);if(r)return s.push(r)}});return s}
function maoOpts(G){const o=[],try_=ts=>{for(let i=0;i<40;i++){const r=maoRule(maoPick(ts),G.rules,G.n,o.map(z=>z.c.k));if(r)return o.push(r)}};try_([0,1]);try_([1,2]);try_([2,3]);while(o.length<3){const l=o.length;try_([0,1,2,3]);if(o.length==l)break}return o}
function maoNew(names,ids,now,kid){const n=names.length,G={n,names,ids,kid:kid?1:0,rules:maoSet(n),score:names.map(()=>0),got:names.map(()=>0),hist:[],round:0,first:maoR(n),ev:[],away:[],color:0};maoRound(G,now);return G}
const maoMs=(G,ms)=>G.kid?ms*1.5:ms;
function maoRound(G,now){const d=[];const h=G.n>7?5:G.n>5?6:7;for(let k=0;k<Math.ceil(G.n*h*1.6/52);k++)for(let i=0;i<52;i++)d.push(k*52+i);maoMix(d);
  Object.assign(G,{phase:'play',round:G.round+1,deck:d,hands:G.names.map(()=>d.splice(0,h)),dir:1,turnNo:0,plays:0,ob:[],must:null,all:null,hold:null,fast:null,last:null,down:0,show:null,drew:false,pens:[],grace:{},fp:{},pt:{},opts:null,pick:-1,run:0,hn:0,hk:'i',try:null,quit:[]});
  G.pile=[G.deck.pop()];G.hist=G.pile.slice();G.hl=[{p:-1,c:G.pile[0]}];G.turn=(G.first+G.round-1)%G.n;G.was=-1;maoClock(G,now);maoEv(G,'deal')}
const maoEv=(G,k,o)=>G.ev.push(Object.assign({k},o)),maoClock=(G,now)=>{G.turnAt=now;G.dur=maoMs(G,MAO.turn);G.turnEnd=now+G.dur};
const maoStepTo=(G,p,k=1)=>((p+G.dir*k)%G.n+G.n)%G.n,maoFits=(G,c)=>{const t=G.pile[G.pile.length-1];return maoS(c)==maoS(t)||maoN(c)==maoN(t)};
function maoGive(G,p,n){for(let i=0;i<n;i++){if(!G.deck.length){if(G.pile.length<2)return;const t=G.pile.pop();G.deck=maoMix(G.pile);G.pile=[t]}G.hands[p].push(G.deck.pop())}}
function maoPen(G,p,n,why,now,ri){maoGive(G,p,n);G.got[p]+=n;if(ri!=null)[].concat(ri).forEach(i=>{const b=G.rules[i].broke;b[p]=(b[p]||0)+1});G.pens.unshift({p,n,why,t:now});G.pens=G.pens.slice(0,6);maoEv(G,'pen',{p,n,why})}
function maoNext(G,now,k=1){G.was=G.turn;G.wasAt=now;G.turn=maoStepTo(G,G.turn,k);G.turnNo++;maoClock(G,now);if(G.hold)G.turnEnd=Math.max(G.turnEnd,G.hold.until+G.dur)}
function maoOwe(G,p,b,ri,now){const o=G.ob.find(o=>o.p==p&&o.b==b),t=now+maoMs(G,MAO.owe);if(o){o.until=t;o.ri.push(ri)}else G.ob.push({p,b,ri:[ri],until:t,s:Math.random()})}
/* the row of cards everybody can see: what was played and by whom, newest first. A card that isn't allowed shows up too, and goes back a moment later */
const maoRow=(G,k)=>{G.hn++;G.hk=k},maoTry=(G,p,c,now)=>{G.try={p,c,until:now+1900};maoRow(G,'i');maoEv(G,'try',{p,c})};
/* a card goes down: see which rules it sets off */
function maoPlay(G,p,c,now){const h=G.hands[p];h.splice(h.indexOf(c),1);G.pile.push(c);G.hist.push(c);G.hist=G.hist.slice(-4);G.plays++;G.try=null;G.hl.unshift({p,c});G.hl=G.hl.slice(0,7);maoRow(G,'i');G.run=G.run&&maoS(c)==maoS(maoL(G.hist,2))?G.run+1:1;const x={drew:G.drew,run:G.run,left:h.length,plays:G.plays},hit=G.rules.map((r,i)=>i).filter(i=>{const r=G.rules[i];return MAO_C[r.c.k].ok(r.c,G.hist,x)}),out=!h.length;
  G.drew=false;G.fast=null;G.must=null;maoEv(G,'play',{p,c});const D={};hit.forEach(i=>{const r=G.rules[i];r.n++;D[r.d.k]=i});let k=1;
  if(D.rev!=null)G.dir=-G.dir;if(D.skip!=null)k=2;const nx=maoStepTo(G,p,k);
  hit.forEach(i=>{const d=G.rules[i].d;if(d.k=='btn')maoOwe(G,p,d.b,i,now);else if(d.k=='draw')maoOwe(G,p,'draw',i,now);else if(d.k=='next'&&!out)maoOwe(G,nx,d.b,i,now);else if(d.k=='all'||d.k=='each')G.all={b:d.b,ri:i,each:d.k=='each',done:[],until:now+maoMs(G,MAO.owe)+1500,s:Math.random()}});
  if(out){G.last={p,until:now+(G.ob.some(o=>o.p==p)||G.all?maoMs(G,MAO.owe)+1700:MAO.last)};G.turnEnd=G.last.until+G.dur;maoEv(G,'last',{p})}
  else{if(D.green!=null)G.must=D.green;if(D.wait!=null)G.hold={k:'wait',ri:D.wait,until:now+G.rules[D.wait].d.v*1000,fined:[],s:Math.random()};if(D.gong!=null)G.hold={k:'gong',ri:D.gong,until:now+4000+maoR(4500),fined:[],s:Math.random()};
    if(D.rotate!=null){G.hands=G.hands.map((_,i)=>G.hands[maoStepTo(G,i,-1)]);maoEv(G,'rotate',{dir:G.dir})}
    if(D.mix!=null){const l=G.hands.map(z=>z.length),a=maoMix(G.hands.flat());G.hands=l.map(z=>a.splice(0,z));maoEv(G,'mix')}
    if(D.down!=null){G.down=now+5000;maoEv(G,'down')}if(D.show!=null){G.show={p,until:now+5000};maoEv(G,'show',{p})}}
  maoNext(G,now,k);if(D.fast!=null&&!out)G.fast={p:G.turn,ri:D.fast,until:now+maoMs(G,G.rules[D.fast].d.v*1000),s:Math.random()}}
const maoTooSoon=(G,p,now)=>{if(!G.hold)return false;if(!G.hold.fined.includes(p)&&!(p==G.was&&now-G.wasAt<900)){G.hold.fined.push(p);maoPen(G,p,1,'not waiting',now,G.hold.ri)}return true};
function maoAct(G,p,a,v,now){if(a=='pick'){if(G.phase!='add'||p!=G.pick||!G.opts[+v])return false;const r=G.opts[+v];r.by=p;G.rules.push(r);G.phase='ready';G.readyEnd=now+5000;maoEv(G,'added',{p});return true}
  if(a=='deal'){if(G.phase!='told')return false;G.rules=maoSet(G.n);maoRound(G,now);return true}
  if(G.phase!='play'||!(p>=0&&p<G.n))return false;if(a=='quit')return maoQuit(G,p,now);
  if(a=='btn'){if(!MAO_B[v]||now-(G.pt[p]||-1e9)<350)return false;G.pt[p]=now;maoEv(G,'btn',{p,b:v});const i=G.ob.findIndex(o=>o.p==p&&o.b==v),al=G.all&&G.all.b==v&&!G.all.done.includes(p);
    if(i>=0){G.ob.splice(i,1);G.grace[p]={b:v,t:now+2500};if(G.last&&G.last.p==p&&!G.all&&!G.ob.some(o=>o.p==p))G.last.until=now+700}
    if(al){G.all.done.push(p);G.grace[p]={b:v,t:now+2500};const left=G.names.map((_,q)=>q).filter(q=>!G.all.done.includes(q)&&!G.away[q]);if(left.length<=(G.all.each?0:1)){if(left.length)maoPen(G,left[0],1,`being the last to ${MAO_B[v][1]}`,now,G.all.ri);if(left.length)G.grace[left[0]]={b:v,t:now+2500};G.all=null}}
    if(i>=0||al||G.grace[p]&&G.grace[p].b==v&&now<G.grace[p].t)return true;if(maoTooSoon(G,p,now))return true;
    if(G.fp[p]!==G.turnNo){G.fp[p]=G.turnNo;maoPen(G,p,1,MAO_B[v][3],now)}return true}
  if(a=='draw'){const i=G.ob.findIndex(o=>o.p==p&&o.b=='draw');if(i>=0){G.ob.splice(i,1);maoGive(G,p,1);maoEv(G,'drew',{p});return true}
    if(G.last)return false;if(maoTooSoon(G,p,now))return true;if(p!=G.turn){if(p==G.was&&now-G.wasAt<900||G.fp[p]===G.turnNo)return false;G.fp[p]=G.turnNo;maoPen(G,p,1,'drawing out of turn',now);return true}
    G.fast=null;maoGive(G,p,1);maoEv(G,'drew',{p});G.drew=true;maoNext(G,now);return true}
  if(a=='card'){const c=+v;if(G.last||!G.hands[p].includes(c))return false;const q=G.pens[0];if(maoTooSoon(G,p,now)){if(G.pens[0]!==q)maoTry(G,p,c,now);return true}
    if(p!=G.turn){if(p==G.was&&now-G.wasAt<900||G.fp[p]===G.turnNo)return false;G.fp[p]=G.turnNo;maoTry(G,p,c,now);maoPen(G,p,1,'playing out of turn',now);return true}
    const m=G.must!=null;if(m?maoS(c)!=2:!maoFits(G,c)){G.fast=null;maoTry(G,p,c,now);maoPen(G,p,1,m?'failure to play green':'playing the wrong color',now,m?G.must:null);maoNext(G,now);return true}
    maoPlay(G,p,c,now);return true}
  return false}
function maoStep(G,now){if(G.phase=='add'){if(now>=G.addEnd||G.away[G.pick]&&now>G.addEnd-39000){maoAct(G,G.pick,'pick',maoR(G.opts.length),now);return true}return false}
  if(G.phase=='told')return now>=G.tellEnd?maoAct(G,0,'deal',0,now):false;
  if(G.phase=='ready'){if(now>=G.readyEnd){maoRound(G,now);return true}return false}if(G.phase!='play')return false;let did=false;if(G.try&&now>=G.try.until){G.try=null;maoRow(G,'o');did=true}
  G.ob.filter(o=>now>=o.until||G.away[o.p]).forEach(o=>{G.ob.splice(G.ob.indexOf(o),1);did=true;if(G.away[o.p])return;G.grace[o.p]={b:o.b,t:now+2500};maoPen(G,o.p,o.b=='draw'?2:1,o.b=='draw'?'failure to draw a card':MAO_B[o.b][2],now,o.ri)});
  if(G.all&&now>=G.all.until){const a=G.all;G.all=null;did=true;G.names.forEach((_,q)=>{if(!a.done.includes(q)&&!G.away[q]){G.grace[q]={b:a.b,t:now+2500};maoPen(G,q,1,MAO_B[a.b][2],now,a.ri)}})}
  if(G.hold&&now>=G.hold.until){if(G.hold.k=='gong'){G.color=(G.color+1)%6;maoEv(G,'gong')}G.hold=null;did=true}
  if(G.down&&now>=G.down){G.down=0;did=true}if(G.show&&now>=G.show.until){G.show=null;did=true}
  if(G.last){if(now>=G.last.until){const p=G.last.p;G.last=null;did=true;if(!G.hands[p].length)maoEnd(G,p,now);else{maoClock(G,now);maoEv(G,'back',{p})}}return did}
  if(G.fast&&now>=G.fast.until){const f=G.fast;G.fast=null;if(!G.away[f.p])maoPen(G,f.p,1,'playing too slowly',now,f.ri);did=true}
  if(now>=G.turnEnd||G.away[G.turn]&&now-G.turnAt>3500&&!G.hold){if(!G.away[G.turn])maoPen(G,G.turn,1,'falling asleep',now);else maoGive(G,G.turn,1);G.fast=null;G.drew=true;maoNext(G,now);did=true}
  if(G.turnNo>30*G.n){maoEnd(G,-1,now);did=true}return did}
/* giving up: more than half the people (computers don't get a say) and the round is over. Everybody sees the rules, and since the secret's out, the next round gets a new set */
const maoNeed=G=>{const h=G.names.map((_,i)=>i).filter(i=>(!G.hum||G.hum.includes(i))&&!G.away[i]);return{have:h.filter(i=>G.quit.includes(i)).length,need:Math.floor(h.length/2)+1}};
function maoQuit(G,p,now){G.quit=G.quit.includes(p)?G.quit.filter(x=>x!=p):[...G.quit,p];const q=maoNeed(G);if(q.have>=q.need)maoEnd(G,-2,now);return true}
function maoEnd(G,w,now){G.left=G.hands.map(h=>h.length);G.left.forEach((n,i)=>G.score[i]+=n);G.won=w;Object.assign(G,{ob:[],all:null,hold:null,fast:null,last:null,down:0,show:null});
  if(G.round>=MAO.rounds){G.phase='over';return maoEv(G,'over')}
  if(w==-2){G.phase='told';G.tellEnd=now+90000;return maoEv(G,'told')}
  const on=G.names.map((_,i)=>i).filter(i=>!G.away[i]),l=on.length?on:[0],mx=Math.max(...l.map(i=>G.left[i])),t=l.filter(i=>G.left[i]==mx),ms=Math.max(...t.map(i=>G.score[i]));G.pick=maoPick(t.filter(i=>G.score[i]==ms));G.opts=maoOpts(G);G.phase='add';G.addEnd=now+45000;maoEv(G,'round',{w})}
/* the computer players: they catch on to a rule the more often somebody breaks it. Gives [what, with what, how long to think] */
function maoBot(G,p){const kn=(ri,s)=>[].concat(ri).some(i=>{const r=G.rules[i];return r.by==p||(s*97+p*.37)%1<Math.min(.92,.35+.15*Object.values(r.broke).reduce((a,b)=>a+b,0))});
  if(G.phase=='add')return p==G.pick?['pick',maoR(G.opts.length),4000]:null;if(G.phase!='play')return null;
  const o=G.ob.find(o=>o.p==p&&kn(o.ri,o.s));if(o)return[o.b=='draw'?'draw':'btn',o.b,900+maoR(1900)];if(G.all&&!G.all.done.includes(p)&&kn(G.all.ri,G.all.s))return['btn',G.all.b,800+maoR(2600)];
  if(p!=G.turn||G.last)return null;if(G.hold&&(G.hold.fined.includes(p)||kn(G.hold.ri,G.hold.s)))return null;const f=G.hands[p].filter(c=>G.must!=null&&kn(G.must,(G.plays*.618+.21)%1)?maoS(c)==2:maoFits(G,c)),ms=G.fast&&kn(G.fast.ri,G.fast.s)?900+maoR(900):1700+maoR(2400);if(!f.length)return['draw',0,ms];
  const cnt=c=>G.hands[p].filter(d=>maoS(d)==maoS(c)).length;f.sort((a,b)=>cnt(b)-cnt(a));return['card',f[Math.random()<.7?0:maoR(f.length)],ms]}
