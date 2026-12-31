/* ===== Card games from the single-player app at a Game Night table: Rummy, Canasta, Sergeant Major, Poker =====
   The table runs the single-player rules itself (netHL: nothing drawn, timers its own, any seat can be a person).
   Each phone gets the single-player screen, turned so it sits at the bottom, with cards it can't see swapped for stand-ins.
   A move on a phone (ruDraw(0,…) and the like) is sent here and played for that seat. */
function NetEngTV(kind){return function(root,tr,carry){
  const C=NET_ENG[kind],T=netBase(root,tr,carry,kind,C.title,'pty tkz engz');Object.assign(T,{G:null,v:C.vars[0][0]});
  netPartyKit(T,1,C.blurb);
  cardSeats(T);const {alive,seatName}=T;
  // the rules run with S, the seat names and the timers pointed at this table
  const HL={tok:0,hum:p=>{const id=T.G&&T.G.ids[p];return !!id&&alive(id)},
    later:(f,ms)=>{const G=T.G,k=hhTok;setTimeout(()=>{if(T.dead||T.G!==G||k!=HL.tok)return;T.wrap(()=>{W(f);sync();T.push()})},ms)}};
  const W=f=>{const o=S,os=SEAT.slice(),ot=hhTok,oh=netHL;S=T.G.st;T.G.names.forEach((n,k)=>SEAT[k]=n);hhTok=HL.tok;netHL=HL;
    try{return f()}finally{HL.tok=hhTok;S=o;os.forEach((n,k)=>SEAT[k]=n);hhTok=ot;netHL=oh}};
  const sync=()=>{const st=T.G.st;T.phase=st.phase=='over'?'over':st.phase=='done'?'done':'play';
    if(st.phase=='poker'&&C.autoPoker&&T.G.pk!=st.handNo){const G=T.G,h=st.handNo;G.pk=h;setTimeout(()=>{if(T.G===G&&G.st.phase=='poker'&&G.st.handNo==h)T.wrap(()=>{W(()=>trStartPlay());sync();T.push()})},C.autoPoker)}
    if(T.phase=='done'&&C.autoNext&&!T.G.nx){const G=T.G,h=st.handNo;G.nx=1;setTimeout(()=>{if(T.G===G&&T.phase=='done'&&G.st.handNo==h)T.wrap(()=>{nextHand();T.push()})},C.autoNext)}};
  const kick=()=>{if(T.G&&T.phase=='play')W(C.kick)};
  T.isBreak=()=>!T.G||T.phase=='done'||T.phase=='over';
  T.onAgain=()=>{HL.tok++};
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(T.tableButtons(m,start))return;
    if(m.type.startsWith('opt_')&&host&&T.phase=='lobby'&&C.vars.some(v=>v[0]==m.type.slice(4))){T.v=m.type.slice(4);return}
    if(!G)return;const p=G.ids.indexOf(m.from);
    if(m.type=='next'&&T.phase=='done')return nextHand();
    if(p<0||m.type!='act'||T.phase!='play'||!C.acts[m.fn])return;
    W(()=>{let bad=0;const find=id=>{const h=S.hands[p].find(c=>c.id==id);if(h)return h;let f=null;const walk=v=>{if(f||!v||typeof v!='object')return;if(Array.isArray(v))return v.forEach(walk);if(v.id===id&&'s' in v&&'r' in v){f=v;return}Object.values(v).forEach(walk)};walk(S);return f};
      const dec=v=>v&&typeof v=='object'?(Array.isArray(v)?v.map(dec):'cid' in v?(find(+v.cid)||(bad=1,null)):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,dec(x)]))):v;
      const args=(m.args||[]).map(dec);if(bad)return;C.acts[m.fn](p,...args)});
    sync()};
  T.onLeft=()=>kick();
  function start(){const st=C.make(T.v),{ids,names}=T.sitDown(C.seats(st));
    T.G={ids,names,st};HL.tok++;sync();kick()}
  function nextHand(){const G=T.G;G.nx=0;W(C.next);sync();kick()}
  // what one phone sees: the table turned so they're at the bottom, and only the cards they're allowed to see
  const fixMsg=(t,p)=>{if(!t||typeof t!='string')return t;const n0=seatName(0),me=seatName(p);
    if(p)t=t.replace(/\bYou\b/g,'\u0001').replace(/\byou\b/g,'\u0001').replace(/\bYour\b/g,'\u0002').replace(/\byour\b/g,'\u0002');
    if(p&&me)t=t.split(me).join('You');return t.replace(/\u0001/g,n0).replace(/\u0002/g,n0+'’s')};
  const spFor=p=>{const G=T.G,st=G.st,O=C.seats(st),n=O.length,i=O.indexOf(p),R=q=>q==null||O.indexOf(q)<0?q:O[(O.indexOf(q)-i+n)%n];
    const o=JSON.parse(JSON.stringify(st)),turn4=a=>{const b=a.slice();O.forEach(q=>{b[R(q)]=a[q]});return b};
    C.arr.forEach(f=>{if(Array.isArray(o[f]))o[f]=turn4(o[f])});C.one.forEach(f=>{if(o[f]!=null)o[f]=R(o[f])});
    const sw=C.tm&&C.tm(st,p)==1;if(C.team&&sw)C.team.forEach(f=>{if(Array.isArray(o[f]))o[f].reverse()});C.fix&&C.fix(o,R,sw);
    // cards this phone can't see become face-down stand-ins
    const all=[],seen=new Set(),rev=C.reveal(st),walk=(v,fn)=>{if(!v||typeof v!='object')return;if(Array.isArray(v)){v.forEach((x,k)=>{const r=fn(x,v,k);if(r===undefined)walk(x,fn)});return}Object.keys(v).forEach(k=>{if(k!='hands')walk(v[k],fn)})};
    const isC=x=>x&&typeof x=='object'&&'id' in x&&'s' in x&&'r' in x;
    const IR=k=>O.includes(k)?O[(O.indexOf(k)+i)%n]:k,hidden=[];
    o.hands.forEach((h,k)=>h.forEach((c,j)=>{all.push(c.id);const q=IR(k),og=st.hands[q]&&st.hands[q][j],vis=k==0||rev||!!(C.pub&&og&&C.pub(og,st,q));
      if(vis){seen.add(c.id);if(k==0)c.mine=!!(C.pub&&og&&!C.pub(og,st,q));c.up=true}else hidden.push([h,j])}));
    walk(o,x=>{if(!isC(x))return;all.push(x.id);if(x.up)seen.add(x.id);return null});
    const free=[...new Set(all)].filter(id=>!seen.has(id)).sort((a,b)=>a-b);let f=0;const stand=()=>({id:free[f++],s:0,r:1,up:false});
    hidden.forEach(([h,j])=>{h[j]=stand()});
    walk(o,(x,arr,k)=>{if(!isC(x))return;if(!x.up)arr[k]=stand();return null});
    if(C.sort)C.sort(o.hands[0],o);
    ['msg','swapMsg'].forEach(k=>{if(o[k])o[k]=fixMsg(o[k],p)});(C.msgs||[]).forEach(k=>{if(Array.isArray(o[k]))o[k]=o[k].map(t=>fixMsg(t,p))});if(o.pb&&o.pb.log)o.pb.log=o.pb.log.map(t=>fixMsg(t,p));if(C.say)C.say(o,st,p,seatName);
    return Object.assign(o,{net:1,mine:C.mine(st,p),sel:[],names:[0,1,2,3].map(k=>k?(O.includes(k)?seatName(O[(O.indexOf(k)+i)%n]):''):'You'),room:T.room,title:C.title})};
  T.view=id=>{const v=view(id),G=T.G,p=G?G.ids.indexOf(id):-1;if(p>=0&&(T.phase=='play'||T.phase=='done'))v.sp=spFor(p);return v};
  const view=id=>{const G=T.G,host=T.host==id;
    if(T.phase=='lobby'||!G)return{ui:T.lobbyUI(id,[...C.vars.map(([m,lab])=>({t:'btn',a:'opt_'+m,label:(T.v==m?'✓ ':'')+lab,gold:T.v==m?1:0})),{t:'btn',a:'shuffle',label:'🔀 Mix up the seats'}])};
    const p=G.ids.indexOf(id),st=G.st;
    if(T.phase=='over'&&C.partners){const tn=t=>`${seatName(t)} & ${seatName(t+2)}`,w=st.winner;
      return{ui:{key:'over',head:T.title,blocks:[{t:'msg',h:p>=0&&p%2==w?'🏆 Your team won!':`🏆 ${tn(w)} win`,p:[0,1].map(t=>`${tn(t)}: ${st.ts[t]}`).join(' · ')}]}}}
    if(T.phase=='over'){const O=C.seats(st),sc=kind=='poker'||kind=='tri'?st.stacks:kind=='canasta'?O.map(q=>st.scores[caTeam(q,st)]):st.scores,w=kind=='poker'||kind=='tri'?O.reduce((a,q)=>sc[q]>sc[a]?q:a,O[0]):kind=='canasta'?O.find(q=>caTeam(q,st)==st.winner):st.winner;
      return{ui:{key:'over',head:T.title,blocks:[{t:'msg',h:w==p?'🏆 You won!':`🏆 ${seatName(w)} wins`,p:O.map(q=>`${seatName(q)}: ${kind=='poker'||kind=='tri'?money(sc[q]):sc[q]}`).join(' · ')}]}}}
    if(p<0)return{ui:Object.assign(T.watchUI(),{key:'watch'})};
    return{ui:{key:'tbl',head:T.title,blocks:[{t:'msg',h:'Your cards are on this phone'}]}}};
  // ---- the TV: who's playing, whose turn, the score and what just happened
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>${T.title}</b><span>${G?C.vars.find(v=>v[0]==G.st.mode)[1]+' · ':''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'||!G){const vv=C.vars.find(v=>v[0]==T.v);T.paint(h+T.lobbyHtml(`<p class="skm">${vv[1]}. The host picks the game type on their phone. Computers fill any empty seats.</p>`));return}
    T.paint(h+netEngTable(kind,G,T.phase))};
  T.snap=()=>T.G&&T.phase!='lobby'?{phase:T.phase,G:T.G,v:T.v}:null;
  const sv=carry&&carry.state;if(sv&&sv.G){T.G=sv.G;T.v=sv.v||T.v;sync();if(T.phase=='done')T.G.nx=0,sync();kick()}
  T.push(true);return T}}
// the TV picture for these games: seats around the table, and what's on the table in the middle
// the middle of a trick game: the trump suit big and faint, and the cards played so far in front of whoever played them
function netTrickMid(st,card){const sp={0:[640,400],1:[520,300],2:[640,200],3:[760,300]};return(st.trump>=0?`<div class="ectrump${red(st.trump)?' r':''}">${SU[st.trump]}</div>`:'')+(st.trick||[]).map(x=>`<div class="ecat" style="left:${sp[x.p][0]}px;top:${sp[x.p][1]}px">${card(x.c)}</div>`).join('')}
function netEngTable(kind,G,ph){if(kind=='tri')return '<p class="skm">Playing on the phones.</p>';const st=G.st,C=NET_ENG[kind],O=C.seats(st),nm=q=>escHtml(G.names[q]),hum=t=>escHtml(String(t||'').replace(/\bYou\b/g,G.names[0]).replace(/\byou\b/g,G.names[0]));
  const card=(c,cls='')=>!c?'':!c.up&&!(st.show&&kind=='poker')&&cls!='show'?'<span class="ec bk"></span>':`<span class="ec${c.s==1||c.s==2?' r':''}${c.r==0?' jk':''} ${cls}"><b>${c.r==0?'★':RK[c.r]}</b><i>${c.r==0?c.hi===1?'HIGH':c.hi===0?'LOW':'JOKER':SU[c.s]}</i></span>`;
  const XY={0:[640,560],1:[150,300],2:[640,96],3:[1130,300]};let h='';
  for(const q of O){const [x,y]=XY[q],n=st.hands[q].length,on=ph=='play'&&(kind=='sarge'&&st.phase=='give'?st.ex[0]&&st.ex[0].from==q:kind=='sarge'&&(st.phase=='trump'||st.phase=='discard')?st.dealer==q:st.turn==q);
    let info=`${n} card${n==1?'':'s'}`,tag='';
    if(kind=='rummy')info+=ru5(st)?` · ${st.down[q]} down`:` · ${st.scores[q]} pts`;
    if(kind=='sarge'){info=`${st.tk[q]} of ${smTarget(st,q)} tricks · ${st.scores[q]>0?'+':''}${st.scores[q]}`;if(q==st.dealer)tag='dealer'}
    if(kind=='poker'){info=money(st.stacks[q])+(st.stacks[q]<=0&&!st.tot[q]?' · out':!st.in[q]?' · folded':st.allin[q]?' · all in':'');tag=(q==st.dealer?'dealer ':'')+(st.say&&st.say[q]||'')}
    if(C.info){info=C.info(st,q);tag=C.tag(st,q)}
    let cards='';if(kind=='poker'&&st.hands[q].length&&(st.in[q]||st.show)){cards=`<div class="ecrow">${st.hands[q].map(c=>card(c.mine&&!st.show?Object.assign({},c,{up:false}):c)).join('')}</div>`}
    if((ph=='done'||ph=='over')&&kind!='poker'&&n)cards=`<div class="ecrow sm">${st.hands[q].map(c=>card(c,'show')).join('')}</div>`;
    h+=`<div class="tks ecs${on?' on':''}" style="left:${x}px;top:${y}px"><b>${nm(q)}</b><span>${info}</span>${tag?`<em>${escHtml(tag)}</em>`:''}${cards}</div>`}
  // the middle of the table
  let mid='';const top=st.disc&&st.disc[st.disc.length-1];
  if(kind=='rummy'&&ru5(st)){mid=`<div class="ecpile five"><div>${st.stock.length?'<span class="ec bk"></span>':''}<small>${st.stock.length} left</small></div><div class="ecrow">${st.disc.map(c=>card(c)).join('')}</div></div><div class="ecmelds five">${st.melds.map(m=>`<div class="ecrow">${m.cs.map(c=>card(c)).join('')}</div>`).join('')}</div>`}
  else if(kind=='rummy'){mid=`<div class="ecpile">${st.stock.length?'<span class="ec bk"></span>':''}<small>${st.stock.length} left</small>${top?card(top):''}<small>discard</small></div>`+
    `<div class="ecmelds">${st.melds.map(m=>`<div class="ecrow">${m.cs.map(c=>card(c)).join('')}</div>`).join('')}</div>`}
  if(kind=='canasta'){const TN=t=>O.filter(q=>caTeam(q,st)==t).map(nm).join(' & ');
    mid=`<div class="ecpile">${st.stock.length?'<span class="ec bk"></span>':''}<small>${st.stock.length} left</small>${top?card(top):''}<small>pile: ${st.disc.length}${st.frozen?' · frozen':''}</small></div>`+
      `<div class="ecmelds ca">${[0,1].map(t=>`<div class="ecteam"><b>${TN(t)} · ${st.scores[t]}</b><div>${st.red3[t].map(c=>card(c)).join('')}${st.melds[t].map(m=>`<span class="ecchip${m.cs.length>=7?' can':''}">${m.r==3?'3s':caRk(m.r)} ×${m.cs.length}${m.cs.some(caWild)?'*':''}</span>`).join('')||'<i>no melds yet</i>'}</div></div>`).join('')}</div>`}
  if(kind=='sarge'){const sp={0:[640,400],1:[520,300],3:[760,300]};mid=st.trump>=0?`<div class="ectrump${st.trump==1||st.trump==2?' r':''}">${SU[st.trump]}</div>`:'';
    mid+=(st.trick||[]).map(x=>`<div class="ecat" style="left:${sp[x.p][0]}px;top:${sp[x.p][1]}px">${card(x.c)}</div>`).join('')}
  if(kind=='poker'){mid=`<div class="ecboard">${(st.board||[]).map(c=>card(c)).join('')}</div><div class="ecpot">Pot ${money(pkPot(st))}</div>`}
  const TM=t=>`${nm(t)} & ${nm(t+2)}`;if(C.mid&&ph!='done'&&ph!='over')mid=C.mid(st,card);
  h+=`<div class="ecmid">${mid}</div>`;
  const sw=kind=='sarge'&&(st.phase=='give'||st.phase=='trump')&&st.swaps[st.swaps.length-1],msg=sw?smSwapped(sw,q=>G.names[q]):st.msg;
  if(msg&&ph=='play')h+=`<div class="tklog">${hum(msg)}</div>`;
  if(ph=='done'||ph=='over'){let t='';
    if(kind=='canasta'){const tl=st.last.tl,TN=t=>O.filter(q=>caTeam(q,st)==t).map(nm).join(' & ');t=`<table><tr><th></th><th>${TN(0)}</th><th>${TN(1)}</th></tr>${[['Melded','melded'],['Canastas','bon'],['Red 3s','red'],['Going out','out']].map(([l,k])=>`<tr><td>${l}</td><td>${tl[0][k]}</td><td>${tl[1][k]}</td></tr>`).join('')}<tr><td>Left in hand</td><td>−${tl[0].left}</td><td>−${tl[1].left}</td></tr><tr><td>Total</td><td>${st.scores[0]}</td><td>${st.scores[1]}</td></tr></table>`}
    else if(kind=='sarge')t=`<table><tr><th></th><th>Took</th><th>Target</th><th>Hand</th><th>Total</th></tr>${O.map(q=>`<tr><td>${nm(q)}</td><td>${st.tk[q]}</td><td>${smTarget(st,q)}</td><td>${st.prev[q]>0?'+':''}${st.prev[q]}</td><td>${st.scores[q]}</td></tr>`).join('')}</table>`;
    else if(kind=='poker')t=`<table>${O.map(q=>`<tr><td>${nm(q)}</td><td>${money(st.stacks[q])}</td><td>${st.win&&st.win[q]?'+'+money(st.win[q]):''}</td></tr>`).join('')}</table>`;
    else if(C.result)t=C.result(st,TM);
    else if(kind=='rummy'&&ru5(st))t=`<table><tr><th></th><th>Put down</th><th>Left</th><th>Total</th></tr>${O.map(q=>`<tr><td>${nm(q)}</td><td>${st.down[q]}</td><td>${ruN(-st.left[q])}</td><td>${ruN(st.scores[q])}</td></tr>`).join('')}</table>`;
    else t=`<table>${O.map(q=>`<tr><td>${nm(q)}</td><td>${st.scores[q]}</td></tr>`).join('')}</table>`;
    const w=ph=='over'?(kind=='poker'?O.reduce((a,q)=>st.stacks[q]>st.stacks[a]?q:a,O[0]):kind=='canasta'?null:st.winner):null;
    h+=`<div class="tkres ecres"><h1>${ph=='over'?'🏆 '+(kind=='canasta'?O.filter(q=>caTeam(q,st)==st.winner).map(nm).join(' & ')+' win!':C.partners?TM(st.winner)+' win!':nm(w)+' wins!'):kind=='poker'?'Hand over':`Hand ${st.handNo+1} over`}</h1>${ph=='over'?'':`<p>${C.say2?escHtml(C.say2(st,q=>G.names[q])):hum(st.msg)}</p>`}${t}<p class="nsmall">${ph=='over'?netAgain():kind=='poker'?'The next hand starts in a few seconds.':'Anyone can tap Next hand on their phone.'}</p></div>`}
  else{const sc=kind=='poker'?null:C.partners?[0,1].map(t=>[TM(t),String(st.ts[t]).replace('-','−')]):kind=='canasta'?[0,1].map(t=>[O.filter(q=>caTeam(q,st)==t).map(nm).join(' & '),st.scores[t]]):O.map(q=>[nm(q),kind=='sarge'?(st.scores[q]>0?'+':'')+st.scores[q]:st.scores[q]]);
    if(sc)h+=`<div class="tksb">${sc.map(([n,v])=>`<div><b>${n}</b><em>${v}</em></div>`).join('')}<p>${C.goal?C.goal(st):kind=='rummy'?ru5(st)?'First to 500':'First to 100':kind=='canasta'?'First to 5,000':st.mode=='hm'?'12 tricks in a hand wins':'First to +10'}</p></div>`}
  return h}
const NET_BOTS=['🤖 Chip','🤖 Beep','🤖 Sprocket','🤖 Gizmo','🤖 Bolt','🤖 Widget','🤖 Rusty'];
const netIcon=g=>/^</.test(g.icon||'')?g.icon:`<span>${g.icon||'🎮'}</span>`;
