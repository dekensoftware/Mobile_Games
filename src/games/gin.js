/* ---------- Gin Rummy: two players, ten cards each. Keep your melds hidden, and knock when what's left over adds up to 10 or less ---------- */
const GI_T=100,GI_P=[0,2],giVal=c=>Math.min(c.r,10),giNm=c=>RK[c.r]+SU[c.s],giSum=h=>h.reduce((n,c)=>n+giVal(c),0),giO=p=>2-p;
const giRunOK=cs=>cs.length>2&&cs.every(c=>c.s==cs[0].s)&&cs.map(c=>c.r).sort((a,b)=>a-b).every((r,i,a)=>!i||r==a[i-1]+1); // the ace is only ever low
const giSetOK=cs=>cs.length>2&&cs.every(c=>c.r==cs[0].r);
function giCands(h){const out=[];for(let r=1;r<=13;r++){const g=h.filter(c=>c.r==r);if(g.length>2)out.push(g);if(g.length==4)g.forEach(x=>out.push(g.filter(y=>y!==x)))}
  for(let s=0;s<4;s++){const g=h.filter(c=>c.s==s).sort((a,b)=>a.r-b.r);for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length&&g[j].r==g[j-1].r+1;j++)if(j-i>1)out.push(g.slice(i,j+1))}return out}
function giBest(h){ // the melds that leave the least left over
  const C=giCands(h),all=giSum(h);let best={dead:all,ms:[]};
  (function go(i,used,ms,v){if(v<best.dead||v==best.dead&&ms.length>best.ms.length)best={dead:v,ms:ms.slice()};for(let k=i;k<C.length;k++){if(C[k].some(c=>used.has(c.id)))continue;C[k].forEach(c=>used.add(c.id));ms.push(C[k]);go(k+1,used,ms,v-giSum(C[k]));ms.pop();C[k].forEach(c=>used.delete(c.id))}})(0,new Set(),[],all);
  const u=new Set(best.ms.flat().map(c=>c.id));best.left=h.filter(c=>!u.has(c.id));return best}
function giSort(h){const b=giBest(h),m=b.ms.sort((x,y)=>x[0].r-y[0].r).flat(),l=b.left.sort((x,y)=>x.r-y.r||SORD[x.s]-SORD[y.s]);h.length=0;h.push(...m,...l);return h} // melds first, then the rest from low to high
function giNew(seed,mode){const st={mode,seed,handNo:0,scores:[0,0,0,0],hx:[],d0:Math.floor((seed!=null?prng(seed+5):Math.random)()*2),trick:[],won:[[],[],[],[]],trickNo:0};pickPersonas(st,['bold','steady','careful']);giDeal(st);return st}
function giDeal(st){
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  Object.assign(st,{hands:[[],[],[],[]],trickNo:0,sel:[],fresh:null,took:null,msg:'',last:null,know:[[],[],[],[]],show:null});
  for(let j=0;j<10;j++)GI_P.forEach(p=>{const c=d.pop();c.up=p==0;st.hands[p].push(c)});const t=d.pop();t.up=true;st.disc=[t];st.stock=d;giSort(st.hands[0]);
  st.dealer=GI_P[(st.d0+st.handNo)%2];st.turn=giO(st.dealer);st.phase='first'; // the other player may take the first card, then the dealer may
}
function giPass(p){if(S.net&&p==0)return netAct('giPass',[]);const st=S;if(st.phase!='first'||st.turn!=p)return;if(p==0)touched=true;st.msg=`${SEAT[p]} passed on the ${giNm(st.disc[0])}`;
  if(p==st.dealer){st.turn=giO(p);st.phase='draw';st.only=true}else st.turn=st.dealer;render();save();giKick()} // both passed: the first player draws from the pile
function giDraw(p,fromDisc){if(S.net&&p==0)return netAct('giDraw',[!!fromDisc]);const st=S;if(!['first','draw'].includes(st.phase)||st.turn!=p||st.phase=='first'&&!fromDisc||st.phase=='draw'&&st.only&&fromDisc)return;
  const c=fromDisc?st.disc.pop():st.stock.pop();if(!c)return;c.up=p==0;st.hands[p].push(c);st.took=fromDisc?c.id:null;st.fr=[p,c.id];if(fromDisc)st.know[p].push(c.id);st.only=false;st.phase='play';st.sel=[];
  st.msg=`${SEAT[p]} ${fromDisc?'took the '+giNm(c):'drew from the pile'}`;if(p==0){giSort(st.hands[0]);st.fresh=c.id;touched=true;startTimer()}render();save();giKick()}
function giToss(p,c,knock){if(S.net&&p==0)return netAct('giToss',[c,!!knock]);const st=S,h=st.hands[p];if(st.phase!='play'||st.turn!=p||!h.includes(c)||st.took==c.id)return;
  const rest=h.filter(x=>x!==c),dead=giBest(rest).dead;if(knock&&dead>10)return;
  h.splice(h.indexOf(c),1);c.up=!knock;st.disc.push(c);c.up=true;st.know[p]=st.know[p].filter(x=>x!=c.id);st.sel=[];st.fresh=null;st.fr=null;st.took=null;st.trickNo++;if(p==0)giSort(st.hands[0]);
  if(knock)return giKnock(p);
  st.msg=`${SEAT[p]} threw away the ${giNm(c)}`;if(st.stock.length<=2)return giOver({p:-1,why:'dry',pts:0});
  st.turn=giO(p);st.phase='draw';render();save();giKick()}
function giLay(ms,left){ // the other player adds what they can to the knocker's melds; the order never matters enough to do more than keep trying
  const melds=ms.map(m=>m.slice()),gone=[];let l=left.slice(),again=true;while(again){again=false;for(const c of l){const k=melds.findIndex(m=>giSetOK(m)?c.r==m[0].r:giRunOK([...m,c]));if(k>=0){melds[k].push(c);gone.push(c);l=l.filter(x=>x!==c);again=true;break}}}
  return{melds,gone,left:l}}
function giDefend(h,ms){ // the melds and lay-offs that leave the defender with the least
  const C=giCands(h);let best=null;(function go(i,used,mine){const l=h.filter(c=>!used.has(c.id)),x=giLay(ms,l),d=giSum(x.left);if(!best||d<best.dead)best={dead:d,ms:mine.map(m=>m.slice()),gone:x.gone,melds:x.melds,left:x.left};
    for(let k=i;k<C.length;k++){if(C[k].some(c=>used.has(c.id)))continue;C[k].forEach(c=>used.add(c.id));mine.push(C[k]);go(k+1,used,mine);mine.pop();C[k].forEach(c=>used.delete(c.id))}})(0,new Set(),[]);return best}
function giKnock(p){const st=S,o=giO(p),a=giBest(st.hands[p]),gin=a.dead==0,b0=giBest(st.hands[o]),b=gin?{dead:b0.dead,ms:b0.ms,gone:[],melds:a.ms,left:b0.left}:giDefend(st.hands[o],a.ms);
  const ids=l=>l.map(c=>c.id);st.show={p,melds:b.melds.map(ids),left:ids(a.left),om:b.ms.map(ids),ol:ids(b.left),gone:ids(b.gone)};
  if(gin)return giOver({p,why:'gin',pts:b.dead+25,a:0,b:b.dead});if(b.dead<=a.dead)return giOver({p:o,why:'under',pts:a.dead-b.dead+25,a:a.dead,b:b.dead});giOver({p,why:'knock',pts:b.dead-a.dead,a:a.dead,b:b.dead})}
function giOver(l){const st=S;st.last=l;if(l.p>=0)st.scores[l.p]+=l.pts;st.hands.forEach(h=>{giSort(h);h.forEach(c=>c.up=true)});st.hx.push([l.p,l.pts,l.why]);if(st.scores[0]<st.scores[2])st.trail=1;const kn=l.why=='under'?giO(l.p):l.p;
  st.msg=l.why=='dry'?'The pile ran out, so nobody scores.':l.why=='gin'?`${SEAT[l.p]} got gin, for ${l.pts}!`:l.why=='under'?`${SEAT[kn]} knocked with ${l.a}, but ${SEAT[l.p]==='You'?'you':SEAT[l.p]} had only ${l.b}. Undercut, for ${l.pts}!`:`${SEAT[l.p]} knocked with ${l.a} against ${l.b}, for ${l.pts}.`;
  const over=st.scores.some(v=>v>=GI_T);st.phase=over?'over':'done';if(over){const w=st.scores[0]>st.scores[2]?0:2;st.winner=w;if(!netHL){won=true;stopTimer();D.played=D.played||{};D.played[st.mode]=(D.played[st.mode]||0)+1;if(w==0)D.wins[st.mode]=(D.wins[st.mode]||0)+1}}
  render();save();hhLater(giShowEnd,3200)}
function giShowEnd(){if(netHL)return;const st=S;if(st.phase!='done'&&st.phase!='over')return;const l=st.last,over=st.phase=='over',me=l.p==0,hv_=me?'You have':SEAT[2]+' has';
  const f=()=>{$('wttl').textContent=over?(st.winner==0?'You win!':`${SEAT[2]} wins`):l.why=='dry'?'No score':l.why=='gin'?(me?'Gin!':`${SEAT[2]} got gin`):l.why=='under'?(me?'You undercut them!':'You were undercut'):me?'Good knock':`${SEAT[2]} knocked`;
    $('wtxt').innerHTML=`<p>${st.msg}</p><table class="sc">${GI_P.map(p=>`<tr${p?'':' class="me"'}><td>${SEAT[p]}</td><td>${l.p==p?'+'+l.pts:''}</td><td>${st.scores[p]}</td></tr>`).join('')}</table><p>${over?(st.net?'':`Games won: ${D.wins[st.mode]||0} of ${D.played[st.mode]}.`):`First to ${GI_T} wins.`}</p>`;
    $('bAgain').textContent=over?'New game':'Next hand';$('bRetry').hidden=true;$('win').hidden=false};
  if(over&&st.daily)return dailyFinish(st.winner==0);over&&st.winner==0?celebrate('confetti',f):f()}
function giNextHand(){if(S.net){$('win').hidden=true;return netCardsSend({type:'next'})}S.handNo++;giDeal(S);$('win').hidden=true;paintFaces();render();save();giKick()}
// ---- the computer player: knows its own hand, the discards, and what you picked up from them ----
function giUseful(p,h){ // how promising the cards left over are: how many unseen cards would help each one
  const st=S,b=giBest(h),o=giO(p),dead=new Set([...st.disc.map(c=>c.id),...st.know[o]]),live=(s,r)=>r>0&&r<14&&!dead.has(s*13+r-1),has=(s,r)=>h.some(c=>c.s==s&&c.r==r);let v=0;
  for(const c of b.left){const pals=[0,1,2,3].filter(s=>s!=c.s&&has(s,c.r)).length;if(pals)v+=[0,1,2,3].filter(s=>!has(s,c.r)&&live(s,c.r)).length*1.1;
    if(has(c.s,c.r+1))v+=(live(c.s,c.r+2)?1:0)+(live(c.s,c.r-1)?1:0);else if(has(c.s,c.r+2)&&live(c.s,c.r+1))v+=1}
  return v}
function giPickToss(p){const st=S,h=st.hands[p],o=giO(p),kn=st.know[o].map(id=>({s:Math.floor(id/13),r:id%13+1}));let best=null;
  for(const c of h){if(c.id===st.took)continue;const rest=h.filter(x=>x!==c),d=giBest(rest).dead;
    const wants=kn.reduce((n,k)=>n+(k.r==c.r?4:k.s==c.s&&Math.abs(k.r-c.r)<=2?3:0),0),v=-d*(st.trickNo>9?1.5:1)+giUseful(p,rest)*1.35-wants-(c.r<4?.4:0);if(!best||v>best.v)best={c,v,d}}return best}
function giWants(p){const st=S,t=st.disc[st.disc.length-1],h=st.hands[p],now=giBest(h);if(!t)return false;let b=99,inMeld=false;for(const c of h){const x=giBest([...h.filter(y=>y!==c),t]);if(x.dead<b){b=x.dead;inMeld=x.ms.some(m=>m.includes(t))}}
  return inMeld&&b<now.dead||b<=10&&b<=now.dead-4||b==0}
function giShouldKnock(p,dead){const st=S,pe=st.persona&&st.persona[p],n=st.trickNo;if(dead==0)return true;if(dead>10)return false;const lim=n<8?10:n<14?(pe=='careful'?6:pe=='bold'?10:8):pe=='bold'?7:4;return dead<=lim||st.scores[p]+15>=GI_T&&dead<=6}
function giKick(){hhTok++;const st=S;if(won&&!netHL||st.phase=='over'||st.net)return;if(st.phase=='done')return hhLater(giShowEnd,300);const p=st.turn;if(netHum(p))return;const ph=st.phase;
  hhLater(()=>{if(S.phase!=ph||S.turn!=p)return;if(ph=='first')return giWants(p)?giDraw(p,true):giPass(p);if(ph=='draw')return giDraw(p,!S.only&&giWants(p));const x=giPickToss(p);giToss(p,x.c,giShouldKnock(p,x.d))},ph=='play'?1000:900)}
// ---- your moves ----
function giTap(e){const st=S,ce=e.target.closest('.card');if(!ce||st.turn!=0)return;const id=+ce.dataset.id,t=st.disc[st.disc.length-1];
  if(st.phase=='first'&&t.id==id)return giDraw(0,true);
  if(st.phase=='draw'){if(st.stock.some(c=>c.id==id))return giDraw(0,false);if(t&&t.id==id)return st.only?toast('You both passed on that one. Draw from the pile.'):giDraw(0,true);return toast('Draw first: tap the pile or the top discard')}
  if(st.phase!='play')return;const c=st.hands[0].find(x=>x.id==id);if(!c){if(t&&t.id==id&&st.sel.length)return giMsgClick({dataset:{a:'gitoss'}});return}
  if(st.took==id){shake([id]);return toast('You can’t throw back the card you just picked up')}st.sel=st.sel[0]==id?[]:[id];st.fresh=null;render()}
function giMsgClick(b){const st=S,a=b.dataset.a;if(a=='gipass')return giPass(0);if(a=='gistock')return giDraw(0,false);if(a=='gidisc')return giDraw(0,true);const c=st.hands[0].find(x=>x.id==st.sel[0]);if(c&&(a=='gitoss'||a=='giknock'))return giToss(0,c,a=='giknock')}
function giHint(){const st=S;if(st.turn!=0)return toast('Wait for your turn');const t=st.disc[st.disc.length-1];if(st.phase=='first')return toast(giWants(0)?`Take the ${giNm(t)}`:'Pass on this one');if(st.phase=='draw')return toast(!st.only&&giWants(0)?`Take the ${giNm(t)}`:'Draw from the pile');
  if(st.phase=='play'){const x=giPickToss(0);st.sel=[x.c.id];st.fresh=null;render();toast(x.d==0?'Throw this away for gin!':giShouldKnock(0,x.d)?`Throw this away and knock with ${x.d}`:`Throw away the ${giNm(x.c)}`)}}
function giRender(){const st=S,{cw,ch,sp,BW,BH,ya,yb,cx,cy}=L,W=Math.min(BW,560),end=st.phase=='done'||st.phase=='over',me=st.turn==0&&!end,h=st.hands[0],t=st.disc[st.disc.length-1];
  L.logo.style.display='none';els.forEach(e=>e.classList.remove('dim','tr','hint'));let m='';const sel=h.find(c=>c.id==st.sel[0]);
  if(me&&st.phase=='first')m=`<span>${st.dealer==0?`${SEAT[2]} passed on it. `:''}Take the ${giNm(t)}, or pass?</span><button data-a="gidisc">Take it</button><button data-a="gipass" class="alt">Pass</button>`;
  else if(me&&st.phase=='draw')m=`<span>${st.msg?st.msg+'. ':''}${st.only?'You both passed, so draw from the pile.':'Your turn: draw a card.'}</span><button data-a="gistock">From the pile</button>${st.only?'':`<button data-a="gidisc">Take the ${giNm(t)}</button>`}`;
  else if(me&&st.phase=='play'){const d=sel?giBest(h.filter(c=>c!==sel)).dead:null;m=`<span>${sel?`You’d have ${d} left over`:'Pick a card to throw away'}</span>${sel?`<button data-a="gitoss" class="${d<=10?'alt':''}">Throw it away</button>${d==0?'<button data-a="giknock">Gin!</button>':d<=10?`<button data-a="giknock">Knock with ${d}</button>`:''}`:''}`}
  else m=`<span>${st.msg?st.msg+(/[.!]$/.test(st.msg)?'':'. '):''}${end?'':`${SEAT[2]} is playing…`}</span>`;
  const mb=L.msg;mb.hidden=false;mb.classList.remove('bid');mb.classList.add('ru');mb.innerHTML=m;const mh=mb.offsetHeight||44;mb.style.top=(ya-10-mh/2)+'px';
  const row=(list,y,z,cls)=>{let x=cx-(list.reduce((n,g)=>n+cw+(g.length-1)*cw*.42,0)+(list.length-1)*cw*.18)/2;list.forEach((g,gi)=>{g.forEach((c,i)=>{c.up=true;put(c,x+i*cw*.42,y,z+gi*20+i,i==g.length-1?'':'side');els[c.id].classList.toggle('dim',cls==gi)});x+=cw+(g.length-1)*cw*.42+cw*.18})};
  if(end&&st.show){ // the knock: both hands laid out, melds first and what's left over dimmed at the end
    const s=st.show,all=[...st.hands[0],...st.hands[2]],by=ids=>ids.map(id=>all.find(c=>c.id==id)).filter(Boolean),kn=[...s.melds.map(by),by(s.left)].filter(g=>g.length),de=[...s.om.map(by),by(s.ol)].filter(g=>g.length),srt=g=>g.sort((a,b)=>a.r-b.r||a.s-b.s);kn.forEach(srt);de.forEach(srt);
    const lay=(g,left,y0)=>{const tot=l=>l.reduce((n,x)=>n+cw+(x.length-1)*cw*.42+cw*.18,0),rows=[[]];g.forEach(x=>{if(rows[rows.length-1].length&&tot([...rows[rows.length-1],x])>BW-12)rows.push([]);rows[rows.length-1].push(x)});if(y0>ya)y0=Math.min(y0,yb-(rows.length-1)*ch*.62);rows.forEach((r,i)=>row(r,y0+i*ch*.62,100+i*60,left&&i==rows.length-1?r.length-1:-1))};
    const mine=s.p==0;lay(mine?de:kn,(mine?s.ol:s.left).length>0,ch*.3+42);lay(mine?kn:de,(mine?s.left:s.ol).length>0,ya+ch*.1);mb.style.top=((ch*.3+42+ch*1.62+ya)/2)+'px'}
  else{st.hands[2].forEach((c,i)=>{const n=st.hands[2].length,o=Math.min(cw*.36,(W-60-cw)/n);put(c,cx-((n-1)*o+cw)/2+i*o,end?ch*.3+42:-ch*.55,1+i,end?'side':'')});
    const n=h.length,r1=n>7?Math.ceil(n/2):0,best=giBest(h),inM=new Set(best.ms.flat().map(c=>c.id));
    h.forEach((c,i)=>{const row2=i>=r1,k=row2?i-r1:i,cnt=row2?n-r1:r1,sx=Math.min(cw*1.04,Math.max(sp,(W-16-cw)/Math.max(1,cnt-1))),x=cx-((cnt-1)*sx+cw)/2+k*sx;c.up=true;put(c,x,(row2?yb:ya)-(st.sel.includes(c.id)?ch*.22:0),(row2?60:20)+k,sx<cw*.62?'side':'');els[c.id].classList.toggle('tr',inM.has(c.id))});
    if(st.fresh!=null&&els[st.fresh])els[st.fresh].classList.add('hint')}
  const top=ch*.45+44,py=end&&st.show?-ch*2:Math.max(top,(top+ya-10-mh-ch)/2-4);
  st.stock.forEach((c,i)=>{c.up=false;put(c,cx-cw*1.15-Math.min(i,10)*.35,py-Math.min(i,10)*.35,10+i,'')});st.disc.forEach((c,i)=>{c.up=true;put(c,cx+cw*.15,py,10+i,i==st.disc.length-1?'full':'')});
  L.lab.forEach((e,p)=>{if(p!=2){e.hidden=true;return}e.hidden=false;e.style.cssText=`left:50%;transform:translateX(-50%);top:${end&&st.show?8:ch*.45+4}px`;e.textContent=`${SEAT[2]}${st.dealer==2?' (D)':''} · ${st.scores[2]}${end?'':` · ${st.stock.length} in the pile`}`;e.classList.toggle('on',!end&&st.turn==2)})}
addGame({
  id:'gin',name:'Gin Rummy',cat:'Against the computer',
  modes:{hg:['Gin Rummy · To 100','To 100']},
  base:'hearts',ownOrder:true,netHead:true,endWait:3200,
  svg:'<svg viewBox="0 0 44 44"><g transform="rotate(-14 22 40)"><rect x="9" y="8" width="19" height="27" rx="3" fill="#fff" stroke="#16181d"/><text x="13" y="20" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="11" fill="#16181d">9</text></g><rect x="12" y="7" width="19" height="27" rx="3" fill="#fff" stroke="#16181d"/><text x="16" y="19" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="11" fill="#c8102e">9</text><g transform="rotate(14 22 40)"><rect x="16" y="8" width="19" height="27" rx="3" fill="#fff" stroke="#16181d"/><text x="25.500" y="26" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="13" text-anchor="middle" fill="#16181d">GIN</text></g></svg>',
  deal(mode){return giNew(undefined,mode)},
  daily(mode,{seed}){return giNew(seed,mode)},
  render(){giRender()},
  head(B){$('ttl').textContent='Gin Rummy';const over=S.phase!='done'&&S.phase!='over',d=giBest(S.hands[0]).dead;$('stat').textContent=(S.net?`${S.room} · `:'')+`You ${S.scores[0]} · ${SEAT[2]} ${S.scores[2]}${over&&S.hands[0].length==10?` · ${d} left over`:''}`},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'stock',p:S.stock},{t:'disc',p:S.disc});return a},
  kick(){giKick()},
  tap(e){clearHints();giTap(e)},
  msgClick(b){giMsgClick(b)},
  hint(){giHint()},
  handEnd(){giShowEnd()},
  again(){if(S.phase!='done')return false;giNextHand();return true},
  points({win}){return Math.max(0,Math.min(1200,Math.round(600+3*(S.scores[0]-S.scores[2])+(win?100:0))))},
  line({win,p}){return `Gin Rummy${p} · ${win?'won':'lost'} ${S.scores[0]} to ${S.scores[2]}`},
  pic(){return(S.hx||[]).map(x=>x[0]<0?'▫️':x[0]==0?(x[2]=='gin'?'🍸':x[2]=='under'?'✂️':'👊')+'+'+x[1]:'🔴').join(' ')},
  mini({win}){return `${win?'🏆':'😬'} ${S.scores[0]}–${S.scores[2]}`},
  close(){return Math.abs(S.scores[0]-S.scores[2])<=10},
  help:()=>({t:'Gin Rummy',goal:'Sort your ten cards into sets and runs, and end the hand while you have less left over than your opponent. First to 100 points wins.',
 rules:['A set is 3 or 4 cards of the same rank. A run is 3 or more in a row in one suit. The ace is always low: A-2-3 works, Q-K-A doesn’t. Nothing goes on the table until the end.','To start, one card is turned up. The player who didn’t deal can take it or pass, then the dealer can. If both pass, the first player draws from the pile.','On your turn, draw from the pile or take the top discard, then throw one away. You can’t throw back the card you just took from the discards.','Cards that aren’t in a set or run are left over: face cards count 10, aces 1, the rest their number.','When you throw a card away and have 10 or less left over, you can knock. Both hands are shown, and the other player adds what they can to your sets and runs. You score the difference.','If the other player has the same as you or less, that’s an undercut: they score the difference plus 25.','With nothing left over at all, you have gin. The other player can’t add anything, and you score what they have left over plus 25.','If only two cards are left in the pile, the hand ends and nobody scores.'],
 ui:['Your hand is kept sorted: your best sets and runs come first, tinted, then what’s left over from low to high.','Tap a card, then Throw it away. If you’re low enough, a Knock or Gin button appears.','The top line shows how much you have left over.','The laying out and adding on at the end is done for you, the best way for each side.']})
});
