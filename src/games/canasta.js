/* ---------- Canasta: two decks and four jokers; meld cards of a rank, build canastas of seven, partners share melds ---------- */
const CAN_ICON='<svg viewBox="0 0 100 100"><g transform="rotate(-20 50 72)"><rect x="22" y="10" width="26" height="40" rx="4" fill="#fff" stroke="#16181d" stroke-width="2.500"/><text x="27" y="30" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="20" fill="#16181d">7</text></g><g transform="rotate(20 50 72)"><rect x="52" y="10" width="26" height="40" rx="4" fill="#fff" stroke="#16181d" stroke-width="2.500"/><text x="57" y="30" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="20" fill="#c8102e">7</text></g><g transform="rotate(0 50 72)"><rect x="37" y="10" width="26" height="40" rx="4" fill="#fff" stroke="#16181d" stroke-width="2.500"/><text x="42" y="30" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="20" fill="#c8102e">7</text></g><path d="M14 54H86L77 90Q76 94 71 94H29Q24 94 23 90Z" fill="#d79a4e" stroke="#16181d" stroke-width="3"/><path d="M18 68H82" stroke="#8a5522" stroke-width="2"/><path d="M20 79H80" stroke="#8a5522" stroke-width="2"/><path d="M26 57v11" stroke="#8a5522" stroke-width="2"/><path d="M38 57v11" stroke="#8a5522" stroke-width="2"/><path d="M50 57v11" stroke="#8a5522" stroke-width="2"/><path d="M62 57v11" stroke="#8a5522" stroke-width="2"/><path d="M74 57v11" stroke="#8a5522" stroke-width="2"/><path d="M32 68v11" stroke="#8a5522" stroke-width="2"/><path d="M44 68v11" stroke="#8a5522" stroke-width="2"/><path d="M56 68v11" stroke="#8a5522" stroke-width="2"/><path d="M68 68v11" stroke="#8a5522" stroke-width="2"/><path d="M26 79v11" stroke="#8a5522" stroke-width="2"/><path d="M38 79v11" stroke="#8a5522" stroke-width="2"/><path d="M50 79v11" stroke="#8a5522" stroke-width="2"/><path d="M62 79v11" stroke="#8a5522" stroke-width="2"/><rect x="9" y="46" width="82" height="12" rx="6" fill="#b97830" stroke="#16181d" stroke-width="3"/><path d="M22 47l6 10M36 47l6 10M50 47l6 10M64 47l6 10M78 47l4 8" stroke="#8a5522" stroke-width="2.500"/></svg>'; // a canasta is a basket
const CA_T=5000;
const caWild=c=>c.r==0||c.r==2,caRed3=c=>c.r==3&&(c.s==1||c.s==2),caBlack3=c=>c.r==3&&(c.s==0||c.s==3);
const caVal=c=>c.r==0?50:c.r==2||c.r==1?20:c.r>=8?10:c.r==3?(caRed3(c)?100:5):5;
const caNm=c=>c.r==0?'Joker':RK[c.r]+SU[c.s],caRk=r=>r==1?'Aces':r==11?'Jacks':r==12?'Queens':r==13?'Kings':RK[r]+'s';
const caSeats=st=>st.n==2?[0,2]:[0,1,2,3],caTeam=(p,st=S)=>st.n==2?(p?1:0):p%2,caNeed=st=>st.n==2?2:1;
function caNew(seed,mode){const st={mode,seed,n:mode=='hn'?2:4,handNo:0,scores:[0,0],hx:[],trick:[],won:[[],[],[],[]],trickNo:0};caDeal(st);return st}
function caDeal(st){
  const d=[];for(let k=0;k<2;k++)for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:k*52+s*13+r-1,s,r,up:false});for(let j=0;j<4;j++)d.push({id:104+j,s:4,r:0,up:false});
  shuffle(d,st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  const seats=caSeats(st),k=st.n==2?15:11;Object.assign(st,{hands:[[],[],[],[]],melds:[[],[]],red3:[[],[]],sel:[],msg:'',frozen:false,melded:[0,0,0,0],out:null,phase:'draw',took:null,trickNo:0});
  for(let j=0;j<k;j++)seats.forEach(p=>{const c=d.pop();c.up=p==0;st.hands[p].push(c)});
  st.stock=d;let t=st.stock.pop();t.up=true;st.disc=[t];
  while(caWild(t)||caRed3(t)){st.frozen=true;t=st.stock.pop();t.up=true;st.disc.push(t)} // a wild or red 3 turned up freezes the pile
  seats.forEach(p=>caRed3Out(st,p));st.turn=seats[st.handNo%seats.length];caSort(st.hands[0]);
}
function caRed3Out(st,p){ // red 3s go straight onto the table, and you draw another card for each
  let more=true;while(more){more=false;for(const c of st.hands[p].slice())if(caRed3(c)){st.hands[p].splice(st.hands[p].indexOf(c),1);c.up=true;st.red3[caTeam(p,st)].push(c);
    if(st.stock.length){const n=st.stock.pop();n.up=p==0;st.hands[p].push(n);more=true}}}}
const caOrd=c=>caWild(c)?20+c.r:c.r==1?14:c.r==3?(caBlack3(c)?2:1):c.r;
function caSort(h){h.sort((a,b)=>caOrd(a)-caOrd(b)||a.s-b.s)}
const caMin=st=>t=>{const s=st.scores[t];return s<0?15:s<1500?50:s<3000?90:120};
const caMeldOK=cs=>{const nat=cs.filter(c=>!caWild(c)),w=cs.length-nat.length;return cs.length>=3&&nat.length>=2&&w<=3&&nat.every(c=>c.r==nat[0].r&&c.r!=3)};
const caCanasta=m=>m.cs.length>=7,caNatural=m=>!m.cs.some(caWild);
const caCanastas=(st,t)=>st.melds[t].filter(caCanasta).length;
// split a group of chosen cards into melds: one rank per meld, wild cards go to the only rank when there's just one
function caGroups(cs){ // wild cards first go one each to ranks with only two natural cards, then to the biggest group
  const nat=cs.filter(c=>!caWild(c)),w=cs.filter(caWild),by={};nat.forEach(c=>(by[c.r]=by[c.r]||[]).push(c));
  const ks=Object.keys(by);if(!ks.length)return w.length?null:[];const wc=r=>by[r].filter(caWild).length;
  for(const r of ks)if(w.length&&by[r].length==2)by[r].push(w.shift());
  while(w.length){const r=ks.filter(r=>wc(r)<3).sort((a,b)=>by[b].length-by[a].length)[0];if(r==null)return null;by[r].push(w.shift())}
  return ks.map(r=>({r:+r,cs:by[r]}))}
const caPts=cs=>cs.reduce((t,c)=>t+caVal(c),0);
// can these groups go down? (adding to the team's existing melds is allowed; new melds need 3+ cards)
function caCheck(st,p,groups,extraTop){
  const t=caTeam(p),ms=st.melds[t];let pts=0;
  for(const g of groups){if(g.r==3)return 'Black 3s can only be melded when you go out';const old=ms.find(m=>m.r==g.r),all=old?[...old.cs,...g.cs]:g.cs;
    if(!caMeldOK(all))return old?'Too many wild cards for that meld (3 at most)':'A meld needs 3+ cards, at least 2 of them natural, and no more than 3 wild';pts+=caPts(g.cs)}
  if(!ms.length&&pts<caMin(st)(t))return `Your team’s first meld must count at least ${caMin(st)(t)} (this is ${pts})`;
  const used=groups.reduce((n,g)=>n+g.cs.length,0)-(extraTop?1:0),left=st.hands[p].length-used;
  const can=caCanastas(st,t)+groups.filter(g=>{const old=ms.find(m=>m.r==g.r);return (old?old.cs.length:0)+g.cs.length>=7}).length>=caNeed(st);
  if(left<1&&!can)return `You can’t go out until your team has ${caNeed(st)==1?'a canasta':'2 canastas'}`;
  if(left==1&&!can&&false)return '';
  return null}
function caPut(st,p,groups){if(st.net&&p==0)return netAct('caPut',[groups]);const t=caTeam(p);for(const g of groups){g.cs.forEach(c=>{const h=st.hands[p],i=h.findIndex(x=>x.id==c.id);if(i>=0)h.splice(i,1);c.up=true});
  const old=st.melds[t].find(m=>m.r==g.r);if(old)old.cs.push(...g.cs);else st.melds[t].push({r:g.r,cs:g.cs.slice()})}st.melded[p]=1;st.melds[t].sort((a,b)=>(a.r==1?14:a.r)-(b.r==1?14:b.r))}
// ---- taking the discard pile ----
function caTakeWith(st,p,sel){ // which hand cards to use with the top card, or why not
  const t=caTeam(p),top=st.disc[st.disc.length-1];if(!top)return{err:'The pile is empty'};
  if(caWild(top)||caBlack3(top))return{err:caWild(top)?'You can’t take the pile when a wild card is on top':'A black 3 on top blocks the pile'};
  const h=st.hands[p],nat=h.filter(c=>c.r==top.r&&!caWild(c)),wild=h.filter(caWild),frozen=st.frozen||!st.melds[t].length,has=st.melds[t].find(m=>m.r==top.r);
  if(sel&&sel.length){const g=caGroups([top,...sel]);if(!g)return{err:'Pick cards of one rank to go with the top card (wilds only with one rank)'};
    const mine=g.find(x=>x.r==top.r);if(!mine)return{err:`Pick cards that match the ${caNm(top)}`};
    if(frozen&&mine.cs.filter(c=>!caWild(c)&&c.id!=top.id).length<2)return{err:'The pile is frozen: you need two natural cards that match the top card'};
    const e=caCheck(st,p,g,true);if(e)return{err:e};return{groups:g}}
  if(!frozen&&has)return{groups:[{r:top.r,cs:[top]}]};
  if(nat.length>=2){const g=[{r:top.r,cs:[top,nat[0],nat[1]]}];const e=caCheck(st,p,g,true);return e?{err:e}:{groups:g}}
  if(!frozen&&nat.length==1&&wild.length){const g=[{r:top.r,cs:[top,nat[0],wild[0]]}];const e=caCheck(st,p,g,true);return e?{err:e}:{groups:g}}
  return{err:frozen?'The pile is frozen: you need two natural cards that match the top card':`You need cards that match the ${caNm(top)}`}}
function caTake(p,groups){if(S.net&&p==0)return netAct('caTake',[groups]);const st=S;st.pre=st.melded[p];const top=st.disc.pop();top.up=true;st.hands[p].push(top);caPut(st,p,groups);
  const rest=st.disc.splice(0);rest.forEach(c=>{c.up=p==0;st.hands[p].push(c)});st.frozen=false;caRed3Out(st,p);
  st.phase='play';st.took=top.id;st.sel=[];st.msg=p?`${SEAT[p]} took the pile (${rest.length+1} cards)`:'';if(p==0){caSort(st.hands[0]);touched=true;startTimer()}render();save();caKick()}
function caDraw(p){if(S.net&&p==0)return netAct('caDraw',[]);const st=S;if(st.phase!='draw'||st.turn!=p)return;
  if(!st.stock.length)return caEnd(-1);
  st.pre=st.melded[p];const k=st.n==2?2:1;for(let j=0;j<k&&st.stock.length;j++){const c=st.stock.pop();c.up=p==0;st.hands[p].push(c)}caRed3Out(st,p);
  st.phase='play';st.took=null;st.sel=[];st.msg=p?`${SEAT[p]} drew`:'';if(p==0){caSort(st.hands[0]);touched=true;startTimer()}render();save();caKick()}
function caDiscard(p,c){if(S.net&&p==0)return netAct('caDiscard',[c]);const st=S,h=st.hands[p];h.splice(h.findIndex(x=>x.id==c.id),1);c.up=true;st.disc.push(c);if(caWild(c))st.frozen=true;st.sel=[];
  if(p)st.msg=`${SEAT[p]} threw away the ${caNm(c)}`;
  if(!h.length)return caEnd(p);
  const seats=caSeats(st);st.turn=seats[(seats.indexOf(p)+1)%seats.length];st.phase='draw';st.trickNo++;
  if(!st.stock.length&&!caTakeWith(st,st.turn).groups)return caEnd(-1);
  render();save();caKick()}
// ---- the end of a hand ----
function caTally(st,t){const ms=st.melds[t],r3=st.red3[t].length;
  const melded=ms.reduce((n,m)=>n+caPts(m.cs),0),bon=ms.reduce((n,m)=>n+(caCanasta(m)?(caNatural(m)?500:300):0),0);
  const red=(r3==4?800:r3*100)*(ms.length?1:-1),left=caSeats(st).filter(p=>caTeam(p)==t).reduce((n,p)=>n+caPts(st.hands[p]),0);
  const out=st.out!=null&&caTeam(st.out)==t?(st.conceal?200:100):0;
  return{melded,bon,red,left,out,total:melded+bon+red+out-left}}
function caEnd(p){if(S.net)return;const st=S;st.out=p>=0?p:null;st.conceal=p>=0&&!st.pre;
  const tl=[0,1].map(t=>caTally(st,t));tl.forEach((x,t)=>st.scores[t]+=x.total);st.last={p,tl};st.hx.push(tl.map(x=>x.total));
  st.hands.forEach(h=>h.forEach(c=>c.up=true));st.phase=st.scores.some(v=>v>=CA_T)?'over':'done';
  st.msg=p<0?'The pile ran out.':p==0?'You went out!':`${SEAT[p]} went out.`;
  if(st.phase=='over'){st.winner=st.scores[0]>=st.scores[1]?0:1;if(!netHL){won=true;stopTimer();D.played=D.played||{};D.played[st.mode]=(D.played[st.mode]||0)+1;if(st.winner==0)D.wins[st.mode]=(D.wins[st.mode]||0)+1}}
  render();save();hhLater(caShowEnd,1400)}
function caShowEnd(){if(netHL)return;const st=S,TN=st.net?(st.n==2?['You',SEAT[2]]:['You & '+SEAT[2],SEAT[1]+' & '+SEAT[3]]):st.n==2?['You','North']:['You & North','West & East'],tl=st.last.tl;
  const row=(lab,k)=>`<tr><td>${lab}</td>${tl.map(x=>`<td>${x[k]}</td>`).join('')}</tr>`;
  const tab=`<table class="catab"><tr><th></th><th>${TN[0]}</th><th>${TN[1]}</th></tr>${row('Melded cards','melded')}${row('Canastas','bon')}${row('Red 3s','red')}${row('Going out','out')}<tr><td>Left in hand</td>${tl.map(x=>`<td>−${x.left}</td>`).join('')}</tr>${row('This hand','total')}<tr class="t"><td>Total</td><td>${st.scores[0]}</td><td>${st.scores[1]}</td></tr></table>`;
  if(st.phase=='over'){if(st.daily)return dailyFinish(st.winner==0);const show=()=>{$('wttl').textContent=st.winner==0?(st.n==2?'You win!':'You and North win!'):`${TN[1]} win${st.n==2?'s':''}`;
    $('wtxt').innerHTML=`<p>First to ${CA_T}.</p>${tab}<p>Games won: ${D.wins[st.mode]||0} of ${D.played[st.mode]}.</p>`;$('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false};
    return st.winner==0?celebrate('confetti',show):show()}
  $('wttl').textContent=st.msg;$('wtxt').innerHTML=`${tab}<p>First to ${CA_T} wins.</p>`;$('bAgain').textContent='Next hand';$('bRetry').hidden=true;$('win').hidden=false}
function caNextHand(){if(S.net){$('win').hidden=true;return netCardsSend({type:'next'})}S.handNo++;caDeal(S);$('win').hidden=true;paintFaces();render();save();caKick()}
// ---- the computer players ----
function caPlan(st,p,goOut){ // melds to make this turn: three-of-a-kinds, cards that fit team melds, wild cards to finish canastas
  const t=caTeam(p),h=st.hands[p].slice(),ms=st.melds[t],nat=h.filter(c=>!caWild(c)&&c.r!=3),w=h.filter(caWild),by={};nat.forEach(c=>(by[c.r]=by[c.r]||[]).push(c));
  let groups=[];
  for(const r in by){const old=ms.find(m=>m.r==+r);if(old||by[r].length>=3)groups.push({r:+r,cs:by[r].slice()})}
  if(!ms.length){ // the first meld has to reach the minimum: add pairs with a wild card until it does
    let pts=caPts(groups.flatMap(g=>g.cs));const pairs=Object.keys(by).filter(r=>by[r].length==2).sort((a,b)=>caPts(by[b])-caPts(by[a]));let wi=0;
    for(const r of pairs){if(pts>=caMin(st)(t)||wi>=w.length)break;groups.push({r:+r,cs:[...by[r],w[wi]]});pts+=caPts(by[r])+caVal(w[wi]);wi++}
    if(pts<caMin(st)(t))return[]}
  else{ // wild cards finish a meld that's 5 or 6 long into a canasta, or everything when going out
    let wi=0;for(const g of groups){const old=ms.find(m=>m.r==g.r),n=(old?old.cs.length:0)+g.cs.length,ow=(old?old.cs.filter(caWild).length:0);
      while(wi<w.length&&ow+g.cs.filter(caWild).length<3&&(goOut||(n+g.cs.filter(caWild).length>=5&&n+g.cs.filter(caWild).length<7))){g.cs.push(w[wi++])}}
    if(goOut){for(const r in by)if(!groups.some(g=>g.r==+r)&&by[r].length==2&&wi<w.length)groups.push({r:+r,cs:[...by[r],w[wi++]]});      while(wi<w.length){const m=ms.find(m=>m.cs.filter(caWild).length+groups.filter(g=>g.r==m.r).reduce((n,g)=>n+g.cs.filter(caWild).length,0)<3);if(!m)break;const g=groups.find(g=>g.r==m.r);if(g)g.cs.push(w[wi++]);else groups.push({r:m.r,cs:[w[wi++]]})}}}
  groups=groups.filter(g=>{const old=ms.find(m=>m.r==g.r);return caMeldOK(old?[...old.cs,...g.cs]:g.cs)});
  return groups}
function caAIDraw(p){const st=S;if(st.phase!='draw'||st.turn!=p)return;const tk=caTakeWith(st,p);
  if(tk.groups&&(st.disc.length>=2||caTeam(p)==caTeam(p)))return caTake(p,tk.groups);caDraw(p)}
function caAIPlay(p){const st=S;if(st.phase!='play'||st.turn!=p)return;const t=caTeam(p);
  // going out if the team has enough canastas and everything (but one card) can go down
  const goOut=caCanastas(st,t)>=caNeed(st);let groups=caPlan(st,p,goOut);
  const used=groups.reduce((n,g)=>n+g.cs.length,0),left=st.hands[p].length-used;
  if(left<2&&!(goOut||groups.some(g=>{const old=st.melds[t].find(m=>m.r==g.r);return (old?old.cs.length:0)+g.cs.length>=7}))){ // keep a card back so there is something to discard
    while(groups.length&&st.hands[p].length-groups.reduce((n,g)=>n+g.cs.length,0)<2){const g=groups[groups.length-1];g.cs.pop();if(!g.cs.length||!caMeldOK([...(st.melds[t].find(m=>m.r==g.r)||{cs:[]}).cs,...g.cs]))groups.pop()}}
  if(groups.length&&!caCheck(st,p,groups)){caPut(st,p,groups);st.msg=`${SEAT[p]} melded ${groups.map(g=>caRk(g.r)).join(', ')}`}
  if(goOut){const b3=st.hands[p].filter(caBlack3);if(b3.length>=3&&b3.length==st.hands[p].length-1){b3.forEach(c=>{st.hands[p].splice(st.hands[p].indexOf(c),1);c.up=true});st.melds[t].push({r:3,cs:b3})}}
  if(!st.hands[p].length)return caEnd(p);
  render();save();hhLater(()=>{if(st.phase=='play'&&st.turn==p)caDiscard(p,caPickDiscard(p))},groups.length?1100:700)}
function caPickDiscard(p){const st=S,h=st.hands[p],t=caTeam(p),opp=st.melds[1-t].map(m=>m.r),cnt={};h.forEach(c=>cnt[c.r]=(cnt[c.r]||0)+1);
  const nextOpp=caSeats(st)[(caSeats(st).indexOf(p)+1)%caSeats(st).length],bigPile=st.disc.length>=5;
  const score=c=>{if(caBlack3(c))return -1000;if(caWild(c))return 1000;let v=caVal(c);
    if(!st.frozen&&opp.includes(c.r))v+=bigPile?400:150;v+=(cnt[c.r]-1)*35;if(st.melds[t].some(m=>m.r==c.r))v+=60;return v};
  return h.reduce((b,c)=>score(c)<score(b)?c:b)}
function caKick(){hhTok++;if(won&&!netHL||S.phase=='over')return;if(S.phase=='done')return hhLater(caShowEnd,300);
  const p=S.turn;if(netHum(p))return;if(S.phase=='draw')hhLater(()=>caAIDraw(p),900);else if(S.phase=='play')hhLater(()=>caAIPlay(p),900)}
// ---- your moves ----
function caTap(e){const st=S;
  const chip=e.target.closest('.cachip');if(chip&&chip.dataset.t=='0'&&st.turn==0&&st.phase=='play'){const sel=st.hands[0].filter(c=>st.sel.includes(c.id));if(!sel.length)return toast('Pick cards first, then tap a meld to add them');
    const g=[{r:+chip.dataset.r,cs:sel}];if(sel.some(c=>!caWild(c)&&c.r!=+chip.dataset.r)){shake(sel.map(c=>c.id));return toast('Those don’t match that meld')}
    const e2=caCheck(st,0,g);if(e2){shake(sel.map(c=>c.id));return toast(e2)}caPut(st,0,g);if(!st.hands[0].length)return caEnd(0);render();save();return}
  const ce=e.target.closest('.card');if(!ce||st.turn!=0||!['draw','play'].includes(st.phase))return;const id=+ce.dataset.id,top=st.disc[st.disc.length-1];
  if(st.hands[0].some(c=>c.id==id)){const i=st.sel.indexOf(id);if(i>=0)st.sel.splice(i,1);else st.sel.push(id);render();return}
  if(st.phase=='draw'){if(st.stock.some(c=>c.id==id))return caDraw(0);if(top&&top.id==id)return caMsgClick({dataset:{a:'catake'}})}
  if(st.phase=='play'&&top&&top.id==id){const sel=st.hands[0].filter(c=>st.sel.includes(c.id));if(sel.length==1)return caTryDiscard(sel[0]);toast('Pick one card to throw away')}}
function caTryDiscard(c){const st=S;if(st.hands[0].length==1&&caCanastas(st,0)<caNeed(st)){shake([c.id]);return toast(`You can’t go out until your team has ${caNeed(st)==1?'a canasta':'2 canastas'}`)}caDiscard(0,c)}
function caMsgClick(b){const st=S,a=b.dataset.a,sel=st.hands[0].filter(c=>st.sel.includes(c.id));
  if(a=='cadraw')return caDraw(0);
  if(a=='catake'){const tk=caTakeWith(st,0,sel);if(tk.err)return toast(tk.err);return caTake(0,tk.groups)}
  if(a=='cameld'){const g=caGroups(sel);if(!g)return toast('Too many wild cards for those melds (3 at most each)');
    if(g.length==1&&g[0].r==3){if(sel.length>=3&&st.hands[0].length-sel.length<=1&&caCanastas(st,0)>=caNeed(st)&&sel.every(caBlack3)){sel.forEach(c=>{st.hands[0].splice(st.hands[0].indexOf(c),1)});st.melds[0].push({r:3,cs:sel});if(!st.hands[0].length)return caEnd(0);render();save();return}return toast('Black 3s can only be melded when you go out')}
    const e=caCheck(st,0,g);if(e){shake(sel.map(c=>c.id));return toast(e)}caPut(st,0,g);if(!st.hands[0].length)return caEnd(0);render();save();return}
  if(a=='catoss'&&sel.length==1)return caTryDiscard(sel[0])}
function caHint(){const st=S;if(st.turn!=0||!['draw','play'].includes(st.phase))return toast('Wait for your turn');
  if(st.phase=='draw'){const tk=caTakeWith(st,0);if(tk.groups){st.sel=tk.groups.flatMap(g=>g.cs).filter(c=>st.hands[0].includes(c)).map(c=>c.id);render();return toast(`Take the pile (${st.disc.length} cards)`)}return toast('Draw from the pile')}
  const g=caPlan(st,0,caCanastas(st,0)>=caNeed(st));if(g.length&&!caCheck(st,0,g)){st.sel=g.flatMap(x=>x.cs).map(c=>c.id);render();return toast(`Meld ${g.map(x=>caRk(x.r)).join(', ')}`)}
  const d=caPickDiscard(0);st.sel=[d.id];render();toast(`Throw away the ${caNm(d)}`)}
// ---- the table ----
function caRender(){const st=S,{cw,ch,sp,BW,BH,cx}=L,W=Math.min(BW,560),seats=caSeats(st),done=st.phase=='done'||st.phase=='over';
  L.logo.style.display='none';els.forEach(e=>e.classList.remove('dim','tr'));
  const seat=[[cx-cw/2,BH+ch],[-cw*.72,L.cy-ch*.5],[cx-cw/2,-ch*.72],[BW-cw*.28,L.cy-ch*.5]];
  for(let p=1;p<4;p++)st.hands[p].forEach((c,i)=>{c.up=false;put(c,seat[p][0],seat[p][1],1+i,'')});
  st.melds.forEach(ms=>ms.forEach(m=>m.cs.forEach(c=>els[c.id].classList.add('gone'))));st.red3.forEach(r=>r.forEach(c=>els[c.id].classList.add('gone')));
  // your hand: up to 11 cards a row, rows stacked up from the bottom
  const h=st.hands[0],n=h.length,per=n>22?Math.ceil(n/3):n>11?Math.ceil(n/2):n,rows=Math.max(1,Math.ceil(n/Math.max(1,per))),rg=ch*.44,yb=BH-8-ch,y0=yb-(rows-1)*rg;
  h.forEach((c,i)=>{const r=Math.floor(i/per),k=i%per,cnt=Math.min(per,n-r*per),sx=Math.min(sp,(W-16-cw)/Math.max(1,cnt-1)),x=cx-((cnt-1)*sx+cw)/2+k*sx;
    c.up=true;put(c,x,y0+r*rg-(st.sel.includes(c.id)?ch*.2:0),20+i,sx<cw*.62?'side':'')});
  // the message and buttons, just above your hand
  const m=L.msg;m.hidden=false;m.classList.remove('bid');m.classList.add('ru');
  const sel=h.filter(c=>st.sel.includes(c.id)),top=st.disc[st.disc.length-1],t0=caTeam(0),need=st.melds[t0].length?'':` · first meld needs ${caMin(st)(t0)}`;
  if(st.turn==0&&st.phase=='draw')m.innerHTML=`<span>Your turn: draw${need}</span><button data-a="cadraw">Draw ${st.n==2?'2':'a card'}</button>${top&&!caWild(top)&&!caBlack3(top)?`<button data-a="catake">Take the pile (${st.disc.length})</button>`:''}`;
  else if(st.turn==0&&st.phase=='play'){const g=sel.length?caGroups(sel):null,can=g&&!caCheck(st,0,g);
    m.innerHTML=`<span>${sel.length?can?'Ready to meld':sel.length==1?'Discard it, or tap one of your melds to add it':'Tap one of your melds to add these':'Meld, then throw one card away'+need}</span>${can?'<button data-a="cameld">Meld</button>':''}${sel.length==1?'<button data-a="catoss">Discard</button>':''}`}
  else if(done)m.innerHTML=`<span>${st.msg}</span>`;else m.innerHTML=`<span>${st.msg?st.msg+' · ':''}${SEAT[st.turn]} is playing…</span>`;
  const mh=m.offsetHeight||44;m.style.top=(y0-8-mh/2)+'px';
  // the piles in the middle, melds above (theirs) and below (yours)
  const lblTop=ch*.28+8,box=L.caBox||(L.caBox=(()=>{const d=document.createElement('div');d.className='cabox';board.appendChild(d);slots.push(d);return d})());
  const myTop=y0-16-mh,chipH=Math.max(44,Math.min(58,cw*.8)),gap=6,cols=Math.max(4,Math.floor((W-16)/(chipH*1.1+gap))),rowsOf=k=>Math.max(1,Math.ceil(k/cols));
  const myH=rowsOf(st.melds[t0].length+ (st.red3[t0].length?1:0))*(chipH+gap),pileY=myTop-myH-8-ch,oppTop=lblTop+50;
  st.stock.forEach((c,i)=>{c.up=false;put(c,cx-cw*1.25-Math.min(i,8)*.4,pileY-Math.min(i,8)*.4,10+i,'')});
  st.disc.forEach((c,i)=>{c.up=true;const last=i==st.disc.length-1,j=last?0:((c.id*37)%9-4);put(c,cx+cw*.25+j,pileY+((c.id*13)%5-2),10+i,last?'full':'');els[c.id].style.transform+=last||!caWild(c)?'':' rotate(90deg)'});
  const chips=(t,y,click)=>{const ms=st.melds[t],r3=st.red3[t];return `<div class="carow" style="top:${y}px;width:${W-16}px;left:${cx-(W-16)/2}px">${ms.map(m=>{const w=m.cs.filter(caWild).length,c=caCanasta(m),nat=c&&caNatural(m);
      return `<div class="cachip${c?nat?' nat':' mix':''}" data-t="${click?0:1}" data-r="${m.r}" style="width:${chipH*1.1}px;height:${chipH}px"><b>${m.r==3?'3':RK[m.r]}</b><span>×${m.cs.length}${w?` <i>${w}★</i>`:''}</span></div>`}).join('')}${r3.length?`<div class="cachip r3" style="width:${chipH*1.1}px;height:${chipH}px"><b>3</b><span>red ×${r3.length}</span></div>`:''}</div>`};
  box.innerHTML=chips(1-t0,oppTop,false)+chips(t0,myTop-myH+gap,true)+`<div class="cainfo" style="top:${pileY-18}px;left:${cx-cw*1.25}px;width:${cw*2.5}px">${st.stock.length} left${st.frozen?' · 🔒 frozen':''}</div>`;
  L.lab.forEach((e,p)=>{if(!seats.includes(p)||p==0){e.hidden=true;return}e.hidden=false;const k=st.hands[p].length;e.className='seat two';
    e.style.cssText=st.n==4?(p==1?`left:8px;top:${lblTop}px;transform:none`:p==3?`right:8px;top:${lblTop}px;transform:none`:`left:50%;transform:translateX(-50%);top:${lblTop}px`):`left:50%;transform:translateX(-50%);top:${lblTop}px`;
    e.textContent=`${SEAT[p]}${p==2&&st.n==4?' (partner)':''}\n${k} card${k==1?'':'s'}`;e.classList.toggle('on',['draw','play'].includes(st.phase)&&st.turn==p)});
}
addGame({
  id:'canasta',name:'Canasta',cat:'Against the computer',
  modes:{hk:["Canasta · 4 players","4 players (partners)"],hn:["Canasta · 2 players","2 players"]},
  base:'hearts',ownOrder:true,
  svg:CAN_ICON,
  render(){caRender();},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`Hand ${S.handNo+1} · ${S.n==2?'You':'Us'} ${S.scores[0]} · ${S.n==2?'North':'Them'} ${S.scores[1]}`;},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'stock',p:S.stock},{t:'disc',p:S.disc});S.melds.forEach((ms,t)=>ms.forEach((m,i)=>a.push({t:'meld',i,p:m.cs})));S.red3.forEach(r=>a.push({t:'red3',p:r}));return a},
  kick(){caKick()},
  tap(e){clearHints();caTap(e)},
  msgClick(b){caMsgClick(b)},
  hint(){caHint()},
  again(){if(S.phase!='done')return false;caNextHand();return true;},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(500+(S.scores[0]-S.scores[1])/8+(win?200:0))));},
  line({win,nm,p,t}){return `Canasta${p} · ${win?'won':'lost'} ${S.scores[0]} to ${S.scores[1]}`;},
  pic({win,t}){return (S.hx||[]).map(x=>x[0]>=x[1]?`🟢${x[0]}`:`🔴${x[0]}`).join(' ');},
  mini({win}){return `${win?'🏆':'😬'} ${S.scores[0]}–${S.scores[1]}`;},
  help:m=>({t:'Canasta',goal:m=='hn'?'Score more than North. First to 5,000 wins.':'You and North are partners against West and East. First team to 5,000 wins.',
 rules:['Two decks plus four jokers. Jokers and 2s are wild.',m=='hn'?'You each get 15 cards. Each turn you draw 2 cards and throw 1 away.':'Everyone gets 11 cards. Each turn you draw a card and throw one away.','Melds are 3 or more cards of the same rank, at least 2 of them natural, with no more than 3 wild cards. There are no runs. Partners share their melds.','A canasta is a meld of 7 or more: 500 bonus if it has no wild cards (red), 300 if it does (black).','Your side’s first meld must count at least 50 points (15 if your score is below zero, 90 from 1,500, 120 from 3,000). Jokers 50, 2s and aces 20, K down to 8 count 10, 7 down to 4 count 5.','Instead of drawing, you can take the whole discard pile if you can meld its top card: with two natural cards of that rank, or one natural and a wild, or onto your side’s meld of that rank.','The pile is frozen when a wild card is in it, and always for a side that hasn’t melded yet: then you need two natural cards that match the top card. A black 3 on top blocks the pile for the next player.','Red 3s are bonus cards: they go straight onto the table (100 each, 800 for all four) and you draw a replacement. Black 3s can only be melded when you go out.',m=='hn'?'You need two canastas before you can go out.':'Your side needs a canasta before either partner can go out.','Going out scores 100 (200 if you go out in one go without having melded before). At the end, cards left in hands count against you.'],
 ui:['Tap Draw, or Take the pile. Before your side’s first meld, pick the cards you’ll meld with the top card first.','Tap cards to pick them, then Meld. Pick several ranks at once to make your first meld add up. To add to a meld, pick cards and tap that meld’s tile.','Meld tiles show the rank, how many cards and how many are wild (★). Red border: natural canasta. Black border: mixed canasta.','Pick one card and tap Discard to end your turn. Hint suggests a move.']})
});
