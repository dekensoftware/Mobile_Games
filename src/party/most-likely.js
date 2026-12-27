/* ===== Most Likely To: everyone votes for a player; you score if you voted with the room ===== */
function NetLikelyTV(root,tr,carry){
  const T=netBase(root,tr,carry,'likely','Most Likely To','pty ml');Object.assign(T,{G:null});
  netPartyKit(T,3,'A question pops up: who here is most likely (or least likely!) to do it? Everyone votes on their phone. Vote with the most people to score. Votes stay secret!');
  netImport(T,'likely');
  const ROUNDS=10,VOTE=20,alive=T.alive,LT=()=>!!(T.G&&T.G.lt&&T.G.lt[T.G.r]);
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='start'&&host&&T.phase=='lobby'){const ids=T.players();if(ids.length<3)return;
      T.G={players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0),qs:dtShuf((T.got()||(netClass()?FAM_ML_CLASS:ML_Q)).slice()).slice(0,ROUNDS),lt:[...Array(ROUNDS)].map((x,k)=>k%2==1),r:-1};T.G.lt=dtShuf(T.G.lt);T.G.lt[0]=false;if(netClass())T.G.lt=T.G.lt.map(()=>false); // in class it's always MOST likely
     tvSound('play');next();return}
    if(!G)return;const i=G.players.indexOf(m.from);
    if(m.type=='answer'&&T.phase=='ask'&&i>=0&&m.k==G.r&&G.vote[i]==null){const v=parseInt(m.vals&&m.vals.v);G.vote[i]=v>=0&&v<G.players.length?v:-1;tvSound('ding');if(G.players.every((p,j)=>G.vote[j]!=null||!alive(p)))T.later(show,600)}
    if(m.type=='next'&&T.phase=='show')next();
    };
  T.onLeft=()=>{const G=T.G;if(G&&T.phase=='ask'&&G.players.every((p,j)=>G.vote[j]!=null||!alive(p)))T.later(show,600)};
  function next(){const G=T.G;G.r++;G.gain=null;
    if(G.r>=G.qs.length){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    T.phase='ask';G.vote=G.players.map(()=>null);T.clockSet(VOTE);const r=G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='ask')show()},VOTE*1000+2500)}
  function show(){const G=T.G;if(T.phase!='ask')return;T.phase='show';T.clockSet(0);
    G.count=G.players.map((p,j)=>G.vote.filter(v=>v===j).length);const top=Math.max(...G.count);
    G.top=top>0?G.count.map((c,j)=>c==top?j:-1).filter(j=>j>=0):[];
    G.gain=G.vote.map(v=>v!=null&&G.top.includes(v)?1:0);G.gain.forEach((v,j)=>G.score[j]+=v);
    G.top.length?tvSound('score',10):tvSound('pass')}
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby')return{ui:T.lobbyUI(id)};if(i<0)return{ui:T.watchUI()};
    const hd=`Question ${G.r+1} of ${G.qs.length}`;
    if(T.phase=='ask'){if(G.vote[i]!=null)return{ui:{key:'sent'+G.r,head:hd,blocks:[{t:'msg',h:'Voted!',p:'Watch the TV'}]}};
      return{ui:{key:'ask'+G.r,k:G.r,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`Who is ${LT()?'LEAST':'most'} likely to…`,h:G.qs[G.r]+'?'},{t:'pick',id:'v',go:1,opts:azNames(G.players.map((p,j)=>[j,j==i?G.names[j]+' (you)':G.names[j]]))}]}}}
    if(T.phase=='show'){const g=G.gain[i];return{ui:{key:'show'+G.r+host,head:hd,blocks:[{t:'msg',h:g?'+1 point!':'Not this time',p:g?'You voted with the room':'Watch the TV'},{t:'btn',a:'next',label:G.r<G.qs.length-1?'Next question':'Final scores',gold:1}]}}}
    return{ui:T.finalUI(i,G.score)}};
  T.mid=i=>{const G=T.G,q=pocketQ(escHtml(G.qs[G.r])+'?',`Who is ${LT()?'<u>least</u>':'most'} likely to…`);if(T.phase=='ask')return(i<0||G.vote[i]!=null?q:'')+pocketReady(T,G,j=>G.vote[j]!=null);
    if(T.phase=='show'){const o=G.players.map((p,j)=>j).filter(j=>G.count[j]>0).sort((a,b)=>G.count[b]-G.count[a]);return q+(o.length?pocketRows(o.map(j=>[(G.top.includes(j)?'👑 ':'')+escHtml(G.names[j]),'',G.top.includes(j)?'win':'',G.count[j]])):'<p class="nnote">Nobody voted!</p>')+pocketScores(G.names,G.score,G.gain,i)}};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Most Likely To</b><span>${G&&T.phase!='final'?`Question ${G.r+1} of ${G.qs.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml();
    else if(T.phase=='ask')h+=`<div class="pq"><small>Who is ${LT()?'<b class="mlleast">least</b>':'most'} likely to…</small><h1>${escHtml(G.qs[G.r])}?</h1>${T.clockHtml()}</div><div class="dtchips">${G.players.map((id,j)=>`<span class="${G.vote[j]!=null?'ok':alive(id)?'':'gone'}">${G.vote[j]!=null?'✓ ':''}${escHtml(G.names[j])}</span>`).join('')}</div>`;
    else if(T.phase=='show'){const mx=Math.max(1,...G.count),ord=G.players.map((p,j)=>j).filter(j=>G.count[j]>0).sort((a,b)=>G.count[b]-G.count[a]);
      h+=`<div class="pq sm"><small>Who is ${LT()?'<b class="mlleast">least</b>':'most'} likely to…</small><h1>${escHtml(G.qs[G.r])}?</h1></div><div class="mlbars">${ord.map(j=>`<div class="${G.top.includes(j)?'top':''}"><b>${G.top.includes(j)?'👑 ':''}${escHtml(G.names[j])}</b><i style="width:${Math.round(100*G.count[j]/mx)}%"></i><em>${G.count[j]}</em></div>`).join('')||'<p>Nobody voted!</p>'}</div>`+T.board(G.names,G.score,G.gain)}
    else h+=T.finalHtml(G.names,G.score);
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;if(T.phase=='ask'){T.clockSet(VOTE);const r=T.G.r;T.later(()=>{if(T.G&&T.G.r==r&&T.phase=='ask')show()},VOTE*1000+2500)}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'likely',name:'Most Likely To',icon:'👉',min:3,players:'3 or more',
    blurb:'Who is most likely (or least likely) to… Everyone votes in secret.',
    how:['A question shows on the TV: who here is MOST likely, or LEAST likely, to do it?','Everyone votes for one player on their phone. Votes are secret.','Score a point if you voted with the most people.','Ten questions, then the final scores.'],tv:()=>NetLikelyTV,phone:()=>netUIPhone('likely'),
    wall:['Party & team',1],phonesOnly:true});
