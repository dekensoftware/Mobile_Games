/* ===== Great Minds: everyone answers the same question; you score for every person who wrote what you did ===== */
function NetMindTV(root,tr,carry){
  const T=netBase(root,tr,carry,'mind','Great Minds','pty gm');Object.assign(T,{G:null,syn:dtSynLoad()});
  netPartyKit(T,2,'Everyone answers the same question at once. You score a point for every other person who wrote the same thing, so think like the room!');
  netImport(T,'mind');
  netStore.get('draw/synonyms').then(j=>{if(j&&typeof j=='object')for(const a in j){const l=T.syn[a]=T.syn[a]||[];if(Array.isArray(j[a]))for(const x of j[a])if(!l.includes(x))l.push(x)}});
  const ROUNDS=8,ANS=30,alive=T.alive,same=(a,b)=>!!a&&!!b&&(dtMatch(a,b,T.syn)||dtMatch(b,a,T.syn));
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='start'&&host&&T.phase=='lobby'){const ids=T.players();if(ids.length<2)return;
      T.G={players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0),qs:dtShuf((T.got()||GM_Q).slice()).slice(0,ROUNDS),r:-1};tvSound('play');next();return}
    if(!G)return;const i=G.players.indexOf(m.from);
    if(m.type=='answer'&&T.phase=='ask'&&i>=0&&m.k==G.r&&G.ans[i]==null){G.ans[i]=String(m.vals&&m.vals.a||'').trim().slice(0,24);if(!T.isBot(m.from)&&T.learn)T.learn(G.qs[G.r],G.ans[i]);tvSound('ding');if(G.players.every((p,j)=>G.ans[j]!=null||!alive(p)))T.later(show,600)}
    if(m.type=='next'&&T.phase=='show')next();
    };
  T.onLeft=()=>{const G=T.G;if(G&&T.phase=='ask'&&G.players.every((p,j)=>G.ans[j]!=null||!alive(p)))T.later(show,600)};
  function next(){const G=T.G;G.r++;G.gain=null;
    if(G.r>=G.qs.length){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    T.phase='ask';G.ans=G.players.map(()=>null);T.clockSet(ANS);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='ask')show()},ANS*1000+2500)}
  function show(){const G=T.G;if(T.phase!='ask')return;T.phase='show';T.clockSet(0);G.same=[];tally()}
  function tally(){const G=T.G;if(G.gain)G.gain.forEach((v,j)=>G.score[j]-=v);
    const n=G.players.length,par=[...Array(n).keys()],f=x=>par[x]==x?x:(par[x]=f(par[x]));
    for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(same(G.ans[a],G.ans[b])||(G.same||[]).some(([x,y])=>x==a&&y==b||x==b&&y==a))par[f(a)]=f(b);
    const by={};G.ans.forEach((a,j)=>{if(!a)return;const r=f(j);(by[r]=by[r]||[]).push(j)});
    G.groups=Object.values(by).map(who=>{const c={};who.forEach(j=>{const w=G.ans[j].toLowerCase();c[w]=(c[w]||0)+1});return{word:Object.keys(c).sort((a,b)=>c[b]-c[a])[0],who}}).sort((a,b)=>b.who.length-a.who.length);
    G.gain=G.players.map(()=>0);G.groups.forEach(g=>{if(g.who.length>1)g.who.forEach(j=>G.gain[j]=g.who.length-1)});G.gain.forEach((v,j)=>G.score[j]+=v);
    const top=G.groups[0]?G.groups[0].who.length:0;top>1?tvSound('score',Math.min(25,top*5)):tvSound('pass')}
  // two answers the host says are the same thing
  T.rules=()=>{const G=T.G;return T.phase!='show'||!G||!G.groups||G.groups.length<2?[]:G.groups.map(g=>({id:G.r+'-'+g.who[0],x:g.word,n:g.who.map(j=>G.names[j]).join(', '),h:`“${g.word}” is the same as…`,p:'They’ll score as one answer.',to:G.groups.filter(o=>o!=g).map(o=>[o.who[0],o.word])}))};
  T.rerule=(id,to)=>{const G=T.G,a=+String(id).split('-')[1],w=j=>escHtml(G.groups.find(g=>g.who.includes(j)).word),t=`The host says “${w(a)}” and “${w(to)}” are the same`;(G.same=G.same||[]).push([a,to]);tally();return t};
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby')return{ui:T.lobbyUI(id)};if(i<0)return{ui:T.watchUI()};
    if(T.phase=='ask'){if(G.ans[i]!=null)return{ui:{key:'sent'+G.r,head:`Question ${G.r+1} of ${G.qs.length}`,blocks:[{t:'msg',h:'Sent!',p:'Watch the TV'}]}};
      return{ui:{key:'ask'+G.r,k:G.r,buzz:1,head:`Question ${G.r+1} of ${G.qs.length}`,timer:T.ck,blocks:[{t:'prompt',h:G.qs[G.r],p:'One answer. Think like everyone else!'},{t:'text',id:'a',ph:'Your answer',need:'Type an answer first'},{t:'submit',label:'Send'}]}}}
    if(T.phase=='show'){const g=G.gain[i];return{ui:{key:'show'+G.r+host,head:`Question ${G.r+1} of ${G.qs.length}`,blocks:[{t:'msg',h:g?`+${g} point${g>1?'s':''}!`:G.ans[i]?'No match this time':'No answer',p:g?`${g} other${g>1?'s':''} said the same thing`:'Watch the TV'},{t:'btn',a:'next',label:G.r<G.qs.length-1?'Next question':'Final scores',gold:1}]}}}
    return{ui:T.finalUI(i,G.score)}};
  T.mid=i=>{const G=T.G;if(T.phase=='ask')return(i<0||G.ans[i]!=null?pocketQ(escHtml(G.qs[G.r])):'')+pocketReady(T,G,j=>G.ans[j]!=null);
    if(T.phase=='show'){const no=G.players.map((p,j)=>j).filter(j=>!G.ans[j]);return pocketQ(escHtml(G.qs[G.r]))+pocketRows([...G.groups.map(g=>[escHtml(g.word),pocketWho(G,g.who),g.who.length>1?'win':'',g.who.length]),...(no.length?[['No answer',pocketWho(G,no),'no']]:[])])+pocketScores(G.names,G.score,G.gain,i)}};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Great Minds</b><span>${G&&T.phase!='final'?`Question ${G.r+1} of ${G.qs.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml();
    else if(T.phase=='ask')h+=`<div class="pq"><h1>${escHtml(G.qs[G.r])}</h1>${T.clockHtml()}</div><div class="dtchips">${G.players.map((id,j)=>`<span class="${G.ans[j]!=null?'ok':alive(id)?'':'gone'}">${G.ans[j]!=null?'✓ ':''}${escHtml(G.names[j])}</span>`).join('')}</div>`;
    else if(T.phase=='show')h+=`<div class="pq sm"><h1>${escHtml(G.qs[G.r])}</h1></div><div class="gmg">${G.groups.map(g=>`<div class="${g.who.length>1?'hit':''}"><b>${escHtml(g.word)}</b>${g.who.length>1?`<em>${g.who.length}</em>`:''}<span>${g.who.map(j=>escHtml(G.names[j])).join(', ')}</span></div>`).join('')}${G.ans.some(a=>!a)?`<div class="none"><b>no answer</b><span>${G.players.map((p,j)=>j).filter(j=>!G.ans[j]).map(j=>escHtml(G.names[j])).join(', ')}</span></div>`:''}</div>`+T.board(G.names,G.score,G.gain);
    else h+=T.finalHtml(G.names,G.score);
    T.paint(h)};
  T.gmL={};netStore.get('greatminds/answers').then(d=>{if(d&&typeof d=='object')T.gmL=d}); // what people at this house have answered before
  const learn=(q,a)=>{a=String(a||'').trim().toLowerCase();if(!a)return;const L=T.gmL[q]=T.gmL[q]||{};L[a]=(L[a]||0)+1;clearTimeout(T.gmT);T.gmT=setTimeout(()=>netStore.put('greatminds/answers',T.gmL),3000)};
  T.learn=learn;
  T.bot=id=>{const G=T.G;if(!G||T.phase!='ask')return null;const i=G.players.indexOf(id);if(i<0||G.ans[i]!=null)return null;const q=G.qs[G.r],c={};
    const si=GM_Q.indexOf(q);(si>=0?GM_SEED[si].split('|'):[]).forEach((w,k)=>c[w]=(c[w]||0)+[6,4,3,2,1.5][k]);Object.entries(T.gmL[q]||{}).forEach(([w,n])=>{if(n>=2)c[w]=(c[w]||0)+Math.min(n,8)*1.5});
    const ws=Object.entries(c);if(!ws.length)return{type:'answer',k:G.r,vals:{a:'pass'},wait:4000};let t=ws.reduce((a,x)=>a+x[1],0)*Math.random(),pick=ws[0][0];for(const [w,n] of ws){t-=n;if(t<=0){pick=w;break}}
    return{type:'answer',k:G.r,vals:{a:pick},wait:3000+Math.random()*7000}};
  T.snap=()=>({phase:T.phase,G:T.G});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;if(T.phase=='ask'){T.clockSet(ANS);const r=T.G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='ask')show()},ANS*1000+2500)}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'mind',name:'Great Minds',icon:'🧠',min:2,players:'2 or more · computers can join',
    blurb:'Name a yellow fruit… Score for every person who says the same thing you did.',
    how:['A prompt shows on the TV, like “Name a farm animal”.','Everyone types one answer on their phone. No peeking!','You get a point for each other person who wrote the same answer.','Think like the group, not like a genius!'],tv:()=>NetMindTV,phone:()=>netUIPhone('mind'),
    wall:'Party games',phonesOnly:true});
