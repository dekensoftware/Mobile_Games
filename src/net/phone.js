/* ===== Party games: the TV describes each phone screen, so a new game needs no phone code ===== */
function netPartyKit(T,min,blurb){ // lobby, scores and clock helpers shared by the party games
  T.min=min;T.opts=T.opts||{};
  T.players=()=>Object.keys(T.cl).filter(T.alive);
  T.lobbyHtml=(extra='')=>{const pl=T.players();
    return `<div class="nlob"><div class="nlobL"><h1>${T.title}</h1>${T.qrBlock()}</div>
      <div class="dtlobR"><h2>Players · ${pl.length}</h2><div class="dtpl${pl.length>10?' many':''}">${pl.map(id=>`<span>${escHtml(T.cl[id].name)}${id==T.host?' <em>host</em>':''}</span>`).join('')||'<i>Nobody yet</i>'}</div>
      <p>${blurb}</p>${extra}${T.imp?T.imp.html():''}<p class="nsmall">${pl.length<min?`You need at least ${min} players.`:pl.length>(T.maxP||99)?`The first ${T.maxP} who joined play this one.`:'Everyone who joins plays.'}</p></div></div>
      <p class="nlobF">The host presses <b>Start</b> on their phone.</p>`};
  T.lobbyUI=(id,hostBlocks=[])=>{const pl=T.players().map(x=>T.cl[x].name),host=T.host==id;
    return{key:'lobby',head:T.title,blocks:[{t:'name',host},{t:'players',label:`Playing ${T.title} (${pl.length})`,items:pl,ids:host?T.players():null},
      ...(host?[{t:'games',cur:T.kind},...hostBlocks,...(T.bot?[{t:'btn',a:'addbot',label:'🤖 Add a computer player',off:pl.length>=(T.maxP||8)},...(Object.keys(T.cl).some(T.isBot)?[{t:'btn',a:'rmbot',label:'Remove a computer player'}]:[])]:[]),{t:'btn',a:'start',label:pl.length<min?`Need ${min} players to start`:'Start the game',gold:1,off:pl.length<min}]:[{t:'note',p:'The host starts the game.'}]),{t:'leave'}]}};
  T.watchUI=()=>({key:'watch',head:T.title,blocks:[{t:'msg',h:'A game is going',p:'You’ll play in the next one. Watch the TV!'},{t:'leave'}]});
  T.board=(names,scores,gain)=>`<div class="dtsb">${names.map((n,j)=>`<span><b>${escHtml(n)}</b> ${scores[j]}${gain&&gain[j]?`<em>+${gain[j]}</em>`:''}</span>`).join('')}</div>`;
  T.finalHtml=(names,scores)=>{const ord=names.map((n,j)=>j).sort((a,b)=>scores[b]-scores[a]),top=scores[ord[0]],win=ord.filter(j=>scores[j]==top);
    return `<div class="dtfin${names.length>7?' many':''}" style="--fr:${Math.ceil(Math.min(18,names.length)/2)}"><h1>${win.length>1?'It’s a tie!':'🏆 '+escHtml(names[win[0]])+' wins!'}</h1>${ord.slice(0,18).map(j=>`<div class="${scores[j]==top?'w':''}"><span>${1+scores.filter(x=>x>scores[j]).length}</span><b>${escHtml(names[j])}</b><em>${scores[j]}</em></div>`).join('')}<p class="nsmall">${netAgain()}</p></div>`};
  T.finalUI=(i,scores)=>{const pl=1+scores.filter(x=>x>scores[i]).length;
    return{key:'final',head:T.title,blocks:[{t:'msg',h:pl==1?'🏆 You won!':'You came in '+(['','1st','2nd','3rd'][pl]||pl+'th'),p:`${scores[i]} point${scores[i]==1?'':'s'}`}]}};
  T.clockHtml=()=>T.ck&&T.ck.end?`<div class="pclkw"><span class="dtclk">${Math.max(0,Math.ceil((T.ck.end-Date.now())/1000))}</span><div class="dttv"><i class="dttvf" style="width:${Math.max(0,100*(T.ck.end-Date.now())/T.ck.dur)}%"></i></div></div>`:'';
}

/* wrong guesses the host can count after all, once the answer is out. The closest ones come first. put(e) gives the points, e.pts of them */
function netGuesses(T,put){const L=()=>T.G.wg=T.G.wg||[],at=()=>T.phase=='reveal'||T.phase=='show'||T.phase=='final',J=s=>dtNorm(s).replace(/ /g,'');
  T.guessed=(r,j,x,a,pts)=>{const l=L();if(l.some(e=>e.r==r&&e.j==j&&J(e.x)==J(x)))return;l.push({id:r+'-'+j+'-'+l.length,r,j,x,a,pts});if(l.length>80)l.splice(0,l.length-80)};
  const far=e=>{let p=[...Array(J(e.a).length+1).keys()];const a=J(e.x),b=J(e.a);for(let i=1;i<=a.length;i++){const c=[i];for(let k=1;k<=b.length;k++)c[k]=Math.min(p[k]+1,c[k-1]+1,p[k-1]+(a[i-1]==b[k-1]?0:1));p=c}return p[b.length]/Math.max(1,a.length,b.length)};
  T.rules=()=>{const G=T.G;if(!G||!at()||!G.wg)return[];const r=Math.max(...G.wg.map(e=>e.r)),open=G.wg.filter(e=>!(G.wok||[]).includes(e.r+'-'+e.j)&&e.r>=r-1&&!T.guessOk(e));return open.sort((a,b)=>b.r-a.r||far(a)-far(b)).slice(0,8).map(e=>({id:e.id,q:'It was '+e.a,x:e.x,n:G.names[e.j],ok:0,h:`Count “${e.x}” as right?`,p:`It was ${e.a}. ${G.names[e.j]} gets ${e.pts} point${e.pts>1?'s':''}.`,y:'Yes, it was right'}))};
  T.rerule=id=>{const G=T.G,e=G.wg.find(e=>e.id==id);(G.wok=G.wok||[]).push(e.r+'-'+e.j);put(e);return`The host counted <b>${escHtml(G.names[e.j])}</b>’s “${escHtml(e.x)}”`}}

/* ----- the phone for every party game: it draws whatever screen the TV describes ----- */
// update the TV picture in place: only what changed is touched, so nothing re-animates or flickers each second
function netMorph(a,b){const isAr=n=>n.dataset&&n.dataset.ar,ja=[...a.childNodes].findIndex(isAr),jb=[...b.childNodes].findIndex(isAr);
  // a moving picture (party/arcade.js) keeps its own element, wherever it lands on the new screen
  if(ja>=0&&jb<0)a.replaceChild(document.createElement('div'),a.childNodes[ja]);else if(jb>=0&&ja<0)a.insertBefore(document.createElement('div'),a.childNodes[jb]||null).dataset.ar=b.childNodes[jb].dataset.ar;else if(ja>jb)for(let k=ja;k>jb;k--)a.removeChild(a.childNodes[jb]);else for(let k=ja;k<jb;k++)a.insertBefore(document.createElement('div'),a.childNodes[0]);
  const an=[...a.childNodes],bn=[...b.childNodes];
  for(let i=0;i<bn.length;i++){const x=an[i],y=bn[i];if(!x){a.appendChild(y);continue}
    if(x.nodeType!=y.nodeType||x.nodeName!=y.nodeName){a.replaceChild(y,x);continue}
    if(x.nodeType!=1){if(x.nodeValue!=y.nodeValue)x.nodeValue=y.nodeValue;continue}
    [...x.attributes].forEach(t=>{if(!y.hasAttribute(t.name)&&t.name!='style')x.removeAttribute(t.name)}); /* a style set by an animation stays */[...y.attributes].forEach(t=>{if(x.getAttribute(t.name)!==t.value)x.setAttribute(t.name,t.value)});if(!(x.dataset&&x.dataset.ar))netMorph(x,y)}
  for(let i=an.length-1;i>=bn.length;i--)a.removeChild(an[i])}
const NET_INFO={}; // longer rules for a card, by its kind. Tap (or hold) a card on the phone to read it
function netUIPhone(kind){return (root,tr,id,getName,room)=>NetUIPhone(root,tr,id,getName,room,kind)}
function NetUIPhone(root,tr,id,getName,room,kind){
  const P={root,tr,id,getName,room:room||null,v:null,vk:'',key:'',vals:{},sent:null,cv:null,cid:null,undo:[],col:'#16181d',sz:1,seatsOK:true,multi:true,views:{},as:null,asName:null,cover:null};
  const send=m=>P.send(m),tvNow=()=>Date.now()+P.off;
  netPhoneBase(P,kind,m=>{if(m.type=='live'){if(!m.for||m.for==(P.as||P.id))live(m);return}if(m.type=='view'&&!m.for){if(m.sp&&P.seats().length<2)return netCardsShow(P,m.sp);if(netCards.on)netCardsHide()}const who=m.for||P.id,s=JSON.stringify(m);if(P.views[who]&&P.views[who].s==s)return;P.views[who]={s,m};pickSeat()});
  // with several people on one phone: show whoever has something to do. Switching people shows a "pass the phone" screen first
  const NOACT=['goback','next','leave','endgame','again','start','addbot','rmbot','bonk','noway'];
  const rank=v=>{const u=v&&v.ui;if(!u)return 0;if(u.blocks.some(b=>(b.t=='gs'||b.t=='ar')&&b.mine||b.t=='prc'&&b.v.go))return 2;if(u.buzz||u.blocks.some(b=>['text','pick','submit','range','sling','tag','sendpic'].includes(b.t)||(b.t=='grid'&&(b.ok||[]).length)||(b.t=='canvas'&&!b.lock)))return 2;return u.blocks.some(b=>b.t=='btn'&&!NOACT.includes(b.a)&&!b.off)?1:0};
  function pickSeat(){const ss=P.seats().filter(x=>P.views[x.id]);if(!ss.length)return;const cur=ss.find(x=>x.id==(P.as||P.id))||ss[0];
    let best=cur,br=rank(P.views[cur.id].m);if(br<2)for(const x of ss){const r=rank(P.views[x.id].m);if(r>br){best=x;br=r}}
    const changed=best.id!=(P.as||P.id);P.as=best.id==P.id?null:best.id;P.asName=best.id==P.id?null:best.name;
    if(changed&&ss.length>1&&br>=1){P.cover=best.name;P.key='';P.vk='';P.v=P.views[best.id].m;return showCover()}
    if(P.cover)return;const m=P.views[best.id].m,s=JSON.stringify(m);if(s==P.vk)return;P.vk=s;P.v=m;if(changed)P.key='';update();guideHL()}
  // make it obvious when it's your turn: a big banner, a buzz, and a glowing edge while it lasts
  function isTurn(u){return !!(u&&(u.turn||u.blocks.some(b=>b.t=='prompt'&&(/^Your turn/.test(b.small||'')||/^Your turn/.test(b.h||'')))))}
  function turnBanner(){const d=document.createElement('div');d.className='pturn';d.innerHTML='<b>YOUR TURN!</b>';root.appendChild(d);setTimeout(()=>d.remove(),1800)}
  // card details: tap a card when you can’t play it, or hold any card
  function showInfo(btn){const blk=ui().blocks.find(x=>x.t=='hand'&&x.id==btn.dataset.hb);if(!blk)return;const c=blk.cards.find(x=>String(x[0])==btn.dataset.hc);if(!c)return;
    const [,e,n,d,k]=c,more=NET_INFO[k];const o=document.createElement('div');o.className='pinfo';
    o.innerHTML=`<div class="pinfoc k-${k}"><span>${e}</span><h2>${escHtml(n)}</h2>${d?`<p class="s">${escHtml(d)}</p>`:''}${more?`<p>${escHtml(more)}</p>`:''}<small>Tap anywhere to close</small></div>`;
    o.addEventListener('click',ev=>{ev.stopPropagation();o.remove()});root.querySelectorAll('.pinfo').forEach(x=>x.remove());root.appendChild(o);try{navigator.vibrate&&navigator.vibrate(20)}catch(z){}}
  root.addEventListener('pointerdown',e=>{const b=e.target.closest('.phc');if(!b)return;clearTimeout(P.lpT);P.lp=false;P.lpT=setTimeout(()=>{P.lp=true;showInfo(b)},450)});
  // buttons where a moment matters (class "now") go off when touched, not when let go, so a screen that changes under your finger can't eat the tap
  root.addEventListener('pointerdown',e=>{const b=e.target.closest('button.now');if(!b||P.dead)return;b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');try{navigator.vibrate&&navigator.vibrate(25)}catch(z){}send({type:b.dataset.a,val:b.dataset.val})});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>root.addEventListener(t,()=>clearTimeout(P.lpT)));
  root.addEventListener('contextmenu',e=>{if(e.target.closest('.phc'))e.preventDefault()});
  function showCover(){root.innerHTML=`<div class="nph ncover"><p>📱 Pass the phone to</p><h1>${escHtml(P.cover)}</h1><button class="gold" data-a="uncover">I’m ${escHtml(P.cover)}. Show me!</button></div>`}
  const myName=()=>P.asName||getName();
  const ui=()=>P.v&&P.v.ui;
  function update(){const u=ui();if(!u||P.cover)return;const kp=P.v.rl&&root.querySelector('.pask.nrls,.pask.nrlk'); // the game can move on while the host is deciding
    if(u.key!=P.key){const t=isTurn(u),nw=t&&!P.wasTurn;P.wasTurn=t;if(u.buzz||nw)try{navigator.vibrate&&navigator.vibrate(nw?[120,80,120]:150)}catch(e){}const ae=document.activeElement,foc=ae&&root.contains(ae)&&ae.dataset&&ae.dataset.in;if(foc&&P.carry)P.carry[foc]=ae.value;P.key=u.key;P.vals=P.carry||{};P.carry=null;P.sent=null;P.wtry=0;root.querySelectorAll('.pask').forEach(x=>x.remove());if(u.calm&&P.soft==soft(u)){const n=root.querySelector('.nph');n.classList.toggle('myturn',t);const hd=n.querySelector('.nphT span:last-child');if(hd)hd.textContent=u.head||'';patch(u)}else full();if(nw&&!u.calm)turnBanner();
      if(foc){const x=root.querySelector(`input[data-in="${foc}"]`);if(x&&x.value){x.focus();try{x.setSelectionRange(x.value.length,x.value.length)}catch(e){}}}}
    else if(root.querySelectorAll('[data-b]').length!=u.blocks.length){const a=document.activeElement,f=a&&root.contains(a)&&a.dataset&&a.dataset.in,at=f&&a.selectionStart;full();if(f){const x=root.querySelector(`input[data-in="${f}"]`);if(x){x.focus();try{x.setSelectionRange(at,at)}catch(e){}}}}
    else patch(u);
    ruleBtn();if(kp&&!kp.isConnected)root.appendChild(kp);root.querySelectorAll('.psl canvas').forEach(slingInit);const wk=u.blocks.find(b=>b.t=='whose');if(wk)whoseChk(wk)}
  // a "calm" screen (Mao, Meow) goes from turn to turn without being drawn again: only what's different is touched, so nothing jumps or replays
  const soft=u=>u.blocks.map(b=>b.t).join()+!!u.timer;
  function patch(u){u.blocks.forEach((b,i)=>{const el=root.querySelector(`[data-b="${i}"]`);if(b.t=='gs')return gsMount(el,b);if(b.t=='ar')return arMount(el,b);if(b.t=='prc')return el&&prcMount(el,b,tvNow,m=>send(m));if(!el||b.t=='canvas'||b.t=='text'||b.t=='range'||b.t=='name'||b.t=='whose'||(b.t=='sling'&&P.slDrag))return;const h=block(b,i);if(el.dataset.h!==h){el.dataset.h=h;if(u.calm){const t=document.createElement('div');t.innerHTML=h;netMorph(el,t)}else el.innerHTML=h}})}
  function full(){const u=ui(),old=root.firstElementChild,at=(u.calm&&P.soft||P.drawn==u.key)&&old?old.scrollTop:0;P.drawn=u.key;P.soft=u.calm?soft(u):null;const inp=root.querySelector('#nmIn'),typing=inp&&document.activeElement===inp?{v:inp.value,s:inp.selectionStart}:null;
    let h=`<div class="nphT"><span>● ${escHtml(myName())}${P.v.host?' · host':''}</span><span>${escHtml(u.head||'')}</span></div>`;
    if(u.timer)h+=`<div class="dttime"><i class="dtfill"></i><b class="dtsec"></b></div>`;
    const one=(b,i)=>`<div class="pb pb-${b.t}" data-b="${i}">${block(b,i)}</div>`,k=u.fin?u.blocks.length-2:u.blocks.length;
    h+=u.blocks.slice(0,k).map(one).join('')+(u.fin?`<div class="pfin">${u.blocks.slice(k).map((b,i)=>one(b,i+k)).join('')}</div>`:'');
    root.innerHTML=`<div class="nph pph pk-${kind}${isTurn(u)?' myturn':''}">${h}</div>`;
    if(at)root.firstElementChild.scrollTop=at;root.querySelectorAll('[data-b]').forEach(el=>{el.dataset.h=el.innerHTML});u.blocks.forEach((b,i)=>{const el=root.querySelector(`[data-b="${i}"]`);if(b.t=='gs')gsMount(el,b);if(b.t=='ar')arMount(el,b);if(b.t=='prc')prcMount(el,b,tvNow,m=>send(m))});
    const w=root.querySelector('.pcvw');if(w)w.appendChild(picture(u.blocks.find(b=>b.t=='canvas')));
    root.querySelectorAll('.psl canvas').forEach(slingInit);
    root.querySelectorAll('input[data-in]').forEach(x=>x.addEventListener('input',()=>{P.vals[x.dataset.in]=x.value;const l=x.dataset.max&&root.querySelector(`[data-rv="${x.dataset.in}"]`);if(l)l.textContent=rangeTxt(+x.value,+x.dataset.max)}));
    if(typing){const n=root.querySelector('#nmIn');if(n){n.value=typing.v;n.focus();try{n.setSelectionRange(typing.s,typing.s)}catch(e){}}}}
  // a game show: the same screens as playing alone (src/games/shows/screens.js), with the clock kept by the TV
  function gsMount(el,b){if(!el)return;el.dataset.gsroot='1';el._now=tvNow;gsBind(el,(a,x)=>{if(a=='right'){const r=(P.v.rl||[])[0];return r&&ruleAsk(r)}
    if(a=='unsay'||a=='fixto'){const v=ui().blocks.find(z=>z.t=='gs').v,s=t=>`“${t}”`,go=()=>send({type:'gs',a,x});if(a=='unsay')return askBox(`Take back ${s(v.uns?v.uns[1]:'that')}?`,['It will count as a miss, and the points come off.'],'Leave it','Yes, take it back',go);const r=(v.fxl||[]).find(r=>r[0]==x[0]),t=(v.fxa||[]).find(r=>r[0]==x[1]);if(r)return askBox(t?`Count ${s(r[2])} as ${s(t[1])}?`:`Count ${s(r[2])} as wrong?`,['The scores for this round will be added up again.'],'Leave it','Yes, change it',go)}
    const c=ui().blocks.find(z=>z.t=='gs');send({type:'gs',a,x,pn:c&&c.v.pn})});gsPaint(el,b.v,b.m);gsShow(b.v,'ph',el,b.m,{vol:.7})}
  // golf and bowling: a moving picture that goes on by itself. It's kept when the rest of the screen is drawn again (src/party/arcade.js)
  function arMount(el,b){if(!el)return;const k=(P.as||P.id)+b.k+b.v.key;if(!P.ar||P.ar.key!=k)P.ar={key:k,el:Object.assign(document.createElement('div'),{className:'arbox ar-'+b.k})};if(P.ar.el.parentNode!=el){el.innerHTML='';el.appendChild(P.ar.el)}arFeed(P.ar.el,b.k,b.v,tvNow,m=>send(m))}
  function block(b,i){const v=P.v;
    switch(b.t){
      case 'name':return `<div class="ncard"><label for="nmIn"><b>Your name${b.host?' · you’re the host':''}</b></label><div class="nname"><input id="nmIn" maxlength="16" value="${escHtml(getName())}" autocomplete="off"><button data-a="rename">Save</button></div><button class="nkid${D.set.netKid?' on':''}" data-a="kid">${D.set.netKid?'🧒 Kid mode is on: more time, easier spelling':'🧒 I’m a kid'}</button></div>`;
      case 'players':return `<div class="ncard"><small>${escHtml(b.label)}</small><div class="dtlist">${b.items.map((n,i)=>`<span>${escHtml(n)}${b.ids&&b.ids[i]&&!String(b.ids[i]).startsWith(P.id)?`<button class="nkick" data-a="kick" data-id="${escHtml(b.ids[i])}" data-n="${escHtml(n)}" aria-label="Take ${escHtml(n)} off the table">✕</button>`:''}</span>`).join('')}</div></div>`;
      case 'games':return netChooser(b.cur);
      case 'opt':return `<div class="ngame"><span>${escHtml(b.label)}</span>${b.opts.map(([val,l])=>`<button data-opt="${b.id}" data-val="${val}" class="${val==b.val?'on':''}">${escHtml(l)}</button>`).join('')}</div>`;
      case 'msg':return `<div class="dtmsg"><h2>${escHtml(b.h)}</h2>${b.p?`<p>${escHtml(b.p)}</p>`:''}</div>`;
      case 'prompt':return `<div class="pprompt">${b.small?`<small>${escHtml(b.small)}</small>`:''}<b>${escHtml(b.h)}</b>${b.p?`<span>${escHtml(b.p)}</span>`:''}</div>`;
      case 'look':return `<div class="plook"><i>📺</i><b>Look at the TV!</b><span></span></div>`;
      case 'note':return `<p class="nnote">${escHtml(b.p)}</p>`;
      case 'text':return `<input class="ptext" data-in="${b.id}" maxlength="${b.max||24}" placeholder="${escHtml(b.ph||'')}" autocomplete="off" autocapitalize="off" value="${escHtml(P.vals[b.id]||'')}">`;
      case 'pick':return `<div class="ppick">${b.opts.map(([val,l])=>`<button data-pick="${b.id}" data-val="${val}" class="${String(P.vals[b.id])==String(val)?'on':''}">${escHtml(l)}</button>`).join('')}</div>`;
      case 'btn':return `<button class="${b.gold?'gold':''}${b.end?' nend':''}" data-a="${b.a}"${b.val!=null?` data-val="${escHtml(String(b.val))}"`:''}${b.off?' disabled':''}>${escHtml(b.label)}</button>`;
      case 'handbtn':return `<button data-a="${b.a}" data-hand="${b.id}">${escHtml(b.label)}</button>`; // does something with the card that's picked in a hand
      case 'submit':return `<button class="gold" data-a="submit">${escHtml(b.label||'Send')}</button>`;
      case 'feed':return `<div class="pfeed">${b.items.map(x=>`<span class="${x.ok?'ok':''}">${escHtml(x.t)}</span>`).join('')}</div>`;
      case 'canvas':{const z=netZ(),tab=document.documentElement.classList.contains('ntab'),side=tab&&innerWidth>innerHeight*1.15, // a sideways tablet: the drawing on the left, the colors beside it
          W=Math.min((root.clientWidth||390)/z,tab?(side?940:660):9e9),H=(root.clientHeight||844)/z,sz=Math.max(200,side?Math.min(W*.64,H-(b.extra||330)+160):Math.min(W-40,H-(b.extra||330)));
        return `<div class="${side?'pcside':''}"><div class="pcvw" style="width:${sz}px;height:${sz}px"></div><div class="pctool">${b.ink?`<div class="pink"><i style="width:100%"></i></div>`:''}
          <div class="dtpal">${DTPAL.map(c=>`<button data-col="${c}" aria-label="Color" style="background:${c}" class="${c==P.col?'on':''}"></button>`).join('')}</div>
          <div class="dttools pt5">${DTSZ.map((s,j)=>`<button data-sz="${j}" aria-label="Brush size" class="${!P.fill&&P.sz==j?'on':''}"><i style="width:${4+j*6}px;height:${4+j*6}px;background:${P.col}"></i></button>`).join('')}<button data-a="fill" class="${P.fill?'on':''}" aria-label="Fill">🪣</button><button data-a="undo" aria-label="Undo">↶</button><button data-a="clear" aria-label="Clear">🗑</button></div></div></div>`}
      case 'ar':case 'prc':return ''; // drawn by arMount and prcMount
      case 'leave':return `<button class="nleave" data-a="leave">Leave the table</button>`;
      case 'lineup':return nmGrid(b); // Not Me! (src/party/not-me.js)
      case 'html':return `<div class="phtml">${b.h}</div>`; // drawn by the TV page itself
      case 'grid':{const ok=new Set(b.ok||[]);return `<div class="pgrid"><i></i>${[...'ABCDEF'].map(L=>`<b>${L}</b>`).join('')}${b.cells.map((h,k)=>(k%6==0?`<b>${k/6+1}</b>`:'')+`<button data-a="${b.a}" data-val="${k}" class="${ok.has(k)?'ok':''}${k==b.hl?' bad':''}"${ok.has(k)?'':' disabled'}>${h}</button>`).join('')}</div>`}
      // match each answer to a name: tap an answer, then a name. A name goes to one answer; tapping it again moves it
      case 'match':{const v=P.vals[b.id]=P.vals[b.id]||{},free=b.rows.filter(r=>!r[2]&&v[r[0]]==null),nm=j=>(b.names.find(x=>x[0]==j)||[])[1]||'';if(P.mrow==null||P.mkey!=b.k||!b.rows.some(r=>r[0]==P.mrow&&!r[2])){P.mkey=b.k;P.mrow=free.length?free[0][0]:null}const used=Object.values(v).map(String);
        return `<div class="pmat">${b.rows.map(([r,t,own])=>`<button data-mr="${r}" class="${own?'own':P.mrow==r?'cur':''}"${own?' disabled':''}><i>${'ABCDEF'[r]}</i><span>${escHtml(t)}</span><b>${own?'You!':v[r]!=null?escHtml(nm(v[r])):'?'}</b></button>`).join('')}</div><div class="pnames">${b.names.map(([j,n])=>`<button data-mn="${j}" class="${used.includes(String(j))?'used':''}">${escHtml(n)}</button>`).join('')}</div>`}
      // everybody's truths and lies at once: under each one, is it true and whose is it. Anything can be changed until it's sent. A name used more than three times turns red, and so does a blank after trying to send
      case 'whose':{const v=P.vals[b.id]=P.vals[b.id]||{};b.rows.forEach(r=>{if(!r[2]&&!v[r[0]])v[r[0]]={n:null,l:0}});
        return `<div class="pwho">${b.rows.map(([r,t,own])=>{if(own)return `<div class="pwr own"><p><i>${r+1}</i><span>${escHtml(t)}</span></p><small>This one’s yours</small></div>`;const x=v[r];
          return `<div class="pwr" data-r="${r}"><p><i>${r+1}</i><span>${escHtml(t)}</span></p><div><select data-wl="${r}" aria-label="True or a lie, number ${r+1}"><option value="0"${x.l?'':' selected'}>Truth</option><option value="1"${x.l?' selected':''}>Lie</option></select><select data-wn="${r}" aria-label="Whose is number ${r+1}"><option value=""${x.n==null?' selected':''}>Tap to choose</option>${b.names.map(([j,n])=>`<option value="${j}"${x.n===j?' selected':''}>${escHtml(n)}</option>`).join('')}</select></div></div>`}).join('')}</div>`}
      case 'tag':return `<div class="pcool" data-until="${b.until||0}" data-cool="${b.cool}"><i></i><b></b></div><div class="pnames big${b.cap?' cap':''}">${b.names.map(([j,n])=>`<button data-tag="${j}" class="${b.ok.includes(j)?'ok':b.no.includes(j)?'no':''}"${b.ok.includes(j)||b.no.includes(j)?' disabled':''}>${b.ok.includes(j)?'✓ ':''}${escHtml(n)}</button>`).join('')}</div>`;
      case 'sets':return impCard(b); // the host's own questions, words or cards
      case 'review':return `<div class="prev">${b.rows.map(([j,n,t,off,who])=>`<button data-a="rv" data-n="${j}" class="${off?'off':''}"><small>${escHtml(n)}${who?` · mentions ${escHtml(who)}`:''}</small><span>${escHtml(t).replace(/\n/g,'<br>')}</span><b>${off?'🚫 Hidden':'Showing'}</b></button>`).join('')}</div>`;
      case 'chips':return b.items.length?`<div class="dtlist">${b.items.map(n=>`<span>${escHtml(n)}<button class="nkick" data-a="${b.a}" data-val="${escHtml(n)}" aria-label="Remove ${escHtml(n)}">✕</button></span>`).join('')}</div>`:'';
      case 'photo':{const p=((P.pho||{})[P.as||P.id]||[])[b.n],v=P.vals[b.id]=P.vals[b.id]||{tags:[]};v.has=p?1:0;
        return `${p?`<img class="pphoto${b.cap?' sm':''}" src="${p}" alt="Your photo">`:`<div class="pprompt"><b>${b.cap?'Pick a photo. Anything goes!':'Pick a photo of people everyone here knows'}</b><span>It stays on your phone until its turn, and nobody keeps it.</span></div>`}<button class="${p?'':'gold'}" data-a="pickpic">${p?'Pick a different one':'📷 Choose a photo'}</button>${p&&!b.cap?`<div class="pprompt"><b>Who’s in it?</b></div><div class="pnames">${b.names.map(([j,n])=>`<button data-tg="${j}" class="${v.tags.includes(j)?'ok':''}">${v.tags.includes(j)?'✓ ':''}${escHtml(n)}</button>`).join('')}</div>`:''}`}
      case 'sendpic':{const id=P.as||P.id,p=((P.pho||{})[id]||[])[b.n];if(P.psent!=b.k+id||Date.now()-P.psentAt>6000){P.psent=b.k+id;P.psentAt=Date.now();send({type:'pic',k:b.k,img:p||'',tmp:1})}return ''}
      case 'range':{const v=+(P.vals[b.id]??b.val);P.vals[b.id]=v;return `<div class="prange"><b class="prv" data-rv="${b.id}">${rangeTxt(v,b.max)}</b><input type="range" data-in="${b.id}" data-max="${b.max}" min="1" max="${b.max}" step="1" value="${v}"><div class="prends"><span>⬆ Top</span><span>Bottom ⬇</span></div></div>`}
      case 'hand':{const sel=P.vals[b.id]||[];if(!b.cards.length)return `<p class="nnote">No cards</p>`;
        return `<div class="phand${b.view?' view':''}">${b.cards.map(([id,e,n,d,k])=>`<button data-hc="${id}" data-hb="${b.id}" class="phc k-${k}${sel.includes(String(id))?' on':''}${b.play&&['defuse','noway'].includes(k)||b.dim&&b.dim.includes(id)?' dim':''}${b.hl&&b.hl.includes(id)?' hl':''}"><span>${e}</span><b>${escHtml(n)}</b><small>${escHtml(d)}</small></button>`).join('')}</div>${b.cards.some(c=>NET_INFO[c[4]])?`<p class="phint">${b.view?'Tap':'Press and hold'} a card to read what it does</p>`:''}`}
      case 'peek':return `<div class="ppeek"><small>Top of the pile →</small>${b.cards.map(([id,e,n])=>`<span><i>${e}</i>${escHtml(n)}</span>`).join('')}</div>`;
      case 'sling':return `<div class="psl${b.turn?' on':''}"><canvas width="360" height="430" data-s="${escHtml(JSON.stringify(b.splats))}" data-turn="${b.turn?1:0}" data-k="${b.k}"></canvas><small>${b.turn?'Pull the paint back (down), aim, and let go!':b.step=='aim'?escHtml(b.who)+' is aiming… you can practice':'Splat! Guess now'}</small></div>`;
    }return ''}
  function guideHL(){const g=root.querySelector('.cpg');if(!g)return;const ks=new Set([...root.querySelectorAll('.phc.on')].map(e=>[...e.classList].find(x=>x.startsWith('k-'))));
    g.querySelectorAll('[data-gk]').forEach(r=>r.classList.toggle('on',r.dataset.gk.split(' ').some(k=>ks.has('k-'+k))));g.classList.toggle('pick',ks.size>0)} // the picture guide follows the card you picked
  function rangeTxt(v,max){const o=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');return v<=1?'On top: the very next card!':v>=max?'At the very bottom':`${o(v)} card from the top`}
  // ---- the paint slingshot: pull back below the board; the dotted line shows where the paint will land ----
  function slingInit(c){if(c._sl)return;c._sl=1;const x=c.getContext('2d'),turn=c.dataset.turn=='1',splats=JSON.parse(c.dataset.s||'[]'),k=+c.dataset.k,AX=180,AY=385,M=[30,10,300];
    let drag=null;
    const tgt=(fx,fy)=>[Math.max(M[0],Math.min(M[0]+M[2],AX+(AX-fx)*2.2)),Math.max(M[1],Math.min(M[1]+M[2],AY+(AY-fy)*2.2))];
    const paint=()=>{x.clearRect(0,0,360,430);x.fillStyle='#2b2f3a';x.beginPath();x.roundRect?x.roundRect(M[0],M[1],M[2],M[2],14):x.rect(M[0],M[1],M[2],M[2]);x.fill();
      x.save();x.beginPath();x.rect(M[0],M[1],M[2],M[2]);x.clip();splats.forEach(([sx,sy,col])=>{x.fillStyle=col;x.globalAlpha=.85;x.beginPath();x.arc(M[0]+sx*M[2],M[1]+sy*M[2],PEEK_SIZE.r*M[2],0,7);x.fill();x.globalAlpha=1});x.restore();
      x.strokeStyle='#8d5524';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(AX,AY+40);x.lineTo(AX,AY+12);x.moveTo(AX,AY+12);x.lineTo(AX-34,AY-14);x.moveTo(AX,AY+12);x.lineTo(AX+34,AY-14);x.stroke();
      const bx=drag?drag[0]:AX,by=drag?drag[1]:AY-10;
      x.strokeStyle='#ffd75e';x.lineWidth=4;x.beginPath();x.moveTo(AX-34,AY-14);x.lineTo(bx,by);x.lineTo(AX+34,AY-14);x.stroke();
      x.fillStyle=turn?PEEK_COL[splats.length%PEEK_COL.length]:'#777';x.beginPath();x.arc(bx,by,12,0,7);x.fill();
      if(drag){const [tx,ty]=tgt(drag[0],drag[1]);x.setLineDash([6,8]);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;x.beginPath();x.moveTo(bx,by);x.lineTo(tx,ty);x.stroke();x.setLineDash([]);
        x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(tx,ty,PEEK_SIZE.r*M[2],0,7);x.moveTo(tx-10,ty);x.lineTo(tx+10,ty);x.moveTo(tx,ty-10);x.lineTo(tx,ty+10);x.stroke()}
      if(!drag&&turn&&!c._sent)hint();
      if(!turn&&!drag){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,0,360,430)}};
    const hint=()=>{const t=(performance.now()%1800)/1800,pull=t<.55?Math.sin(t/.55*Math.PI/2):t<.7?1:1-(t-.7)/.3,gy=AY-10+pull*40,gx=AX-pull*6; // a ghost finger pulls the pouch back
      x.save();x.globalAlpha=.55;x.strokeStyle='#ffd75e';x.lineWidth=3;x.beginPath();x.moveTo(AX-34,AY-14);x.lineTo(gx,gy);x.lineTo(AX+34,AY-14);x.stroke();
      x.fillStyle='#fff';x.beginPath();x.arc(gx,gy,12,0,7);x.fill();x.globalAlpha=1;
      if(t>.35&&t<.75){x.setLineDash([5,7]);x.strokeStyle='rgba(255,255,255,'+(t<.7?.7:.3)+')';x.lineWidth=2;x.beginPath();x.moveTo(gx,gy);x.lineTo(AX+6*2.2,M[1]+60);x.stroke();x.setLineDash([])}
      x.font='34px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.fillText('👆',gx+4,gy+44);
      const ay=AY-60+Math.sin(performance.now()/180)*5;x.fillStyle='#ffd75e';x.strokeStyle='#16181d';x.lineWidth=3; // a bouncing arrow: pull DOWN
      [-1,1].forEach(sd=>{const ax=AX+sd*92;x.beginPath();x.moveTo(ax-9,ay);x.lineTo(ax+9,ay);x.lineTo(ax+9,ay+22);x.lineTo(ax+20,ay+22);x.lineTo(ax,ay+44);x.lineTo(ax-20,ay+22);x.lineTo(ax-9,ay+22);x.closePath();x.stroke();x.fill()});
      x.font='700 18px Barlow,sans-serif';x.fillStyle='#fff';x.fillText('Pull back',AX,AY-58);x.restore()};
    const loop=()=>{if(!c.isConnected||c._sent||!turn)return;if(!drag)paint();requestAnimationFrame(loop)};
    const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*430/r.height]};
    c.addEventListener('pointerdown',e=>{if(c._sent)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(z){}drag=pt(e);P.slDrag=1;paint()});
    c.addEventListener('pointermove',e=>{if(!drag)return;drag=pt(e);paint()});
    const up=()=>{if(!drag)return;const d=drag;drag=null;P.slDrag=0;if(!turn){paint();return toast('Just practice! Wait for your turn')}if(Math.hypot(d[0]-AX,d[1]-AY)<30){paint();return}
      const [tx,ty]=tgt(d[0],d[1]);c._sent=1;try{navigator.vibrate&&navigator.vibrate(40)}catch(z){}
      send({type:'fling',k,x:(tx-M[0])/M[2],y:(ty-M[1])/M[2]});paint()};
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',()=>{drag=null;P.slDrag=0;paint()});
    paint();if(turn)requestAnimationFrame(loop)}
  // Two Truths, everybody's at once: how many are blank, who's been picked more than three times, and the red that goes with it
  function whoseChk(bk){const v=P.vals[bk.id]||{},rows=bk.rows.filter(r=>!r[2]).map(r=>r[0]),use={};rows.forEach(r=>{const n=(v[r]||{}).n;if(n!=null)use[n]=(use[n]||0)+1});const over=bk.names.filter(([j])=>use[j]>3).map(([j,n])=>[j,n,use[j]]),blank=rows.filter(r=>(v[r]||{}).n==null).length;
    root.querySelectorAll('select[data-wn]').forEach(e=>{const n=(v[e.dataset.wn]||{}).n;e.classList.toggle('bad',n==null?!!P.wtry:use[n]>3);e.classList.toggle('none',n==null)});return{blank,over}}
  root.addEventListener('change',e=>{const d=e.target.dataset;if(P.dead||!d||d.wn==null&&d.wl==null)return;const bk=ui().blocks.find(x=>x.t=='whose'),v=P.vals[bk.id],r=d.wn??d.wl,x=v[r]=v[r]||{n:null,l:0};if(d.wn!=null)x.n=e.target.value===''?null:+e.target.value;else x.l=+e.target.value;send({type:'mpart',k:bk.k,v});whoseChk(bk)});
  // a question over the screen, with two answers. yes is the quieter one
  function askBox(h,ps,no,yes,f){const o=document.createElement('div');o.className='pask';o.innerHTML=`<div role="dialog"><h2>${escHtml(h)}</h2>${ps.map(p=>`<p>${escHtml(p)}</p>`).join('')}<button class="gold" data-k="no">${escHtml(no)}</button><button class="ghost" data-k="yes">${escHtml(yes)}</button></div>`;o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;o.remove();if(b.dataset.k=='yes')f()});root.querySelectorAll('.pask').forEach(x=>x.remove());root.appendChild(o);return o}
  // the host changes a ruling: a small button at the top while there's anything to change, a list of what was said, and always a question first
  function ruleBtn(){const l=P.v.rl,hd=root.querySelector('.nph .nphT');let b=root.querySelector('.nrlb');if(!l||!hd){if(b)b.remove();if(!l)root.querySelectorAll('.nrls').forEach(x=>x.remove());return}
    if(!b){b=document.createElement('button');b.className='nrlb';b.dataset.a='rules';b.textContent='⚖️ Rulings';b.setAttribute('aria-label','Change a ruling');hd.insertBefore(b,hd.lastElementChild)}}
  function ruleList(){const l=P.v.rl||[];root.querySelectorAll('.pask').forEach(x=>x.remove());const o=document.createElement('div');o.className='pask nrls';
    o.innerHTML=`<div role="dialog"><h2>Change a ruling</h2><div class="nrll">${l.map((r,i)=>`<button data-r="${i}">${r.q?`<small>${escHtml(r.q)}</small>`:''}<b>${r.ok?'✓':r.ok===0?'✗':'💬'} “${escHtml(r.x)}”</b><small>${escHtml(r.n)}${r.ok?', counted':r.ok===0?', not counted':''}</small></button>`).join('')}</div><button class="ghost" data-k="no">Close</button></div>`;
    o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;o.remove();if(b.dataset.r!=null)ruleAsk(l[+b.dataset.r])});root.appendChild(o)}
  function ruleAsk(r){if(!r.to)return void askBox(r.h,[r.p,'Everybody will see that you changed it.'],'Leave it',r.y||'Yes, change it',()=>send({type:'ruling',id:r.id})).classList.add('nrlk');
    const o=document.createElement('div');o.className='pask nrls';o.innerHTML=`<div role="dialog"><h2>${escHtml(r.h)}</h2><div class="nrll">${r.to.map(([k,t],i)=>`<button data-r="${i}"><b>${escHtml(t)}</b></button>`).join('')}</div><button class="ghost" data-k="no">Never mind</button></div>`;
    o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;o.remove();const t=b.dataset.r!=null&&r.to[+b.dataset.r];if(t)askBox(`Count “${r.x}” and “${t[1]}” as the same?`,[r.p,'Everybody will see that you changed it.'],'Leave it','Yes, they match',()=>send({type:'ruling',id:r.id,pick:t[0]})).classList.add('nrlk')});root.appendChild(o)}
  const redo=t=>{const u=ui(),i=u.blocks.findIndex(b=>b.t==t),el=root.querySelector(`[data-b="${i}"]`);if(el)el.innerHTML=el.dataset.h=block(u.blocks[i],i)};
  // ---- a photo: made small here, on the phone, which also leaves behind where and when it was taken. It isn't sent until the TV asks for it ----
  function pickPic(){const f=P.file=document.createElement('input'),who=P.as||P.id,at=ui().blocks.find(b=>b.t=='photo').n;f.type='file';f.accept='image/*';f.style.display='none';document.body.appendChild(f);
    f.onchange=()=>{const x=f.files&&f.files[0];f.remove();if(!x)return;const url=URL.createObjectURL(x),im=new Image(),done=()=>URL.revokeObjectURL(url);im.onerror=()=>{done();toast('That photo can’t be opened. Try another one')};
      im.onload=()=>{let s=1000,q=.78,out='';for(let n=0;n<9;n++){const k=Math.min(1,s/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<180000)break;if(q>.55)q-=.1;else s*=.82}
        done();const all=P.pho=P.pho||{};(all[who]=all[who]||[])[at]=out;const now=ui()&&ui().blocks.find(b=>b.t=='photo');if(now&&now.n==at&&who==(P.as||P.id)){const v=P.vals.p;if(v)v.tags=[];redo('photo')}};im.src=url};f.click()}
  P.coolT=setInterval(()=>{const c=root.querySelector('.pcool');if(!c)return;const left=+c.dataset.until-tvNow(),on=left>0;c.classList.toggle('on',on);c.parentNode.classList.toggle('cold',on);if(on){c.children[1].textContent=`Wrong! Wait ${Math.ceil(left/1000)}…`;c.firstChild.style.width=Math.min(100,left/c.dataset.cool/10)+'%'}},100);
  // ---- live drawing: strokes go to the TV as you draw ----
  function picture(b){
    if(P.cv&&P.cid==b.cid){P.lock=b.lock;P.inkMax=b.ink||0;if(P.piece!=b.piece){P.piece=b.piece;P.used=0;inkBar()}bgSet(b);return P.cv}
    const c=document.createElement('canvas');c.width=c.height=400;c.className='dtcv';const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,400,400);
    P.cv=c;P.cid=b.cid;P.lock=b.lock;P.inkMax=b.ink||0;P.piece=b.piece;P.used=0;P.undo=[];P.sid=0;P.buf=null;P.bg=null;P.bgImg=null;P.lv={};bgSet(b);
    const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)*400/r.width),Math.round((e.clientY-r.top)*400/r.height)]};
    let last=null;
    const out=()=>P.inkMax&&P.used>=P.inkMax;
    c.addEventListener('pointerdown',e=>{e.preventDefault();if(P.lock||out())return;try{c.setPointerCapture(e.pointerId)}catch(z){}
      const [px,py]=pt(e);
      if(P.fill){if(P.inkMax&&P.used>0)return toast('A fill needs a full ink bar. It uses the whole turn');P.undo.push(x.getImageData(0,0,400,400));if(P.undo.length>20)P.undo.shift();
        flush();dtFlood(x,px,py,P.col);P.sid++;send({type:'ink',cid:P.cid,sid:P.sid,col:P.col,sz:1,fill:1,pts:[px,py]});if(P.inkMax){P.used=P.inkMax;inkBar();send({type:'inkout',cid:P.cid,piece:P.piece})}return}
      P.undo.push(x.getImageData(0,0,400,400));if(P.undo.length>20)P.undo.shift();
      P.sid++;last=[px,py];x.fillStyle=P.col;x.beginPath();x.arc(px,py,DTSZ[P.sz]/2,0,7);x.fill();P.buf={sid:P.sid,col:P.col,sz:DTSZ[P.sz],pts:[px,py]}});
    c.addEventListener('pointermove',e=>{if(!last||P.lock)return;let [px,py]=pt(e);
      if(P.inkMax){const d=Math.hypot(px-last[0],py-last[1]),left=P.inkMax-P.used;if(left<=0){up();return}if(d>left){const k=left/d;px=Math.round(last[0]+(px-last[0])*k);py=Math.round(last[1]+(py-last[1])*k)}P.used+=Math.min(d,left);inkBar()}
      x.strokeStyle=P.col;x.lineWidth=DTSZ[P.sz];x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(px,py);x.stroke();last=[px,py];
      if(P.buf)P.buf.pts.push(px,py);if(out()){up();flush();send({type:'inkout',cid:P.cid,piece:P.piece})}});
    const up=()=>{last=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
    return c}
  function bgSet(b){if(!b.bg||b.bg==P.bg||!P.cv)return;P.bg=b.bg;const im=new Image();im.onload=()=>{if(P.bg!==b.bg)return;P.bgImg=im;const x=P.cv.getContext('2d');x.drawImage(im,0,0,400,400);P.undo=[]};im.src=b.bg} // a shared drawing: start from everything drawn so far
  function live(m){if(!P.cv||P.cid!=m.cid)return;const x=P.cv.getContext('2d'); // the other artist's strokes, as they draw
    if(m.img){const im=new Image(),c=P.cv;im.onload=()=>{if(P.cv===c){x.fillStyle='#fff';x.fillRect(0,0,400,400);x.drawImage(im,0,0,400,400)}};im.src=m.img;return}
    const p=(m.pts||[]).map(Number);if(p.length<2)return;if(m.fill)return dtFlood(x,Math.round(p[0]),Math.round(p[1]),m.col);
    P.lv=P.lv||{};const k=m.by+'-'+m.sid;let l=P.lv[k],i=0;x.strokeStyle=x.fillStyle=m.col;x.lineWidth=+m.sz||4;x.lineCap=x.lineJoin='round';
    if(!l){x.beginPath();x.arc(p[0],p[1],(+m.sz||4)/2,0,7);x.fill();l=[p[0],p[1]];i=2}
    for(;i<p.length;i+=2){x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(p[i],p[i+1]);x.stroke();l=[p[i],p[i+1]]}P.lv[k]=l}
  function inkBar(){const i=root.querySelector('.pink i');if(i)i.style.width=P.inkMax?Math.max(0,100*(1-P.used/P.inkMax))+'%':'100%'}
  function flush(){const b=P.buf;if(!b||!b.pts.length)return;send({type:'ink',cid:P.cid,sid:b.sid,col:b.col,sz:b.sz,pts:b.pts});b.pts=[]}
  P.fl=setInterval(flush,70);
  // ---- the clock, and sending when time is up ----
  P.tick=setInterval(()=>{const u=ui();if(!u)return;
    // an answer the table didn't take (or never got): ask again, and then give the button back. Not every screen has a clock, so this comes before that
    if(P.sent){if(Date.now()-P.sent.t0>8000)unsend();else if(Date.now()-P.sent.at>3000){P.sent.at=Date.now();send(P.sent.m)}}
    if(!u.timer)return;const left=Math.max(0,u.timer.end-tvNow());
    const f=root.querySelector('.dtfill'),s=root.querySelector('.dtsec');if(f){f.style.width=Math.min(100,100*left/u.timer.dur)+'%';f.classList.toggle('low',left<6000)}if(s)s.textContent=Math.ceil(left/1000);
    if(P.sent)return;
    if(left<400&&u.blocks.some(b=>b.t=='submit')&&P.autoK!=u.key+'@'+u.timer.end){P.autoK=u.key+'@'+u.timer.end;submit(true)}},200);
  function unsend(){const b=root.querySelector('[data-a="submit"]');if(b){b.disabled=false;b.textContent=P.sent.label||'Send'}P.sent=null}
  function submit(auto,sure){const u=ui();if(P.sent)return;const vals={};
    // the right number of cards: b.need says exactly how many, b.max the most, and otherwise it's at least one
    if(!auto)for(const b of u.blocks)if(b.t=='hand'&&!b.view){const n=(P.vals[b.id]||[]).length,k=b.need;if(k&&n!=k)return toast(n>k?`Pick just ${k}. You have ${n}`:n?`Pick ${k-n} more card${k-n==1?'':'s'}`:`Pick ${k} cards first`);if(!n)return toast('Tap a card first');if(b.max&&n>b.max)return toast(`No more than ${b.max} cards`)}
    root.querySelectorAll('input[data-in]').forEach(x=>{P.vals[x.dataset.in]=x.value});
    for(const b of u.blocks){if(b.t=='hand')vals[b.id]=P.vals[b.id]||[];if(b.t=='text'||b.t=='pick'||b.t=='range'||b.t=='match'||b.t=='whose'||b.t=='photo'){vals[b.id]=P.vals[b.id]??null;if(!auto&&b.need&&(vals[b.id]==null||vals[b.id]===''))return toast(b.need)}}
    const ph=u.blocks.find(b=>b.t=='photo');if(ph&&!auto){const v=vals[ph.id];if(!v||!v.has)return toast('Choose a photo first');if(!ph.cap&&!v.tags.length)return toast('Tap who’s in it')}
    const wb=u.blocks.find(b=>b.t=='whose');if(wb&&!auto&&sure!==1){P.wtry=1;const {blank,over}=whoseChk(wb);if(blank||over.length)return askBox('Not quite done',[...(blank?[`${blank==1?'One of them doesn’t':blank+' of them don’t'} have a name yet.`.replace('One of them doesn’t have','One of them doesn’t have')]:[]),...over.map(([,n,k])=>`You picked ${n} ${k} times. Everybody wrote three.`)],'Fix it','Send it anyway',()=>{if(ui()===u||ui()&&ui().key==u.key)submit(false,1)})}
    const m={type:'answer',k:u.k,vals};if(u.again){if(auto&&!Object.values(vals).some(v=>v))return;send(m);if(auto){P.carry={...P.vals};return} // out of time: keep their letters, they may still be typing
      P.vals={};root.querySelectorAll('input[data-in]').forEach(x=>{x.value='';x.focus()});return}
    const b=root.querySelector('[data-a="submit"]');P.sent={m,at:Date.now(),t0:Date.now(),label:b&&b.textContent};send(m);if(b){b.disabled=true;b.textContent='Sending…'}}
  root.addEventListener('click',e=>{if(P.dead)return;const b=e.target.closest('button');if(!b||b.disabled||b.classList.contains('now')&&e.detail)return;const a=b.dataset.a;
    if(a=='rules')return ruleList();
    if(a=='uncover'){P.cover=null;P.vk='';P.key='';pickSeat();return}
    if(a=='kick'){if(confirm(`Take ${b.dataset.n} off the table?`))send({type:'kick',id:b.dataset.id});return}
    if(a=='kid'){D.set.netKid=!D.set.netKid;save(false);P.send({type:'ping',kid:D.set.netKid?1:0});b.classList.toggle('on',!!D.set.netKid);b.textContent=D.set.netKid?'🧒 Kid mode is on: more time, easier spelling':'🧒 I’m a kid';return toast(D.set.netKid?'Kid mode on: more time, and close spelling counts':'Kid mode off')}
    if(a=='rename'){const n=(root.querySelector('#nmIn').value||'').trim().slice(0,16);if(!n)return toast('Type a name first');P.setName&&P.setName(n);P.vk='';P.key='';send({type:'ping'});return toast('Name saved')}
    if(b.dataset.mr!=null||b.dataset.mn!=null){const bk=ui().blocks.find(x=>x.t=='match'),v=P.vals[bk.id]=P.vals[bk.id]||{};if(b.dataset.mr!=null)P.mrow=+b.dataset.mr;else{const j=b.dataset.mn;if(P.mrow==null)return toast('Tap an answer first');const same=String(v[P.mrow])==j;for(const r in v)if(String(v[r])==j)delete v[r];if(!same){v[P.mrow]=+j;const open=bk.rows.filter(r=>!r[2]&&v[r[0]]==null);if(open.length)P.mrow=(open.find(r=>r[0]>P.mrow)||open[0])[0]}send({type:'mpart',k:bk.k,v})}return redo('match')}
    if(b.dataset.tag!=null){const bk=ui().blocks.find(x=>x.t=='tag');if(tvNow()<(bk.until||0))return;send({type:'tag',k:bk.k,n:+b.dataset.tag});b.classList.add('wait');return}
    if(b.dataset.tg!=null){const bk=ui().blocks.find(x=>x.t=='photo'),v=P.vals[bk.id],j=+b.dataset.tg;v.tags=v.tags.includes(j)?v.tags.filter(x=>x!=j):[...v.tags,j];return redo('photo')}
    if(a=='pickpic')return pickPic();
    if(impTap(root,b,send,(ui().blocks.find(x=>x.t=='sets')||{}).ty))return;
    if(b.dataset.game){if(b.dataset.game!=kind)send({type:'game',game:b.dataset.game});return}
    if(b.dataset.opt)return send({type:'opt',id:b.dataset.opt,val:b.dataset.val});
    if(b.dataset.hc&&P.lp){P.lp=false;return}
    if(b.dataset.hc){const blk=ui().blocks.find(x=>x.t=='hand'&&x.id==b.dataset.hb);if(!blk)return;if(blk.view)return showInfo(b);let s=(P.vals[blk.id]||[]).slice();const c=b.dataset.hc;if(blk.dim&&blk.dim.map(String).includes(c))return toast('You can’t play that card right now');
      s=s.includes(c)?s.filter(x=>x!=c):blk.one?[c]:[...s,c];if(blk.need&&s.length>blk.need)s.shift(); // one too many: the first one picked goes back
      P.vals[blk.id]=s;root.querySelectorAll(`[data-hb="${blk.id}"]`).forEach(x=>x.classList.toggle('on',s.includes(x.dataset.hc)));guideHL();return}
    if(b.dataset.pick){P.vals[b.dataset.pick]=b.dataset.val;root.querySelectorAll(`[data-pick="${b.dataset.pick}"]`).forEach(x=>x.classList.toggle('on',x==b));
      if(ui().blocks.some(x=>x.t=='pick'&&x.id==b.dataset.pick&&x.go))submit(false);return}
    if(b.dataset.col){P.col=b.dataset.col;root.querySelectorAll('[data-col]').forEach(x=>x.classList.toggle('on',x==b));root.querySelectorAll('[data-sz] i').forEach(i=>i.style.background=P.col);return}
    if(b.dataset.sz){P.sz=+b.dataset.sz;P.fill=false;root.querySelectorAll('[data-sz],[data-a="fill"]').forEach(x=>x.classList.toggle('on',x==b));return}
    if(a=='fill'){P.fill=!P.fill;root.querySelectorAll('[data-sz]').forEach(x=>x.classList.toggle('on',!P.fill&&+x.dataset.sz==P.sz));b.classList.toggle('on',P.fill);return}
    if(a=='undo'){if(P.lock)return;const u=P.undo.pop();if(u&&P.cv){P.cv.getContext('2d').putImageData(u,0,0);flush();send({type:'undo',cid:P.cid})}return}
    if(a=='clear'){if(P.lock||!P.cv)return;const x=P.cv.getContext('2d');P.undo.push(x.getImageData(0,0,400,400));x.fillStyle='#fff';x.fillRect(0,0,400,400);if(P.bgImg&&P.bg)x.drawImage(P.bgImg,0,0,400,400);flush();send({type:'clear',cid:P.cid});return}
    if(a=='leave'){P.seats().forEach(x=>P.send({type:'leave',from:x.id}));return P.onLeave&&P.onLeave()}
    if(a=='submit')return submit(false);
    if(b.dataset.hand){if(P.sent)return;const c=(P.vals[b.dataset.hand]||[])[0];if(c==null)return toast('Tap a card first');P.vals[b.dataset.hand]=[];return send({type:a,val:c})}
    if(b.dataset.ask&&!confirm(b.dataset.ask))return;
    if(a=='endgame'&&!ui().fin&&!confirm('End this game for everyone and go back to the game list?'))return;
    if(a)send({type:a,val:b.dataset.val,...(b.dataset.n!=null?{n:+b.dataset.n}:{})});
  });
  P.ro=new ResizeObserver(()=>{const u=ui();if(u&&u.blocks.some(b=>b.t=='gs'))return P.cover||patch(u);if(u&&!u.blocks.some(b=>b.t=='canvas'||b.t=='text'||b.t=='prc'||b.t=='sling'||b.t=='photo'||b.t=='whose'||b.t=='sets'))full()});P.ro.observe(root);
  P.halt=()=>{P.dead=true;clearInterval(P.ping);clearInterval(P.tick);clearInterval(P.fl);clearInterval(P.coolT);P.pho=null;P.ro.disconnect()};
  P.stop=()=>{P.halt();P.tr.close&&P.tr.close()};
  root.innerHTML='<div class="nph pph"><p class="nwait">Finding the TV table…</p></div>';return P;
}

