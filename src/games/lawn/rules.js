/* ---------- Get Off My Lawn: the rules, with no drawing in here (tests/lawn.js plays it without a screen).
   The yard is 6 lanes across and 8 squares deep. Pests come in at the top (y=0) and walk down to the porch (y=8). Time is in seconds, health in squirts of the sprinkler. ---------- */
const LW_L=6,LW_R=8;
/* what Grandpa can put out. cost in cents, re: seconds before you can put out another, hp, ev: seconds between turns */
const LW_DEF={
  lemon:{n:'Lemonade stand',cost:50,re:5,hp:6,ev:11.5,w:'Makes a quarter every so often. It’s mostly water.'},
  sprink:{n:'Sprinkler',cost:100,re:5,hp:6,ev:1.1,dmg:1,w:'Squirts whatever is coming up its lane.'},
  gnome:{n:'Garden gnome',cost:50,re:18,hp:72,w:'Does nothing, and does it for a long time. Put him out front.'},
  rake:{n:'Rake',cost:25,re:16,hp:5,dmg:60,arm:3,w:'Leave it in the grass. Somebody will step on it. Takes a moment to set.'},
  cooler:{n:'Ice water cooler',cost:150,re:6,hp:6,ev:1.25,dmg:1,w:'Throws ice cubes. Anyone it hits slows way down.'},
  cake:{n:'Fruitcake',cost:150,re:32,hp:99,dmg:90,w:'From 1987. Clears every square around it. Nobody has ever eaten one.'},
  blower:{n:'Leaf blower',cost:125,re:14,hp:8,ev:5.5,dmg:1,w:'Blows everybody in its lane back up the yard.'},
  flam:{n:'Pink flamingo',cost:125,re:7,hp:18,ev:.65,dmg:3,w:'Pecks hard at anything close. It isn’t plastic. Don’t ask.'},
  radio:{n:'Polka radio',cost:75,re:12,hp:8,w:'Everyone near it, in three lanes, slows down to look for the off switch.'},
  dog:{n:'Biscuit',cost:125,re:12,hp:14,nap:22,w:'Chases one visitor clear off the property, then naps.'},
  zap:{n:'Bug zapper',cost:125,re:9,hp:9,ev:.8,dmg:1.6,w:'Zaps the nearest thing in any direction, on the ground or in the air.'},
  tater:{n:'Potato cannon',cost:275,re:12,hp:7,ev:2.9,dmg:4,w:'Lobs a potato that splatters everyone it lands near.'},
  wash:{n:'Pressure washer',cost:225,re:12,hp:7,ev:1.7,dmg:1.3,w:'One long blast that goes through everybody in the lane.'}};
/* who's coming. sp: squares per second, bite: damage per second, c: how much of a wave each one uses up */
const LW_FOE={
  squir:{n:'Squirrel',hp:10,sp:.2,bite:2,c:1,w:'Wants your birdseed. All of it.'},
  hat:{n:'Squirrel with a flowerpot',hp:27,sp:.2,bite:2,c:2,w:'Found a flowerpot. Thinks he’s a knight.'},
  goose:{n:'Goose',hp:15,sp:.31,bite:3,c:2.5,w:'Flaps over the first thing in its way. Angry about something.'},
  coon:{n:'Raccoon with a lid',hp:62,sp:.17,bite:2.4,c:4.5,w:'That’s your trash can lid. That’s YOUR lid.'},
  jog:{n:'Jogger',hp:11,sp:.5,bite:2,c:2,w:'Cutting through the yard to save eight seconds.'},
  sales:{n:'Door-to-door salesman',hp:30,sp:.2,bite:0,c:3.5,w:'Whatever he’s talking to stops working. Let him finish and he sells it.'},
  skate:{n:'Skateboarder',hp:17,sp:.56,bite:2,c:2.5,w:'Crashes into the first thing he meets, then walks it off.'},
  truck:{n:'Ice cream truck',hp:150,sp:.1,bite:40,c:11,w:'Drives over everything. When it breaks down, the customers get out.'},
  mole:{n:'Mole',hp:12,sp:.27,bite:1.6,c:3,w:'Digs under your front line and comes up near the porch. A rake still works.'},
  kid:{n:'Kid with a ball',hp:18,sp:.2,bite:2,c:3,w:'Hangs back and kicks a ball at your things. Wants the ball back.'},
  drone:{n:'Delivery drone',hp:15,sp:.22,bite:0,c:3,w:'Flies over everything. The package isn’t even for you.'},
  hoa:{n:'Lady from the HOA',hp:34,sp:.165,bite:2,c:5,w:'Writes citations. Anything she cites shuts down until it’s sorted out.'},
  boss:{n:'The HOA President',hp:430,sp:.043,bite:40,c:0,w:'Has a golf cart, a clipboard, and a problem with your gnomes.'}};
const LW_YARD=['spring','summer','fall','night','winter'],LW_YN={spring:'Spring',summer:'Summer',fall:'Fall',night:'Halloween night',winter:'Winter'};
/* the name and what Grandpa says are two different hints about who's coming; neither should give it away.
   n: name, f: who's in it, w: waves, b: the budget of the first wave, g: how much each wave adds, big: which waves are crowds, cash: money to start, get: what you win, say: what Grandpa says first */
const LW_LV=[
  {n:'Empty bird feeder',f:['squir'],w:5,b:1,g:.55,big:[5],cash:100,get:'gnome',say:'I filled that this morning. THIS MORNING.'},
  {n:'Hard hats',f:['squir','hat'],w:6,b:1.2,g:.7,big:[6],cash:75,get:'rake',say:'Where is my good flowerpot?'},
  {n:'Flying south',f:['squir','hat','goose'],w:7,b:1.5,g:.8,big:[4,7],cash:75,get:'cooler',say:'What’s all that damn honking?'},
  {n:'Trash night',f:['squir','hat','goose','coon'],w:8,b:1.6,g:.9,big:[5,8],cash:75,get:'cake',say:'Something knocked my cans over again.'},
  {n:'Personal best',f:['squir','hat','jog','coon'],w:8,b:1.8,g:1,big:[4,8],cash:75,get:'blower',say:'Who’s that breathing so hard?'},
  {n:'Have you got a minute?',f:['squir','hat','jog','sales'],w:8,b:2,g:1.05,big:[5,8],cash:75,get:'flam',say:'Nobody answer the door.'},
  {n:'Read the sign',f:['squir','hat','goose','skate','sales'],w:9,b:2,g:1.1,big:[5,9],cash:75,get:'radio',say:'What’s that rumbling on the sidewalk?'},
  {n:'Brain freeze',f:['squir','hat','coon','skate','jog'],end:['truck'],w:9,b:2.2,g:1.15,big:[5,9],cash:75,get:'',say:'If I hear that song one more time…'},
  {n:'Lumpy lawn',f:['squir','hat','mole','coon'],w:9,b:2,g:1.1,big:[5,9],cash:75,get:'dog',say:'That hill wasn’t there yesterday.'},
  {n:'Over the fence',f:['squir','hat','kid','mole','goose'],w:9,b:2.2,g:1.1,big:[5,9],cash:75,get:'',say:'That’s the third window this month.'},
  {n:'Leaf season',f:['hat','goose','coon','kid','skate','sales'],w:10,b:2.3,g:1.2,big:[5,10],cash:75,get:'',say:'Did that pile just sneeze?'},
  {n:'Tailgate party',f:['hat','coon','jog','kid','mole','sales'],end:['truck'],w:10,b:2.4,g:1.22,big:[5,10],cash:75,get:'zap',say:'Who’s parking on the GRASS?'},
  {n:'Free shipping',f:['squir','hat','goose','drone','kid'],w:10,b:1.8,g:1.15,big:[5,10],cash:200,get:'',say:'What’s that buzzing? It’s October.'},
  {n:'Strongly worded letter',f:['hat','drone','coon','hoa','skate'],w:10,b:1.8,g:1.1,big:[5,10],cash:200,get:'tater',say:'Who’s out there with a ruler?'},
  {n:'Egg weather',f:['hat','goose','jog','skate','kid','hoa'],w:10,b:1.8,g:1.1,big:[5,10],cash:225,get:'',say:'I’m giving out pencils this year. They won’t like it.'},
  {n:'Midnight snack',f:['hat','coon','mole','drone','sales','hoa'],end:['truck','truck'],w:10,b:1.9,g:1.15,big:[5,10],cash:225,get:'wash',say:'I hear that song in my sleep. Wait. I’m not asleep.'},
  {n:'Black ice',f:['hat','jog','skate','goose','coon'],w:11,b:2.1,g:1.2,big:[5,11],cash:150,get:'',say:'I didn’t salt it. I wanted to watch.'},
  {n:'Porch pirates',f:['hat','drone','coon','sales','mole','kid'],w:11,b:2.4,g:1.3,big:[4,8,11],cash:100,get:'',say:'I ordered those socks three weeks ago.'},
  {n:'Not-so-silent night',f:['hat','goose','skate','coon','hoa','kid','jog'],end:['truck'],w:11,b:2.4,g:1.25,big:[4,8,11],cash:150,get:'',say:'It’s the same three songs. Every year.'},
  {n:'The annual meeting',f:['hat','coon','drone','hoa','goose','mole','skate'],boss:1,w:10,b:2.4,g:1.2,big:[5,10],cash:175,get:'',say:'They sent a letter. Now they’re sending somebody.'}];
const LW_KEYS=Object.keys(LW_DEF),lwGot=top=>['lemon','sprink',...LW_LV.slice(0,top).map(x=>x.get).filter(Boolean)]; // what you own after finishing that many levels
const lwSlots=top=>top<9?6:7,lwYard=lv=>LW_YARD[(lv-1)/4|0],lwNew=lv=>lv==1?'squir':lv>LW_LV.length?'':Object.keys(LW_FOE).find(k=>[...LW_LV[lv-1].f,...(LW_LV[lv-1].end||[])].includes(k)&&!LW_LV.slice(0,lv-1).some(x=>x.f.includes(k)||(x.end||[]).includes(k)))||'';
function lwR(G){let t=G.rs=G.rs+0x6D2B79F5|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
/* lv 0 is the endless yard */
function lwStart(lv,deck,seed){
  const q=lv?LW_LV[lv-1]:null,G={lv,rs:seed|0,t:0,cash:q?q.cash:125,deck:deck.slice(),D:[],F:[],P:[],C:[],cd:{},wave:0,waves:q?q.w:0,next:lv==1?24:20,q:[],yell:Array(LW_L).fill(1),id:1,coin:5,yard:q?lwYard(lv):LW_YARD[0],pool:[],pile:[],ice:[],put:0,gone:0,over:'',ev:[]};
  lwGround(G);return G}
function lwGround(G){ // what makes each season's yard different
  const pick=(n,lo,hi)=>{const a=[];while(a.length<n){const s=[Math.floor(lwR(G)*LW_L),lo+Math.floor(lwR(G)*(hi-lo+1))];if(!a.some(x=>x[0]==s[0]&&Math.abs(x[1]-s[1])<2))a.push(s)}return a};
  G.pool=G.yard=='summer'?pick(2,2,5):[];G.pile=G.yard=='fall'?pick(4,1,4):[];G.ice=G.yard=='winter'?[Math.floor(lwR(G)*3),3+Math.floor(lwR(G)*3)]:[]}
const lwAt=(G,l,r)=>G.D.find(d=>d.l==l&&d.r==r),lwWet=(G,l,r)=>G.pool.some(p=>p[0]==l&&p[1]==r);
function lwCan(G,k,l,r){return !G.over&&G.deck.includes(k)&&G.cash>=LW_DEF[k].cost&&!(G.cd[k]>0)&&l>=0&&l<LW_L&&r>=0&&r<LW_R&&!lwAt(G,l,r)&&!lwWet(G,l,r)}
function lwPut(G,k,l,r){if(!lwCan(G,k,l,r))return false;const q=LW_DEF[k];G.cash-=q.cost;G.cd[k]=q.re;G.put++;const p=G.pile.findIndex(x=>x[0]==l&&x[1]==r);if(p>=0)G.pile.splice(p,1);
  G.D.push({id:G.id++,k,l,r,hp:q.hp,cd:k=='lemon'?6+lwR(G)*3:k=='rake'?q.arm:k=='cake'?1:.4,a:0,off:0,nap:0});G.ev.push(['put',k,l,r]);return true}
function lwSell(G,l,r){const d=lwAt(G,l,r);if(!d||G.over)return 0;const v=Math.floor(LW_DEF[d.k].cost/50)*25;lwDrop(G,d);G.cash+=v;G.ev.push(['sell',d.k,l,r,v]);return v||1}
function lwDrop(G,d){const i=G.D.indexOf(d);if(i>=0)G.D.splice(i,1)}
function lwTake(G,id){const i=G.C.findIndex(c=>c.id==id);if(i<0)return false;const c=G.C.splice(i,1)[0];G.cash+=c.v;G.ev.push(['coin',c.x,c.y]);return true}
function lwFoe(G,k,l,y){const q=LW_FOE[k],up=G.lv?1:1+Math.max(0,G.wave-12)*.035,f={id:G.id++,k,l,y:y==null?-.6-lwR(G)*.4:y,hp:q.hp*up,max:q.hp*up,slow:0,t:0,st:k=='mole'?'under':k=='drone'?'air':''};G.F.push(f);return f}
function lwWave(G){ // spend a wave's budget on who's allowed, never too many big ones at once
  G.wave++;const q=G.lv?LW_LV[G.lv-1]:null,w=G.wave,big=q?q.big.includes(w):w%5==0;let b=q?q.b+q.g*(w-1):1.5+w*1.12+Math.pow(Math.max(0,w-10),1.35)*.35;if(big)b*=1.75;
  const all=q?q.f:Object.keys(LW_FOE).slice(0,Math.min(12,1+Math.floor(w*.8))),out=[];
  while(b>.7){const can=all.filter(k=>LW_FOE[k].c<=b+.3&&(k!='truck'||out.filter(x=>x=='truck').length<1+w/20));if(!can.length)break;
    // the newest pest shows up more, and early waves lean on the small ones
    const k=can[Math.floor(Math.pow(lwR(G),q&&lwNew(G.lv)&&can.includes(lwNew(G.lv))?1:.85)*can.length)];out.push(k);b-=LW_FOE[k].c;if(out.length>40)break}
  const nw=q&&lwNew(G.lv);if(nw&&w==2&&LW_FOE[nw].c<9&&!out.includes(nw))out[0]=nw;if(q&&w==q.w)out.push(...(q.end||[]),...(q.boss?['boss']:[]));
  const lanes=lwLanes(G);let n=0;out.forEach((k,i)=>{G.q.push([G.t+(big?2.6:0)+n,k,k=='boss'?2+Math.floor(lwR(G)*2):lanes[(i+Math.floor(i/LW_L))%LW_L]]);n+=(big?.45:.8)+lwR(G)*(big?.8:1.6)});
  if(big)G.ev.push(['big',w==G.waves]);else G.ev.push(['wave',w]);if(big&&G.pile.length)G.pile.slice().forEach(p=>{if(lwR(G)<.75)G.q.push([G.t+3+lwR(G)*4,'squir',p[0],p[1]+.2])});
  G.next=lwEndless(G)&&w%5==0?28:24;
  if(!G.lv&&w%10==0){G.turn=1}}
const lwEndless=G=>!G.lv;
function lwLanes(G){const a=[...Array(LW_L).keys()];for(let i=LW_L-1;i>0;i--){const j=Math.floor(lwR(G)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function lwHit(G,f,n,how){if(f.out)return;f.hp-=n;f.hurt=.15;if(f.hp<=0){f.out=1;G.gone++;G.ev.push(['flee',f.k,f.l,f.y,how||'',f.id]);
  if(f.k=='truck')['kid','jog','squir'].forEach((k,i)=>lwFoe(G,k,Math.max(0,Math.min(LW_L-1,f.l+i-1)),Math.max(.2,f.y-.3)))}}
const lwSeen=f=>!f.out&&f.st!='under'&&f.y>-.35,lwUp=(G,d)=>G.F.filter(f=>f.l==d.l&&lwSeen(f)&&f.y<d.r+.75); // who's up the lane from here
const lwFirst=a=>a.reduce((x,y)=>!x||y.y>x.y?y:x,null);
function lwStep(G,dt){if(G.over)return;G.t+=dt;
  for(const k in G.cd)if(G.cd[k]>0)G.cd[k]=Math.max(0,G.cd[k]-dt);
  // quarters turn up in the grass, except at night
  if(G.yard!='night'){G.coin-=dt;if(G.coin<=0){G.coin=5.5+lwR(G)*2.5;G.C.push({id:G.id++,x:.3+lwR(G)*(LW_L-.6),y:1+lwR(G)*5.5,v:25,t:0})}}
  for(let i=G.C.length;i--;){const c=G.C[i];c.t+=dt;if(c.t>13)G.C.splice(i,1)}
  // waves: the next one comes early once the yard is clear
  const last=G.lv&&G.wave>=G.waves;if(!last){G.next-=dt;if(!G.F.length&&!G.q.length&&G.wave&&G.next>6)G.next=6;if(G.next<=0)lwWave(G)}
  for(let i=G.q.length;i--;)if(G.q[i][0]<=G.t){const [,k,l,y]=G.q.splice(i,1)[0];lwFoe(G,k,l,y);if(y!=null)G.ev.push(['leaf',l,y])}
  if(last&&!G.F.length&&!G.q.length){G.over='won';G.ev.push(['won']);return}
  for(const d of G.D.slice())lwTurn(G,d,dt);
  for(let i=G.P.length;i--;){const p=G.P[i];if(p.foe){p.y+=p.v*dt;const d=G.D.find(d=>d.l==p.l&&Math.abs(d.r+.5-p.y)<.35);if(d){lwBite(G,d,2);G.ev.push(['bonk',p.l,p.y]);G.P.splice(i,1)}else if(p.y>8.4)G.P.splice(i,1);continue}
    if(p.k=='tater'){p.t+=dt;if(p.t>=p.T){for(const f of G.F)if(lwSeen(f)&&Math.abs(f.l-p.l)<=1&&Math.abs(f.y-p.y1)<.95)lwHit(G,f,LW_DEF.tater.dmg*(f.l==p.l?1:.6));G.ev.push(['splat',p.l,p.y1]);G.P.splice(i,1)}continue}
    p.y-=p.v*dt;const f=G.F.find(f=>f.l==p.l&&lwSeen(f)&&Math.abs(f.y-p.y)<.32);if(f){if(p.k=='ice'){f.slow=3.2}lwHit(G,f,1);G.ev.push([p.k=='ice'?'chip':'drip',p.l,p.y]);G.P.splice(i,1)}else if(p.y<-.6)G.P.splice(i,1)}
  for(const f of G.F.slice())if(!f.out)lwWalk(G,f,dt);
  G.F=G.F.filter(f=>!f.out);
  if(G.turn&&!G.F.length&&!G.q.length){G.turn=0;G.yard=LW_YARD[(LW_YARD.indexOf(G.yard)+1)%5];lwGround(G);G.pool=G.pool.filter(p=>!lwAt(G,p[0],p[1]));G.pile=G.pile.filter(p=>!lwAt(G,p[0],p[1]));G.yell=G.yell.map(()=>1);G.ev.push(['season',G.yard])}}
function lwTurn(G,d,dt){const q=LW_DEF[d.k];d.a=Math.max(0,d.a-dt);d.cd-=dt;if(d.hurt)d.hurt=Math.max(0,d.hurt-dt);if(d.off>0){d.off-=dt;if(d.k!='rake')return}
  if(d.k=='rake'){if(d.cd<=0&&!d.set){d.set=1;G.ev.push(['set',d.l,d.r])}if(!d.set)return;const f=G.F.find(f=>f.l==d.l&&!f.out&&f.st!='air'&&f.st!='hop'&&Math.abs(f.y-d.r-.4)<.45);if(f){lwDrop(G,d);G.ev.push(['rake',d.l,d.r]);if(f.st=='under')f.st='';lwHit(G,f,q.dmg,'rake')}return}
  if(d.k=='cake'){if(d.cd<=0){lwDrop(G,d);G.ev.push(['cake',d.l,d.r]);for(const f of G.F)if(!f.out&&Math.abs(f.l-d.l)<=1&&Math.abs(f.y-d.r-.5)<1.75){if(f.st=='under')f.st='';lwHit(G,f,q.dmg,'cake')}}return}
  if(d.k=='dog'){if(d.nap>0){d.nap-=dt;return}const f=lwFirst(G.F.filter(f=>f.l==d.l&&!f.out&&!['air','hop','under'].includes(f.st)&&f.y>d.r-1&&f.y<d.r+1.1));if(f){d.nap=q.nap;G.ev.push(['dog',d.l,d.r]);lwHit(G,f,LW_FOE[f.k].c>9||f.k=='boss'?45:999,'dog')}return}
  if(d.cd>0||!q.ev)return;
  if(d.k=='lemon'){d.cd=q.ev+lwR(G)*2;d.a=.6;G.C.push({id:G.id++,x:d.l+.3+lwR(G)*.4,y:d.r+.55,v:25,t:0,pop:1});return}
  if(d.k=='flam'){const f=lwFirst(G.F.filter(f=>f.l==d.l&&lwSeen(f)&&f.st!='air'&&f.st!='hop'&&f.y>d.r-1.1&&f.y<d.r+1.3));if(f){d.cd=q.ev;d.a=.3;lwHit(G,f,q.dmg);G.ev.push(['peck',d.l,f.y])}return}
  if(d.k=='zap'){let b=null,bd=9;for(const f of G.F)if(lwSeen(f)){const x=Math.hypot(f.l-d.l,(f.y-d.r-.5)*.85);if(x<1.75&&x<bd){b=f;bd=x}}if(b){d.cd=q.ev;d.a=.25;lwHit(G,b,q.dmg);G.ev.push(['zap',d.l,d.r,b.l,b.y])}return}
  const up=lwUp(G,d);if(!up.length)return;
  if(d.k=='sprink'||d.k=='cooler'){d.cd=q.ev;d.a=.25;G.P.push({id:G.id++,k:d.k=='cooler'?'ice':'drop',l:d.l,y:d.r+.1,v:4.6})}
  if(d.k=='blower'){const near=up.filter(f=>f.y>d.r-3.6);if(!near.length)return;d.cd=q.ev;d.a=.9;near.forEach(f=>{const h=f.max/(G.lv?1:f.max/LW_FOE[f.k].hp);f.push=f.k=='boss'?0:f.k=='truck'?.25:h>50?.7:1.4;if(f.st=='hop')f.st='';lwHit(G,f,q.dmg)});G.ev.push(['blow',d.l,d.r])}
  if(d.k=='tater'){const f=lwFirst(up);d.cd=q.ev;d.a=.3;const T=.9,y1=Math.min(d.r,f.y+(f.busy?0:LW_FOE[f.k].sp*T));G.P.push({id:G.id++,k:'tater',l:d.l,y0:d.r+.2,y1,t:0,T,y:d.r})}
  if(d.k=='wash'){d.cd=q.ev;d.a=.45;up.forEach(f=>lwHit(G,f,q.dmg));G.ev.push(['wash',d.l,d.r])}}
function lwBite(G,d,n,by){d.hp-=n;d.hurt=.2;if(d.hp<=0){lwDrop(G,d);G.ev.push(['lost',d.k,d.l,d.r,by||''])}}
function lwWalk(G,f,dt){const q=LW_FOE[f.k];f.t+=dt;if(f.hurt)f.hurt=Math.max(0,f.hurt-dt);f.busy=0;
  if(f.push>0){const p=Math.min(f.push,dt*3.2);f.push-=p;f.y=Math.max(-.6,f.y-p);if(f.push<.01)f.push=0;return}
  let sp=q.sp;if(f.k=='skate'&&f.fell)sp=.24;if(f.slow>0){f.slow-=dt;sp*=.5}const pol=f.k!='boss'&&G.D.some(d=>d.k=='radio'&&!(d.off>0)&&Math.abs(d.l-f.l)<=1&&f.y>d.r-2.6&&f.y<d.r+1.6);f.pol=pol;if(pol)sp*=.55;if(G.ice.includes(f.l)&&f.st!='air'&&f.st!='under')sp*=1.45;
  if(f.st=='hop'){f.y+=1.7*dt;if(f.y>=f.to){f.st='';f.hopd=1}return}
  if(f.k=='mole'&&f.st=='under'){f.y+=sp*dt;if(f.y>=5.2){f.st='';f.daze=2.2;f.busy=1;G.ev.push(['dig',f.l,f.y])}return}
  if(f.daze>0){f.daze-=dt;f.busy=1;return}
  if(f.k=='hoa'||f.k=='boss'){f.cd=(f.cd==null?3.5:f.cd)-dt;if(f.cd<=0&&f.y>.2){f.cd=f.k=='boss'?5:7;const c=G.D.filter(d=>d.r+.5>f.y&&!(d.off>0)&&!['cake','rake'].includes(d.k)&&(f.k=='boss'||Math.abs(d.l-f.l)<=1));if(c.length){const d=c[Math.floor(lwR(G)*c.length)];d.off=f.k=='boss'?6:7;f.cite=1.2;G.ev.push(['cite',f.l,f.y,d.l,d.r])}}if(f.cite>0)f.cite-=dt}
  if(f.k=='boss'){f.sum=(f.sum==null?9:f.sum)-dt;if(f.sum<=0){f.sum=11;const l=Math.floor(lwR(G)*LW_L),k=['hat','goose','skate','jog','hoa'][Math.floor(lwR(G)*5)];lwFoe(G,k,l);G.ev.push(['boss',f.l,f.y])}}
  if(f.st!='air'){const d=G.D.filter(d=>d.l==f.l&&!(d.k=='rake'&&d.set)&&d.k!='cake'&&d.r+.5>f.y-.2&&d.r+.5<f.y+.68).sort((a,b)=>a.r-b.r)[0];
    if(d){if(f.k=='goose'&&!f.hopd){f.st='hop';f.to=d.r+1.35;G.ev.push(['honk',f.l,f.y]);return}
      f.busy=1;if(f.k=='skate'&&!f.fell){f.fell=1;lwBite(G,d,5,'skate');G.ev.push(['crash',f.l,f.y]);return}
      if(f.k=='sales'){f.talk=(f.to==d.id?f.talk||0:0)+dt*(pol?.5:1);f.to=d.id;d.off=Math.max(d.off,.3);if(f.talk>7){f.talk=0;lwDrop(G,d);G.ev.push(['sold',d.k,d.l,d.r])}return}
      lwBite(G,d,q.bite*dt*(f.slow>0||pol?.55:1),f.k);if(f.k!='truck'&&f.k!='boss')return;sp*=.35}
    else if(f.k=='sales')f.talk=0;
    if(f.k=='kid'&&f.y>.5&&(f.ks||0)<5&&G.D.some(d=>d.l==f.l&&d.r+.5>f.y&&d.r+.5<f.y+4.2)){f.busy=1;f.cd=(f.cd==null?1:f.cd)-dt*(f.slow>0||pol?.55:1);if(f.cd<=0){f.cd=2.7;f.kick=.4;f.ks=(f.ks||0)+1;G.P.push({id:G.id++,k:'ball',l:f.l,y:f.y+.3,v:3,foe:1})}if(f.kick>0)f.kick-=dt;return}}
  f.y+=sp*dt;
  if(f.y>=LW_R+.1){if(G.yell[f.l]){G.yell[f.l]=0;G.ev.push(['yell',f.l]);for(const x of G.F)if(x.l==f.l&&!x.out){if(x.k=='boss'){x.y=Math.max(0,x.y-4);lwHit(G,x,120,'yell')}else lwHit(G,x,9999,'yell')}}
    else{G.over='lost';G.by=f.k;G.ev.push(['over',f.k,f.l])}}}
const lwStars=G=>Math.max(1,3-G.yell.filter(x=>!x).length);
/* a decent player: used by the tests to check that every level can be won and isn't a walkover */
function lwBot(G,care=1){for(const c of G.C.slice())if(c.t>1.4*care+.3)lwTake(G,c.id);if(G.t-(G.bt||-9)<.7*care)return;G.bt=G.t;
  const has=k=>G.deck.includes(k),n=k=>G.D.filter(d=>d.k==k).length,ok=(k,l,r)=>lwCan(G,k,l,r)&&lwPut(G,k,l,r),lanes=[...Array(LW_L).keys()],foe=l=>G.F.filter(f=>f.l==l&&f.y>-.5),
    pow=l=>G.D.filter(d=>d.l==l).reduce((a,d)=>a+({sprink:1,cooler:1.4,tater:1.6,wash:1.4,flam:1.5,zap:1.2}[d.k]||0),0)+[l-1,l+1].reduce((a,x)=>a+G.D.filter(d=>d.l==x&&d.k=='zap').length*.5,0),
    thr=l=>foe(l).reduce((a,f)=>a+f.hp/10*(.5+Math.max(0,f.y)/5),0),need=l=>thr(l)-pow(l)*1.3;
  const free=(l,rs)=>rs.find(r=>!lwAt(G,l,r)&&!lwWet(G,l,r));
  // emergencies first
  for(const l of lanes){const f=lwFirst(foe(l).filter(f=>f.st!='under'));if(!f)continue;const r=Math.min(7,Math.max(0,Math.floor(f.y+.6)));if(f.y>4.2&&need(l)>.3){if(has('cake')&&need(l)>2.2&&ok('cake',l,r))return;if(has('dog')&&f.st!='air'&&f.y<6.5&&ok('dog',l,Math.min(7,r+1)))return}}
  for(const l of lanes)for(const f of foe(l))if(has('rake')&&f.st!='air'&&f.y<4.6&&need(l)>0){const r=Math.floor(f.y+LW_FOE[f.k].sp*4+.7);if(r<7&&ok('rake',l,r))return}
  for(const l of lanes)for(const f of foe(l))if(has('rake')&&f.st=='under'&&f.y<3.6){const r=free(l,[5,4,6]);if(r!=null&&!G.D.some(d=>d.l==l&&d.k=='rake')&&ok('rake',l,r))return}
  const lem=n('lemon'),want=G.lv==1?4:G.yard=='night'?9:8,shoot=G.D.length-lem;
  const worst=lanes.slice().sort((a,b)=>need(b)-need(a))[0];
  if(lem<want&&(need(worst)<.6||lem<2)&&lem<=shoot+2){const spots=[7,6].flatMap(r=>lanes.map(l=>[l,r])).filter(([l,r])=>!lwAt(G,l,r)&&!lwWet(G,l,r));if(spots.length&&ok('lemon',...spots[0]))return;if(!lem)return}
  const guns=['wash','tater','cooler','sprink'].filter(has),l=need(worst)>-.5?worst:lanes.slice().sort((a,b)=>pow(a)-pow(b))[0];
  if(has('gnome')&&foe(l).some(f=>f.y<3.4)&&pow(l)>=1&&!G.D.some(d=>d.l==l&&d.k=='gnome')){const r=free(l,[3,2,4]);if(r!=null&&ok('gnome',l,r))return}
  if(has('blower')&&pow(l)>=2&&!G.D.some(d=>d.l==l&&d.k=='blower')&&G.cash>=200){const r=free(l,[5,4]);if(r!=null&&ok('blower',l,r))return}
  for(const k of guns){if(k!='sprink'&&(pow(l)<1||need(worst)>1.5&&k!='cooler'))continue;const r=free(l,[5,4,6,3]);if(r!=null&&ok(k,l,r))return}
  if(has('flam')&&pow(l)>=2){const r=free(l,[4,3]);if(r!=null&&ok('flam',l,r))return}}
