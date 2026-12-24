/* ===== Class Quiz: Know It All with your own questions, for a whole room =====
   The rules and the stage are Know It All's (src/games/shows), and its players are the teams. Each team sends one person up at a time, and that person's phone is the team's buzzer.
   The host is the teacher: they don't play, they see the answers, move things along, and can overrule any answer. Everyone who isn't up answers along on their own phone.
   At the end, the questions people missed are listed and can be played again. Questions come in through src/party/import.js. ===== */
const STD_TEAM=['Rockets','Otters','Comets','Falcons'];
function NetStudyTV(root,tr,carry){const E=GS.quiz,T=netBase(root,tr,carry,'study','Class Quiz','pty gsquiz study');Object.assign(T,{G:null,morph:true,o:{teams:'3',sw:'1',ans:'loud',len:'short',keep:'1'}});
  netPartyKit(T,3,'Two to four teams. One player from each team comes up at a time and buzzes in, and everyone else answers along on their phone. The host runs the show.');
  const alive=T.alive,OPT={teams:['2','3','4'],sw:['1','3','5'],ans:['loud','type','pick'],len:['short','full'],keep:['1','0']},kids=()=>T.players().filter(x=>x!=T.host),now=()=>Date.now();
  netImport(T,'quiz',{on:1});
  // the regular questions, made to look like a set
  const regular=N=>{const c=GS.quiz.cats(N),f=KA_FINAL[gsRnd(KA_FINAL.length)];return{cx:c.map(i=>({n:KA_CATS[i].n,q:KA_CATS[i].q.map((q,k)=>({q:q.q,a:q.a,pic:q.pic,w:KA_WRONG[i][k]}))})),fx:{n:f.n,q:f.q,a:f.a,x:f.x}}};
  function start(rows){const ids=dtShuf(kids());if(ids.length<2)return;const n=Math.min(+T.o.teams,ids.length),N=T.o.len=='full'?2:1,s=T.got();T.seen=T.seen||{};const set=rows?kaBoards(rows,2,{},s||rows):s?kaBoards(s,N,T.seen):regular(N);set.cx.forEach(c=>c.q.forEach(r=>T.seen[r.q]=(T.seen[r.q]||0)+1));if(rows)set.fx=null;
    const P=[...Array(n)].map((_,t)=>({n:STD_TEAM[t],b:0,up:'',id:null,i:-1,tm:ids.filter((x,k)=>k%n==t)}));const G=T.G=E.make(P,{ans:T.o.ans,study:1,keep:+T.o.keep},[],set);G.al={};G.log=[];G.kid=ids.some(T.isKid)?1:0;G.sw=+T.o.sw;T.phase='play';E.start(G,now());gsLong(G)}
  const nmOf=id=>{const c=T.cl[id];return c?c.nm||c.name:'…'};
  /* who's up. Somebody whose phone is off is passed over, and goes when they're back */
  const nextUp=(p,step=1)=>{const L=p.tm;for(let k=step;k<=L.length;k++){const j=(p.i+k+L.length)%L.length;if(alive(L[j])){p.i=j;p.id=L[j];p.up=nmOf(L[j]);return}}if(p.i<0&&L.length){p.i=0;p.id=L[0];p.up=nmOf(L[0])}};
  const after=()=>{const G=T.G;if(!G||T.phase!='play')return;for(const id of kids())if(!G.P.some(p=>p.tm.includes(id)))G.P.slice().sort((a,b)=>a.tm.length-b.tm.length)[0].tm.push(id); // latecomers go to the smallest team
    if(G.ph=='pick'&&G.cell<0&&!G.swap&&(G.swAt==null||G.cn-G.swAt>=G.sw)){G.P.forEach(p=>nextUp(p));G.swap=1;G.end=0;gsEv(G,'intro')}
    if(G.ph=='show'){let e=G.log.find(x=>x.cn==G.cn);if(!e)G.log.push(e={cn:G.cn,c:gsCat(G,G.R[G.rd].cats[G.cell%6]).n,q:E.clue(G).q,pic:E.clue(G).pic,a:E.clue(G).a[0]});e.ok=G.ok&&G.who>=0?1:0}
    if(G.ph=='over')T.phase='final'};
  const seat=id=>T.G?T.G.P.findIndex(p=>p.id==id):-1,clueOn=G=>['read','buzz','ans','miss'].includes(G.ph)&&!G.swap,rows=()=>T.got(),poor=()=>T.G.log.filter(e=>{const a=Object.values(T.G.al[e.cn]||{});return !e.ok||a.length>1&&a.filter(Boolean).length/a.length<.6}).sort((a,b)=>a.ok-b.ok);
  T.handle=m=>{const host=m.from==T.host,G=T.G,t=now();
    if(host&&T.phase=='lobby'){if(m.type=='opt'&&OPT[m.id]&&OPT[m.id].includes(String(m.val))){T.o[m.id]=String(m.val);return}if(m.type=='start')return start()}
    if(!G)return;
    if(T.phase=='final'){if(host&&m.type=='again'){T.tok++;T.phase='lobby';T.G=null}if(host&&m.type=='missedset'){const l=poor().map(e=>e.q+(e.pic||'')),all=rows()||G.cx.flatMap(c=>c.q.map(r=>({c:c.n,q:r.q,a:r.a,pic:r.pic,w:r.w}))),r=all.filter(x=>l.includes(x.q+(x.pic||'')));if(r.length){T.tok++;start(r)}}
      if(m.type=='getset'&&rows())T.send({type:'setdata',to:m.from,room:T.room,n:T.imp.name(),tmp:1,rows:rows()});return}
    if(host){if(m.type=='ready'&&G.swap){G.swap=0;G.swAt=G.cn;gsGo(G,'pick',45000,t)}else if(m.type=='bump'&&G.swap&&G.P[+m.val])nextUp(G.P[+m.val]);
      else if(m.type=='pickfor'&&G.ph=='pick'&&!G.swap){const o=G.R[G.rd].done.map((d,k)=>d?-1:k).filter(k=>k>=0);E.pick(G,o[gsRnd(o.length)],t)}
      else if(m.type=='rule'&&G.ph=='ans')E.judge(G,G.said||'',t,+m.val);else if(m.type=='flip'){E.flip(G,t);if(G.ph=='show'){const e=G.log.find(x=>x.cn==G.cn);if(e)e.ok=G.ok?1:0}}
      else if(m.type=='reveal'&&['read','buzz','miss'].includes(G.ph)){G.who=-1;G.ok=null;gsEv(G,'none');gsGo(G,'show',0,t)}
      else if(m.type=='go'){if(G.ph=='show')E.next(G,t);else if(G.ph=='fshow')E.fnext(G,t);else if(['intro','bet','fbet','fans'].includes(G.ph))E.time(G,t)}after();return}
    const p=seat(m.from);if(m.type=='gs'&&p>=0&&!G.swap&&(m.pn==null||m.pn==G.pn)){gsAct(G,p,m.a,gsCleanX(G,m.x),t);after();return}
    if(p<0&&m.type=='answer'&&m.k==G.cn&&clueOn(G)){const L=G.al[G.cn]=G.al[G.cn]||{};if(L[m.from]==null&&G.o.ans!='loud'){const x=String(m.vals&&(m.vals.v??m.vals.a)||'').slice(0,90);L[m.from]=E.same(G,x,E.clue(G).a)?1:0}return}
    if(p<0&&m.type=='had'&&G.ph=='show'&&G.o.ans=='loud'){const L=G.al[G.cn]=G.al[G.cn]||{};if(L[m.from]==null)L[m.from]=+m.val?1:0}};
  T.iv=setInterval(()=>{if(T.dead||T.phase!='play'||!T.G)return;if(gsStep(T.G,now())){after();T.push()}},120);T.onPause=()=>clearInterval(T.iv);
  T.isBreak=()=>T.phase=='final'||!!T.G&&(!!T.G.swap||T.G.ph=='show');
  const shown=G=>{const v=gsView(G,-1);return v},strip=v=>{v.P=v.P.map(p=>({n:p.n,b:0,up:p.up}));delete v.kid;delete v.al;delete v.swAt;delete v.sw;return v};
  const mvp=()=>{const G=T.G,c={};for(const k in G.al)for(const id in G.al[k])c[id]=(c[id]||0)+G.al[k][id];return Object.keys(c).filter(id=>c[id]&&T.cl[id]).sort((a,b)=>c[b]-c[a]).slice(0,3).map(id=>[nmOf(id),c[id]])};
  /* ---- the teacher's phone ---- */
  function hostUI(){const G=T.G,nm=p=>`${G.P[p].up} (${G.P[p].n})`,hd=G.ph=='intro'?'Class Quiz':G.fp&&/^f/.test(G.ph)?'Final question':`Question ${G.cn+(G.ph=='pick'?1:0)}`,go=(l,a='go')=>({t:'btn',a,label:l,gold:1}),pic=()=>E.clue(G).pic?[{t:'html',h:kaPic(E.clue(G).pic)}]:[],qa=()=>[...pic(),{t:'prompt',small:gsCat(G,G.R[G.rd].cats[G.cell%6]).n,h:E.clue(G).q,p:'Answer: '+E.clue(G).a.join('  or  ')}],K=(k,b,x={})=>({ui:Object.assign({key:k+G.pn+T.tok,head:hd,blocks:b},x)});
    if(T.phase=='final'){const l=poor();return{ui:{key:'fin'+T.tok,head:'Class Quiz',blocks:[{t:'msg',h:l.length?'Worth going over':'They knew it all!',p:l.length?`${l.length} of ${G.log.length} questions gave people trouble`:'Nothing missed'},...(l.length?[{t:'html',h:`<div class="kamiss">${l.map(e=>{const a=Object.values(G.al[e.cn]||{});return `<p>${kaPic(e.pic)}${dtEsc(e.q)}<br><b>${dtEsc(e.a)}</b>${a.length?`<small>${a.filter(Boolean).length} of ${a.length} in their seats had it</small>`:''}</p>`}).join('')}</div>`},go('Play just those','missedset')]:[]),{t:'btn',a:'again',label:'Back to the start'}]}}}
    if(G.swap)return K('sw',[{t:'prompt',small:'Send them up',h:G.P.map((p,i)=>nm(i)).join(', ')},go('They’re ready','ready'),...G.P.map((p,i)=>p.tm.filter(alive).length>1?{t:'btn',a:'bump',val:i,label:`Skip ${p.up}`}:null).filter(Boolean)],{key:'sw'+T.tok+G.cn+G.P.map(p=>p.id).join()});
    switch(G.ph){case 'intro':return K('in',[{t:'msg',h:'Here we go!',p:'You run the show from here. Everyone else is on a team'},go('Skip ahead')]);
      case 'pick':return K('pk',[{t:'msg',h:`${nm(G.ctl)} is picking`,p:'From the board on their phone'},{t:'btn',a:'pickfor',label:'Pick one for them'}],{timer:T.gck()});
      case 'bet':return K('bt',[{t:'msg',h:'Big Bet!',p:`${nm(G.who)} is deciding how much to bet`},go('Move on')]);
      case 'read':case 'buzz':case 'miss':return K('cl',[...qa(),{t:'msg',h:G.ph=='read'?'Reading…':G.ph=='miss'?`${nm(G.who)} missed it`:'Buzzers are open',p:''},...(G.ph=='miss'&&G.who>=0?[{t:'btn',a:'flip',label:'Actually, that’s right'}]:[]),{t:'btn',a:'reveal',label:'Show the answer'}],{timer:T.gck()});
      case 'ans':return K('an',[...qa(),{t:'msg',h:nm(G.who),p:G.o.ans=='loud'?'Is it right?':'is answering on their phone'},{t:'btn',a:'rule',val:1,label:'✓ Right',gold:1},{t:'btn',a:'rule',val:0,label:'✗ Not quite'}],{buzz:G.o.ans=='loud'?1:0,timer:T.gck()});
      case 'show':{const a=Object.values(G.al[G.cn]||{});return K('sh',[...qa(),{t:'msg',h:G.who>=0?`${nm(G.who)}: ${G.ok?'right!':'not quite'}`:'Nobody got it',p:a.length?`${a.filter(Boolean).length} of ${a.length} in their seats had it`:''},go('Next question'),...(G.who>=0?[{t:'btn',a:'flip',label:G.ok?'Actually, that’s wrong':'Actually, that’s right'}]:[])],{key:'sh'+T.tok+G.cn+G.ok})}
      case 'fbet':case 'fans':{const f=gsFinQ(G);return K('ff',[{t:'prompt',small:f.n,h:f.q,p:'Answer: '+f.a.join('  or  ')},{t:'msg',h:G.ph=='fbet'?'Teams are betting':'Teams are answering',p:'They can talk it over'},{t:'btn',a:'go',label:'Move on'}],{timer:T.gck()})}
      case 'fshow':{const p=G.ord[G.fi];return K('fs',[{t:'prompt',small:'Final question',h:gsFinQ(G).q,p:'Answer: '+gsFinQ(G).a.join('  or  ')},{t:'msg',h:`${G.P[p].n}: ${G.ok?'right!':'not quite'}`,p:`They said “${G.fa[p]||'nothing'}”`},go(G.fi<G.ord.length-1?'Next team':'Final scores'),{t:'btn',a:'flip',label:G.ok?'Actually, that’s wrong':'Actually, that’s right'}],{key:'fs'+T.tok+G.fi+G.ok})}}
    return K('x',[{t:'msg',h:'…',p:''}])}
  T.gck=()=>T.G&&T.G.end?{end:T.G.end,dur:T.G.dur}:null;
  /* ---- somebody in their seat ---- */
  function seatUI(id){const G=T.G,t=G.P.findIndex(p=>p.tm.includes(id)),tm=G.P[t],hd=t<0?'Class Quiz':tm.n,L=G.al[G.cn]||{},mine=L[id];
    if(T.phase=='final'){const n=Object.values(G.al).filter(x=>x[id]).length;return{ui:{key:'fin'+T.tok,head:hd,blocks:[{t:'msg',h:t>=0&&G.sc[t]==Math.max(...G.sc)?`🏆 The ${tm.n} win!`:'Good game!',p:n?`You had ${n} right from your seat`:'Watch the TV'},...(rows()?[{t:'btn',a:'getset',label:'📚 Save these questions to study',gold:1}]:[]),{t:'note',p:'Then look under Know It All, in Games.'}].slice(0,rows()?3:1)}}}
    if(t<0)return{ui:T.watchUI()};const wait=()=>{let k=0;for(let j=1;j<=tm.tm.length;j++){const q=tm.tm[(tm.i+j)%tm.tm.length];if(alive(q)){k++;if(q==id)return k}}return 0};
    if(clueOn(G)&&mine==null){const q={t:'prompt',small:'Answer along from your seat',h:E.clue(G).q};const pic=E.clue(G).pic?[{t:'html',h:kaPic(E.clue(G).pic)}]:[];if(G.o.ans=='loud')return{ui:{key:'q'+T.tok+G.cn,head:hd,blocks:[...pic,q,{t:'note',p:'Get your answer ready. Don’t say it out loud!'}]}};
      return{ui:{key:'q'+T.tok+G.cn,k:G.cn,head:hd,blocks:[...pic,q,...(G.opt?[{t:'pick',id:'v',go:1,opts:G.opt.map(o=>[o,o])}]:[{t:'text',id:'a',ph:'Your answer',max:90,need:'Type your answer first'},{t:'submit',label:'Lock it in'}])]}}}
    if(clueOn(G))return{ui:{key:'l'+T.tok+G.cn,head:hd,blocks:[{t:'msg',h:'Locked in!',p:'Watch the TV'}]}};
    if(G.ph=='show'&&!G.swap){const a=E.clue(G).a[0];if(G.o.ans=='loud'&&mine==null)return{ui:{key:'h'+T.tok+G.cn,head:hd,blocks:[{t:'prompt',small:'The answer',h:a},{t:'btn',a:'had',val:1,label:'👍 I had it',gold:1},{t:'btn',a:'had',val:0,label:'📖 Not this time'}]}};
      return{ui:{key:'r'+T.tok+G.cn+mine,head:hd,blocks:[{t:'msg',h:mine?'You had it! ⭐':mine===0?'One to remember':'The answer',p:a}]}}}
    const w=wait();return{ui:{key:'w'+T.tok+G.cn+G.ph+w,head:hd,blocks:[{t:'msg',h:`You’re on the ${tm.n}`,p:tm.up?`${tm.up} is up${w==1&&G.sw?'. You’re next!':w>1?`. ${w-1} more before you`:''}`:'Get ready'}]}}}
  T.view=id=>{const G=T.G,host=T.host==id;
    if(T.phase=='lobby'){const n=kids().length;if(!host){const u=T.lobbyUI(id);u.blocks.splice(2,0,{t:'note',p:'The host will put you on a team.'});return{ui:u}}
      const u=T.lobbyUI(id,[{t:'opt',id:'ans',label:'Answers',val:T.o.ans,opts:[['loud','Aloud'],['type','Typed'],['pick','Choices']]},{t:'opt',id:'teams',label:'Up at a time',val:T.o.teams,opts:[['2','2'],['3','3'],['4','4']]},{t:'opt',id:'sw',label:'Questions per turn',val:T.o.sw,opts:[['1','1'],['3','3'],['5','5']]},{t:'opt',id:'keep',label:'Wrong answers',val:T.o.keep,opts:[['1','Free'],['0','Lose $']]},{t:'opt',id:'len',label:'Length',val:T.o.len,opts:[['short','One board'],['full','Two']]},{t:'note',p:'You’ll run the show from this phone, so you’re not on a team.'}]);
      u.key='lobby';const b=u.blocks.find(x=>x.a=='start');b.off=n<2;b.label=n<2?`Need ${2-n} more to start`:`Start with ${n} players`;return{ui:u}}
    if(host)return hostUI();const p=seat(id);if(p<0||T.phase=='final'||(G.ph=='show'&&0))return seatUI(id);
    const v=strip(gsView(G,p));return{ui:{key:'up'+T.tok+'-'+G.swAt+G.swap,head:G.P[p].n,buzz:G.swap?1:0,blocks:[{t:'gs',v,m:'pad',mine:gsMine(v)}]}}};
  T.draw=()=>{const G=T.G;if(!T.bgl)gsLights(T,'quiz');if(T.phase=='lobby'){T.mgs='';T.bgl.className='gsbg kn open';T.last='';T.paint(`<div class="ntitle"><b>🎓 Class Quiz</b><span>Room ${T.room}</span></div>`+T.banner()+T.lobbyHtml());return}
    const v=strip(gsView(G,-1));if(G.ph=='over')v.mvp=mvp();T.mgs=JSON.stringify(v);T.inn.dataset.gsroot='1';T.inn._now=now;T.paint(`<div class="gsroom">Room ${T.room}</div>`+T.banner()+gsHtml(v,'tv'));gsAfter(T.inn);gsShow(v,'tv',T.inn,'tv',{bed:.6,lights:T.bgl,chk:()=>!T.dead&&!document.hidden&&T.phase!='lobby'})};
  T.snap=()=>({phase:T.phase,G:T.G,o:T.o});
  const st=carry&&carry.state;if(st){Object.assign(T.o,st.o);if(st.G){T.G=st.G;T.phase=st.phase;if(T.G.end)T.G.end=now()+Math.max(6000,T.G.dur);T.G.bt=T.G.P.map(()=>0)}}
  T.push(true);return T}
addPartyGame({id:'study',name:'Class Quiz',icon:'🎓',min:3,players:'3 or more · 2 to 4 teams',blurb:'Your own questions from a spreadsheet. One player from each team comes up at a time.',opts:'Answer out loud, typed, or four choices',
  how:['The host brings questions from Excel, a CSV or Google Sheets, or uses the regular ones, and runs the show from their phone.','Everyone else is put on a team. One player from each team comes up, and their phone is the buzzer.','Pick a question, buzz in, and answer. Then the next players come up.','Everyone in their seats answers along on their own phone.','At the end, see which questions gave people trouble, and play just those again.'],tv:()=>NetStudyTV,phone:()=>netUIPhone('study'),wall:['Party & team',.05]});
