/* ===== Games about the people in the room: Who Said It?, Two Truths and a Lie, and Who's in the Photo? =====
   Nothing typed or shown here is kept: it lives on the TV while the game is on (the TV's own browser holds the game in case it reloads).
   A photo stays on its owner's phone until its turn comes. Then it goes to the TV, is taken off the internet as soon as the TV has it, and is forgotten after the round. */
const famChips=(T,G,ok,skip=-1,more=()=>'')=>`<div class="dtchips famch${G.players.length>12?' many':''}">${G.players.map((id,j)=>j==skip?'':`<span class="${ok(j)?'ok':T.alive(id)?'':'gone'}">${ok(j)?'✓ ':''}${dtEsc(G.names[j])}${more(j)}</span>`).join('')}</div>`;
const famBoard=(T,G,gain)=>`<div class="fambd${G.names.length>10?' many':''}">`+T.board(G.names,G.score,gain)+'</div>';
/* in class, the teacher (whoever is the host) sees what was written before it goes up on the TV. Anything that brings up a classmate starts out hidden */
const famReview=(T,G,rows)=>({key:'rv'+G.k,head:'Before it’s shown',blocks:[{t:'prompt',small:'Only you can see this',h:'Anything to leave out?',p:'Tap an answer to hide it. Hidden ones just don’t come up; nobody is told.'},{t:'review',rows},{t:'btn',a:'rvok',label:`Show the other ${rows.filter(r=>!r[3]).length}`,gold:1}]});
const famWait={key:'rvw',head:'',blocks:[{t:'msg',h:'All in!',p:'The answers are being checked'}]},famCheck=`<div class="pq famq"><small>All in!</small><h1>Checking the answers…</h1></div>`;
function famStart(T,ids){return{players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0)}}

/* ---------- Who Said It? ---------- */
function NetSaidTV(root,tr,carry){
  const T=netBase(root,tr,carry,'said','Who Said It?','pty fam said');Object.assign(T,{G:null,morph:1});T.opts={pack:'mix',len:'5'};
  netPartyKit(T,3,'Everybody answers the same question on their phone. Then the answers show up without names, and you match each one to the person who wrote it.');
  netImport(T,'said',{hide:['pack']});
  const alive=T.alive,CLS=netClass(),PACKS=[['mix','A mix'],['mem','Memories'],['phone','On your phone'],['silly','Silly'],['ours','Write our own']],ASK=90,BATCH=6;
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'){if(m.id=='pack'&&PACKS.some(x=>x[0]==m.val))T.opts.pack=m.val;if(m.id=='len'&&['3','5','8'].includes(String(m.val)))T.opts.len=String(m.val);return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if((m.type=='answer'||m.type=='skip')&&m.k==null)m.k=G.k;
    if((m.type=='answer'||m.type=='skip')&&(T.phase=='ask'||T.phase=='qs')&&m.k==G.k&&G.ans[i]==null){G.ans[i]=m.type=='skip'?'':String(m.vals&&m.vals.a||'').replace(/\s+/g,' ').trim().slice(0,90);tvSound('ding');allIn();return}
    if(m.type=='mpart'&&T.phase=='match'&&m.k==G.k&&!G.done[i])return put(i,m.v),'quiet';
    if(m.type=='answer'&&T.phase=='match'&&m.k==G.k&&!G.done[i]){put(i,m.vals&&m.vals.m);G.done[i]=1;tvSound('ding');allIn();return}
    if(m.type=='rv'&&T.phase=='review'&&host&&G.ans[+m.n]){G.hide[+m.n]=G.hide[+m.n]?0:1;return}
    if(m.type=='rvok'&&T.phase=='review'&&host){G.hide.forEach((h,j)=>{if(h)G.ans[j]=''});return split()}
    if(m.type=='next'&&T.phase=='show')next()};
  const put=(i,v)=>{const G=T.G,o={};if(v&&typeof v=='object')G.rows.forEach((a,r)=>{const c=+v[r];if(v[r]!=null&&G.cand.includes(c)&&a!=i&&c!=i)o[r]=c});G.sub[i]=o};
  const allIn=()=>{const G=T.G;if(!G)return;const in_=T.phase=='match'?j=>G.done[j]:j=>G.ans[j]!=null;if(!['ask','qs','match'].includes(T.phase)||!G.players.every((p,j)=>in_(j)||!alive(p)))return;const k=G.k;T.later(()=>{if(T.G&&T.G.k==k)over()},700)};
  T.onLeft=allIn;
  const over=()=>T.phase=='qs'?wrote():T.phase=='ask'?(CLS?review():split()):T.phase=='match'?show():0;
  const phase=(ph,sec)=>{const G=T.G;G.k++;T.phase=ph;T.clockSet(sec);if(sec){const k=G.k,ms=T.ck.end-Date.now();T.later(()=>{if(T.G&&T.G.k==k)over()},ms+1800)}};
  function review(){const G=T.G;if(!G.ans.some(Boolean))return split();G.hide=G.ans.map((t,j)=>t&&classNames(t,G.names,j).length?1:0);phase('review',0)}
  function start(){const ids=T.players();if(ids.length<3)return;const G=T.G=Object.assign(famStart(T,ids),{k:0,r:-1,feat:ids.map(()=>0),n:+T.opts.len,ans:ids.map(()=>null)});tvSound('play');
    if(T.opts.pack=='ours'&&!CLS&&!T.got())return phase('qs',ASK);const fill=nameDealer(G.names),own=T.got(),P=own?'own':CLS?'cls':T.opts.pack,used=T.usedQ=T.usedQ||new Set(),pick=p=>{const all=own||WS_Q[p];let l=all.filter(q=>!used.has(q));if(!l.length){all.forEach(q=>used.delete(q));l=all}const q=dtShuf(l.slice())[0];used.add(q);return q};
    const order=P=='mix'?dtShuf(['mem','silly','phone']):[P];G.qs=[...Array(own?Math.min(G.n,own.length):G.n)].map((_,k)=>fill(pick(order[k%order.length])));next()}
  function wrote(){const G=T.G,own=G.ans.map((q,j)=>q&&q.length>3?q:'').filter(Boolean);G.qs=dtShuf(own).slice(0,G.n);if(!G.qs.length)G.qs=dtShuf(WS_Q.silly.filter(q=>!q.includes('{'))).slice(0,G.n);next()}
  function next(){const G=T.G;if(G.more&&G.more.length)return match(G.more.shift());G.r++;if(G.r>=G.qs.length){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    G.ans=G.players.map(()=>null);G.gain=null;G.more=[];phase('ask',ASK);tvSound('play')}
  // with a crowd, the answers come up at most six at a time, two helpings to a question. Whoever has been shown least goes first
  function split(){const G=T.G;let l=dtShuf(G.players.map((p,j)=>j).filter(j=>G.ans[j])).sort((a,b)=>G.feat[a]-G.feat[b]);if(l.length<2){G.few=1;G.rows=[];G.cand=[];T.phase='show';G.k++;T.clockSet(0);G.few=1;tvSound('pass');return}
    G.few=0;l=l.slice(0,BATCH*2);l.forEach(j=>G.feat[j]++);const n=Math.ceil(l.length/BATCH),b=[...Array(n)].map((_,k)=>l.filter((x,i)=>i%n==k));G.more=b.slice(1);match(b[0])}
  function match(rows){const G=T.G;G.rows=dtShuf(rows.slice());const rest=dtShuf(G.players.map((p,j)=>j).filter(j=>!rows.includes(j)));G.cand=[...rows,...rest.slice(0,2)].sort((a,b)=>nameRaw(G.names[a]).localeCompare(nameRaw(G.names[b])));
    G.sub=G.players.map(()=>({}));G.done=G.players.map(()=>0);G.gain=null;phase('match',25+rows.length*9);tvSound('play')}
  function show(){const G=T.G;G.gain=G.players.map((p,i)=>G.rows.filter((a,r)=>a==i||G.sub[i][r]===a).length);if(G.players.length)G.gain.forEach((g,j)=>{if(!alive(G.players[j])&&!Object.keys(G.sub[j]).length)G.gain[j]=0;G.score[j]+=G.gain[j]});
    G.got=G.rows.map((a,r)=>[G.players.filter((p,i)=>i!=a&&G.sub[i][r]===a).length,G.players.filter((p,i)=>i!=a&&(alive(p)||G.sub[i][r]!=null)).length]);T.phase='show';G.k++;T.clockSet(0);tvSound('score',15)}
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[...(CLS?[{t:'note',p:'🏫 Classroom questions. You’ll see every answer before the class does.'}]:[{t:'opt',id:'pack',label:'Questions',opts:PACKS,val:T.opts.pack}]),{t:'opt',id:'len',label:'How many',opts:[['3','3'],['5','5'],['8','8']],val:T.opts.len}]);u.key='lobby'+T.opts.pack+T.opts.len;return{ui:u}}
    if(i<0)return{ui:T.watchUI()};if(T.phase=='final')return{ui:T.finalUI(i,G.score,host)};const hd=T.phase=='qs'?'Write a question':`Question ${G.r+1} of ${G.qs.length}`;
    if(T.phase=='review')return{ui:host?famReview(T,G,G.players.map((p,j)=>j).filter(j=>G.ans[j]).map(j=>[j,G.names[j],G.ans[j],G.hide[j],classNames(G.ans[j],G.names,j).join(', ')])):famWait};
    if(T.phase=='qs'||T.phase=='ask'){const own=T.phase=='qs';if(G.ans[i]!=null)return{ui:{key:'in'+G.k,head:hd,blocks:[{t:'msg',h:G.ans[i]?'Got it!':'Skipped',p:'Keep it a secret. Watch the TV'}]}};
      return{ui:{key:'ask'+G.k,k:G.k,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:own?'Everyone will answer it':'Only the TV sees this for now',h:own?'Write a question for the whole room':G.qs[G.r]},{t:'text',id:'a',ph:own?'What’s your favorite…':'Your answer',max:90,need:'Type something, or tap Skip'},{t:'submit',label:own?'Send my question':'Send my answer'},{t:'btn',a:'skip',label:'Skip this one'}]}}}
    if(T.phase=='match'){if(G.done[i])return{ui:{key:'md'+G.k,head:hd,blocks:[{t:'msg',h:'Locked in!',p:'Waiting for the others'}]}};
      return{ui:{key:'ma'+G.k,k:G.k,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Who said it?',h:G.qs[G.r]},{t:'match',id:'m',k:G.k,rows:G.rows.map((a,r)=>[r,G.ans[a],a==i?1:0]),names:G.cand.filter(j=>j!=i).map(j=>[j,G.names[j]])},{t:'submit',label:'Lock in my guesses'}]}}}
    const last=!(G.more&&G.more.length)&&G.r>=G.qs.length-1,g=G.gain?G.gain[i]:0;
    return{ui:{key:'sh'+G.k,head:hd,blocks:[{t:'msg',h:G.few?'Not enough answers':`${g} of ${G.rows.length} right`,p:G.few?'On to the next one':'Watch the TV to see who said what'},{t:'btn',a:'next',label:last?'Final scores':G.more&&G.more.length?'More answers':'Next question',gold:1}]}}};
  T.mid=i=>{const G=T.G;if(T.phase=='qs'||T.phase=='ask')return(T.phase=='ask'&&(i<0||G.ans[i]!=null)?pkQ(dtEsc(G.qs[G.r])):'')+pkReady(T,G,j=>G.ans[j]!=null);if(T.phase=='match')return pkReady(T,G,j=>G.done[j]);
    if(T.phase=='show')return pkQ(dtEsc(G.qs[G.r]))+(G.few?'':pkRows(G.rows.map((a,r)=>[dtEsc(G.ans[a]),`<b>${dtEsc(G.names[a])}</b> · ${G.got[r][0]?`${G.got[r][0]} of ${G.got[r][1]} knew`:'fooled everyone!'}`,'','ABCDEF'[r]])))+pkScores(G.names,G.score,G.gain,i)};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Who Said It?</b><span>${G&&G.qs&&T.phase!='final'?`Question ${G.r+1} of ${G.qs.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml(T.imp.m.on?'':`<p class="skm">Questions: <b>${CLS?'🏫 Classroom':PACKS.find(x=>x[0]==T.opts.pack)[1]}</b></p>`);
    else if(T.phase=='final')h+=T.finalHtml(G.names,G.score);
    else if(T.phase=='qs')h+=`<div class="pq famq"><small>On your phone</small><h1>Write a question for everyone to answer</h1>${T.clockHtml()}</div>`+famChips(T,G,j=>G.ans[j]!=null);
    else if(T.phase=='ask')h+=`<div class="pq famq"><small>Answer on your phone</small><h1>${dtEsc(G.qs[G.r])}</h1>${T.clockHtml()}</div>`+famChips(T,G,j=>G.ans[j]!=null);
    else if(T.phase=='review')h+=famCheck;
    else if(G.few)h+=`<div class="pq famq"><small>Not enough answers for this one</small><h1>${dtEsc(G.qs[G.r])}</h1></div>`;
    else{const sh=T.phase=='show';h+=`<div class="famhd"><h1>${dtEsc(G.qs[G.r])}</h1>${sh?'':T.clockHtml()}</div><div class="wsan${sh?' rvl':''}">${G.rows.map((a,r)=>`<div style="--i:${r}"><i>${'ABCDEF'[r]}</i><p>${dtEsc(G.ans[a])}</p>${sh?`<b>${dtEsc(G.names[a])}</b><small>${G.got[r][0]?`${G.got[r][0]} of ${G.got[r][1]} knew`:'Fooled everyone!'}</small>`:''}</div>`).join('')}</div>`;
      h+=sh?famBoard(T,G,G.gain):famChips(T,G,j=>G.done[j])}
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;if(['ask','qs','match'].includes(T.phase))phase(T.phase,T.phase=='match'?60:ASK)}
  T.push(true);return T}

/* ---------- Two Truths and a Lie ----------
   There are two ways to play, picked by the host in the lobby: one person at a time (here), or everybody's at once (NetWhoseTV in whose-lie.js, kept off the game list) */
const truthsOpt=w=>({t:'opt',id:'way',label:'How to play',opts:[['one','One at a time'],['mix','Everybody’s at once']],val:w});
function truthsWay(T,w){const k={one:'truths',mix:'whose'}[w];if(!k||k==T.kind||!T.switchTo)return;const n=T.switchTo(k);if(n){n.opts.who=T.opts.who;n.push(true)}}
function NetTruthsTV(root,tr,carry){
  const T=netBase(root,tr,carry,'truths','Two Truths and a Lie','pty fam truths');Object.assign(T,{G:null,morph:1});T.opts={who:'5'};
  netPartyKit(T,3,'Write two true things about yourself and one lie. Then everyone tries to spot your lie.');
  const alive=T.alive,CLS=netClass(),WRITE=210,GUESS=40;
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='who'&&['5','all'].includes(m.val)){T.opts.who=m.val;return}
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='way')return truthsWay(T,m.val);
    if(m.type=='start'&&host&&T.phase=='lobby'){const ids=T.players();if(ids.length<3)return;const G=T.G=Object.assign(famStart(T,ids),{k:0,r:-1,st:ids.map(()=>null)});
      T.pastW=(T.pastW||[]).filter(x=>ids.includes(x));let o=dtShuf(ids.map((x,j)=>j)).sort((a,b)=>T.pastW.includes(ids[a])-T.pastW.includes(ids[b]));if(T.opts.who!='all')o=o.slice(0,5);G.w=o;if(T.pastW.length+o.length>=ids.length)T.pastW=[];T.pastW.push(...o.map(j=>ids[j])); // next time, the people who haven't had a turn write first
      tvSound('play');phase('write',WRITE);return}
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if((m.type=='answer'||m.type=='skip')&&T.phase=='write'&&G.w.includes(i)&&G.st[i]==null){const v=m.vals||{},t=k=>String(v[k]||'').replace(/\s+/g,' ').trim().slice(0,90),s=[t('a'),t('b'),t('c')];G.st[i]=m.type=='answer'&&s.every(Boolean)?s:0;tvSound('ding');allIn();return}
    if(m.type=='answer'&&T.phase=='guess'&&m.k==G.k&&i!=G.by&&G.g[i]==null){const v=parseInt(m.vals&&m.vals.v);if(v>=0&&v<3){G.g[i]=v;tvSound('ding');allIn()}return}
    if(m.type=='rv'&&T.phase=='review'&&host&&G.st[+m.n]){G.hide[+m.n]=G.hide[+m.n]?0:1;return}
    if(m.type=='rvok'&&T.phase=='review'&&host){G.hide.forEach((x,j)=>{if(x)G.st[j]=0});return go()}
    if(m.type=='next'&&T.phase=='show')next()};
  const go=()=>{const G=T.G;G.q=dtShuf(G.w.filter(j=>G.st[j]));next()};
  const allIn=()=>{const G=T.G;if(!G||!['write','guess'].includes(T.phase))return;const done=T.phase=='write'?G.w.every(j=>G.st[j]!=null||!alive(G.players[j])):G.players.every((p,j)=>j==G.by||G.g[j]!=null||!alive(p));if(done){const k=G.k;T.later(()=>{if(T.G&&T.G.k==k)over()},700)}};T.onLeft=allIn;
  const over=()=>{const G=T.G;if(T.phase=='write'){if(CLS&&G.st.some(Boolean)){G.hide=G.st.map((s,j)=>s&&s.some(t=>classNames(t,G.names,j).length)?1:0);G.k++;T.clockSet(0);T.phase='review'}else go()}else if(T.phase=='guess')show()};
  const phase=(ph,sec)=>{const G=T.G;G.k++;T.phase=ph;T.clockSet(sec);const k=G.k,ms=T.ck.end-Date.now();T.later(()=>{if(T.G&&T.G.k==k)over()},ms+1800)};
  function next(){const G=T.G;G.r++;if(G.r>=G.q.length){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    G.by=G.q[G.r];G.o=dtShuf([0,1,2]);G.g=G.players.map(()=>null);G.gain=null;phase('guess',GUESS);tvSound('play')}
  function show(){const G=T.G,L=G.o.indexOf(2);G.lie=L;G.gain=G.players.map((p,j)=>j!=G.by&&G.g[j]===L?1:0);const fooled=G.g.filter((v,j)=>j!=G.by&&v!=null&&v!==L).length;G.gain[G.by]=Math.min(3,fooled);G.gain.forEach((v,j)=>G.score[j]+=v);T.phase='show';G.k++;T.clockSet(0);tvSound('score',15)}
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const n=T.players().length,u=T.lobbyUI(id,[truthsOpt('one'),{t:'opt',id:'who',label:'Who writes',opts:[['5',n>5?'5 people':'Everyone'],['all','Everyone']].slice(n>5?0:1),val:n>5?T.opts.who:'all'}]);u.key='lobby'+T.opts.who+(n>5);return{ui:u}}
    if(i<0)return{ui:T.watchUI()};if(T.phase=='final')return{ui:T.finalUI(i,G.score,host)};
    if(T.phase=='review')return{ui:host?famReview(T,G,G.w.filter(j=>G.st[j]).map(j=>[j,G.names[j],`✓ ${G.st[j][0]}\n✓ ${G.st[j][1]}\n🤥 ${G.st[j][2]}`,G.hide[j],classNames(G.st[j].join(' '),G.names,j).join(', ')])):famWait};
    if(T.phase=='write'){if(!G.w.includes(i))return{ui:{key:'nw'+G.k,head:'Two Truths and a Lie',timer:T.ck,blocks:[{t:'msg',h:'You’re guessing this time',p:'Five people are writing. You’ll be spotting their lies'}]}};if(G.st[i]!=null)return{ui:{key:'wd'+G.k,head:'Two Truths and a Lie',blocks:[{t:'msg',h:G.st[i]?'Got it!':'Skipped',p:'Practice your poker face'}]}};
      return{ui:{key:'wr'+G.k,k:G.k,buzz:1,head:'Two Truths and a Lie',timer:T.ck,blocks:[{t:'prompt',small:'About you',h:'Two truths and a lie'},{t:'text',id:'a',ph:'Something true',max:90,need:'Fill in all three'},{t:'text',id:'b',ph:'Something else true',max:90,need:'Fill in all three'},{t:'text',id:'c',ph:'🤥 A lie',max:90,need:'Fill in all three'},{t:'note',p:CLS?'Keep it about you, and nothing you’d mind the whole class knowing. We’ll mix up the order.':'We’ll mix up the order.'},{t:'submit',label:'I’m done'},{t:'btn',a:'skip',label:'Skip me'}]}}}
    const s=G.st[G.by],hd=`${G.r+1} of ${G.q.length}`,me=G.by==i;
    if(T.phase=='guess'){if(me)return{ui:{key:'me'+G.k,head:hd,timer:T.ck,blocks:[{t:'msg',h:'This one’s you!',p:'Act natural. You get a point for each person you fool, up to 3'}]}};if(G.g[i]!=null)return{ui:{key:'gd'+G.k,head:hd,blocks:[{t:'msg',h:'Locked in!',p:'Watch the TV'}]}};
      return{ui:{key:'gu'+G.k,k:G.k,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:G.names[G.by],h:'Which one is the lie?'},{t:'pick',id:'v',go:1,opts:G.o.map((x,r)=>[r,s[x]])}]}}}
    const g=G.gain[i];return{ui:{key:'sh'+G.k,head:hd,blocks:[{t:'msg',h:me?(g?`You fooled ${G.g.filter((v,j)=>j!=i&&v!=null&&v!==G.lie).length}!`:'Nobody fell for it'):g?'You spotted it! +1':'Fooled you!',p:`The lie: ${s[2]}`},{t:'btn',a:'next',label:G.r<G.q.length-1?'Next person':'Final scores',gold:1}]}}};
  T.mid=i=>{const G=T.G;if(T.phase=='write')return pkReady(T,G,j=>G.st[j]!=null,G.players.map((p,j)=>j).filter(j=>!G.w.includes(j)));if(T.phase!='guess'&&T.phase!='show')return '';const s=G.st[G.by],sh=T.phase=='show';
    if(!sh)return(i<0||i==G.by||G.g[i]!=null?pkQ(`Which one is ${dtEsc(G.names[G.by])}’s lie?`)+pkRows(G.o.map((x,r)=>[dtEsc(s[x]),'','',r+1])):'')+pkReady(T,G,j=>G.g[j]!=null,[G.by]);
    return pkRows(G.o.map((x,r)=>[dtEsc(s[x]),`<b>${x==2?'🤥 The lie':'✓ True'}</b> · ${pkWho(G,G.players.map((p,j)=>j).filter(j=>j!=G.by&&G.g[j]===r))||'no guesses'}`,x==2?'win':'',r+1]))+pkScores(G.names,G.score,G.gain,i)};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Two Truths and a Lie</b><span>${G&&G.q&&T.phase!='final'?`${G.r+1} of ${G.q.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml();else if(T.phase=='final')h+=T.finalHtml(G.names,G.score);
    else if(T.phase=='write')h+=`<div class="pq famq"><small>On your phone</small><h1>Two true things about you, and one lie</h1>${T.clockHtml()}</div><div class="dtchips famch">${G.w.map(j=>`<span class="${G.st[j]!=null?'ok':alive(G.players[j])?'':'gone'}">${G.st[j]!=null?'✓ ':'✏️ '}${dtEsc(G.names[j])}</span>`).join('')}</div>`;
    else if(T.phase=='review')h+=famCheck;
    else{const sh=T.phase=='show',s=G.st[G.by];h+=`<div class="famhd"><h1>${sh?`${dtEsc(G.names[G.by])}’s lie was…`:`Which one is ${dtEsc(G.names[G.by])}’s lie?`}</h1>${sh?'':T.clockHtml()}</div><div class="wsan three${sh?' rvl':''}">${G.o.map((x,r)=>`<div class="${sh?(x==2?'lie':'tru'):''}" style="--i:${r}"><i>${r+1}</i><p>${dtEsc(s[x])}</p>${sh?`<b>${x==2?'🤥 The lie':'✓ True'}</b><small>${G.players.map((p,j)=>j).filter(j=>j!=G.by&&G.g[j]===r).map(j=>dtEsc(G.names[j])).join(', ')||'No guesses'}</small>`:''}</div>`).join('')}</div>`;
      h+=sh?famBoard(T,G,G.gain):famChips(T,G,j=>G.g[j]!=null,G.by)}
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;if(T.phase=='write')phase('write',WRITE);else if(T.phase=='guess')phase('guess',GUESS)}
  T.push(true);return T}

/* ---------- Tag the Photo: who's in it, or (cap) the owner writes the right answer and two wrong ones. Whose photo it is stays a secret until its round is over ---------- */
const PH_COOL=n=>Math.min(24,3*Math.pow(2,n-1)); // seconds to wait after your 1st, 2nd, 3rd… wrong tap: 3, 6, 12, then 24
function NetPhotoTV(root,tr,carry){
  const T=netBase(root,tr,carry,'photo','Tag the Photo','pty fam photo');Object.assign(T,{G:null,morph:1,pic:null});T.opts={rev:'slow',num:'1',q:'who'};T.extra=(D.set.photoNames||[]).slice(0,30);
  netPartyKit(T,3,'Everyone picks a photo on their phone. Then race to tap who’s in it, or the answer its owner wrote. A wrong tap makes you wait, longer each time!');
  const alive=T.alive,LOAD=()=>150+90*+(T.G&&T.G.n||1),GUESS=65,PTS=p=>Math.max(2,7-p),STEP=5000;
  const pool=ids=>{const s=new Set(),o=[];[...ids.map(x=>nameRaw(T.cl[x].nm||T.cl[x].name)),...T.extra].forEach(n=>{const k=n.toLowerCase();if(!s.has(k)){s.add(k);o.push(n)}});return o.sort((a,b)=>a.localeCompare(b))};
  const cap=()=>T.opts.q=='cap',txt=x=>String(x||'').replace(/\s+/g,' ').trim().slice(0,40),MAXL=36;
  // write-your-own: every answer and decoy anybody wrote goes on one list. Past 36, each photo gets its own three and a mix of the others
  const words=G=>{const at={};G.pool=[];G.tx.forEach((l,j)=>l.forEach((w,c)=>{const ix=w.map(x=>{const k=x.toLowerCase();if(at[k]==null){at[k]=G.pool.length;G.pool.push(x)}return at[k]});G.tags[j][c]=[ix[0]];G.own[j+'.'+c]=ix}))};
  const listFor=G=>{if(!G.cap)return G.pool.map((_,j)=>j);const o=[...new Set(G.own[G.by+'.'+G.pc])],l=dtShuf(G.pool.map((_,j)=>j).filter(j=>!o.includes(j))).slice(0,MAXL-o.length);return[...o,...l].sort((a,b)=>G.pool[a].localeCompare(G.pool[b]))};
  const forget=()=>{T.pic=null;netForget(T)};
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='rev'&&['slow','now'].includes(m.val)){T.opts.rev=m.val;return}
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='num'&&['1','3','5'].includes(String(m.val))){T.opts.num=String(m.val);return}
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='q'&&['who','cap'].includes(m.val)){T.opts.q=m.val;return}
    if(m.type=='answer'&&T.phase=='lobby'&&m.k=='nm'){const add=String(m.vals&&m.vals.n||'').split(/[,\n]/).map(x=>x.trim().slice(0,16)).filter(Boolean);T.extra=[...new Set([...T.extra,...add])].slice(0,30);D.set.photoNames=T.extra;save(false);return}
    if(m.type=='rmname'&&T.phase=='lobby'){T.extra=T.extra.filter(x=>x!=m.val);D.set.photoNames=T.extra;save(false);return}
    if(m.type=='start'&&host&&T.phase=='lobby'){const ids=T.players();if(ids.length<3)return;T.G=Object.assign(famStart(T,ids),{k:0,r:-1,cap:cap(),tx:ids.map(()=>[]),own:{},pool:cap()?[]:pool(ids),n:+T.opts.num,tags:ids.map(()=>[]),dn:ids.map(()=>0)});tvSound('play');phase('load',LOAD());return}
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if((m.type=='answer'||m.type=='skip')&&T.phase=='load'&&!G.dn[i]&&(m.k==null||m.k==G.k+'.'+G.tags[i].length)){if(G.cap){const V=m.vals||{},w=[txt(V.a),txt(V.b),txt(V.c)].filter((x,z,l)=>x&&l.findIndex(y=>y.toLowerCase()==x.toLowerCase())==z),ok=m.type=='answer'&&V.p&&V.p.has&&txt(V.a);if(ok){G.tx[i].push(w);G.tags[i].push([])}if(!ok||G.tags[i].length>=G.n)G.dn[i]=1;tvSound('ding');allIn();return}
      const v=m.vals&&m.vals.p,t=m.type=='answer'&&v&&v.has&&Array.isArray(v.tags)?[...new Set(v.tags.map(Number))].filter(x=>x>=0&&x<G.pool.length):[];if(t.length)G.tags[i].push(t);if(!t.length||G.tags[i].length>=G.n)G.dn[i]=1;tvSound('ding');allIn();return}
    if(m.type=='pic'&&(T.phase=='wait'||T.phase=='guess'&&!T.pic)&&i==G.by&&m.k==G.r){if(!netImgOk(m.img)||m.img.length>400000)return m.img?0:skipPic();return ready(m.img),0}
    if(m.type=='tag'&&T.phase=='guess'&&m.k==G.k&&i!=G.by&&T.pic)return tap(i,+m.n);
    if(m.type=='next'&&T.phase=='show')next()};
  const allIn=()=>{const G=T.G;if(!G)return;const k=G.k,go=T.phase=='load'?G.players.every((p,j)=>G.dn[j]||!alive(p)):T.phase=='guess'?G.players.every((p,j)=>j==G.by||G.pl[j]||!alive(p)):T.phase=='wait'&&!alive(G.players[G.by]);if(go)T.later(()=>{if(T.G&&T.G.k==k)over()},700)};T.onLeft=allIn;
  const over=()=>{const G=T.G;if(T.phase=='load'){if(G.cap)words(G);G.q=queue(G);next()}else if(T.phase=='wait')next();else if(T.phase=='guess')show()};
  // everybody's first photo, then everybody's second, and so on, never the same person twice in a row if it can be helped
  const queue=G=>{const q=[];for(let c=0;c<G.n;c++){const l=dtShuf(G.players.map((p,j)=>j).filter(j=>G.tags[j].length>c));if(l.length>1&&q.length&&q[q.length-1][0]==l[0])l.push(l.shift());l.forEach(j=>q.push([j,c]))}return q};
  const phase=(ph,sec)=>{const G=T.G;G.k++;T.phase=ph;T.clockSet(sec);const k=G.k,ms=T.ck.end-Date.now();T.later(()=>{if(T.G&&T.G.k==k)over()},ms+(ph=='load'?1800:300))};
  const skipPic=()=>{if(T.phase=='wait')next()};
  function next(){const G=T.G;forget();G.r++;if(G.r>=G.q.length){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    [G.by,G.pc]=G.q[G.r];G.tg=G.tags[G.by][G.pc];if(!alive(G.players[G.by]))return next();G.f=G.players.map(()=>[]);G.no=G.players.map(()=>[]);G.x=G.players.map(()=>0);G.u=G.players.map(()=>0);G.pl=G.players.map(()=>0);G.gain=null;G.list=listFor(G);phase('wait',14)}
  // the photo is here: make blocky copies of it, and show them from the blockiest up
  function ready(img){const G=T.G,im=new Image(),k=G.k;im.onload=()=>{if(T.dead||!T.G||T.G.k!=k||!im.naturalWidth)return;const W=im.naturalWidth,H=im.naturalHeight,lv=T.opts.rev=='slow'?[5,7,10,14,20,28,40,60].map(w=>{const c=document.createElement('canvas');c.width=Math.max(4,Math.round(w*Math.min(1,W/H)));c.height=Math.max(4,Math.round(c.width*H/W));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/png')}):[];
      T.pic={img,lv,at:0,w:W,h:H};T.wrap(()=>{if(T.phase=='wait'){phase('guess',GUESS);tvSound('play')}clear(T.G.k);T.push()})};im.onerror=()=>T.wrap(()=>{skipPic();T.push()});im.src=img}
  function clear(k){if(!T.pic||T.pic.at>=T.pic.lv.length)return;T.later(()=>{if(T.G&&T.G.k==k&&T.pic&&T.phase=='guess'){T.pic.at++;clear(k)}},STEP)}
  function tap(i,n){const G=T.G,want=G.tg,now=Date.now();if(G.pl[i]||now<G.u[i]-150||G.f[i].includes(n)||G.no[i].includes(n)||!G.list.includes(n))return;
    if(want.includes(n)){G.f[i].push(n);tvSound('ding');if(G.f[i].length==want.length){G.pl[i]=1+Math.max(0,...G.pl);tvSound('score',PTS(G.pl[i])*4);if(G.pl[i]==1)T.flash(`<b>${dtEsc(G.names[i])}</b> got ${want.length>1?'everybody':'it'} first!`);
        if(G.pl[i]==1&&T.ck&&T.ck.end-now>15000){T.clockSet(15);const k=G.k;T.later(()=>{if(T.G&&T.G.k==k)over()},T.ck.end-Date.now()+300)} // once somebody has it, the rest have 15 seconds
        allIn()}}
    else{G.no[i].push(n);G.x[i]++;G.u[i]=now+PH_COOL(G.x[i])*1000;tvSound('pass');T.later(()=>{},PH_COOL(G.x[i])*1000+50)}}
  function show(){const G=T.G;if(!T.pic)return next();G.gain=G.players.map((p,j)=>j==G.by?(G.pl.some(Boolean)?2:0):G.pl[j]?PTS(G.pl[j]):G.f[j].length?1:0);G.gain.forEach((v,j)=>G.score[j]+=v);T.pic.at=99;T.phase='show';G.k++;T.clockSet(0);tvSound('score',20)}
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'q',label:'The question',opts:[['who','Who’s in it?'],['cap','Write your own answers']],val:T.opts.q},{t:'opt',id:'num',label:'Photos from each person',opts:[['1','1'],['3','3'],['5','5']],val:T.opts.num},{t:'opt',id:'rev',label:'The photo',opts:[['slow','Clears up slowly'],['now','Clear right away']],val:T.opts.rev}]);const b=[{t:'prompt',small:'Who might be in the photos?',h:'Names to choose from',p:'Players are already on the list. Add anyone else, with commas between names.'},{t:'chips',items:T.extra,a:'rmname'},{t:'text',id:'n',ph:'Uncle Bob, Rover…',max:120},{t:'submit',label:'Add names'}];
      if(!cap()){u.blocks.splice(u.blocks.length-1,0,...b);u.k='nm';u.again=1}u.key='lobby'+T.opts.rev+T.opts.num+T.opts.q;return{ui:u}}
    if(i<0)return{ui:T.watchUI()};if(T.phase=='final')return{ui:T.finalUI(i,G.score,host)};
    if(T.phase=='load'){const c=G.tags[i].length;if(G.dn[i])return{ui:{key:'ld'+G.k,head:'Tag the Photo',blocks:[{t:'msg',h:c?'Ready!':'Skipped',p:c?`Your ${c>1?`${c} photos stay`:'photo stays'} on this phone until ${c>1?'they’re needed':'its turn'}. Keep this page open`:'You can still guess'}]}};
      return{ui:{key:'lo'+G.k+'.'+c,k:G.k+'.'+c,buzz:c?0:1,head:G.n>1?`Your photo ${c+1} of ${G.n}`:'Tag the Photo',timer:T.ck,blocks:[...(G.cap?[{t:'photo',id:'p',n:c,cap:1},{t:'text',id:'a',ph:'✓ The right answer',max:40,need:'Write the right answer'},{t:'text',id:'b',ph:'✗ A wrong answer',max:40,need:'Write two wrong answers'},{t:'text',id:'c',ph:'✗ Another wrong answer',max:40,need:'Write two wrong answers'},{t:'note',p:'Like “Our trip to Maine” with “Mom’s 40th” and “The day the dog got out”. Everybody’s answers go on one list.'}]:[{t:'photo',id:'p',n:c,names:G.pool.map((n,j)=>[j,n])}]),{t:'submit',label:'Use this photo'},{t:'btn',a:'skip',label:c?`That’s all, just ${c>1?`these ${c}`:'the one'}`:'Skip, I’ll just guess'}]}}}
    const hd=`Photo ${G.r+1} of ${G.q.length}`,me=G.by==i,n=G.tg.length;
    if(me&&(T.phase=='wait'||T.phase=='guess'&&!T.pic))return{ui:{key:'sp'+G.k,head:hd,blocks:[{t:'sendpic',k:G.r,n:G.pc},{t:'msg',h:'Your photo is next!',p:'Sending it to the TV…'}]}};
    if(T.phase=='wait'||T.phase=='guess'&&!T.pic)return{ui:{key:'wa'+G.k,head:hd,blocks:[{t:'msg',h:'Get ready…',p:'The next photo is on its way. Watch the TV'}]}};
    if(T.phase=='guess'){if(me)return{ui:{key:'me'+G.k,head:hd,timer:T.ck,blocks:[{t:'msg',h:'It’s your photo!',p:'Nobody else knows whose it is, so keep a straight face. You get 2 points if somebody works it out'}]}};if(G.pl[i])return{ui:{key:'dn'+G.k,head:hd,blocks:[{t:'msg',h:`You got it! +${PTS(G.pl[i])}`,p:'Don’t say it out loud'}]}};
      return{ui:{key:'ta'+G.k,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Whose photo is it? You’ll find out after',h:G.cap?'What’s the right answer?':n>1?`Find all ${n} people`:'Who is it?'},{t:'tag',k:G.k,cap:G.cap?1:0,names:G.list.map(j=>[j,G.pool[j]]),ok:G.f[i],no:G.no[i],until:G.u[i],cool:PH_COOL(G.x[i]||1)}]}}}
    const g=G.gain[i];return{ui:{key:'sh'+G.k,head:hd,blocks:[{t:'msg',h:g?`+${g} point${g>1?'s':''}`:'Not this time',p:`${G.cap?'':'It was '}${G.tg.map(x=>G.pool[x]).join(', ')}${me?'':`. ${G.names[G.by]}’s photo`}`},{t:'btn',a:'next',label:G.r<G.q.length-1?'Next photo':'Final scores',gold:1}]}}};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Tag the Photo</b><span>${G&&G.q&&T.phase!='final'?`Photo ${G.r+1} of ${G.q.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml(`<p class="nsmall">Photos aren’t kept. Each one stays on its owner’s phone until its turn, and is gone after the round.${T.extra.length?` Also on the list: ${T.extra.map(dtEsc).join(', ')}.`:''}</p>`);
    else if(T.phase=='final')h+=T.finalHtml(G.names,G.score);
    else if(T.phase=='load')h+=`<div class="pq famq"><small>On your phone</small><h1>${G.cap?`Pick ${G.n>1?G.n+' photos':'a photo'}. Write the right answer${G.n>1?' for each':''}, and two wrong ones`:G.n>1?`Pick ${G.n} photos, and tap who’s in each one`:'Pick a photo, and tap who’s in it'}</h1>${T.clockHtml()}</div>`+famChips(T,G,j=>G.dn[j],-1,j=>G.n>1&&!G.dn[j]?` ${G.tags[j].length}/${G.n}`:'');
    else if(!T.pic)h+=`<div class="pq famq"><small>Next up</small><h1>Photo ${G.r+1}</h1></div>`;
    else{const sh=T.phase=='show',p=T.pic,n=G.tg.length,now=Date.now(),clr=p.at>=p.lv.length;
      h+=`<div class="phf"><img class="${clr?'':'px'}" style="aspect-ratio:${p.w}/${p.h}" src="${clr?p.img:p.lv[p.at]}" alt=""></div><div class="phs"><small>${sh?`${dtEsc(G.names[G.by])}’s photo`:'Whose photo? Find out after'}</small><h1>${sh?G.tg.map(x=>dtEsc(G.pool[x])).join(', '):G.cap?'What’s the right answer?':n>1?`Find all ${n} people!`:'Who is it?'}</h1>${sh?'':T.clockHtml()}<div class="phl${G.players.length>10?' many':''}">${G.players.map((x,j)=>j).filter(j=>!sh||j!=G.by).sort((a,b)=>(G.pl[a]||99)-(G.pl[b]||99)).map(j=>`<span class="${G.pl[j]?'ok':G.u[j]>now&&!sh?'cold':''}">${G.pl[j]?['🥇','🥈','🥉'][G.pl[j]-1]||'✓':''} ${dtEsc(G.names[j])}${G.pl[j]?'':n>1?` ${G.f[j].length}/${n}`:''}${sh?` <b>${G.gain[j]?'+'+G.gain[j]:''}</b>`:''}</span>`).join('')}</div></div>`}
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts}); // never the photo: after a reload the TV asks its owner's phone for it again
  const st=carry&&carry.state;if(st&&st.G&&st.G.dn){T.phase=st.phase;T.G=st.G;T.opts=Object.assign(T.opts,st.opts);if(T.phase=='load')phase('load',LOAD());else if(T.phase=='wait'||T.phase=='guess')phase('wait',14);else if(T.phase=='show')T.later(next,4000)}
  const pause=T.pause;T.pause=()=>{forget();pause()};
  T.push(true);return T}

/* how they show up in the Game Night list */
addPartyGame({id:'said',name:'Who Said It?',icon:'💬',min:3,players:'3 or more',blurb:'Everyone answers a question. Then work out who said what.',opts:'Memories, what’s on your phone, silly questions, or write your own',
  how:['Everyone answers the same question on their phone. You can always skip one.','The answers show up without names, up to six at a time.','Match each answer to the person you think wrote it. A point for each one you get right.','Pick memories, things on your phone, silly questions, or have everyone write one.'],tv:()=>NetSaidTV,phone:()=>netUIPhone('said'),wall:['Party & team',2.5],phonesOnly:true});
addPartyGame({id:'truths',name:'Two Truths and a Lie',short:'Two Truths',icon:'🤥',min:3,players:'3 or more',blurb:'Two true things and one lie about somebody here. Spot the lie.',opts:'One person at a time, or everybody’s at once with no names on them',
  how:['Write two true things about yourself and one lie.','One person at a time, all three show on the TV in a mixed-up order.','Everyone else picks the one they think is the lie. A point if you’re right.','If it’s yours, you get a point for each person you fool, up to 3.','Or play everybody’s at once: they’re all mixed together with no names, and you work out whose each one is and whether it’s true.'],tv:()=>NetTruthsTV,phone:()=>netUIPhone('truths'),wall:['Party & team',2.6],phonesOnly:true});
addPartyGame({id:'photo',name:'Tag the Photo',icon:'📸',min:3,players:'3 or more · needs a TV',blurb:'Bring a photo. Everyone races to tap who’s in it, or the answer you wrote.',opts:'Tap who’s in it, or write your own answers. 1, 3 or 5 photos each. They clear up slowly, or show right away',
  how:['Pick a photo on your phone and tap who’s in it. Baby pictures work great. The host can ask for 1, 3 or 5 from each person.','Each photo shows on the TV, blocky at first, then clearer.','Tap everyone who’s in it, as fast as you can. A wrong tap makes you wait 3 seconds, then 6, then 12…','First to get them all scores the most. Nobody finds out whose photo it is until its round is over.','Or write your own: give each photo a right answer and two wrong ones. Everybody’s answers go on one list, and you pick the one that goes with the photo.','Photos aren’t kept. They’re gone when the round is over.'],tv:()=>NetPhotoTV,phone:()=>netUIPhone('photo'),wall:['Draw & guess',4]});
