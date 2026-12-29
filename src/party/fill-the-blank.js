/* ===== Fill the Blank: finish the sentence with a card from your hand; a rotating judge picks the best ===== */
function NetBlankTV(root,tr,carry){
  const T=netBase(root,tr,carry,'blank','Fill the Blank','pty fb');Object.assign(T,{G:null,morph:1,fs:{}});T.opts={deck:'family',nm:'on'};
  netPartyKit(T,3,'Each round a sentence with a blank shows up. Finish it with the funniest card in your hand. The judge picks a favorite. First to 5 points wins.');
  netImport(T,'blank',{hide:['deck','nm']});
  const alive=T.alive,CLS=netClass(),DECKS=[['family','Family'],['adult','Adults only (18+)']],WIN=5,HAND=7,PICK=60,JUDGE=45;
  T.isBreak=()=>T.phase=='show'||T.phase=='final';
  // cards past the end of the deck are this game's own: the ones with players' names on them
  const PK=G=>G.own||FB[G.deck];
  const cA=(G,c)=>{const l=PK(G).a;return c<l.length?l[c]:G.xa[c-l.length]},cQ=(G,c)=>{const l=PK(G).q;return c<l.length?l[c]:G.xq[c-l.length]},
    mixed=(base,ex,share)=>{const a=dtShuf([...Array(base).keys()]),b=dtShuf([...Array(ex).keys()].map(k=>k+base)),o=[];while(a.length||b.length)o.push(b.length&&(!a.length||Math.random()<share)?b.pop():a.pop());return o.reverse()}; // name cards come up often while they last
  const card=(G,c)=>[c,'',cA(G,c),'',c<PK(G).a.length?'fb':'fb fbn'],fill=(q,a)=>escHtml(q).replace('____',`<b>${escHtml(a.replace(/\.$/,''))}</b>`);
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='nm'&&['on','off'].includes(m.val)){T.opts.nm=m.val;return}
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='deck'&&DECKS.some(x=>x[0]==m.val)){T.opts.deck=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if(m.type=='answer'&&T.phase=='pick'&&m.k==G.r&&i!=G.judge&&G.subs[i]==null){const c=Number((m.vals&&m.vals.sel||[])[0]);
      if(!G.hands[i].includes(c))return;G.subs[i]=c;G.hands[i].splice(G.hands[i].indexOf(c),1);tvSound('ding');
      if(G.players.every((p,j)=>j==G.judge||G.subs[j]!=null||!alive(p)))T.later(judge,700);return}
    if(m.type=='toss'&&T.phase=='pick'&&i!=G.judge&&G.subs[i]==null&&!G.toss[i]&&G.hands[i].length>1){const k=G.hands[i].indexOf(Number(m.val));if(k<0)return;G.hands[i].splice(k,1);G.toss[i]=1;return} // one a round. The hand fills back up when the next round starts, so that's two new cards
    if(m.type=='answer'&&T.phase=='judge'&&m.k==G.r&&i==G.judge){const k=parseInt(m.vals&&m.vals.w);if(k>=0&&k<G.ord.length)return win(k);return}
    if(m.type=='next'&&T.phase=='show')next()};
  T.onLeft=()=>{const G=T.G;if(G&&T.phase=='pick'&&G.players.every((p,j)=>j==G.judge||G.subs[j]!=null||!alive(p)))T.later(judge,700)};
  function draw(G){if(!G.ad.length)G.ad=mixed(PK(G).a.length,G.xa.length,.3).filter(k=>!G.hands.some(h=>h.includes(k)));return G.ad.pop()}
  // imported cards. The ones with {A} in them are name cards. When there aren't enough to go around, regular ones fill in
  const ownPack=(l,n)=>{const B=FB[CLS?'class':'family'],nm=/\{[AB]\}/,q=l.filter(x=>x.q).map(x=>x.q),a=l.filter(x=>x.a).map(x=>x.a);return{q:impShort(q.filter(x=>!nm.test(x)),Math.max(1,15-q.filter(x=>nm.test(x)).length),B.q),a:impShort(a.filter(x=>!nm.test(x)),Math.min(B.a.length,Math.max(40,n*6)),B.a),nq:q.filter(x=>nm.test(x)),na:a.filter(x=>nm.test(x))}};
  function start(){const ids=T.players();if(ids.length<3)return;const got=T.got(),deck=got?'own':CLS?'class':T.opts.deck,F=got?ownPack(got,ids.length):FB[deck];
    const fill_=famNameDealer(ids.filter(x=>!T.isBot(x)).map(x=>T.cl[x].nm||T.cl[x].name)),nx=!!got||T.opts.nm=='on',G=T.G={deck,own:got?F:null,xq:nx?dtShuf(F.nq.slice()).map(fill_):[],xa:nx?dtShuf(F.na.slice()).map(fill_):[],players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0),qd:mixed(F.q.length,nx?F.nq.length:0,.35),ad:mixed(F.a.length,nx?F.na.length:0,.3),hands:ids.map(()=>[]),judge:Math.floor(Math.random()*ids.length)-1,r:-1};
    G.hs=Math.max(3,Math.min(HAND,Math.floor((F.a.length+G.xa.length)*.8/ids.length)));G.hands.forEach(h=>{while(h.length<G.hs)h.push(draw(G))});tvSound('play');next()} // a whole classroom gets smaller hands, so the deck goes around
  function next(){const G=T.G;const top=Math.max(...G.score);if(top>=WIN){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    G.r++;let n=0;do{G.judge=(G.judge+1)%G.players.length;n++}while((!alive(G.players[G.judge])||T.isBot(G.players[G.judge]))&&n<=G.players.length);
    G.hands.forEach((h,j)=>{while(h.length<(G.hs||HAND))h.push(draw(G))});
    if(!G.qd.length)G.qd=mixed(PK(G).q.length,G.xq.length,.35);G.q=G.qd.pop();G.subs=G.players.map(()=>null);G.toss=G.players.map(()=>0);G.ord=null;G.win=null;
    T.phase='pick';T.clockSet(PICK);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='pick')judge()},PICK*1000+1500)}
  function judge(){const G=T.G;if(T.phase!='pick')return;
    G.players.forEach((p,j)=>{if(j!=G.judge&&G.subs[j]==null&&alive(p)&&G.hands[j].length){const c=G.hands[j].splice(Math.floor(Math.random()*G.hands[j].length),1)[0];G.subs[j]=c;G.auto=(G.auto||[]).concat(j)}});
    G.ord=dtShuf(G.players.map((p,j)=>j).filter(j=>G.subs[j]!=null));
    if(!G.ord.length){T.phase='show';G.win=-1;T.clockSet(0);return}
    T.phase='judge';T.clockSet(JUDGE);tvSound('play');const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='judge')win(Math.floor(Math.random()*G.ord.length))},JUDGE*1000+1500)}
  function win(k){const G=T.G;if(T.phase!='judge')return;G.win=G.ord[k];G.score[G.win]++;T.phase='show';T.clockSet(0);tvSound('score',20)}
  // ---- phones ----
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[...(CLS?[{t:'note',p:'🏫 Classroom cards. Names only turn up in the nice ones.'}]:[{t:'opt',id:'deck',label:'Cards',opts:DECKS,val:T.opts.deck}]),{t:'opt',id:'nm',label:'Name cards',opts:[['on','On'],['off','Off']],val:T.opts.nm}]);u.key='lobby'+T.opts.deck+T.opts.nm;return{ui:u}}
    if(i<0)return{ui:T.watchUI()};if(T.phase=='final')return{ui:T.finalUI(i,G.score)};
    const q=cQ(G,G.q),hd=`Round ${G.r+1} · first to ${WIN}`,jn=G.names[G.judge],jd=i==G.judge;
    if(T.phase=='pick'){if(jd)return{ui:{key:'pj'+G.r,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'You’re the judge this round',h:q},{t:'msg',h:'Sit back',p:'The others are picking their cards'}]}};
      if(G.subs[i]!=null)return{ui:{key:'ps'+G.r,head:hd,blocks:[{t:'prompt',small:'You played',h:cA(G,G.subs[i])},{t:'msg',h:'Sent!',p:`${jn} will judge`}]}};
      const ts=G.toss[i];return{ui:{key:'pk'+G.r+(ts?'t':''),k:G.r,buzz:ts?0:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`${jn} is judging`,h:q},{t:'hand',id:'sel',one:1,cards:G.hands[i].map(c=>card(G,c))},{t:'submit',label:'Play this card'},ts?{t:'note',p:'You tossed one. You’ll get two new cards next round.'}:{t:'handbtn',a:'toss',id:'sel',label:'Toss this card'}]}}}
    if(T.phase=='judge'){if(jd)return{ui:{key:'jj'+G.r,k:G.r,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Pick your favorite',h:q},{t:'pick',id:'w',go:1,opts:G.ord.map((j,k)=>[k,cA(G,G.subs[j])])}]}};
      return{ui:{key:'jw'+G.r,head:hd,timer:T.ck,blocks:[{t:'msg',h:`${jn} is judging…`,p:'Watch the TV'}]}}}
    const won=G.win==i;
    return{ui:{key:'sh'+G.r,head:hd,blocks:[{t:'msg',h:won?'🏆 Your card won! +1':G.win>=0?`${G.names[G.win]} won this round`:'No cards this round',p:G.win>=0&&!netPocketOn?cA(G,G.subs[G.win]):''},{t:'btn',a:'next',label:Math.max(...G.score)>=WIN?'Final scores':'Next round',gold:1}]}}};
  T.mid=i=>{const G=T.G,q=cQ(G,G.q),A=j=>cA(G,G.subs[j]);if(T.phase=='pick')return(i<0?pocketQ(escHtml(q)):'')+pocketReady(T,G,j=>G.subs[j]!=null,[G.judge]);
    if(T.phase=='judge')return i==G.judge?'':pocketQ(escHtml(q))+pocketRows(G.ord.map((j,k)=>[escHtml(A(j)),'','',k+1]));
    if(T.phase=='show')return(G.win>=0?pocketRows([G.win,...G.ord.filter(j=>j!=G.win)].map(j=>[j==G.win?fill(q,A(j)):escHtml(A(j)),(j==G.win?'🏆 ':'')+escHtml(G.names[j]),j==G.win?'win':''])):pocketQ(escHtml(q)))+pocketScores(G.names,G.score,G.names.map((n,j)=>j==G.win?1:0),i)};
  // ---- the TV ----
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Fill the Blank</b><span>${G&&T.phase!='final'?`Round ${G.r+1} · first to ${WIN} · `:''}${(G?G.deck:CLS?'class':T.opts.deck)=='adult'?'Adults only · ':''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml(T.imp.m.on?'':`<p class="skm">Cards: <b>${CLS?'🏫 Classroom':DECKS.find(x=>x[0]==T.opts.deck)[1]}</b>${T.opts.nm=='on'?', with your names on some of them':''}</p>`));return}
    if(T.phase=='final'){T.paint(h+T.finalHtml(G.names,G.score));return}
    const q=cQ(G,G.q),A=c=>cA(G,c);
    const pk=T.phase=='pick',fk=G.r+T.phase,n=(G.ord||[]).length;
    if(T.fs.k!=fk)T.fs={k:fk,q:pk?66:46,a:n<=2?44:n<=4?38:n<=6?40:36,b:92};const short=n>=5; // lots of answers: show just the card, the sentence is right above
    h+=`<div class="fbw${pk?' pk':''}" style="bottom:${T.fs.b}px"><div class="fbq"><small>${escHtml(G.names[G.judge])} is the judge</small><h1 style="font-size:${T.fs.q}px">${escHtml(q).replace('____','<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</h1></div>`;
    if(pk)h+=`<div class="dtchips fbch">${G.players.map((p,j)=>j==G.judge?'':`<span class="${G.subs[j]!=null?'ok':alive(p)?'':'gone'}">${G.subs[j]!=null?'✓ ':''}${escHtml(G.names[j])}</span>`).join('')}</div>`;
    else h+=`<div class="fbans n${Math.min(n,7)}" style="font-size:${T.fs.a}px">${(G.ord||[]).map((j,k)=>`<div class="${T.phase=='show'&&G.win==j?'win':''}"><i>${k+1}</i><p>${short?`<b>${escHtml(A(G.subs[j]))}</b>`:fill(q,A(G.subs[j]))}</p>${T.phase=='show'?`<small>${G.win==j?'🏆 ':''}${escHtml(G.names[j])}</small>`:''}</div>`).join('')}</div>`;
    h+=`</div><div class="fbclk">${T.clockHtml()}</div>`;
    h+=T.board(G.names,G.score,T.phase=='show'&&G.win>=0?G.names.map((n,j)=>j==G.win?1:0):null);
    T.paint(h);fit()};
  function fit(){const w=T.inn.querySelector('.fbw'),sb=T.inn.querySelector('.dtsb');if(!w)return;let again=false; // shrink the words until everything fits on the screen
    if(sb){const need=Math.round(w.offsetParent.clientHeight-sb.offsetTop+12);if(need>T.fs.b+2){T.fs.b=need;T.last=null;return T.draw()}}
    if(w.scrollHeight>w.clientHeight+2){const a=w.querySelector('.fbans');if(a&&T.fs.a>22){T.fs.a-=2;again=true}else if(T.fs.q>34){T.fs.q-=4;again=true}}
    if(again){T.last=null;T.draw()}}
  T.bot=id=>{const G=T.G;if(!G||T.phase!='pick')return null;const i=G.players.indexOf(id);if(i<0||i==G.judge||G.subs[i]!=null||!G.hands[i].length)return null;
    return{type:'answer',k:G.r,vals:{sel:[G.hands[i][Math.floor(Math.random()*G.hands[i].length)]]},wait:2500+Math.random()*5000}};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;const G=T.G;G.toss=G.toss||G.players.map(()=>0);G.xq=G.xq||[];G.xa=G.xa||[];
    if(T.phase=='pick'){T.clockSet(PICK);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='pick')judge()},PICK*1000)}
    else if(T.phase=='judge'){T.clockSet(JUDGE);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='judge')win(0)},JUDGE*1000)}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'blank',name:'Fill the Blank',icon:'🃏',min:3,players:'3 or more · computers can join',
    blurb:'Finish the sentence with the funniest card in your hand. The judge picks a winner.',opts:'Family deck or adults only, with or without players’ names on some of the cards',
    how:['Each round one player is the judge and a sentence with a blank shows on the TV.','Everyone else picks the card from their hand that finishes it best (or worst!).','Stuck with a dud? Once a round, before you play, you can toss a card. You’ll get two new ones for the next round.','The answers show on the TV without names. The judge picks a favorite.','The winner gets a point. First to 5 wins.'],tv:()=>NetBlankTV,phone:()=>netUIPhone('blank'),
    wall:'Party games',phonesOnly:true});
