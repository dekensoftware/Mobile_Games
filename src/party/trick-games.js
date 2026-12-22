/* ===== Hearts and Spades at the TV: four seats around the table, computers fill the empty ones =====
   The rules and the computer players are the same ones as in the single-player games (the table borrows them by
   pointing S at its own game for a moment, the way Dominoes does). */
function NetTricksTV(kind){return function(root,tr,carry){
  const SPD=kind=='spades',OH=kind=='ohell',BID=SPD||OH,T=netBase(root,tr,carry,kind,SPD?'Spades':OH?'Oh Hell':'Hearts','pty tkz');T.G=null;
  netPartyKit(T,1,OH?'Bid exactly how many tricks you’ll take: 10 points plus your bid if you hit it, nothing if you don’t. Up from 1 card to 12 with a trump, then down from 13 to 1 with none.':SPD?'Partners sit across the table. Bid the tricks your team will take; spades are trump. First team to 500 wins.':'Pass three cards, then dodge the hearts and the Queen of Spades. Lowest score when someone reaches 100 wins.');
  const alive=T.alive,cn=c=>RK[c.r]+SU[c.s],red=c=>c.s==1||c.s==2,W=f=>{const o=S;S=T.G.st;try{return f()}finally{S=o}};
  cardSeats(T);const {seatName,isCpu,away}=T;
  const team=p=>p%2,teamName=tm=>`${seatName(tm)} & ${seatName(tm+2)}`;
  T.isBreak=()=>!T.G||T.phase=='done'||T.phase=='over';
  T.handle=m=>{const G=T.G;if(T.tableButtons(m,start))return;
    if(!G)return;const p=G.ids.indexOf(m.from),st=G.st;
    if(m.type=='next'&&T.phase=='done')return nextHand();
    if(p<0)return;
    if(m.type=='look'&&SPD&&!G.look[p]){G.look[p]=1;return kick()}
    if(m.type=='blind'&&SPD&&T.phase=='bid'&&!G.look[p]&&W(()=>spBlindOK(p))){G.look[p]=1;G.pre[p]=1;return kick()}
    if(m.type!='answer')return;const sel=[...new Set((m.vals&&m.vals.sel||[]).map(Number))],card=id=>st.hands[p].find(c=>c.id==id);
    if(T.phase=='pass'&&!G.pass[p]&&sel.length==3&&sel.every(card)){G.pass[p]=sel.map(card);tvSound('ding');return maybePass()}
    if(T.phase=='bid'&&st.turn==p&&G.look[p]&&m.vals&&m.vals.bid!=null){const b=+m.vals.bid;if(b>=0&&b<=(OH?st.n:13)&&!(OH&&p==st.dealer&&b==W(()=>ohHook())))return bid(p,b,false)}
    if(T.phase=='bx'&&sel.length==1&&card(sel[0])){const x=st.bx[0],giver=x.step=='give'?x.b:(x.b+2)%4;if(giver==p)return bxGive(p,card(sel[0]))}
    if(T.phase=='play'&&st.turn==p&&sel.length==1){const c=card(sel[0]);if(c&&W(()=>hhLegal(p)).some(x=>x.id==c.id))return play(p,c)}};
  T.onLeft=()=>kick();
  function start(){const {ids,names}=T.sitDown();
    T.G={ids,names,st:hhNew(null,SPD?'hs':OH?'ho':'hh'),log:'',hist:[]};T.order=[];deal(true)}
  function deal(first){const G=T.G,st=G.st;if(!first){st.handNo++;W(()=>hhDeal(st))}
    G.pass=[0,0,0,0].map((x,p)=>isCpu(p)?null:0);G.recv=[[],[],[],[]];G.look=[1,1,1,1];G.pre=[0,0,0,0];G.last=null;G.res=null;
    if(SPD){st.peek=true;T.phase='bid';W(()=>{for(let p=0;p<4;p++)if(!isCpu(p)&&spBlindOK(p))G.look[p]=0});G.log=`${seatName(st.dealer)} dealt. ${seatName(st.turn)} bids first.`}
    else if(OH){T.phase='bid';G.log=`${seatName(st.dealer)} dealt ${st.n} card${st.n>1?'s':''}. ${st.trump<0?'No trump.':'Trump is '+SU[st.trump]+'.'} ${seatName(st.turn)} bids first.`}
    else if(st.phase=='pass'){T.phase='pass';for(let p=0;p<4;p++)if(isCpu(p))G.pass[p]=W(()=>hhPassPick(p));G.log=`Pass 3 cards ${passDir()}`}
    else{T.phase='play';G.log=`No passing this hand. ${seatName(st.turn)} leads the 2♣.`}
    tvSound('flip');kick()}
  const passD=()=>[1,3,2][T.G.st.handNo%4],passDir=()=>['','to the left','across','to the right'][passD()];
  function maybePass(){const G=T.G,st=G.st;if(!G.pass.every(Boolean))return;const d=passD();
    G.pass.forEach((cs,p)=>cs.forEach(c=>st.hands[p].splice(st.hands[p].indexOf(c),1)));
    G.pass.forEach((cs,p)=>{const q=(p+d)%4;cs.forEach(c=>{st.hands[q].push(c);G.recv[q].push(c.id)})});
    st.hands.forEach(h=>hsort(h));W(()=>hhLead(st));T.phase='play';G.log=`Cards passed. ${seatName(st.turn)} leads the 2♣.`;tvSound('flip');kick()}
  function bid(p,b,blind){const G=T.G,st=G.st;if(T.phase!='bid'||st.turn!=p)return;if(blind)st.blind[p]=true;st.bids[p]=b;st.turn=(p+1)%4;
    G.log=`${seatName(p)} bid ${OH?b:b===0?(blind?'blind nil':'nil'):b}`;tvSound('ding');
    if(st.bids.every(x=>x!=null)){const bx=SPD?[0,1,2,3].filter(q=>st.blind[q]):[];if(bx.length){st.bx=bx.map(q=>({b:q,step:'give'}));T.phase='bx';G.log='Blind nil: the bidder passes a card to their partner, who passes one back'}else startPlay()}
    kick()}
  function startPlay(){const st=T.G.st;st.bx=null;T.phase='play';st.phase='play';st.turn=st.leader=(st.dealer+1)%4;T.G.log=`${seatName(st.turn)} leads`}
  function bxGive(p,c){const G=T.G,st=G.st,x=st.bx[0],to=x.step=='give'?(x.b+2)%4:x.b;st.hands[p].splice(st.hands[p].indexOf(c),1);st.hands[to].push(c);hsort(st.hands[to]);G.recv[to]=[c.id];
    G.log=`${seatName(p)} passed a card to ${seatName(to)}`;if(x.step=='give')x.step='ret';else st.bx.shift();if(!st.bx.length)startPlay();tvSound('flip');kick()}
  function play(p,c){const G=T.G,st=G.st,h=st.hands[p];h.splice(h.indexOf(c),1);st.trick.push({p,c});G.recv[p]=[];if(c.s==(SPD?0:1))st.broken=true;tvSound('play');
    if(st.trick.length==4){T.phase='collect';G.log='';T.later(collect,1700)}else{st.turn=(p+1)%4;kick()}}
  function collect(){const G=T.G,st=G.st;if(T.phase!='collect')return;const ls=st.trick[0].c.s;let w=st.trick[0];
    st.trick.forEach(x=>{if(SPD?spBeats(x.c,w.c):OH?W(()=>ohBeats(x.c,w.c)):x.c.s==ls&&hv(x.c)>hv(w.c))w=x});
    const pts=BID?0:st.trick.reduce((a,x)=>a+hpts(x.c),0);if(BID)st.tk[w.p]++;else st.taken[w.p]+=pts;
    G.last={p:w.p,cards:st.trick.map(x=>({p:x.p,c:x.c})),pts};st.trick.forEach(x=>st.won[w.p].push(x.c));st.trick=[];st.trickNo++;st.leader=st.turn=w.p;
    G.log=`${seatName(w.p)} takes the trick${pts?` (+${pts})`:''}`;if(pts)tvSound('pass');
    if(st.trickNo==(OH?st.n:13))return endHand();T.phase='play';kick()}
  function endHand(){const G=T.G,st=G.st;let over;
    if(OH){const add=st.tk.map((k,q)=>k==st.bids[q]?10+k:0);st.scores=st.scores.map((v,q)=>v+add[q]);G.res={add,bids:st.bids.slice(),tk:st.tk.slice()};over=st.handNo>=24}
    else if(SPD){const add=[0,0],note=[];
      for(const tm of [0,1]){let b=0,t=0,bags=0;
        for(const p of [tm,tm+2]){if(st.bids[p]===0){const v=st.blind[p]?200:100;add[tm]+=st.tk[p]?-v:v;bags+=st.tk[p];note.push(`${seatName(p)} ${st.tk[p]?'missed':'made'} ${st.blind[p]?'blind nil':'nil'}`)}else{b+=st.bids[p];t+=st.tk[p]}}
        if(b){if(t>=b){add[tm]+=10*b+t-b;bags+=t-b}else add[tm]-=10*b}
        st.bags[tm]+=bags;if(st.bags[tm]>=10){st.bags[tm]-=10;add[tm]-=100;note.push(`${teamName(tm)} hit 10 bags: −100`)}st.ts[tm]+=add[tm]}
      G.res={add,note,bids:st.bids.slice(),tk:st.tk.slice(),blind:st.blind.slice()};over=(Math.max(...st.ts)>=500||Math.min(...st.ts)<=-200)&&st.ts[0]!=st.ts[1]}
    else{const moon=st.taken.indexOf(26),add=moon>=0?st.taken.map((v,i)=>i==moon?0:26):st.taken.slice();st.scores=st.scores.map((v,i)=>v+add[i]);
      G.res={add,moon,taken:st.taken.slice()};over=Math.max(...st.scores)>=100&&st.scores.filter(v=>v==Math.min(...st.scores)).length==1}
    T.phase=over?'over':'done';G.log='';tvSound(over?'big':'score',15);if(over)setTimeout(()=>tvConfetti(T.popL,200),250)}
  function nextHand(){T.tok++;deal(false)}
  function kick(){const G=T.G;if(!G)return;const st=G.st,k=T.tok;
    const go=(p,f)=>{if(!(isCpu(p)||away(p)))return;setTimeout(()=>{if(k!=T.tok||T.G!==G||T.dead)return;T.wrap(()=>{f();T.push()})},isCpu(p)?1100+Math.random()*700:4000)};
    if(T.phase=='pass')for(let p=0;p<4;p++){if(!G.pass[p]&&away(p))go(p,()=>{if(T.phase=='pass'&&!G.pass[p]){G.pass[p]=W(()=>hhPassPick(p));maybePass()}})}
    if(T.phase=='bid'){const p=st.turn;
      if(!isCpu(p)&&!away(p)&&G.pre[p]&&G.look[p]){G.pre[p]=0;return bid(p,0,true)}
      go(p,()=>{if(T.phase=='bid'&&st.turn==p){if(OH)return bid(p,W(()=>ohBidPick(p)),false);if(isCpu(p)&&W(()=>spBlindAI(p)))return bid(p,0,true);bid(p,W(()=>spBidPick(p)),false)}})}
    if(T.phase=='bx'){const x=st.bx[0],giver=x.step=='give'?x.b:(x.b+2)%4,s0=x.step;
      go(giver,()=>{if(T.phase!='bx'||st.bx[0]!==x||x.step!=s0)return;const h=st.hands[giver],c=s0=='give'?h.reduce((a,b)=>(b.s==0)-(a.s==0)||hv(b)-hv(a)>0?b:a):h.reduce((a,b)=>(b.s==0)-(a.s==0)||hv(b)-hv(a)<0?b:a);bxGive(giver,c)})}
    if(T.phase=='play'){const p=st.turn,n=st.trickNo*4+st.trick.length;go(p,()=>{if(T.phase=='play'&&st.turn==p&&st.trickNo*4+st.trick.length==n)play(p,W(()=>hhPick(p)))})}}
  // ---- what each phone gets ----
  const hc=(c,G,p)=>[c.id,'',cn(c),'',red(c)?'pcr':'pcb'];
  const trickLine=st=>st.trick.length?st.trick.map(x=>`${seatName(x.p)}: ${cn(x.c)}`).join(' · '):'';
  const mini=p=>{const G=T.G,st=G.st,rel=[(p+2)%4,(p+1)%4,(p+3)%4,p],pos=['n','w','e','s'];
    const info=q=>BID?(st.bids[q]==null?(T.phase=='bid'&&st.turn==q?'bidding…':''):(OH?`bid ${st.bids[q]} · won ${st.tk[q]}`:`bid ${st.bids[q]===0?(st.blind[q]?'blind nil':'nil'):st.bids[q]} · won ${st.tk[q]}`)):`${st.taken[q]} pts`;
    const on=q=>(T.phase=='play'||T.phase=='bid')&&st.turn==q;
    let h=`<div class="tkm">`+rel.map((q,k)=>`<div class="tkm-${pos[k]}${on(q)?' on':''}${SPD?' t'+team(q):''}"><b>${q==p?'You':dtEsc(seatName(q))}</b><small>${q==p?'':st.hands[q].length+' · '}${info(q)}</small></div>`).join('');
    const cards=st.trick.length?st.trick:T.phase!='done'&&G.last?G.last.cards:[],old=!st.trick.length;
    h+=`<div class="tkm-c${old?' old':''}">`+cards.map(x=>`<span class="tkm-${pos[rel.indexOf(x.p)]}${red(x.c)?' r':''}">${cn(x.c)}</span>`).join('')+(old&&G.last?`<em>${G.last.p==p?'You':dtEsc(seatName(G.last.p))} took it${G.last.pts?' (+'+G.last.pts+')':''}</em>`:'')+`</div></div>`;
    return{t:'html',h}};
  // phones only: the single-player card table, turned so this phone is South. Other hands are face down, so their cards get stand-in ids
  const spFor=p=>{const G=T.G,st=G.st,r=q=>(q-p+4)%4,R=a=>[0,1,2,3].map(k=>a[(k+p)%4]),tm=p%2;
    const seen=new Set([...st.hands[p],...st.trick.map(x=>x.c),...st.won.flat()].map(c=>c.id)),free=[...Array(52).keys()].filter(i=>!seen.has(i));let f=0;
    const hands=[0,1,2,3].map(k=>{const q=(k+p)%4;return k==0?st.hands[q].map(c=>({id:c.id,s:c.s,r:c.r,up:true})):st.hands[q].map(()=>({id:free[f++],s:0,r:1,up:false}))});
    const ph=T.phase=='collect'?'collect':T.phase=='pass'?(G.pass[p]?'wait':'pass'):T.phase;
    const o={mode:st.mode,net:1,handNo:st.handNo,scores:R(st.scores),taken:R(st.taken),hands,trick:st.trick.map(x=>({p:r(x.p),c:Object.assign({},x.c,{up:true})})),
      won:R(st.won).map(w=>w.map(c=>Object.assign({},c,{up:false}))),broken:st.broken,trickNo:st.trickNo,phase:ph,turn:r(st.turn),leader:r(st.leader),recv:G.recv[p]||[],persona:[null,null,null,null],
      names:R(G.names).map((n,k)=>k?n:'You'),room:T.room,title:T.title};
    if(OH)Object.assign(o,{bids:R(st.bids),tk:R(st.tk),n:st.n,trump:st.trump,dealer:r(st.dealer)});
    if(SPD)Object.assign(o,{bids:R(st.bids),tk:R(st.tk),blind:R(st.blind),ts:[st.ts[tm],st.ts[1-tm]],bags:[st.bags[tm],st.bags[1-tm]],dealer:r(st.dealer),peek:!!G.look[p],
      bx:st.bx?st.bx.map(x=>({b:r(x.b),step:x.step})):null});
    return o};
  T.view=id=>{const v=view(id),G=T.G,p=G?G.ids.indexOf(id):-1;if(netPocketOn&&p>=0&&['pass','bid','bx','play','collect'].includes(T.phase))v.sp=spFor(p);return v};
  const view=id=>{const G=T.G,host=T.host==id;
    if(T.phase=='lobby'||!G)return{ui:T.lobbyUI(id,[{t:'btn',a:'shuffle',label:SPD?'🔀 Mix up the partners':'🔀 Mix up the seats'}])};
    const p=G.ids.indexOf(id),st=G.st;
    if(p<0)return{ui:Object.assign(T.watchUI(),{key:'watch'+st.handNo})};
    const hd=SPD?`${teamName(team(p))}: ${st.ts[team(p)]} · bags ${st.bags[team(p)]}`:OH?`Round ${st.handNo+1} of 25 · ${st.trump<0?'no trump':'trump '+SU[st.trump]} · You have ${st.scores[p]}`:`Hand ${st.handNo+1} · You have ${st.scores[p]}`;
    const mine=st.hands[p],nw=G.recv[p]||[],view={t:'hand',id:'v',view:1,hl:nw,cards:mine.map(c=>hc(c,G,p))};
    if(T.phase=='over'){const win=SPD?team(p)==(st.ts[0]>st.ts[1]?0:1):OH?st.scores[p]==Math.max(...st.scores):st.scores[p]==Math.min(...st.scores);
      return{ui:{key:'over',head:T.title,blocks:[{t:'msg',h:win?'🏆 You won!':'Game over',p:SPD?`${teamName(0)} ${st.ts[0]} · ${teamName(1)} ${st.ts[1]}`:G.names.map((n,q)=>`${n} ${st.scores[q]}`).join(' · ')},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}}}
    if(T.phase=='done'){const r=G.res;return{ui:{key:'done'+st.handNo,head:hd,blocks:[{t:'msg',h:`${OH?'Round':'Hand'} ${st.handNo+1} is over`,p:OH?(r.add[p]?`You made your bid: +${r.add[p]}`:`You bid ${r.bids[p]} and took ${r.tk[p]}. No points this round.`):SPD?`Your team ${r.add[team(p)]>0?'+':''}${r.add[team(p)]}. ${r.note.join('. ')}`:r.moon>=0?`${seatName(r.moon)} shot the moon! Everyone else takes 26.`:`You took ${r.add[p]} point${r.add[p]==1?'':'s'}.`},{t:'btn',a:'next',label:'Next hand',gold:1}]}}}
    if(T.phase=='pass'){if(G.pass[p])return{ui:{key:'pw'+st.handNo,head:hd,blocks:[{t:'msg',h:'Passed!',p:'Waiting for the others…'},view]}};
      return{ui:{key:'pass'+st.handNo,buzz:1,turn:1,head:hd,blocks:[{t:'prompt',small:`To ${seatName((p+passD())%4)}`,h:`Pass 3 cards ${passDir()}`},{t:'hand',id:'sel',cards:mine.map(c=>hc(c,G,p))},{t:'submit',label:'Pass these 3'}]}}}
    if(T.phase=='bid'){const bids=st.bids.map((b,q)=>b==null?null:`${seatName(q)} ${OH?b:b===0?(st.blind[q]?'blind nil':'nil'):b}`).filter(Boolean).join(' · ');
      if(!G.look[p])return{ui:{key:'blind'+st.handNo,buzz:1,head:hd,blocks:[{t:'prompt',small:'Your team is 100 or more behind',h:'Bid blind nil?',p:'Decide before you look at your cards. Blind nil is worth 200 if you take no tricks, and costs 200 if you take any. You and your partner then swap one card.'},{t:'btn',a:'blind',label:'🙈 Bid blind nil',gold:1},{t:'btn',a:'look',label:'Look at my cards'}]}};
      if(st.turn==p){const part=st.bids[(p+2)%4],hook=OH&&p==st.dealer?W(()=>ohHook()):-1;
        if(OH)return{ui:{key:'bid'+st.handNo,k:st.handNo,turn:1,buzz:1,head:hd,blocks:[{t:'prompt',small:bids||'You bid first',h:'Your bid',p:`How many of the ${st.n} trick${st.n>1?'s':''} will you take?${hook>=0&&hook<=st.n?` You’re the dealer, so you can’t bid ${hook}.`:''}`},{t:'pick',id:'bid',opts:[...Array(st.n+1).keys()].filter(n=>n!=hook).map(n=>[n,String(n)])},{t:'submit',label:'Bid'},view]}};
        return{ui:{key:'bid'+st.handNo,k:st.handNo,turn:1,buzz:1,head:hd,blocks:[{t:'prompt',small:bids||'You bid first',h:'Your bid',p:`How many tricks will you take?${part!=null?` Your partner bid ${part===0?'nil':part}.`:''} 0 is Nil.`},{t:'pick',id:'bid',opts:[...Array(14).keys()].map(n=>[n,n?String(n):'Nil'])},{t:'submit',label:'Bid'},view]}}}
      return{ui:{key:'bw'+st.handNo+'-'+st.turn,head:hd,blocks:[{t:'prompt',small:'',h:`${seatName(st.turn)} is bidding`},view]}}}
    if(T.phase=='bx'){const x=st.bx[0],giver=x.step=='give'?x.b:(x.b+2)%4;
      if(giver==p)return{ui:{key:'bx'+st.handNo+x.b+x.step,turn:1,buzz:1,head:hd,blocks:[{t:'prompt',small:'Blind nil',h:`Pass one card to ${seatName(x.step=='give'?(x.b+2)%4:x.b)}`,p:x.step=='give'?'Give your partner your strongest card':'Give back your weakest card'},{t:'hand',id:'sel',one:1,cards:mine.map(c=>hc(c,G,p))},{t:'submit',label:'Pass it'}]}};
      return{ui:{key:'bxw'+st.handNo+x.b+x.step,head:hd,blocks:[{t:'prompt',small:'Blind nil',h:`${seatName(giver)} is passing a card`},view]}}}
    const status=BID?`You bid ${OH?st.bids[p]:st.bids[p]===0?'nil':st.bids[p]} · won ${st.tk[p]}`:`Points this hand: ${st.taken[p]}`;
    if(T.phase=='play'&&st.turn==p){const L_=W(()=>hhLegal(p)).map(c=>c.id);
      return{ui:{key:'pl'+st.handNo+'-'+st.trickNo+'-'+st.trick.length,k:st.trickNo,turn:1,buzz:1,head:hd,blocks:[{t:'prompt',small:st.trick.length?'':'You lead',h:'Your turn',p:status},{t:'hand',id:'sel',one:1,dim:mine.filter(c=>!L_.includes(c.id)).map(c=>c.id),hl:nw,cards:mine.map(c=>hc(c,G,p))},{t:'submit',label:'Play this card'}]}}}
    return{ui:{key:'w'+st.handNo+'-'+st.trickNo+'-'+st.trick.length+'-'+T.phase,head:hd,blocks:[{t:'prompt',small:'',h:T.phase=='collect'?'Trick done':`${seatName(st.turn)}’s turn`,p:status},view]}}};
  // ---- the TV ----
  const SXY=[[640,560],[150,300],[640,96],[1130,300]],TXY=[[640,430],[500,330],[640,236],[780,330]];
  const big=(c,x,y,cls='')=>`<div class="tkc${red(c)?' r':''} ${cls}" style="left:${x}px;top:${y}px"><b>${RK[c.r]}</b><i>${SU[c.s]}</i></div>`;
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>${T.title}</b><span>${G?(OH?`Round ${G.st.handNo+1} of 25 · ${G.st.n} card${G.st.n>1?'s':''} · `:`Hand ${G.st.handNo+1} · `):''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'||!G){const pl=(T.order.length?T.order:[]).concat(T.players().filter(id=>!T.order.includes(id))).filter(id=>alive(id)).slice(0,4);
      T.paint(h+T.lobbyHtml(`<p class="skm">${(()=>{const n=[0,1,2,3].map(p=>pl[p]?dtEsc(T.cl[pl[p]].name):'🤖 computer');return SPD?`Partners: <b>${n[0]} & ${n[2]}</b> vs <b>${n[1]} & ${n[3]}</b>`:'Up to 4 players. Computers fill any empty seats.'})()}</p>`));return}
    const st=G.st;
    for(let p=0;p<4;p++){const [x,y]=SXY[p],on=(T.phase=='play'&&st.turn==p)||(T.phase=='bid'&&st.turn==p),n=st.hands[p].length;
      const info=BID?(st.bids[p]==null?(T.phase=='bid'?'bidding…':''):(OH?`bid ${st.bids[p]} · won ${st.tk[p]}`:`bid ${st.bids[p]===0?(st.blind[p]?'blind nil':'nil'):st.bids[p]} · won ${st.tk[p]}`)):`${st.taken[p]} pts this hand`;
      const ps=T.phase=='pass'?(G.pass[p]?' · passed ✓':' · choosing…'):'';
      h+=`<div class="tks${on?' on':''}${SPD?' t'+team(p):''}" style="left:${x}px;top:${y}px"><b>${dtEsc(seatName(p))}</b><span>${n} card${n==1?'':'s'}${away(p)?' · away (computer plays)':''}</span><em>${info}${ps}</em></div>`}
    if(st.trick.length)st.trick.forEach(t=>{const [x,y]=TXY[t.p];h+=big(t.c,x,y,'in')});
    else if(G.last&&T.phase!='done'&&T.phase!='over'){const [x,y]=TXY[G.last.p];h+=`<div class="tklast" style="left:${x}px;top:${y}px">${G.last.cards.map(t=>`<span class="${red(t.c)?'r':''}">${cn(t.c)}</span>`).join('')}</div>`}
    if(G.log)h+=`<div class="tklog">${dtEsc(G.log)}</div>`;
    if(OH)h+=`<div class="tktr">${st.trump<0?'No trump':`Trump <b class="${st.trump==1||st.trump==2?'r':''}">${SU[st.trump]}</b>`}${T.phase=='bid'||T.phase=='play'||T.phase=='collect'?`<small>Dealer: ${dtEsc(seatName(st.dealer))}</small>`:''}</div>`;
    if(SPD)h+=`<div class="tksb">${[0,1].map(tm=>`<div class="t${tm}"><b>${dtEsc(teamName(tm))}</b><em>${st.ts[tm]}</em><small>bags ${st.bags[tm]}</small></div>`).join('')}<p>First to 500</p></div>`;
    else h+=`<div class="tksb">${G.names.map((n,q)=>`<div><b>${dtEsc(n)}</b><em>${st.scores[q]}</em></div>`).join('')}<p>${OH?'Highest score after 25 rounds wins':'Lowest score wins at 100'}</p></div>`;
    if(T.phase=='done'||T.phase=='over'){const r=G.res;let t='';
      if(OH)t=`<table><tr><th></th><th>Bid</th><th>Won</th><th>Round</th><th>Total</th></tr>${G.names.map((n,q)=>`<tr><td>${dtEsc(n)}</td><td>${r.bids[q]}</td><td>${r.tk[q]}</td><td>${r.add[q]?'+'+r.add[q]:'0'}</td><td>${st.scores[q]}</td></tr>`).join('')}</table>`;
      else if(SPD)t=`<table><tr><th></th><th>Bid</th><th>Won</th><th>Hand</th><th>Total</th></tr>${[0,1].map(tm=>`<tr><td>${dtEsc(teamName(tm))}</td><td>${[tm,tm+2].map(q=>r.bids[q]===0?(r.blind[q]?'blind nil':'nil'):r.bids[q]).join(' + ')}</td><td>${[tm,tm+2].map(q=>r.tk[q]).join(' + ')}</td><td>${r.add[tm]>0?'+':''}${r.add[tm]}</td><td>${st.ts[tm]}</td></tr>`).join('')}</table>${r.note.length?`<p>${dtEsc(r.note.join('. '))}</p>`:''}`;
      else t=`${r.moon>=0?`<p class="tkmoon">🌙 ${dtEsc(seatName(r.moon))} shot the moon!</p>`:''}<table><tr><th></th><th>This hand</th><th>Total</th></tr>${G.names.map((n,q)=>`<tr><td>${dtEsc(n)}</td><td>${r.add[q]}</td><td>${st.scores[q]}</td></tr>`).join('')}</table>`;
      const win=T.phase=='over'?(SPD?teamName(st.ts[0]>st.ts[1]?0:1):seatName(st.scores.indexOf(OH?Math.max(...st.scores):Math.min(...st.scores)))):'';
      h+=`<div class="tkres"><h1>${win?'🏆 '+dtEsc(win)+(SPD?' win!':' wins!'):`${OH?'Round':'Hand'} ${st.handNo+1} done`}</h1>${t}<p class="nsmall">${win?'The host taps Play again on their phone.':'Anyone can tap Next hand on their phone.'}</p></div>`}
    T.paint(h)};
  T.snap=()=>T.G&&T.phase!='lobby'?{phase:T.phase=='collect'?'play':T.phase,G:T.G}:null;
  const sv=carry&&carry.state;if(sv&&sv.G){T.G=sv.G;T.phase=sv.phase;if(T.phase=='play'&&T.G.st.trick.length==4){T.phase='collect';T.later(collect,800)}kick()}
  T.push(true);return T}}
/* how it shows up in the Game Night list */
addPartyGame({id:'hearts',name:'Hearts',icon:'♥️',min:1,players:'1 to 4 · computers fill empty seats',
    blurb:'Pass three cards, then dodge the hearts and the Queen of Spades. Lowest score wins.',
    how:['Everyone gets 13 cards on their phone. Pick 3 to pass (left, right, then across; every fourth hand nobody passes).','The 2♣ leads. Follow suit if you can; cards you can’t play are greyed out.','Each heart you take is 1 point and the Q♠ is 13. Take all of them to shoot the moon: everyone else gets 26!','When someone reaches 100, the lowest score wins.'],tv:()=>NetTricksTV('hearts'),phone:()=>netUIPhone('hearts'),
    wall:['Card games',0],phonesOnly:true,ownTable:true});
/* how it shows up in the Game Night list */
addPartyGame({id:'spades',name:'Spades',icon:'♠️',min:1,players:'1 to 4 · partners · computers fill empty seats',
    blurb:'Partners bid the tricks they’ll take. Spades are trump. First team to 500 wins.',
    how:['Partners sit across from each other. The host can mix up the partners before starting.','Bid how many tricks you’ll take (Nil means none). Your team’s bids add up.','Follow suit if you can. Spades beat everything, and can’t be led until one has been played.','Make your bid: 10 a trick, 1 for each extra (a bag). 10 bags costs 100. Nil is worth 100, blind nil 200.'],tv:()=>NetTricksTV('spades'),phone:()=>netUIPhone('spades'),
    wall:['Card games',1],phonesOnly:true,ownTable:true});
/* how it shows up in the Game Night list */
addPartyGame({id:'ohell',name:'Oh Hell',icon:'🤬',min:1,players:'1 to 4 · computers fill empty seats',
    blurb:'Bid exactly how many tricks you’ll take. Hit it and score; miss by one and get nothing.',
    how:['Round 1 is one card each, then 2, up to 12 with a card turned up for trump. Then 13 cards down to 1, with no trump.','Everyone bids how many tricks they’ll take. The dealer bids last and can’t make the bids add up to the number of tricks.','Follow suit if you can; otherwise trump or throw anything.','Take exactly your bid: 10 points plus your bid. Anything else: 0. Highest score after 25 rounds wins.'],tv:()=>NetTricksTV('ohell'),phone:()=>netUIPhone('ohell'),
    wall:['Card games',2],phonesOnly:true,ownTable:true});
