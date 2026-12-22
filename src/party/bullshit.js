/* ===== Bullshit at the TV: play cards face down as the rank it's your turn for, lie if you like, and anyone can call it =====
   The computer players use the single-player brains (bsPick, bsLieOdds), pointed at this table's game for a moment. */
function NetBSTV(root,tr,carry){
  const T=netBase(root,tr,carry,'bs','Bullshit','pty tkz bsz');T.G=null;
  netPartyKit(T,1,'Take turns putting cards face down and saying they’re the rank it’s your turn for: Aces, then 2s, 3s… Lie if you like. Anyone can call “Bullshit!” Get caught lying and you pick up the pile; call wrong and it’s yours. First to get rid of every card wins.');
  const alive=T.alive,cn=c=>RK[c.r]+SU[c.s],red=c=>c.s==1||c.s==2,W=f=>{const o=S;S=T.G.st;try{return f()}finally{S=o}};
  cardSeats(T);const {seatName,isCpu,away}=T;
  const one=r=>BSR[r].replace(/s$/,''),claim=(n,r)=>`${n} ${n==1?one(r):BSR[r]}`;
  const CALLMS=()=>{const L_=T.G.st.last,hum=[0,1,2,3].some(q=>q!=L_.p&&!isCpu(q)&&!away(q));return hum?Math.round(5000*(Object.keys(T.cl).some(id=>T.cl[id].kid&&alive(id))?1.5:1)):2600};
  T.isBreak=()=>!T.G||T.phase=='over';
  T.handle=m=>{const G=T.G;if(T.tableButtons(m,start))return;
    if(!G)return;const p=G.ids.indexOf(m.from),st=G.st;if(p<0)return;
    if(m.type=='call'&&T.phase=='call')return call(p);
    if(m.type=='answer'&&T.phase=='play'&&st.turn==p){const sel=[...new Set((m.vals&&m.vals.sel||[]).map(Number))],cs=sel.map(id=>st.hands[p].find(c=>c.id==id));
      if(cs.length>=1&&cs.length<=4&&cs.every(Boolean))play(p,cs)}};
  T.onLeft=()=>kick();
  function start(){const {ids,names}=T.sitDown();
    const st=bsNew(null),ps=['honest','sly','sharp'];st.persona=[0,1,2,3].map(()=>ps[Math.floor(Math.random()*3)]);st.hands.forEach(h=>{h.forEach(c=>c.up=false);bsSort(h)});
    T.G={ids,names,st,log:`${names[st.turn]} goes first with Aces`,callEnd:0,callMs:0,recv:[[],[],[],[]],winner:-1};T.order=[];T.phase='play';kick()}
  function play(p,cards){const G=T.G,st=G.st,ids=cards.map(c=>c.id);st.hands[p]=st.hands[p].filter(c=>!ids.includes(c.id));
    cards.forEach(c=>{c.up=false;st.pile.push(c)});G.recv[p]=[];st.last={p,ids,n:cards.length,rank:st.rank};st.trickNo++;st.caller=null;
    T.phase='call';st.phase='call';G.callMs=CALLMS();G.callEnd=Date.now()+G.callMs;G.log=`${seatName(p)}: “${claim(cards.length,st.rank)}”`;tvSound('play');
    const tok=T.tok,L_=st.last;let best=null;
    for(let q=0;q<4;q++){if(q==p||!isCpu(q))continue;const P=BSP[st.persona[q]||'sharp'],o=W(()=>bsLieOdds(p,q))+(Math.random()-.5)*.16;
      if(o>=P.call){const t=900+Math.random()*2200*(1.1-o);if(!best||t<best.t)best={q,t}}}
    if(best&&best.t<G.callMs-200)T.later(()=>{if(T.phase=='call'&&st.last===L_)call(best.q)},best.t);
    T.later(()=>{if(T.phase=='call'&&st.last===L_)next(true)},G.callMs)}
  function call(q){const G=T.G,st=G.st,L_=st.last;if(T.phase!='call'||q==L_.p)return;
    T.tok++;st.caller=q;const cards=L_.ids.map(id=>st.pile.find(c=>c.id==id)),lie=cards.some(c=>c.r!=L_.rank),loser=lie?L_.p:q;
    cards.forEach(c=>c.up=true);T.phase='reveal';st.phase='reveal';st.loser=loser;st.lie=lie;
    G.log=`${seatName(q)} called Bullshit! ${seatName(L_.p)} was ${lie?'lying':'telling the truth'}. ${seatName(loser)} takes ${st.pile.length} card${st.pile.length>1?'s':''}.`;
    tvSound(lie?'big':'pass');T.later(take,3200)}
  function take(){const G=T.G,st=G.st;if(T.phase!='reveal')return;const l=st.loser;G.recv[l]=st.pile.map(c=>c.id);
    st.pile.forEach(c=>{c.up=false;st.hands[l].push(c)});st.pile=[];bsSort(st.hands[l]);next(!st.lie)}
  function next(stood){const G=T.G,st=G.st,p=st.last.p;
    if(stood&&!st.hands[p].length){T.phase='over';st.phase='over';G.winner=p;G.log=`${seatName(p)} got rid of every card!`;tvSound('big',15);setTimeout(()=>tvConfetti(T.popL,200),250);return}
    if(stood&&T.phase=='call')G.log=`Nobody called it. ${G.log}`;
    st.rank=st.rank%13+1;st.turn=(p+1)%4;T.phase='play';st.phase='play';st.caller=null;kick()}
  function kick(){const G=T.G;if(!G||T.phase!='play')return;const st=G.st,p=st.turn,k=T.tok;if(!(isCpu(p)||away(p)))return;
    setTimeout(()=>{if(k!=T.tok||T.G!==G||T.dead||T.phase!='play'||st.turn!=p)return;T.wrap(()=>{play(p,W(()=>bsPick(p)));T.push()})},isCpu(p)?1300+Math.random()*900:5000)}
  const hc=c=>[c.id,'',cn(c),'',red(c)?'pcr':'pcb'];
  // phones only: the single-player table, turned so this phone is South; cards nobody can see get stand-in ids
  const spFor=p=>{const G=T.G,st=G.st,r=q=>(q-p+4)%4,R=a=>[0,1,2,3].map(k=>a[(k+p)%4]),rev=T.phase=='reveal';
    const shown=new Set([...st.hands[p].map(c=>c.id),...(rev?st.last.ids:[])]),free=[...Array(52).keys()].filter(i=>!shown.has(i));let f=0;const map={};
    const hide=c=>shown.has(c.id)?Object.assign({},c,{up:true}):(map[c.id]=free[f++],{id:map[c.id],s:0,r:1,up:false});
    const hands=[0,1,2,3].map(k=>{const q=(k+p)%4;return k==0?st.hands[q].map(c=>({id:c.id,s:c.s,r:c.r,up:true})):st.hands[q].map(()=>({id:free[f++],s:0,r:1,up:false}))});
    const pile=st.pile.map(hide),L_=st.last;
    let msg='';if(rev){const nm=q=>q==p?'You':seatName(q);msg=`${nm(st.caller)} called Bullshit! ${L_.p==p?'You were':seatName(L_.p)+' was'} ${st.lie?'lying':'telling the truth'}. ${st.loser==p?'You take':seatName(st.loser)+' takes'} the pile (${st.pile.length} card${st.pile.length>1?'s':''}).`}
    return{mode:'hb',net:1,handNo:0,hands,pile,rank:st.rank,turn:r(st.turn),phase:T.phase,trickNo:st.trickNo,trick:[],won:[[],[],[],[]],scores:[0,0,0,0],persona:[null,null,null,null],
      last:L_?{p:r(L_.p),ids:L_.ids.map(id=>map[id]!=null?map[id]:id),n:L_.n,rank:L_.rank}:null,caller:st.caller==null?null:r(st.caller),loser:st.loser==null?null:r(st.loser),lie:st.lie,msg,
      callLeft:T.phase=='call'?Math.max(0,G.callEnd-Date.now()):0,callTot:G.callMs,names:R(G.names).map((n,k)=>k?n:'You'),room:T.room,title:T.title}};
  T.view=id=>{const v=view(id),G=T.G,p=G?G.ids.indexOf(id):-1;if(netPocketOn&&p>=0&&['play','call','reveal'].includes(T.phase))v.sp=spFor(p);return v};
  const view=id=>{const G=T.G,host=T.host==id;
    if(T.phase=='lobby'||!G)return{ui:T.lobbyUI(id,[{t:'btn',a:'shuffle',label:'🔀 Mix up the seats'}])};
    const p=G.ids.indexOf(id),st=G.st;
    if(p<0)return{ui:Object.assign(T.watchUI(),{key:'watch'})};
    const mine=st.hands[p],hd=`${mine.length} card${mine.length==1?'':'s'} left · pile ${st.pile.length}`,nw=G.recv[p]||[],vw={t:'hand',id:'v',view:1,hl:nw,cards:mine.map(hc)};
    if(T.phase=='over')return{ui:{key:'over',head:T.title,blocks:[{t:'msg',h:G.winner==p?'🏆 You won!':`${seatName(G.winner)} wins`,p:G.winner==p?'You got rid of every card.':`You had ${mine.length} card${mine.length==1?'':'s'} left.`},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}};
    const L_=st.last;
    if(T.phase=='call'){
      if(L_.p==p)return{ui:{key:'cw'+st.trickNo,head:hd,blocks:[{t:'prompt',small:`You said ${claim(L_.n,L_.rank)}`,h:'Will anyone call it?'},vw]}};
      const have=mine.filter(c=>c.r==L_.rank).length;
      return{ui:{key:'call'+st.trickNo,buzz:1,head:hd,blocks:[{t:'prompt',small:`${seatName(L_.p)} says`,h:claim(L_.n,L_.rank),p:have?`You have ${have} of those yourself.`:''},{t:'btn',a:'call',label:'🐂 Bullshit!',gold:1},vw]}}}
    if(T.phase=='reveal'){const me=st.loser==p;
      return{ui:{key:'rv'+st.trickNo,head:hd,blocks:[{t:'msg',h:st.lie?'Caught lying!':'It was true!',p:G.log+(me?' That’s you.':'')},vw]}}}
    if(st.turn==p){const have=mine.filter(c=>c.r==st.rank).length;
      return{ui:{key:'pl'+st.trickNo,k:st.trickNo,turn:1,buzz:1,head:hd,blocks:[{t:'prompt',small:have?`You have ${have}`:'You have none, so bluff!',h:`Play 1 to 4 as ${BSR[st.rank]}`,p:'Pick the cards to put face down.'},{t:'hand',id:'sel',hl:nw,cards:mine.map(hc)},{t:'submit',label:`Play as ${BSR[st.rank]}`}]}}}
    return{ui:{key:'w'+st.trickNo,head:hd,blocks:[{t:'prompt',small:'',h:`${seatName(st.turn)} is playing ${BSR[st.rank]}`},vw]}}};
  // ---- the TV ----
  const SXY=[[640,560],[150,300],[640,96],[1130,300]];
  const big=(c,x,y,cls='')=>`<div class="tkc${red(c)?' r':''} ${cls}" style="left:${x}px;top:${y}px"><b>${RK[c.r]}</b><i>${SU[c.s]}</i></div>`;
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>${T.title}</b><span>Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'||!G){const pl=(T.order.length?T.order:[]).concat(T.players().filter(id=>!T.order.includes(id))).filter(id=>alive(id)).slice(0,4);
      T.paint(h+T.lobbyHtml(`<p class="skm">Up to 4 players. Computers fill any empty seats.</p>`));return}
    const st=G.st,L_=st.last;
    for(let p=0;p<4;p++){const [x,y]=SXY[p],on=T.phase=='play'&&st.turn==p,n=st.hands[p].length;
      const tag=T.phase!='play'&&L_&&L_.p==p?'said '+claim(L_.n,L_.rank):T.phase=='reveal'&&st.caller==p?'called it!':'';
      h+=`<div class="tks${on?' on':''}${n<=2&&T.phase!='over'?' bslow':''}" style="left:${x}px;top:${y}px"><b>${dtEsc(seatName(p))}</b><span>${n} card${n==1?'':'s'}${away(p)?' · away (computer plays)':''}</span><em>${tag}</em></div>`}
    // the pile in the middle
    const k=Math.min(st.pile.length,14);let pile='';for(let i=0;i<k;i++)pile+=`<i style="transform:translate(${((i*37)%11-5)*1.4}px,${-i*2}px) rotate(${(i*53)%17-8}deg)"></i>`;
    if(T.phase=='reveal'){const cs=L_.ids.map(id=>st.pile.find(c=>c.id==id));h+=`<div class="bsrev">${cs.map((c,i)=>big(c,0,0,c.r==L_.rank?'ok':'no')).join('')}</div><div class="bsstamp ${st.lie?'no':'ok'}">${st.lie?'LIE!':'TRUE'}</div>`}
    else h+=st.pile.length?`<div class="bspile">${pile}<b>pile: ${st.pile.length}</b></div>`:`<div class="bspile empty"><b>Empty pile</b></div>`;
    if(T.phase=='play')h+=`<div class="bsneed"><small>${dtEsc(seatName(st.turn))} plays</small><b>${BSR[st.rank]}</b></div>`;
    if(T.phase=='call')h+=`<div class="bsclaim"><small>${dtEsc(seatName(L_.p))} says</small><b>${claim(L_.n,L_.rank)}</b><div class="bsbarw"><i style="animation-duration:${G.callMs}ms;animation-delay:-${Math.max(0,G.callMs-(G.callEnd-Date.now()))}ms"></i></div><p>Anyone can tap 🐂 Bullshit! on their phone</p></div>`;
    if(G.log&&T.phase!='call')h+=`<div class="tklog">${dtEsc(G.log)}</div>`;
    h+=`<div class="tksb">${G.names.map((n,q)=>`<div><b>${dtEsc(n)}</b><em>${st.hands[q].length}</em></div>`).join('')}<p>Cards left · first to 0 wins</p></div>`;
    if(T.phase=='over')h+=`<div class="tkres"><h1>🏆 ${dtEsc(seatName(G.winner))} wins!</h1><p>${dtEsc(G.log)}</p><p class="nsmall">The host taps Play again on their phone.</p></div>`;
    T.paint(h)};
  T.snap=()=>T.G&&T.phase!='lobby'?{phase:T.phase=='over'?'over':'play',G:T.G}:null;
  const sv=carry&&carry.state;if(sv&&sv.G){T.G=sv.G;T.phase=sv.phase;const st=T.G.st;
    if(T.phase=='play'&&st.phase!='play'){ // it stopped mid-call: let the last play stand
      if(st.phase=='reveal'){T.phase='reveal';T.later(take,800)}else{T.phase='call';next(true)}}kick()}
  T.push(true);return T}
/* how it shows up in the Game Night list */
addPartyGame({id:'bs',name:'Bullshit',icon:'🐂',min:1,players:'1 to 4 · computers fill empty seats',
    blurb:'Play cards face down, say what they are (maybe lying), and call each other out.',
    how:['Everyone gets 13 cards. Take turns playing 1 to 4 cards face down as the rank it’s your turn for: Aces, then 2s, 3s, up to Kings and around again.','You can lie. If you have none of that rank, you have to.','After each play, anyone can tap 🐂 Bullshit! on their phone before the bar runs out.','Caught lying? You pick up the whole pile. Called wrong? The caller picks it up. First to get rid of every card wins.'],tv:()=>NetBSTV,phone:()=>netUIPhone('bs'),
    wall:['Card games',3],phonesOnly:true,ownTable:true});
