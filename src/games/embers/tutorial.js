/* ---------- Embers: Learn to play ----------
   A real game on a fixed map with the surprises turned off. S.tut = {i: which step, A: the world to take, B: the world to talk round, C: the capital, y: the year this step began}.
   A step: t() what the coach says · w() world to point at · b what to press once there · ok() when it's done · may(d) which orders it lets through · next a button instead */
const EM_TUT_SEED=2112,EM_TUT_CALM={events:0,luck:0,grace:30,age1:50};
function emTutNew(){
  const G=emNew('e0',{seed:EM_TUT_SEED,rules:EM_TUT_CALM}),C=G.P[0].cap,near=G.W.map((w,i)=>i).filter(i=>G.W[i].own==-1).sort((a,b)=>emDist(G.W[a],G.W[C])-emDist(G.W[b],G.W[C])),[A,B]=near,a=G.W[A],b=G.W[B];
  Object.assign(a,{t:'lava',pop:4,em:260,job:'trade'});a.guns=emGunMax(G,a);Object.assign(b,{t:'city',pop:5,job:'trade',inf:{0:78}});b.guns=emGunMax(G,b);
  G.W[C].job='fort';G.W[C].guns=emGunMax(G,G.W[C]);G.P[0].sci=30;emRel(G,0,2).att[2]=45;G.tut={i:0,A,B,C,y:1};emLook(G);return G}
const emTW=k=>S.W[S.tut[k]],emTN=k=>emTW(k).n,emAt=k=>emU.w==S.tut[k]&&!emU.mv;
const EM_TUT=[
  {next:'Start',t:()=>`Welcome, governor. Your three worlds are the ones with green rings. The lines are your supply lines, and everything else is up for grabs. This lesson only takes a few minutes.`},
  {next:'Next',t:()=>`The bar at the top is what you own: <b>food, metal, ember, credits and research</b>. The small number is how much each changes every year.`},
  {w:'C',b:'[data-j=yard]',t:()=>emAt('C')?'A world does <b>one job</b> at a time. Each button shows what this world would make. Choose <b>Shipyard</b>, so the metal from your mine becomes ships.':`${emTN('C')} is your capital, and it’s only standing guard. Tap it.`,may:d=>d.e=='job'&&d.j=='yard'&&emAt('C'),ok:()=>emTW('C').job=='yard'},
  {next:'Next',t:()=>`That used one of your <b>five orders</b> for the year, shown by the orange diamonds. Changing jobs isn’t free: output is halved for two years. <b>Undo</b> takes back an order until you end the year.`},
  {w:'A',b:()=>emU.mv?'[data-e=send]':'[data-e=to]',t:()=>emU.mv?emU.mv.to!=S.tut.A?`Tap ${emTN('A')} on the map to choose it.`:`Check the forecast before you send anyone. Cruisers and raiders win the battle, but only <b>troopships</b> can take the ground. Send everything.`:emAt('A')?`${emTN('A')} is independent and lightly guarded. Tap <b>Send ships here</b>.`:`Time to grow. Tap ${emTN('A')}, a volcanic world right next door.`,
    may:d=>{const m=emU.mv,s=m&&S.W[m.from].st[0];return d.e=='send'&&m.to==S.tut.A&&!!s&&['r','c','t'].every(k=>m.s[k]==s[k])},no:()=>`Send every ship to ${emTN('A')} for this one`,ok:()=>S.F.some(f=>f.p==0&&f.b==S.tut.A)||emTW('A').own==0},
  {w:'B',b:'[data-e=envoy]',t:()=>emAt('B')?'Each envoy fills the bar a little. Fill it before anyone else does and the world joins you with no fighting. Send an <b>envoy</b>.':`War isn’t the only way. ${emTN('B')} already likes you. Tap it.`,may:d=>d.e=='envoy'&&emAt('B'),ok:()=>(emTW('B').env||{})[0]>0||emTW('B').own==0},
  {b:'[data-e=end]',t:()=>'Nothing moves until the year ends. Then your rivals’ orders and yours all happen at once. Tap <b>End year</b>.',may:d=>d.e=='end',ok:()=>S.year>S.tut.y&&emTW('A').own==0&&emTW('B').own==0},
  {next:'Next',t:()=>`Two new worlds! The <b>News</b> tells you what happened each year. ${emTN('A')} was taken by force, so its people are restless for a while.`},
  {w:'A',b:'[data-j=ember]',t:()=>emAt('A')?'Choose <b>Refinery</b>. Every world’s ember runs out for good in the end, so you’ll always need another source.':`Moving ships burns <b>ember</b>, and nobody is making you any. Volcanic worlds are full of it. Tap ${emTN('A')}.`,may:d=>d.e=='job'&&d.j=='ember'&&emAt('A'),ok:()=>emTW('A').job=='ember'},
  {w:'B',b:'[data-j=lab]',t:()=>emAt('B')?'Old city worlds are the best place for research. Choose <b>Labs</b>.':`Now tap ${emTN('B')}. It’s an old imperial city, full of libraries.`,may:d=>d.e=='job'&&d.j=='lab'&&emAt('B'),ok:()=>emTW('B').job=='lab'},
  {b:()=>emU.tab=='riv'&&emU.w<0&&!emU.mv?'[data-q="2"][data-d=pact]':'[data-t=riv]',t:()=>emU.tab=='riv'&&emU.w<0?'Madame Sant likes you. Offer her a <b>trade pact</b>, which pays you both every year. The small print says how likely she is to agree.':'You have three rivals, each with their own temper. Open the <b>Rivals</b> tab.',may:d=>d.e=='deal'&&d.q=='2'&&d.d=='pact',ok:()=>!!emRel(S,0,2).pact},
  {b:'[data-e=end]',t:()=>S.year==S.tut.y?'You don’t have to use every order. <b>End the year</b> and let your scholars work.':'Keep going until the <b>research</b> number at the top right is full.',may:d=>d.e=='end',ok:()=>S.P[0].sci>=emAgeCost(S,0)||S.P[0].age>0},
  {b:()=>emU.tab=='ages'&&emU.w<0&&!emU.mv?'[data-e=tech]':'[data-t=ages]',t:()=>emU.tab=='ages'&&emU.w<0?'Each age offers two ideas. You learn one and lose the other for good. Pick <b>whichever you like</b>. It doesn’t use an order.':'Your scholars have finished. Open the <b>Ages</b> tab.',may:d=>d.e=='tech',ok:()=>S.P[0].age>0},
  {next:'Next',t:()=>`There are four <b>ways to win</b>, listed at the bottom of the Ages tab: hold the Throneworld in the middle, light the Beacon, save a fortune, or have the best score when the years run out.`},
  {next:'Next',t:()=>`Keep an eye on three things. Every world needs a <b>supply line</b> back to the capital. If food runs out, worlds <b>rebel</b>. And a world with no ships over it tempts <b>pirates</b>.`},
  {end:1,t:()=>`That’s all you need. Stuck? <b>Advisor</b> suggests an order. This game can carry on from here, and you could start by earning more credits: give a world the job of <b>Markets</b>.`}
];
const emTutStep=()=>S&&S.tut?EM_TUT[S.tut.i]:null;
function emTutMove(){S.tut.i++;S.tut.y=S.year}
function emTutCheck(){let s;while((s=emTutStep())&&s.ok&&!emU.busy&&s.ok())emTutMove()}
function emTutDone(){ // the training wheels come off: ordinary easy rules from here
  delete S.tut;S.R=Object.assign({},EM_DEF,EM_LEVEL.e0,{worlds:S.R.worlds});emU.undo=[]}
const EM_TUT_ORDERS=['job','build','pause','send','envoy','wonat','wonx','tech','deal','spy','end','yes','no'];
function emTutStop(d){ // true if the lesson isn't ready for this order
  const s=emTutStep();if(!s||!EM_TUT_ORDERS.includes(d.e)||s.may&&s.may(d))return false;
  toast(s.no&&d.e=='send'?s.no():s.next||s.end?'Read the coach’s note first':'Follow the coach for now. You can do that later.');return true}
function emTutClick(a){
  if(a=='next')emTutMove();
  else if(a=='keep'||a=='skip'){emTutDone();emU.tab='news';emU.w=-1;emU.mv=null}
  else if(a=='real'){touched=true;return newGame('e1')}
  else if(a=='learn'){touched=true;save(false);return newGame('e0')}
  touched=true;render();save()}
function emTutDraw(){
  const c=$('emcoach'),pu=$('empulse'),s=emTutStep();$('em').querySelectorAll('.emglow').forEach(e=>e.classList.remove('emglow'));c.hidden=!s||!!emU.busy;pu.hidden=true;if(c.hidden)return;
  const m=emMapBox(),i=s.w&&!emAt(s.w)&&(!emU.mv||emU.mv.to!=S.tut[s.w])?S.tut[s.w]:-1,near=s.w?S.tut[s.w]:S.tut.C,y=emXY(m,0,S.W[near].y)[1];
  c.className=y>m.H*.5?'top':'bot';
  c.innerHTML=`<p>${s.t()}</p><div>${s.end?emBtn('t-real','Start a new game')+emBtn('t-keep','Keep playing this one','go'):`<small>Step ${S.tut.i+1} of ${EM_TUT.length}</small>${emBtn('t-skip','Skip the lesson','emtx')}${s.next?emBtn('t-next',s.next,'go'):''}`}</div>`;
  if(i>=0){const [X,Y]=emXY(m,S.W[i].x,S.W[i].y);pu.style.left=X+'px';pu.style.top=Y+'px';pu.hidden=false}
  else if(s.b){const q=typeof s.b=='function'?s.b():s.b,es=[...$('em').querySelectorAll(q)];es.forEach(e=>e.classList.add('emglow'));
    const k=S.tut.i+q+emU.w;if(es[0]&&emU.tk!=k){emU.tk=k;const b=$('embody');if(b.contains(es[0]))b.scrollTop+=es[0].getBoundingClientRect().top-b.getBoundingClientRect().top-b.clientHeight*.45}}
}
