/* ---------- Euchre: 24 cards, partners, five tricks. The jack of trumps is highest and the other jack of that color is next ---------- */
const EU_T=10,EUN=['spades','hearts','diamonds','clubs'];
const euSuit=(c,t)=>t>=0&&c.r==11&&c.s==3-t?t:c.s,euVal=(c,t)=>c.r==11&&t>=0&&(c.s==t||c.s==3-t)?(c.s==t?20:19):hv(c);
const euBeats=(a,b,t)=>{const x=euSuit(a,t),y=euSuit(b,t);return x==y?euVal(a,t)>euVal(b,t):x==t},euRank=(c,t)=>(euSuit(c,t)==t?30:0)+euVal(c,t);
const euNext=(p,out)=>{do p=(p+1)%4;while(p==out);return p};
function euSort(h,t){return h.sort((a,b)=>{const x=euSuit(a,t),y=euSuit(b,t);return (x==t)-(y==t)||SORD[x]-SORD[y]||euVal(a,t)-euVal(b,t)})}
function euNew(seed,mode){const st={mode,seed,handNo:0,ts:[0,0],hx:[],d0:Math.floor((seed!=null?prng(seed+5):Math.random)()*4)};pickPersonas(st,['bold','steady','careful']);euDeal(st);return st}
function euDeck(){const d=[];for(let s=0;s<4;s++)for(const r of [9,10,11,12,13,1])d.push({id:s*13+r-1,s,r,up:false});return d}
function euDeal(st){
  const d=shuffle(euDeck(),st.seed!=null?prng(st.seed+st.handNo*7919):undefined);
  Object.assign(st,{hands:[[],[],[],[]],won:[[],[],[],[]],tk:[0,0,0,0],trick:[],trickNo:0,trump:-1,maker:-1,out:-1,bids:[null,null,null,null],voids:[[],[],[],[]],sel:[],fresh:null,msg:'',last:null,took:false,tossed:false});
  for(let j=0;j<5;j++)for(let p=0;p<4;p++){const c=d.pop();c.up=p==0;st.hands[p].push(c)}
  st.flip=d.pop();st.flip.up=true;st.fs=st.flip.s;st.kitty=d;euSort(st.hands[0],-1);
  st.dealer=(st.d0+st.handNo)%4;st.turn=(st.dealer+1)%4;st.phase='order';
}
function euCall(p,s,alone){ // s: null to pass, otherwise the suit (in the first round that can only be the turned-up suit)
  if(S.net&&p==0)return netAct('euCall',[s,!!alone]);
  const st=S;if(!['order','name'].includes(st.phase)||st.turn!=p)return;
  const last=p==st.dealer,stuck=st.phase=='name'&&last&&st.mode=='hv';
  if(s==null){if(stuck)return;st.bids[p]='pass';if(p==0)touched=true;
    if(!last)st.turn=(p+1)%4;
    else if(st.phase=='order'){st.phase='name';st.flip.up=false;st.kitty.push(st.flip);st.flip=null;st.bids=[null,null,null,null];st.turn=(st.dealer+1)%4}
    else{st.phase='passed';st.msg='Everyone passed, so the next player deals.';render();save();return hhLater(euRedeal,1800)}
    render();save();return euKick()}
  if(st.phase=='order'?s!=st.fs:s==st.fs||s<0||s>3)return;
  st.trump=s;st.maker=p;st.out=alone?(p+2)%4:-1;st.bids=[null,null,null,null];if(p==0){touched=true;startTimer()}
  st.msg=`${SEAT[p]} ${st.phase=='order'?p==st.dealer?'picked it up':'ordered it up':`named ${EUN[s]}`}${alone?', going alone':''}`;
  if(st.phase=='order'&&st.out!=st.dealer){const c=st.flip;st.flip=null;c.up=st.dealer==0;st.hands[st.dealer].push(c);if(st.dealer==0)st.fresh=c.id;st.took=c.id;st.phase='toss';st.turn=st.dealer}
  else{if(st.flip){st.flip.up=false;st.kitty.push(st.flip);st.flip=null}euBegin()}
  euSort(st.hands[0],s);render();save();euKick()}
function euRedeal(){if(S.phase!='passed')return;S.handNo++;euDeal(S);paintFaces();render();save();euKick()}
function euBegin(){const st=S;st.phase='play';st.turn=euNext(st.dealer,st.out)}
function euToss(p,c){if(S.net&&p==0)return netAct('euToss',[c]);const st=S;if(st.phase!='toss'||st.dealer!=p)return;const h=st.hands[p];h.splice(h.indexOf(c),1);c.up=false;st.kitty.push(c);if(st.took==c.id)st.took=false;st.tossed=true;st.sel=[];st.fresh=null;euBegin();render();save();euKick()}
function euLegal(st,p){const h=st.hands[p],t=st.trick;if(!t.length)return h;const s=euSuit(t[0].c,st.trump),f=h.filter(c=>euSuit(c,st.trump)==s);return f.length?f:h}
function euWin(t,tr){let w=t[0];for(const x of t)if(euBeats(x.c,w.c,tr))w=x;return w}
function euPlay(p,c){if(S.net&&p==0)return netAct('euPlay',[c]);const st=S;if(st.phase!='play'||st.turn!=p)return;
  if(st.trick.length){const s=euSuit(st.trick[0].c,st.trump);if(euSuit(c,st.trump)!=s&&!st.voids[p].includes(s))st.voids[p].push(s)}
  const h=st.hands[p];h.splice(h.indexOf(c),1);c.up=true;st.trick.push({p,c});st.sel=[];st.fresh=null;if(p==0){touched=true;startTimer()}
  if(st.trick.length<(st.out>=0?3:4)){st.turn=euNext(p,st.out);render();save();return euKick()}
  st.phase='collect';render();save();hhLater(euCollect,1100)}
function euCollect(){const st=S;if(st.phase!='collect')return;const w=euWin(st.trick,st.trump);st.trick.forEach(x=>{x.c.up=false;st.won[w.p].push(x.c)});st.tk[w.p]++;st.trick=[];st.trickNo++;st.msg='';
  if(st.trickNo==5)return euEnd();st.phase='play';st.turn=w.p;render();save();euKick()}
function euScore(maker,alone,tm){const m=maker%2;return tm<3?[m?2:0,m?0:2]:tm==5?(alone?[m?0:4,m?4:0]:[m?0:2,m?2:0]):[m?0:1,m?1:0]} // tm: tricks the makers took
function euEnd(){const st=S,m=st.maker%2,tm=st.tk[m]+st.tk[m+2],add=euScore(st.maker,st.out>=0,tm);st.ts=st.ts.map((v,i)=>v+add[i]);
  st.last={maker:st.maker,alone:st.out>=0,tm,add};st.hx.push(add[0]-add[1]);if(st.ts[0]<st.ts[1])st.trail=1;
  const over=Math.max(...st.ts)>=EU_T;tbEnd(over,st.ts[0]>st.ts[1]?0:1,euShowEnd)}
function euShowEnd(){if(netHL)return;const st=S;if(st.phase!='done'&&st.phase!='over')return;const l=st.last,m=l.maker%2,who=SEAT[l.maker],over=st.phase=='over',us=l.add[0]>0;
  const t=l.tm<3?(m?'You euchred them!':'Euchred!'):l.tm==5?(m?'They took all five':'All five tricks!'):us?'You made it':'They made it';
  tbShow(over?(st.winner==0?'You win!':`${tbNames(1)} win`):t,`<p>${who} named trumps${l.alone?' and went alone':''}, and ${l.alone?l.maker?'':'you ':m?'they ':'your team '}took ${l.tm?l.tm+' of 5 tricks':'no tricks'}. ${us?'+'+l.add[0]+' for you.':'+'+l.add[1]+' for them.'}</p>`+
    `<table class="sc"><tr><th></th><th>Tricks</th><th>Hand</th><th>Total</th></tr>${[0,1].map(i=>`<tr${i?'':' class="me"'}><td>${tbNames(i)}</td><td>${st.tk[i]+st.tk[i+2]}</td><td>${l.add[i]?'+'+l.add[i]:0}</td><td>${st.ts[i]}</td></tr>`).join('')}</table>`+(over?'':`<p>First to ${EU_T} wins.</p>`),over,st.winner==0)}
function euNextHand(){if(S.net){$('win').hidden=true;return netCardsSend({type:'next'})}S.handNo++;euDeal(S);$('win').hidden=true;paintFaces();render();save();euKick()}
// ---- the computer players ----
function euQuick(g,p){ // a sensible card, fast: used to play the imagined deals through
  const tr=g.trump,t=g.trick,L_=euLegal(g,p),rk=c=>euRank(c,tr);if(L_.length==1)return L_[0];
  if(!t.length){const T=L_.filter(c=>euSuit(c,tr)==tr),mine=g.maker%2==p%2;
    if(mine&&T.length&&(T.some(c=>rk(c)>=49)||T.length>=3))return tbHigh(T,rk);
    const A=L_.filter(c=>c.r==1&&euSuit(c,tr)!=tr);if(A.length)return A[0];
    const o=L_.filter(c=>euSuit(c,tr)!=tr);return o.length?tbHigh(o,rk):tbHigh(T,rk)}
  const w=euWin(t,tr),wins=L_.filter(c=>euBeats(c,w.c,tr)),last=t.length==(g.out>=0?2:3);
  if(w.p%2==p%2&&(last||rk(w.c)>=14))return tbLow(L_,rk);
  if(wins.length)return last?tbLow(wins,rk):euSuit(t[0].c,tr)==euSuit(wins[0],tr)?tbHigh(wins,rk):tbLow(wins,rk);
  return tbLow(L_,rk)}
function euRun(g){ // play an imagined deal to the end; how many tricks the makers take
  const n=g.out>=0?3:4;let m=g.m;
  while(true){if(g.trick.length==n){const w=euWin(g.trick,g.trump);if(w.p%2==g.maker%2)m++;g.trick=[];g.turn=w.p}
    const h=g.hands[g.turn];if(!h.length)return m;const p=g.turn,c=euQuick(g,p);h.splice(h.indexOf(c),1);g.trick.push({p,c});g.turn=euNext(p,g.out)}}
const euWorth=(maker,alone,tm,p)=>{const a=euScore(maker,alone,tm);return a[p%2]-a[1-p%2]};
function euPickToss(p,h=S.hands[p],t=S.trump){const n=s=>h.filter(c=>euSuit(c,t)==s).length;return tbLow(h,c=>euRank(c,t)+(c.r==1&&euSuit(c,t)!=t?12:0)+(n(euSuit(c,t))>1?1.5:0))}
function euCallValue(p,s,alone,n){ // on average, how many points would calling this suit be worth
  const st=S,mine=st.hands[p],known=new Set(mine.map(c=>c.id)),first=st.phase=='order',fl=first?st.flip:null;if(fl)known.add(fl.id);const down=first?null:st.fs;
  const pool=euDeck().filter(c=>!known.has(c.id)),others=[0,1,2,3].filter(q=>q!=p),need={};others.forEach(q=>need[q]=5);let tot=0;const out=alone?(p+2)%4:-1;
  for(let i=0;i<n;i++){const d=tbDeal(pool,need,()=>true),hands=[0,1,2,3].map(q=>q==p?mine.slice():d[q]);
    if(fl&&out!=st.dealer){const h=hands[st.dealer];h.push(fl);h.splice(h.indexOf(euPickToss(st.dealer,h,s)),1)}
    tot+=euWorth(p,alone,euRun({hands,trick:[],trump:s,maker:p,out,turn:euNext(st.dealer,out),m:0}),p)}
  return tot/n}
function euDecide(p,n=60){ // {s,alone} to call, or null to pass
  const st=S,pe=st.persona&&st.persona[p],bar=(pe=='bold'?.05:pe=='careful'?.4:.2),ss=st.phase=='order'?[st.fs]:[0,1,2,3].filter(s=>s!=st.fs&&st.hands[p].some(c=>euSuit(c,s)==s));
  const must=st.phase=='name'&&p==st.dealer&&st.mode=='hv';if(!ss.length)ss.push([0,1,2,3].find(s=>s!=st.fs));let b=null;
  for(const s of ss){const v=euCallValue(p,s,false,n);if(!b||v>b.v)b={s,v,alone:false}}
  if(b.v>1.05){const v=euCallValue(p,b.s,true,n);if(v>b.v+.1)b={s:b.s,v,alone:true}}
  return b.v>bar||must?b:null}
function euPick(p,n=50){const st=S,L_=euLegal(st,p);if(L_.length==1)return L_[0];
  const seen=new Set([...st.hands[p],...st.won.flat(),...st.trick.map(x=>x.c)].map(c=>c.id));if(p==st.dealer||!st.tossed)seen.add(st.kitty[st.kitty.length-1].id); // the card the dealer threw away, or the one everybody saw turned down
  const pool=euDeck().filter(c=>!seen.has(c.id)),need={};for(let q=0;q<4;q++)if(q!=p&&q!=st.out)need[q]=st.hands[q].length;
  const ok=(q,c)=>!st.voids[q].includes(euSuit(c,st.trump))&&!(st.took!==false&&st.took===c.id&&q!=st.dealer);
  const m0=st.tk[st.maker%2]+st.tk[st.maker%2+2],deal=()=>{const d=tbDeal(pool,need,ok);if(st.took!==false&&p!=st.dealer&&need[st.dealer]&&pool.some(c=>c.id==st.took)&&!d[st.dealer].some(c=>c.id==st.took)){const i=d.rest.findIndex(c=>c.id==st.took);if(i>=0){const j=d[st.dealer].pop();d[st.dealer].push(d.rest[i]);d.rest[i]=j}}return d}; // everyone saw the dealer pick that card up
  return tbThink(L_,n,deal,(c,d)=>{const hands=[0,1,2,3].map(q=>q==p?st.hands[p].filter(x=>x!==c):(d[q]||[]).slice()),tm=euRun({hands,trick:[...st.trick,{p,c}],trump:st.trump,maker:st.maker,out:st.out,turn:euNext(p,st.out),m:m0});
    return euWorth(st.maker,st.out>=0,tm,p)+(p%2==st.maker%2?tm:-tm)*.06})}
function euKick(){hhTok++;const st=S;if(won&&!netHL||st.phase=='over'||st.net)return;if(st.phase=='done')return hhLater(euShowEnd,300);if(st.phase=='collect')return hhLater(euCollect,900);if(st.phase=='passed')return hhLater(euRedeal,900);
  const p=st.turn;if(netHum(p))return;const ph=st.phase;
  hhLater(()=>{if(S.phase!=ph||S.turn!=p)return;if(ph=='toss')return euToss(p,euPickToss(p));if(ph=='play')return euPlay(p,euPick(p));const d=euDecide(p);d?euCall(p,d.s,d.alone):euCall(p,null)},ph=='play'?800:1000)}
// ---- your moves ----
function euTap(e){const st=S,ce=e.target.closest('.card');if(!ce||st.turn!=0)return;const c=st.hands[0].find(x=>x.id==+ce.dataset.id);if(!c)return;
  if(st.phase=='toss'){st.sel=st.sel[0]==c.id?[]:[c.id];return render()}
  if(st.phase!='play')return;if(!euLegal(st,0).includes(c)){shake([c.id]);const s=euSuit(st.trick[0].c,st.trump);return toast(`You have to follow ${EUN[s]}${st.hands[0].some(x=>x.r==11&&x.s==3-st.trump)&&s==st.trump?' (the other jack counts as a trump)':''}`)}euPlay(0,c)}
function euMsgClick(b){const st=S,d=b.dataset;if(d.a=='pass')return euCall(0,null);if(d.s!=null)return euCall(0,+d.s,d.al=='1');if(d.a=='toss'){const c=st.hands[0].find(x=>x.id==st.sel[0]);if(c)euToss(0,c)}}
function euHint(){const st=S;if(st.turn!=0)return toast('Wait for your turn');
  if(st.phase=='order'||st.phase=='name'){const d=euDecide(0,150);return toast(d?`${st.phase=='order'?(st.dealer==0?'Pick it up':'Order it up'):'Name '+EUN[d.s]}${d.alone?', and go alone':''}`:'Pass this one')}
  if(st.phase=='toss'){st.sel=[euPickToss(0).id];return render()}
  if(st.phase=='play'){clearHints();els[euPick(0,150).id].classList.add('hint')}}
function euRender(){const st=S,me=st.turn==0,sb=(s,al)=>`<button data-s="${s}" data-al="${al}" class="${red(s)?'rs':''}">${SU[s]}${al?' alone':''}</button>`;let msg='',at=.35;
  if(st.phase=='order'){at=1.15;const you=st.dealer==0,pd=st.dealer==2;msg=me?`<span>${you?`Pick up the ${tbNm(st.flip)}? ${SU[st.fs]} would be trumps.`:`${SU[st.fs]} for trumps? ${pd?`Your partner ${SEAT[2]}`:SEAT[st.dealer]} would pick up the ${tbNm(st.flip)}.`}</span><button data-s="${st.fs}" data-al="0">${you?'Pick it up':'Order it up'}</button><button data-s="${st.fs}" data-al="1" class="alt">…and go alone</button><button data-a="pass" class="alt">Pass</button>`:`<span>${SEAT[st.turn]} is deciding…</span>`}
  else if(st.phase=='name'){at=1.15;const ss=[0,1,2,3].filter(s=>s!=st.fs),stuck=st.dealer==0&&st.mode=='hv';msg=me?`<span>${stuck?'You’re stuck: you have to name a suit.':`Name trumps, or pass. ${SU[st.fs]} was turned down.`}</span><div class="eus">${ss.map(s=>sb(s,0)).join('')}</div><div class="eus al">${ss.map(s=>sb(s,1)).join('')}</div>${stuck?'':'<button data-a="pass" class="alt">Pass</button>'}`:`<span>${SEAT[st.turn]} is deciding…</span>`}
  else if(st.phase=='toss')msg=me?`<span>${st.msg}. Pick a card to throw away.</span><button data-a="toss"${st.sel.length?'':' disabled'}>Throw it away</button>`:`<span>${st.msg}. ${SEAT[st.turn]} is throwing one away…</span>`;
  else if(st.phase=='passed')msg=`<span>${st.msg}</span>`;
  else if(st.phase=='play'&&!st.trickNo&&!st.trick.length)msg=st.msg?`<span>${st.msg}${me?'. You lead.':''}</span>`:'';
  tbRender({trump:st.trump,isTr:c=>st.trump>=0&&euSuit(c,st.trump)==st.trump,legal:st.phase=='play'&&me?euLegal(st,0):null,msg,msgAt:at,
    label:(p,br)=>`${SEAT[p]}${p==st.dealer?' (D)':''}${st.maker==p?' '+SU[st.trump]:''}${br}${st.out==p?'sitting out':st.bids[p]=='pass'?'passed':st.trump<0?tbTeam(p)?'':'':'took '+st.tk[p]}`.replace(/(\n| · )$/,''),
    gold:p=>st.maker>=0&&st.maker%2==p%2&&st.tk[p%2]+st.tk[p%2+2]>=3,
    extra:({cw,ch,cx,cy,seat})=>{st.kitty.forEach((c,i)=>put(c,st.phase=='order'||st.phase=='name'?cx-cw*.5-i*.5:cx-cw/2,st.phase=='order'||st.phase=='name'?cy-ch*.62-i*.5:-ch*2,10+i,''));if(st.flip)put(st.flip,cx-cw/2,cy-ch*.62,40,'full')}})}
addGame({
  id:'euchre',name:'Euchre',cat:'Against the computer',
  modes:{hu:['Euchre · To 10','Standard'],hv:['Euchre · Stick the dealer','Stick the dealer']},
  base:'hearts',ownOrder:true,netHead:true,
  svg:'<svg viewBox="0 0 44 44"><g transform="rotate(-9 20 24)"><rect x="6" y="7" width="20" height="29" rx="3" fill="#fff" stroke="#16181d"/><text x="16" y="27" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="17" text-anchor="middle" fill="#16181d">J♠︎</text></g><g transform="rotate(9 26 24)"><rect x="19" y="7" width="20" height="29" rx="3" fill="#fff" stroke="#16181d"/><text x="29" y="27" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="17" text-anchor="middle" fill="#16181d">J♣︎</text></g></svg>',
  deal(mode){return euNew(undefined,mode)},
  daily(mode,{seed}){return euNew(seed,mode)},
  render(){euRender()},
  head(B){$('ttl').textContent='Euchre'+(S.trump>=0?` · ${SU[S.trump]}`:'');$('stat').textContent=(S.net?S.room+' · ':'')+`Us ${S.ts[0]} · Them ${S.ts[1]}`+(S.net?'':` · to ${EU_T}`)},
  piles(a){S.hands.forEach((p,i)=>a.push({t:'hand',i,p}));a.push({t:'kitty',p:S.kitty.concat(S.flip?[S.flip]:[])},{t:'trick',p:S.trick.map(x=>x.c)});S.won.forEach((p,i)=>a.push({t:'won',i,p}));return a},
  kick(){euKick()},
  tap(e){clearHints();euTap(e)},
  msgClick(b){euMsgClick(b)},
  hint(){euHint()},
  handEnd(){euShowEnd()},
  again(){if(S.phase!='done')return false;euNextHand();return true},
  points({win}){return Math.max(0,Math.min(1200,Math.round(600+40*(S.ts[0]-S.ts[1])+(win?100:0))))},
  line({win,p}){return `Euchre${p} · ${win?'won':'lost'} ${S.ts[0]} to ${S.ts[1]}`},
  pic(){return(S.hx||[]).map(x=>x>=4?'🚀':x==2?'💪':x>0?'🟢':x==-1?'🔴':'💥').join('')},
  mini({win}){return `${win?'🏆':'😬'} ${S.ts[0]}–${S.ts[1]}`},
  close(){return Math.abs(S.ts[0]-S.ts[1])<=1},
  help:m=>({t:'Euchre',goal:'You and North play as partners against West and East. Whoever names trumps needs three of the five tricks. First team to 10 points wins.',
 rules:['Only the 9s through aces are used. Everyone gets five cards, and one more is turned up.','Going around from the dealer’s left, each player can order it up, which makes that suit trumps and puts the card in the dealer’s hand. The dealer then throws one away.','If everyone passes, it’s turned down and each player can name any other suit.'+(m=='hv'?' If it comes back to the dealer, the dealer is stuck and has to name one.':' If everyone passes again, the next player deals.'),'The jack of trumps (the right bower) is the highest card. The other jack of the same color (the left bower) is next, and counts as a trump. Then ace, king, queen, 10, 9.','Follow the suit that was led if you can. The highest trump wins the trick, otherwise the highest card of the suit led.','The team that named trumps scores 1 for three or four tricks and 2 for all five. Take fewer than three and you’re euchred: the other team scores 2.','Go alone and your partner sits out. All five tricks by yourself scores 4.'],
 ui:['The seat labels show who dealt (D), who named trumps, and how many tricks each player has.','Trumps are tinted in your hand, including the other jack. Cards you can’t play are dimmed.','Hint suggests whether to call, what to throw away, or which card to play.','The computer players each have a style: bold, steady or careful. They never look at your cards.']})
});
