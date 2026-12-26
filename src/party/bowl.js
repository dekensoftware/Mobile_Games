/* ===== Bowling at Game Night: phones throw the ball, and it rolls on the TV =====
   A throw is where it starts, where it's headed, how fast, how much it hooks, and a number that settles all the chance in it, so it comes out the same on every screen.
   The table works the throw out right away, and writes it on the card once everybody has had time to see it. */
AR_KIND.bowl={ptr:(el,go)=>bwPtr(el,go,netZ),
  // v.l, the lane on this screen: who, name, color, the pins that are up, the rolls so far, and the last throw
  feed(I,v){const l=v.l;S.N=v.N;S.look=!v.can;I.lane=l;
    if(!S.G.pins)this.set(I);const p=l.last;if(p&&p.id!=I.id&&!(l.r.length>p.k&&!v.tv)){I.id=p.id;S.P=[{n:l.n,r:p.r}];S.at=0;S.col=arBall(l.c);bwSet(S.G,false);S.G.up=p.up0.slice();S.G.pins=bwRack(S.G.up);S.G.bump=v.bump;S.G.x=p.x;S.hold=0;bwSay=null;I.rnd=prng(p.seed);I.acc=0;bwThrow(S.G,p.x,p.tx,p.v,p.spin)}
    S.net=(x,tx,sp,spin)=>{const L=I.lane,r=n=>Math.round(n*1e4)/1e4,m={k:L.r.length,x:r(x),tx:r(tx),v:r(sp),spin:r(spin),seed:Math.floor(Math.random()*1e9)};if(!I.v.can||S.G.st!='aim')return;I.id=L.w+':'+L.g+':'+m.k;I.rnd=prng(m.seed);I.acc=0;if(bwThrow(S.G,m.x,m.tx,m.v,m.spin)){bwDrag=null;I.send(Object.assign({type:'throw'},m))}}},
  set(I){const l=I.lane;I.key=[l.w,l.g,l.r.length].join();S.P=[{n:l.n,r:l.r}];S.at=0;S.col=arBall(l.c);S.G.up=l.up.slice();const n=bwNow(l.r,I.v.N);bwSet(S.G,n.rack&&!n.over);S.G.bump=I.v.bump;S.G.x=0;S.hold=0;bwSay=null;bwDrag=null;S.fresh=n.rack?.45:0},
  step(I,dt){const l=I.lane;I.acc=Math.min(.3,I.acc+dt);while(I.acc>=.016){I.acc-=.016;bwStep(S.G,.016,I.rnd)}bwFx(dt);if(S.hold)S.hold=Math.max(0,S.hold-dt);
    if(S.G.st!='roll'&&!S.hold&&[l.w,l.g,l.r.length].join()!=I.key&&!(l.last&&l.last.id==I.id&&l.r.length<=l.last.k&&S.G.st=='down'))this.set(I)},
  draw(c,g,t){bwDraw(c,g,t);if(S.look&&S.G.st=='aim'&&!bwSay){c.font=`800 ${Math.min(44,g.W/12)}px "Barlow Condensed",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd75e';c.fillText(S.wait0||'',g.W/2,g.H*.1)}},
  bar(I){const l=I.lane,done=bwNow(l.r,I.v.N).over;return `${I.v.can||done?'':`<b class="arw">${dtEsc(l.n)} is bowling</b>`}${bwSheet({n:l.n,r:l.r},0)}`}};
function NetBowlTV(root,tr,carry){const T=netBase(root,tr,carry,'bowl','Bowling','pty bo');Object.assign(T,{G:null,o:{len:'5',way:'turn',bump:'0'},morph:true,maxP:12});
  netPartyKit(T,1,'Your phone throws the ball. Swipe at the pins, and curve your swipe to hook it.');T.noBack=()=>true;
  const alive=T.alive,TURN=40,over=(G,j)=>!!bwNow(G.r[j],G.N).over,tot=(G,j)=>bwTotal(G.r[j],G.N),can=(G,j)=>j>=0&&T.phase=='play'&&!G.pend[j]&&!over(G,j)&&(G.way!='turn'||G.turn==j);
  T.handle=m=>{const host=m.from==T.host,G=T.G;if(T.phase=='lobby'){if(!host)return;if(m.type=='opt'&&['len','way','bump'].includes(m.id)){T.o[m.id]=String(m.val);return}
      if(m.type=='start'){const ids=T.players().slice(0,18);if(!ids.length)return;T.tok++;T.G={g:T.tok,players:ids,names:ids.map(x=>T.cl[x].name),N:+T.o.len||5,way:T.o.way,bump:T.o.bump=='1',r:ids.map(()=>[]),up:ids.map(()=>Array(10).fill(1)),pend:ids.map(()=>null),at:ids.map(()=>Date.now()),last:ids.map(()=>null),turn:0,q:[]};T.phase='play';tvSound('play');turn()}return}
    if(!G)return;const j=G.players.indexOf(m.from);if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(m.type=='throw'&&can(G,j)&&m.k==G.r[j].length&&[m.x,m.tx,m.v,m.spin,m.seed].every(x=>typeof x=='number'&&isFinite(x)))roll(j,m)};
  function turn(){const G=T.G;T.clockSet(G.way=='turn'?TURN:0);G.at[G.turn]=Date.now()}
  function auto(j){const G=T.G,[x,tx,v,spin]=bwGus({up:G.up[j]});roll(j,{x,tx,v,spin,seed:Math.floor(Math.random()*1e9)})}
  function roll(j,m){const G=T.G,k=G.r[j].length,H={x:0,up:G.up[j].slice()},rnd=prng(m.seed);bwSet(H,false);H.bump=G.bump;const x=Math.max(-.45,Math.min(.45,m.x));bwThrow(H,x,m.tx,m.v,m.spin);let t=0;while(H.st=='roll'&&t<12){bwStep(H,.016,rnd);H.ev=[];t+=.016}
    const big=H.up.every(u=>!u),p={id:j+':'+G.g+':'+k,k,r:G.r[j].slice(),up0:G.up[j].slice(),x,tx:m.tx,v:m.v,spin:m.spin,seed:m.seed};G.last[j]=p;G.pend[j]={due:Date.now()+t*1000+(big?1700:1250),up:H.up,got:H.got,s:t};if(G.way=='turn')T.clockSet(0);else G.q.push({j,p,s:t+(big?1.9:1.5)});if(G.q.length>4)G.q.splice(0,G.q.length-4)}
  T.iv=setInterval(()=>{const G=T.G,now=Date.now();if(T.dead||T.phase!='play'||!G)return;let ch=false;
    G.pend.forEach((p,j)=>{if(!p||now<p.due)return;ch=true;const f=bwNow(G.r[j],G.N).f;G.r[j].push(p.got);G.pend[j]=null;G.at[j]=now;const n=bwNow(G.r[j],G.N);G.up[j]=n.rack&&!n.over?Array(10).fill(1):p.up;
      if(G.way=='turn'&&(n.over||n.f!=f)){let k=1;while(k<=G.players.length&&over(G,(j+k)%G.players.length))k++;G.turn=(j+k)%G.players.length;turn()}else if(G.way=='turn')turn()});
    // somebody who's gone, or fell asleep: the computer throws for them
    G.players.forEach((id,j)=>{if(can(G,j)&&!T.isBot(id)&&now-G.at[j]>(alive(id)?G.way=='turn'?T.ck?T.ck.dur+500:TURN*1000:75000:9000)){auto(j);ch=true}});
    if(G.way!='turn'&&(!G.sh||now>G.sh.end)){const x=G.q.shift();if(x){G.sh={j:x.j,p:x.p,end:now+x.s*1000};ch=true}}
    if(G.players.every((x,j)=>over(G,j))&&(!G.sh||now>G.sh.end)&&!G.q.length){T.phase='final';T.clockSet(0);G.score=G.players.map((x,j)=>tot(G,j));tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);ch=true}
    if(ch)T.wrap(()=>T.push())},150);T.onPause=()=>clearInterval(T.iv);
  T.bot=id=>{const G=T.G;if(!G||T.phase!='play')return null;const j=G.players.indexOf(id);if(!can(G,j))return null;const [x,tx,v,spin]=bwGus({up:G.up[j]});return{type:'throw',k:G.r[j].length,x,tx,v,spin,seed:Math.floor(Math.random()*1e9),wait:1500+Math.random()*1500}};
  const lane=(j,p)=>{const G=T.G;return{w:j,g:G.g,n:G.names[j],c:j,up:p?p.up0:G.up[j],r:p?p.r:G.r[j],last:p||G.last[j]}};
  const pic=(me,tv)=>{const G=T.G,on=G.way=='turn'?tv||netPocketOn?G.turn:me:tv?G.sh?G.sh.j:0:me<0?0:me;return{k:'bowl',key:'b'+G.g,N:G.N,bump:G.bump,can:!tv&&on==me&&me>=0&&!over(G,me)&&(G.way!='turn'||G.turn==me)?1:0,tv:tv?1:0,l:tv&&G.way!='turn'&&G.sh?lane(G.sh.j,G.sh.p):lane(on)}};
  const rows=(me=-1)=>{const G=T.G;return G.players.map((x,j)=>{const n=bwNow(G.r[j],G.N),F=bwCard(G.r[j],G.N)[Math.min(n.f,G.N-1)];return[G.names[j],n.over?'done':`frame ${n.f+1}${F.s.length?' · '+F.s.filter(Boolean).join(' '):''}`,tot(G,j),-tot(G,j),AR_COL[j%18],j==me,j]})};
  T.view=id=>{const G=T.G,host=T.host==id,i=G?G.players.indexOf(id):-1;if(T.phase=='lobby')return{ui:T.lobbyUI(id,[{t:'opt',id:'len',label:'Frames',val:T.o.len,opts:[['3','3'],['5','5'],['10','10']]},{t:'opt',id:'way',label:'Play',val:T.o.way,opts:[['turn','Take turns'],['all','All at once']]},{t:'opt',id:'bump',label:'Bumpers',val:T.o.bump,opts:[['0','Down'],['1','Up']]}])};
    if(i<0&&!(netPocketOn&&T.phase=='play'))return{ui:T.watchUI()};if(T.phase=='final')return{ui:T.finalUI(i,G.score,host)};
    const mine=can(G,i),turnMe=G.way=='turn'&&G.turn==i,ar={t:'ar',k:'bowl',v:pic(i),mine:mine?1:0};
    if(netPocketOn)return{ui:{key:'b'+G.g+(turnMe?'me':''),head:'Bowling',turn:turnMe&&mine,timer:mine?T.ck:null,blocks:[ar,{t:'html',h:`<div class="arch">${rows(i).map(r=>`<span class="${G.way=='turn'&&r[6]==G.turn?'on':''}">${dtEsc(r[0])} <b>${r[2]}</b></span>`).join('')}</div>`}]}};
    if(G.way=='turn'&&!turnMe){const k=(i-G.turn+G.players.length)%G.players.length;return{ui:{key:'w'+G.g+'.'+G.turn,head:'Bowling',blocks:[{t:'msg',h:over(G,i)?'You’re done!':k==1?'You’re up next':`${G.names[G.turn]} is bowling`,p:'Watch the TV'},{t:'html',h:`<div class="pkm">${arTable(rows(i))}</div>`}]}}}
    return{ui:{key:'b'+G.g+(turnMe?'me':''),head:'Bowling',turn:turnMe&&mine,timer:mine?T.ck:null,blocks:[ar]}}};
  T.isBreak=()=>T.phase=='final';
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Bowling</b><span>${G&&T.phase!='final'?`${G.N} frames · `:''}Room ${T.room}</span></div>`+T.banner();if(T.phase=='lobby'){T.paint(h+T.lobbyHtml());return}if(T.phase=='final'){T.paint(h+T.finalHtml(G.names,G.score));return}
    const v=pic(-1,1),j=v.l.w,over_=over(G,j);h+=`<div class="arhd"><b style="color:${AR_COL[j%18]=='#1f4fa8'?'#8fb6ff':AR_COL[j%18]}">${dtEsc(G.names[j])}</b><span>${G.way=='turn'?G.pend[j]?'':'is up':''}</span></div>${T.clockHtml()}${arHtml('bowl',v)}<div class="arsh">${bwCard(v.l.r,G.N).map(f=>`<span><i>${f.s.join(' ')}</i><em>${f.t==null?'':f.t}</em></span>`).join('')}</div>`+arTable(rows().map(r=>{r[5]=r[6]==j;return r}),'','side'+(G.players.length>10?' many':''));T.paint(h);arTV(T.inn,T.now)};
  T.snap=()=>({phase:T.phase,G:T.G,o:T.o});const st=carry&&carry.state;if(st){Object.assign(T.o,st.o);if(st.G){T.G=st.G;T.phase=st.phase;if(T.phase=='play'){const G=T.G;G.pend=G.players.map(()=>null);G.q=[];G.sh=null;G.last=G.players.map(()=>null);G.at=G.players.map(()=>Date.now()+8000);G.g=++T.tok+1000;turn()}}}
  T.push(true);return T}
addPartyGame({id:'bowl',name:'Bowling',icon:'🎳',min:1,players:'1 to 18 · computers can join',blurb:'Your phone throws the ball. Strikes, spares, gutter balls and all.',
  how:['Slide a finger to line up the ball, then swipe at the pins. A faster swipe is a faster ball, and a curved one hooks.','A strike is worth 10 plus your next two balls. A spare is worth 10 plus your next one.','Take turns and watch each other, or bowl all at once, which goes a lot faster with a crowd.','The host picks 3, 5 or 10 frames, and whether the bumpers are up.'],tv:()=>NetBowlTV,phone:()=>netUIPhone('bowl'),wall:['Party & team',.7],phonesOnly:true});
