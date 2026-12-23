/* ---------- Embers: the Balance lab. Change any number in EM_DIALS, then let the computer play whole games with it ---------- */
let emLab={run:0,res:null,prev:null,msg:''};
const emLevel=()=>Object.assign({},EM_DEF,EM_LEVEL[S.mode]||{}),emLabSet=()=>D.set.embers=D.set.embers||{};
function emLabOpen(){emLab.msg='';$('emlab').hidden=false;emLabDraw()}
const emN=n=>+(+n).toFixed(2);
function emLabDraw(){
  const base=emLevel(),mine=emLabSet(),v=k=>mine[k]!=null?mine[k]:base[k],n=Object.keys(mine).length,el=$('emlab'),y=el.scrollTop;
  el.innerHTML=`<div class="emlabh"><h2 class="emh">Balance lab</h2>${emBtn('l-x','Done','go')}</div><p class="emnote">Change any rule, then watch what it does. Changes are kept for your next games. ${n?`<b>${emS1(n,'number')} changed.</b>`:'Everything is at its normal value.'}</p>
  <div class="emrow">${emBtn('l-new','New game with these','go')}${emBtn('l-now','Use them in this game')}</div><div class="emrow">${emBtn('l-copy','Copy my numbers')}${emBtn('l-reset','Back to normal','',n?'':'disabled')}</div>${emLab.msg?`<p class="emans">${emLab.msg}</p>`:''}
  <h3>Try them out</h3><p class="emnote">Four computer governors play whole games with your numbers. It shows who wins, how, and how fast things grow.</p>
  <div class="emrow">${emLab.run?emBtn('l-stop',`Stop · ${emLab.run} played`):emBtn('l-go','Play 60 games','go')}</div>${emLabRes()}
  ${EM_DIALS.map(([g,ds])=>`<h3>${g}</h3>${ds.map(([k,t,,lo,hi])=>`<div class="emdial${mine[k]!=null?' ch':''}"><span>${t}${mine[k]!=null?`<small>normally ${emN(base[k])}</small>`:''}</span>${emBtn('l-dn','−','',`data-k="${k}" aria-label="Lower" ${v(k)<=lo?'disabled':''}`)}<b>${emN(v(k))}</b>${emBtn('l-up','+','',`data-k="${k}" aria-label="Higher" ${v(k)>=hi?'disabled':''}`)}</div>`).join('')}`).join('')}<p class="emnote">The number of worlds only changes in a new game.</p>`;el.scrollTop=y}
function emLabRes(){const r=emLab.res;if(!r||!r.n)return'';const o=emLab.prev,pc=x=>Math.round(x/r.n*100)+'%',was=(a,b)=>o&&o.n?` <small>was ${a(o)}</small>`:'';
  const H={throne:'the throne',beacon:'the Beacon',bank:'a fortune',score:'score, when time ran out',last:'outlasting everyone'};
  return`<div class="emres2"><h4>Who won (${r.n} games)</h4>${[0,1,2,3].map(p=>`<div class="emstand"><div><span>${p?EM_WHO[p].s:'A plain governor'}</span>${emBar(r.win[p]/r.n*100,EM_COL[p])}<b>${pc(r.win[p])}</b></div></div>`).join('')}
  <h4>How</h4><p>${Object.entries(r.how).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${pc(n)} by ${H[k]}`).join(', ')}.${o&&o.n?` <small>Last time: ${Object.entries(o.how).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${Math.round(n/o.n*100)}% ${H[k]}`).join(', ')}.</small>`:''}</p>
  <div class="emfacts"><div>Usual ending year <b>${emMid(r.yr)}</b>${was(x=>emMid(x.yr))}</div><div>Battles a game <b>${Math.round(r.fight/r.n)}</b>${was(x=>Math.round(x.fight/x.n))}</div><div>Worlds changing hands <b>${Math.round(r.took/r.n)}</b>${was(x=>Math.round(x.took/x.n))}</div><div>Rebellions <b>${emN(r.reb/r.n)}</b>${was(x=>emN(x.reb/x.n))}</div></div>
  <h4>A typical governor</h4><table class="emt"><tr><th>Year</th><th>Worlds</th><th>Age</th><th>Strength</th><th>Credits</th></tr>${Object.entries(r.at).map(([y,a])=>`<tr><td>${y}</td>${['w','a','s','c'].map((k,i)=>`<td>${(a[k]/a.n).toFixed(i<2?1:0)}</td>`).join('')}</tr>`).join('')}</table></div>`}
const emMid=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
function emLabRun(){
  emLab.prev=emLab.res;const r=emLab.res={n:0,win:[0,0,0,0],how:{},yr:[],fight:0,took:0,reb:0,at:{}},rules=Object.assign({},emLabSet()),mode=S.mode,tok=emLab.tok=(emLab.tok||0)+1;emLab.run=0;
  const one=()=>{if(emLab.tok!=tok||$('emlab').hidden){emLab.run=0;return}const t0=performance.now();
    while(performance.now()-t0<60&&r.n<60){const G=emNew(mode,{rules,seed:(r.n+1)*7919,allAI:true});while(!G.over){emYear(G);for(const n of G.news){if(['took','took2','fell'].includes(n.k)){r.took++;r.fight++}else if(n.k=='lost'||n.k=='siege')r.fight++;else if(n.k=='rebel')r.reb++}
        if(G.year%10==0&&!G.over){const a=r.at[G.year]=r.at[G.year]||{n:0,w:0,a:0,s:0,c:0};for(let p=0;p<4;p++)if(G.P[p].alive){a.n++;a.w+=emMine(G,p).length;a.a+=G.P[p].age;a.s+=emStrength(G,p);a.c+=G.P[p].cred}}}
      r.n++;r.win[G.win]++;r.how[G.how]=(r.how[G.how]||0)+1;r.yr.push(G.year)}
    emLab.run=r.n>=60?0:r.n;emLabDraw();if(r.n<60)setTimeout(one,0)};
  emLab.run=1;emLabDraw();setTimeout(one,20)}
function emLabClick(d){const a=d.e.slice(2),set=emLabSet();
  if(a=='x'){emLab.tok++;emLab.run=0;$('emlab').hidden=true;render();return}
  if(a=='up'||a=='dn'){const q=EM_DIALS.flatMap(g=>g[1]).find(x=>x[0]==d.k),base=emLevel()[d.k],v=(set[d.k]!=null?set[d.k]:base)+(a=='up'?1:-1)*q[5];set[d.k]=emN(Math.max(q[3],Math.min(q[4],v)));if(emN(set[d.k])==emN(base))delete set[d.k];emLab.msg='';save()}
  else if(a=='reset'){D.set.embers={};emLab.msg='Everything is back to normal.';save()}
  else if(a=='go')return emLabRun();else if(a=='stop'){emLab.tok++;emLab.run=0}
  else if(a=='copy'){const t='Embers: '+(Object.keys(set).length?JSON.stringify(set):'all normal');emLab.msg=t;try{navigator.clipboard.writeText(t).then(()=>toast('Copied'),()=>{})}catch(e){}}
  else if(a=='now'){const n=S.R.worlds;S.R=Object.assign(emLevel(),set,{worlds:n});emLab.msg='This game now uses these numbers.';emU.undo=[];touched=true;save()}
  else if(a=='new'){$('emlab').hidden=true;touched=true;return newGame(S.mode)}
  emLabDraw()}

addGame({
  id:'embers',name:'Embers',cat:'Arcade and Strategy',
  modes:{e0:['Embers · Learn to play','Learn to play'],e1:['Embers · Settler','Settler (easy)'],e2:['Embers · Governor','Governor'],e3:['Embers · Emperor','Emperor (hard)']},
  view:'em',plainSave:true,noDaily:true,
  svg:'<svg viewBox="0 0 44 44"><defs><radialGradient id="emig" cx=".32" cy=".3" r=".85"><stop offset="0" stop-color="#ffd08a"/><stop offset=".45" stop-color="#d9602c"/><stop offset="1" stop-color="#2a0f18"/></radialGradient></defs><circle cx="22" cy="22" r="19" fill="#0d1424"/><circle cx="21" cy="23" r="10.5" fill="url(#emig)"/><path d="M4 27c8 6 27 1 36-10" fill="none" stroke="#ffd98a" stroke-width="2" stroke-linecap="round"/><g fill="#fff"><circle cx="34" cy="10" r="1.1"/><circle cx="10" cy="10" r=".9"/><circle cx="36" cy="30" r=".9"/></g><path d="M36 14l-8 1.5 2.5 1.6.3 3z" fill="#4fd6c2"/></svg>',
  deal(mode){return mode=='e0'?emTutNew():emNew(mode,{rules:emOpen()})},
  layout(){if($('emlab'))$('emlab').hidden=true},
  render(){emRender()},
  head(B){$('ttl').textContent='Embers';$('stat').textContent=`Year ${S.year} of ${S.R.years}`;B('bHint',!S.over&&!S.tut,'Advisor');B('bAlt',!S.tut,'Balance')},
  hint(){emHintGo()},
  alt(){emLabOpen()},
  freshStart(){return false},
  begun(x){return !x.over&&(x.year>1||x.left<x.R.orders)},
  busy(){return !S.over&&S.year>1},
  ended(){return !!S.over},
  help:()=>({t:'Embers',goal:'The empire that ran the galaxy has fallen. You and three rival governors each hold three small worlds. Build something out of what’s left before they do.',
    rules:['<b>Orders.</b> You get five a year: change a world’s job, send ships, send an envoy, build a wonder, or deal with a rival. Then end the year, and everyone’s orders play out at once.',
      '<b>One job each.</b> A world farms, mines, refines, trades, researches, builds ships or stands guard. What it’s good at depends on the kind of world. Changing jobs halves its output for two years.',
      '<b>Food</b> feeds everyone. <b>Metal</b> becomes ships. <b>Ember</b> is burned whenever ships move, and every world’s supply runs out in the end. <b>Credits</b> pay crews and envoys.',
      '<b>Supply lines.</b> Worlds must link back to your capital, shown by the green lines. A world that’s cut off or blockaded makes little and grows restless.',
      '<b>War.</b> Cruisers win battles, raiders are quick, and only troopships can take a world. The bigger force wins and loses fewer ships.',
      '<b>Scouting.</b> You see what’s near your own worlds, and remember the rest as it was. Rivals see farther, but not everything. Spies and shared charts show you more.',
      '<b>Envoys.</b> Independent worlds can be talked into joining you.',
      '<b>Ages.</b> Research brings four ages. Each offers two ideas, and you can only have one.',
      '<b>Winning.</b> Hold the Throneworld, light the Beacon, amass a fortune, or have the best score when time runs out.'],
    ui:['<b>Learn to play</b>, in the list of levels, is a short guided game.','Tap a world on the map to see it or give it a job. Two rings mark a capital, and a dotted ring means your information is old.','The number beside a world is how many ships are there.','<b>Undo</b> takes back orders, one at a time, until you end the year.','<b>Advisor</b> suggests an order. <b>Balance</b> lets you change any number in the game and test it.','If you leave a question in the news unanswered, the second answer is used.']})
});
