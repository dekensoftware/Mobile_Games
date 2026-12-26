/* ===== Flush Rush: everyone works together to lay pipe from the tap to the sewer through every drain,
   before the poops fill up their pipe. Drains and the toilet are placed first by rolling a column die and a row die ===== */
const FR_N=6,FR_COL='ABCDEF',FR_OPP={1:4,2:8,4:1,8:2},FR_ROT=m=>((m<<1)|(m>>3))&15;
function frSvg(m,cls){ // a pipe piece: m says which sides it opens to (1 up, 2 right, 4 down, 8 left)
  const arm={1:'M50 50V0',2:'M50 50H100',4:'M50 50V100',8:'M50 50H0'},d=[1,2,4,8].filter(b=>m&b).map(b=>arm[b]).join('');
  return `<svg viewBox="0 0 100 100" class="frp ${cls||''}"><path d="${d}" class="o"/><path d="${d}" class="i"/><path d="${d}" class="s"/><circle cx="50" cy="50" r="17" class="j"/></svg>`}
// cartoon pictures for the board: they sit on top of the pipe, so a pipe still shows running through them
const FR_GRATE='<svg viewBox="0 0 100 100" class="frob"><g stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="50" r="36" fill="#c3ccd6"/><circle cx="50" cy="50" r="27" fill="#23282e"/><path d="M29 41h42M25 51h50M29 61h42" stroke="#c3ccd6" stroke-width="7"/><path d="M29 41h42M25 51h50M29 61h42" fill="none" stroke-width="2"/><path d="M26 34a30 30 0 0 1 16-14" fill="none" stroke="#fff" stroke-width="5"/></g></svg>';
const FR_GRATE_ON='<svg viewBox="0 0 100 100" class="frob frdon"><g stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="50" r="36" fill="#c3ccd6"/><circle cx="50" cy="50" r="27" fill="#4fb6ec"/><circle class="frsw" cx="50" cy="50" r="19" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><circle class="frsw b" cx="50" cy="50" r="10" fill="none" stroke="#2f7fc0" stroke-width="3" stroke-dasharray="6 5"/><path d="M29 41h42M25 51h50M29 61h42" stroke="#c3ccd6" stroke-width="7"/><path d="M29 41h42M25 51h50M29 61h42" fill="none" stroke-width="2"/><circle cx="79" cy="21" r="14" fill="#3fbf6a"/><path d="M72 21l5 5 9-10" fill="none" stroke="#fff" stroke-width="4.5"/></g></svg>'; // a drain the water reaches: water swirling in, and a check
const FR_SPLASH='<i class="frspl">'+[0,60,120,180,240,300].map(a=>'<b style="--a:'+a+'deg"></b>').join('')+'</i>';
const FR_TAP='<svg viewBox="0 0 100 100" class="frob"><g stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="10" y="70" width="40" height="16" rx="6" fill="#8fa1b2"/><path d="M20 72V42a13 13 0 0 1 13-13h30a14 14 0 0 1 14 14v10H63v-6a4 4 0 0 0-4-4H40a5 5 0 0 0-5 5v24z" fill="#d6dee6"/><path d="M26 66V45a8 8 0 0 1 6-8" fill="none" stroke="#fff" stroke-width="4"/><rect x="21" y="12" width="26" height="10" rx="5" fill="#ff5a5f"/><path d="M34 22v8" fill="none" stroke-width="6"/><path d="M70 60q-7 10-7 15a7 7 0 0 0 14 0q0-5-7-15z" fill="#4fb6ec"/><circle cx="67" cy="73" r="2" fill="#fff" stroke="none"/></g></svg>';
const FR_HUNGRY='<svg viewBox="0 0 100 100" class="frhg"><g stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g class="frlid"><rect x="22" y="6" width="56" height="32" rx="9" fill="#fff"/><rect x="28" y="13" width="13" height="6" rx="3" fill="#9fb0c0"/><circle cx="56" cy="19" r="3.4" fill="#2b2b2b" stroke="none"/><circle cx="68" cy="19" r="3.4" fill="#2b2b2b" stroke="none"/><ellipse class="frmo" cx="62" cy="29" rx="6" ry="4" fill="#7a1f1f"/></g><path d="M14 46h72c0 18-15 31-36 31S14 64 14 46z" fill="#fff"/><ellipse cx="50" cy="46" rx="36" ry="9" fill="#e6edf3"/><ellipse cx="50" cy="47" rx="25" ry="5" fill="#7fd0ff"/><ellipse class="frsw" cx="50" cy="47" rx="18" ry="3.4" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="9 7"/><ellipse class="frsw b" cx="50" cy="47" rx="10" ry="2" fill="none" stroke="#3aa0e0" stroke-width="2" stroke-dasharray="6 5"/><path d="M36 75l-4 16h36l-4-16z" fill="#fff"/><path d="M22 54q4 10 14 14" fill="none" stroke="#dfe7ee" stroke-width="4"/></g></svg>';
const FR_LOO='<svg viewBox="0 0 100 100" class="frob"><g stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="22" y="6" width="56" height="32" rx="9" fill="#fff"/><rect x="28" y="13" width="13" height="6" rx="3" fill="#9fb0c0"/><circle cx="56" cy="20" r="3" fill="#2b2b2b" stroke="none"/><circle cx="68" cy="20" r="3" fill="#2b2b2b" stroke="none"/><path d="M56 28q6 5 12 0" fill="none" stroke-width="3"/><path d="M14 46h72c0 18-15 31-36 31S14 64 14 46z" fill="#fff"/><ellipse cx="50" cy="46" rx="36" ry="9" fill="#e6edf3"/><ellipse cx="50" cy="47" rx="25" ry="5" fill="#7fd0ff"/><path d="M36 75l-4 16h36l-4-16z" fill="#fff"/><path d="M22 54q4 10 14 14" fill="none" stroke="#dfe7ee" stroke-width="4"/></g></svg>';
const FR_SEWER='<svg viewBox="0 0 100 100" class="frob"><g stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M38 26q-7-7 0-14M52 24q-7-7 0-14M66 26q-7-7 0-14" fill="none" stroke="#7ac943" stroke-width="4"/><ellipse cx="50" cy="60" rx="38" ry="26" fill="#8a8f98"/><ellipse cx="50" cy="60" rx="28" ry="17" fill="#1b1f24"/><ellipse cx="50" cy="64" rx="18" ry="8" fill="#4a6b2a" stroke="none"/><circle cx="42" cy="58" r="3" fill="#ffe066" stroke="none"/><circle cx="56" cy="58" r="3" fill="#ffe066" stroke="none"/></g></svg>';
function NetFlushTV(root,tr,carry){
  const T=netBase(root,tr,carry,'flush','Flush Rush','pty frz');Object.assign(T,{G:null});T.opts={len:'7'};
  netPartyKit(T,1,'Work together! Lay pipe from the tap to the sewer and hook up every drain before the poops fill their pipe.');
  const LENS=[['9','Easy (9 poops)'],['7','Normal (7 poops)'],['5','Hard (5 poops)']],START=0,END=35;
  T.isBreak=()=>T.phase=='final';
  const nb=(k,b)=>{const x=k%FR_N,y=Math.floor(k/FR_N);if(b==1)return y>0?k-FR_N:-1;if(b==4)return y<FR_N-1?k+FR_N:-1;if(b==2)return x<FR_N-1?k+1:-1;return x>0?k-1:-1};
  const nm=k=>FR_COL[k%FR_N]+(Math.floor(k/FR_N)+1);
  function conn(G){const seen=new Set([START]),q=[START];while(q.length){const k=q.shift(),m=G.cells[k].m;for(const b of [1,2,4,8])if(m&b){const j=nb(k,b);if(j>=0&&!seen.has(j)&&(G.cells[j].m&FR_OPP[b])){seen.add(j);q.push(j)}}}return seen}
  function swaps(G,m){ // the 🔧 Replace: lay this piece over an old pipe, as long as the water still reaches it
    const out=[],c0=conn(G),keep=G.cells.map((cl,k)=>(cl.it||k==END)&&c0.has(k)?k:-1).filter(k=>k>=0);G.cells.forEach((cl,k)=>{if(!cl.m||k==START||k==END)return;const old=cl.m;cl.m=m;const c=conn(G);if(c.has(k)&&m!=old&&keep.every(j=>c.has(j)))out.push(k);cl.m=old});return out}
  const spots=(G,m,rep)=>rep?swaps(G,m):valid(G,m);
  function valid(G,m){const c=conn(G),ok=[];G.cells.forEach((cl,k)=>{if(cl.m||k==START||k==END)return;for(const b of [1,2,4,8])if(m&b){const j=nb(k,b);if(j>=0&&c.has(j)&&(G.cells[j].m&FR_OPP[b])){ok.push(k);break}}});return ok}
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='len'&&LENS.some(x=>x[0]==m.val)){T.opts.len=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;T.layer('fx','');return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;const me=i==G.turn||!T.alive(G.players[G.turn]); // if the player whose turn it is left, anyone can take it
    if(T.phase=='setup'&&me){if(m.type=='roll'&&!G.roll)return roll();if(m.type=='tap'&&G.roll&&!G.roll.taken)return setupTap(+m.val)}
    if(T.phase=='play'&&me){if(m.type=='draw'&&!G.card)return draw();
      if(G.card&&G.card.k!='P'){if(m.type=='rot'){G.card.m=FR_ROT(G.card.m);return}if(m.type=='rep'){if(G.rep)G.card.rep=!G.card.rep;return}if(m.type=='tap')return place(+m.val);if(m.type=='toss'){G.msg=`${G.names[i]} tossed a pipe they couldn’t use.`;return nextTurn()}}}
    if(T.phase=='play'&&m.type=='next'&&G.card&&G.card.k=='P')return nextTurn()};
  function start(){const ids=T.players();if(!ids.length)return;const deck=[];for(let k=0;k<16;k++)deck.push('S');for(let k=0;k<18;k++)deck.push('B');for(let k=0;k<8;k++)deck.push('T');for(let k=0;k<10;k++)deck.push('P'); // tuned by simulation: a careful team wins most games on Easy and Normal
    const cells=[...Array(FR_N*FR_N)].map(()=>({m:0,it:null}));cells[START].m=6;cells[END].m=9;
    T.G={players:ids,names:ids.map(x=>T.cl[x].name),n:ids.length,turn:0,cells,todo:['drain','drain','drain','drain','toilet'],roll:null,deck:dtShuf(deck),poops:0,len:+T.opts.len,flushed:false,shield:false,card:null,placed:0,msg:'',rid:0,rep:true,fid:0};
    T.phase='setup';tvSound('play')}
  function roll(){const G=T.G;G.rid++;const c=Math.floor(Math.random()*FR_N),r=Math.floor(Math.random()*FR_N),k=r*FR_N+c,taken=k==START||k==END||!!G.cells[k].it;
    G.roll={c,r,k,taken,id:G.rid};G.wrong=null;tvSound('flip');
    if(taken){G.msg=`${FR_COL[c]}${r+1} is already taken! Roll again.`;const id=G.rid;T.later(()=>{if(T.G&&G.roll&&G.roll.id==id){G.roll=null}},2600)}
    else G.msg=`Find column ${FR_COL[c]} and row ${r+1}!`}
  function setupTap(k){const G=T.G;if(k!==G.roll.k){G.wrong=k;G.msg=`Oops, that’s ${nm(k)}. Find column ${FR_COL[G.roll.c]} across the top, then row ${G.roll.r+1} down the side.`;tvSound('pass');return}
    const it=G.todo.shift();G.cells[k].it=it;G.roll=null;G.wrong=null;tvSound('score',8);G.msg=`${G.names[G.turn]} put the ${it=='toilet'?'toilet':'drain'} on ${nm(k)}!`;
    G.turn=(G.turn+1)%G.n;if(!G.todo.length){T.phase='play';G.msg='Everything’s in place. Start laying pipe!';G.turn=0}}
  function draw(){const G=T.G;if(!G.deck.length)G.deck=dtShuf([...Array(15)].map((x,k)=>'SBT'[k%3]));const k=G.deck.pop();
    if(k=='P'){G.card={k:'P'};if(G.shield){G.shield=false;G.msg='💩 A poop came… but the toilet gobbled it up!';tvSound('score',5);flushFx(1)}
      else{G.poops++;G.msg=`💩 Oh no, a poop! ${G.len-G.poops} more and the pipes overflow!`;tvSound('kaboomin');if(G.poops>=G.len)return lose()}
      const t=G.rid=G.rid+1;T.later(()=>{if(T.G&&T.phase=='play'&&G.card&&G.card.k=='P'&&G.rid==t)nextTurn()},3500);return}
    G.card={k,m:k=='S'?(Math.random()<.5?5:10):k=='T'?[7,14,13,11][Math.floor(Math.random()*4)]:[3,6,12,9][Math.floor(Math.random()*4)]};G.msg='';tvSound('flip');
    if(!G.rep){let r=G.card.m,fits=false;for(let q=0;q<4;q++){if(valid(G,r).length)fits=true;r=FR_ROT(r)}if(!fits){G.rep=true;G.msg=`🔒 Locked out! ${G.names[G.turn]} gets a new 🔧 Replace.`}}}
  function place(k){const G=T.G;if(!spots(G,G.card.m,G.card.rep).includes(k))return;const c0=conn(G),sw=!!G.cells[k].m;G.cells[k].m=G.card.m;if(sw){G.rep=false;G.msg=`🔧 ${G.names[G.turn]} used the Replace on ${nm(k)}. That was the only one!`}G.placed++;tvSound('ding');const c=conn(G);
    if(G.cells.some((cl,j)=>cl.it=='toilet'&&c.has(j))&&!G.flushed){G.flushed=true;if(G.poops>0){G.poops--;G.msg='🚽 FLUSH! The toilet gobbled up a poop!';flushFx(1)}else{G.shield=true;G.msg='🚽 FLUSH! The toilet is hungry. The next poop goes right down it.';flushFx(0)}tvSound('score',15)}
    const drains=G.cells.map((cl,j)=>cl.it=='drain'?j:-1).filter(j=>j>=0),nw=drains.filter(j=>c.has(j)&&!c0.has(j));
    if(nw.length){G.drNew={ks:nw,at:Date.now()};T.later(()=>{},2600);const n=drains.filter(j=>c.has(j)).length;G.msg=(G.msg&&G.msg[0]=='🚽'?G.msg+' ':'')+`💦 Drain hooked up! ${n} of ${drains.length}.`;tvSound('score',6)}
    if(c.has(END)&&drains.every(j=>c.has(j)))return win();
    if(c.has(END)&&!G.endMsg){G.endMsg=1;G.msg='You reached the sewer! Now hook up every drain.'}
    nextTurn()}
  function nextTurn(){const G=T.G;G.card=null;G.turn=(G.turn+1)%G.n}
  function flushFx(eat){const G=T.G;G.fid=(G.fid||0)+1;G.fx={id:G.fid,eat,at:Date.now()};T.later(()=>{},3600)}
  function win(){const G=T.G;G.result='win';T.phase='final';G.card=null;tvSound('big');setTimeout(()=>tvConfetti(T.popL,220),300)}
  function lose(){const G=T.G;G.result='lose';T.phase='final';G.card=null;tvSound('kaboom')}
  // ---- phones ----
  const isNew=(G,k)=>G.drNew&&G.drNew.ks.includes(k)&&Date.now()-G.drNew.at<2500;
  const cellHtml=(G,k,mini,c)=>{const cl=G.cells[k];c=c||conn(G);let h='';if(cl.m)h+=frSvg(cl.m,'');if(cl.it=='drain')h+=(c.has(k)?FR_GRATE_ON:FR_GRATE)+(isNew(G,k)?FR_SPLASH:'');if(k==START)h+=FR_TAP;if(k==END)h+=FR_SEWER;if(cl.it=='toilet')h+=FR_LOO;return h};
  const grid=(G,ok,hl)=>{const c=conn(G);return{t:'grid',a:'tap',ok,hl:hl==null?-1:hl,cells:G.cells.map((x,k)=>cellHtml(G,k,1,c))}};
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'len',label:'How hard',opts:LENS,val:T.opts.len}]);u.key='lobby'+T.opts.len;return{ui:u}}
    if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final')return{ui:{key:'fin'+G.result,head:'Flush Rush',blocks:[{t:'msg',h:G.result=='win'?'✨ Squeaky clean! You did it!':'🤢 The pipes overflowed!',p:G.result=='win'?'Every drain is hooked up to the sewer.':'Try again? Maybe on Easy.'},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}};
    const me=i==G.turn||!T.alive(G.players[G.turn]),who=G.names[G.turn],hd=T.phase=='setup'?`Setting up · ${5-G.todo.length} of 5 placed`:`💩 ${G.poops} of ${G.len} · ${G.deck.length} cards left`;
    if(T.phase=='setup'){const it=G.todo[0]=='toilet'?'the toilet 🚽':'a drain';
      if(!me)return{ui:{key:'sw'+G.rid+'-'+G.todo.length,head:hd,blocks:[{t:'msg',h:`${who} is placing ${it}`,p:G.msg||'Watch the TV!'}]}};
      if(!G.roll||G.roll.taken)return{ui:{key:'sr'+G.rid+'-'+G.todo.length+(G.roll?'t':''),buzz:1,head:hd,blocks:[{t:'prompt',small:`Your turn to place ${it}`,h:G.roll?G.msg:'Roll the dice!'},...(G.roll?[]:[{t:'btn',a:'roll',label:'🎲 Roll the dice',gold:1}])]}};
      return{ui:{key:'st'+G.rid+'-'+(G.wrong??''),head:hd,blocks:[{t:'prompt',small:'You rolled',h:`Column ${FR_COL[G.roll.c]} · Row ${G.roll.r+1}`,p:G.wrong!=null?G.msg:'Tap that square!'},grid(G,G.cells.map((c,k)=>k),G.wrong)]}}}
    if(!me)return{ui:{key:'pw'+G.turn+'-'+(G.card?G.card.k+G.card.m+(G.card.rep?'r':''):'')+'-'+G.placed+'-'+G.poops,head:hd,blocks:[{t:'msg',h:`${who}’s turn`,p:G.msg||'Help them find a good spot!'},
      ...(G.card&&G.card.k!='P'?[{t:'html',h:`<div class="frcard sm"><div class="frbig">${frSvg(G.card.m,'')}</div><span>${dtEsc(who)} has this pipe${G.card.rep?' · 🔧 replacing':''}</span></div>`}]:[]),grid(G,[]),{t:'note',p:G.rep?'🔧 The team’s Replace is still ready':'🔧 The Replace is used. You get a new one only if you’re stuck'}]}};
    if(!G.card)return{ui:{key:'pd'+G.turn+'-'+G.placed+'-'+G.poops+'-'+G.deck.length,buzz:1,head:hd,blocks:[{t:'prompt',small:G.msg||'Your turn!',h:'Draw a card'},{t:'btn',a:'draw',label:'Draw a card',gold:1}]}};
    if(G.card.k=='P')return{ui:{key:'pp'+G.deck.length,head:hd,blocks:[{t:'msg',h:'💩 Poop!',p:G.msg},{t:'btn',a:'next',label:'OK'}]}};
    const rp=!!G.card.rep,ok=spots(G,G.card.m,rp);
    return{ui:{key:'pl'+G.deck.length+'-'+G.card.m+(rp?'r':'')+(G.rep?'':'x'),turn:1,head:hd,blocks:[{t:'html',h:`<div class="frcard"><div class="frbig">${frSvg(G.card.m,'')}</div><button data-a="rot" class="frrot">↻ Turn it</button></div>`},
      {t:'note',p:rp?(ok.length?'🔧 Tap a glowing pipe to swap it out':'No pipe can be swapped for this one. Try turning it'):ok.length?'Tap a glowing square to lay the pipe':'It doesn’t fit anywhere. Try turning it, use the 🔧 Replace, or toss it.'},grid(G,ok),
      G.rep?{t:'btn',a:'rep',label:rp?'Cancel the Replace':'🔧 Replace an old pipe (1 per game)',gold:rp?0:!valid(G,G.card.m).length?1:0}:{t:'note',p:'🔧 The Replace is used'},{t:'btn',a:'toss',label:'Toss it (can’t use it)'}]}}};
  T.mid=i=>{const G=T.G,c=conn(G),dr=G.cells.map((cl,j)=>cl.it=='drain'?j:-1).filter(j=>j>=0),me=i>=0&&(i==G.turn||!T.alive(G.players[G.turn])),g=()=>{const x=grid(G,[]);return `<div class="pgrid"><i></i>${[...'ABCDEF'].map(L=>`<b>${L}</b>`).join('')}${x.cells.map((h,k)=>(k%6==0?`<b>${k/6+1}</b>`:'')+`<button disabled>${h}</button>`).join('')}</div>`};
    if(T.phase=='final')return g();const st=T.phase=='play'?`<p class="nnote">Drains hooked up: <b>${dr.filter(j=>c.has(j)).length} of ${dr.length}</b> · ${c.has(END)?'sewer reached ✓':'sewer not reached yet'}${G.flushed?' · 🚽 flushed':''}</p>`:'';
    return(T.phase=='setup'&&!me?(G.roll?`<p class="nnote">Rolled <b>${FR_COL[G.roll.c]}${G.roll.r+1}</b></p>`:'')+g():i<0||me&&(T.phase=='setup'?!G.roll||G.roll.taken:!G.card||G.card.k=='P')?g():'')+st};
  // ---- the TV ----
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Flush Rush</b><span>${T.phase=='setup'?'Setting up · ':T.phase=='play'?'Everyone together · ':''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'){T.layer('fx','');T.layer('flush','');T.paint(h+T.lobbyHtml(`<p class="skm">Work together to lay pipe to the sewer before the poops win! <b>${LENS.find(x=>x[0]==T.opts.len)[1]}</b></p>`));return}
    const c=conn(G),hl=T.phase=='setup'&&G.roll&&!G.roll.taken?G.roll:null;
    h+=`<div class="frboard${T.phase=='final'?' '+G.result:''}"><i></i>${[...FR_COL].map((L,x)=>`<b class="${hl&&hl.c==x?'on':''}">${L}</b>`).join('')}`;
    for(let y=0;y<FR_N;y++){h+=`<b class="${hl&&hl.r==y?'on':''}">${y+1}</b>`;for(let x=0;x<FR_N;x++){const k=y*FR_N+x,cl=G.cells[k];
      h+=`<div class="frc${c.has(k)&&cl.m?' wet':''}${cl.it=='drain'?' dr':''}${isNew(G,k)?' drnew':''}${hl&&(hl.c==x||hl.r==y)?' line':''}${hl&&hl.k==k?' tgt':''}">${cellHtml(G,k,0,c)}</div>`}}
    h+=`</div>`;
    const drains=G.cells.map((cl,j)=>cl.it=='drain'?j:-1).filter(j=>j>=0);
    if(T.phase!='final')h+=`<div class="frside"><div class="frturn"><small>${T.phase=='final'?'':'Turn'}</small><b>${T.phase=='final'?'':dtEsc(G.names[G.turn])}</b></div>`;
    if(T.phase=='final'){}else if(T.phase=='setup')h+=`<div class="frdice">${G.roll?`<span class="d1" data-r="${G.roll.id}">${FR_COL[G.roll.c]}</span><span class="d2" data-r="${G.roll.id}">${G.roll.r+1}</span>`:'<span>?</span><span>?</span>'}</div><p class="frmsg">${dtEsc(G.msg||`${G.names[G.turn]}, roll the dice on your phone!`)}</p><p class="frtodo">To place: ${G.todo.map(t=>'<i class="frgi">'+(t=='toilet'?FR_LOO:FR_GRATE)+'</i>').join(' ')}</p>`;
    else{h+=`<div class="frnow">${G.card?(G.card.k=='P'?'<span class="frpoo">💩</span>':frSvg(G.card.m,'')):'<span class="frback">?</span>'}</div><p class="frmsg">${dtEsc(G.msg||'')}</p>
      <p class="frstat">Drains hooked up: <b>${drains.filter(j=>c.has(j)).length} of ${drains.length}</b> · ${c.has(END)?'Sewer reached ✓':'Sewer not reached yet'}${G.flushed?' · 🚽 flushed':''}</p><p class="frstat">🔧 Replace: <b>${G.rep?'ready':'used'}</b></p>`}
    h+=`${T.phase=='final'?'':'</div>'}<div class="frtrack"><small>Poop pipe</small>${[...Array(G.len)].map((x,k)=>`<span class="${k<G.poops?'full':''}">${k<G.poops?'💩':''}</span>`).join('')}<em>${G.len-G.poops} left</em></div>`;
    const fx=G.fx&&Date.now()-G.fx.at<3400?G.fx:null;
    T.layer('flush',fx?`<div class="frflush" data-f="${fx.id}"><div class="frflt">${FR_HUNGRY}${fx.eat?'<span class="frflp">💩</span>':''}</div><h1>${fx.eat?'GULP! 🚽':'FLUSH! 🚽'}</h1><p>${fx.eat?'The toilet gobbled up a poop!':'The toilet is hungry. The next poop goes down!'}</p>${[...Array(10)].map((x,k)=>`<b style="left:${42+(k*7)%18}%;animation-delay:${.9+(k%5)*.15}s"></b>`).join('')}</div>`:'');
    T.layer('fx',T.phase=='final'?(G.result=='lose'?`<div class="frover"><div class="goo"></div>${[...Array(18)].map((x,k)=>`<i style="left:${(k*53)%100}%;animation-delay:${(k%6)*.25}s">💩</i>`).join('')}<h1>OVERFLOW! 🤢</h1><p>The poops beat you to the sewer. Ewww!</p></div>`
      :`<div class="frwin">${[...Array(16)].map((x,k)=>`<i style="left:${(k*37)%100}%;top:${(k*61)%90}%;animation-delay:${(k%5)*.3}s">✨</i>`).join('')}<h1>Squeaky clean! ✨</h1><p>Every drain flows to the sewer. Great teamwork!</p></div>`):'');
    T.paint(h)};
  function frScore(G,tg){const c=conn(G),f=new Set();c.forEach(k=>{for(const b of [1,2,4,8])if(G.cells[k].m&b){const j=nb(k,b);if(j>=0&&!c.has(j)&&(!G.cells[j].m||j==END))f.add(j)}});
    let t=0;for(const g of tg){if(c.has(g))continue;if(!f.size)return 99;let d=99;f.forEach(a=>{d=Math.min(d,Math.abs(a%FR_N-g%FR_N)+Math.abs(Math.floor(a/FR_N)-Math.floor(g/FR_N)))});t+=d}return t}
  T.bot=id=>{const G=T.G;if(!G)return null;const i=G.players.indexOf(id);if(i<0||i!=G.turn)return null;const W=(m,ms)=>Object.assign(m,{wait:ms||2400+Math.random()*1600}); // slow enough for people to follow along
    if(T.phase=='setup'){if(!G.roll)return W({type:'roll'});if(!G.roll.taken)return W({type:'tap',val:String(G.roll.k)},3200);return null}
    if(T.phase!='play')return null;if(!G.card)return W({type:'draw'});if(G.card.k=='P')return W({type:'next'},3600);
    const c0=conn(G),tg=G.cells.map((c,k)=>c.it=='drain'||(c.it=='toilet'&&!G.flushed)?k:-1).filter(k=>k>=0).concat(END).filter(k=>!c0.has(k));
    let rp=!!G.card.rep;if(!rp&&G.rep){let r=G.card.m,any=false;for(let q=0;q<4;q++){if(valid(G,r).length)any=true;r=FR_ROT(r)}if(!any)return W({type:'rep'},1600)}
    let best=null,m=G.card.m;for(let r=0;r<4;r++){for(const k of spots(G,m,rp)){const old=G.cells[k].m;G.cells[k].m=m;const sc=frScore(G,tg)+(old?2:0);G.cells[k].m=old;if(!best||sc<best.sc)best={sc,k,r}}m=FR_ROT(m)}
    if(!best)return W({type:'toss'});if(best.r>0)return W({type:'rot'},1300);return W({type:'tap',val:String(best.k)})};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'flush',name:'Flush Rush',icon:'🚽',min:1,players:'1 or more · all one team · computers can join',
    blurb:'Work together to pipe every drain to the sewer before the poops overflow!',opts:'Easy, normal or hard',
    how:['Setup: roll a letter die and a number die, then find that square (column across the top, row down the side) to place 4 drains and a toilet.','On your turn, draw a card. A pipe? Turn it and lay it so it connects to the pipes from the tap. T-pipes let you branch off.','💩 A poop card fills the poop pipe. If it fills up, everything overflows. Ewww!','Hook the toilet up to flush a poop away. Once a game, the 🔧 Replace lets you lay a pipe over an old one (you get another if you’re ever stuck). Win when the sewer and all 4 drains are connected!'],tv:()=>NetFlushTV,phone:()=>netUIPhone('flush'),
    wall:['Party & team',3],phonesOnly:true});
