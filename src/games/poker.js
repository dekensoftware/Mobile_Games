/* ---------- Poker (Texas Hold'em, Five-Card Draw, Seven-Card Stud) for pennies ---------- */
const PKN=['High card','Pair','Two pair','Three of a kind','Straight','Flush','Full house','Four of a kind','Straight flush'];
function pk5(cs){ // rank exactly five cards: a single number, bigger is better
  const v=cs.map(hv).sort((a,b)=>b-a),fl=cs.every(c=>c.s==cs[0].s),cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);
  const g=Object.entries(cnt).map(([x,n])=>[n,+x]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
  let st=0;const u=[...new Set(v)];if(u.length==5){if(u[0]-u[4]==4)st=u[0];else if(u[0]==14&&u[1]==5)st=5}
  let cat=st&&fl?8:g[0][0]==4?7:g[0][0]==3&&g[1][0]==2?6:fl?5:st?4:g[0][0]==3?3:g[0][0]==2&&g[1][0]==2?2:g[0][0]==2?1:0;
  const kick=st?[st]:g.map(x=>x[1]);let k=cat;for(let i=0;i<5;i++)k=k*15+(kick[i]||0);return k;
}
function pkBest(cs){ // best five of up to seven
  const n=cs.length;if(n<5)return pkPart(cs);if(n==5)return pk5(cs);let b=-1;
  if(n==6){for(let a=0;a<6;a++){const k=pk5(cs.filter((x,i)=>i!=a));if(k>b)b=k}return b}
  for(let a=0;a<n;a++)for(let c=a+1;c<n;c++){const k=pk5(cs.filter((x,i)=>i!=a&&i!=c));if(k>b)b=k}return b;
}
function pkPart(cs){ // fewer than five cards (stud up-cards): pairs and high cards only
  const v=cs.map(hv).sort((a,b)=>b-a),cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);
  const g=Object.entries(cnt).map(([x,n])=>[n,+x]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
  const cat=g[0][0]==4?7:g[0][0]==3?3:g[0][0]==2&&g[1]&&g[1][0]==2?2:g[0][0]==2?1:0;let k=cat;for(let i=0;i<5;i++)k=k*15+((g[i]&&g[i][1])||0);return k;
}
const pkCat=k=>PKN[Math.floor(k/759375)],pkCatA=k=>pkCat(k).toLowerCase().replace(/^(?!two|three|four)/,'a '); // “a straight”, but “two pair”
/* a hand in words, ranks and all. When a hand it beat had the same pair (or whatever it was), it names the card that settled it; tied says it's shared by that many */
const PKR=['','','two','three','four','five','six','seven','eight','nine','ten','jack','queen','king','ace'],pkRs=r=>PKR[r]+(r==6?'es':'s');
function pkSay(k,beat=[],tied=1){const dg=k=>{const d=[];for(let i=0;i<5;i++){d.unshift(k%15);k=Math.floor(k/15)}return[k,d]},[c,d]=dg(k),an=r=>(r==8||r==14?'an ':'a ')+PKR[r];
  const t=[()=>PKR[d[0]]+' high',()=>'a pair of '+pkRs(d[0]),()=>`two pair, ${pkRs(d[0])} and ${pkRs(d[1])}`,()=>'three '+pkRs(d[0]),()=>`${an(d[0])}-high straight`,()=>`${an(d[0])}-high flush`,()=>`a full house, ${pkRs(d[0])} over ${pkRs(d[1])}`,()=>'four '+pkRs(d[0]),()=>`${an(d[0])}-high straight flush`][c](),m=[1,1,2,1,5,1,5,1,5][c];
  if(tied>1)return'the same hand: '+t;let at=-1;for(const b of beat){const [c2,e]=dg(b);if(c2==c){const i=d.findIndex((x,i)=>x!=e[i]);if(i>=m)at=Math.max(at,i)}}
  return at<0?t:t+`, and ${an(d[at])} to break the tie`}
const PKV={pt:{rounds:4,hole:2,mid:2},pd:{rounds:2,hole:5,mid:1},ps:{rounds:6,hole:2,mid:3}};
const PKP={rock:{raise:2.1,call:1.25,bluff:.03},shark:{raise:1.6,call:1,bluff:.12},loose:{raise:1.9,call:.7,bluff:.08},maniac:{raise:1.3,call:.8,bluff:.3}};
const pkSet=()=>Object.assign({ante:5,max:10,prog:true,snd:true},D.set.pk||{});
function pkNew(mode,seed){
  if(mode=='pr')return trNew(seed);
  const R_=seed!=null?prng(seed+3):Math.random,ps=['rock','shark','loose','maniac'];for(let i=3;i>0;i--){const j=Math.floor(R_()*(i+1));[ps[i],ps[j]]=[ps[j],ps[i]]}
  const st={mode,seed,stacks:[500,500,500,500],dealer:Math.floor(R_()*4),handNo:0,persona:[null,ps[0],ps[1],ps[2]],hx:[],phase:'idle'};
  pkDeal(st);return st;
}
function pkDeal(st){
  const set=pkSet(),R_=st.seed!=null?prng(st.seed+st.handNo*7919+11):Math.random;
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,R_);
  const live=st.stacks.map(v=>v>0);do st.dealer=(st.dealer+1)%4;while(!live[st.dealer]);
  Object.assign(st,{deck:d,hands:[[],[],[],[]],board:[],in:live.slice(),allin:[false,false,false,false],tot:[0,0,0,0],rb:[0,0,0,0],rnd:0,cur:0,raises:0,need:[],win:null,show:false,sel:[],drew:[false,false,false,false],muck:[],start:st.stacks.slice(),msg:'',ante:set.ante,max:set.max,prog:set.prog});
  for(let p=0;p<4;p++)if(live[p])pkPay(st,p,Math.min(set.ante,st.stacks[p]));
  const v=PKV[st.mode];for(let k=0;k<v.hole;k++)for(let i=1;i<=4;i++){const p=(st.dealer+i)%4;if(live[p])pkGive(st,p,false)}
  pkRound(st);
}
function pkGive(st,p,up){const c=st.deck.pop();c.up=up||p==0;c.mine=p==0&&!up;st.hands[p].push(c);return c}
function pkPay(st,p,a){a=Math.min(a,st.stacks[p]);st.stacks[p]-=a;st.tot[p]+=a;st.rb[p]+=a;if(!st.stacks[p]&&st.in[p])st.allin[p]=true;return a}
const pkPot=st=>st.tot.reduce((a,b)=>a+b,0);
const pkLive=st=>[0,1,2,3].filter(p=>st.in[p]);
const pkCanAct=st=>[0,1,2,3].filter(p=>st.in[p]&&!st.allin[p]);
function pkLimit(st){if(st.max==0)return Infinity;return st.prog?st.max*(Math.floor(st.handNo/5)+1):st.max} // with the limit going up, every 5 hands add the base limit again
function pkRound(st){ // start a betting round
  st.rb=[0,0,0,0];st.cur=0;st.raises=0;st.phase='bet';
  const ca=pkCanAct(st);
  if(pkLive(st).length<2||ca.length<2){st.need=[];return}
  st.need=ca.slice();let t=st.dealer;do t=(t+1)%4;while(!st.need.includes(t));st.turn=t;
}
function pkAct(p,a,amt){ // a: fold, check, call, raise (amt = how much more than the current bet)
  if(S.net&&p==0)return netAct('pkAct',[a,amt]);
  if(S.phase!='bet'||S.turn!=p||!S.need.includes(p))return;
  const toCall=S.cur-S.rb[p];let what='';
  if(a=='fold'){S.in[p]=false;what='folds'}
  else if(a=='check'){if(toCall>0)return;what='checks'}
  else if(a=='call'){const x=pkPay(S,p,toCall);what=S.allin[p]?`calls ${money(x)}, all in`:`calls ${money(x)}`;pkCoins(p,x)}
  else if(a=='raise'){
    amt=Math.max(1,Math.min(amt,pkLimit(S),S.stacks[p]-toCall));
    if(S.stacks[p]<=toCall){return pkAct(p,'call')}
    const x=pkPay(S,p,toCall+amt);S.cur=S.rb[p];S.raises++;what=`${toCall?'raises':'bets'} ${money(amt)}${S.allin[p]?', all in':''}`;pkCoins(p,x);
    S.need=pkCanAct(S).filter(q=>q!=p);
  }
  S.need=S.need.filter(q=>q!=p&&S.in[q]&&!S.allin[q]);
  S.say=S.say||[];S.say[p]=what;if(p==0)touched=true;startTimer();
  if(pkLive(S).length==1)return pkEndHand();
  if(!S.need.length)return pkNextStreet();
  let t=p;do t=(t+1)%4;while(!S.need.includes(t));S.turn=t;render();save();pkKick();
}
function pkNextStreet(){
  S.rnd++;S.say=[];const v=PKV[S.mode];
  if(S.rnd>=v.rounds)return pkShowdown();
  if(S.mode=='pt'){const k=S.rnd==1?3:1;S.deck.pop();for(let i=0;i<k;i++){const c=S.deck.pop();c.up=true;S.board.push(c)}}
  if(S.mode=='ps'){for(let i=1;i<=4;i++){const p=(S.dealer+i)%4;if(S.in[p])pkGive(S,p,S.rnd<=4)}}
  if(S.mode=='pd'&&S.rnd==1){S.phase='draw';S.drew=[0,1,2,3].map(p=>!S.in[p]);let t=S.dealer;do t=(t+1)%4;while(S.drew[t]);S.turn=t;render();save();return pkKick()}
  pkRound(S);
  if(!S.need.length){render();save();return hhLater(pkNextStreet,900)} // everyone's all in: just deal it out
  render();save();pkKick();
}
function pkDraw(p,ids){ // five-card draw: swap the chosen cards
  if(S.net&&p==0)return netAct('pkDraw',[ids]);
  if(S.phase!='draw'||S.turn!=p)return;
  const h=S.hands[p];S.muck=S.muck||[];if(ids.length)tossFx(ids);ids.forEach(id=>{const i=h.findIndex(c=>c.id==id);if(i>=0){S.muck.push(h.splice(i,1)[0]);pkGive(S,p,false)}});
  S.drew[p]=true;S.say=S.say||[];S.say[p]=ids.length?`draws ${ids.length}`:'stands pat';S.sel=[];
  if(S.drew.every(x=>x)){pkRound(S);if(!S.need.length){render();save();return hhLater(pkNextStreet,900)}render();save();return pkKick()}
  let t=p;do t=(t+1)%4;while(S.drew[t]);S.turn=t;render();save();pkKick();
}
function pkDrawPick(p){ // which cards to throw away
  const h=S.hands[p],k=pk5(h),cat=Math.floor(k/759375);
  if(cat>=4)return [];
  const cnt={};h.forEach(c=>cnt[hv(c)]=(cnt[hv(c)]||0)+1);
  if(cat>=1){const keep=h.filter(c=>cnt[hv(c)]>=2);return h.filter(c=>!keep.includes(c)).map(c=>c.id)}
  for(let s=0;s<4;s++){const f=h.filter(c=>c.s==s);if(f.length==4)return h.filter(c=>c.s!=s).map(c=>c.id)}
  const v=[...new Set(h.map(hv))].sort((a,b)=>a-b);for(let i=0;i+3<v.length;i++)if(v[i+3]-v[i]==3){const run=v.slice(i,i+4);return [h.find(c=>!run.includes(hv(c))).id]}
  const srt=h.slice().sort((a,b)=>hv(b)-hv(a));return srt[0].r==1?srt.slice(1).map(c=>c.id):srt.slice(2).map(c=>c.id).slice(0,3);
}
function pkEquity(p,sims=180){ // how often this hand wins against the others still in, from what this player can see
  const seen=new Set([...S.hands[p],...S.board].map(c=>c.id));
  for(let q=0;q<4;q++)if(q!=p)S.hands[q].forEach(c=>{if(c.up)seen.add(c.id)});
  const rest=[];for(let i=0;i<52;i++)if(!seen.has(i))rest.push({id:i,s:Math.floor(i/13),r:i%13+1});
  const opp=pkLive(S).filter(q=>q!=p);if(!opp.length)return 1;
  const fin=S.mode=='ps'?7:S.mode=='pd'?5:2;let w=0;
  for(let n=0;n<sims;n++){
    for(let i=rest.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}
    let k=0;const take=m=>{const a=rest.slice(k,k+m);k+=m;return a};
    const board=S.mode=='pt'?S.board.concat(take(5-S.board.length)):[];
    const mine=S.hands[p].concat(S.mode=='ps'?take(7-S.hands[p].length):[]).concat(board);
    const me=pkBest(mine);let best=0,tie=1;
    for(const q of opp){const up=S.mode=='ps'?S.hands[q].filter(c=>c.up):[];const hs=up.concat(take(fin-up.length)).concat(board);const v=pkBest(hs);if(v>best){best=v;tie=1}else if(v==best)tie++}
    if(me>best)w++;else if(me==best)w+=1/(tie+1);
  }
  return w/sims;
}
function pkDecide(p){
  const P=PKP[S.persona[p]||'shark'],eq=pkEquity(p),act=pkLive(S).length,r=eq*act,toCall=S.cur-S.rb[p],pot=pkPot(S);
  const odds=toCall/(pot+toCall),lim=pkLimit(S),canRaise=(S.max==0||S.raises<3)&&S.stacks[p]>toCall;
  const size=S.max==0?Math.max(S.ante*2,Math.round(pot*(r>2.2?.9:.55))):r>1.9?lim:Math.max(1,Math.ceil(lim/2));
  if(canRaise&&(r>=P.raise||(toCall==0&&Math.random()<P.bluff)))return ['raise',size];
  if(!toCall)return ['check'];
  const allIn=toCall>=S.stacks[p];
  if(eq>=odds*P.call*(allIn?1.15:1))return ['call'];
  return ['fold'];
}
function pkKick(){
  hhTok++;if(won&&!netHL||S.phase=='over'||S.phase=='done')return;
  if(S.phase=='bet'&&!S.need.length)return hhLater(pkNextStreet,900); // nobody left to bet: deal the rest out
  const t=S.turn;if(netHum(t))return;
  if(S.phase=='draw')return hhLater(()=>{if(S.phase=='draw'&&S.turn==t)pkDraw(t,pkDrawPick(t))},800);
  if(S.phase=='bet')hhLater(()=>{if(S.phase=='bet'&&S.turn==t){const [a,x]=pkDecide(t);pkAct(t,a,x)}},850+Math.random()*500);
}
function pkShowdown(){S.show=true;S.hands.forEach((h,p)=>{if(S.in[p])h.forEach(c=>c.up=true)});pkEndHand()}
function pkEndHand(){
  const live=pkLive(S),val=[0,1,2,3].map(p=>S.in[p]?pkBest(S.hands[p].concat(S.board)):-1),got=[0,0,0,0],pots=[];
  // a bet, or the part of one, that nobody could match goes straight back: it was never won or lost
  const hi=Math.max(...S.tot),bk=S.tot.indexOf(hi),back=hi-Math.max(...S.tot.filter((_,q)=>q!=bk));S.tot[bk]-=back;S.stacks[bk]+=back;
  // side pots: each layer goes to the best hand among the players who paid into it
  const levels=[...new Set(S.tot.filter(x=>x>0))].sort((a,b)=>a-b);let prev=0;
  for(const lv of levels){let pot=0;for(let q=0;q<4;q++)pot+=Math.max(0,Math.min(S.tot[q],lv)-prev);
    const elig=live.filter(q=>S.tot[q]>=lv);const pool=elig.length?elig:live;const best=Math.max(...pool.map(q=>val[q])),ws=pool.filter(q=>val[q]==best);
    const each=Math.floor(pot/ws.length);ws.forEach(q=>got[q]+=each);let odd=pot-each*ws.length;let i=S.dealer;while(odd>0){i=(i+1)%4;if(ws.includes(i)){got[i]++;odd--}}
    const same=pots.find(x=>x.ws.join()==ws.join());if(same)same.pot+=pot;else pots.push({ws,pot,pool});prev=lv}
  got.forEach((g,q)=>S.stacks[q]+=g);
  S.win=got;S.phase='done';S.handNo++;stopTimer();
  const nm=q=>q?SEAT[q]:'You';
  S.msg=live.length==1?`${nm(live[0])} ${live[0]?'takes':'take'} the pot (${money(got[live[0]])}). Everyone else folded.`:
    pots.map(({ws,pot,pool},i)=>`${ws.map(nm).join(' and ')} ${ws.length>1?'split':ws[0]?'wins':'win'} ${pots.length>1?`the ${i?'side':'main'} pot (${money(pot)})`:money(pot)} with ${pkSay(val[ws[0]],pool.filter(q=>!ws.includes(q)).map(q=>val[q]),ws.length)}.`).join(' ')
    +(back?` ${nm(bk)} ${bk?'gets':'get'} back ${money(back)} nobody could match.`:'');
  S.hx.push(S.stacks[0]-S.start[0]);
  const out=!netHL&&S.stacks[0]<=0,all=S.stacks.filter(x=>x>0).length==1,daily=S.daily&&S.handNo>=5;
  if(out||all||daily){S.phase='over';if(!netHL){won=true;D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;const win=S.stacks[0]>=500;if(win)D.wins[S.mode]=(D.wins[S.mode]||0)+1}}
  render();save();pkPour(got);
  if(S.phase=='over')hhLater(pkShowEnd,1800);
}
function pkShowEnd(){if(netHL)return;
  const win=S.stacks[0]>=500;
  if(S.daily)return dailyFinish(win);
  $('wttl').textContent=S.stacks[0]<=0?'Busted':win?'You win!':'Game over';
  $('wtxt').innerHTML=`<p>${S.stacks[0]<=0?'You ran out of pennies.':`You finished with ${money(S.stacks[0])}.`} ${S.handNo} hands played.</p><p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`;
  $('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false;
}
function pkNextHand(){if(S.phase!='done')return;if(S.net)return netCardsSend({type:'next'});pkDeal(S);paintFaces();render();save();pkKick()}
/* pennies: little coins that fly to the pot and back, with a clink */
function pkSeatXY(p){const {cx,cy,BW,ya}=L;return [[cx,ya-10],[46,S.mode=='pt'?L.ch*.28+70:cy-L.ch*.3],[cx,L.ch*.28+20],[BW-46,S.mode=='pt'?L.ch*.28+70:cy-L.ch*.3]][p]}
function pkFly(from,to,n,delay=0){if(netHL)return;
  for(let i=0;i<n;i++){const c=document.createElement('div');c.className='coin';c.style.left=from[0]+'px';c.style.top=from[1]+'px';board.appendChild(c);
    const dx=to[0]-from[0]+(Math.random()-.5)*18,dy=to[1]-from[1]+(Math.random()-.5)*10,d=delay+i*70;if(!c.animate){c.remove&&c.remove();continue}
    c.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(calc(${dx}px - 50%),calc(${dy}px - 50%))`,opacity:1}],{duration:420,delay:d,easing:'cubic-bezier(.3,.7,.3,1)',fill:'forwards'}).onfinish=()=>c.remove()}
  setTimeout(()=>clink(n),delay+380);
}
function pkCoins(p,x){if(!x||!L.pot)return;pkFly(pkSeatXY(p),[L.cx,L.potY],Math.min(6,Math.max(1,Math.ceil(x/3))))}
function pkPour(got){if(!L.pot)return;got.forEach((g,q)=>{if(g>0)pkFly([L.cx,L.potY],pkSeatXY(q),Math.min(14,Math.max(3,Math.ceil(g/4))),250)})}
function pkRender(){
  const {cw,ch,BW,BH,ya,yb,cx,cy}=L,mini=.6,mw=cw*mini;
  if(L.logo.dataset.k!='pk'){L.logo.dataset.k='pk';const z=Math.min(cw*3.2,yb*.45);L.logo.style.cssText=`width:${z}px;height:${z}px;left:${cx-z/2}px;top:${cy-z*.45}px`;
    L.logo.innerHTML='<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="10 8"/><circle cx="50" cy="50" r="26" fill="none" stroke="#fff" stroke-width="4"/></svg>'}
  els.forEach(e=>{e.classList.remove('dim','tr','mini','hint')});
  // everyone's cards
  // in Hold'em the shared cards run nearly the whole width, so West and East move up out of their way
  const pt=S.mode=='pt',ly=ch*.28+34;if(pt)[1,3].forEach(p=>{const e=L.lab[p];e.style.top=ly+'px';e.style.transform='none'});
  const fy=pt?ly+46:cy-ch*.5+46,fan=[null,[8,fy,1],[cx,ch*.28+44,0],[BW-8,fy,-1]];
  for(let p=1;p<4;p++){const h=S.hands[p],n=h.length,gap=mw*(S.mode=='ps'?.5:.3),w=mw+(n-1)*gap,[ax,ay,dir]=fan[p];
    const x0=dir==1?ax:dir==-1?ax-w:ax-w/2;
    h.forEach((c,i)=>{put(c,x0+i*gap,ay,20+i,'');const e=els[c.id];e.classList.add('mini');e.style.transform+=` scale(${mini})`;if(!S.in[p])e.classList.add('dim')})}
  const B=S.board,by=pt&&BH<600?Math.min(cy-ch*.05,fy+ch*mini+34):cy-ch*.05,bw=cw*.98;B.forEach((c,i)=>put(c,cx-(5*bw)/2+i*bw+(bw-cw)/2,by,40+i,''));
  const h=S.hands[0],n=h.length,sp=Math.min(L.sp*1.25,(Math.min(BW,560)-24-cw)/Math.max(1,n-1)),x0=cx-((n-1)*sp+cw)/2;
  h.forEach((c,i)=>{c.up=true;const sel=S.sel.includes(c.id);put(c,x0+i*sp,yb-(sel?ch*.22:0)+(c.mine&&S.mode=='ps'?ch*.12:0),60+i,'');if(!S.in[0])els[c.id].classList.add('dim')});
  S.deck.forEach(c=>{put(c,cx-cw/2,-ch*2,1,'');c.up=false});
  (S.muck||[]).forEach(c=>{put(c,cx-cw/2,-ch*2,1,'');els[c.id].style.visibility='hidden'});
  // pot
  L.potY=S.mode=='pt'?by-30:cy;
  if(!L.pot){L.pot=document.createElement('div');L.pot.className='pot';board.appendChild(L.pot);slots.push(L.pot)}
  L.pot.style.left=cx+'px';L.pot.style.top=L.potY+'px';L.pot.innerHTML=`<i></i><i></i><i></i> Pot ${money(pkPot(S))}`;L.pot.hidden=S.phase=='done'||S.phase=='over';
  L.lab.forEach((e,p)=>{const st=S.stacks[p]<=0&&!S.in[p]&&S.start[p]<=0?'out':!S.in[p]?'folded':S.allin[p]&&S.phase!='done'&&S.phase!='over'?'all in':(S.say&&S.say[p])||'';
    e.textContent=`${p?SEAT[p]:'You'} · ${money(S.stacks[p])}${st?(p%2?'\n':' · ')+st:''}`;
    e.classList.toggle('on',(S.phase=='bet'||S.phase=='draw')&&S.turn==p);e.classList.toggle('pts',!!(S.win&&S.win[p]>0&&(S.phase=='done'||S.phase=='over')))});
  // your controls
  const m=L.msg,lim=pkLimit(S),toCall=S.cur-S.rb[0];m.hidden=false;m.classList.add('bid');m.style.top=Math.min(ya-90,(by+ch+ya-36)/2)+'px';
  if(S.phase=='bet'&&S.turn==0){
    const cap=Math.min(lim,S.stacks[0]-toCall),canRaise=cap>=1&&(S.max==0||S.raises<3);S.amt=Math.max(1,Math.min(S.want??lastAmt('pk',Math.min(lim,S.max||S.ante*2)),cap));
    m.innerHTML=`<span>${toCall?`${money(toCall)} to call`:'Your move'}${S.mode=='pt'&&!S.board.length?' · before the flop':''}</span>
      <div class="pkrow"><button data-a="pfold" class="alt">Fold</button><button data-a="pcall">${toCall?(toCall>=S.stacks[0]?'Call all in':`Call ${money(toCall)}`):'Check'}</button></div>
      ${canRaise?`<div class="pkrow"><button data-a="pdn" class="sq">−</button><button data-a="praise">${toCall?'Raise':'Bet'} ${money(S.amt)} / ${capTxt(cap)}</button><button data-a="pup" class="sq">+</button></div>`:''}`}
  else if(S.phase=='draw'&&S.turn==0){const ace=S.hands[0].some(c=>c.r==1&&!S.sel.includes(c.id)),mx=ace?4:3;
    m.innerHTML=`<span>Tap up to ${mx} cards to throw away${ace?' (4 if you keep an Ace)':''}</span><button data-a="pdraw">${S.sel.length?`Draw ${S.sel.length}`:'Stand pat'}</button>`}
  else if(S.phase=='done')m.innerHTML=`<span${S.msg.length>90?' style="font-size:13.5px;line-height:1.2"':''}>${S.msg}</span><button data-a="pnext">Next hand</button>`;
  else if(S.phase=='over')m.innerHTML=`<span>${S.msg}</span>`;
  else m.innerHTML=`<span>${S.phase=='draw'?`${SEAT[S.turn]} is drawing…`:`${SEAT[S.turn]} is thinking…`}</span>`;
  // your own money stays in view: it sits just above your cards, and the controls stop above it
  const ly0=yb-34-(S.phase=='draw'&&S.sel.length?ch*.22:0),mh=m.offsetHeight;L.lab[0].style.top=ly0+'px';if(mh)m.style.top=Math.min(parseFloat(m.style.top),ly0-6-mh*.78)+'px';
}
function pkTap(e){
  const ce=e.target.closest('.card');if(!ce)return;const id=+ce.dataset.id;
  if(S.phase=='draw'&&S.turn==0&&S.hands[0].some(c=>c.id==id)){
    const i=S.sel.indexOf(id);if(i>=0)S.sel.splice(i,1);else{const keepAce=S.hands[0].some(c=>c.r==1&&c.id!=id&&!S.sel.includes(c.id));if(S.sel.length>=(keepAce?4:3))return toast(keepAce?'You can throw away up to 4 when you keep an Ace':'You can throw away up to 3');S.sel.push(id)}
    render();save(false)}
}
function pkMsgClick(b){
  const a=b.dataset.a,toCall=S.cur-S.rb[0];
  if(a=='pfold')return pkAct(0,'fold');
  if(a=='pcall')return pkAct(0,toCall?'call':'check');
  if(a=='praise'){keepAmt('pk',S.amt);return pkAct(0,'raise',S.amt)}
  if(a=='pup'||a=='pdn'){const st=S.max==0?(S.amt>=50?10:S.amt>=10?5:1):1;S.amt+=a=='pup'?st:-st;S.want=Math.max(1,S.amt);render();return}
  if(a=='pdraw')return pkDraw(0,S.sel.slice());
  if(a=='pnext')return pkNextHand();
}
function pkHint(){
  if(S.phase=='draw'&&S.turn==0){S.sel=pkDrawPick(0);render();return toast(S.sel.length?`Throw away ${S.sel.length}`:'Stand pat')}
  if(S.phase=='bet'&&S.turn==0){const eq=pkEquity(0,400),[a]=pkDecide(0);return toast(`You win about ${Math.round(eq*100)}% of the time from here. Suggested: ${a=='raise'?(S.cur-S.rb[0]?'raise':'bet'):a}.`)}
  toast('Wait for your turn');
}
addGame({
  id:'poker',name:'Poker',cat:'Against the computer',
  modes:{pt:["Poker · Texas Hold’em","Texas Hold’em"],pd:["Poker · Five-Card Draw","Five-Card Draw"],ps:["Poker · Seven-Card Stud","Seven-Card Stud"]},
  settings:'poker',
  svg:'<svg viewBox="0 0 44 44"><ellipse cx="22" cy="33" rx="15" ry="5" fill="#8a4b22"/><rect x="7" y="25" width="30" height="8" fill="#b5652e"/><ellipse cx="22" cy="25" rx="15" ry="5" fill="#d98a4a"/><ellipse cx="22" cy="21" rx="15" ry="5" fill="#b5652e"/><ellipse cx="22" cy="18" rx="15" ry="5" fill="#e8a066"/><text x="22" y="21.5" text-anchor="middle" font-size="7" font-weight="800" fill="#7a3e15">1¢</text></svg>',
  deal(mode,num){return pkNew(mode);},
  daily(mode,{seed,rnd,dn}){return pkNew(mode,seed);},
  layout(){hhLayout()},
  render(){pkRender();},
  head(B){$('ttl').textContent=NAMES[S.mode].replace('Poker · ','');B('bHint',!S.daily);$('stat').textContent=`Hand ${S.handNo+(S.phase=='done'||S.phase=='over'?0:1)}${S.daily?' of 5':''} · ante ${S.ante}¢ · ${S.max?'max '+(pkLimit(S))+'¢':'no limit'}`;},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'board',p:S.board},{t:'deck',p:S.deck},{t:'muck',p:S.muck||[]});return a},
  kick(){pkKick()},
  tap(e){clearHints();pkTap(e)},
  msgClick(b){pkMsgClick(b)},
  hint(){pkHint()},
  busy(){return S.phase!='over'&&(S.handNo>0||S.rnd>0||!!(S.say&&S.say[0]));},
  begun(x){return x.phase!='over'&&(x.handNo>0||x.rnd>0||!!(x.say&&x.say[0]));},
  points({win,t,par}){return Math.max(0,Math.min(1200,Math.round(500+(S.stacks[0]-500)*1.5)));},
  line({win,nm,p,t}){const d=S.stacks[0]-500;return `${NAMES[S.mode]}${p} · ${d>=0?'up':'down'} ${money(Math.abs(d))} in ${S.handNo} hands`},
  pic({win,t}){return (S.hx||[]).map(d=>d>0?`🟢+${d}`:d<0?`🔴${d}`:'⚪0').join(' ');},
  mini({win}){const d=S.stacks[0]-500;return `${d>=0?'💰':'💸'} ${d>=0?'+':'−'}${money(Math.abs(d))}`},
  help:m=>({t:NAMES[m].replace('Poker · ',''),goal:'Win pennies from the three computer players. Everyone starts with $5.00; you’re out when you run out. In the daily, it’s five hands and your score is what you won.',
 rules:['Everyone puts in the ante before each hand (set it in Settings).',
  m=='pt'?'Texas Hold’em: you get two cards face down. Five shared cards come face up in the middle: three (the flop), then one (the turn), then one (the river), with a round of betting before each and after the last. Make your best five-card hand from your two and the five shared.':m=='pd'?'Five-Card Draw: you get five cards face down and bet. Then each player can throw away up to three cards (four if keeping an Ace) and draw new ones, then bet again.':'Seven-Card Stud: you get two cards face down and bet. Then four cards come face up one at a time, with a bet after each, and a last card face down for a final bet. Make your best five of your seven.',
  'On your turn: fold (give up the hand), check or call (match the current bet), or bet or raise.','Bets are capped at the maximum set in Settings, or no limit. Progressive doubles the maximum in the later rounds. With a limit, there are at most 3 raises a round.','The best hand at the end wins the pot. If you run out of money in a hand, you’re all in and can still win what you put in.','Hands from best: straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, pair, high card.'],
 ui:['Use Fold, Check or Call, and − / + to choose your bet before tapping Bet or Raise.',m=='pd'?'At the draw, tap the cards to throw away, then Draw (or Stand pat).':m=='ps'?'Your face-down cards sit a little lower than your face-up ones.':'The shared cards are in the middle.','Hint tells you how often your hand wins from here and what it would do.','Each computer player gets a style every game: a rock, a shark, a loose caller or a maniac who bluffs. Their pennies clink into the pot as they bet (sound can be turned off in Settings).']})
});
