/* ---------- Sergeant Major (3-5-8): three players, 16 cards each; the dealer needs 8 tricks, the next player 5, the last 3 ---------- */
const SM_P=[0,1,3],SM_TG=[8,5,3],SMS=['♠','♥','♦','♣'],SMN=['spades','hearts','diamonds','clubs'];
const smNext=p=>SM_P[(SM_P.indexOf(p)+1)%3],smNm=c=>RK[c.r]+SU[c.s];
const smTarget=(st,p)=>SM_TG[(SM_P.indexOf(p)-SM_P.indexOf(st.dealer)+3)%3];
function smNew(seed,mode){const st={mode,seed,handNo:0,scores:[0,0,0,0],dealer:SM_P[Math.floor(Math.random()*3)],prev:null,hx:[],trick:[],won:[[],[],[],[]],trickNo:0,sel:[],recv:[]};smDeal(st);return st}
function smDeal(st){
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  Object.assign(st,{hands:[[],[],[],[]],won:[[],[],[],[]],tk:[0,0,0,0],trick:[],trickNo:0,trump:-1,sel:[],recv:[],msg:'',swaps:[],disc:[],swapMsg:''});
  for(let j=0;j<16;j++)SM_P.forEach(p=>{const c=d.pop();c.up=p==0;st.hands[p].push(c)});
  st.kitty=d;st.kitty.forEach(c=>c.up=false);hsort(st.hands[0]);
  st.ex=smExchanges(st);st.phase=st.ex.length?'give':'trump';st.turn=st.ex.length?st.ex[0].from:st.dealer;
}
function smExchanges(st){ // who gives cards to whom, from last hand's results: up players give one card per extra trick to down players
  if(!st.prev)return[];const diff=st.prev,ups=SM_P.filter(p=>diff[p]>0).sort((a,b)=>smTarget(st,b)-smTarget(st,a)),need={};SM_P.forEach(p=>{if(diff[p]<0)need[p]=-diff[p]});
  const out=[];for(const u of ups){let n=diff[u];const downs=SM_P.filter(p=>need[p]>0).sort((a,b)=>smTarget(st,a)-smTarget(st,b));
    for(const d of downs){if(!n)break;const k=Math.min(n,need[d]);out.push({from:u,to:d,n:k});n-=k;need[d]-=k}}
  return out}
function smGive(p,cards){ // the giver hands over junk; the receiver sends back their highest card of each of those suits
  if(S.net&&p==0)return netAct('smGive',[cards]);const st=S,x=st.ex[0];if(!x||x.from!=p||cards.length!=x.n)return;const H=st.hands;
  cards.forEach(c=>{H[p].splice(H[p].indexOf(c),1);H[x.to].push(c)});
  const back=[];cards.forEach(c=>{const hi=H[x.to].filter(y=>y.s==c.s&&!back.includes(y)).reduce((a,b)=>hv(b)>hv(a)?b:a);back.push(hi)});
  back.forEach(c=>{H[x.to].splice(H[x.to].indexOf(c),1);H[p].push(c)});
  H[0].forEach(c=>c.up=true);[1,3].forEach(q=>H[q].forEach(c=>c.up=false));
  st.swaps.push({from:p,to:x.to,gave:cards.map(smNm),got:back.map(smNm),gid:cards.map(c=>c.id),bid:back.map(c=>c.id)});
  st.recv=p==0?back.map(c=>c.id):x.to==0?cards.map(c=>c.id):[];
  st.msg=p==0?`You gave ${cards.map(smNm).join(' ')} and got back ${back.map(smNm).join(' ')}`:x.to==0?`${SEAT[p]} gave you ${cards.map(smNm).join(' ')} and took your ${back.map(smNm).join(' ')}`:`${SEAT[p]} swapped ${x.n} card${x.n>1?'s':''} with ${SEAT[x.to]}`;
  if(p==0||x.to==0){st.swapMsg=(st.swapMsg?st.swapMsg+'. ':'')+st.msg;st.msg=''}
  st.ex.shift();st.sel=[];hsort(H[0]);
  if(st.ex.length){st.turn=st.ex[0].from}else{st.phase='trump';st.turn=st.dealer}
  render();save();smKick()}
function smPickGive(p,n){ // the cards an up player is happiest to lose: low cards from short suits
  const h=S.hands[p].slice(),cnt=[0,0,0,0];h.forEach(c=>cnt[c.s]++);return h.sort((a,b)=>(hv(a)+cnt[a.s]*.8)-(hv(b)+cnt[b.s]*.8)).slice(0,n)}
function smPickTrump(p){const h=S.hands[p];let best=0,bv=-1;for(let s=0;s<4;s++){const cs=h.filter(c=>c.s==s),v=cs.length*3+cs.reduce((t,c)=>t+Math.max(0,hv(c)-9),0);if(v>bv){bv=v;best=s}}return best}
function smTrump(p,s){if(S.net&&p==0)return netAct('smTrump',[s]);const st=S;if(st.phase!='trump'||st.dealer!=p)return;st.trump=s;st.phase='discard';st.msg=p?`${SEAT[p]} named ${SMN[s]} as trumps`:'';st.recv=[];if(p==0)touched=true;startTimer();render();save();smKick()}
function smPickDiscard(p){ // four cards to throw out before taking the kitty: low cards, keeping trumps and aces, emptying short suits
  const st=S,h=st.hands[p],cnt=[0,0,0,0];h.forEach(c=>cnt[c.s]++);
  return h.slice().sort((a,b)=>{const k=c=>(c.s==st.trump?100:0)+(c.r==1?50:0)+hv(c)+cnt[c.s]*1.5;return k(a)-k(b)}).slice(0,4)}
function smDiscard(p,cs){if(S.net&&p==0)return netAct('smDiscard',[cs]);const st=S;if(st.phase!='discard'||st.dealer!=p||cs.length!=4)return;
  cs.forEach(c=>{st.hands[p].splice(st.hands[p].indexOf(c),1);c.up=false;st.disc.push(c)});
  st.kitty.forEach(c=>{c.up=p==0;st.hands[p].push(c)});st.recv=p==0?st.kitty.map(c=>c.id):[];st.kitty=[];hsort(st.hands[0]);
  st.phase='play';st.turn=smNext(st.dealer);st.sel=[];if(p)st.msg=`${SEAT[p]} picked up the kitty`;render();save();smKick()}
function smLegal(p){const st=S,h=st.hands[p];if(!st.trick.length)return h;const f=h.filter(c=>c.s==st.trick[0].c.s);return f.length?f:h}
function smWinner(){const st=S,t=st.trick,ls=t[0].c.s;let w=t[0];t.forEach(x=>{const tw=x.c.s==st.trump,ww=w.c.s==st.trump;if(tw&&!ww||x.c.s==w.c.s&&hv(x.c)>hv(w.c))w=x});return w}
function smPick(p){ // try to win every trick you can, as cheaply as you can
  const st=S,L_=smLegal(p),t=st.trick,cheap=a=>a.slice().sort((x,y)=>(x.s==st.trump)-(y.s==st.trump)||hv(x)-hv(y))[0],hi=a=>a.reduce((x,y)=>hv(y)>hv(x)?y:x);
  const seen=new Set([...st.won.flat(),...st.hands[p],...t.map(x=>x.c),...(p==st.dealer?st.disc:[])].map(c=>c.id));
  const boss=c=>{for(let r=1;r<=13;r++){const v=r==1?14:r;if(v>hv(c)&&!seen.has(c.s*13+r-1))return false}return true};
  if(!t.length){const b=L_.filter(c=>boss(c)&&c.s!=st.trump);if(b.length)return hi(b);
    const tr=L_.filter(c=>c.s==st.trump);if(tr.length>=5&&tr.some(boss))return hi(tr.filter(boss));
    const cnt=[0,0,0,0];L_.forEach(c=>cnt[c.s]++);const side=L_.filter(c=>c.s!=st.trump);const pool=side.length?side:L_;
    return pool.reduce((x,y)=>cnt[y.s]<cnt[x.s]||cnt[y.s]==cnt[x.s]&&hv(y)<hv(x)?y:x)}
  const w=smWinner(),beats=c=>{const tw=c.s==st.trump,ww=w.c.s==st.trump;return tw&&!ww||c.s==w.c.s&&hv(c)>hv(w.c)};
  const win=L_.filter(beats),last=t.length==2;
  if(win.length){const sure=last?win:win.filter(c=>c.s==st.trump||boss(c));if(sure.length)return cheap(sure);if(!last)return hi(win)}
  const junk=L_.filter(c=>c.s!=st.trump);return (junk.length?junk:L_).reduce((x,y)=>hv(y)<hv(x)?y:x)}
function smPlay(p,c){if(S.net&&p==0)return netAct('smPlay',[c]);const st=S;if(st.phase!='play'||st.turn!=p)return;const h=st.hands[p];h.splice(h.indexOf(c),1);c.up=true;st.trick.push({p,c});st.recv=[];st.sel=[];
  if(st.trick.length<3){st.turn=smNext(p);render();save();smKick();return}
  st.phase='collect';render();save();hhLater(smCollect,1100)}
function smCollect(){const st=S;if(st.phase!='collect')return;const w=smWinner();st.trick.forEach(x=>{x.c.up=false;st.won[w.p].push(x.c)});st.tk[w.p]++;st.trick=[];st.trickNo++;
  if(st.trickNo>=16)return smEnd();st.phase='play';st.turn=w.p;render();save();smKick()}
function smEnd(){const st=S,diff=[0,0,0,0];SM_P.forEach(p=>{diff[p]=st.tk[p]-smTarget(st,p);st.scores[p]+=diff[p]});st.prev=diff;st.hx.push(SM_P.map(p=>diff[p]));
  const big=SM_P.find(p=>st.tk[p]>=12),ten=SM_P.filter(p=>st.scores[p]>=10);
  const over=st.mode=='hm'?big!=null:ten.length>0;st.winner=st.mode=='hm'?big:ten.sort((a,b)=>st.scores[b]-st.scores[a])[0];
  st.phase=over?'over':'done';
  if(over&&!netHL){won=true;stopTimer();D.played=D.played||{};D.played[st.mode]=(D.played[st.mode]||0)+1;if(st.winner==0)D.wins[st.mode]=(D.wins[st.mode]||0)+1}
  render();save();hhLater(smShowEnd,1000)}
function smShowEnd(){if(netHL)return;const st=S,row=SM_P.map(p=>`<tr><td>${p?SEAT[p]:'You'}</td><td>${st.tk[p]}</td><td>${smTarget(st,p)}</td><td>${st.prev[p]>0?'+':''}${st.prev[p]}</td><td>${st.scores[p]}</td></tr>`).join('');
  const tab=`<table class="catab"><tr><th></th><th>Took</th><th>Target</th><th>Hand</th><th>Total</th></tr>${row}</table>`;
  if(st.phase=='over'){const w=st.winner;if(st.daily)return dailyFinish(w==0);const show=()=>{$('wttl').textContent=w?SEAT[w]+' wins':'You win!';
      $('wtxt').innerHTML=`<p>${st.mode=='hm'?`${w?SEAT[w]+' took':'You took'} ${st.tk[w]} tricks in one hand.`:`${w?SEAT[w]+' reached':'You reached'} +10.`}</p>${tab}<p>Games won: ${D.wins[st.mode]||0} of ${D.played[st.mode]}.</p>`;$('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false};
    return w==0?celebrate('confetti',show):show()}
  const ups=SM_P.filter(p=>st.prev[p]>0);
  $('wttl').textContent=st.prev[0]>0?`Up ${st.prev[0]}!`:st.prev[0]<0?`Down ${-st.prev[0]}`:'Right on target';
  $('wtxt').innerHTML=`${tab}<p>${ups.length?`Next hand, ${ups.map(p=>p?SEAT[p]:'you').join(' and ')} ${ups.length>1||ups[0]==0?'get':'gets'} to swap cards with anyone who was down.`:'Nobody was up, so there’s no swapping next hand.'}</p><p>${st.mode=='hm'?'Take 12 or more tricks in one hand to win.':'First to +10 wins.'}</p>`;
  $('bAgain').textContent='Next hand';$('bRetry').hidden=true;$('win').hidden=false}
function smNextHand(){if(S.net){$('win').hidden=true;return netCardsSend({type:'next'})}const st=S;st.handNo++;st.dealer=smNext(st.dealer);smDeal(st);$('win').hidden=true;paintFaces();render();save();smKick()}
function smKick(){hhTok++;const st=S;if(won&&!netHL||st.phase=='over')return;if(st.phase=='done')return hhLater(smShowEnd,300);if(st.phase=='collect')return hhLater(smCollect,900);
  const p=st.turn;if(netHum(p))return;
  if(st.phase=='give')hhLater(()=>{if(S.phase=='give'&&S.ex[0]&&S.ex[0].from==p)smGive(p,smPickGive(p,S.ex[0].n))},1300);
  else if(st.phase=='trump')hhLater(()=>smTrump(p,smPickTrump(p)),1000);
  else if(st.phase=='discard')hhLater(()=>smDiscard(p,smPickDiscard(p)),1000);
  else if(st.phase=='play')hhLater(()=>{if(S.phase=='play'&&S.turn==p)smPlay(p,smPick(p))},800)}
// ---- your moves ----
function smTap(e){const st=S,ce=e.target.closest('.card');if(!ce)return;const id=+ce.dataset.id,c=st.hands[0].find(x=>x.id==id);if(!c)return;
  if(st.phase=='give'&&st.ex[0]&&st.ex[0].from==0||st.phase=='discard'&&st.dealer==0){const n=st.phase=='give'?st.ex[0].n:4,i=st.sel.indexOf(id);if(i>=0)st.sel.splice(i,1);else if(st.sel.length<n)st.sel.push(id);else{shake([id]);toast(`Pick ${n} card${n>1?'s':''}`)}render();return}
  if(st.phase!='play'||st.turn!=0)return;
  if(!smLegal(0).includes(c)){shake([id]);return toast('You have to follow suit')}smPlay(0,c)}
function smMsgClick(b){const st=S,a=b.dataset.a,sel=st.hands[0].filter(c=>st.sel.includes(c.id));
  if(b.dataset.tr!=null)return smTrump(0,+b.dataset.tr);
  if(a=='smgive'&&st.ex[0]&&sel.length==st.ex[0].n)return smGive(0,sel);
  if(a=='smdisc'&&sel.length==4)return smDiscard(0,sel)}
function smHint(){const st=S;
  if(st.phase=='give'&&st.ex[0]&&st.ex[0].from==0){st.sel=smPickGive(0,st.ex[0].n).map(c=>c.id);render();return}
  if(st.phase=='trump'&&st.dealer==0)return toast(`Try ${SMN[smPickTrump(0)]}`);
  if(st.phase=='discard'&&st.dealer==0){st.sel=smPickDiscard(0).map(c=>c.id);render();return}
  if(st.phase=='play'&&st.turn==0){clearHints();els[smPick(0).id].classList.add('hint');return}
  toast('Wait for your turn')}
function smRender(){const st=S,{cw,ch,sp,BW,BH,ya,yb,cx,cy}=L;
  const seat=[[cx-cw/2,BH+ch],[-cw*.72,cy-ch*.5],[cx-cw/2,-ch*1.5],[BW-cw*.28,cy-ch*.5]],spot=[[cx-cw/2,cy+ch*.2],[cx-cw*1.5,cy-ch*.5],null,[cx+cw*.5,cy-ch*.5]];
  // the trump suit, faintly, in the middle of the table
  const e=L.logo,k='sm'+st.trump;e.style.display='';if(e.dataset.k!=k){e.dataset.k=k;const z=Math.min(cw*3.6,L.yb*.5);e.style.cssText=`width:${z}px;height:${z}px;left:${cx-z/2}px;top:${cy-z/2}px`;
    e.innerHTML=st.trump<0?'':`<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><g fill="${st.trump==1||st.trump==2?'#ff1f3d':'#16181d'}">${HH_TSUIT[st.trump][0]}</g></svg>`}
  els.forEach(x=>x.classList.remove('dim','tr'));
  for(const p of [1,3])st.hands[p].forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,''));
  SM_P.forEach(p=>st.won[p].forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,'')));st.disc.forEach(c=>put(c,seat[st.dealer][0],seat[st.dealer][1],0,''));
  st.kitty.forEach((c,i)=>put(c,cx-cw*1.1+i*cw*.55,cy-ch*.5,100+i,''));
  st.trick.forEach((x,i)=>put(x.c,spot[x.p][0],spot[x.p][1],200+i,'full'));
  const h=st.hands[0],n=h.length,r1=n>8?Math.ceil(n/2):0,legal=st.phase=='play'&&st.turn==0?new Set(smLegal(0).map(c=>c.id)):null,W=Math.min(BW,560);
  h.forEach((c,i)=>{const row2=i>=r1,kk=row2?i-r1:i,cnt=row2?n-r1:r1||n,sx=Math.min(sp,(W-16-cw)/Math.max(1,cnt-1)),x=cx-((cnt-1)*sx+cw)/2+kk*sx;
    const y=(row2||!r1?yb:ya)-(st.sel.includes(c.id)||st.recv.includes(c.id)?ch*.22:0);c.up=true;put(c,x,y,(row2?60:20)+kk,sx<cw*.62?'side':'');
    els[c.id].classList.toggle('dim',!!legal&&!legal.has(c.id));els[c.id].classList.toggle('tr',st.trump>=0&&c.s==st.trump)});
  L.lab.forEach((lb,p)=>{if(p==2){lb.hidden=true;return}lb.hidden=false;lb.textContent=`${p?SEAT[p]:'You'}${p==st.dealer?' (D)':''}${p%2?'\n':' · '}${st.tk[p]} of ${smTarget(st,p)} · ${st.scores[p]>0?'+':''}${st.scores[p]}`;
    lb.classList.toggle('on',st.phase=='play'&&st.turn==p);lb.classList.toggle('pts',st.tk[p]>=smTarget(st,p)&&st.phase!='give')});
  const m=L.msg;m.hidden=false;m.classList.remove('bid');m.classList.add('ru');const sel=h.filter(c=>st.sel.includes(c.id)),sw=st.swapMsg&&st.phase!='give'?`<span>🔁 ${st.swapMsg}</span>`:'';
  if(st.phase=='give'){const x=st.ex[0];m.innerHTML=x.from==0?`<span>You were up: give ${SEAT[x.to]} ${x.n} card${x.n>1?'s':''} you don’t want. They give back their highest card in each of those suits.</span><button data-a="smgive"${sel.length==x.n?'':' disabled'}>Give ${sel.length}/${x.n}</button>`:`<span>${SEAT[x.from]} is choosing ${x.n} card${x.n>1?'s':''} to give ${x.to?SEAT[x.to]:'you'}…</span>`}
  else if(st.phase=='trump')m.innerHTML=sw+(st.dealer==0?`<span>${st.msg?st.msg+'. ':''}You’re the dealer (target 8). Name trumps:</span>${SMS.map((s,i)=>`<button data-tr="${i}" class="${i==1||i==2?'rs':''}">${s}</button>`).join('')}`:`<span>${st.msg?st.msg+'. ':''}${SEAT[st.dealer]} is naming trumps…</span>`);
  else if(st.phase=='discard')m.innerHTML=sw+(st.dealer==0?`<span>Trumps: ${SMS[st.trump]}. Throw out 4 cards, then you pick up the kitty.</span><button data-a="smdisc"${sel.length==4?'':' disabled'}>Discard ${sel.length}/4</button>`:`<span>Trumps are ${SMN[st.trump]}. ${SEAT[st.dealer]} is swapping with the kitty…</span>`);
  else if(st.phase=='play'||st.phase=='collect'){m.innerHTML=st.trickNo==0&&!st.trick.length&&(st.msg||sw)?sw+(st.msg?`<span>${st.msg}</span>`:''):'';m.hidden=!m.innerHTML}
  else m.hidden=true;
  if(!m.hidden)m.style.top=(st.phase=='trump'||st.phase=='give'?cy+ch*.9:cy+ch*.9)+'px';
}
addGame({
  id:'sergeant',name:'Sergeant Major',cat:'Against the computer',
  modes:{hm:["Sergeant Major · 12 tricks","Take 12 to win"],hj:["Sergeant Major · to +10","First to +10"]},
  base:'hearts',
  svg:'<svg viewBox="0 0 100 100"><path d="M50 14 86 32V44L50 26 14 44V32Z" fill="#ffd75e" stroke="#16181d" stroke-width="2"/><path d="M50 36 86 54V66L50 48 14 66V54Z" fill="#ffd75e" stroke="#16181d" stroke-width="2"/><path d="M50 58 86 76V88L50 70 14 88V76Z" fill="#ffd75e" stroke="#16181d" stroke-width="2"/></svg>',
  render(){smRender();},
  head(B){$('ttl').textContent='Sergeant Major';$('stat').textContent=`Hand ${S.handNo+1}${S.trump>=0?' · trumps '+SMS[S.trump]:''} · ${S.mode=='hm'?'take 12':'to +10'}`;},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'kitty',p:S.kitty},{t:'sdisc',p:S.disc},{t:'trick',p:S.trick.map(x=>x.c)});S.won.forEach((p,i)=>a.push({t:'won',i,p}));return a},
  kick(){smKick()},
  tap(e){clearHints();smTap(e)},
  msgClick(b){smMsgClick(b)},
  hint(){smHint()},
  again(){if(S.phase!='done')return false;smNextHand();return true;},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(600+40*(S.scores[0]-Math.max(S.scores[1],S.scores[3]))+(win?200:0))));},
  line({win,nm,p,t}){return `Sergeant Major${p} · ${win?'won':'lost'} at ${S.scores[0]>0?'+':''}${S.scores[0]}`;},
  pic({win,t}){return (S.hx||[]).map(x=>x[0]>0?`🟢+${x[0]}`:x[0]<0?`🔴${x[0]}`:'⚪0').join(' ');},
  mini({win}){return `${win?'🏆':'😬'} ${S.scores[0]>0?'+':''}${S.scores[0]}`;},
  help:m=>({t:'Sergeant Major (3-5-8)',goal:m=='hm'?'Take 12 or more tricks in a single hand to win.':'Be the first to reach +10: each hand you score +1 for every trick over your target and −1 for every trick short.',
 rules:['Three players, 16 cards each, and 4 cards face down as the kitty.','Targets: the dealer needs 8 tricks, the player to the dealer’s left 5, and the other player 3. The deal moves left every hand.','The dealer names trumps (no no-trump), throws out 4 cards and picks up the kitty.','The player left of the dealer leads. Follow suit if you can; otherwise play anything. Highest trump wins, otherwise the highest card of the suit led.','From the second hand: if you were up (over your target), you give one card you don’t want to a player who was down for each extra trick. For each card, they must give you back their highest card in that suit.'],
 ui:['When you’re up, tap the cards to give away, then tap Give. Cards you get back pop up.','As dealer, tap a suit to name trumps, then pick 4 cards to throw out.','Tap a card to play it. Cards you can’t play are dimmed; trumps are tinted. Seat labels show tricks taken of the target and the running score.','Hint suggests what to give, which suit to name, what to throw out, or which card to play.']})
});
