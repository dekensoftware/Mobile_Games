/* ---------- Flush Rush on your own: lay pipe from the tap to the sewer and hook up every drain before the poops fill their pipe ---------- */
const isFR=()=>!!S&&S.mode[0]=='u',FRL={u9:9,u7:7,u5:5},FR_E=35;
const frNb=(k,b)=>{const x=k%FR_N,y=Math.floor(k/FR_N);if(b==1)return y>0?k-FR_N:-1;if(b==4)return y<FR_N-1?k+FR_N:-1;if(b==2)return x<FR_N-1?k+1:-1;return x>0?k-1:-1};
const frNm=k=>FR_COL[k%FR_N]+(Math.floor(k/FR_N)+1);
function frConn(cells){const seen=new Set([0]),q=[0];while(q.length){const k=q.shift(),m=cells[k].m;for(const b of [1,2,4,8])if(m&b){const j=frNb(k,b);if(j>=0&&!seen.has(j)&&(cells[j].m&FR_OPP[b])){seen.add(j);q.push(j)}}}return seen}
function frValid(cells,m){const c=frConn(cells),ok=[];cells.forEach((cl,k)=>{if(cl.m||k==0||k==FR_E)return;for(const b of [1,2,4,8])if(m&b){const j=frNb(k,b);if(j>=0&&c.has(j)&&(cells[j].m&FR_OPP[b])){ok.push(k);break}}});return ok}
function frSwaps(cells,m){const out=[],c0=frConn(cells),keep=cells.map((cl,k)=>(cl.it||k==FR_E)&&c0.has(k)?k:-1).filter(k=>k>=0); // a swap can't cut off a drain, the toilet or the sewer that already has water
  cells.forEach((cl,k)=>{if(!cl.m||k==0||k==FR_E)return;const old=cl.m;cl.m=m;const c=frConn(cells);if(c.has(k)&&m!=old&&keep.every(j=>c.has(j)))out.push(k);cl.m=old});return out}
const frSpots=st=>st.card&&st.card.k!='P'?(st.card.rep?frSwaps(st.cells,st.card.m):frValid(st.cells,st.card.m)):[];
const frDrains=st=>st.cells.map((cl,j)=>cl.it=='drain'?j:-1).filter(j=>j>=0);
function frR(st){return st.daily?prng(st.seed*7+(st.rc=(st.rc||0)+1)*7919)():Math.random()} // the daily deals and rolls the same for everyone
function frNew(mode,rnd){const d=[];[['S',16],['B',18],['T',8],['P',10]].forEach(([k,n])=>{for(let i=0;i<n;i++)d.push(k)});shuffle(d,rnd||Math.random);
  const cells=[...Array(FR_N*FR_N)].map(()=>({m:0,it:null}));cells[0].m=6;cells[FR_E].m=9;
  return{mode,len:FRL[mode]||7,cells,todo:['drain','drain','drain','drain','toilet'],roll:null,deck:d,poops:0,flushed:false,shield:false,card:null,rep:true,phase:'setup',placed:0,seed:rnd?Math.floor(rnd()*1e9):0,msg:'Roll the dice to find a spot for the first drain.'}}
function frFx(html,ms){const x=$('frx');if(!x)return;const t=frFx.t=(frFx.t||0)+1;x.innerHTML=html;if(ms)setTimeout(()=>{if(frFx.t==t)x.innerHTML=''},ms)}
function frFlushFx(eat){frFx(`<div class="frflush"><div class="frflt">${FR_HUNGRY}${eat?'<span class="frflp">💩</span>':''}</div><h1>${eat?'GULP! 🚽':'FLUSH! 🚽'}</h1><p>${eat?'The toilet gobbled up a poop!':'The toilet is hungry. The next poop goes down!'}</p>${[...Array(10)].map((x,k)=>`<b style="left:${42+(k*7)%18}%;animation-delay:${.9+(k%5)*.15}s"></b>`).join('')}</div>`,3400)}
function frRoll(){const st=S;if(st.phase!='setup'||(st.roll&&!st.roll.taken))return;const c=Math.floor(frR(st)*FR_N),r=Math.floor(frR(st)*FR_N),k=r*FR_N+c,taken=k==0||k==FR_E||!!st.cells[k].it;
  st.roll={c,r,k,taken,id:(st.roll?st.roll.id:0)+1};st.wrong=null;st.msg=taken?`${frNm(k)} is already taken! Roll again.`:`Find column ${FR_COL[c]} across the top, then row ${r+1} down the side. Tap that square!`}
function frDraw(){const st=S;if(st.phase!='play'||st.card)return;if(!st.deck.length)st.deck=shuffle([...Array(15)].map((x,k)=>'SBT'[k%3]),()=>frR(st));const k=st.deck.pop();st.hint=null;
  if(k=='P'){
    if(st.shield){st.shield=false;st.msg='💩 A poop came… but the toilet gobbled it up!';frFlushFx(1);return}
    st.poops++;st.pnew=st.poops;st.msg=st.poops>=st.len?'💩 One poop too many…':`💩 Oh no, a poop! ${st.len-st.poops} more and the pipes overflow!`;
    if(st.poops>=st.len)return frEnd(false);
    frFx('<div class="frpoof"><span>💩</span><h1>Oh no!</h1></div>',1800);return}
  const R=frR(st);st.card={k,m:k=='S'?(R<.5?5:10):k=='T'?[7,14,13,11][Math.floor(R*4)]:[3,6,12,9][Math.floor(R*4)]};st.msg=k=='T'?'A T-pipe! It lets you branch off.':'Turn it until it fits, then tap a glowing square.';
  if(!st.rep){let r=st.card.m,fits=false;for(let q=0;q<4;q++){if(frValid(st.cells,r).length)fits=true;r=FR_ROT(r)}if(!fits){st.rep=true;st.msg='🔒 Locked out! You get a new 🔧 Replace.'}}}
function frTap(k){const st=S;
  if(st.phase=='setup'){if(!st.roll||st.roll.taken)return;
    if(k!==st.roll.k){st.wrong=k;st.msg=`Oops, that’s ${frNm(k)}. Find column ${FR_COL[st.roll.c]} across the top, then row ${st.roll.r+1} down the side.`;return}
    const it=st.todo.shift();st.cells[k].it=it;st.roll=null;st.wrong=null;
    if(!st.todo.length){st.phase='play';st.msg='Everything’s in place. Draw a card and start laying pipe!'}else st.msg=`The ${it=='toilet'?'toilet':'drain'} went on ${frNm(k)}. Roll for the ${st.todo[0]=='toilet'?'toilet 🚽':'next drain'}.`;return}
  if(st.phase!='play'||!frSpots(st).includes(k))return;
  const c0=frConn(st.cells),sw=!!st.cells[k].m;st.cells[k].m=st.card.m;st.card=null;st.placed++;st.hint=null;st.msg='';
  if(sw){st.rep=false;st.msg=`🔧 You used the Replace on ${frNm(k)}. That was the only one!`}
  const c=frConn(st.cells);
  if(st.cells.some((cl,j)=>cl.it=='toilet'&&c.has(j))&&!st.flushed){st.flushed=true;if(st.poops>0){st.poops--;st.msg='🚽 FLUSH! The toilet gobbled up a poop!';frFlushFx(1)}else{st.shield=true;st.msg='🚽 FLUSH! The toilet is hungry. The next poop goes right down it.';frFlushFx(0)}}
  const dr=frDrains(st),nw=dr.filter(j=>c.has(j)&&!c0.has(j));
  if(nw.length){st.drNew={ks:nw,at:Date.now()};setTimeout(()=>{if(isFR()&&S===st)render()},2600);st.msg=(st.msg?st.msg+' ':'')+`💦 Drain hooked up! ${dr.filter(j=>c.has(j)).length} of ${dr.length}.`}
  if(c.has(FR_E)&&dr.every(j=>c.has(j)))return frEnd(true);
  if(c.has(FR_E)&&!st.endMsg){st.endMsg=1;st.msg=(st.msg?st.msg+' ':'')+'You reached the sewer! Now hook up every drain.'}}
function frScore(cells,tg){const c=frConn(cells),f=new Set();c.forEach(k=>{for(const b of [1,2,4,8])if(cells[k].m&b){const j=frNb(k,b);if(j>=0&&!c.has(j)&&(!cells[j].m||j==FR_E))f.add(j)}});
  let t=0;for(const g of tg){if(c.has(g))continue;if(!f.size)return 99;let d=99;f.forEach(a=>{d=Math.min(d,Math.abs(a%FR_N-g%FR_N)+Math.abs(Math.floor(a/FR_N)-Math.floor(g/FR_N)))});t+=d}return t}
function frHint(){const st=S;if(!st.card||st.card.k=='P')return;
  const c0=frConn(st.cells),tg=st.cells.map((c,k)=>c.it=='drain'||(c.it=='toilet'&&!st.flushed)?k:-1).filter(k=>k>=0).concat(FR_E).filter(k=>!c0.has(k));
  let best=null,m=st.card.m;for(let r=0;r<4;r++){for(const k of (st.card.rep?frSwaps(st.cells,m):frValid(st.cells,m))){const old=st.cells[k].m;st.cells[k].m=m;const sc=frScore(st.cells,tg)+(old?2:0);st.cells[k].m=old;if(!best||sc<best.sc)best={sc,k,m}}m=FR_ROT(m)}
  if(!best)return toast(st.rep&&!st.card.rep?'Nothing fits. Try the 🔧 Replace, or toss it':'Nothing fits. Toss it');
  st.card.m=best.m;st.hint=best.k;st.msg=`Try ${frNm(best.k)}!`;render();save()}
function frEnd(win){const st=S;won=true;st.phase='over';st.result=win?'win':'lose';st.card=null;
  D.played=D.played||{};D.played[st.mode]=(D.played[st.mode]||0)+1;if(win)D.wins[st.mode]=(D.wins[st.mode]||0)+1;
  render();save();
  frFx(win?`<div class="frwin">${[...Array(16)].map((x,k)=>`<i style="left:${(k*37)%100}%;top:${(k*61)%90}%;animation-delay:${(k%5)*.3}s">✨</i>`).join('')}<h1>Squeaky clean! ✨</h1><p>Every drain flows to the sewer.</p></div>`
    :`<div class="frover"><div class="goo"></div>${[...Array(14)].map((x,k)=>`<i style="left:${(k*53)%100}%;animation-delay:${(k%6)*.25}s">💩</i>`).join('')}<h1>OVERFLOW! 🤢</h1><p>The poops beat you to the sewer. Ewww!</p></div>`,0);
  const show=()=>{frFx('',0);if(S!==st)return;if(st.daily)return dailyFinish(win);
    const rec=`Won ${D.wins[st.mode]||0} of ${Math.max(D.played[st.mode],D.wins[st.mode]||0)} on ${NAMES[st.mode].split(' · ')[1]}.`;
    $('wttl').textContent=win?'Squeaky clean!':'The pipes overflowed!';$('wtxt').textContent=win?`Every drain is hooked up, with ${st.len-st.poops} poop${st.len-st.poops==1?'':'s'} to spare. ${rec}`:`${frDrains(st).filter(j=>frConn(st.cells).has(j)).length} of 4 drains were hooked up. ${rec}`;
    $('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false};
  if(win)setTimeout(()=>celebrate('confetti',show),2200);else setTimeout(show,3000)}
function frRender(){
  const st=S,r=$('fr');if(!$('frm'))r.innerHTML='<div id="frm"></div><div id="frx"></div>';
  const W=r.clientWidth||360,H=r.clientHeight||600,land=W>H*1.15;r.style.setProperty('--fs',Math.min(1,Math.min(W,H*1.2)/700).toFixed(3));
  const bs=Math.floor(land?Math.min(H-16,W*.58):Math.min(W-16,H-236,600)),cell=Math.max(30,Math.floor((bs-12-20-6*3)/6));
  const c=frConn(st.cells),hl=st.phase=='setup'&&st.roll&&!st.roll.taken?st.roll:null,ok=st.phase=='play'?frSpots(st):[],nd=st.drNew&&Date.now()-st.drNew.at<2500?st.drNew.ks:[];
  let h=`<div class="frub${st.phase=='over'?' '+st.result:''}" style="--c:${cell}px"><i></i>${[...FR_COL].map((L,x)=>`<b class="${hl&&hl.c==x?'on':''}">${L}</b>`).join('')}`;
  for(let y=0;y<FR_N;y++){h+=`<b class="${hl&&hl.r==y?'on':''}">${y+1}</b>`;for(let x=0;x<FR_N;x++){const k=y*FR_N+x,cl=st.cells[k];
    let in_='';if(cl.m)in_+=frSvg(cl.m,'');if(cl.it=='drain')in_+=(c.has(k)?FR_GRATE_ON:FR_GRATE)+(nd.includes(k)?FR_SPLASH:'');if(k==0)in_+=FR_TAP;if(k==FR_E)in_+=FR_SEWER;if(cl.it=='toilet')in_+=FR_LOO;
    h+=`<button class="frc ucell${c.has(k)&&cl.m?' wet':''}${ok.includes(k)?' ok':''}${st.hint===k?' hint':''}${nd.includes(k)?' drnew':''}${hl&&(hl.c==x||hl.r==y)?' line':''}${st.wrong===k?' bad':''}" data-k="${k}" aria-label="${frNm(k)}">${in_}</button>`}}
  h+='</div><div class="frup">';
  h+=`<div class="frut"><small>💩 pipe</small>${[...Array(st.len)].map((x,k)=>`<span class="${k<st.poops?'full':''}${st.pnew==k+1?' new':''}">${k<st.poops?'💩':''}</span>`).join('')}</div>`;st.pnew=0;
  h+=`<p class="frum">${st.msg||''}</p>`;
  if(st.phase=='setup'){
    h+=st.roll&&!st.roll.taken?`<div class="frud"><span class="d1">${FR_COL[st.roll.c]}</span><span class="d2">${st.roll.r+1}</span></div>`:`<button class="frubig gold" data-a="roll">🎲 Roll the dice</button>`;
    h+=`<p class="fru2">Still to place: ${st.todo.map(t=>'<i class="frui">'+(t=='toilet'?FR_LOO:FR_GRATE)+'</i>').join(' ')}</p>`}
  else if(st.phase=='play'){
    if(!st.card)h+=`<div class="frurow"><button class="frucard back" data-a="draw">?</button><button class="frubig gold" data-a="draw">Draw a card</button></div>`;
    else{const rp=!!st.card.rep;
      h+=`<div class="frurow"><button class="frucard" data-a="rot" aria-label="Turn the pipe">${frSvg(st.card.m,'')}<em>↻</em></button><div class="frubtns"><button data-a="rot">↻ Turn it</button>${st.rep?`<button data-a="rep" class="${rp?'on':!frValid(st.cells,st.card.m).length?'gold':''}">${rp?'Cancel the Replace':'🔧 Replace a pipe'}</button>`:''}<button data-a="toss">Toss it</button></div></div>`;
      h+=`<p class="fru2">${rp?(ok.length?'🔧 Tap a glowing pipe to swap it out.':'No pipe can be swapped for this one. Turn it.'):ok.length?'Tap a glowing square to lay the pipe.':'It doesn’t fit. Turn it'+(st.rep?', use the 🔧 Replace,':'')+' or toss it.'}</p>`}
    const dr=frDrains(st);h+=`<p class="fru2">Drains hooked up: <b>${dr.filter(j=>c.has(j)).length} of ${dr.length}</b> · ${c.has(FR_E)?'sewer ✓':'sewer not yet'} · 🔧 ${st.rep?'ready':'used'}</p>`}
  h+='</div>';const m=$('frm');m.className=land?'land':'';m.innerHTML=h;
}
$('fr').addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-k]');if(!t||!isFR()||won)return;const st=S;touched=true;
  if(t.dataset.k!=null)frTap(+t.dataset.k);
  else{const a=t.dataset.a;st.hint=null;
    if(a=='roll')frRoll();else if(a=='draw')frDraw();
    else if(a=='rot'&&st.card&&st.card.k!='P')st.card.m=FR_ROT(st.card.m);
    else if(a=='rep'&&st.rep&&st.card)st.card.rep=!st.card.rep;
    else if(a=='toss'&&st.card){st.card=null;st.msg='You tossed a pipe you couldn’t use.'}}
  if(!won){render();save()}});
addGame({
  id:'flushrush',name:'Flush Rush',cat:'Words and Puzzles',
  modes:{u9:["Flush Rush · Easy","Easy"],u7:["Flush Rush · Normal","Normal"],u5:["Flush Rush · Hard","Hard"]},
  view:'fr',dailyHint:true,
  svg:'<svg viewBox="0 0 44 44"><path d="M6 10h14a6 6 0 0 1 6 6v16" fill="none" stroke="#38414a" stroke-width="11"/><path d="M6 10h14a6 6 0 0 1 6 6v16" fill="none" stroke="#4fb6ec" stroke-width="6"/><circle cx="26" cy="35" r="7" fill="#c3ccd6" stroke="#2b2b2b" stroke-width="1.6"/><circle cx="26" cy="35" r="4.5" fill="#4fb6ec"/><text x="35" y="16" font-size="13" text-anchor="middle">💩</text></svg>',
  deal(mode,num){return frNew(mode);},
  daily(mode,{seed,rnd,dn}){return frNew(mode,rnd);},
  layout(){},
  render(){frRender();},
  head(B){$('ttl').textContent=S.daily?'Daily · Flush Rush':'Flush Rush';$('stat').textContent=S.phase=='setup'?`Setting up · ${5-S.todo.length} of 5 placed`:`${NAMES[S.mode].split(' · ')[1]} · 💩 ${S.poops} of ${S.len}`;B('bHint',!S.daily&&S.phase=='play'&&!!S.card&&S.card.k!='P'&&!won);},
  hint(){frHint()},
  busy(){return S.phase!='over'&&(S.placed>0||S.todo.length<5);},
  begun(x){return x.phase!='over'&&(x.placed>0||(x.todo||[]).length<5);},
  points({win,t,par}){const c=frConn(S.cells),dn=frDrains(S).filter(j=>c.has(j)).length;return win?Math.min(1200,600+70*(S.len-S.poops)+(S.rep?60:0)):Math.round(80*dn+(c.has(FR_E)?120:0))},
  line({win,nm,p,t}){return `${nm}${p} · ${win?`squeaky clean, ${S.len-S.poops} poops to spare`:`overflowed with ${frDrains(S).filter(j=>frConn(S.cells).has(j)).length} of 4 drains`}`;},
  pic({win,t}){const c=frConn(S.cells),dn=frDrains(S).filter(j=>c.has(j)).length;return `🚰 ${'💧'.repeat(dn)}${'▫️'.repeat(4-dn)} ${c.has(FR_E)?'🕳️✓':''} 💩${S.poops}/${S.len} ${win?'✨':'🤢'}`},
  help:m=>({t:'Flush Rush',goal:`Lay pipe from the tap (top left) to the sewer (bottom right), and hook up all 4 drains, before ${FRL[m]} poops fill the poop pipe.`,
 rules:['Setup: roll a letter die and a number die, then tap that square (letter across the top, number down the side) to place 4 drains and a toilet. Already taken? Roll again.','Draw a card each turn. A pipe has to connect to the pipes the water already reaches. T-pipes let you branch off.','💩 A poop card adds a poop to the poop pipe. Fill it and everything overflows.','Hook the toilet up and it flushes one poop away. If there are none yet, it gobbles up the next one.','Once a game you can use the 🔧 Replace to lay your pipe over an old one, as long as water still reaches it. If a pipe won’t fit anywhere at all, you get a new Replace.','Can’t use a pipe? Toss it.','Win when the sewer and every drain are connected to the tap.'],
 ui:['Tap the pipe (or Turn it) to rotate it. Glowing squares are where it fits.','A hooked-up drain fills with swirling water and gets a green check.','Hint picks a good spot and turns the pipe for you.']})
});
