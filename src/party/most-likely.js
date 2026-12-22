/* ===== Most Likely To: everyone votes for a player; you score if you voted with the room ===== */
const ML_Q=['eat dessert first','fall asleep during a movie','get lost on the way home','win a dance contest','talk to animals','become famous','laugh at their own joke','forget their own birthday','eat the last cookie','sing in the shower','become a superhero','win a staring contest','stay up the latest','wake up the earliest','get the giggles at the worst time','go to space','eat something off the floor','tell a really long story','lose their glasses while wearing them','win a game show','adopt ten cats','build a robot','cry at a happy movie','start a food fight','be late to their own party','own the most shoes','win a hot dog eating contest','become president','climb a tree','find buried treasure','talk the most','get a song stuck in everyone’s head','beat everyone at checkers','burn the toast','run a marathon','write a book','break into a dance in the grocery store','know everyone’s birthday','take the most photos','get chased by a goose','invent something amazing','fix anything with tape','make everyone laugh','give the best hugs','win at hide and seek','spot a UFO','be a famous chef','sneak a snack at bedtime','sleep through an alarm','be the first to try a new food','keep a secret','tell a spooky story','have the messiest room','have the neatest handwriting','talk back to the TV','cheer the loudest','get into a snowball fight','win the lottery and share it','learn a magic trick','fall for a prank','pull off the best prank','remember everyone’s name','rescue a lost puppy','become a teacher','wear socks with sandals','sing karaoke first','win a pie-eating contest','be on a cereal box','build the biggest snowman','eat pizza for breakfast','grow the biggest pumpkin','ride a roller coaster ten times in a row','start a band','text in all capitals','dance when no one is watching','bring snacks for everyone','win an arm-wrestling match','eat cereal for dinner','get lost in a corn maze','talk to their plants','forget where they parked','win a talent show','cry at a commercial','fall asleep in the car','lose their phone while holding it','make friends with a stranger','order the weirdest thing on the menu','become a millionaire','sing the wrong words to a song','end up on the news','eat the whole pizza','be the last one ready to leave','pack too much for a trip','get a tattoo of their pet','live on a boat','learn to juggle','beat a computer at chess','dress up for every holiday','never lose at board games','start a garden','name their car','dance at a wedding all night','win a trivia contest','camp in the backyard','read the whole book in one day','forget their keys','take the longest shower','watch the same movie ten times','binge a whole TV show in a weekend','get a sunburn','lose a sock in the dryer','volunteer to go first','bring home a stray animal','answer a question with a question','eat breakfast for every meal','win a spelling bee','become a cowboy','spill their drink','travel around the world','live in a castle','climb a mountain','be a detective','give a speech without notes','be a zookeeper','eat something spicy and regret it','get hiccups at the worst time','hum without knowing it','fall asleep on the couch','wear pajamas all day','win a sandcastle contest','sneeze the loudest','own a pet snake','win a bake-off','forget what they walked in for','get stuck in a revolving door','become a YouTube star','laugh so hard they snort','fix the TV by hitting it','leave the fridge open','know the answer to everything','have a secret talent','get the last word','be the first one up on Christmas morning','eat dessert for dinner','win a rock-paper-scissors tournament','plan the perfect party','say “one more game”','challenge everyone to a race','tell the cheesiest jokes','bring an umbrella just in case','lose the TV remote','start singing in the car','make a wish on every star','win a yo-yo contest'];
function NetLikelyTV(root,tr,carry){
  const T=netBase(root,tr,carry,'likely','Most Likely To','pty ml');Object.assign(T,{G:null});
  netPartyKit(T,3,'A question pops up: who here is most likely (or least likely!) to do it? Everyone votes on their phone. Vote with the most people to score. Votes stay secret!');
  const ROUNDS=10,VOTE=20,alive=T.alive,LT=()=>!!(T.G&&T.G.lt&&T.G.lt[T.G.r]);
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='start'&&host&&T.phase=='lobby'){const ids=T.players();if(ids.length<3)return;
      T.G={players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0),qs:dtShuf(ML_Q.slice()).slice(0,ROUNDS),lt:[...Array(ROUNDS)].map((x,k)=>k%2==1),r:-1};T.G.lt=dtShuf(T.G.lt);T.G.lt[0]=false;tvSound('play');next();return}
    if(!G)return;const i=G.players.indexOf(m.from);
    if(m.type=='answer'&&T.phase=='ask'&&i>=0&&m.k==G.r&&G.vote[i]==null){const v=parseInt(m.vals&&m.vals.v);G.vote[i]=v>=0&&v<G.players.length?v:-1;tvSound('ding');if(G.players.every((p,j)=>G.vote[j]!=null||!alive(p)))T.later(show,600)}
    if(m.type=='next'&&T.phase=='show')next();
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null}};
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
      return{ui:{key:'ask'+G.r,k:G.r,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`Who is ${LT()?'LEAST':'most'} likely to…`,h:G.qs[G.r]+'?'},{t:'pick',id:'v',go:1,opts:G.players.map((p,j)=>[j,j==i?G.names[j]+' (you)':G.names[j]])}]}}}
    if(T.phase=='show'){const g=G.gain[i];return{ui:{key:'show'+G.r+host,head:hd,blocks:[{t:'msg',h:g?'+1 point!':'Not this time',p:g?'You voted with the room':'Watch the TV'},{t:'btn',a:'next',label:G.r<G.qs.length-1?'Next question':'Final scores',gold:1}]}}}
    return{ui:T.finalUI(i,G.score,host)}};
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Most Likely To</b><span>${G&&T.phase!='final'?`Question ${G.r+1} of ${G.qs.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby')h+=T.lobbyHtml();
    else if(T.phase=='ask')h+=`<div class="pq"><small>Who is ${LT()?'<b class="mlleast">least</b>':'most'} likely to…</small><h1>${dtEsc(G.qs[G.r])}?</h1>${T.clockHtml()}</div><div class="dtchips">${G.players.map((id,j)=>`<span class="${G.vote[j]!=null?'ok':alive(id)?'':'gone'}">${G.vote[j]!=null?'✓ ':''}${dtEsc(G.names[j])}</span>`).join('')}</div>`;
    else if(T.phase=='show'){const mx=Math.max(1,...G.count),ord=G.players.map((p,j)=>j).filter(j=>G.count[j]>0).sort((a,b)=>G.count[b]-G.count[a]);
      h+=`<div class="pq sm"><small>Who is ${LT()?'<b class="mlleast">least</b>':'most'} likely to…</small><h1>${dtEsc(G.qs[G.r])}?</h1></div><div class="mlbars">${ord.map(j=>`<div class="${G.top.includes(j)?'top':''}"><b>${G.top.includes(j)?'👑 ':''}${dtEsc(G.names[j])}</b><i style="width:${Math.round(100*G.count[j]/mx)}%"></i><em>${G.count[j]}</em></div>`).join('')||'<p>Nobody voted!</p>'}</div>`+T.board(G.names,G.score,G.gain)}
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
