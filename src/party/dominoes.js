/* ===== The TV: runs the game ===== */
const DOM_NTVN=['Uncle Jed','Granny','Jethro','Elly May','Morticia','Gomez','Lurch','Uncle Fester','Frasier','Niles','Ross','Rachel','Phoebe','Joey','Monica','Chandler','Lucy','Ricky','Ethel','Fred','Aunt Bea','Opie','Barney','Gilligan','The Skipper','Ginger','Mary Ann','Marge','Homer','Kramer','Elaine','George','Sam Malone','Norm','Cliff','Coach','Fonzie','Potsie','Ralph','Alice','Archie','Edith','Lily Munster','Herman','Grandpa Munster','Samantha','Jeannie','Mork','Dwight','Michael Scott','Ron Swanson','Leslie Knope','Sheldon','Penny'];
function NetTV(root,tr,carry){
  const T=netBase(root,tr,carry,'dom','Dominoes','');Object.assign(T,{seats:[null,null,null,null],g:null});
  const now=T.now,alive=T.alive;
  const seatOf=id=>T.seats.findIndex(s=>s&&s.id==id);
  const nm=p=>{const s=T.seats[p];return s?(s.cpu?s.name:(T.cl[s.id]?T.cl[s.id].name:'?')):NSEAT[p]};
  function send(m){T.tr.send(m)}
  function G(f){const o=S;S=T.g;try{return f()}finally{S=o}}
  function later(f,ms){const k=T.tok;setTimeout(()=>{if(k==T.tok)G(f)},ms)}
  T.wrap=G;T.handle=m=>handle(m);
  function handle(m){
    const p=seatOf(m.from),g=T.g;
    if(m.type=='sit'&&m.seat>=0&&m.seat<4){const s=T.seats[m.seat];
      if(!s||s.cpu&&T.phase!='lobby'||(!s.cpu&&!alive(s.id)&&T.phase!='lobby')){ // an open seat, a computer's, or a dropped player's
        if(T.phase=='lobby'&&p>=0)T.seats[p]=null;if(T.phase!='lobby'&&p>=0)return push();T.seats[m.seat]={id:m.from}}}
    if(m.type=='stand'&&T.phase=='lobby'&&p>=0)T.seats[p]=null;
    if(m.type=='start'&&m.from==T.host&&T.phase=='lobby')return startMatch();
    if(m.type=='cpu'&&m.from==T.host&&T.seats[m.seat]&&!T.seats[m.seat].cpu&&!alive(T.seats[m.seat].id)){T.seats[m.seat]=null;T.seats[m.seat]={cpu:true,name:cpuName()};kick()}
    if(m.type=='play'&&g&&g.phase=='play'&&g.turn==p){const l=domLegal(p);if(l.includes(m.id)&&(!g.c||domFits(m.id).includes(m.dir)||(!g.c&&m.dir=='C')))place(p,m.id,g.c?m.dir:'C')}
    if(m.type=='pass'&&g&&g.phase=='play'&&g.turn==p){if(!domLegal(p).length)pass(p)}
    if(m.type=='next'&&g)next();
    if(m.type=='pick'&&g&&g.phase=='draw'&&p>=0)pick(p,m.id);
    if(m.type=='leave'){if(T.phase=='lobby'&&p>=0)T.seats[p]=null;delete T.cl[m.from];if(T.host==m.from)T.host=null}
    push();
  }
  function cpuName(){ // a random TV name not already at the table
    const used=T.seats.filter(Boolean).map(s=>s.name),pool=DOM_NTVN.filter(n=>!used.includes(n));
    return pool[Math.floor(Math.random()*pool.length)]||'Computer'}
  function startMatch(){
    for(let p=0;p<4;p++)if(!T.seats[p])T.seats[p]={cpu:true,name:cpuName()};
    T.phase='play';T.match={wins:[0,0],game:1};newGame();
  }
  function newGame(){ // every game to 150 starts with a fresh draw for the lead
    const g=domNew('dp5');g.target=150;g.seq=[];g.log='';g.ev=0;
    T.g=g;
    if(g.phase=='draw')startDraw(g);
    push();kick();
  }
  function startDraw(g){ // all 28 tiles face down, scattered at odd angles; each player flips one, and the highest total plays first
    const ids=shuffle([...Array(28).keys()]),sp=[];
    ids.forEach((id,k)=>{const c=k%7,r=Math.floor(k/7);sp.push({id,x:340+c*98+Math.random()*30-15,y:232+r*108+Math.random()*20-10,a:Math.floor(Math.random()*360)})});
    g.spread=sp;g.picks=[null,null,null,null];g.drawFor=null;g.log='Everyone flips a tile';
    T.seats.forEach((s,p)=>{if(s&&s.cpu)later(()=>{if(T.g==g&&g.phase=='draw'&&g.picks[p]==null){const free=g.spread.filter(t=>!g.picks.includes(t.id));pick(p,free[Math.floor(Math.random()*free.length)].id)}},1800+p*900+Math.random()*1500)});
  }
  function pick(p,id){const g=T.g;if(!g||g.phase!='draw'||g.picks[p]!=null||g.picks.includes(id)||!g.spread.some(t=>t.id==id))return;
    g.picks[p]=id;g.flipAt=g.flipAt||{};g.flipAt[id]=now();
    if(g.picks.every(x=>x!=null)){const val=t=>{const [a,b]=DOM_DPAIR[t];return (a+b)*10+b};g.drawFor=g.picks.slice();g.lead=g.picks.reduce((w,t,q)=>val(t)>val(g.picks[w])?q:w,0);
      g.log=`${nm(g.lead)} drew highest and plays first`;
      later(()=>{if(T.g==g&&g.phase=='draw'){g.phase='play';g.turn=g.lead;g.must=null;g.spread=null;g.log='';push();kick()}},4500)}
    push()}
  function pop(text,team){const e=document.createElement('div');e.className='npop';e.style.top=(150+56*popL.children.length)+'px';e.innerHTML=`<b style="color:${team<0?'#fff':NCOL[team]}">${text}</b>`;popL.appendChild(e);netTap(['pop',e.outerHTML,2300]);setTimeout(()=>e.remove(),2300)}
  function place(p,id,dir){
    const g=T.g;const h=g.hands[p];h.splice(h.indexOf(id),1);domAddS(g,id,dir);g.seq.push(id);
    g.must=null;g.passes=0;g.lastId=id;g.lastP=p;if(g.pass)g.pass[p]=false;
    const [a,b]=DOM_DPAIR[id];g.log=`${nm(p)} played ${a} | ${b}`;tvSound('play');
    const sm=domSumS(g);if(sm&&sm%5==0){const t=nTeam(p);g.scores[t]+=sm;pop(`+${sm} ${nm(p)}`,t);setTimeout(()=>tvSound('score',sm),180);if(g.scores[t]>=g.target)return endRound(p,'target')}
    if(!h.length)return endRound(p,'domino');
    g.turn=(p+1)%4;push();kick();
  }
  function pass(p){const g=T.g;tvSound('pass');g.passes++;g.pass=g.pass||[];g.pass[p]=true;g.log=`${nm(p)} passed`;pop(`${nm(p)} passes`,-1);
    if(g.passes>=4)return endRound(-1,'blocked');g.turn=(p+1)%4;push();kick()}
  function endRound(w,why){
    const g=T.g;const tp=[0,0];g.hands.forEach((h,p)=>tp[nTeam(p)]+=h.reduce((s,id)=>s+DOM_DPAIR[id][0]+DOM_DPAIR[id][1],0));
    if(why=='blocked')w=g.lastP;const tw=nTeam(w);let pts=why!='target'?Math.round(tp[1-tw]/5)*5:0;g.scores[tw]+=pts;
    g.last={tw,why,tp,pts,w};g.lead=w;
    if(g.scores.some(v=>v>=g.target)){const t=g.scores[0]>=g.target&&g.scores[0]>=g.scores[1]?0:1;T.match.wins[t]++;g.phase=T.match.wins[t]>=2?'match':'game';g.gw=t}
    else g.phase='done';
    const big=g.phase!='done';setTimeout(()=>{tvSound(big?'big':'win');tvConfetti(popL,big?200:110)},350);push();
  }
  function next(){const g=T.g;
    if(g.phase=='done'){g.round++;domDeal(g);g.seq=[];g.log=`${nm(g.lead)} leads`;push();kick()}
    else if(g.phase=='game'){T.match.game++;newGame()}
    else if(g.phase=='match'){T.phase='lobby';T.g=null;T.seats=T.seats.map(s=>s&&s.cpu?null:s);push()}}
  function kick(){
    const g=T.g;if(!g||g.phase!='play')return;const p=g.turn,s=T.seats[p];if(!s||!s.cpu)return;
    const k=g.seq.length+'/'+g.passes+'/'+p;
    later(()=>{if(T.g!=g||g.phase!='play'||g.turn!=p||g.seq.length+'/'+g.passes+'/'+p!=k)return;
      const l=domLegal(p);if(l.length){const b=domBest(p,l);place(p,b.id,g.c?b.dir:'C')}else pass(p)},1500);
  }
  // what each phone gets: only its own hand
  function view(id){
    const p=seatOf(id),g=T.g,v={host:T.host==id,phase:T.phase,seat:p,
      seats:T.seats.map((s,q)=>s?{name:nm(q),cpu:!!s.cpu,drop:!s.cpu&&!alive(s.id),me:s.id==id}:null)};
    if(g){v.g={phase:g.phase,turn:g.turn,scores:g.scores,wins:T.match.wins,game:T.match.game,target:g.target,log:g.log,last:g.last,gw:g.gw,
      played:[...(g.c?[g.c.id]:[]),...['L','R','U','D'].flatMap(d=>g.br[d].map(x=>x.id))],counts:g.hands.map(h=>h.length),sum:domSumS(g)};
      if(p>=0){v.g.hand=g.hands[p].slice();
        if(g.phase=='play'&&g.turn==p){const l=domLegal(p);v.g.legal=l;v.g.fits={};
          for(const t of l){if(!g.c){v.g.fits[t]=[{dir:'C'}];continue}
            v.g.fits[t]=domFits(t).map(d=>{const arm=g.br[d],e=arm.length?arm[arm.length-1]:g.c,o=domOpenS(g).find(x=>x.dir==d);return{dir:d,v:o.v,end:[e.a,e.b]}})}}}
      // the host decides about a player who dropped out while the game waits on them
      const ts=T.seats[g.turn];if(v.host&&g.phase=='play'&&ts&&!ts.cpu&&!alive(ts.id))v.drop={seat:g.turn,name:nm(g.turn)};
      if(g.phase=='draw'&&g.spread){v.g.spread=g.spread;v.g.picks=g.picks;v.g.lead=g.drawFor?g.lead:null}
      if(g.phase!='play')v.g.hands=g.hands;
      if(netPocketOn&&p>=0&&(g.phase=='play'||g.phase=='done'))v.sp=spFor(p);
    }
    return v;
  }
  function spFor(p){const g=T.g,r=q=>(q-p+4)%4,R=a=>[0,1,2,3].map(k=>a[(k+p)%4]),mt=nTeam(p),RT=a=>[a[mt],a[1-mt]];
    return{mode:'dp5',net:1,round:g.round,handNo:g.round,target:g.target,scores:RT(g.scores),hands:[0,1,2,3].map(k=>k?Array(g.hands[(k+p)%4].length).fill(-1):g.hands[p].slice()),
      bone:[],c:g.c,br:g.br,spin:g.spin,pass:R(g.pass||[false,false,false,false]),sc:[],passes:g.passes,pick:null,phase:g.phase,must:g.turn==p?g.must:null,
      lastId:g.lastId==null?-1:g.lastId,lastP:g.lastP==null?null:r(g.lastP),turn:r(g.turn),lead:r(g.lead),persona:[],
      last:g.last?{tw:g.last.tw==mt?0:1,why:g.last.why,tp:RT(g.last.tp),pts:g.last.pts,w:r(g.last.w)}:null,
      names:R([0,1,2,3].map(nm)).map((n,k)=>k?n:'You'),room:T.room,game:T.match.game,wins:RT(T.match.wins),title:'Dominoes'}}
  T.over=()=>!!T.g&&T.phase!='lobby'&&T.g.phase=="match";T.view=view;T.draw=()=>render();const push=f=>T.push(f);
  T.hostPick=()=>{const s=T.seats.find(s=>s&&!s.cpu&&alive(s.id));return s&&s.id};
  const stage=T.stage,inn=T.inn,popL=T.popL;
  const SP=[[490,100],[133,456],[825,623],[1147,264]]; // seats turned around the table: South lower right, West lower left, North upper left, East upper right
  const seatXY=p=>SP[[2,1,0,3][p]];
  function chain(){ // the board: a spinner stays in the middle; ends always show; tiles next to the middle hide when an arm runs out of room
    const g=T.g;if(!g||!g.c)return '';const U=76,G=6,CX=640,CY=360,MK=64;let h='';
    const tile=(e,o,x,y)=>h+=nDom(o.a,o.b,o.o,U,x,y,e.id==g.lastId?'glow':'');
    const mark=(x,y,w,ht,t)=>h+=`<div class="nmark" style="left:${x}px;top:${y}px;width:${w}px;height:${ht}px">${t}</div>`;
    const len=(e,horiz)=>(e.a==e.b?U:2*U)+G;
    if(g.spin||g.br.U.length||g.br.D.length){
      const c=g.c;tile(c,{a:c.a,b:c.b,o:'v'},CX-U/2,CY-U);
      const room={L:CX-U/2-20,R:1280-CX-U/2-20,U:CY-U-12,D:720-CY-U-12};
      for(const d of ['L','R','U','D']){const arm=g.br[d];if(!arm.length)continue;const horiz=d=='L'||d=='R';
        let tot=0,skip=0;const ls=arm.map(e=>len(e,horiz));tot=ls.reduce((a,b)=>a+b,0);
        while(tot>room[d]&&skip<arm.length-1){tot-=ls[skip];skip++;if(skip==1)tot+=MK+G}
        let pos=horiz?(d=='R'?CX+U/2+G:CX-U/2-G):(d=='D'?CY+U+G:CY-U-G);
        if(skip){if(horiz){mark(d=='R'?pos:pos-MK,CY-U/2,MK,U,'… '+skip);pos+=(d=='R'?MK+G:-MK-G)}else{mark(CX-U/2,d=='D'?pos:pos-MK,U,MK,'⋮ '+skip);pos+=(d=='D'?MK+G:-MK-G)}}
        arm.slice(skip).forEach(e=>{const dbl=e.a==e.b,o=horiz?(dbl?'v':'h'):(dbl?'h':'v'),w=o=='h'?2*U:U,ht=o=='h'?U:2*U,
          [a,b]=d=='L'||d=='U'?[e.b,e.a]:[e.a,e.b];
          if(horiz){const x=d=='R'?pos:pos-w;tile(e,{a,b,o},x,CY-ht/2);pos+=(d=='R'?1:-1)*(w+G)}
          else{const y=d=='D'?pos:pos-ht;tile(e,{a,b,o},CX-w/2,y);pos+=(d=='D'?1:-1)*(ht+G)}});
      }
      return h;
    }
    // no spinner: one line, centred; the oldest tiles (in the middle, where play began) hide behind a marker
    const line=[...g.br.L.slice().reverse().map(e=>({e,a:e.b,b:e.a})),{e:g.c,a:g.c.a,b:g.c.b},...g.br.R.map(e=>({e,a:e.a,b:e.b}))];
    const W=e=>(e.a==e.b?U:2*U)+G,max=1280-40,order=g.seq.slice();
    let shown=line.slice(),hidden=0;const total=a=>a.reduce((s,x)=>s+W(x.e),0)+(hidden?126:0);
    while(total(shown)>max&&shown.length>2){const old=order.find(id=>shown.some(x=>x.e.id==id&&x!==shown[0]&&x!==shown[shown.length-1]));if(old==null)break;shown=shown.filter(x=>x.e.id!=old);hidden++;order.splice(order.indexOf(old),1)}
    let x=CX-total(shown)/2;let gapAt=-1;
    if(hidden){const idx=line.findIndex(x=>!shown.includes(x));gapAt=shown.findIndex(s=>line.indexOf(s)>idx)}
    shown.forEach((s,i)=>{if(i==gapAt){mark(x,CY-U/2,120,U,'… '+hidden+' older');x+=126}const dbl=s.a==s.b,o=dbl?'v':'h',w=dbl?U:2*U,ht=dbl?2*U:U;tile(s.e,{a:s.a,b:s.b,o},x,CY-ht/2);x+=w+G});
    return h;
  }
  function render(){
    const g=T.g;let h='';
    const wr=Object.keys(T.cl).filter(id=>alive(id)&&seatOf(id)<0).map(id=>T.cl[id].name);
    h+=`<div class="ntitle"><b>Dominoes</b><span>${g?`Game ${T.match.game} of 3 · to 150 · `:''}Room ${T.room}</span>${g&&wr.length?`<span class="nwr2">Waiting room: ${wr.join(', ')}</span>`:''}</div>`;
    h+=T.banner();
    if(T.phase=='lobby'){
      h+=`<div class="nlob"><div class="nlobL"><h1>Dominoes</h1>${T.qrBlock()}
        <div class="nwr"><span>Waiting room</span><b>${wr.length?wr.join(', '):'nobody yet'}</b></div></div><div class="nlobR">`+
        [2,1,3,0].map(p=>{const s=T.seats[p];return `<div class="nls s${p}${s?'':' open'}"><b>${s?nm(p):'Open seat'}</b><span>${NSEAT[p]}${s&&T.host==s.id?' · host':''}${s?'':' · computer if empty'}</span></div>`}).join('')+
        `<div class="nlt">Partners sit across</div></div></div><p class="nlobF">The host (first to join) presses <b>Start</b> on their phone.</p>`;
      T.paint(h);return;
    }
    h+=`<div class="nsc t1"><div class="nsh"><i style="background:${NCOL[1]}"></i>${NTEAM[1]} <b style="color:${NCOL[1]}">${g.scores[1]}</b><em>${'★'.repeat(T.match.wins[1])}</em></div><div class="nxs">${nXs(Math.min(g.scores[1],g.target),NCOL[1])}</div></div>`;
    h+=`<div class="nsc t0"><div class="nsh"><i style="background:${NCOL[0]}"></i>${NTEAM[0]} <b style="color:${NCOL[0]}">${g.scores[0]}</b><em>${'★'.repeat(T.match.wins[0])}</em></div><div class="nxs">${nXs(Math.min(g.scores[0],g.target),NCOL[0])}</div></div>`;
    for(let p=0;p<4;p++){const [x,y]=seatXY(p),s=T.seats[p],on=g.phase=='play'&&g.turn==p,drop=s&&!s.cpu&&!alive(s.id),n=g.hands[p].length;
      const reveal=g.phase=='done'||g.phase=='game'||g.phase=='match',left=reveal?g.hands[p].reduce((t,id)=>t+DOM_DPAIR[id][0]+DOM_DPAIR[id][1],0):0;
      const pos=['right:28px;bottom:20px','left:28px;bottom:156px','left:32px;top:112px','right:28px;top:156px'][p]; // corners, turned around the table: North upper left, East upper right, South lower right, West lower left
      h+=`<div class="nseat ${p==0||p==3?'r':'l'}${on?' on':''}${reveal?' open':''}" style="${pos};--tc:${NCOL[nTeam(p)]}"><div><b>${nm(p)}</b> <span>· ${n}${s&&s.cpu?' · computer':''}${drop?' · waiting…':''}${g.pass&&g.pass[p]&&!on?' · passed':''}${reveal&&n?' · '+left+' pips':''}</span></div>`+
        (g.phase=='draw'?'':reveal?`<div class="nrev">${g.hands[p].map(id=>nDom(DOM_DPAIR[id][0],DOM_DPAIR[id][1],'v',34,0,0,'',';position:relative')).join('')||'<em>out!</em>'}</div>`:`<div class="nbk">${'<i></i>'.repeat(n)}</div>`)+`</div>`}
    if(g.phase!='draw')h+=chain();
    h+=`<div class="ninfo">${g.c?`<span>Ends total <b>${domSumS(g)}</b></span>`:''}${g.log?`<span class="nlog">${g.log}</span>`:''}</div>`;
    if(g.phase=='draw'&&g.spread){h+=`<div class="ndrawT">${g.drawFor?`<b>${nm(g.lead)}</b> drew highest and plays first`:'Draw for the lead: everyone flips a tile on their phone'}</div>`;
      for(const t of g.spread){const q=g.picks.indexOf(t.id);
        if(q<0)h+=`<div class="dom v bk" style="--s:40px;width:40px;height:80px;left:${t.x}px;top:${t.y}px;transform:rotate(${t.a}deg)"><div class="hf"></div><div class="hf"></div></div>`;
        else{const [a,b]=DOM_DPAIR[t.id],fresh=now()-(g.flipAt[t.id]||0)<900,win=g.drawFor&&g.lead==q;
          h+=`<div class="nflip${fresh?' new':''}${win?' win':''}" style="left:${t.x}px;top:${t.y}px;--tc:${NCOL[nTeam(q)]}">${nDom(a,b,'v',44,0,0,'',';position:relative')}<span>${nm(q)}</span></div>`}}}
    if(g.phase=='done'||g.phase=='game'||g.phase=='match'){const l=g.last;
      h+=`<div class="nover"><h2>${g.phase=='match'?NTEAM[g.gw]+' win the set!':g.phase=='game'?NTEAM[g.gw]+' win game '+T.match.game:NTEAM[l.tw]+' win the round'}</h2>
        <p>${l.why=='domino'?nm(l.w)+' played the last tile.':l.why=='blocked'?nm(l.w)+' blocked the board.':NTEAM[l.tw]+' reached '+g.target+'.'}${l.pts?` ${NTEAM[l.tw]} score ${l.pts} for the other side’s pips.`:''}</p>
        <p>${NTEAM[0]} ${g.scores[0]} · ${NTEAM[1]} ${g.scores[1]}</p><p class="nsmall">Anyone can tap ${g.phase=='match'?'New set':'Next'} on their phone.</p></div>`}
    T.paint(h);
  }
  // saving and picking the table back up after the TV reloads
  T.snap=()=>({seats:T.seats,match:T.match,phase:T.phase,g:T.g});
  const st=carry&&carry.state;
  if(st&&st.g){Object.assign(T,{seats:st.seats,match:st.match,phase:st.phase,g:st.g});const g=T.g;
    if(g.phase=='draw'&&g.picks){if(g.picks.every(x=>x!=null)){g.phase='play';g.turn=g.lead;g.spread=null;g.log=''}else T.seats.forEach((s,p)=>{if(s&&s.cpu&&g.picks[p]==null)later(()=>{if(T.g==g&&g.phase=='draw'&&g.picks[p]==null){const free=g.spread.filter(t=>!g.picks.includes(t.id));pick(p,free[Math.floor(Math.random()*free.length)].id)}},1500+p*700)})}
    setTimeout(()=>G(kick),1500)}
  push();return T;
}

/* ===== A phone: your hand and your choices ===== */
function NetPhone(root,tr,id,getName,room){
  const P={root,tr,id,getName,v:null,sel:null,chart:false,lastTurn:false,drag:null,room:room||null};
  const slotKey='netSlots';
  let slots=(()=>{try{return JSON.parse(localStorage.getItem(slotKey+id))||[]}catch(e){return[]}})();
  const keepSlots=()=>{try{localStorage.setItem(slotKey+id,JSON.stringify(slots))}catch(e){}};
  const send=m=>P.send(m);
  netPhoneBase(P,'dom',m=>{const k=JSON.stringify(m);if(k==P.vk)return;P.vk=k;P.v=m;
    if(m.sp&&P.seats().length<2)return netCardsShow(P,m.sp);if(netCards.on)netCardsHide();
    const g=m.g,my=g&&g.phase=='play'&&g.turn==m.seat&&m.seat>=0;
    if(my&&!P.lastTurn){try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}P.lastTurn=my;
    if(g&&g.hand){ // keep your own arrangement: tiles stay in the spots you put them; new ones fill the first empty spot
      slots=slots.map(t=>g.hand.includes(t)?t:null);while(slots.length<9)slots.push(null);
      for(const t of g.hand)if(!slots.includes(t)){const k=slots.indexOf(null);if(k>=0)slots[k]=t;else slots.push(t)}keepSlots()}
    if(P.sel!=null&&!(g&&g.legal&&g.legal.includes(P.sel)))P.sel=null;
    render()});
  function legalSet(){const g=P.v&&P.v.g;return new Set(g&&g.legal||[])}
  function render(){const inp=root.querySelector('#nmIn'),typing=inp&&document.activeElement===inp?{v:inp.value,s:inp.selectionStart}:null;draw();if(typing){const n=root.querySelector('#nmIn');if(n){n.value=typing.v;n.focus();try{n.setSelectionRange(typing.s,typing.s)}catch(e){}}}}
  function draw(){
    const v=P.v;if(!v){root.innerHTML='<div class="nph"><p class="nwait">Finding the TV table…</p></div>';return}
    const g=v.g,me=v.seat,W=(root.clientWidth||390)/netZ(),H=(root.clientHeight||844)/netZ();let h='';
    const top=`<div class="nphT"><span><i style="color:${me>=0?NCOL[nTeam(me)]:'#fff'}">●</i> ${getName()}${me>=0?' · '+NSEAT[me]:''}${v.host?' · host':''}</span>${g?`<span><b style="color:${NCOL[0]}">${g.scores[0]}</b> · <b style="color:${NCOL[1]}">${g.scores[1]}</b> · game ${g.game}</span>`:`<span>Room ${v.room}</span>`}</div>`;
    if(v.phase=='lobby'||me<0){
      h+=top+`<div class="ncard"><label for="nmIn"><b>Your name${v.host?' · you’re the host':''}</b></label><div class="nname"><input id="nmIn" maxlength="16" value="${getName().replace(/"/g,'&quot;')}" autocomplete="off"><button data-a="rename">Save</button></div><button class="nkid${D.set.netKid?' on':''}" data-a="kid">${D.set.netKid?'🧒 Kid mode is on: more time, easier spelling':'🧒 I’m a kid'}</button>
        </div>${v.host&&v.phase=='lobby'?netChooser('dom'):''}<div class="ncard ncard2">
        <small>${v.phase=='lobby'?'Seats for this game (partners sit across)':'A game is going. Take a computer’s seat or one whose player dropped out.'}</small>
        <div class="nseats">${[null,2,null,1,'t',3,null,0,null].map(p=>p===null?'<div></div>':p=='t'?'<div class="ntab"></div>':(()=>{const s=v.seats[p],free=!s||(v.phase!='lobby'&&(s.cpu||s.drop));
          return `<button data-sit="${p}" class="${s&&s.me?'me':free?'free':''}"${!free&&!(s&&s.me)?' disabled':''}>${NSEAT[p]}<small>${s?(s.me?'You':s.name+(s.drop?' (dropped)':s.cpu?' (computer)':'')):'Open'}</small></button>`})()).join('')}</div></div>`;
      if(v.phase=='lobby')h+=`<div class="nrow">${me>=0?'<button class="ghost" data-a="stand">Stand up</button>':''}${v.host?'<button class="gold" data-a="start">Start the game</button>':''}</div>
        <p class="nnote">${v.host?'You’re the host. ':''}Stand up to go back and pick another seat.${v.host?'':' The host starts the game.'}</p>`;
      else if(v.host)h+=`<button class="nend" data-a="endgame">End game · back to the game list</button>`;
      h+=`<button class="nleave" data-a="leave">Leave the table</button>`;
      root.innerHTML=`<div class="nph">${h}</div>`;return;
    }
    const my=g.phase=='play'&&g.turn==me,legal=legalSet(),tn=v.seats[g.turn]?v.seats[g.turn].name:'';
    let st='';
    if(g.phase=='draw'){const mine=g.picks&&g.picks[me];
      st=mine!=null?`<h2>You drew ${DOM_DPAIR[mine][0]} | ${DOM_DPAIR[mine][1]}</h2><span>${g.lead!=null?(g.lead==me?'You play first!':v.seats[g.lead].name+' plays first'):'Watch the TV'}</span>`:`<h2 class="gold">Flip a tile</h2><span>Tap any face-down<br>tile to draw for the lead</span>`;
      h+=top+`<div class="nstat${mine==null?' on':''}">${st}</div>`;
      // the same scatter as the TV, stretched to fill the phone so every tile is easy to tap
      const mh=Math.max(300,Math.min(H-300,520)),kx=(W-40-60)/630,ky=(mh-70)/350,sz=18;
      h+=`<div class="nmap" style="height:${mh}px">${(g.spread||[]).map(t=>{const q=g.picks.indexOf(t.id),x=10+(t.x-323)*kx,y=12+(t.y-220)*ky;
        if(q<0)return `<button class="ntile" data-pick="${t.id}" aria-label="Face-down tile" style="left:${x}px;top:${y}px"${mine!=null?' disabled':''}><i class="dom v bk" style="--s:${sz}px;width:${sz}px;height:${2*sz}px;transform:rotate(${t.a}deg)"></i></button>`;
        const [a,b]=DOM_DPAIR[t.id];return `<div class="nmini" style="left:${x+12}px;top:${y}px;--tc:${NCOL[nTeam(q)]}">${nDom(a,b,'v',sz,0,0,'',';position:relative')}<span>${v.seats[q].name}</span></div>`}).join('')}</div>`;
      if(mine==null)h+=`<button class="ghost" data-a="lucky">Pick one for me</button>`;
      root.innerHTML=`<div class="nph">${h}</div>`;return}
    else if(g.phase=='play'&&my)st=legal.size?`<h2 class="gold">Your turn</h2><span>Tap a bright tile<br><em>dim ones don’t fit</em></span>`:`<h2 class="gold">Nothing fits</h2><button class="gold" data-a="pass">Pass</button>`;
    else if(g.phase=='play')st=`<h2>${tn} is playing…</h2><span>Drag tiles to arrange</span>`;
    else st=`<h2>${g.phase=='match'?'Set over':g.phase=='game'?'Game over':'Round over'}</h2>${v.look?'<p class="nnote">Look at the TV!</p>':`<button class="gold" data-a="next">${g.phase=='match'?'New set':g.phase=='game'?'Next game':'Next'}</button>`}${v.fin?'<button data-a="endgame">All games</button>':v.host?`<button class="nend" data-a="endgame">End game · back to the game list</button>`:''}`;
    h+=top+`<div class="nstat${my?' on':''}">${st}</div>`;
    // nine spots for your tiles, as big as they fit
    const availH=H-24*2-20-16-70-16-60-16-12,colW=(W-40-2*14)/3,sz=Math.max(24,Math.floor(Math.min(colW*.86,(availH/3-14)/2)));
    h+=`<div class="nhand" style="grid-template-columns:repeat(3,${colW}px)">`+slots.slice(0,9).map((t,k)=>{
      if(t==null)return `<div class="nslot" data-slot="${k}" style="height:${2*sz}px;width:${sz}px"></div>`;
      const [a,b]=DOM_DPAIR[t],dim=g.phase=='play'&&my&&!legal.has(t);
      return `<div class="nslot full" data-slot="${k}" style="height:${2*sz}px;width:${sz}px">${nDom(a,b,'v',sz,0,P.sel==t?-10:0,(dim?'dim':'')+(P.sel==t?' glow':''),';position:absolute').replace('class="dom','data-t="'+t+'" class="dom')}</div>`}).join('')+`</div>`;
    h+=`<div class="nrow nbtm"><button class="hold" data-hold="1">Hold to see played dominoes</button><button data-a="hint">Hint</button><button data-a="menu">Menu</button></div>`;
    // confirm where to play the tile you picked
    if(P.sel!=null&&g.fits&&g.fits[P.sel]){const [a,b]=DOM_DPAIR[P.sel],f=g.fits[P.sel];
      h+=`<div class="nshade"></div><div class="nsheet"><h2>Play your ${a} | ${b}</h2><div class="nbig">${nDom(a,b,'h',Math.min(80,Math.floor(W/5)),0,0,'glow',';position:relative')}</div>
        ${(()=>{const btn=x=>x.dir=='C'?`<button class="gold" data-play="C">Lead with it</button>`:`<button class="gold" data-play="${x.dir}"><span>${x.dir=='L'?'← ':x.dir=='U'?'↑ ':x.dir=='D'?'↓ ':''}On the ${x.v}${x.dir=='R'?' →':''}</span>${nDom(x.end[0],x.end[1],'h',20,0,0,'',';position:relative')}</button>`,by=d=>f.find(x=>x.dir==d);
          if(by('C'))return `<div class="nrow">${btn(by('C'))}</div>`;
          return (by('U')?`<div class="nrow nmid">${btn(by('U'))}</div>`:'')+((by('L')||by('R'))?`<div class="nrow">${by('L')?btn(by('L')):'<span class="nsp"></span>'}${by('R')?btn(by('R')):'<span class="nsp"></span>'}</div>`:'')+(by('D')?`<div class="nrow nmid">${btn(by('D'))}</div>`:'')})()}
        <p class="nnote">Pressing it plays the tile. There’s no undo.</p><button class="ghost" data-a="unsel">Pick a different tile</button></div>`}
    if(v.drop)h+=`<div class="nshade"></div><div class="nsheet white"><h2>${v.drop.name}’s phone dropped out</h2><p>The game waits for ${v.drop.name} to come back, or for someone else to take the ${NSEAT[v.drop.seat]} seat. Either one closes this and play goes on.</p><button class="green" data-cpu="${v.drop.seat}">Let a computer play ${v.drop.name}’s seat</button></div>`;
    if(P.chart)h+=chartHtml(W,H,g);
    if(P.menu)h+=`<div class="nshade"></div><div class="nsheet"><h2>Menu</h2><button class="ghost" data-a="leave">Leave the table</button><button class="gold" data-a="menu">Close</button></div>`;
    root.innerHTML=`<div class="nph">${h}</div>`;
  }
  function chartHtml(W,H,g){ // every tile, in the regular game's triangle: dark = played, yellow = yours, an L of color for each number 1–5
    const land=W>H,played=new Set(g.played),mine=new Set(g.hand||[]);
    const aw=W-24,ah=H-120,u=Math.floor(land?Math.min((aw/7-6)/2,ah/7-6):Math.min(aw/7-6,(ah/7-6)/2)); // u: half a domino
    const tw=land?2*u:u,th=land?u:2*u,gx=land?2*u+6:u+6,gy=land?u+6:2*u+6;
    let tiles='',lines='';const LC=['','#ff5a4e','#3d8bff','#6fd16a','#c86bff','#ffd23f'];
    for(let r=0;r<7;r++)for(let c=r;c<7;c++){const id=DOM_DPAIR.findIndex(p=>p[0]==r&&p[1]==c);
      tiles+=nDom(r,c,land?'h':'v',u,c*gx,r*gy,played.has(id)?'pl':mine.has(id)?'mi':'',';position:absolute')}
    for(let k=1;k<=5;k++){const x=k*gx-3,yb=k*gy+th+2,xe=6*gx+tw;lines+=`<polyline points="${x},0 ${x},${yb} ${xe},${yb}" fill="none" stroke="${LC[k]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`}
    const bw=6*gx+tw+4,bh=6*gy+th+6;
    return `<div class="nchart"><div class="nphT"><b>Played dominoes</b><span>dark played · <em style="color:#ffd75e">yellow yours</em></span></div><div class="nchb" style="width:${bw}px;height:${bh}px">${tiles}<svg width="${bw}" height="${bh}" aria-hidden="true">${lines}</svg></div><div class="nlet">Let go to see your tiles</div></div>`;
  }
  // taps, drags and the hold button
  root.addEventListener('click',e=>{if(P.dead)return;const b=e.target.closest('button');if(!b)return;const v=P.v;
    if(b.dataset.game){if(b.dataset.game!='dom')send({type:'game',game:b.dataset.game});return}
    if(b.dataset.sit!=null)return send({type:'sit',seat:+b.dataset.sit});
    const a=b.dataset.a;
    if(a=='stand')return send({type:'stand'});
    if(a=='kid'){D.set.netKid=!D.set.netKid;save(false);P.send({type:'ping',kid:D.set.netKid?1:0});b.classList.toggle('on',!!D.set.netKid);b.textContent=D.set.netKid?'🧒 Kid mode is on: more time, easier spelling':'🧒 I’m a kid';return toast(D.set.netKid?'Kid mode on: more time, and close spelling counts':'Kid mode off')}
    if(a=='rename'){const n=(root.querySelector('#nmIn').value||'').trim().slice(0,16);if(!n)return toast('Type a name first');P.setName&&P.setName(n);P.vk='';send({type:'ping'});render();return toast('Name saved')}
    if(b.dataset.pick!=null)return send({type:'pick',id:+b.dataset.pick});
    if(a=='lucky'){const g=v.g,free=(g.spread||[]).filter(t=>!g.picks.includes(t.id));if(free.length)send({type:'pick',id:free[Math.floor(Math.random()*free.length)].id});return}if(a=='start')return send({type:'start'});if(a=='pass')return send({type:'pass'});if(a=='endgame'&&!v.fin&&!confirm('End this game for everyone and go back to the game list?'))return;if(a=='next'||a=='endgame')return send({type:a});
    if(a=='leave'){send({type:'leave'});P.menu=false;return P.onLeave&&P.onLeave()}
    if(a=='menu'){P.menu=!P.menu;return render()}
    if(a=='unsel'){P.sel=null;return render()}
    if(a=='hint'){const g=v&&v.g;if(!g||!g.legal||!g.legal.length)return toast('Wait for your turn');P.sel=g.legal[0];return render()}
    if(b.dataset.play){const t=P.sel;P.sel=null;send({type:'play',id:t,dir:b.dataset.play});return render()}
    if(b.dataset.cpu!=null)return send({type:'cpu',seat:+b.dataset.cpu});
  });
  root.addEventListener('pointerdown',e=>{if(P.dead)return;
    const hb=e.target.closest('[data-hold]');if(hb){e.preventDefault();P.chart=true;render();const up=()=>{P.chart=false;render();removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};addEventListener('pointerup',up);addEventListener('pointercancel',up);return}
    const t=e.target.closest('.nslot.full .dom');if(!t)return;const id=+t.dataset.t,from=+t.parentNode.dataset.slot;
    P.drag={id,from,x:e.clientX,y:e.clientY,moved:false,el:null};
    const mv=ev=>{const d=P.drag;if(!d)return;if(!d.moved&&Math.hypot(ev.clientX-d.x,ev.clientY-d.y)>8){d.moved=true;d.el=t.cloneNode(true);d.el.classList.add('ndrag');document.body.appendChild(d.el);t.style.opacity=.3}
      if(d.moved){const r=t.getBoundingClientRect();d.el.style.cssText+=`;position:fixed;left:${ev.clientX-r.width/2}px;top:${ev.clientY-r.height/2}px;transform:rotate(-6deg);z-index:999;pointer-events:none`}};
    const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);const d=P.drag;P.drag=null;if(!d)return;
      if(d.moved){d.el.remove();const s=document.elementFromPoint(ev.clientX,ev.clientY),sl=s&&s.closest('[data-slot]');
        if(sl&&root.contains(sl)){const to=+sl.dataset.slot;[slots[to],slots[d.from]]=[slots[d.from],slots[to]];keepSlots()}render();return}
      const g=P.v&&P.v.g;if(g&&g.legal&&g.legal.includes(id)){P.sel=id;render()}else if(g&&g.phase=='play'&&g.turn==P.v.seat)toast('That tile doesn’t fit an open end')};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);
  });
  P.ro=new ResizeObserver(()=>render());P.ro.observe(root);
  P.halt=()=>{P.dead=true;clearInterval(P.ping);P.ro.disconnect()};
  P.stop=()=>{P.halt();P.tr.close&&P.tr.close()};
  render();return P;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'dom',name:'Dominoes',icon:'<svg viewBox="0 0 40 40"><rect x="11" y="2" width="18" height="36" rx="4" fill="#fff8e8" stroke="#16181d" stroke-width="2"/><path d="M13 20h14" stroke="#16181d" stroke-width="2"/><g fill="#16181d"><circle cx="16" cy="8" r="2"/><circle cx="24" cy="14" r="2"/><circle cx="20" cy="11" r="2"/><circle cx="16" cy="26" r="2"/><circle cx="24" cy="26" r="2"/><circle cx="16" cy="33" r="2"/><circle cx="24" cy="33" r="2"/></g></svg>',min:1,players:'1–4 · computers fill in',
    blurb:'Partners dominoes on the TV. Your tiles stay secret on your phone.',opts:'Partners block or All Fives',
    how:['Pick a seat at the table. North & South play East & West.','Your tiles are on your phone. Tap a bright tile to play it; dim ones don’t fit.','Can’t play? Pass. The first team to go out (or block with the fewest pips) scores.','In All Fives, make the ends add up to a multiple of 5 for bonus points.'],tv:()=>NetTV,phone:()=>NetPhone,
    wall:['Tiles & more',0],phonesOnly:true});
