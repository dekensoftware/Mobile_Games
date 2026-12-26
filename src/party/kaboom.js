/* ===== Kaboom!: draw cards and hope it isn't the bomb ===== */
const KB={boom:['💣','Kaboom','Draw it with no Defuse and you’re out'],defuse:['🧯','Defuse','Saves you from a Kaboom'],skip:['⏭️','Skip','End your turn without drawing'],
  double:['⏩','Double Trouble','Skip drawing; the next player takes 2 turns'],peek:['🔮','Peek','See the top 3 cards'],shuffle:['🔀','Shuffle','Shuffle the draw pile'],
  gimme:['🤲','Gimme','Someone must give you a card'],noway:['✋','No Way!','Cancel what someone just played'],
  potato:['🥔','Potato','Play a pair to steal a card'],duck:['🦆','Duck','Play a pair to steal a card'],sock:['🧦','Sock','Play a pair to steal a card'],taco:['🌮','Taco','Play a pair to steal a card'],dino:['🦖','Dino','Play a pair to steal a card']};
Object.assign(NET_INFO,{
  boom:'If you draw this and have no Defuse, you’re out of the game. If you do have a Defuse, you use it and then secretly slide the Kaboom back into the pile anywhere you like.',
  defuse:'Hang on to this one! When you draw a Kaboom, tap Defuse to stay in the game, then hide the Kaboom back in the pile. It can’t be played at any other time.',
  skip:'Play it to end your turn without drawing a card. If you have to take 2 turns, a Skip only ends one of them.',
  double:'End your turn without drawing. The next player has to take 2 turns in a row.',
  peek:'Secretly look at the top 3 cards of the draw pile. Only you see them. Then keep playing or draw.',
  shuffle:'Shuffle the whole draw pile. Great when you know a Kaboom is coming up next!',
  gimme:'Pick another player. They have to choose a card from their hand and give it to you.',
  noway:'Play it any time, even when it’s not your turn, to cancel the card someone just played. Another No Way! cancels the cancel. It can’t stop a Kaboom.',
  potato:'Does nothing by itself. Play two matching cards as a pair to steal a random card from the player you pick.'});
['duck','sock','taco','dino'].forEach(k=>NET_INFO[k]=NET_INFO.potato);
const KB_SILLY=['potato','duck','sock','taco','dino'],KB_T={play:60,noway:3.5,boom:10,hide:15,give:15,target:15};
function NetKaboomTV(root,tr,carry){
  const T=netBase(root,tr,carry,'kaboom','Kaboom!','pty kb');Object.assign(T,{G:null,stars:{}});
  netPartyKit(T,2,'Take turns drawing cards. Draw the 💣 Kaboom without a 🧯 Defuse and you’re out! Play cards from your phone to skip, peek, shuffle, steal, and shout ✋ No Way! The last one standing wins.');
  const alive=T.alive,G_=()=>T.G;T.isBreak=()=>T.phase=='play'||T.phase=='final';
  const kind=id=>T.G.kinds[id],nm=j=>T.G.names[j],live=()=>T.G.players.map((p,j)=>j).filter(j=>!T.G.out[j]);
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G||T.phase!='play')return;const i=G.players.indexOf(m.from);if(i<0||G.out[i])return;
    if(m.type=='noway'&&G.pend&&G.hands[i].some(c=>kind(c)=='noway'))return noway(i);
    const me=i==G.turn;
    if(me&&G.step=='play'&&!G.pend){
      if(m.type=='draw')return draw();
      if(m.type=='answer'){const sel=(Array.isArray(m.vals&&m.vals.sel)?m.vals.sel:[]).map(Number).filter(c=>G.hands[i].includes(c));
        const ks=sel.map(kind);
        const nak=t=>{G.nak=(G.nak||0)+1;G.nakMsg=t};
        if(sel.length==1&&['skip','double','peek','shuffle','gimme'].includes(ks[0]))return ks[0]=='gimme'&&!targets().length?nak('Nobody has a card to give you'):play(sel,ks[0]);
        if(sel.length==2&&ks[0]==ks[1]&&ks[0]!='boom')return targets().length?play(sel,'pair'):nak('Nobody has a card to steal');
        return nak(!sel.length?'Tap a card first':sel.length==2&&ks[0]!=ks[1]?'A pair has to be two of the same card':sel.length>2?'Play one card, or a matching pair':ks[0]=='defuse'?'Keep your Defuse! It saves you from a Kaboom':ks[0]=='noway'?'Save No Way! for when someone else plays a card':'That one only works as a pair')}}
    if(me&&G.step=='target'&&m.type=='answer'){const j=parseInt(m.vals&&m.vals.who);if(targets().includes(j))return aimed(j);return}
    if(me&&G.step=='boom'&&m.type=='defuse')return defuse();
    if(me&&G.step=='hide'&&m.type=='answer')return hide(m.vals&&m.vals.where);
    if(me&&G.step=='hide'&&m.type=='hiderand')return hide('random');
    if(G.step=='give'&&i==G.giver&&m.type=='answer'){const c=Number((m.vals&&m.vals.sel||[])[0]);if(G.hands[i].includes(c))return give(c);return}
    if(me&&m.type=='ok'){G.peek=null;return}
  };
  T.onLeft=()=>{};
  function start(){const ids=T.players();if(ids.length<2)return;const n=ids.length,big=n>5,kinds={},deck=[];let id=0;
    const add=(k,c)=>{for(let q=0;q<c;q++){kinds[id]=k;deck.push(id++)}};
    const base={skip:4,double:4,peek:5,shuffle:4,gimme:4,noway:5,potato:4,duck:4,sock:4,taco:4,dino:4};for(const k in base)add(k,big?Math.round(base[k]*1.5):base[k]);
    dtShuf(deck);const hands=ids.map(()=>deck.splice(0,big?5:7));
    hands.forEach(h=>{kinds[id]='defuse';h.push(id++)});
    add('defuse',n<=3?2:n<=5?1:2);add('boom',n-1);dtShuf(deck);
    T.G={players:ids,names:ids.map(x=>T.cl[x].name),kinds,deck,hands,disc:[],out:ids.map(()=>false),turn:Math.floor(Math.random()*n),left:1,step:'play',pend:null,log:[],peek:null,big:null};
    T.phase='play';tvSound('play');say(`${nm(T.G.turn)} goes first`);turnClock()}
  function say(t){const G=T.G;G.log.unshift(t);G.log=G.log.slice(0,4)}
  function turnClock(){const G=T.G;G.nakMsg=null;const t=G.turn,l=G.left,n=G.log.length+G.deck.length;T.clockSet(KB_T.play);G.tk=(G.tk||0)+1;const tk=G.tk;
    T.later(()=>{if(T.G===G&&G.tk==tk&&G.step=='play'&&!G.pend)draw()},KB_T.play*1000+500);autoIfGone()}
  function autoIfGone(){const G=T.G,tk=G.tk;T.later(()=>{if(T.G!==G||G.tk!=tk||T.phase!='play')return;const p=G.players[G.turn];if(alive(p))return;
      if(G.step=='play'&&!G.pend)draw();else if(G.step=='boom')defuse();else if(G.step=='hide')hide('random');else if(G.step=='target')aimed(targets()[0])},6000)}
  const targets=()=>{const G=T.G;return live().filter(j=>j!=G.turn&&G.hands[j].length)};
  // ---- playing cards, and the No Way! window after each one ----
  function play(sel,k){const G=T.G,i=G.turn;
    if((k=='gimme'||k=='pair')&&!targets().length)return;
    sel.forEach(c=>{G.hands[i].splice(G.hands[i].indexOf(c),1);G.disc.push(c)});G.peek=null;tvSound('play');
    G.pend={by:i,cards:sel,k,nopes:0,who:[]};
    if(k=='gimme'||k=='pair'){G.step='target';T.clockSet(KB_T.target);const tk=++G.tk;T.later(()=>{if(T.G===G&&G.tk==tk&&G.step=='target')aimed(targets()[0])},KB_T.target*1000+500);autoIfGone();return}
    window_()}
  function aimed(j){const G=T.G;if(j==null){G.pend=null;G.step='play';return}G.pend.target=j;G.step='play';window_()}
  function window_(){const G=T.G,p=G.pend;
    if(!G.players.some((x,j)=>!G.out[j]&&G.hands[j].some(c=>kind(c)=='noway'))){p.until=0;return resolve()}
    p.until=Date.now()+KB_T.noway*1000;T.clockSet(KB_T.noway);const tk=++G.tk;T.later(()=>{if(T.G===G&&G.tk==tk&&G.pend===p)resolve()},KB_T.noway*1000+100)}
  function noway(i){const G=T.G,p=G.pend;const c=G.hands[i].find(c=>kind(c)=='noway');G.hands[i].splice(G.hands[i].indexOf(c),1);G.disc.push(c);
    p.nopes++;p.who.push(i);tvSound('pass');try{T.inn.classList.remove('kbjolt');void T.inn.offsetWidth;T.inn.classList.add('kbjolt');netTap(['cls','kbjolt'])}catch(e){}window_()}
  function resolve(){const G=T.G,p=G.pend,i=p.by,K=KB[p.k=='pair'?kind(p.cards[0]):p.k];G.pend=null;T.clockSet(0);
    if(p.nopes%2){say(`${nm(i)}’s ${K[1]} was cancelled ✋`);tvSound('pass');return turnClock()}
    if(p.k=='skip'){say(`${nm(i)} skipped ⏭️`);return endTurn()}
    if(p.k=='double'){say(`${nm(i)} played Double Trouble ⏩`);const n=G.left-1+2;G.left=0;return nextPlayer(n)}
    if(p.k=='peek'){G.peek=G.deck.slice(-3).reverse();say(`${nm(i)} is peeking 🔮`);tvSound('ding');return turnClock()}
    if(p.k=='shuffle'){dtShuf(G.deck);G.shuf=Date.now();say(`${nm(i)} shuffled the pile 🔀`);[0,90,180,270].forEach(d=>setTimeout(()=>tvSound('play'),d));return turnClock()}
    if(p.k=='pair'){const j=p.target,h=G.hands[j];if(h.length){const c=h.splice(Math.floor(Math.random()*h.length),1)[0];G.hands[i].push(c);G.got={to:i,c}}
      say(`${nm(i)} stole a card from ${nm(j)} ${K[0]}${K[0]}`);tvSound('score',5);return turnClock()}
    if(p.k=='gimme'){G.step='give';G.giver=p.target;say(`${nm(i)} asked ${nm(p.target)} for a card 🤲`);T.clockSet(KB_T.give);const tk=++G.tk,g=p.target;
      T.later(()=>{if(T.G===G&&G.tk==tk&&G.step=='give'){const h=G.hands[g];give(h[Math.floor(Math.random()*h.length)])}},KB_T.give*1000+500)}}
  function give(c){const G=T.G,g=G.giver;if(c!=null&&G.hands[g].includes(c)){G.hands[g].splice(G.hands[g].indexOf(c),1);G.hands[G.turn].push(c);G.got={to:G.turn,c}}
    G.step='play';G.giver=null;tvSound('ding');turnClock()}
  // ---- drawing, and the Kaboom ----
  function draw(){const G=T.G,i=G.turn,c=G.deck.pop();G.peek=null;G.drew={c,t:Date.now(),by:i};
    if(kind(c)=='boom'){G.step='boom';G.bomb=c;tvSound('kaboomin');say(`${nm(i)} drew a Kaboom! 💣`);
      if(!G.hands[i].some(x=>kind(x)=='defuse')){const tk=++G.tk;T.clockSet(0);T.later(()=>{if(T.G===G&&G.tk==tk)explode()},2500);return}
      T.clockSet(KB_T.boom);const tk=++G.tk;T.later(()=>{if(T.G===G&&G.tk==tk&&G.step=='boom')defuse()},KB_T.boom*1000+500);autoIfGone();return}
    G.hands[i].push(c);tvSound('play');endTurn()}
  function defuse(){const G=T.G,i=G.turn,d=G.hands[i].find(x=>kind(x)=='defuse');if(d==null)return explode();
    G.hands[i].splice(G.hands[i].indexOf(d),1);G.disc.push(d);G.step='hide';tvSound('ding');say(`${nm(i)} defused it! 🧯 Now hiding it…`);
    T.clockSet(KB_T.hide);const tk=++G.tk;T.later(()=>{if(T.G===G&&G.tk==tk&&G.step=='hide')hide('random')},KB_T.hide*1000+500);autoIfGone()}
  function hide(w){const G=T.G,L=G.deck.length,n=parseInt(w),pos=n>=1?Math.max(0,L-(Math.min(n,L+1)-1)):{top:L,middle:Math.floor(L/2),bottom:0}[w]; // n: 1 = on top, L+1 = at the bottom
    G.deck.splice(pos==null?Math.floor(Math.random()*(L+1)):pos,0,G.bomb);G.bomb=null;G.step='play';endTurn()}
  function explode(){const G=T.G,i=G.turn;G.out[i]=true;G.disc.push(...G.hands[i]);G.hands[i]=[];G.boomAt=Date.now();G.bomb=null;
    tvSound('win');say(`💥 ${nm(i)} went KABOOM!`);try{T.inn.classList.remove('kbshake');void T.inn.offsetWidth;T.inn.classList.add('kbshake');netTap(['cls','kbshake'])}catch(e){}
    const L=live();if(L.length<=1){G.winner=L[0];T.phase='final';T.clockSet(0);const id=G.players[G.winner];T.stars[id]=(T.stars[id]||0)+1;setTimeout(()=>{tvSound('big');tvConfetti(T.popL,220)},900);return}
    G.step='play';G.left=0;nextPlayer(1)}
  function endTurn(){const G=T.G;G.left--;if(G.left>0){G.step='play';turnClock()}else nextPlayer(1)}
  function nextPlayer(n){const G=T.G;let j=G.turn;do j=(j+1)%G.players.length;while(G.out[j]);G.turn=j;G.left=n;G.step='play';G.got=null;turnClock()}
  // ---- each phone ----
  const card=c=>{const k=kind(c);return[c,...KB[k],k]};
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby')return{ui:T.lobbyUI(id)};if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final')return{ui:{key:'final',head:'Kaboom!',blocks:[{t:'msg',h:G.winner==i?'🏆 You survived!':`${nm(G.winner)} wins!`,p:G.winner==i?'Last one standing':'Better luck next time'},host?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]}};
    const hand=G.hands[i].map(card).sort((a,b)=>a[4]<b[4]?-1:a[4]>b[4]?1:a[0]-b[0]),me=G.turn==i,p=G.pend,hd=me?(G.left>1?`Your turn · ${G.left} turns`:'Your turn'):`${nm(G.turn)}’s turn`;
    if(G.out[i])return{ui:{key:'out',head:'Kaboom!',blocks:[{t:'msg',h:'💥 You’re out!',p:'Watch the TV to see who survives'}]}};
    const nope=p&&p.until&&G.hands[i].some(c=>kind(c)=='noway')?[{t:'btn',a:'noway',label:`✋ No Way! (${nm(p.by)}’s ${p.k=='pair'?'pair':KB[p.k][1]})`,gold:1}]:[];
    const sig=`${G.hands[i].length}-${G.step}-${!!p}-${p?p.nopes:0}-${G.left}-${G.turn}`;
    if(me&&G.step=='boom')return{ui:{key:'boom'+G.tk,buzz:1,turn:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Uh oh…',h:'💣 You drew a KABOOM!'},{t:'btn',a:'defuse',label:'🧯 Defuse it!',gold:1}]}};
    if(me&&G.step=='hide')return{ui:{key:'hide'+G.tk,turn:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Phew! Now sneak it back into the pile',h:'Where should the 💣 go?',p:'Only you will know'},{t:'range',id:'where',max:G.deck.length+1,val:Math.ceil((G.deck.length+1)/2)},{t:'submit',label:'Hide it here'},{t:'btn',a:'hiderand',label:'Somewhere random'}]}};
    if(me&&G.step=='target')return{ui:{key:'tg'+G.tk,turn:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:p.k=='pair'?'Steal a card from…':'Ask for a card from…',h:'Pick a player'},{t:'pick',id:'who',go:1,opts:targets().map(j=>[j,`${nm(j)} (${G.hands[j].length})`])}]}};
    if(G.step=='give'&&G.giver==i)return{ui:{key:'give'+G.tk,buzz:1,turn:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`${nm(G.turn)} played Gimme 🤲`,h:'Pick a card to give away'},{t:'hand',id:'sel',one:1,cards:hand},{t:'submit',label:'Give this card'}]}};
    const peek=me&&G.peek?[{t:'peek',cards:G.peek.map(card)}]:[];
    const got=G.got&&G.got.to==i?[{t:'note',p:`You got: ${KB[kind(G.got.c)][0]} ${KB[kind(G.got.c)][1]}`}]:[];
    if(me&&G.step=='play'&&!p)return{ui:{key:'turn'+G.tk+'-'+G.left+'-'+(G.nak||0),k:G.tk,buzz:1,head:hd,timer:T.ck,blocks:[...(G.nak&&G.nakMsg?[{t:'note',p:'✋ '+G.nakMsg}]:[]),{t:'prompt',small:'Play one card, or any matching pair to steal. Then draw',h:G.left>1?`Your turn (${G.left} to go)`:'Your turn!'},...peek,...got,{t:'hand',id:'sel',cards:hand,play:1},{t:'submit',label:'Play selected'},{t:'btn',a:'draw',label:'Draw a card (ends turn)',gold:1}]}};
    return{ui:{key:'wait'+(me?'m':'o')+(p?'p'+p.nopes:''),head:hd,timer:p&&p.until?T.ck:null,blocks:[{t:'prompt',small:p?`${nm(p.by)} played ${p.k=='pair'?'a pair':KB[p.k][1]}`:me?'Wait…':`${nm(G.turn)} is playing`,h:p?(p.nopes?`No Way! ×${p.nopes}`:'Anyone say No Way?'):G.step=='boom'?`💣 ${nm(G.turn)} drew a Kaboom!`:G.step=='give'?`${nm(G.giver)} is picking a card`:'Watch the TV'},...nope,...peek,...got,{t:'hand',id:'v',cards:hand,view:1}]}}};
  T.mid=i=>{const G=T.G;if(T.phase=='final')return `<div class="pks"><small>Wins</small>${G.players.map((p,j)=>`<div class="${j==i?'me':''}"><b>${dtEsc(nm(j))}</b><em>${'★'.repeat(T.stars[p]||0)||'–'}</em></div>`).join('')}</div>`;if(T.phase!='play')return '';const c=G.disc[G.disc.length-1];
    return{top:`<div class="pkk"><p><span>🂠 <b>${G.deck.length}</b> left to draw</span><span>${c!=null?`Last played: ${KB[kind(c)][0]} ${KB[kind(c)][1]}`:'Nothing played yet'}</span></p><div>${G.players.map((p,j)=>`<span class="${G.out[j]?'gone':j==G.turn?'on':''}">${G.out[j]?'💥 ':''}${dtEsc(nm(j))}${G.out[j]?'':` ${G.hands[j].length}`}</span>`).join('')}</div></div>`,end:i<0||G.out[i]?`<div class="pklog">${G.log.map(l=>`<p>${dtEsc(l)}</p>`).join('')}</div>`:''}};
  // ---- the TV picture ----
  const big=(c,cls='')=>{const k=kind(c),K=KB[k];return `<div class="kbc k-${k} ${cls}"><span>${K[0]}</span><b>${K[1]}</b></div>`};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Kaboom!</b><span>Room ${T.room}</span></div>`+T.banner();
    if(T.phase!='play')['pend','boom','ex','drew'].forEach(n=>T.layer(n,''));
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml());return}
    if(T.phase=='final'){h+=`<div class="kbfin"><span>🏆</span><h1>${dtEsc(nm(G.winner))} survived!</h1><p>${G.players.map((p,j)=>`${dtEsc(nm(j))} ${'★'.repeat(T.stars[p]||0)}`).join(' · ')}</p><p class="nsmall">The host taps Play again on their phone.</p></div>`;T.paint(h);return}
    const p=G.pend,top=G.disc[G.disc.length-1],fresh=G.drew&&Date.now()-G.drew.t<1500&&kind(G.drew.c)!='boom';
    h+=`<div class="kbturn">${G.step=='boom'?`💣 <b>${dtEsc(nm(G.turn))}</b> drew a Kaboom!`:G.step=='hide'?`🤫 <b>${dtEsc(nm(G.turn))}</b> is hiding the Kaboom…`:G.step=='give'?`🤲 <b>${dtEsc(nm(G.giver))}</b> is choosing a card to give`:`<b>${dtEsc(nm(G.turn))}</b>’s turn${G.left>1?` · ${G.left} turns`:''}`}</div>`;
    h+=`<div class="kbpile${G.shuf&&Date.now()-G.shuf<1200?' shuf':''}"><div class="kbback"><i></i><i></i><i></i><b>${G.deck.length}</b></div><small>Draw pile</small></div>`;
    h+=`<div class="kbdisc">${top!=null?big(top):'<div class="kbc empty"></div>'}<small>Played</small></div>`;
    T.layer('drew',fresh?`<div class="kbdrew">${dtEsc(nm(G.drew.by))} drew a card… <b>safe!</b></div>`:'');
    h+=`<div class="kbside">${T.clockHtml()}<div class="kblog">${G.log.map((l,k)=>`<span class="${k?'':'new'}">${dtEsc(l)}</span>`).join('')}</div></div>`;
    h+=`<div class="kbpl">${G.players.map((x,j)=>`<span class="${G.out[j]?'out':''}${j==G.turn&&!G.out[j]?' on':''}"><b>${G.out[j]?'💥 ':''}${dtEsc(nm(j))}</b><em>${G.out[j]?'out':'🂠 '+G.hands[j].length}</em>${T.stars[x]?`<i>${'★'.repeat(T.stars[x])}</i>`:''}</span>`).join('')}</div>`;
    T.layer('pend',!p?'':`<div class="kbpend"><div class="kbcards">${p.cards.map(c=>big(c,'pl')).join('')}</div><h2>${dtEsc(nm(p.by))} played ${p.k=='pair'?'a pair':KB[p.k][1]}${p.target!=null?` on ${dtEsc(nm(p.target))}`:''}</h2>${p.nopes?`<div class="kbno">${p.who.map(j=>`<span>✋ ${dtEsc(nm(j))}</span>`).join('')}</div>`:''}<p>${p.until?(p.nopes%2?'Cancelled… unless someone says No Way again!':'Anyone say ✋ No Way?'):''}</p></div>`);
    T.layer('boom',G.step!='boom'?'':`<div class="kbboom"><span>💣</span><h1>KABOOM?!</h1><p>${G.hands[G.turn].some(c=>kind(c)=='defuse')?`Will ${dtEsc(nm(G.turn))} use a Defuse?`:`${dtEsc(nm(G.turn))} has no Defuse…`}</p></div>`);
    T.layer('ex',G.boomAt&&Date.now()-G.boomAt<2500?`<div class="kbboom ex" data-t="${G.boomAt}"><span>💥</span></div>`:'');
    T.paint(h)};
  T.know={};
  T.bot=id=>{const G=T.G;if(!G||T.phase!='play')return null;const i=G.players.indexOf(id);if(i<0||G.out[i])return null;const H=G.hands[i],has=k=>H.find(c=>kind(c)==k),me=G.turn==i;const W=(m,ms)=>Object.assign(m,{wait:ms||2200+Math.random()*1800});
    if(G.pend&&has('noway')){const p=G.pend;p.bd=p.bd||{};const mine=p.by==i,hit=p.target==i;
      if((hit&&p.nopes%2==0)||(mine&&p.nopes%2==1)){if(p.bd[i]==null)p.bd[i]=Math.random()<(mine?.5:.7);if(p.bd[i])return W({type:'noway'},700+Math.random()*1500)}}
    if(G.step=='give'&&G.giver==i){const c=H.slice().sort((a,b)=>(['defuse','noway'].includes(kind(a))?1:0)-(['defuse','noway'].includes(kind(b))?1:0))[0];return c!=null?W({type:'answer',vals:{sel:[c]}}):null}
    if(!me){T.know[id]&&T.know[id].t!=G.turn&&0;return null}
    if(G.peek){T.know[id]={top:G.peek[0]};return W({type:'ok'},3500)}
    if(G.step=='boom')return W({type:'defuse'},2800);
    if(G.step=='hide')return W({type:'answer',vals:{where:String(Math.random()<.6?1+Math.floor(Math.random()*2):1+Math.floor(Math.random()*(G.deck.length+1)))}},3200);
    if(G.step=='target'){const ts=targets();if(!ts.length)return null;return W({type:'answer',vals:{who:String(ts.sort((a,b)=>G.hands[b].length-G.hands[a].length)[0])}})}
    if(G.step!='play'||G.pend)return null;
    const top=G.deck[G.deck.length-1],k=T.know[id],bad=k&&k.top===top&&kind(top)=='boom',danger=G.deck.filter(c=>kind(c)=='boom').length/Math.max(1,G.deck.length);
    G.bacts=G.bacts||{};const a=G.bacts[i]&&G.bacts[i].tk==G.left+'/'+G.log.length?G.bacts[i]:null;
    const act=c=>{G.bacts[i]={tk:G.left+'/'+(G.log.length+1)};return W({type:'answer',vals:{sel:Array.isArray(c)?c:[c]}})};
    if(bad||danger>.24){const c=has('skip')||has('double')||(bad?has('shuffle'):null);if(c)return act(c)}
    if(Math.random()<.3&&has('peek')&&!k)return act(has('peek'));
    if(Math.random()<.25&&has('gimme')&&targets().length)return act(has('gimme'));
    const by={};H.forEach(c=>{const x=kind(c);if(!['defuse','noway','boom'].includes(x))(by[x]=by[x]||[]).push(c)});const pr=Object.values(by).find(v=>v.length>=2);
    if(pr&&Math.random()<.45&&targets().length)return act(pr.slice(0,2));
    T.know[id]=null;return W({type:'draw'},1600)};
  T.snap=()=>({phase:T.phase,G:T.G,stars:T.stars});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.stars=st.stars||{};if(T.phase=='play'){const G=T.G;if(G.pend){G.pend.until?window_():aimed(targets()[0])}else if(G.step=='boom')defuse();else if(G.step=='hide')hide('random');else if(G.step=='give')give(null);else turnClock()}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'kaboom',name:'Kaboom!',icon:'<span class="kbic"><svg viewBox="0 0 40 40"><polygon points="20.0,0.5 23.4,7.4 29.8,3.1 29.2,10.8 36.9,10.2 32.6,16.6 39.5,20.0 32.6,23.4 36.9,29.7 29.2,29.2 29.8,36.9 23.4,32.6 20.0,39.5 16.6,32.6 10.3,36.9 10.8,29.2 3.1,29.8 7.4,23.4 0.5,20.0 7.4,16.6 3.1,10.2 10.8,10.8 10.2,3.1 16.6,7.4" fill="#ff7a1a" stroke="#c94a00" stroke-width="1" stroke-linejoin="round"/><polygon points="23.9,5.5 25.0,11.3 30.6,9.4 28.7,15.0 34.5,16.1 30.0,20.0 34.5,23.9 28.7,25.0 30.6,30.6 25.0,28.7 23.9,34.5 20.0,30.0 16.1,34.5 15.0,28.7 9.4,30.6 11.3,25.0 5.5,23.9 10.0,20.0 5.5,16.1 11.3,15.0 9.4,9.4 15.0,11.3 16.1,5.5 20.0,10.0" fill="#ffd23f"/><circle cx="20" cy="20" r="8.5" fill="#fff3b0"/></svg><i>💣</i></span>',min:2,players:'2 or more · computers can join',
    blurb:'Draw cards and hope it isn’t the bomb. Last one standing wins.',
    how:['On your turn, play cards if you like, then draw one.','Draw a 💣 Kaboom with no 🧯 Defuse and you’re out!','Defused it? Slide it back into the pile wherever you like.','Skip, peek, shuffle, steal with a matching pair, and shout ✋ No Way! to cancel.'],tv:()=>NetKaboomTV,phone:()=>netUIPhone('kaboom'),
    wall:['Tiles & more',3],phonesOnly:true});
