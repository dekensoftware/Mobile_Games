/* ---------- Family Farm: the Balance lab, and how the game joins the app ---------- */
let agLab={run:0,res:null,prev:null,msg:''};
const agLevel=()=>Object.assign({},AG_DEF,AG_LEVEL[S.mode]||{}),agLabSet=()=>D.set.farm=D.set.farm||{},agN=n=>+(+n).toFixed(2);
function agLabDraw(){
  const base=agLevel(),mine=agLabSet(),v=k=>mine[k]!=null?mine[k]:base[k],n=Object.keys(mine).length,el=$('aglab'),y=el.scrollTop;
  el.innerHTML=`<div class="aglabh"><h2 class="agh">Balance lab</h2>${agBtn('l-x','Done','go')}</div><p class="agnote">Change any rule, then watch what it does. Changes are kept for your next games. ${n?`<b>${agS(n,'number')} changed.</b>`:'Everything is at its normal value.'}</p>
  <div class="agrow">${agBtn('l-new','New game with these','go')}${agBtn('l-now','Use them in this game')}</div><div class="agrow">${agBtn('l-copy','Copy my numbers')}${agBtn('l-reset','Back to normal','',n?'':'disabled')}</div>${agLab.msg?`<p class="agans">${agLab.msg}</p>`:''}
  <h3>Try them out</h3><p class="agnote">Four computer families play whole games with your numbers. It shows who wins, and how the farms grow.</p><div class="agrow">${agLab.run?agBtn('l-stop',`Stop · ${agLab.run} played`):agBtn('l-go','Play 100 games','go')}</div>${agLabRes()}
  ${AG_DIALS.map(([g,ds])=>`<h3>${g}</h3>${ds.map(([k,t,,lo,hi])=>`<div class="agdial${mine[k]!=null?' ch':''}"><span>${t}${mine[k]!=null?`<small>normally ${agN(base[k])}</small>`:''}</span>${agBtn('l-dn','−','',`data-k="${k}" aria-label="Lower" ${v(k)<=lo?'disabled':''}`)}<b>${agN(v(k))}</b>${agBtn('l-up','+','',`data-k="${k}" aria-label="Higher" ${v(k)>=hi?'disabled':''}`)}</div>`).join('')}`).join('')}<p class="agnote">Money is in thousands of dollars. The company’s starting squares only change in a new game.</p>`;el.scrollTop=y}
function agLabRes(){const r=agLab.res,o=agLab.prev;if(!r||!r.n)return'';const pc=(x,q)=>Math.round(x/q.n*100)+'%';
  return`<div class="agres"><h4>Who won (${r.n} games)</h4><div class="agstand">${[0,1,2,3,4].map(p=>`<div><span>${p?p==4?'The company':agFam(p):'A plain family'}</span>${agBar(r.win[p]/r.n*100,AG_COL[p])}<b>${pc(r.win[p],r)}</b></div>`).join('')}</div>${o&&o.n?`<p class="agnote">Last time: ${[0,1,2,3,4].map(p=>`${p?p==4?'The company':agFam(p):'Plain family'} ${pc(o.win[p],o)}`).join(', ')}.</p>`:''}
  <h4>A typical family</h4><table class="agt"><tr><th>Year</th><th>Squares</th><th>Worth</th><th>Hands</th><th>Company</th></tr>${Object.entries(r.at).map(([y,a])=>`<tr><td>${y}</td><td>${(a.s/a.n/4).toFixed(1)}</td><td>${agM(a.w/a.n/4)}</td><td>${(a.h/a.n/4).toFixed(1)}</td><td>${(a.c/a.n).toFixed(1)}</td></tr>`).join('')}</table><p class="agnote">Families lost in a game: ${agN(r.gone/r.n)}. Squares the company took for unpaid bills: ${agN(r.taken/r.n)}. Co-op built: ${pc(r.coop,r)} of games.</p></div>`}
function agLabRun(){
  agLab.prev=agLab.res;const r=agLab.res={n:0,win:[0,0,0,0,0],at:{},gone:0,taken:0,coop:0},rules=Object.assign({},agLabSet()),mode=S.mode,tok=agLab.tok=(agLab.tok||0)+1;
  const one=()=>{if(agLab.tok!=tok||$('aglab').hidden){agLab.run=0;return}const t0=performance.now();
    while(performance.now()-t0<60&&r.n<100){const G=agNew(mode,{rules,seed:(r.n+1)*7919,allAI:true});while(!G.over){agNext(G);for(const n of G.news)if(n.k=='taken')r.taken++;if(!G.q&&G.year%3==1&&!G.over){const a=r.at[G.year]=r.at[G.year]||{n:0,s:0,w:0,h:0,c:0};a.n++;a.c+=agCount(G,AG_CO);for(let p=0;p<4;p++){a.s+=agCount(G,p);a.w+=agWorth(G,p);a.h+=G.P[p].hands}}}
      r.n++;r.win[G.win]++;r.gone+=G.P.filter(P=>!P.alive).length;r.coop+=G.built?1:0}
    agLab.run=r.n>=100?0:r.n;agLabDraw();if(r.n<100)setTimeout(one,0)};agLab.run=1;agLabDraw();setTimeout(one,20)}
function agLabClick(d){const a=d.a.slice(2),set=agLabSet();
  if(a=='x'){agLab.tok=(agLab.tok||0)+1;agLab.run=0;$('aglab').hidden=true;return render()}
  if(a=='up'||a=='dn'){const q=AG_DIALS.flatMap(g=>g[1]).find(x=>x[0]==d.k),base=agLevel()[d.k],v=(set[d.k]!=null?set[d.k]:base)+(a=='up'?1:-1)*q[5];set[d.k]=agN(Math.max(q[3],Math.min(q[4],v)));if(set[d.k]==agN(base))delete set[d.k];agLab.msg='';save()}
  else if(a=='reset'){D.set.farm={};agLab.msg='Everything is back to normal.';save()}
  else if(a=='go')return agLabRun();else if(a=='stop'){agLab.tok++;agLab.run=0}
  else if(a=='copy'){const t='Family Farm: '+(Object.keys(set).length?JSON.stringify(set):'all normal');agLab.msg=t;try{navigator.clipboard.writeText(t).then(()=>toast('Copied'),()=>{})}catch(e){}}
  else if(a=='now'){S.R=Object.assign(agLevel(),set);agLab.msg='This game now uses these numbers.';agU.undo=[];touched=true;save()}
  else if(a=='new'){$('aglab').hidden=true;touched=true;return newGame(S.mode)}
  agLabDraw()}

addGame({
  id:'farm',name:'Family Farm',cat:'Arcade and Strategy',
  modes:{a1:['Family Farm · Good neighbors','Easy'],a2:['Family Farm · Hard times','Normal'],a3:['Family Farm · Company town','Hard']},
  view:'ag',plainSave:true,noDaily:true,
  svg:'<svg viewBox="0 0 44 44"><rect x="2" y="2" width="40" height="40" rx="8" fill="#8fd0f2"/><circle cx="34" cy="10" r="4" fill="#ffe27a"/><path d="M2 27h40v7a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8z" fill="#5fa845"/><path d="M14 27L4 42M20 27l-6 15M26 27l2 15M32 27l9 13" stroke="#3b7f33" stroke-width="2.4"/><path d="M11 30V18l3-6 7-4 7 4 3 6v12z" fill="#c0392b"/><path d="M9.6 18.6L13 11.4 21 6.8l8 4.6 3.4 7.2" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M17 20h8v10h-8zM17 20l8 10M25 20l-8 10" fill="none" stroke="#fff" stroke-width="1.6"/></svg>',
  deal(mode){return agNew(mode,{rules:D.set.farm||{}})},
  layout(){if($('aglab'))$('aglab').hidden=true},
  render(){agRender()},
  head(B){$('ttl').textContent='Family Farm';$('stat').textContent=`${AG_Q[S.q]}, year ${S.year}${S.more?'':' of '+S.R.years}`;B('bHint',!S.over,'Advisor');B('bAlt',true,'Balance')},
  hint(){if(S.over||agU.busy)return;agU.skip=[];agU.adv=agAdvice(S);agShowAdv()},
  alt(){agLab.msg='';$('aglab').hidden=false;agLabDraw()},
  retry(){return agKeepOn()},
  keeps(st){return !!st.over&&st.how=='best'},
  freshStart(){return false},
  begun(x){return !x.over&&(x.year>1||x.q>0||x.left<x.R.orders)},
  busy(){return !S.over&&(S.year>1||S.q>0)},
  ended(){return !!S.over},
  help:()=>({t:'Family Farm',goal:'A company nobody has met is buying up the county. Have the best farm after 15 years, and don’t let it own 24 of the 49 squares, or every family loses.',
    rules:['<b>Orders.</b> You get five each season, and two more for every hired hand. Paperwork like selling grain, borrowing and hiring is free.',
      '<b>Winter:</b> buy land, hire, build and improve ground. Orders you don’t use earn money in town. <b>Spring:</b> plant. <b>Summer:</b> bring in wheat, fight pests and drought, cut hay. <b>Fall:</b> bring in the crop, sell, and plant wheat for next year.',
      '<b>Harvest</b> takes hands. A crop you don’t have the orders for comes in late and loses a quarter of its value.',
      '<b>Winter wheat</b> goes in after the fall harvest and is ready the next summer, so it stays out of the way of spring planting.',
      '<b>Cattle</b> cost a lot up front, then earn every fall without being replanted. To plant that ground again, sell the herd, which takes one order. You get back a little less than a herd costs that day.',
      '<b>Hay</b> can be cut from pasture or resting land. It keeps in a big barn, sells high in a dry year, and carries your cattle through a drought.',
      '<b>The farm stand</b> takes an order each time you open it, and earns more the more kinds of things you raise. Shut for two years, it has to be fixed.',
      '<b>Scouting</b> a field in summer protects it from late pests. Big fields need it most.',
      '<b>Prices</b> depend on how much the whole county grew. The crop everyone else planted is the one that pays worst.',
      '<b>Soil.</b> Corn and wheat wear it out. Soybeans, cattle, cover crops and rest bring it back. The same crop twice in a row does worse.',
      '<b>Hired hands</b> are paid every season, all year. On a small farm they cost more than they earn. <b>Machinery</b> lets one order cover several touching squares.',
      '<b>Side by side.</b> Planting, treating, watering or cover-cropping squares that touch is cheaper when they’re doing the same thing. The more sides they share, the more you save.',
      '<b>Travel.</b> Land that doesn’t join up with your home farm costs extra to work: one trip for each order, more the farther it is. Leaving it alone costs nothing, so cattle suit faraway ground.',
      '<b>Pests</b> run through touching squares of one crop, no matter whose they are.',
      '<b>Land.</b> Older farmers retire and sell to the best sealed bid, and like to sell to people they like. You can also make an offer on any square.',
      '<b>Bills</b> come every season. If you can’t pay for two seasons running, the company takes a square and pays them.',
      `<b>The company</b> starts setting prices at its grain elevator when it has 14 squares, which cuts what everyone earns, and starts hiring workers away at 19. A farmers’ co-op protects your prices.`,
      '<b>Buying the company out:</b> tap its headquarters on the map. You get all its land for much less than buying each square, and the grain elevator, which earns a fee on all the county’s grain. The bank will lend you part of it.',
      '<b>Undeveloped land</b> is timber and old homesteads that the county sells cheap. You pay to clear it, a few orders’ work in any season. The timber often sells when you’re done, and the ground under it is rich.',
      '<b>Selling land:</b> in winter you can put one of your squares up for auction. Tap it on the map. There’s no minimum, so it sells for whatever the top bid is.',
      '<b>After the last year</b> you can keep farming for as long as you like.',
      '<b>Neighbors</b> you help or lend to will help you back. A neighbor who goes under makes the company bigger.'],
    ui:['Tap any square on the map to see it. Colored borders show who owns it.','In spring, tap a square marked + and pick a crop. A sheaf of wheat on the map means a crop is ready to bring in.','<b>Undo</b> takes back orders, one at a time, until you end the season.','<b>Advisor</b> suggests an order. <b>Balance</b> lets you change any number in the game and test it.','If you leave a question in the news unanswered, the second answer is used.']})
});
