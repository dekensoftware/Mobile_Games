/* ===== Two Truths and a Lie, everybody's at once. Everybody writes two truths and a lie, and then all of them are up at once with no names on them.
   For each one, say who it belongs to and whether it's true. Like the other games about the people here, nothing is kept (see family.js) ===== */
function NetWhoseTV(root,tr,carry){
  const T=netBase(root,tr,carry,'whose','Two Truths and a Lie','pty fam whose');Object.assign(T,{G:null,morph:1});T.opts={who:'5'};
  netPartyKit(T,3,'Write two true things about yourself and one lie. Then everybody’s are mixed together, and you work out whose each one is, and whether it’s true.');
  const alive=T.alive,CLS=netClass(),WRITE=210,PER=10;
  T.isBreak=()=>['show','final'].includes(T.phase);
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='who'&&['5','all'].includes(m.val)){T.opts.who=m.val;return}
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='way')return truthsWay(T,m.val);
    if(m.type=='start'&&host&&T.phase=='lobby'){const ids=T.players();if(ids.length<3)return;const G=T.G=Object.assign(famStart(T,ids),{k:0,r:-1,st:ids.map(()=>null)});
      T.pastW=(T.pastW||[]).filter(x=>ids.includes(x));let o=dtShuf(ids.map((x,j)=>j)).sort((a,b)=>T.pastW.includes(ids[a])-T.pastW.includes(ids[b]));if(T.opts.who!='all')o=o.slice(0,5);G.w=o;if(T.pastW.length+o.length>=ids.length)T.pastW=[];T.pastW.push(...o.map(j=>ids[j]));
      tvSound('play');phase('write',WRITE);return}
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if((m.type=='answer'||m.type=='skip')&&T.phase=='write'&&G.w.includes(i)&&G.st[i]==null){const v=m.vals||{},t=k=>String(v[k]||'').replace(/\s+/g,' ').trim().slice(0,90),s=[t('a'),t('b'),t('c')];G.st[i]=m.type=='answer'&&s.every(Boolean)?s:0;tvSound('ding');allIn();return}
    if(m.type=='mpart'&&T.phase=='guess'&&m.k==G.k&&!G.done[i])return put(i,m.v),'quiet';
    if(m.type=='answer'&&T.phase=='guess'&&m.k==G.k&&!G.done[i]){put(i,m.vals&&m.vals.m);G.done[i]=1;tvSound('ding');allIn();return}
    if(m.type=='rv'&&T.phase=='review'&&host&&G.st[+m.n]){G.hide[+m.n]=G.hide[+m.n]?0:1;return}
    if(m.type=='rvok'&&T.phase=='review'&&host){G.hide.forEach((x,j)=>{if(x)G.st[j]=0});return mix()}
    if(m.type=='next'&&T.phase=='show')next()};
  // one without a name isn't a guess yet (they all start out as Truth)
  const put=(i,v)=>{const G=T.G,o={};if(v&&typeof v=='object')G.rows.forEach(([j],r)=>{const x=v[r];if(j==i||!x||typeof x!='object')return;const n=x.n==null?NaN:+x.n;const w=G.q.includes(n)&&n!=i?n:null;if(w!=null)o[r]={n:w,l:x.l===1?1:0}});G.sub[i]=o};
  const allIn=()=>{const G=T.G;if(!G||!['write','guess'].includes(T.phase))return;const ok=T.phase=='write'?G.w.every(j=>G.st[j]!=null||!alive(G.players[j])):G.players.every((p,j)=>G.done[j]||!alive(p));if(ok){const k=G.k;T.later(()=>{if(T.G&&T.G.k==k)over()},700)}};T.onLeft=allIn;
  const over=()=>{const G=T.G;if(T.phase=='write'){if(CLS&&G.st.some(Boolean)){G.hide=G.st.map((s,j)=>s&&s.some(t=>classNames(t,G.names,j).length)?1:0);G.k++;T.clockSet(0);T.phase='review'}else mix()}else if(T.phase=='guess'){G.r=-1;next()}};
  const phase=(ph,sec)=>{const G=T.G;G.k++;T.phase=ph;T.clockSet(sec);const k=G.k,ms=T.ck.end-Date.now();T.later(()=>{if(T.G&&T.G.k==k)over()},ms+1800)};
  const last=()=>{T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250)};
  // everybody's go in one pile. Two people's worth, at least, or there's nothing to work out
  function mix(){const G=T.G;G.q=dtShuf(G.w.filter(j=>G.st[j]));if(G.q.length<2){T.flash('Not enough people wrote something');T.tok++;T.phase='lobby';T.G=null;T.clockSet(0);return}
    G.rows=dtShuf(G.q.flatMap(j=>[0,1,2].map(x=>[j,x])));G.sub=G.players.map(()=>({}));G.done=G.players.map(()=>0);G.t0=Date.now();phase('guess',Math.min(420,40+G.rows.length*11));tvSound('play')}
  // one person's three at a time: a point for knowing whose it is, a point for knowing if it's true. The writer gets one for each that most people pinned on somebody else
  function next(){const G=T.G;G.r++;if(G.r>=G.q.length)return last();const by=G.by=G.q[G.r];G.mine=G.rows.map((x,r)=>[x,r]).filter(([x])=>x[0]==by).sort((a,b)=>a[0][1]-b[0][1]).map(([x,r])=>r);
    const inn=G.players.map((p,j)=>j).filter(j=>j!=by&&(G.done[j]||Object.keys(G.sub[j]).length));G.got=G.mine.map(r=>({who:inn.filter(j=>(G.sub[j][r]||{}).n===by),tl:inn.filter(j=>(G.sub[j][r]||{}).l===(G.rows[r][1]==2?1:0)),of:inn.length}));
    G.gain=G.players.map((p,j)=>j==by?G.got.filter(g=>g.of&&g.who.length*2<g.of).length:G.got.reduce((s,g)=>s+g.who.includes(j)+g.tl.includes(j),0));G.gain.forEach((v,j)=>G.score[j]+=v);T.phase='show';G.k++;T.clockSet(0);tvSound('score',15)}
  const HD='Two Truths and a Lie';
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const n=T.players().length,u=T.lobbyUI(id,[truthsOpt('mix'),{t:'opt',id:'who',label:'Who writes',opts:[['5',n>5?'5 people':'Everyone'],['all','Everyone']].slice(n>5?0:1),val:n>5?T.opts.who:'all'}]);u.key='lobby'+T.opts.who+(n>5);return{ui:u}}
    if(i<0)return{ui:T.watchUI()};if(T.phase=='final')return{ui:T.finalUI(i,G.score,host)};
    if(T.phase=='review')return{ui:host?famReview(T,G,G.w.filter(j=>G.st[j]).map(j=>[j,G.names[j],`✓ ${G.st[j][0]}\n✓ ${G.st[j][1]}\n🤥 ${G.st[j][2]}`,G.hide[j],classNames(G.st[j].join(' '),G.names,j).join(', ')])):famWait};
    if(T.phase=='write'){if(!G.w.includes(i))return{ui:{key:'nw'+G.k,head:HD,timer:T.ck,blocks:[{t:'msg',h:'You’re guessing this time',p:'Five people are writing'}]}};if(G.st[i]!=null)return{ui:{key:'wd'+G.k,head:HD,blocks:[{t:'msg',h:G.st[i]?'Got it!':'Skipped',p:'Keep it a secret. Even which ones are yours!'}]}};
      return{ui:{key:'wr'+G.k,k:G.k,buzz:1,head:HD,timer:T.ck,blocks:[{t:'prompt',small:'About you',h:'Two truths and a lie',p:'Nobody will know they’re yours, so don’t give it away'},{t:'text',id:'a',ph:'Something true',max:90,need:'Fill in all three'},{t:'text',id:'b',ph:'Something else true',max:90,need:'Fill in all three'},{t:'text',id:'c',ph:'🤥 A lie',max:90,need:'Fill in all three'},...(CLS?[{t:'note',p:'Keep it about you, and nothing you’d mind the whole class knowing.'}]:[]),{t:'submit',label:'I’m done'},{t:'btn',a:'skip',label:'Skip me'}]}}}
    if(T.phase=='guess'){if(G.done[i])return{ui:{key:'gd'+G.k,head:HD,blocks:[{t:'msg',h:'Locked in!',p:`Waiting for the others. ${G.done.filter(Boolean).length} of ${G.players.filter(alive).length} are done`}]}};
      return{ui:{key:'gu'+G.k,k:G.k,buzz:1,head:HD,timer:T.ck,blocks:[{t:'prompt',small:'Everybody wrote two truths and a lie',h:'Is it true, and whose is it?',p:'You can change any of them until you send them'},{t:'whose',id:'m',k:G.k,rows:G.rows.map(([j,x],r)=>[r,G.st[j][x],j==i?1:0]),names:G.q.filter(j=>j!=i).sort((a,b)=>G.names[a].localeCompare(G.names[b])).map(j=>[j,G.names[j]])},{t:'submit',label:'Send my guesses'}]}}}
    const g=G.gain[i],me=G.by==i,w=G.got.filter(x=>x.who.includes(i)).length,l=G.got.filter(x=>x.tl.includes(i)).length;
    return{ui:{key:'sh'+G.k,head:`${G.r+1} of ${G.q.length}`,blocks:[{t:'msg',h:`${me?'You':G.names[G.by]}: +${g}`,p:me?(g?`Most people didn’t know ${g} of these ${g==1?'was':'were'} yours`:'They know you too well'):`Knew whose: ${w} of 3. True or lie: ${l} of 3`},{t:'btn',a:'next',label:G.r<G.q.length-1?'Next person':'Final scores',gold:1}]}}};
  T.mid=i=>{const G=T.G;if(T.phase=='write')return pkReady(T,G,j=>G.st[j]!=null,G.players.map((p,j)=>j).filter(j=>!G.w.includes(j)));if(T.phase=='guess')return pkReady(T,G,j=>G.done[j]);
    if(T.phase=='show')return pkQ(`These were ${dtEsc(G.names[G.by])}’s`)+pkRows(G.mine.map((r,k)=>{const lie=G.rows[r][1]==2,g=G.got[k];return[dtEsc(G.st[G.by][G.rows[r][1]]),`<b>${lie?'🤥 The lie':'✓ True'}</b> · ${g.who.length?'knew who: '+pkWho(G,g.who):'nobody knew who it was'} · ${g.tl.length} of ${g.of} ${lie?'caught the lie':'said true'}`,lie?'win':'',r+1]}))+pkScores(G.names,G.score,G.gain,i)};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>${HD}</b><span>${T.phase=='show'?`${G.r+1} of ${G.q.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml();else if(T.phase=='final')h+=T.finalHtml(G.names,G.score);
    else if(T.phase=='write')h+=`<div class="pq famq"><small>On your phone</small><h1>Two true things about you, and one lie</h1>${T.clockHtml()}</div><div class="dtchips famch">${G.w.map(j=>`<span class="${G.st[j]!=null?'ok':alive(G.players[j])?'':'gone'}">${G.st[j]!=null?'✓ ':'✏️ '}${dtEsc(G.names[j])}</span>`).join('')}</div>`;
    else if(T.phase=='review')h+=famCheck;
    else if(T.phase=='guess'){const n=Math.ceil(G.rows.length/PER),per=Math.ceil(G.rows.length/n),pg=Math.floor((Date.now()-G.t0)/12000)%n; // more than ten take turns, twelve seconds each. The phones have them all
      h+=`<div class="famhd"><h1>Whose is it, and is it true?</h1>${n>1?`<span class="whpg">${[...Array(n)].map((_,k)=>`<i class="${k==pg?'on':''}"></i>`).join('')}</span>`:''}${T.clockHtml()}</div><div class="whs">${G.rows.slice(pg*per,pg*per+per).map(([j,x],k)=>`<div><i>${pg*per+k+1}</i><p>${dtEsc(G.st[j][x])}</p></div>`).join('')}</div>`+famChips(T,G,j=>G.done[j])}
    else{h+=`<div class="famhd"><h1>These were ${dtEsc(G.names[G.by])}’s!</h1></div><div class="wsan three rvl whr">${G.mine.map((r,k)=>{const lie=G.rows[r][1]==2,g=G.got[k];return `<div class="${lie?'lie':'tru'}" style="--i:${k}"><i>${r+1}</i><p>${dtEsc(G.st[G.by][G.rows[r][1]])}</p><b>${lie?'🤥 The lie':'✓ True'}</b><small>${g.who.length?`Knew who: ${g.who.map(j=>dtEsc(G.names[j])).join(', ')}`:'Nobody knew who it was'} · ${g.tl.length} of ${g.of} ${lie?'caught the lie':'said true'}</small></div>`}).join('')}</div>`+famBoard(T,G,G.gain)}
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;if(T.phase=='write')phase('write',WRITE);else if(T.phase=='guess'){const s=T.G.sub;phase('guess',180);T.G.sub=s}}
  T.push(true);return T}
addPartyGame({id:'whose',hidden:true,name:'Two Truths and a Lie',short:'Two Truths',icon:'🤥',min:3,players:'3 or more',blurb:'Everybody’s truths and lies at once.',how:[],tv:()=>NetWhoseTV,phone:()=>netUIPhone('whose'),phonesOnly:true}); // reached from Two Truths and a Lie
