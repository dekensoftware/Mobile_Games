/* ---------- Rummy: draw, make sets and runs, add to any meld on the table, discard; going out scores everyone else's leftover cards ---------- */
const RU_T=100,RUR=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const ruVal=c=>c.r==1?1:c.r>10?10:c.r,ruNm=c=>RUR[c.r]+SU[c.s];
const ruSeats=st=>st.n==2?[0,2]:[0,1,2,3];
function ruNew(seed,mode){const st={mode,seed,n:mode=='hq'?4:2,handNo:0,scores:[0,0,0,0],hands:[[],[],[],[]],stock:[],disc:[],melds:[],turn:0,phase:'draw',sel:[],msg:'',took:null,trick:[],won:[[],[],[],[]],trickNo:0,hx:[]};ruDeal(st);return st}
function ruDeal(st){
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  const seats=ruSeats(st),k=st.n==2?10:7;st.hands=[[],[],[],[]];
  for(let j=0;j<k;j++)seats.forEach(p=>{const c=d.pop();c.up=p==0;st.hands[p].push(c)});
  const t=d.pop();t.up=true;st.disc=[t];st.stock=d;st.melds=[];st.sel=[];st.took=null;st.phase='draw';st.msg='';st.trickNo=0;
  st.turn=seats[st.handNo%seats.length];hsort(st.hands[0]);
}
function ruIsSet(cs){return cs.length>=3&&cs.length<=4&&cs.every(c=>c.r==cs[0].r)&&new Set(cs.map(c=>c.s)).size==cs.length}
function ruRun(cs){ // the cards in order if they make a run (ace low or high, never around the corner)
  if(cs.length<3||!cs.every(c=>c.s==cs[0].s))return null;
  for(const hi of [false,true]){const v=c=>c.r==1&&hi?14:c.r,s=cs.slice().sort((a,b)=>v(a)-v(b));if(s.every((c,i)=>!i||v(c)==v(s[i-1])+1))return s}
  return null}
const ruValid=cs=>ruIsSet(cs)||!!ruRun(cs),ruShow=m=>ruRun(m)||m.slice().sort((a,b)=>a.s-b.s);
function ruCands(h){ // every set and run that can be made from these cards
  const out=[],byR={};h.forEach(c=>(byR[c.r]=byR[c.r]||[]).push(c));
  for(const r in byR){const g=byR[r];if(g.length==3)out.push(g.slice());if(g.length==4){out.push(g.slice());for(let a=0;a<4;a++)out.push(g.filter((x,i)=>i!=a))}}
  for(let s=0;s<4;s++){const m={};h.filter(c=>c.s==s).forEach(c=>{m[c.r]=c;if(c.r==1)m[14]=c});
    for(let a=1;a<=12;a++){const seg=[];for(let v=a;v<=14;v++){if(!m[v])break;seg.push(m[v]);if(seg.length>=3&&new Set(seg.map(c=>c.id)).size==seg.length)out.push(seg.slice())}}}
  return out}
function ruBest(h){ // the melds that put down the most (and the most points)
  const C=ruCands(h);let best={v:0,ms:[]};
  (function go(i,used,ms,v){if(v>best.v)best={v,ms:ms.slice()};for(let k=i;k<C.length;k++){const m=C[k];if(m.some(c=>used.has(c.id)))continue;
    m.forEach(c=>used.add(c.id));ms.push(m);go(k+1,used,ms,v+m.reduce((t,c)=>t+ruVal(c)+5,0));ms.pop();m.forEach(c=>used.delete(c.id))}})(0,new Set(),[],0);
  return best.ms}
const ruFitsAny=c=>S.melds.some(m=>ruValid([...m.cs,c]));
function ruKeep(c,h){ // how much a card is worth holding: partners for a set or a run
  let k=0;for(const x of h){if(x.id==c.id)continue;if(x.r==c.r)k+=6;else if(x.s==c.s){const d=Math.abs(x.r-c.r);if(d==1)k+=5;else if(d==2)k+=3}}return k}
function ruPickDiscard(p){const h=S.hands[p],ok=h.filter(c=>h.length==1||!S.took||c.id!=S.took);
  return ok.reduce((b,c)=>{const v=ruVal(c)-ruKeep(c,h)+(ruFitsAny(c)?-20:0);return !b||v>b.v?{c,v}:b},null).c}
function ruWantsDisc(p){const t=S.disc[S.disc.length-1];if(!t)return false;
  if(ruFitsAny(t))return true;return ruBest([...S.hands[p],t]).some(m=>m.includes(t))}
// ---- a turn ----
function ruDraw(p,fromDisc){
  if(S.net&&p==0)return netAct('ruDraw',[fromDisc]);
  if(S.phase!='draw'||S.turn!=p)return;
  if(!fromDisc&&!S.stock.length){if(S.disc.length<=1)return ruOut(-1);const top=S.disc.pop();S.stock=shuffle(S.disc.map(c=>(c.up=false,c)));S.disc=[top];toast('The discards were shuffled into a new pile')}
  const c=fromDisc?S.disc.pop():S.stock.pop();c.up=p==0;S.hands[p].push(c);S.took=fromDisc?c.id:null;S.phase='play';S.sel=[];
  S.msg=p?`${SEAT[p]} ${fromDisc?'took the '+ruNm(c):'drew from the pile'}`:'';
  if(p==0){hsort(S.hands[0]);touched=true;startTimer();S.fresh=c.id}
  render();save();ruKick();
}
function ruMeld(p,cs){if(S.net&&p==0)return netAct('ruMeld',[cs]);const ids=cs.map(c=>c.id);S.hands[p]=S.hands[p].filter(c=>!ids.includes(c.id));cs.forEach(c=>c.up=true);S.melds.push({cs:ruShow(cs),by:p});S.sel=[]}
function ruLayOff(p,cs,mi){if(S.net&&p==0)return netAct('ruLayOff',[cs,mi]);const m=S.melds[mi],ids=cs.map(c=>c.id);S.hands[p]=S.hands[p].filter(c=>!ids.includes(c.id));cs.forEach(c=>c.up=true);m.cs=ruShow([...m.cs,...cs]);S.sel=[]}
function ruDiscard(p,c){
  if(S.net&&p==0)return netAct('ruDiscard',[c]);
  const h=S.hands[p];h.splice(h.findIndex(x=>x.id==c.id),1);c.up=true;S.disc.push(c);S.sel=[];S.took=null;S.fresh=null;
  if(p)S.msg=`${SEAT[p]} threw away the ${ruNm(c)}`;
  if(!h.length)return ruOut(p);
  const seats=ruSeats(S);S.turn=seats[(seats.indexOf(p)+1)%seats.length];S.phase='draw';S.trickNo++;render();save();ruKick();
}
function ruAI(p){ // meld what it can, add to the table, then throw away its least useful card
  if(S.phase!='play'||S.turn!=p)return;
  let made=0;for(const m of ruBest(S.hands[p])){ruMeld(p,m);made++}
  for(let again=true;again;){again=false;for(const c of S.hands[p].slice()){const mi=S.melds.findIndex(m=>ruValid([...m.cs,c]));if(mi>=0){ruLayOff(p,[c],mi);made++;again=true}}}
  if(made)S.msg=`${SEAT[p]} put down ${made==1?'a meld':made+' melds and cards'}`;
  if(!S.hands[p].length)return ruOut(p);
  render();save();hhLater(()=>{if(S.phase=='play'&&S.turn==p)ruDiscard(p,ruPickDiscard(p))},made?1100:700);
}
function ruKick(){
  hhTok++;if(won&&!netHL||S.phase=='over')return;
  if(S.phase=='done')return hhLater(ruShowEnd,300);
  const p=S.turn;if(netHum(p))return;
  if(S.phase=='draw')hhLater(()=>ruDraw(p,ruWantsDisc(p)),900);
  else if(S.phase=='play')hhLater(()=>ruAI(p),900);
}
function ruOut(p){if(S.net)return; // a hand is over: the one who went out scores everyone else's cards
  const pts=p<0?0:ruSeats(S).filter(q=>q!=p).reduce((t,q)=>t+S.hands[q].reduce((a,c)=>a+ruVal(c),0),0);
  if(p>=0)S.scores[p]+=pts;S.hands.forEach(h=>h.forEach(c=>c.up=true));
  S.hx=S.hx||[];S.hx.push({w:p,pts});S.last={p,pts};S.phase=S.scores.some(v=>v>=RU_T)?'over':'done';
  S.msg=p<0?'The cards ran out. Nobody scores this hand.':p?`${SEAT[p]} went out and scores ${pts}.`:`You went out and score ${pts}!`;
  if(S.phase=='over'){const w=S.scores.indexOf(Math.max(...S.scores));S.winner=w;if(!netHL){won=true;stopTimer();D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(w==0)D.wins[S.mode]=(D.wins[S.mode]||0)+1}}
  render();save();hhLater(ruShowEnd,1400);
}
function ruShowEnd(){if(netHL)return;
  const seats=ruSeats(S),tab=`<p>${seats.map(q=>`${q?SEAT[q]:'You'} ${S.scores[q]}`).join(' · ')}</p>`;
  if(S.phase=='over'){const w=S.winner;if(S.daily)return dailyFinish(w==0);
    const show=()=>{$('wttl').textContent=w?SEAT[w]+' wins':'You win!';$('wtxt').innerHTML=`<p>${w?`${SEAT[w]} reached ${RU_T} first.`:`You reached ${RU_T} first.`}</p>${tab}<p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`;
      $('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false};
    return w==0?celebrate('confetti',show):show()}
  if(S.phase!='done')return;
  $('wttl').textContent=S.last.p==0?'You went out!':S.last.p<0?'No winner':`${SEAT[S.last.p]} went out`;
  $('wtxt').innerHTML=`<p>${S.msg}</p>${tab}<p>First to ${RU_T} wins.</p>`;$('bAgain').textContent='Next hand';$('bRetry').hidden=true;$('win').hidden=false;
}
function ruNextHand(){if(S.net){$('win').hidden=true;return netCardsSend({type:'next'})}S.handNo++;ruDeal(S);$('win').hidden=true;paintFaces();render();save();ruKick()}
// ---- your moves ----
function ruTap(e){
  const ce=e.target.closest('.card');if(!ce||S.turn!=0||!['draw','play'].includes(S.phase))return;const id=+ce.dataset.id,top=S.disc[S.disc.length-1];
  if(S.phase=='draw'){if(S.stock.some(c=>c.id==id))return ruDraw(0,false);if(top&&top.id==id)return ruDraw(0,true);return toast('Draw first: tap the pile or the top discard')}
  if(S.hands[0].some(c=>c.id==id)){const i=S.sel.indexOf(id);if(i>=0)S.sel.splice(i,1);else S.sel.push(id);S.fresh=null;render();return}
  const sel=S.hands[0].filter(c=>S.sel.includes(c.id));
  const mi=S.melds.findIndex(m=>m.cs.some(c=>c.id==id));
  if(mi>=0){if(!sel.length)return toast('Pick cards from your hand first, then tap a meld to add them');
    if(!ruValid([...S.melds[mi].cs,...sel])){shake(sel.map(c=>c.id));return toast('Those don’t fit on that meld')}
    ruLayOff(0,sel,mi);if(!S.hands[0].length)return ruOut(0);render();save();return}
  if(top&&top.id==id){if(sel.length==1)return ruTryDiscard(sel[0]);return toast('Pick one card to throw away')}
}
function ruTryDiscard(c){if(S.took==c.id&&S.hands[0].length>1){shake([c.id]);return toast('You can’t throw back the card you just picked up')}ruDiscard(0,c)}
function ruMsgClick(b){const a=b.dataset.a,sel=S.hands[0].filter(c=>S.sel.includes(c.id));
  if(a=='rustock')return ruDraw(0,false);if(a=='rudisc')return ruDraw(0,true);
  if(a=='rumeld'&&ruValid(sel)){ruMeld(0,sel);if(!S.hands[0].length)return ruOut(0);render();save();return}
  if(a=='rutoss'&&sel.length==1)return ruTryDiscard(sel[0]);
  if(a=='runext'&&S.phase=='done')return ruNextHand();
}
function ruHint(){
  if(S.turn!=0||!['draw','play'].includes(S.phase))return toast('Wait for your turn');
  if(S.phase=='draw')return toast(ruWantsDisc(0)?`Take the ${ruNm(S.disc[S.disc.length-1])}`:'Draw from the pile');
  const ms=ruBest(S.hands[0]);if(ms.length){S.sel=ms[0].map(c=>c.id);render();return toast('You can meld these')}
  const c=S.hands[0].find(c=>ruFitsAny(c));if(c){S.sel=[c.id];render();return toast(`The ${ruNm(c)} fits on a meld: tap that meld`)}
  const d=ruPickDiscard(0);S.sel=[d.id];render();toast(`Throw away the ${ruNm(d)}`);
}
function ruRender(){
  const {cw,ch,sp,BW,BH,ya,yb,cx,cy}=L,W=Math.min(BW,560),seats=ruSeats(S);
  const seat=[[cx-cw/2,BH+ch],[-cw*.72,cy-ch*.5],[cx-cw/2,-ch*.72],[BW-cw*.28,cy-ch*.5]];
  L.logo.style.display='none';els.forEach(e=>e.classList.remove('dim','tr'));
  for(let p=1;p<4;p++)S.hands[p].forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,S.phase=='done'||S.phase=='over'?'full':''));
  if(S.phase=='done'||S.phase=='over')for(const p of seats)if(p){const h=S.hands[p],o=Math.min(cw*.4,(W-40-cw)/Math.max(1,h.length-1));h.forEach((c,i)=>put(c,(p==1?cw*.2:p==3?BW-cw*1.2-(h.length-1)*o:cx-((h.length-1)*o+cw)/2)+i*o,p==2?ch*.32+30:cy-ch*.5,100+i,'side'))}
  const m=L.msg;m.hidden=false;m.classList.remove('bid');m.classList.add('ru');
  const h=S.hands[0],ok=S.phase=='play'&&S.turn==0,sel=h.filter(c=>S.sel.includes(c.id)),t=S.disc[S.disc.length-1];
  if(S.turn==0&&S.phase=='draw')m.innerHTML=`<span>Your turn: draw a card</span><button data-a="rustock">From the pile</button>${t?`<button data-a="rudisc">Take the ${ruNm(t)}</button>`:''}`;
  else if(ok){const can=sel.length>=3&&ruValid(sel);
    m.innerHTML=`<span>${sel.length?can?'That’s a meld!':sel.length==1?'Throw it away, or tap a meld to add it':'Tap a meld to add these, or pick a set or run':'Meld sets and runs, then throw one card away'}</span>${can?'<button data-a="rumeld">Meld</button>':''}${sel.length==1?'<button data-a="rutoss">Discard</button>':''}`}
  else if(S.phase=='done'||S.phase=='over')m.innerHTML=`<span>${S.msg}</span>`;
  else m.innerHTML=`<span>${S.msg?S.msg+' · ':''}${SEAT[S.turn]} is playing…</span>`;
  const mh=m.offsetHeight||44;m.style.top=(ya-8-mh/2)+'px';
  // the draw pile and the discards, just above the message and your hand
  const py=ya-mh-18-ch;
  S.stock.forEach((c,i)=>{c.up=false;put(c,cx-cw*1.2-Math.min(i,10)*.35,py-Math.min(i,10)*.35,10+i,'')});
  S.disc.forEach((c,i)=>{c.up=true;const last=i==S.disc.length-1;put(c,cx+cw*.2,py,10+i,last?'full':'')});
  // the melds on the table, packed into rows between the top seat and the piles
  const top=S.n==4?ch*.28+62:ch*.3+44,side=S.n==4?cw*.36:cw*.12,AW=BW-2*side,bottom=py-12;
  let ov=cw*.34,rs=ch*.58,rows;
  const pack=()=>{rows=[[]];let x=0;S.melds.forEach((m,i)=>{const w=cw+(m.cs.length-1)*ov;if(x&&x+w>AW){rows.push([]);x=0}rows[rows.length-1].push(i);x+=w+cw*.16})};
  pack();if(top+(rows.length-1)*rs+ch>bottom){ov=cw*.25;pack();rs=Math.max(ch*.36,Math.min(rs,(bottom-top-ch)/Math.max(1,rows.length-1)))}
  rows.forEach((r,ri)=>{const tw=r.reduce((t,i)=>t+cw+(S.melds[i].cs.length-1)*ov,0)+(r.length-1)*cw*.16;let x=cx-tw/2;
    r.forEach(i=>{const m=S.melds[i];m.cs.forEach((c,k)=>{c.up=true;put(c,x+k*ov,top+ri*rs,30+ri*20+k,k==m.cs.length-1?'':'side')});x+=cw+(m.cs.length-1)*ov+cw*.16})});
  // your hand, in up to two rows
  const n=h.length,r1=n>7?Math.ceil(n/2):0;
  h.forEach((c,i)=>{const row2=i>=r1,k=row2?i-r1:i,cnt=row2?n-r1:r1,sx=Math.min(sp,(W-16-cw)/Math.max(1,cnt-1)),x=cx-((cnt-1)*sx+cw)/2+k*sx;
    c.up=true;put(c,x,(row2?yb:ya)-(S.sel.includes(c.id)?ch*.22:0),(row2?60:20)+k,sx<cw*.62?'side':'')});
  if(S.fresh!=null&&els[S.fresh])els[S.fresh].classList.add('hint');
  // the seats
  L.lab.forEach((e,p)=>{if(!seats.includes(p)||p==0){e.hidden=true;return}e.hidden=false;const k=S.hands[p].length;
    if(S.n==4){e.className='seat two';e.style.cssText=p==1?`left:8px;top:${ch*.28+8}px;transform:none`:p==3?`right:8px;top:${ch*.28+8}px;transform:none`:`left:50%;transform:translateX(-50%);top:${ch*.28+8}px`} // all three across the top, clear of the melds
    e.textContent=S.n==4?`${SEAT[p]}\n${k} card${k==1?'':'s'} · ${S.scores[p]} pts`:`${SEAT[p]} · ${k} card${k==1?'':'s'} · ${S.scores[p]} pts`;e.classList.toggle('on',['draw','play'].includes(S.phase)&&S.turn==p)});
}
addGame({
  id:'rummy',name:'Rummy',cat:'Against the computer',
  modes:{hr:["Rummy · 2 players","2 players"],hq:["Rummy · 4 players","4 players"]},
  base:'hearts',
  svg:'<svg viewBox="0 0 100 100"><g transform="rotate(-18 50 80)"><rect x="22" y="22" width="38" height="54" rx="5" fill="#fff" stroke="#16181d" stroke-width="2"/><text x="30" y="42" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="16" fill="#c8102e">7♥</text></g><rect x="31" y="20" width="38" height="54" rx="5" fill="#fff" stroke="#16181d" stroke-width="2"/><text x="38" y="40" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="16" fill="#c8102e">8♥</text><g transform="rotate(18 50 80)"><rect x="40" y="22" width="38" height="54" rx="5" fill="#fff" stroke="#16181d" stroke-width="2"/><text x="47" y="42" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="16" fill="#c8102e">9♥</text></g></svg>',
  render(){ruRender();},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`Hand ${S.handNo+1} · You ${S.scores[0]} · to ${RU_T}`;},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'stock',p:S.stock},{t:'disc',p:S.disc});S.melds.forEach((m,i)=>a.push({t:'meld',i,p:m.cs}));return a},
  kick(){ruKick()},
  tap(e){clearHints();ruTap(e)},
  msgClick(b){ruMsgClick(b)},
  hint(){ruHint()},
  again(){if(S.phase!='done')return false;ruNextHand();return true;},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(500+5*(S.scores[0]-Math.max(...S.scores.slice(1)))+(win?200:0))));},
  line({win,nm,p,t}){return `Rummy${p} · ${win?'won':'lost'} with ${S.scores[0]} (best rival ${Math.max(...S.scores.slice(1))})`;},
  pic({win,t}){return (S.hx||[]).map(x=>x.w==0?`🃏+${x.pts}`:'▫️').join(' ');},
  mini({win}){return `${win?'🏆':'😬'} ${S.scores[0]} pts`;},
  help:m=>({t:'Rummy',goal:`Get rid of your cards by putting them down in sets and runs. Going out scores the cards left in everyone else’s hands. First to ${RU_T} wins.`,
 rules:[m=='hq'?'Four players get 7 cards each.':'Two players get 10 cards each.','On your turn, draw one card: the top of the face-down pile, or the top card of the discards.','Then put down any melds you can: a set is 3 or 4 cards of the same rank; a run is 3 or more cards in a row in one suit. An ace can be low (A-2-3) or high (Q-K-A), but not both.','You can also add cards to any meld already on the table, yours or anyone else’s.','End your turn by throwing one card on the discards. You can’t throw back the card you just took from the discards.','The first player with no cards left goes out. They score the cards left in everyone else’s hand: aces 1, number cards their number, face cards 10.','If the pile runs out, the discards are shuffled into a new pile.'],
 ui:['Tap the pile or the top discard (or the buttons) to draw.','Tap cards in your hand to pick them. When they make a set or run, tap Meld. To add to a meld on the table, pick the cards and tap that meld.','Pick one card and tap Discard (or tap the discard pile) to end your turn.','The card you just drew glows. Hint suggests what to do next.']})
});
