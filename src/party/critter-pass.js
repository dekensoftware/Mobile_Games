/* ===== Critter Pass: a card draft. Keep one card, pass the rest of your hand on. Sets of critters score at the end of each round ===== */
// kind: [emoji, name, how it scores, copies in the deck, card color]
const CP_K={bunny:['🐰','Bunny','A pair is worth 5',14,'#ff8fb5'],piglet:['🐷','Piglet','Three are worth 10',14,'#ffb3c7'],chick:['🐥','Chick','1 · 3 · 6 · 10 · 15',14,'#ffd54f'],
  bal1:['🎈','1 Balloon','Most balloons: 6, next: 3',6,'#ff6b6b'],bal2:['🎈🎈','2 Balloons','Most balloons: 6, next: 3',12,'#ff6b6b'],bal3:['🎈🎈🎈','3 Balloons','Most balloons: 6, next: 3',8,'#ff6b6b'],
  ham:['🐹','Hamster','Pet: 1 point',5,'#e0a96d'],pup:['🐶','Puppy','Pet: 2 points',10,'#c58b52'],uni:['🦄','Unicorn','Pet: 3 points',5,'#b388ff'],
  crown:['👑','Crown','Your next pet scores ×3',6,'#ffc107'],paws:['🐾','Grabby Paws','Later, take 2 cards in one turn',4,'#4fc3f7'],teddy:['🧸','Teddy','Game end: most +6, fewest −6',10,'#a1887f']};
Object.assign(NET_INFO,{cpbunny:'Bunnies come in pairs. Every 2 bunnies you keep are worth 5 points. A lonely bunny scores nothing.',
  cppiglet:'Piglets come in threes. Every 3 piglets are worth 10 points. One or two score nothing.',cpchick:'The more chicks the better: 1 chick is 1 point, 2 are 3, 3 are 6, 4 are 10, 5 or more are 15.',
  cpbal1:'Count up the balloons on all your balloon cards. Most balloons this round scores 6, second most scores 3.',cpham:'A pet: worth 1 point, or 3 if a Crown is waiting for it.',cppup:'A pet: worth 2 points, or 6 if a Crown is waiting for it.',
  cpuni:'A pet: worth 3 points, or 9 if a Crown is waiting for it!',cpcrown:'Put it out and wait. The next pet you take sits on the crown and scores three times as much. A crown with no pet scores nothing.',
  cppaws:'Save it for later. On a future turn it lets you take 2 cards from the hand you’re given, then the Paws goes back into that hand.',cpteddy:'Teddies stay until the end of the game. Most teddies scores 6, fewest loses 6.'});
NET_INFO.cpbal2=NET_INFO.cpbal3=NET_INFO.cpbal1;
const CP_PET={ham:1,pup:2,uni:3},CP_BAL={bal1:1,bal2:2,bal3:3},CP_CHK=[0,1,3,6,10,15],CP_ORD=Object.keys(CP_K);
function NetCritterTV(root,tr,carry){
  const T=netBase(root,tr,carry,'critter','Critter Pass','pty cpz');Object.assign(T,{G:null});
  netPartyKit(T,2,'Keep one card from your hand and pass the rest. Collect sets of critters. Three rounds, then the most points wins.');
  const alive=T.alive,PICK=45,HAND={2:10,3:9,4:8,5:7};
  T.isBreak=()=>T.phase=='score'||T.phase=='final';
  const kd=(G,c)=>G.kind[c],card=(G,c)=>{const k=kd(G,c),d=CP_K[k];return [c,d[0],d[1],d[2],'cp'+k]};
  const hasPaws=(G,i)=>G.tab[i].some(t=>kd(G,t.c)=='paws');
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if(m.type=='answer'&&T.phase=='pick'&&m.k==G.turn&&G.picks[i]==null){const sel=[...new Set((m.vals&&m.vals.sel||[]).map(Number))];
      const ok=sel.length&&sel.every(c=>G.hands[i].includes(c))&&(sel.length==1||(sel.length==2&&hasPaws(G,i)));
      if(!ok){G.nak[i]=(G.nak[i]||0)+1;return}
      G.picks[i]=sel;tvSound('ding');if(G.players.every((p,j)=>G.picks[j]!=null||!alive(p)))T.later(reveal,500);return}
    if(m.type=='next'&&T.phase=='score')nextRound()};
  T.onLeft=()=>{const G=T.G;if(G&&T.phase=='pick'&&G.players.every((p,j)=>G.picks[j]!=null||!alive(p)))T.later(reveal,500)};
  function start(){const ids=T.players();if(ids.length<2)return;const n=ids.length,mult=n>5?2:1,kind=[];
    CP_ORD.forEach(k=>{for(let j=0;j<CP_K[k][3]*mult;j++)kind.push(k)});
    T.G={players:ids,names:ids.map(x=>T.cl[x].name),n,kind,deck:dtShuf(kind.map((k,c)=>c)),round:-1,score:ids.map(()=>0),teddy:ids.map(()=>0),hist:ids.map(()=>[]),turn:0};
    tvSound('play');nextRound()}
  function nextRound(){const G=T.G;G.round++;if(G.round>=3)return finish();
    const h=HAND[G.n]||7;G.hands=G.players.map(()=>G.deck.splice(0,h));G.tab=G.players.map(()=>[]);G.rpts=null;turnStart()}
  function turnStart(){const G=T.G;G.turn++;G.picks=G.players.map(()=>null);G.nak=G.players.map(()=>0);T.phase='pick';T.clockSet(PICK);const t=G.turn;
    T.later(()=>{if(T.G&&T.G.turn==t&&T.phase=='pick')reveal()},PICK*1000+1200)}
  function reveal(){const G=T.G;if(T.phase!='pick')return;
    G.players.forEach((p,i)=>{if(G.picks[i]==null&&G.hands[i].length)G.picks[i]=[G.hands[i][Math.floor(Math.random()*G.hands[i].length)]]}); // too slow: a random card
    G.fresh=G.players.map(()=>[]);
    G.players.forEach((p,i)=>{const pk=G.picks[i]||[];
      for(const c of pk){G.hands[i].splice(G.hands[i].indexOf(c),1);const k=kd(G,c),e={c};
        if(CP_PET[k]){const cr=G.tab[i].find(t=>kd(G,t.c)=='crown'&&!t.used);if(cr){cr.used=1;e.x3=1}}
        G.tab[i].push(e);G.fresh[i].push(c)}
      if(pk.length==2){const w=G.tab[i].findIndex(t=>kd(G,t.c)=='paws'&&!pk.includes(t.c));if(w>=0){G.hands[i].push(G.tab[i][w].c);G.tab[i].splice(w,1)}}}); // the paws go back into the hand that gets passed
    tvSound('flip');
    const H=G.hands;G.hands=G.players.map((p,i)=>H[(i-1+G.n)%G.n]); // pass to the left
    if(G.hands.every(h=>!h.length))return scoreRound();turnStart()}
  function scoreRound(){const G=T.G;const pts=G.players.map(()=>0),det=G.players.map(()=>[]),add=(i,v,e)=>{if(v){pts[i]+=v;det[i].push(`${e} ${v>0?'+':''}${v}`)}};
    const cnt=(i,k)=>G.tab[i].filter(t=>kd(G,t.c)==k).length;
    G.players.forEach((p,i)=>{add(i,Math.floor(cnt(i,'bunny')/2)*5,'🐰');add(i,Math.floor(cnt(i,'piglet')/3)*10,'🐷');add(i,CP_CHK[Math.min(5,cnt(i,'chick'))],'🐥');
      let pet=0;G.tab[i].forEach(t=>{const v=CP_PET[kd(G,t.c)];if(v)pet+=v*(t.x3?3:1)});add(i,pet,'🐶');G.teddy[i]+=cnt(i,'teddy')});
    const bal=G.players.map((p,i)=>G.tab[i].reduce((a,t)=>a+(CP_BAL[kd(G,t.c)]||0),0)),top=Math.max(...bal);
    if(top>0){const w=bal.map((b,i)=>b==top?i:-1).filter(i=>i>=0);w.forEach(i=>add(i,Math.floor(6/w.length),'🎈'));
      if(w.length==1){const sec=Math.max(...bal.filter(b=>b<top));if(sec>0){const w2=bal.map((b,i)=>b==sec?i:-1).filter(i=>i>=0);w2.forEach(i=>add(i,Math.floor(3/w2.length),'🎈'))}}}
    G.players.forEach((p,i)=>{G.score[i]+=pts[i];G.hist[i].push(pts[i])});G.rpts=pts;G.rdet=det;G.bal=bal;T.phase='score';T.clockSet(0);tvSound('score',15)}
  function finish(){const G=T.G;const t=G.teddy,hi=Math.max(...t),lo=Math.min(...t);G.tdet=G.players.map(()=>0);
    if(hi!=lo){const w=t.map((v,i)=>v==hi?i:-1).filter(i=>i>=0);w.forEach(i=>{const v=Math.floor(6/w.length);G.score[i]+=v;G.tdet[i]+=v});
      if(G.n>2){const l=t.map((v,i)=>v==lo?i:-1).filter(i=>i>=0);l.forEach(i=>{const v=Math.floor(6/l.length);G.score[i]-=v;G.tdet[i]-=v})}}
    T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250)}
  const sum=(G,i)=>{const by={};G.tab[i].forEach(t=>{const k=kd(G,t.c);by[k]=(by[k]||0)+1});const s=CP_ORD.filter(k=>by[k]).map(k=>`${CP_K[k][0].slice(0,2)}${by[k]>1?'×'+by[k]:''}`);
    const cr=G.tab[i].filter(t=>t.x3).length;return (s.join(' ')||'nothing yet')+(cr?` · 👑×3 on ${cr} pet${cr>1?'s':''}`:'')+(G.teddy[i]?` · 🧸 kept: ${G.teddy[i]}`:'')};
  function guide(G,i){const cnt=k=>G.tab[i].filter(t=>kd(G,t.c)==k).length,E=(e,n)=>e.repeat(Math.max(0,n)),pts=v=>`<b>${v}</b>`;
    const b=cnt('bunny'),p=cnt('piglet'),ch=cnt('chick'),bal=G.players.map((x,j)=>G.tab[j].reduce((a,t)=>a+(CP_BAL[kd(G,t.c)]||0),0)),mb=bal[i],ob=Math.max(0,...bal.filter((x,j)=>j!=i));
    const crown=G.tab[i].some(t=>kd(G,t.c)=='crown'&&!t.used),ted=G.teddy[i]+cnt('teddy'),ot=Math.max(0,...G.players.map((x,j)=>j==i?0:G.teddy[j]+G.tab[j].filter(t=>kd(G,t.c)=='teddy').length));
    const row=(gk,pic,x,wide)=>`<div data-gk="${gk}"${wide?' class="w"':''}><p>${pic}</p><p class="cpgx">${x}</p></div>`;
    return `<div class="cpg"><h4>How critters score</h4>`+
      row('cpbunny',`🐰🐰 = ${pts(5)}`,b%2?`You have 🐰. This makes 🐰🐰 = ${pts('+5')}!`:`You have ${E('🐰',b)||'none'}. Get one more 🐰 to make ${pts(5)}`)+
      row('cppiglet',`🐷🐷🐷 = ${pts(10)}`,p%3==2?`You have 🐷🐷. This makes 🐷🐷🐷 = ${pts('+10')}!`:`You have ${E('🐷',p%3)||'none'}. Need ${3-(p%3)-1} more after this one for ${pts(10)}`)+
      row('cpchick',[1,3,6,10,15].map((v,k)=>`<span class="nw">${E('🐥',k+1)}${pts(v)}</span>`).join(' '),`You have ${E('🐥',ch)||'none'}. This one adds ${pts('+'+(CP_CHK[Math.min(5,ch+1)]-CP_CHK[Math.min(5,ch)]))}`,1)+
      row('cpbal1 cpbal2 cpbal3',`🎈 most 🥇${pts(6)} 🥈${pts(3)}`,`You: 🎈×${mb} · Top other player: 🎈×${ob}`,1)+
      row('cpham cppup cpuni',`🐹${pts(1)} 🐶${pts(2)} 🦄${pts(3)}`,crown?`Your 👑 makes this pet ×3!`:`Play a 👑 first to make a pet ×3`)+
      row('cpcrown',`👑 + 🐶 = 🐶🐶🐶`,`The next pet you keep scores ×3`,1)+
      row('cppaws',`🐾 → 🃏🃏`,`Next turn, you can keep 2 cards`)+
      row('cpteddy',`🧸 most ${pts('+6')} fewest ${pts('−6')}`,`At the very end. You: 🧸×${ted} · Most of anyone else: 🧸×${ot}`,1)+`</div>`}
  // ---- phones ----
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby')return{ui:T.lobbyUI(id)};if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final')return{ui:T.finalUI(i,G.score,host)};
    const hd=`Round ${G.round+1} of 3 · ${G.score[i]} pts`,mine={t:'note',p:'Your critters: '+sum(G,i)};
    if(T.phase=='pick'){if(G.picks[i]!=null)return{ui:{key:'pw'+G.turn,head:hd,timer:T.ck,blocks:[{t:'msg',h:'Got it!',p:`You kept ${G.picks[i].map(c=>CP_K[kd(G,c)][1]).join(' and ')}. Waiting for the others…`},mine]}};
      const pw=hasPaws(G,i)&&G.hands[i].length>1;
      return{ui:{key:'pk'+G.turn+'-'+(G.nak[i]||0),k:G.turn,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`${G.hands[i].length} cards · the rest go to ${G.names[(i+1)%G.n]}`,h:pw?'Keep 1 card (or 2 with 🐾)':'Keep 1 card'},
        ...(G.nak[i]?[{t:'note',p:pw?'✋ Pick one card, or two to use your Grabby Paws':'✋ Pick just one card'}]:[]),{t:'hand',id:'sel',one:pw?0:1,cards:G.hands[i].map(c=>card(G,c))},{t:'submit',label:'Keep it'},{t:'html',h:guide(G,i)},mine]}}}
    return{ui:{key:'sc'+G.round,head:hd,blocks:[{t:'msg',h:`Round ${G.round+1}: +${G.rpts[i]}`,p:G.rdet[i].join(' · ')||'No points this round'},{t:'btn',a:'next',label:G.round<2?'Next round':'Final scores',gold:1}]}}};
  T.mid=me=>{const G=T.G;if(T.phase=='final')return G.tdet&&G.tdet.some(x=>x)?`<p class="nnote">🧸 Teddies: ${G.players.map((p,i)=>G.tdet[i]?`${dtEsc(G.names[i])} ${G.tdet[i]>0?'+':''}${G.tdet[i]}`:'').filter(Boolean).join(' · ')}</p>`:'';const pk=T.phase=='pick',o=G.players.map((p,j)=>j);
    const h=`<div class="pkc"><small>${pk?'What everyone has':`Round ${G.round+1}`}</small>${[...o.slice(me+1),...o.slice(0,Math.max(0,me)),...(me>=0&&!pk?[me]:[])].filter((j,k,a)=>a.indexOf(j)==k).map(j=>`<div><p><b>${pk&&G.picks[j]!=null?'✓ ':''}${dtEsc(G.names[j])}</b><em>${G.score[j]}${pk?'':` <u>+${G.rpts[j]}</u>`}</em></p><span>${G.tab[j].length?sum(G,j):'Nothing yet'}</span>${pk?'':`<small>${G.rdet[j].join(' · ')||'No points'}</small>`}</div>`).join('')}</div>`;return{end:h,after:'submit'}};
  // ---- the TV ----
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Critter Pass</b><span>${G&&T.phase!='final'?`Round ${G.round+1} of 3 · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml(`<p class="skm">Keep one card and pass the rest. 2 to 8 players.</p>`));return}
    if(T.phase=='final'){h+=T.finalHtml(G.names,G.score);if(G.tdet&&G.tdet.some(x=>x))h+=`<p class="cptd">🧸 Teddies: ${G.players.map((p,i)=>G.tdet[i]?`${dtEsc(G.names[i])} ${G.tdet[i]>0?'+':''}${G.tdet[i]}`:'').filter(Boolean).join(' · ')}</p>`;T.paint(h);return}
    const n=G.n,cols=n<=2?2:n<=4?n:n<=6?3:4;
    h+=`<div class="cptop">${T.phase=='pick'?`<b>Everyone keep one card</b><span>${G.picks.filter(x=>x!=null).length} of ${G.n} ready</span>${T.clockHtml()}`:`<b>Round ${G.round+1} scores</b><span>Anyone can tap Next on their phone</span>`}</div>`;
    h+=`<div class="cpgrid" style="--c:${cols}">${G.players.map((p,i)=>{const by={},x3={};G.tab[i].forEach(t=>{const k=kd(G,t.c);(by[k]=by[k]||[]).push(t)});
      const tiles=CP_ORD.filter(k=>by[k]).map(k=>`<span class="cpt${by[k].some(t=>G.fresh&&G.fresh[i].includes(t.c))?' new':''}" style="--kc:${CP_K[k][4]}"><i>${CP_K[k][0]}</i>${by[k].length>1?`<em>×${by[k].length}</em>`:''}${by[k].some(t=>t.x3)?'<u>👑</u>':''}</span>`).join('');
      return `<div class="cpp${T.phase=='pick'&&G.picks[i]!=null?' ok':''}"><div class="cph"><b>${T.phase=='pick'&&G.picks[i]!=null?'✓ ':''}${dtEsc(G.names[i])}</b><span>${G.score[i]}${T.phase=='score'?` <em>+${G.rpts[i]}</em>`:''}</span></div><div class="cptl">${tiles||'<small>No critters yet</small>'}</div>${T.phase=='score'?`<p class="cpd">${G.rdet[i].join(' · ')||'—'}</p>`:''}<p class="cpf">🧸 ${G.teddy[i]+(T.phase=='pick'?G.tab[i].filter(t=>kd(G,t.c)=='teddy').length:0)} · ${G.hands[i].length} in hand</p></div>`}).join('')}</div>`;
    T.paint(h)};
  T.bot=id=>{const G=T.G;if(!G||T.phase!='pick')return null;const i=G.players.indexOf(id);if(i<0||G.picks[i]!=null||!G.hands[i].length)return null;
    const cnt=k=>G.tab[i].filter(t=>kd(G,t.c)==k).length,left=G.hands[i].length,crown=G.tab[i].some(t=>kd(G,t.c)=='crown'&&!t.used),b=cnt('bunny'),p=cnt('piglet')%3,ch=cnt('chick');
    const val=c=>{const k=kd(G,c);let v={bunny:b%2?5:(left>1?2.4:0.3),piglet:p==2?10:p==1?(left>1?4.5:0.4):(left>2?3.2:0.3),chick:CP_CHK[Math.min(5,ch+1)]-CP_CHK[Math.min(5,ch)],bal1:1.2,bal2:2.3,bal3:3.4,
      ham:crown?3:1,pup:crown?6:2,uni:crown?9:3,crown:left>4?3.4:left>2?1.4:0.2,paws:left>4?2.5:0.2,teddy:1.6+G.round*0.9}[k];return (v||1)+Math.random()*1.4};
    const r=G.hands[i].map(c=>[val(c),c]).sort((a,b)=>b[0]-a[0]),sel=[r[0][1]];if(hasPaws(G,i)&&r.length>1&&r[1][0]>3.4)sel.push(r[1][1]);
    return{type:'answer',k:G.turn,vals:{sel},wait:1500+Math.random()*3000}};
  T.maxP=8;
  T.snap=()=>({phase:T.phase,G:T.G});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;if(T.phase=='pick'){T.G.turn--;turnStart()}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'critter',name:'Critter Pass',icon:'🐰',min:2,players:'2 to 8 · computers can join',
    blurb:'Keep one card, pass the rest. Collect cute critter sets for points.',
    how:['Everyone gets a hand. Keep one card, and your hand passes to the next player. Repeat until the cards run out.','🐰 Bunnies: a pair is 5. 🐷 Piglets: three are 10. 🐥 Chicks: 1, 3, 6, 10, 15 the more you get.','🎈 Most balloons scores 6, second most 3. Pets score 1–3, and a 👑 Crown triples your next pet.','🐾 Grabby Paws let you keep 2 cards in one turn later. 🧸 Teddies count at the very end: most +6, fewest −6. Three rounds.'],tv:()=>NetCritterTV,phone:()=>netUIPhone('critter'),
    wall:['Tiles & more',2],phonesOnly:true});
