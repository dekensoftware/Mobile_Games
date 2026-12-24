/* ===== Meow: color cards, played by house rules. The rules are in meow-rules.js; this is the TV and the phones, on the same table as Mao ===== */
const meowFace=(c,x='',st='')=>{const k=meowK(c);return catCard(meowC(c),k,k=='d4'?'Draw 4':MEOW_N[k]||'',x,st)};
function NetMeowTV(root,tr,carry){
  const T=netBase(root,tr,carry,'meow','Meow','pty meow');Object.assign(T,{G:null});T.morph=true;T.maxP=10;T.opts={rounds:'4'};const LEN=[['1','1 round'],['4','4 rounds'],['8','8 rounds']];
  netPartyKit(T,2,'Match the color or the number. Draw 2s pile up until somebody can’t add one. Hold exactly the card that was just played? Jump in, even out of turn! Down to one card, hit Meow before anybody else does.');
  T.isBreak=()=>T.phase=='final'||!!T.G&&T.G.phase!='play';const now=()=>T.now(),nm=i=>dtEsc(T.G.names[i]),{seat,pop,cls,fly,seats,ring}=maoStage(T),DK=[540,352],MID=[640,352];
  T.handle=m=>{const host=m.from==T.host,G=T.G;if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='rounds'&&LEN.some(x=>x[0]==m.val)){T.opts.rounds=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G||T.phase!='play')return;const i=G.ids.indexOf(m.from);if(i<0||!['card','draw','meow','col','swap'].includes(m.type))return;meowAct(G,i,m.type,m.val,now());after()};
  function start(){const ids=T.players();if(ids.length<2)return;T.G=meowNew(ids.map(x=>T.cl[x].name),ids,now(),{kid:ids.some(T.isKid),rounds:+T.opts.rounds});T.phase='play';after()}
  T.iv=setInterval(()=>{const G=T.G;if(T.dead||T.phase!='play'||!G)return;G.away=G.ids.map(x=>!T.alive(x));if(meowStep(G,now())){after();T.push()}},120);T.onPause=()=>clearInterval(T.iv);
  function after(){const G=T.G;if(!G)return;const t=now();for(const e of G.ev.splice(0)){const s=e.p!=null?seat(G,e.p):null;
      if(e.k=='play'){tvSound('play');if(e.jump){pop(`<b class="mjump" style="left:${s[0]}px;top:${s[1]}px">Jump in!</b>`,1500);tvSound('boing')}}
      else if(e.k=='give'){for(let i=0;i<Math.min(8,e.n);i++)fly(DK,s,480,i*110);tvSound(e.n>1?'swoosh':'tick')}
      else if(e.k=='meow'){pop(`<b class="mpop" style="left:${s[0]}px;top:${s[1]}px">🐱</b>`,1500);tvSound('meow')}
      else if(e.k=='caught'){cls('mhnk');tvSound('pen')}
      else if(e.k=='pass'){G.names.forEach((_,i)=>[0,70,140].forEach(d=>fly(seat(G,i),seat(G,maoStepTo(G,i)),900,d)));tvSound('swoosh');G.sw=['rot',t]}
      else if(e.k=='swap'){[0,70,140].forEach(d=>{fly(s,seat(G,e.q),900,d);fly(seat(G,e.q),s,900,d)});tvSound('swoosh');G.sw=['mix',t,e.p,e.q]}
      else if(e.k=='deal'){G.names.forEach((_,i)=>[0,1,2].forEach(k=>fly(DK,seat(G,i),420,k*140+i*40)));tvSound('swoosh')}
      else if(e.k=='col')tvSound('ding');else if(e.k=='done')tvSound('win');else if(e.k=='over'){T.phase='final';tvSound('big');tvConfetti(T.popL,220)}}
    T.ck=T.phase=='play'&&G.phase=='play'?{end:G.turnEnd,dur:G.dur}:null}
  const order=G=>G.names.map((_,i)=>i).sort((a,b)=>G.score[a]-G.score[b]),place=(G,i)=>1+G.score.filter(x=>x<G.score[i]).length;
  const board=(G,cl='')=>`<div class="mscore${cl}">${order(G).map(i=>`<div class="${place(G,i)==1?'w':''}"><b>${nm(i)}</b><span>+${G.left[i]}</span><em>${G.score[i]}</em></div>`).join('')}</div>`;
  // ---- the phones ----
  const hand=(G,h,on)=>{const w=h.length>21?' xs':h.length>14?' sm':'';return[w,h.slice().sort((a,b)=>(meowC(a)<0?9:meowC(a))-(meowC(b)<0?9:meowC(b))||MEOW_D.indexOf(MEOW_D[a%116])-MEOW_D.indexOf(MEOW_D[b%116])).map(c=>`<button data-a="card" data-val="${c}" class="${on&&!on(c)?'dim':''}" aria-label="${meowNm(c)}">${meowFace(c)}</button>`).join('')]};
  T.view=id=>{const G=T.G,i=G?G.ids.indexOf(id):-1,host=T.host==id,t=now();if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'rounds',label:'How long',opts:LEN,val:T.opts.rounds}]);u.key='lobby'+T.opts.rounds;return{ui:u}}if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final'){const pl=place(G,i),tie=G.score.filter(x=>x==G.score[i]).length>1;return{ui:{key:'final',head:'Meow',blocks:[{t:'msg',h:pl==1?tie?'🏆 You tied for the win!':'🏆 You won!':'You came in '+(['','1st','2nd','3rd'][pl]||pl+'th'),p:`${G.score[i]} card${G.score[i]==1?'':'s'} left over`},{t:'html',h:board(G)},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}}}
    const hd=G.rounds>1?`Round ${G.round} of ${G.rounds}`:'Meow';
    if(G.phase!='play')return{ui:{key:'bt'+G.round,head:hd,blocks:[{t:'msg',h:G.won==i?'🎉 You went out!':G.won<0?'Out of time!':`${G.names[G.won]} went out`,p:'The next round is about to start'},{t:'html',h:board(G)}]}};
    const me=G.turn==i,top=meowTop(G),under=G.pile[G.pile.length-2],nak=G.nak&&G.nak[0]==i&&t-G.nak[2]<3500?G.nak[1]:'',log=G.log.filter(l=>t-l.t<8000).slice(0,nak?1:2),h=G.hands[i],sw=G.sw&&t-G.sw[1]<1600&&(G.sw[2]==null||G.sw.slice(2).includes(i))?' '+G.sw[0]:'';
    if(G.ask&&me)return{ui:{key:'ask'+G.plays,buzz:1,head:hd,timer:T.ck,blocks:G.ask.k=='col'?[{t:'prompt',small:`You played a ${MEOW_N[meowK(top)].toLowerCase()}`,h:'Pick a color'},{t:'html',h:`<div class="mcol">${MEOW_C.map((n,k)=>`<button class="c${k}" data-a="col" data-val="${k}">${CAT_MK[k]}${n[0].toUpperCase()+n.slice(1)}</button>`).join('')}</div>`},{t:'html',h:`<div class="mhand view${hand(G,h)[0]}">${hand(G,h)[1]}</div>`}]
      :[{t:'prompt',small:'You played a swap',h:'Trade hands with who?',p:`You have ${h.length} card${h.length==1?'':'s'}`},{t:'html',h:`<div class="mpick">${G.names.map((n,k)=>k==i?'':`<button data-a="swap" data-val="${k}">${dtEsc(n)} · ${G.hands[k].length} card${G.hands[k].length==1?'':'s'}</button>`).join('')}</div>`}]}};
    const [w,cards]=hand(G,h,me?c=>G.drawn!=null?c==G.drawn:meowCan(G,c):null),who=me?G.due?`Take ${G.due}, or add one!`:G.drawn!=null?'Play it or keep it?':'Your turn':G.ask?`${G.names[G.turn]} is choosing…`:`${G.names[G.turn]}’s turn`,mine=G.un&&G.un.p==i;
    const say=l=>`<span><b>${nm(l.p)}</b> ${dtEsc(l.x)}</span>`;
    return{ui:{key:`p${G.round}-${me?'m'+G.turnNo+(G.drawn!=null?'d':''):'w'}`,buzz:me?1:0,turn:me?1:0,calm:1,head:hd,timer:T.ck,blocks:[
      {t:'html',h:`<div class="mtop"><div class="mpl">${under!=null?meowFace(under):''}${meowFace(top,' t'+G.plays%2)}</div><div class="mwho"><b class="${me?'on':''}">${dtEsc(who)}</b>${maoTurns(G,1,G.n<3?1:G.n<5?2:3)}${G.col>=0&&!(G.ask&&G.ask.k=='col')?`<div class="mnow c${G.col}">${CAT_MK[G.col]}${MEOW_C[G.col][0].toUpperCase()+MEOW_C[G.col].slice(1)}${G.due?` · +${G.due}`:''}</div>`:'<div class="mnow" style="visibility:hidden">–</div>'}</div></div>`},
      {t:'html',h:`<div class="msay">${nak?`<b>${dtEsc(nak)}</b>`:''}${log.map(say).join('')}</div>`},
      {t:'html',h:`<div class="mhand${w}${sw}">${cards}</div>`},
      {t:'html',h:`<div class="mbtns"><button class="mdraw" data-a="draw"${me&&!G.ask?'':' disabled'}>${me&&G.due?`Take ${G.due} cards`:me&&G.drawn!=null?'Keep it':'Draw a card'}</button><button class="now meowb${mine?' go':''}" data-a="meow"><i>🐱</i>Meow!</button></div>`}]}}};
  // ---- the TV ----
  T.draw=()=>{const G=T.G,t=now();let h=`<div class="ntitle"><b>Meow</b><span>${G&&T.phase=='play'&&G.rounds>1?`Round ${G.round} of ${G.rounds} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase!='play'||G.phase!='play')T.layer('pen','');if(T.phase=='lobby'){T.paint(h+T.lobbyHtml());return}
    if(T.phase=='final'||G.phase!='play'){const f=T.phase=='final',w=order(G).filter(i=>place(G,i)==1);
      T.paint(h+`<div class="mbt"><h1>${f?`🏆 ${w.length>2?'It’s a tie!':w.map(nm).join(' & ')+(w.length>1?' tie!':' wins!')}`:G.won<0?'Out of time!':`${nm(G.won)} went out!`}</h1><p>${f?'Fewest cards left over. The host taps Play again on their phone.':`Round ${G.round+1} is next!`}</p>${board(G,G.n>8?' many':'')}</div>`);return}
    const p=G.pile,top=meowTop(G),from=G.by>=0?seat(G,G.by):MID,c=G.ask&&G.ask.k=='col'?-1:G.col;
    h+=ring(G,` style="--rc:${c<0?'rgba(255,255,255,.5)':CAT_HX[c]}"`)+`<div class="mdeck">${catBack().repeat(3)}</div><div class="mpile">${p.slice(-4,-1).map((x,k,a)=>meowFace(x,' u'+(p.length-a.length+k)%4)).join('')}${meowFace(top,' top t'+G.plays%2,` style="--fx:${from[0]-694}px;--fy:${from[1]-352}px"`)}</div>`;
    h+=`<div class="mstat">${G.ask?`<span><b>${nm(G.ask.p)}</b>is choosing ${G.ask.k=='col'?'a color':'who to swap with'}…</span>`:`${c>=0?`<i class="mnow c${c}">${CAT_MK[c]}${MEOW_C[c][0].toUpperCase()+MEOW_C[c].slice(1)}</i>`:''}${G.due?`<em>+${G.due}</em>`:''}`}</div>`;T.paint(h+seats(G,1));
    const l=G.log.filter(q=>t-q.t<5000).slice(0,2);T.layer('pen',l.length?`<div class="mpens mw">${l.map((q,k)=>`<div class="${k?'':'a'}" data-t="${q.t}"><b>${nm(q.p)}</b>${dtEsc(q.x)}</div>`).join('')}</div>`:'')};
  T.bot=id=>{const G=T.G;if(!G||T.phase!='play')return null;const i=G.ids.indexOf(id),b=i<0?null:meowBot(G,i,now());return b&&{type:b[0],val:b[1],wait:b[2]}};
  T.snap=()=>({phase:T.phase,opts:T.opts,G:Object.assign({},T.G,{ev:[],nak:null,sw:null})});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.opts=st.opts||T.opts;const G=T.G=st.G,t=now();if(T.phase=='play'){Object.assign(G,{un:null,away:[],log:[],mt:{},byAt:t,readyEnd:t+4000});meowClock(G,t)}after()}
  T.push(true);return T}
addPartyGame({id:'meow',name:'Meow',icon:`<span class="maoic mwic">${catBack()}${catCard(3,'7')}</span>`,min:2,players:'2 to 10 · best with 3 to 8 · computers can join',
  blurb:'Mao’s friendlier cousin. Match the color or the number, and jump in out of turn if you hold the very same card.',
  how:['Match the color, the number or the picture. Can’t? Draw a card.','Draw 2s pile up on draw 2s, and draw 4s on draw 4s. Whoever can’t add one takes them all.','Swap trades your hand with somebody’s. Pass sends every hand to the next player.','Hold exactly the card that was just played? Play it, even when it isn’t your turn.','Down to one card, hit Meow! If somebody beats you to it, you draw 2.'],
  tv:()=>NetMeowTV,phone:()=>netUIPhone('meow'),wall:['Tiles & more',5],phonesOnly:true});
