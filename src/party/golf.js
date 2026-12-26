/* ===== Mini Golf at Game Night: everybody plays the same hole at the same time, on their own phone, and all the balls are on the TV =====
   A phone says when it hits (from where, which way, how hard, and how far along the hole's clock was) and where the ball stopped. Balls don't bump into each other. */
AR_KIND.golf={ptr:gfPtr,
  // v: hole i, when it began (t0), my ball (b), the others (o: [name, color, {x,y,n,st,k}, last shot])
  feed(I,v){const key=v.i+'@'+v.t0;if(I.hole!=key){I.hole=key;I.k=-1;I.q={};I.acc=0;Object.assign(S,{mode:'f1',phase:'play',card:[],hold:0,balls:[],noMe:v.me<0,col:v.me<0?null:AR_COL[v.me%18],tags:v.tv?17:v.o&&v.o.length?12:0});gfHole(S.G,v.i);gfAim=null;acFx=[];S.G.t=Math.max(0,(I.now()-v.t0)/1000);
      S.net=(a,p)=>{const G=S.G,m={type:'shot',h:I.v.h,x:G.x,y:G.y,a,p,n:G.n,t:G.t};if(gfHit(G,a,p)){I.k=(I.k<0?0:I.k)+1;I.send(Object.assign(m,{k:I.k}));gfFx(G)}}}
    const b=v.b,G=S.G;if(b&&(b.k>I.k||(b.st=='up'||b.st=='in')&&G.st!='roll'&&G.st!=b.st)){I.k=b.k;Object.assign(G,{x:b.x,y:b.y,n:b.n,st:b.st,vx:0,vy:0,fx:b.x,fy:b.y,ev:[]})}
    for(const [nm,c,p,sh] of v.o||[]){const q=I.q[c]=I.q[c]||{G:{},k:-1};q.nm=nm;q.p=p;if(q.k==-1){gfHole(q.G,v.i);Object.assign(q.G,{x:p.x,y:p.y,n:p.n,st:p.st=='roll'?'rest':p.st});q.k=sh?sh.k-(p.st=='roll'?1:0):0}
      if(sh&&sh.k>q.k){q.k=sh.k;gfHole(q.G,v.i);Object.assign(q.G,{x:sh.x,y:sh.y,n:sh.n,t:sh.t});gfHit(q.G,sh.a,sh.p);q.acc=0}}},
  step(I,dt){const G=S.G,v=I.v,T=Math.max(0,(I.now()-v.t0)/1000);if(G.st=='rest'&&Math.abs(G.t-T)>.12||S.noMe||G.st=='in'||G.st=='up')G.t=T;I.acc=Math.min(.25,I.acc+dt);
    while(I.acc>=AR_STEP){I.acc-=AR_STEP;if(!S.noMe)gfStep(G,AR_STEP)}
    if(!S.noMe)for(const [k] of gfFx(G)){if(k=='in')S.hold=2;if(k=='rest'||k=='in'||k=='up')I.send({type:'stop',h:v.h,x:G.x,y:G.y,n:G.n,st:G.st,k:Math.max(0,I.k)})}
    if(S.hold)S.hold=Math.max(0,S.hold-dt);S.balls=[];
    for(const c in I.q){const q=I.q[c],g=q.G;if(g.st=='roll'){q.acc=Math.min(.4,(q.acc||0)+dt);while(q.acc>=AR_STEP&&g.st=='roll'){q.acc-=AR_STEP;gfStep(g,AR_STEP)}gfFx(g,1)}
      else if(q.p.st!='roll'&&q.p.k>=q.k){if(g.st!='in'&&g.st!='up'){g.x+=(q.p.x-g.x)*Math.min(1,dt*8);g.y+=(q.p.y-g.y)*Math.min(1,dt*8);g.st=q.p.st;g.n=q.p.n}}
      S.balls.push({x:g.x,y:g.y,st:g.st=='up'?'in':g.st,col:AR_COL[c%18],nm:q.nm})}},
  draw(c,g,t){gfDraw(c,g,t)},
  bar(I){const v=I.v,h=GF[v.i],G=S.G,done=G.st=='in'||G.st=='up';return `<b>Hole ${v.h+1}<small>/${v.N}</small></b><span>${h.n}</span><span>Par ${h.par}</span><b>${v.me<0?'':done?`✓ ${G.n}`:G.n?`${G.n} stroke${G.n>1?'s':''}`:'Tee off!'}</b>`}};
/* how far it is to the cup from anywhere on a hole, going around the walls. The computer players use it to pick a shot */
const gfMaps={};
function gfFar(i){if(gfMaps[i])return gfMaps[i];const h=GF[i],K=2,W=40,H=60,d=new Float32Array(W*H).fill(999),ok=(a,b)=>{const x=(a+.5)/K,y=(b+.5)/K;return gfIn(h.out,x,y)&&!(h.inn||[]).some(z=>x>z[0]&&x<z[2]&&y>z[1]&&y<z[3])&&!gfWet(h,x,y)},q=[[Math.floor(h.cup[0]*K),Math.floor(h.cup[1]*K)]];d[q[0][1]*W+q[0][0]]=0;
  while(q.length){const [a,b]=q.shift(),v=d[b*W+a],go=(x,y,n)=>{if(n<d[y*W+x]-1e-3){d[y*W+x]=n;q.push([x,y])}};for(let k=0;k<9;k++){const e=k%3-1,f=(k/3|0)-1;if((e||f)&&a+e>=0&&b+f>=0&&a+e<W&&b+f<H&&ok(a+e,b+f))go(a+e,b+f,v+Math.hypot(e,f)/K)}for(const u of h.tube||[])if(Math.hypot((a+.5)/K-u[2],(b+.5)/K-u[3])<1)go(Math.floor(u[0]*K),Math.floor(u[1]*K),v+1)}
  return gfMaps[i]=(x,y)=>d[Math.floor(y*K)*W+Math.floor(x*K)]}
function gfRun(b,i,s){const G={};gfHole(G,i);Object.assign(G,{x:s.x,y:s.y,n:s.n,t:s.t});gfHit(G,s.a,s.p);let t=0;while(G.st=='roll'&&t<25){gfStep(G,AR_STEP);t+=AR_STEP;G.ev=[]}return{x:G.x,y:G.y,n:G.n,st:G.st=='roll'?'rest':G.st,s:t}}
function gfPlan(b,i,t,tries=18){const far=gfFar(i);let best=null;for(let k=0;k<tries;k++){const s={x:b.x,y:b.y,n:b.n,t,a:Math.random()*6.283,p:.1+Math.random()*.9},r=gfRun(b,i,s),c=r.st=='in'?-9:far(r.x,r.y)+(r.n-b.n-1)*8;if(!best||c<best.c)best={c,s}}
  best.s.a+=(Math.random()-.5)*.07;best.s.p*=1+(Math.random()-.5)*.1;return best.s}
function NetGolfTV(root,tr,carry){const T=netBase(root,tr,carry,'golf','Mini Golf','pty ga');Object.assign(T,{G:null,o:{len:'3'},morph:true,maxP:12});
  netPartyKit(T,1,'Everybody putts at the same time, each on their own phone. Watch all the balls up here. Fewest strokes wins!');T.noBack=()=>true;
  const alive=T.alive,LEN=[['3','3 holes'],['6','6 holes'],['f','Front 9'],['b','Back 9'],['a','All 18']],par=(G,n)=>G.holes.slice(0,n).reduce((a,i)=>a+GF[i].par,0),tot=(G,j)=>G.card[j].reduce((a,c)=>a+c,0),vs=d=>d?(d>0?'+':'−')+Math.abs(d):'even',fin=b=>b.st=='in'||b.st=='up';
  T.handle=m=>{const host=m.from==T.host,G=T.G;if(T.phase=='lobby'){if(!host)return;if(m.type=='opt'&&m.id=='len'&&LEN.some(x=>x[0]==m.val)){T.o.len=m.val;return}
      if(m.type=='start'){const ids=T.players().slice(0,18);if(!ids.length)return;const L=T.o.len,all=[...Array(18).keys()];T.G={players:ids,names:ids.map(x=>T.cl[x].name),holes:L=='f'?all.slice(0,9):L=='b'?all.slice(9):L=='a'?all:[...dtShuf(all.slice(0,9)).slice(0,+L-(+L/3|0)),...dtShuf(all.slice(9)).slice(0,+L/3|0)],h:-1,card:ids.map(()=>[])};tvSound('play');next()}return}
    if(!G)return;const j=G.players.indexOf(m.from);
    if(m.type=='next'&&host&&T.phase=='show')return next();if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(T.phase!='play'||j<0)return;const b=G.B[j];if(m.type=='botshot'&&T.isBot(m.from)){if(b.st!='rest')return;m=Object.assign({type:'shot',h:G.h,k:b.k+1},gfPlan(b,G.holes[G.h],(Date.now()-G.t0)/1000))}if(m.h!=G.h)return;const num=(...l)=>l.every(x=>typeof x=='number'&&isFinite(x));
    if(m.type=='shot'&&!fin(b)&&m.k>b.k&&num(m.x,m.y,m.a,m.p,m.t,m.n)){b.sh={x:m.x,y:m.y,a:m.a,p:m.p,n:m.n,t:m.t,k:m.k};b.k=m.k;b.n=m.n+1;b.st='roll';b.r=gfRun(b,G.holes[G.h],b.sh);b.due=Date.now()+b.r.s*1000+(T.isBot(m.from)?150:2500);return}
    // the phone knows best where its own ball stopped (a train can also push one that's sitting still)
    if(m.type=='stop'&&!fin(b)&&m.k==b.k&&num(m.x,m.y,m.n)&&['rest','in','up'].includes(m.st)){Object.assign(b,{x:m.x,y:m.y,n:Math.max(1,Math.min(GF_TOP,m.n)),st:m.st,due:0});return}};
  function next(){const G=T.G;G.h++;if(G.h>=G.holes.length){T.phase='final';T.clockSet(0);G.end=0;tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}hole()}
  function hole(){const G=T.G,h=GF[G.holes[G.h]];T.phase='play';G.t0=Date.now();G.end=0;G.B=G.players.map(()=>({x:h.tee[0],y:h.tee[1],n:0,st:'rest',k:0}));T.clockSet(60+h.par*12)}
  function show(){const G=T.G,p=GF[G.holes[G.h]].par;T.phase='show';T.clockSet(0);G.up=G.players.map((x,j)=>!fin(G.B[j]));G.players.forEach((x,j)=>{const b=G.B[j];G.card[j].push(fin(b)?b.n:Math.min(GF_TOP,Math.max(b.n,p)+2))});tvSound('score',10)}
  T.iv=setInterval(()=>{const G=T.G,now=Date.now();if(T.dead||T.phase!='play'||!G)return;let ch=false;for(const b of G.B)if(b.st=='roll'&&now>b.due){Object.assign(b,{x:b.r.x,y:b.r.y,n:b.r.n,st:b.r.st,due:0});ch=true}
    if(!G.end&&(G.B.every((b,j)=>fin(b)||!alive(G.players[j])&&b.st!='roll')&&G.B.some(fin)||T.ck&&now>T.ck.end+600))G.end=now+(T.ck&&now>T.ck.end?0:2300);if(G.end&&now>=G.end){show();ch=true}if(ch)T.wrap(()=>T.push())},200);T.onPause=()=>clearInterval(T.iv);
  T.bot=id=>{const G=T.G;if(!G||T.phase!='play'||G.end)return null;const j=G.players.indexOf(id);return j<0||G.B[j].st!='rest'?null:{type:'botshot',wait:1800+Math.random()*3500}};
  const shown=(G,j,tv)=>{const b=G.B[j];return[G.names[j],j,{x:b.x,y:b.y,n:b.n,st:b.st,k:b.k},b.sh||null]};
  const pic=(me,tv)=>{const G=T.G;return{k:'golf',key:'g'+T.tok,h:G.h,N:G.holes.length,i:G.holes[G.h],t0:G.t0,me,tv:tv?1:0,b:me>=0?{x:G.B[me].x,y:G.B[me].y,n:G.B[me].n,st:G.B[me].st=='roll'?'rest':G.B[me].st,k:G.B[me].k}:null,o:tv||netPocketOn?G.players.map((x,j)=>j).filter(j=>j!=me).map(j=>shown(G,j)):[]}};
  const rows=(me=-1)=>{const G=T.G,n=G.card[0].length;return G.players.map((x,j)=>{const t=tot(G,j),c=G.card[j][n-1],p=n?GF[G.holes[n-1]].par:0;return[G.names[j],T.phase=='final'||c==null?vs(t-par(G,n)):`${G.up&&G.up[j]?'time’s up':gfCall(c,p,0)} · ${c}`,t,t,AR_COL[j%18],j==me]}).sort((a,b)=>a[3]-b[3])};
  T.view=id=>{const G=T.G,host=T.host==id,i=G?G.players.indexOf(id):-1;if(T.phase=='lobby')return{ui:T.lobbyUI(id,[{t:'opt',id:'len',label:'Course',val:T.o.len,opts:LEN}])};
    if(i<0&&(T.phase!='play'||!netPocketOn))return{ui:T.watchUI()};if(T.phase=='play')return{ui:{key:'g'+T.tok+'.'+G.h,head:'Mini Golf',timer:T.ck,blocks:[{t:'ar',k:'golf',v:pic(i),mine:i>=0&&!fin(G.B[i])?1:0}]}};
    if(T.phase=='show'){const c=G.card[i][G.h],h=GF[G.holes[G.h]],last=G.h==G.holes.length-1,t=tot(G,i)-par(G,G.h+1);return{ui:{key:'show'+G.h,head:`Hole ${G.h+1} of ${G.holes.length}`,blocks:[{t:'msg',h:G.up[i]?'Time’s up!':gfCall(c,h.par,G.B[i].st=='up'),p:`${c} on a par ${h.par}. ${t?`You’re ${Math.abs(t)} ${t>0?'over':'under'} par`:'You’re even with par'} so far.`},host?{t:'btn',a:'next',label:last?'Final scores':'Next hole',gold:1}:{t:'note',p:'The host can start the next hole.'}]}}}
    const s=G.players.map((x,j)=>tot(G,j)),pl=1+s.filter(x=>x<s[i]).length;return{ui:{key:'final',head:'Mini Golf',blocks:[{t:'msg',h:G.players.length<2?'Nice round!':pl==1?'🏆 You won!':'You came in '+(['','1st','2nd','3rd'][pl]||pl+'th'),p:`${s[i]} strokes, ${vs(s[i]-par(G,99))}${s[i]==par(G,99)?' with par':''}`},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}}};
  T.mid=i=>T.phase=='show'||T.phase=='final'?arTable(rows(i),T.phase=='final'?'Final scores':'Scores so far'):'';
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Mini Golf</b><span>${G&&T.phase!='final'?`Hole ${G.h+1} of ${G.holes.length} · `:''}Room ${T.room}</span></div>`+T.banner();if(T.phase=='lobby'){T.paint(h+T.lobbyHtml());return}
    if(T.phase=='play'){const H=GF[G.holes[G.h]];h+=`<div class="arhd"><b>${H.n}</b><span>Par ${H.par}</span></div>${T.clockHtml()}${arHtml('golf',pic(-1,1))}`+arTable(G.players.map((x,j)=>{const b=G.B[j];return[G.names[j],b.st=='in'?gfCall(b.n,H.par):b.st=='up'?'Picked up':!alive(x)?'away':b.n?`${b.n} stroke${b.n>1?'s':''}`:'teeing off',G.h?tot(G,j):'',0,AR_COL[j%18]]}),'','side'+(G.players.length>10?' many':''))}
    else{const r=rows();h+=`<div class="arres"><h1>${T.phase=='final'?r.length>1&&r[0][3]==r[1][3]?'It’s a tie!':`🏆 ${dtEsc(r[0][0])} wins!`:GF[G.holes[G.h]].n+' · Par '+GF[G.holes[G.h]].par}</h1>${arTable(r,'',r.length>9?'two':'')}</div>`}
    T.paint(h);if(T.phase=='play')arTV(T.inn,T.now)};
  T.snap=()=>({phase:T.phase,G:T.G,o:T.o});const st=carry&&carry.state;if(st){Object.assign(T.o,st.o);if(st.G){T.G=st.G;T.phase=st.phase;if(T.phase=='play')hole()}}
  T.push(true);return T}
addPartyGame({id:'golf',name:'Mini Golf',icon:'⛳',min:1,players:'1 to 18 · computers can join',blurb:'Everybody putts at once, on windmills, water and a volcano. Fewest strokes wins.',
  how:['The whole hole is on your own phone. Pull back like a slingshot, and let go to putt.','Everyone plays at the same time, and all the balls show on the TV. They don’t bump into each other.','Water costs a stroke. After 8 strokes, or when time runs out, you move on.','The host picks 3, 6, 9 or all 18 holes.'],tv:()=>NetGolfTV,phone:()=>netUIPhone('golf'),wall:['Party & team',.6],phonesOnly:true});
