/* ---------- Bullshit (on the card table): claim a rank, maybe lie, call it out ---------- */
const BSR=['','Aces','2s','3s','4s','5s','6s','7s','8s','9s','10s','Jacks','Queens','Kings'],BSP={honest:{bluff:.05,call:.8,extra:0},sly:{bluff:.3,call:.7,extra:.25},sharp:{bluff:.12,call:.6,extra:.08}};
function bsNew(seed){
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,seed!=null?prng(seed):undefined);
  const st={mode:'hb',seed,hands:[[],[],[],[]],pile:[],rank:1,turn:0,phase:'play',sel:[],last:null,trick:[],won:[[],[],[],[]],handNo:0,trickNo:0,scores:[0,0,0,0],msg:''};
  d.forEach((c,i)=>{c.up=i%4==0;st.hands[i%4].push(c)});
  const R_=seed!=null?prng(seed+77):Math.random,ps=['honest','sly','sharp'];for(let i=2;i>0;i--){const j=Math.floor(R_()*(i+1));[ps[i],ps[j]]=[ps[j],ps[i]]}
  st.persona=[null,...ps];st.turn=Math.floor(R_()*4);return st;
}
const bsSort=h=>h.sort((a,b)=>a.r-b.r||a.s-b.s);
function bsKick(){
  hhTok++;if(won||S.phase=='over')return;
  if(S.phase=='call'){S.callEnd=Math.max(S.callEnd||0,Date.now()+1500);return bsCallWindow()}
  if(S.phase=='reveal')return hhLater(bsTake,1200);
  if(S.phase=='play'&&S.turn!=0){const t=S.turn;hhLater(()=>{if(S.phase=='play'&&S.turn==t)bsPlay(t,bsPick(t))},900)}
}
function bsPick(p){ // which cards to put down (the count is always true; the rank may not be)
  const h=S.hands[p],r=S.rank,P=BSP[S.persona[p]||'sharp'],R_=Math.random;
  const have=h.filter(c=>c.r==r),ranks=[...new Set(h.map(c=>c.r))];
  const turnRank=k=>(r-1+4*k)%13+1; // the rank I'll be asked for k turns from now
  // an honest path out: my ranks are exactly the ones my next few turns ask for, so never lie
  if(ranks.every(x=>{for(let k=0;k<ranks.length;k++)if(turnRank(k)==x)return true;return false}))return have.length?have:h.slice(0,1);
  const wait=c=>{for(let k=1;k<=13;k++)if(turnRank(k)==c.r)return k;return 13};
  const spare=h.filter(c=>c.r!=r).sort((a,b)=>wait(b)-wait(a));
  // only claim four when you hold all four of that rank; otherwise someone holding one would know
  if(h.length<=3&&(have.length==h.length||R_()<P.bluff+.25))return h.slice(); // try to go out
  // holding all four of the rank asked for: nobody else can prove a four-card claim false, so sometimes dump four other cards instead
  if(have.length==4&&spare.length>=4&&h.length>=8&&R_()<P.bluff*.6)return spare.slice(0,4);
  if(have.length){const out=have.slice();if(out.length<3&&spare.length&&R_()<P.extra)out.push(spare[0]);return out}
  const n=spare.length>1&&R_()<P.bluff?2:1;return spare.slice(0,n);
}
function bsPlay(p,cards){
  if(S.phase!='play'||S.turn!=p||!cards.length||cards.length>4)return;
  const ids=cards.map(c=>c.id);S.hands[p]=S.hands[p].filter(c=>!ids.includes(c.id));
  cards.forEach(c=>{c.up=false;S.pile.push(c)});
  S.last={p,ids,n:cards.length,rank:S.rank};S.sel=[];S.trickNo++;S.phase='call';S.caller=null;S.callEnd=Date.now()+(p==0?1600:3600);
  if(p==0)touched=true;startTimer();render();save();bsCallWindow();
}
function bsLieOdds(q,me){ // how likely the last claim is a lie, judged only from what player `me` can see
  const L_=S.last,mine=S.hands[me].filter(c=>c.r==L_.rank).length,K=4-mine,n=L_.n;
  if(mine+n>4)return 1;
  const others=S.hands.reduce((t,h,i)=>t+(i==me?0:h.length),0)+n,f=Math.min(.95,(S.hands[q].length+n)/Math.max(1,others));
  const C=(a,b)=>{let r=1;for(let i=1;i<=b;i++)r=r*(a-b+i)/i;return r},px=x=>x<0||x>K?0:C(K,x)*f**x*(1-f)**(K-x);
  const truth=px(n)+(n<4?px(n+1)*.1:0),bluff=px(0)*({1:.85,2:.25,3:.06,4:.02}[n])+(n>1?px(n-1)*.15:0);
  let o=bluff/Math.max(1e-6,truth+bluff);
  if(!S.hands[q].length)o+=.25;else if(S.hands[q].length<=2)o+=.08;
  o-=Math.min(.15,S.pile.length*.008); // a big pile makes a wrong call costly
  return Math.max(0,Math.min(.97,o));
}
function bsCallWindow(){
  const L_=S.last,tok=hhTok;
  // the computer players each decide; the quickest suspicious one calls
  let best=null;
  for(let q=1;q<4;q++){if(q==L_.p)continue;
    const P=BSP[S.persona[q]],o=bsLieOdds(L_.p,q)+(Math.random()-.5)*.16;
    if(o>=P.call){const t=500+Math.random()*1800*(1.1-o);if(!best||t<best.t)best={q,t}}}
  const left=Math.max(250,S.callEnd-Date.now());
  if(best&&best.t<left)hhLater(()=>{if(S.phase=='call'&&!S.caller)bsCall(best.q)},best.t);
  hhLater(()=>{if(S.phase=='call'&&!S.caller)bsNoCall()},left);
  bsTick();
}
function bsTick(){ // countdown bar on your Bullshit button
  const b=L.msg&&L.msg.querySelector&&L.msg.querySelector('.bsbar');if(!b||S.phase!='call')return;
  const tot=S.callTot||(S.last.p==0?1600:3600),left=Math.max(0,S.callEnd-Date.now());b.style.width=(100*left/tot)+'%';
  if(left>0)requestAnimationFrame(bsTick);
}
function bsCall(q){
  if(S.phase!='call'||S.caller!=null||q==S.last.p)return;
  hhTok++;S.caller=q;const L_=S.last,cards=L_.ids.map(id=>S.pile.find(c=>c.id==id)),lie=cards.some(c=>c.r!=L_.rank);
  cards.forEach(c=>c.up=true);S.phase='reveal';
  const loser=lie?L_.p:q,n=S.pile.length;
  const bs=S.bst=S.bst||{};if(q==0){bs.c=(bs.c||0)+1;if(lie)bs.r=(bs.r||0)+1}if(L_.p==0&&lie)bs.caught=(bs.caught||0)+1;if(loser==0)bs.pick=(bs.pick||0)+1;
  S.msg=`${q?SEAT[q]:'You'} called Bullshit! ${lie?`${L_.p?SEAT[L_.p]+' was':'You were'} lying`:`${L_.p?SEAT[L_.p]+' was':'You were'} telling the truth`}. ${loser?SEAT[loser]+' takes':'You take'} the pile (${n} card${n>1?'s':''}).`;
  S.loser=loser;S.lie=lie;render();save();hhLater(bsTake,2600);
}
function bsTake(){ // the loser of a call picks up the pile
  if(S.phase!='reveal')return;const loser=S.loser;S.pile.forEach(c=>{c.up=loser==0;S.hands[loser].push(c)});S.pile=[];if(loser==0)bsSort(S.hands[0]);bsNext(!S.lie);
}
function bsNoCall(){S.msg='';bsNext(true)}
function bsNext(stood){ // stood: the last play stands (wasn't caught)
  const p=S.last.p;
  if(stood&&!S.hands[p].length)return bsEnd(p);
  S.rank=S.rank%13+1;S.turn=(p+1)%4;S.phase='play';S.caller=null;render();save();bsKick();
}
function bsEnd(p){
  S.phase='over';S.winner=p;won=true;stopTimer();D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(p==0)D.wins[S.mode]=(D.wins[S.mode]||0)+1;
  S.msg=p?`${SEAT[p]} got rid of every card.`:'You got rid of every card!';render();save();
  const show=()=>{if(S.daily)return dailyFinish(p==0);
    $('wttl').textContent=p?SEAT[p]+' wins':'You win!';$('wtxt').innerHTML=`<p>${p?`${SEAT[p]} went out first. You had ${S.hands[0].length} card${S.hands[0].length==1?'':'s'} left.`:'You went out first.'}</p><p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`;
    $('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false};
  if(p==0)celebrate('confetti',show);else hhLater(show,900);
}
function bsTap(e){
  if(S.phase=='over')return;
  const ce=e.target.closest('.card');if(!ce)return;const id=+ce.dataset.id;
  if(!S.hands[0].some(c=>c.id==id)||S.phase!='play'||S.turn!=0)return;
  const i=S.sel.indexOf(id);if(i>=0)S.sel.splice(i,1);else if(S.sel.length<4)S.sel.push(id);else{shake([id]);toast('You can play up to 4 cards')}
  render();save(false);
}
function bsMsgClick(b){
  if(S.net){if(b.dataset.a=='bsplay'&&S.phase=='play'&&S.turn==0&&S.sel.length)netCardsSend({type:'answer',vals:{sel:S.sel.map(String)}});else if(b.dataset.a=='bscall'&&S.phase=='call')netCardsSend({type:'call'});return}
  if(b.dataset.a=='bsplay'){const cs=S.hands[0].filter(c=>S.sel.includes(c.id));if(cs.length)bsPlay(0,cs)}
  else if(b.dataset.a=='bscall')bsCall(0);
}
function bsHint(){
  if(S.phase=='play'&&S.turn==0){S.sel=bsPick(0).map(c=>c.id).slice(0,4);render();return}
  if(S.phase=='call'&&S.last.p!=0){const o=bsLieOdds(S.last.p,0);return toast(o>=1?'You hold enough of those to know it’s a lie':o>.55?'Looks fishy':o>.35?'Could go either way':'Probably true')}
  toast('Wait for your turn');
}
function bsRender(){
  const {cw,ch,BW,yb,cx,cy}=L,W=Math.min(BW,560);
  const seat=[[cx-cw/2,L.BH+ch],[-cw*.72,cy-ch*.5],[cx-cw/2,-ch*.72],[BW-cw*.28,cy-ch*.5]];
  hhLogo();els.forEach(e=>e.classList.remove('dim','tr'));
  for(let p=1;p<4;p++)S.hands[p].forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,''));
  // the pile, face down, slightly messy; the last play sits on top
  const py=cy-ch*1.25;
  S.pile.forEach((c,i)=>{const j=(c.id*37)%11-5,show=S.phase=='reveal'&&S.last.ids.includes(c.id);
    const k=S.last?S.last.ids.indexOf(c.id):-1;put(c,show?cx-(S.last.n*cw*.62)/2+k*cw*.62:cx-cw/2+j*.8,show?py-ch*.08:py+((c.id*13)%7-3)*.6,10+i+(show?200:0),show?'full':'')});
  // your hand: up to 9 cards per row, so every corner shows
  const h=bsSort(S.hands[0]),n=h.length,rows=Math.max(1,Math.ceil(n/9)),per=Math.ceil(n/rows),rg=Math.min(ch*.46,(yb-cy-ch*.9)/Math.max(1,rows));
  h.forEach((c,i)=>{const row=Math.floor(i/per),k=i%per,cnt=Math.min(per,n-row*per),sp=Math.min(L.sp,(W-24-cw)/Math.max(1,cnt-1)),x=cx-((cnt-1)*sp+cw)/2+k*sp,y=yb-(rows-1-row)*rg-(S.sel.includes(c.id)?ch*.22:0);
    c.up=true;put(c,x,y,300+i,sp<cw*.62?'side':'');els[c.id].classList.toggle('dim',S.phase=='play'&&S.turn==0&&S.sel.length>=4&&!S.sel.includes(c.id))});
  L.lab[0].style.top=(yb-(rows-1)*rg-34-ch*.25)+'px';
  L.lab.forEach((e,p)=>{const k=S.hands[p].length;e.textContent=p%2?`${SEAT[p]}\n${k} card${k==1?'':'s'}`:`${p?SEAT[p]:'You'} · ${k} card${k==1?'':'s'}`;
    e.classList.toggle('on',S.phase=='play'&&S.turn==p);e.classList.toggle('pts',S.phase=='reveal'&&S.caller==p);e.classList.toggle('passd',S.phase=='call'&&S.last&&S.last.p==p)});
  const m=L.msg;m.hidden=false;m.classList.remove('bid');m.style.top=(cy+ch*.62)+'px';
  const need=`<b>${BSR[S.rank]}</b>`;
  if(S.phase=='play'&&S.turn==0)m.innerHTML=`<span>Your turn: play 1–4 cards as ${need}${S.hands[0].some(c=>c.r==S.rank)?'':' (you have none, so bluff)'}</span><button data-a="bsplay" ${S.sel.length?'':'disabled'}>${S.sel.length?`Play ${S.sel.length} as ${BSR[S.rank]}`:'Tap cards to pick them'}</button>`;
  else if(S.phase=='play')m.innerHTML=`<span>${SEAT[S.turn]} is playing ${need}…</span>`;
  else if(S.phase=='call')m.innerHTML=S.last.p==0?`<span>You played ${S.last.n} as ${BSR[S.last.rank]}… will anyone call it?</span><div class="bsbarw"><i class="bsbar"></i></div>`:
    `<span>${SEAT[S.last.p]} says: <b>${['','one','two','three','four'][S.last.n]||S.last.n} ${S.last.n==1?BSR[S.last.rank].replace(/s$/,''):BSR[S.last.rank]}</b></span><button data-a="bscall" class="bsno">Bullshit!</button><div class="bsbarw"><i class="bsbar"></i></div>`;
  else m.innerHTML=`<span>${S.msg}</span>`;
  if(S.phase=='over'&&!S.msg)m.hidden=true;
  requestAnimationFrame(bsTick);
}
addGame({
  id:'bullshit',name:'Bullshit',cat:'Against the computer',
  modes:{hb:["Bullshit · 4 players","4 players"]},
  base:'hearts',ownOrder:true,
  svg:'<svg viewBox="0 0 100 100"><g><path d="M20 82c-9 0-13-9-6-14-3-7 3-13 10-12 0-8 8-13 16-10 2-9 13-12 19-5 4-6 14-3 13 5 8 0 12 9 6 14 7 4 5 14-4 15H22Z" fill="#7a4a24"/><path d="M26 68c10 4 38 4 48 0M30 54c8 3 30 3 38 0" stroke="#5c3518" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="62" rx="6" ry="7" fill="#fff"/><ellipse cx="60" cy="62" rx="6" ry="7" fill="#fff"/><circle cx="41" cy="63" r="3" fill="#16181d"/><circle cx="59" cy="63" r="3" fill="#16181d"/><path d="M40 72q10 8 20 0" stroke="#16181d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 18c4 2 2 6-1 7" stroke="#7a4a24" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>',
  render(){bsRender();},
  head(B){$('ttl').textContent='Bullshit';$('stat').textContent=S.phase=='over'?'Game over':`Now: ${BSR[S.rank]} · pile ${S.pile.length}`;},
  kick(){bsKick()},
  tap(e){clearHints();bsTap(e)},
  msgClick(b){bsMsgClick(b)},
  hint(){bsHint()},
  points({win,t,par}){return S.winner==0?Math.max(400,1000-15*S.trickNo):Math.max(0,500-12*S.hands[0].length);},
  line({win,nm,p,t}){return `Bullshit${p} · ${S.winner==0?`went out first in ${S.trickNo} plays`:`${SEAT[S.winner]} went out; I had ${S.hands[0].length} left`}`;},
  pic({win,t}){const b=S.bst||{};return `📣 called ${b.c||0}${b.c?` (${b.r||0} right)`:''} · 🤥 caught ${b.caught||0}× · 💩 picked up ${b.pick||0}×`},
  mini({win}){return S.winner==0?'🏆 out first':`💩 ${S.hands[0].length} left`;},
  help:()=>({t:'Bullshit',goal:'Be the first to get rid of all your cards.',
 rules:['The whole deck is dealt to four players.','Turns go around the table asking for Aces, then 2s, 3s and so on up to Kings, then back to Aces.','On your turn, put 1 to 4 cards face down and say they are that rank. The number of cards is always true; the rank can be a lie.','After each play, anyone can call “Bullshit!” The cards are turned over. If any card isn’t the rank claimed, the player who lied takes the whole pile. If they were all honest, the caller takes the pile.','Play then moves to the next player and the next rank.','You win by playing your last cards without getting caught. If your last play is called and was a lie, you pick up the pile and keep going.'],
 ui:['Tap up to four cards to pick them, then tap Play.','When someone else plays, a red Bullshit! button appears with a shrinking timer bar. Tap it before the time runs out to call them out.','Hint picks cards for you, or during a call tells you how fishy the claim looks.','The computer players never peek. Each has a style: one rarely lies, one bluffs a lot, one calls often. Watch and figure out who is who.']})
});
