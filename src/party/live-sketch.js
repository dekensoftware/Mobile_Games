/* ===== Live Sketch: one person draws on their phone, it appears on the TV stroke by stroke ===== */
const LSK={choose:12,draw:75,who:20,reveal:6,piece:10,guess:12,ink:300,pieces:5,rounds:6};
function netTeams(T,ids){const g={};dtShuf(ids.map((x,j)=>j)).forEach(j=>{const k=(T.cl[ids[j]]&&T.cl[ids[j]].via)||ids[j];(g[k]=g[k]||[]).push(j)});
  const t=[[],[]];Object.values(g).sort((a,b)=>b.length-a.length).forEach(x=>{(t[0].length<=t[1].length?t[0]:t[1]).push(...x)});return t}
function skSeg(x,k,i){const p=k.pts;if(k.fill){if(i==0&&p.length>=2)dtFlood(x,Math.round(p[0]),Math.round(p[1]),k.col);return}x.strokeStyle=x.fillStyle=k.col;x.lineWidth=k.sz;x.lineCap=x.lineJoin='round';
  if(i==0){x.beginPath();x.arc(p[0],p[1],k.sz/2,0,7);x.fill();i=2}
  for(;i<p.length;i+=2){x.beginPath();x.moveTo(p[i-2],p[i-1]);x.lineTo(p[i],p[i+1]);x.stroke()}}
/* the drawing board on another house's TV: the same strokes, added as they come */
function skCopy(T){const box=document.createElement('div'),c=document.createElement('canvas'),x=c.getContext('2d');box.className='skcv';c.width=c.height=400;box.appendChild(c);T.stage.insertBefore(box,T.popL);let had=[];const blank=()=>{x.fillStyle='#fff';x.fillRect(0,0,400,400);had=[]};blank();
  return{sk:1,box,draw(o){if(!o)return;box.style.cssText=o.b;c.style.cssText=o.c;c.className=o.k;const L=o.s,same=had.length<=L.length&&had.every((h,i)=>L[i][0]==h[0]&&L[i][4].length>=h[1]);if(!same)blank();
    L.forEach(([id,col,sz,fill,pts],i)=>{const from=had[i]?had[i][1]:0;if(from<pts.length)skSeg(x,{col,sz,fill,pts},from);had[i]=[id,pts.length]})}}}
function NetSketchTV(root,tr,carry){
  const T=netBase(root,tr,carry,'sketch','Live Sketch','pty sk');Object.assign(T,{G:null});T.opts={mode:'loud'};
  netPartyKit(T,2,'One person draws on their phone and it appears here as they draw. Guess out loud, type your guesses, or play in two teams that take turns drawing a little at a time.');
  netImport(T,'words');
  const alive=T.alive,MODES=[['loud','Out loud'],['typed','Typed'],['teams','Teams']],TN=['Blue team','Orange team'],TC=['#5aa9ff','#ff9f43'];
  const minFor=()=>T.opts.mode=='teams'?3:2;
  const DN=t=>T.G.trio?T.G.names[T.G.drawers[t]]+'’s board':TN[t]; // with three players there are no teams: two artists and one guesser
  // ---- the TV's drawing boards: they live outside the redrawn part of the screen, so strokes are never lost ----
  const cvBox=document.createElement('div');cvBox.className='skcv';T.stage.insertBefore(cvBox,T.popL);const cvs={};
  function slot(s){if(!cvs[s]){const c=document.createElement('canvas');c.width=c.height=400;if(s!='W')cvBox.appendChild(c);cvs[s]=c}return cvs[s]} // W: the hidden board with the turn in progress
  function wipe(s){const x=slot(s).getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,400,400)}
  const seg=(s,k,i)=>skSeg(slot(s).getContext('2d'),k,i);
  function repaint(s,cid){wipe(s);(T.G.st[cid]||[]).forEach(k=>seg(s,k,0))}
  const slotOf=cid=>'M';
  function layout(){const G=T.G,on=G&&(T.phase=='draw'||T.phase=='teams'||T.phase=='reveal'),tm=G&&G.mode=='teams';
    cvBox.style.display=on?'block':'none';
    const pos={M:tm?[350,92,560]:[320,96,560],L:[60,150,500],R:[720,150,500]};
    for(const s of ['M','L','R']){const c=slot(s),use=on&&s=='M';c.style.display=use?'block':'none';
      if(use){const [x,y,w]=pos[s];Object.assign(c.style,{left:x+'px',top:y+'px',width:w+'px',height:w+'px'});c.classList.toggle('act',tm&&T.phase=='teams'&&G.step=='piece');c.style.setProperty('--tc',tm&&G.tt!=null?TC[G.tt]:'#ffd75e')}}}
  const shown=()=>{T.mst=JSON.parse(JSON.stringify(T.G.st[T.G.cids[0]]||[]))}; // teams: what the board on the TV shows, which is only the finished turns
  T.mx=()=>{const G=T.G,c=cvs.M;if(!G||!c)return{};if(cvBox.style.display=='none')return{sk:JSON.stringify({b:'display:none',c:'',k:'',s:[]})};const L=G.mode=='teams'?T.mst||[]:G.st[G.cid]||[];
    return{sk:JSON.stringify({b:cvBox.style.cssText,c:c.style.cssText,k:c.className,s:L.map(k=>[k.by+'/'+k.sid,k.col,k.sz,k.fill,k.pts])})}};
  T.onAgain=()=>layout();
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='mode'&&MODES.some(x=>x[0]==m.val)){T.opts.mode=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if(m.type=='ink'||m.type=='undo'||m.type=='clear'){if(m.cid!=G.cid&&!(G.mode=='teams'&&G.cids&&G.cids.includes(m.cid)))return'quiet';
      if(!(G.mode=='teams'?G.drawers[G.tt]==i:i==G.dr))return'quiet';
      const L_=G.st[m.cid]=G.st[m.cid]||[],s=G.mode=='teams'?'W':slotOf(m.cid);
      if(m.type=='ink'&&Array.isArray(m.pts)&&m.pts.length<4000){let k=L_.find(x=>x.sid==m.sid&&x.by==i);const from=k?k.pts.length:0;
        if(!k){k={sid:m.sid,col:/^#[0-9a-f]{6}$/i.test(m.col)?m.col:'#000',sz:Math.min(40,+m.sz||4),pts:[],fill:m.fill?1:0,by:i,turn:G.mode=='teams'?G.piece:0};L_.push(k)}
        k.pts.push(...m.pts.map(v=>Math.max(0,Math.min(400,+v||0))));seg(s,k,from)}
      if(m.type=='undo'){L_.pop();repaint(s,m.cid)}
      if(m.type=='clear'){if(G.mode=='teams'){G.st[m.cid]=L_.filter(k=>k.turn!=G.piece);repaint(s,m.cid)}else{G.st[m.cid]=[];wipe(s)}} // shared board: clear only takes back this turn
      if(G.mode=='teams'){const o=G.players[G.drawers[1-G.tt]],live={type:'live',to:o,kind:T.kind,room:T.room,cid:m.cid}; // the other artist watches it live
        if(m.type=='ink')T.send(Object.assign(live,{by:i,sid:m.sid,col:m.col,sz:m.sz,fill:m.fill?1:0,pts:m.pts}));else{try{T.send(Object.assign(live,{img:slot('W').toDataURL('image/png')}))}catch(e){}}}
      T.autosave();return'quiet'}
    if(G.mode!='teams'){
      if(m.type=='answer'&&T.phase=='choose'&&i==G.dr)return chosen(+(m.vals&&m.vals.w)||0);
      if(m.type=='gotit'&&T.phase=='draw'&&i==G.dr&&G.mode=='loud'){T.phase='who';T.clockSet(LSK.who);const t=G.t;T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='who')endTurn()},LSK.who*1000+1000);return}
      if(m.type=='answer'&&T.phase=='who'&&i==G.dr){const j=parseInt(m.vals&&m.vals.who);if(j>=0&&j<G.players.length&&j!=G.dr){G.score[j]++;G.score[G.dr]++;G.got=[j];G.gain=[[j,1],[G.dr,1]]}endTurn();return}
      if(m.type=='nobody'&&(T.phase=='draw'||T.phase=='who')&&i==G.dr)return endTurn();
      if(m.type=='answer'&&T.phase=='draw'&&G.mode=='typed'&&i!=G.dr&&!G.got.includes(i)){const g=String(m.vals&&m.vals.g||'').trim().slice(0,30);if(!g)return;
        if(dtMatch(g,G.word,null,T.isKid(m.from))){G.got.push(i);const pts=Math.max(1,4-G.got.length);G.score[i]+=pts;G.score[G.dr]++;G.feed.push({t:`✓ ${G.names[i]} got it!`,ok:1});tvSound('score',pts*5);
          if(G.players.every((p,j)=>j==G.dr||G.got.includes(j)||!alive(p)))T.later(endTurn,900)}
        else{T.guessed(G.t,i,g,G.word,Math.max(1,3-G.got.length));G.feed.push({t:`${G.names[i]}: ${g}`});tvSound('pass')}
        G.feed=G.feed.slice(-8);return}}
    else{
      if(m.type=='answer'&&T.phase=='pick'&&G.drawers[0]==i)return teamWord(+(m.vals&&m.vals.w)||0);
      if((m.type=='inkout'||m.type=='piecedone')&&T.phase=='teams'&&G.step=='piece'&&G.drawers[G.tt]==i&&(m.piece==null||m.piece==G.piece))return endPiece();
      // anyone can say it was guessed; the point goes with whoever drew the last turn shown on the TV
      if(m.type=='gotit'&&T.phase=='teams'&&G.lastBy!=null){const a=G.drawers[G.lastBy];if(G.trio){G.score[a]++;G.score[G.gs]++;G.gain=[[a,1],[G.gs,1]]}else G.tscore[G.lastBy]++;G.won=G.lastBy;tvSound('score',20);return teamReveal()}}
    if(m.type=='next'&&T.phase=='reveal')nextTurn();
  };
  netGuesses(T,e=>{const G=T.G;G.score[e.j]+=e.pts;if(e.r==G.t&&T.phase=='reveal'){G.got.push(e.j);G.gain=[...(G.gain||[]),[e.j,e.pts]]}});T.guessOk=e=>e.r==T.G.t&&T.G.got.includes(e.j);
  function start(){const ids=T.players();if(ids.length<minFor())return;
    const mode=T.opts.mode,own=T.got(),G=T.G={mode,W:own&&own.map(x=>x.w),players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0),st:{},t:-1};
    if(mode=='teams'&&ids.length==3){G.trio=1;G.o=dtShuf([0,1,2]);G.tscore=[0,0];G.r=-1}
    else if(mode=='teams'){G.teams=netTeams(T,ids);G.tscore=[0,0];G.rot=[0,0];G.r=-1}
    else{const o=dtShuf(ids.map((x,j)=>j));G.order=ids.length<=3?[...o,...o]:o}
    tvSound('play');(mode=='teams'?nextRound:nextTurn)()}
  // ---- everyone-for-themselves turns ----
  function nextTurn(){const G=T.G;if(G.mode=='teams')return nextRound();G.t++;
    if(G.t>=G.order.length)return fin();
    G.dr=G.order[G.t];G.got=[];G.feed=[];G.gain=null;G.word=null;const w=dtShuf((G.W||DTW).slice()).slice(0,2);G.choices=w;
    T.phase='choose';T.clockSet(LSK.choose);const t=G.t;T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='choose')chosen(0)},LSK.choose*1000+1500)}
  function chosen(k){const G=T.G;G.word=G.choices[k==1?1:0];G.cid=G.t+'-m';G.st[G.cid]=[];wipe('M');
    T.phase='draw';T.clockSet(LSK.draw);tvSound('play');const t=G.t;T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='draw')endTurn()},LSK.draw*1000+1500)}
  function endTurn(){const G=T.G;if(T.phase=='reveal')return;
    if(G.mode=='typed')G.gain=[...G.got.map((j,k)=>[j,Math.max(1,3-k)]),...(G.got.length?[[G.dr,G.got.length]]:[])];
    T.phase='reveal';T.clockSet(0);G.got.length?tvSound('ding'):tvSound('pass');const t=G.t;T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='reveal')nextTurn()},LSK.reveal*1000)}
  // ---- teams: both teams draw the same thing, a little at a time ----
  function nextRound(){const G=T.G;G.r++;if(G.r>=LSK.rounds)return fin();G.t=G.r;
    if(G.trio){G.gs=G.o[G.r%3];G.drawers=G.o.filter(x=>x!=G.gs);if(G.r%2)G.drawers.reverse();G.gain=null}
    else G.drawers=[0,1].map(t=>G.teams[t][G.rot[t]++%G.teams[t].length]);G.won=null;G.word=null;G.choices=dtShuf((G.W||DTW).slice()).slice(0,2);
    G.cids=[G.r+'-s',G.r+'-s'];G.st[G.cids[0]]=[];wipe('M');wipe('W');T.mst=[];T.bg=null;G.lastBy=null;G.shown=0;
    T.phase='pick';T.clockSet(LSK.choose);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='pick')teamWord(0)},LSK.choose*1000+1500)}
  function teamWord(k){const G=T.G;G.word=G.choices[k==1?1:0];G.tt=G.r%2;G.pc=[0,0];G.piece=0;T.phase='teams';piece()}
  // the artists take turns on one picture. The TV shows each turn only once it's finished, so while one artist draws,
  // everyone guesses at what the other one drew last
  function piece(){const G=T.G;
    if(G.pc[0]>=LSK.pieces&&G.pc[1]>=LSK.pieces){G.step='last';T.clockSet(LSK.guess);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='teams'&&G.step=='last'){G.won=-1;teamReveal()}},LSK.guess*1000+800);return}
    G.step='piece';G.piece++;G.pc[G.tt]++;try{T.bg=slot('W').toDataURL('image/png')}catch(e){T.bg=null} // the artist's phone starts from the whole picture so far
    T.clockSet(LSK.piece);tvSound('play');const p=G.piece;T.later(()=>{if(T.G&&T.G.piece==p&&G.step=='piece'&&T.phase=='teams')endPiece()},LSK.piece*1000+800)}
  function endPiece(){const G=T.G;const m=slot('M').getContext('2d');m.drawImage(slot('W'),0,0);shown();G.lastBy=G.tt;G.shown=G.piece;tvSound('splat');
    G.tt=1-G.tt;if(G.pc[G.tt]>=LSK.pieces)G.tt=1-G.tt;piece()}
  function teamReveal(){const G=T.G;shown();try{slot('M').getContext('2d').drawImage(slot('W'),0,0)}catch(e){}T.phase='reveal';T.clockSet(0);if(G.won<0)tvSound('pass');const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='reveal')nextRound()},LSK.reveal*1000+2000)}
  function fin(){T.phase='final';T.clockSet(0);layout();tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250)}
  // ---- each phone's screen ----
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'mode',label:'Play',opts:MODES,val:T.opts.mode}]);const n=T.players().length,mn=minFor();
      u.key='lobby'+T.opts.mode;u.blocks=u.blocks.map(b=>b.a=='start'?{...b,off:n<mn,label:n<mn?`Need ${mn} players to start`:'Start the game'}:b);return{ui:u}}
    if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final'){if(G.mode=='teams'&&!G.trio){const my=G.teams[0].includes(i)?0:1,w=G.tscore[0]==G.tscore[1]?-1:G.tscore[0]>G.tscore[1]?0:1;
      return{ui:{key:'final',head:'Live Sketch',blocks:[{t:'msg',h:w<0?'It’s a tie!':w==my?'🏆 Your team won!':'The '+TN[w]+' won',p:`${TN[0]} ${G.tscore[0]} · ${TN[1]} ${G.tscore[1]}`}]}}}
      return{ui:T.finalUI(i,G.score)}}
    const hd=G.mode=='teams'?`Round ${G.r+1} of ${LSK.rounds}`:`Turn ${G.t+1} of ${G.order.length}`,next={t:'btn',a:'next',label:'Next',gold:0};
    if(G.mode=='teams'){const my=G.trio?(G.gs==i?-1:G.drawers.indexOf(i)):(G.teams[0].includes(i)?0:1),dr=G.trio?my>=0:G.drawers[my]==i,
        an=t=>G.names[G.drawers[t]],act=dr&&G.tt==my&&G.step=='piece',other=dr?an(1-(G.trio?my:my)):'',gn=G.trio?G.names[G.gs]:'';
      const got={t:'btn',a:'gotit',label:G.lastBy!=null?`✓ Somebody got it!`:'Nothing on the TV yet',off:G.lastBy==null};
      const guessing=G.lastBy==null?null:G.trio?gn:'The '+TN[G.lastBy];
      if(T.phase=='pick'){if(G.trio&&my<0)return{ui:{key:'tg'+G.r,head:hd,blocks:[{t:'msg',h:'You’re the guesser!',p:`${an(0)} and ${an(1)} take turns adding to one drawing. Guess what’s on the TV`}]}};
        return{ui:dr&&my==0?{key:'pick'+G.r,k:G.r,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`You and ${an(1)} take turns on the same picture`,h:'Pick a word'},{t:'pick',id:'w',go:1,opts:G.choices.map((w,k)=>[k,w])}]}
          :{key:'wait'+G.r+dr,head:hd,blocks:[{t:'msg',h:dr?'You’re drawing this round!':'Get ready',p:dr?`${an(0)} is picking the word`:`${an(my)} draws for your team`}]}}}
      if(T.phase=='teams'){
        if(dr){const cv={t:'canvas',cid:G.cids[0],lock:!act,ink:act?LSK.ink:0,piece:G.piece,extra:400,bg:act?T.bg:null,fill1:1};
          return{ui:{key:`t${G.r}-${G.piece}-${G.step}-${act}-${G.lastBy}`,buzz:act?1:0,head:hd,timer:T.ck,blocks:[{t:'prompt',small:act?'Your turn: draw a little':G.step=='last'?'All done drawing':`Waiting for ${an(G.tt)} to finish (pick your colors)`,h:G.word},cv,
            ...(act?[{t:'btn',a:'piecedone',label:'Done with this turn'}]:[]),got]}}}
        const mine=G.trio||G.lastBy==my;
        return{ui:{key:`t${G.r}-${G.piece}-${G.step}-${G.lastBy}-g`,head:hd,timer:T.ck,blocks:[{t:'msg',h:G.lastBy==null?`${an(G.tt)} is drawing…`:mine?'What’s on the TV? Shout it out!':`Shh! It’s the ${TN[G.lastBy]}’s guess`,
          p:G.lastBy==null?'The first part shows on the TV when they finish':G.trio?`You and ${an(G.lastBy)} score if you get it. Meanwhile ${an(G.tt)} is adding more`:`The TV shows ${an(G.lastBy)}’s turn, so their team guesses`},got]}}}
      const res=G.won>=0&&G.won!=null?(G.trio?(my<0?'+1 point! You got it':my==G.won?'+1 point! Your turn won it':`${gn} got it on ${an(G.won)}’s turn`):(G.won==my?'Your team got it!':'The '+TN[G.won]+' got it')):'Nobody got it';
      return{ui:{key:'rev'+G.r+'-'+my,head:hd,blocks:[{t:'msg',h:res,p:`It was “${G.word}”`},next]}}}
    const dr=i==G.dr;
    if(T.phase=='choose')return{ui:dr?{key:'ch'+G.t,k:G.t,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Your turn to draw!',h:'Pick a word'},{t:'pick',id:'w',go:1,opts:G.choices.map((w,k)=>[k,w])}]}
      :{key:'chw'+G.t,head:hd,blocks:[{t:'msg',h:`${G.names[G.dr]} is picking a word`,p:'Get ready to guess!'}]}};
    if(T.phase=='draw'){if(dr)return{ui:{key:'dr'+G.t,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Draw',h:G.word},{t:'canvas',cid:G.cid,extra:G.mode=='loud'?420:350},...(G.mode=='loud'?[{t:'btn',a:'gotit',label:'Someone got it!',gold:1}]:[]),{t:'btn',a:'nobody',label:'Give up'}]}};
      if(G.mode=='loud')return{ui:{key:'gl'+G.t,head:hd,timer:T.ck,blocks:[{t:'msg',h:'Guess out loud!',p:`${G.names[G.dr]} is drawing on the TV`}]}};
      if(G.got.includes(i))return{ui:{key:'gg'+G.t,head:hd,timer:T.ck,blocks:[{t:'msg',h:'You got it!',p:'Shh, don’t tell the others'}]}};
      return{ui:{key:'gt'+G.t,k:G.t,again:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`${G.names[G.dr]} is drawing`,h:'What is it?',p:G.word.replace(/[a-z]/gi,'_ ').trim()},{t:'text',id:'g',ph:'Type a guess',max:30},{t:'submit',label:'Guess'},{t:'feed',items:G.feed.slice(-4)}]}}}
    if(T.phase=='who')return{ui:dr?{key:'who'+G.t,k:G.t,head:hd,timer:T.ck,blocks:[{t:'prompt',h:'Who got it?',p:'You both get a point'},{t:'pick',id:'who',go:1,opts:azNames(G.players.map((p,j)=>[j,G.names[j]]).filter(([j])=>j!=G.dr))},{t:'btn',a:'nobody',label:'Never mind'}]}
      :{key:'whow'+G.t,head:hd,blocks:[{t:'msg',h:'Somebody got it!',p:`${G.names[G.dr]} is picking who`}]}};
    const g=G.gain&&G.gain.find(x=>x[0]==i);
    return{ui:{key:'rev'+G.t+host,head:hd,blocks:[{t:'msg',h:g?`+${g[1]} point${g[1]>1?'s':''}!`:G.got.length?'Round over':'Nobody got it',p:`It was “${G.word}”`},next].filter(Boolean)}}};
  // ---- the TV picture ----
  T.draw=()=>{const G=T.G;layout();T.layer('skw',G&&G.mode=='teams'&&T.phase=='teams'&&!G.shown?`<div class="skwait"><b>${escHtml(G.names[G.drawers[G.tt]])}</b> is drawing the first part…<small>It shows here when they finish</small></div>`:'');let h=`<div class="ntitle"><b>Live Sketch</b><span>${G&&T.phase!='final'?(G.mode=='teams'?`Round ${G.r+1} of ${LSK.rounds} · ${G.trio&&G.gs!=null?`🗣 ${escHtml(G.names[G.gs])} guesses (${G.score[G.gs]} pts) · `:''}`:`Turn ${G.t+1} of ${G.order.length} · `):''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml(`<p class="skm">Playing: <b>${MODES.find(x=>x[0]==T.opts.mode)[1]}</b>${T.opts.mode=='teams'?' (3 players: two artists and a guesser · 4 or more: two teams)':''}</p>`);
    else if(T.phase=='final'){if(G.mode=='teams'&&!G.trio){const w=G.tscore[0]==G.tscore[1]?-1:G.tscore[0]>G.tscore[1]?0:1;
        h+=`<div class="dtfin"><h1>${w<0?'It’s a tie!':'🏆 The '+TN[w]+' wins!'}</h1>${[0,1].map(t=>`<div class="${t==w?'w':''}"><span style="color:${TC[t]}">●</span><b>${TN[t]}: ${G.teams[t].map(j=>escHtml(G.names[j])).join(', ')}</b><em>${G.tscore[t]}</em></div>`).join('')}<p class="nsmall">${netAgain()}</p></div>`}
      else h+=T.finalHtml(G.names,G.score)}
    else if(G.mode=='teams'){
      if(T.phase=='pick')h+=`<div class="pq"><h1>Round ${G.r+1}</h1><p class="skp">${[0,1].map(t=>`<span style="color:${TC[t]}">${escHtml(G.names[G.drawers[t]])}</span>`).join(' and ')} ${G.trio?`draw · <b>${escHtml(G.names[G.gs])}</b> guesses`:'draw for their teams'}</p>${T.clockHtml()}</div>`;
      else{for(const t of [0,1]){const act=T.phase=='teams'&&G.tt==t;
          h+=`<div class="skt t${t}${act?' act':''}" style="--tc:${TC[t]}"><b>${G.trio?escHtml(G.names[G.drawers[t]]):TN[t]}</b><span>${G.trio?`${G.score[G.drawers[t]]} pt${G.score[G.drawers[t]]==1?'':'s'}`:`${escHtml(G.names[G.drawers[t]])} · ${G.tscore[t]} pt${G.tscore[t]==1?'':'s'}`}</span>${act&&G.step=='piece'?'<em>Drawing…</em>':''}${T.phase=='teams'&&G.lastBy==t?`<em class="skg">${G.trio?'🗣 '+escHtml(G.names[G.gs])+' guesses this':'Your turn to guess!'}</em>`:''}</div>`}
        if(T.phase=='teams')h+=`<div class="skclk">${T.clockHtml()}<span>${G.step=='last'?'Last chance to guess!':`Turn ${G.piece} of ${2*LSK.pieces}`}</span></div>`;
        else h+=`<div class="skrev"><small>${G.won>=0?(G.trio?`${escHtml(G.names[G.gs])} got it on ${escHtml(G.names[G.drawers[G.won]])}’s turn!`:'The '+TN[G.won]+' got it!'):'Nobody got it'}</small><b>${escHtml(G.word)}</b></div>`}}
    else{
      if(T.phase=='choose')h+=`<div class="pq"><h1>${escHtml(G.names[G.dr])}’s turn to draw</h1><p class="skp">Picking a word…</p>${T.clockHtml()}</div>`+T.board(G.names,G.score);
      else{h+=`<div class="skside">${T.phase=='reveal'?`<div class="skrev2"><small>It was</small><b>${escHtml(G.word)}</b></div>`:`<div class="skwho"><b>${escHtml(G.names[G.dr])}</b> is drawing</div>${G.mode=='typed'?`<div class="skblank">${G.word.replace(/[a-z]/gi,'_').split('').join(' ')}</div>`:'<div class="skwho">Shout out your guesses!</div>'}${T.clockHtml()}`}
          ${T.phase=='who'?'<div class="skwho"><b>Somebody got it!</b></div>':''}
          ${G.mode=='typed'?`<div class="skfeed">${G.feed.map(f=>`<span class="${f.ok?'ok':''}">${escHtml(f.t)}</span>`).join('')}</div>`:''}</div>`;
        const gain=G.names.map((n,j)=>{const x=T.phase=='reveal'&&G.gain&&G.gain.find(y=>y[0]==j);return x?x[1]:0});
        h+=`<div class="sksc">${G.names.map((n,j)=>`<span class="${j==G.dr?'dr':''}">${escHtml(n)} <b>${G.score[j]}</b>${gain[j]?`<em>+${gain[j]}</em>`:''}</span>`).join('')}</div>`}}
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;
  if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;const G=T.G;
    if(G.mode=='teams'){repaint('W',G.cids[0]);repaint('M',G.cids[0]);shown();if(T.phase=='teams'){if(G.step=='piece')endPiece();else piece()}else if(T.phase=='pick')teamWord(0);else if(T.phase=='reveal')teamReveal()}
    else{if(G.cid)repaint('M',G.cid);if(T.phase=='draw'){T.clockSet(LSK.draw);const t=G.t;T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='draw')endTurn()},LSK.draw*1000)}else if(T.phase=='choose')chosen(0);else if(T.phase=='who'||T.phase=='reveal'){T.phase='draw';endTurn()}}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'sketch',name:'Live Sketch',icon:'✏️',min:2,players:'2 or more · teams need 3+',
    blurb:'Draw on your phone and it appears on the TV as you draw. Guess fast!',opts:'Out loud, typed, or teams',
    how:['The artist picks a word and draws it on their phone; it shows on the TV live.','Out loud: shout guesses. The artist taps who got it, and you both score.','Typed: type guesses on your phone. Sooner is more points.','Turn by turn (teams, or 3 players): two artists take turns adding to one drawing. Each turn shows on the TV only when it’s done, so you guess while the next part is being drawn. Anyone taps Got it; the point goes with the last turn shown.'],tv:()=>NetSketchTV,phone:()=>netUIPhone('sketch'),
    wall:'Party games'});
