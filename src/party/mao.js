/* ===== Mao: the TV is the game master. It says what you did wrong, never what the rule is. The rules are in mao-rules.js; this is the TV and the phones ===== */
/* the mirror ball emoji is too new for plenty of phones and TVs, so this one is drawn */
const DISCO='<svg class="disco" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V14" stroke="#8d97ad" stroke-width="3"/><rect x="43" y="9" width="14" height="8" rx="2.500" fill="#8d97ad"/><circle cx="50" cy="56" r="40" fill="#6f7ea8"/><circle cx="46" cy="52" r="34" fill="#93a3c6"/><circle cx="42" cy="47" r="25" fill="#bccae2"/><circle cx="38" cy="43" r="13" fill="#eef3fb"/><g fill="#ff5fa2"><path d="M27 41L36 39 35 49 25 51ZM66 64L76 62 73 72 64 74Z"/></g><g fill="#ffd75e"><path d="M52 27L62 28 65 37 53 36ZM36 64L48 65 48 75 38 74Z"/></g><g fill="#4fdcff"><path d="M68 41L77 43 80 53 70 52ZM22 64L32 64 35 74 26 72Z"/></g><g fill="#a5f57c"><path d="M52 52L65 52 65 62 52 63Z"/></g><g fill="none" stroke="#39436b" stroke-width="1.800" opacity=".75"><path d="M50 16V96M50 16C28 28 28 84 50 96M50 16C72 28 72 84 50 96M50 16C8 28 8 84 50 96M50 16C92 28 92 84 50 96M18 32.500Q50 43 82 32.500M11 48Q50 57 89 48M11 63Q50 72 89 63M18 80Q50 87 82 80"/><circle cx="50" cy="56" r="40"/></g><path d="M34 22L36.500 30 45 32 36.500 35 34 43 31.500 35 23 32 31.500 30Z" fill="#fff"/><path d="M80 14L81.700 20 88 22 81.700 24 80 30 78.300 24 72 22 78.300 20Z" fill="#fff6c9"/></svg>';
const MAO_E={honk:'📯',conf:'🎉',disco:DISCO,knock:'✊'};
const maoCard=(c,x='',st='')=>catCard(maoS(c),maoN(c),({11:'Kitten',12:'Queen',13:'Tom'})[maoN(c)]||'',x,st),maoCount=n=>['No cards','One card','Two cards','Three cards'][n]||n+' cards';
/* everybody has a color of their own: their penalties wear it, and so does the ✕ under the card each penalty was about */
const MAO_PC=['#ff8787','#74c0fc','#ffe066','#8ce99a','#e599f7','#ffb366','#66d9e8','#faa2c1','#f1f3f5','#c0eb75'],maoPC=p=>MAO_PC[p%MAO_PC.length],maoX=l=>`<span class="mxs">${(l||[]).slice(0,5).map(p=>`<s style="color:${maoPC(p)}">✕</s>`).join('')}</span>`;
const maoClues=G=>G.rules.filter(r=>r.tell).sort((a,b)=>b.tell-a.tell).map(r=>`<div class="k${r.tell}">💡 ${dtEsc(maoClue(r))}</div>`).join('');
const maoTag=(G,r)=>r.by!=null?`Added by ${G.names[r.by]}`:r.t<0?'Always in':MAO_T[r.t];
function maoTold(G,r){const b=Object.entries(r.broke).sort((a,b)=>b[1]-a[1]),n=b.reduce((s,x)=>s+x[1],0);if(!r.n)return 'Never came up';const up=`Came up ${r.n==1?'once':r.n+' times'}`;
  if(MAO_D[r.d.k].auto)return up;if(!n)return up+', never broken';return `${up}, broken ${n==1?'once':n} (${n>1&&b.length>1?'mostly ':''}${G.names[b[0][0]]})`}
/* the table Mao and Meow share: everybody sits around it, the first player at the bottom, and cards fly between them */
function maoStage(T){const seat=(G,i)=>{const a=Math.PI/2+i*2*Math.PI/G.n;return[Math.round(640+Math.cos(a)*(G.n>8?530:505)),Math.round(394+Math.sin(a)*(G.n>12?272:252))]};
  const pop=(h,ms)=>{netTap(['pop',h,ms]);const w=document.createElement('div');w.innerHTML=h;const e=w.firstChild;T.popL.appendChild(e);setTimeout(()=>e.remove(),ms)};
  const cls=c=>{T.inn.classList.remove(c);void T.inn.offsetWidth;T.inn.classList.add(c);netTap(['cls',c])};
  const fly=(a,b,ms,d=0)=>pop(`<i class="mfly" style="left:${a[0]}px;top:${a[1]}px;--dx:${b[0]-a[0]}px;--dy:${b[1]-a[1]}px;animation-duration:${ms}ms;animation-delay:${d}ms"></i>`,ms+d);
  const seats=(G,on)=>G.names.map((n,i)=>{const [x,y]=seat(G,i),k=G.hands[i].length;return `<div class="mseat${on&&i==G.turn?' on':''}${G.away[i]?' away':''}${G.n>12?' xs':G.n>8?' sm':''}" style="left:${x}px;top:${y}px${G.pens?`;--pc:${maoPC(i)}`:''}"><b>${dtEsc(n)}</b><span class="${k==1?'one':''}">${k==1?'1 card':k+' cards'}</span></div>`}).join('');
  const ring=(G,x='')=>`<div class="mring d${G.dir>0?1:2}"${x}><svg viewBox="0 0 420 270"><ellipse cx="210" cy="135" rx="200" ry="122" pathLength="100"/><path d="M${G.dir>0?'198 -3L226 13L198 29':'222 -3L194 13L222 29'}Z"/><path class="b" d="M${G.dir>0?'222 241L194 257L222 273':'198 241L226 257L198 273'}Z"/></svg></div>`;
  return{seat,pop,cls,fly,seats,ring}}
const maoTurns=(G,on,ln)=>`<div class="mord" style="height:${ln*21}px">${G.names.map((n,k)=>`<span class="${k==G.turn&&on?'on':''}${G.hands[k].length==1?' one':''}">${G.pens?`<i style="background:${maoPC(k)}"></i>`:''}${dtEsc(n)} ${G.hands[k].length}</span>`).join(G.dir>0?'<u>›</u>':'<u>‹</u>')}</div>`; // who plays next, on a phone
/* the last cards played, newest on the left, with who played them. from says where the newest one comes from, on the TV */
const maoStrip=(G,from)=>{const n=G.hl.findIndex(x=>!x.bad),l=G.hl.filter((x,k)=>k>n||k==n||k<3).slice(0,G.try?5:6),top=l.find(x=>!x.bad); // the card to match is the big one. However many mistakes came after it, it stays in the row
  return `<div class="mstrip h${G.hn%2}${G.hk}">${l.map((x,k)=>{const now=G.try&&x.id==G.try.id;return `<div class="mhc${x==top||now?' big':''}${now?' bad':x.bad?' no':''}"${from&&!k?` style="${from(x.p)}"`:''}>${maoCard(x.c)}<small>${x.p<0?'First card':dtEsc(G.names[x.p].replace("🤖 ",""))}</small>${maoX(x.x)}</div>`}).join('')}</div>`};
const maoPens=(G,t,n,me=-1)=>`<div class="mplog${G.pens[0]&&t-G.pens[0].t<4500?' fresh':''}">${G.pens.slice(0,n).map(q=>`<div class="${q.p==me?'me':''}" style="--pc:${maoPC(q.p)}"><b>${dtEsc(G.names[q.p])}</b> ${maoCount(q.n)}: ${dtEsc(q.why)}</div>`).join('')}</div>`;
function NetMaoTV(root,tr,carry){
  const T=netBase(root,tr,carry,'mao','Mao','pty mao');Object.assign(T,{G:null});T.morph=true;T.maxP=10;
  netPartyKit(T,2,'Match the color or the number and get rid of your cards. There are secret rules too. Break one and you draw a card, and all you’re told is what you did wrong. Four rounds. Fewest cards left over wins.');
  T.isBreak=()=>T.phase=='final'||!!T.G&&T.G.phase!='play';const now=()=>T.now(),nm=i=>dtEsc(T.G.names[i]);
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='start'&&host&&T.phase=='lobby')return start();if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G||T.phase!='play')return;const i=G.ids.indexOf(m.from),a={card:'card',btn:'btn',draw:'draw',pickr:'pick',quit:'quit',deal:'deal'}[m.type];if(i<0||!a||a=='deal'&&!host)return;G.hum=G.ids.map((x,j)=>j).filter(j=>!T.isBot(G.ids[j]));maoAct(G,i,a,m.val,now());after()};
  function start(){const ids=T.players();if(ids.length<2)return;T.G=maoNew(ids.map(x=>T.cl[x].name),ids,now(),ids.some(T.isKid));T.phase='play';after()}
  const clock=()=>{const G=T.G;T.ck=!G||T.phase!='play'?null:G.phase=='add'?{end:G.addEnd,dur:45000}:G.phase=='told'?{end:G.tellEnd,dur:90000}:G.phase=='play'&&!G.last?{end:G.turnAt+G.dur,dur:G.dur}:null};
  // the clock runs in here; the rules say when anything changed
  T.iv=setInterval(()=>{const G=T.G;if(T.dead||T.phase!='play'||!G)return;G.away=G.ids.map(x=>!T.alive(x));if(maoStep(G,now())){after();T.push()}},120);T.onPause=()=>clearInterval(T.iv);
  const {seat,pop,cls,fly,seats,ring}=maoStage(T),DK=[376,318];
  function after(){const G=T.G;if(!G)return;const t=now();for(const e of G.ev.splice(0)){const s=e.p!=null?seat(G,e.p):null;
      if(e.k=='play'||e.k=='try')tvSound('play');else if(e.k=='drew'){fly(DK,s,450);tvSound('tick')}
      else if(e.k=='btn'){pop(`<b class="mpop" style="left:${s[0]}px;top:${s[1]}px">${MAO_E[e.b]}</b>`,1500);G.did=[[e.p,e.b,t],...(G.did||[])].slice(0,3);tvSound(e.b);if(e.b=='conf')tvConfetti(T.popL,90);if(e.b=='knock')cls('mknk');if(e.b=='honk')cls('mhnk');if(e.b=='disco')pop('<div class="mdisco"><b>'+DISCO+'</b></div>',2600)}
      else if(e.k=='clue')tvSound('win')
      else if(e.k=='pen'){for(let i=0;i<e.n;i++)fly(DK,s,520,i*160);tvSound('pen')}
      else if(e.k=='rotate'){G.names.forEach((_,i)=>{const to=seat(G,maoStepTo(G,i));[0,70,140].forEach(d=>fly(seat(G,i),to,900,d))});tvSound('swoosh');G.sw=['rot',t]}
      else if(e.k=='mix'){G.names.forEach((_,i)=>{[0,80].forEach(d=>fly(seat(G,i),[640,352],600,d));[700,800].forEach(d=>fly([640,352],seat(G,i),600,d))});tvSound('swoosh');setTimeout(()=>tvSound('swoosh'),750);G.sw=['mix',t]}
      else if(e.k=='down'||e.k=='show'){tvSound('swoosh')}
      else if(e.k=='gong'){tvSound('gong');pop('<div class="mgong"><i></i><i></i><i></i></div>',2200)}
      else if(e.k=='deal'){G.names.forEach((_,i)=>[0,1,2].forEach(k=>fly(DK,seat(G,i),420,k*140+i*40)));tvSound('swoosh')}
      else if(e.k=='last')tvSound('ding');else if(e.k=='back')tvSound('boing');else if(e.k=='added')tvSound('ding');
      else if(e.k=='told')tvSound('boing');else if(e.k=='round')tvSound('win');else if(e.k=='over'){T.phase='final';tvSound('big');tvConfetti(T.popL,220)}}
    clock()}
  // ---- the phones ----
  const standing=(G,s)=>1+G.score.filter(x=>x<s).length,rules=(G,h)=>`<div class="mrules">${G.rules.map(r=>`<div class="${r.by!=null?'ad':''}"><small>${dtEsc(maoTag(G,r))}</small><b>${maoText(r)}</b><span>${dtEsc(maoTold(G,r))}</span></div>`).join('')}</div>`;
  const scores=G=>`<div class="mscore">${G.names.map((n,i)=>i).sort((a,b)=>G.score[a]-G.score[b]).map(i=>`<div><b>${nm(i)}</b><span>${G.phase=='play'?'':'+'+G.left[i]}</span><em>${G.score[i]}</em></div>`).join('')}</div>`;
  T.view=id=>{const G=T.G,i=G?G.ids.indexOf(id):-1,host=T.host==id,t=now();if(T.phase=='lobby')return{ui:T.lobbyUI(id)};if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final'){const s=G.score[i],pl=standing(G,s),tie=G.score.filter(x=>x==s).length>1;return{ui:{key:'final',head:'Mao',blocks:[{t:'msg',h:pl==1?tie?'🏆 You tied for the win!':'🏆 You won!':'You came in '+(['','1st','2nd','3rd'][pl]||pl+'th'),p:`${s} card${s==1?'':'s'} left over in four rounds`},{t:'html',h:'<h3 class="mh">Here’s what the rules were</h3>'+rules(G)},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}}}
    const hd=`Round ${G.round} of ${MAO.rounds}`;
    if(G.phase=='told')return{ui:{key:'told'+G.round,head:hd,timer:T.ck,blocks:[{t:'msg',h:T.solo?'You gave up!':'You all gave up!',p:'Now that everybody knows these, the next round gets new ones'},host?{t:'btn',a:'deal',label:`Deal round ${G.round+1}`,gold:1}:{t:'note',p:'The host deals the next round.'},{t:'html',h:'<h3 class="mh">Here’s what the rules were</h3>'+rules(G)},{t:'html',h:scores(G)}]}};
    if(G.phase!='play'){const me=G.phase=='add'&&G.pick==i;if(me)return{ui:{key:'add'+G.round,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'You have the most cards, so you add a rule',h:'Pick one. Don’t tell anybody!',p:'It stays for the rest of the game'},{t:'html',h:`<div class="mpick">${G.opts.map((r,k)=>`<button data-a="pickr" data-val="${k}">${maoText(r)}</button>`).join('')}</div>`}]}};
      return{ui:{key:'bt'+G.round+G.phase,head:hd,blocks:[{t:'msg',h:G.won==i?'🎉 You went out!':G.won<0?'Out of time!':`${G.names[G.won]} went out`,p:G.phase=='add'?`${G.names[G.pick]} has the most cards and is adding a secret rule…`:G.pick==i?'Your rule is in. The next round is about to start':`${G.names[G.pick]} added a rule. The next round is about to start`},{t:'html',h:scores(G)}]}}}
    const me=G.turn==i&&!G.last,h=G.hands[i].slice().sort((a,b)=>maoS(a)-maoS(b)||maoN(a)-maoN(b)),mp=G.pens.find(p=>p.p==i&&t-p.t<6000),alone=netPocketOn||T.solo,did=(G.did||[]).filter(d=>t-d[2]<2500);
    const q=maoNeed(G),mq=G.quit.includes(i),qt=T.solo?'Give up':q.have?`${mq?'✓ ':''}Give up ${q.have} of ${q.need}`:'Give up';
    const sw=G.sw&&t-G.sw[1]<1600?' '+G.sw[0]:'',dn=G.down>t;const share=T.cl[id]&&(T.cl[id].via||Object.keys(T.cl).some(x=>T.cl[x].via==id)); // with two people on one phone, stay a moment after playing so you can press a button
    const who=G.last?G.last.p==i?'You’re out of cards…':`${G.names[G.last.p]} is out of cards…`:me?'Your turn':`${G.names[G.turn]}’s turn`;
    return{ui:{key:`p${G.round}-${me?'m'+G.turnNo:'w'}-${mp?mp.t:0}`,buzz:me||mp&&t-mp.t<1500||share&&G.was==i&&t-G.wasAt<4000?1:0,turn:me?1:0,calm:1,head:hd,timer:T.ck,blocks:[
      {t:'html',h:maoStrip(G)},
      {t:'html',h:`<div class="mtop mline mt${G.color}"><div class="mwho"><button class="mquit${mq?' on':q.have?' ask':''}" data-a="quit"${mq?'':` data-ask="${T.solo?'Give up on this round? You’ll see all the rules, and the next round gets new ones.':q.need>1?`Vote to give up on this round? It takes ${q.need} of you. Then everybody sees the rules, and the next round gets new ones.`:'Give up on this round? Everybody sees the rules, and the next round gets new ones.'}"`}>${qt}</button><b class="${me?'on':''}">${dtEsc(who)}</b>${maoTurns(G,!G.last,G.n<4?1:G.n<7?2:3)}</div><p>${did.map(d=>`<span>${MAO_E[d[1]]} ${nm(d[0])}</span>`).join('')}</p></div>`},
      {t:'html',h:G.show?`<div class="mshow"><small>${G.show.p==i?'Everybody can see your cards!':nm(G.show.p)+'’s cards'}</small>${G.hands[G.show.p].map(c=>maoCard(c)).join('')}</div>`:`<div class="mpenw${alone?'':' tv'}">${maoPens(G,t,alone?4:2,i)}</div>`},
      {t:'html',h:`<div class="mhand${h.length>21?' xs':h.length>14?' sm':''}${sw}">${h.map(c=>`<button data-a="card" data-val="${c}" aria-label="${dn?'A card face down':MAO_SU[maoS(c)]+' '+maoNm(maoN(c))}">${dn?catBack():maoCard(c)}</button>`).join('')}</div>`},
      {t:'html',h:`<div class="mclues">${maoClues(G)}</div>`},
      {t:'html',h:`<div class="mbtns"><button class="mdraw" data-a="draw">Draw a card</button>${MAO_BK.map(b=>`<button class="now" data-a="btn" data-val="${b}"><i>${MAO_E[b]}</i>${MAO_B[b][0]}</button>`).join('')}</div>`}]}}};
  // ---- the TV ----
  T.draw=()=>{const G=T.G,t=now();T.box.className=`ntv pty mao mt${G?G.color:0}`;let h=`<div class="ntitle"><b>Mao</b><span>${G&&T.phase=='play'?`Round ${G.round} of ${MAO.rounds} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase!='play'||G.phase!='play')['pen','show','last','quit','clue'].forEach(n=>T.layer(n,''));
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml());return}
    if(T.phase=='final'){const o=G.names.map((_,i)=>i).sort((a,b)=>G.score[a]-G.score[b]),w=o.filter(i=>G.score[i]==G.score[o[0]]);
      T.paint(h+`<div class="mfin"><div class="l"><h1>🏆 ${w.length>2?'It’s a tie!':w.map(nm).join(' & ')+(w.length>1?' tie!':' wins!')}</h1><div class="mscore${o.length>9?' many':''}">${o.map(i=>`<div class="${w.includes(i)?'w':''}"><span>${standing(G,G.score[i])}</span><b>${nm(i)}</b><em>${G.score[i]}</em></div>`).join('')}</div><p>Cards left over, all four rounds. The host taps Play again.</p></div><div class="r"><h2>Here’s what the rules were</h2>${rules(G)}</div></div>`);return}
    if(G.phase=='told'){T.paint(h+`<div class="mfin"><div class="l"><h1>Everybody gives up!</h1><div class="mscore${G.n>9?' many':''}">${G.names.map((_,i)=>i).sort((a,b)=>G.score[a]-G.score[b]).map(i=>`<div><b>${nm(i)}</b><span>+${G.left[i]}</span><em>${G.score[i]}</em></div>`).join('')}</div><p>The next round gets new secret rules. The host deals it.</p></div><div class="r"><h2>Here’s what the rules were</h2>${rules(G)}</div></div>`);return}
    if(G.phase!='play'){h+=`<div class="mbt"><h1>${G.won<0?'Out of time!':`${nm(G.won)} went out!`}</h1><p>${G.phase=='add'?`<b>${nm(G.pick)}</b> has the most cards, and is adding a secret rule…`:`<b>${nm(G.pick)}</b> added a rule. Round ${G.round+1} is next!`}</p><div class="mscore${G.n>8?' many':''}">${G.names.map((_,i)=>i).sort((a,b)=>G.score[a]-G.score[b]).map(i=>`<div class="${i==G.pick?'p':''}"><b>${nm(i)}</b><span>+${G.left[i]}</span><em>${G.score[i]}</em></div>`).join('')}</div></div>`;T.paint(h);return}
    const from=p=>{const s=p<0?DK:seat(G,p);return `--fx:${s[0]-492}px;--fy:${s[1]-318}px`};
    h+=ring(G);
    h+=`<div class="mdeck">${catBack().repeat(3)}</div>${maoStrip(G,from)}`;
    T.paint(h+seats(G,!G.last));
    T.layer('pen',maoPens(G,t,G.n>8?3:4));T.layer('clue',`<div class="mclues">${maoClues(G)}</div>`);
    {const q=maoNeed(G);T.layer('quit',q.have&&q.need>1?`<div class="mqt">${q.have} of ${q.need} want to give up</div>`:'')}
    T.layer('last',G.last?`<div class="mlast">${nm(G.last.p)} is out of cards…</div>`:'');
    T.layer('show',G.show?`<div class="mshow"><small>${nm(G.show.p)}’s cards</small><div>${G.hands[G.show.p].map(c=>maoCard(c)).join('')}</div></div>`:'')};
  T.bot=id=>{const G=T.G;if(!G||T.phase!='play')return null;const i=G.ids.indexOf(id),b=i<0?null:maoBot(G,i);return b&&{type:{card:'card',btn:'btn',draw:'draw',pick:'pickr'}[b[0]],val:b[1],wait:b[2]}};
  T.snap=()=>({phase:T.phase,G:Object.assign({},T.G,{ev:[],pt:{},did:[]})});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;const G=T.G=st.G,t=now();if(T.phase=='play'){Object.assign(G,{ob:[],all:null,hold:null,fast:null,down:0,show:null,pens:G.pens||[],try:null,hl:G.hl||[{p:-1,c:G.pile[G.pile.length-1]}],hn:G.hn||0,hk:G.hk||'i',grace:{},away:[],addEnd:t+45000,tellEnd:t+60000,quit:[],readyEnd:t+4000});if(G.last)G.last.until=t+2000;maoClock(G,t);if(G.last)G.turnEnd=t+2000+G.dur}clock()}
  T.push(true);return T}
addPartyGame({id:'mao',name:'Mao',icon:`<span class="maoic mwic">${catCard(1,'?')}${catCard(0,13)}</span>`,min:2,players:'2 or more · best with 3 to 8 · computers can join',
  blurb:'Get rid of your cards by matching. But there are secret rules, and nobody will tell you what they are.',
  how:['Match the color or the number, or draw a card.','Secret rules make you honk 📯, throw confetti 🎉, start the disco, knock ✊ or draw. Forget and you draw a card. All you hear is what you did wrong.','Whoever has the most cards after a round adds a rule of their own.','Four rounds. The fewest cards left over wins, and then you see all the rules.','A ✕ under a card means somebody got a penalty over it. The color says who. A gray card is one they had to take back.','Rules that keep getting missed give themselves away: a hint after 5 misses, what sets it off after 10, and the whole rule after 15.','Stumped? Tap Give up. When more than half of you have, everybody sees the rules, and the next round gets new ones.'],
  tv:()=>NetMaoTV,phone:()=>netUIPhone('mao'),wall:['Tiles & more',4],phonesOnly:true});
