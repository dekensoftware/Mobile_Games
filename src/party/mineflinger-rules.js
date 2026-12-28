/* ===== Mineflinger: the rules and the computer player, with no screens in here (tests/mineflinger.js plays them) =====
   Two sides, each with its own 7 by 7 water. Every turn both sides move one boat (secretly, at the same time), and then both fling two mines at the other's water.
   A square is y*7+x. A side is {h: which edge is the harbor (0 left, 1 top, 2 right, 3 bottom; the open sea is across from it), b: boats, m: mines in its water, pts}.
   A boat is {t, p: points left, st: dock sea safe sunk, x, y, r: everywhere it's been (-1 is out to sea), z: where it was hit}.
   A mine is {q: it has pinged and gone quiet, g: glowing this turn, k: the computer remembers it's there}.
   G.ph: move · moved (what happened) · fling · in (what landed on you) · storm · over ---------- */
const MF_N=7,MF_D=[[1,0],[0,1],[-1,0],[0,-1]],MF_DIR=['right','down','left','up'],MF_LV=['Easy','Medium','Hard'],MF_T={move:45000,fling:60000,moved:2100,in:2300,storm:2700},MF_STORM=.12,MF_MINES=2;
const MF_BT={carrier:{n:'aircraft carrier',p:15,l:3,mv:1},battleship:{n:'battleship',p:8,l:2,mv:1},sweeper:{n:'minesweeper',p:4,l:2,mv:1},patrol:{n:'patrol boat',p:3,l:3,mv:2}},MF_FLEET=['carrier','battleship','sweeper','patrol'];
const mfR=n=>Math.floor(Math.random()*n),mfC=(x,y)=>y*MF_N+x,mfIn=(x,y)=>x>=0&&y>=0&&x<MF_N&&y<MF_N,mfXY=c=>[c%MF_N,Math.floor(c/MF_N)],mfDist=(a,b)=>Math.max(Math.abs(a%MF_N-b%MF_N),Math.abs(Math.floor(a/MF_N)-Math.floor(b/MF_N)));
const mfLeft=s=>s.b.filter(b=>b.st=='dock'||b.st=='sea'),mfAt=(s,x,y)=>s.b.find(b=>b.st=='sea'&&b.x==x&&b.y==y),mfNear=(s,c)=>s.b.some(b=>b.st=='sea'&&mfDist(mfC(b.x,b.y),c)==1),mfProg=(s,x,y)=>[x,y,MF_N-1-x,MF_N-1-y][s.h];
/* o: {water: clear or murky, ping: once always off}. lv: how good each side is, if it's a computer */
function mfNew(names,ids,now,o={}){const side=()=>({h:mfR(4),b:MF_FLEET.map(t=>({t,p:MF_BT[t].p,st:'dock',x:-1,y:-1,r:[],z:[]})),m:{},pts:0,sel:null,go:null,shots:0,fx:[],mem:null});
  const G={names,ids,water:o.water||'clear',ping:o.ping||'once',lv:o.lv||[1,1],free:!!o.free,kid:!!o.kid,s:[side(),side()],score:[0,0],turn:0,ph:'move',note:['',''],wind:null,end:0,dur:0,ev:[]};mfTurn(G,now);return G}
function mfWind(){const s=mfR(4),d=mfR(8),a=d*Math.PI/4;return{s,d,v:[Math.cos(a)*s*.75,Math.sin(a)*s*.75]}}
function mfPhase(G,ph,now){G.ph=ph;const wait=ph=='move'||ph=='fling';G.at=now;G.dur=MF_T[ph]*(wait&&G.kid?1.5:1);G.end=ph=='over'||wait&&G.free?0:now+G.dur;G.ev.push({k:ph})}
function mfTurn(G,now){G.turn++;G.wind=mfWind();G.note=['',''];for(const s of G.s){s.fx=[];s.go=null;const o=s.b.filter(b=>b.st=='sea');s.sel=o.length==1?s.b.indexOf(o[0]):null}mfPhase(G,'move',now)}
function mfHit(s,b){b.z.push(mfC(b.x,b.y));b.p-=MF_BT[b.t].l;if(b.p<=0){b.p=0;b.st='sunk'}}
/* where a boat can go: [{c: square or -1 for out to sea, path}]. A patrol boat takes the way with the fewest mines its captain knows about */
function mfReach(s,b,known=()=>false){const o=[];if(b.st=='dock'){for(let c=0;c<MF_N*MF_N;c++){const [x,y]=mfXY(c);if(mfProg(s,x,y)==0&&!mfAt(s,x,y))o.push({c,path:[c]})}return o}if(b.st!='sea')return o;
  const at=mfC(b.x,b.y),bad=P=>P.filter(known).length;let q=[[at,[]]];const best={[at]:[]};for(let i=0;i<MF_BT[b.t].mv;i++){const nq=[];for(const [c,P] of q){const [x,y]=mfXY(c);if(mfProg(s,x,y)==MF_N-1&&!o.some(z=>z.c==-1))o.push({c:-1,path:[...P,-1]});
      for(const [a,e] of MF_D){const u=x+a,v=y+e,k=mfC(u,v);if(!mfIn(u,v)||mfAt(s,u,v))continue;const N=[...P,k];if(best[k]&&bad(best[k])<=bad(N))continue;const r=o.find(z=>z.c==k);if(r)r.path=N;else o.push({c:k,path:N});best[k]=N;nq.push([k,N])}}q=nq}return o}
function mfGo(s,b,path){const out={boom:[],swept:0};for(const c of path){b.r.push(c);if(c==-1){b.st='safe';s.pts+=b.p;break}b.st='sea';[b.x,b.y]=mfXY(c);if(s.m[c]){delete s.m[c];out.boom.push(c);mfHit(s,b);if(b.st=='sunk')break}}
  if(b.t=='sweeper'&&b.st=='sea')for(const c of Object.keys(s.m))if(mfDist(+c,mfC(b.x,b.y))==1){delete s.m[c];out.swept++}return out}
function mfLand(s,x,y){if(!mfIn(x,y))return{k:'out'};const b=mfAt(s,x,y),c=mfC(x,y);if(b){mfHit(s,b);return{k:'hit',b,c}}if(!s.m[c])s.m[c]={};return{k:'splash',c}}
/* a mine pings when a boat is right next to it, corners too. With 'once' each mine gets one ping, until a storm moves it */
function mfPings(G,s){let n=0;if(G.ping=='off')return 0;for(const c in s.m){const z=s.m[c];if(!mfNear(s,+c)||G.ping=='once'&&z.q||z.g)continue;z.g=z.q=1;n++}return n}
const mfGlow=s=>Object.keys(s.m).filter(c=>s.m[c].g).map(Number);
function mfStorm(s,d){const m={};let hit=null;for(const c in s.m){const x=c%MF_N+MF_D[d][0],y=Math.floor(c/MF_N)+MF_D[d][1];if(!mfIn(x,y))continue;const b=mfAt(s,x,y);if(b){mfHit(s,b);hit=b;s.fx.push({c:mfC(x,y),k:'hit'})}else m[mfC(x,y)]={k:s.m[c].k}}s.m=m;return hit}
const mfYour=b=>'Your '+MF_BT[b.t].n,mfTheir=b=>'Their '+MF_BT[b.t].n,mfDrop=(who,b)=>b.st=='sunk'?`${who} is sunk!`:`${who} drops to ${b.p}.`;
/* what somebody does: go [boat, square] or stay, fling [x, y] (where it would land with no wind, in squares), sel boat */
function mfAct(G,i,a,v,now){const s=G.s[i],o=G.s[1-i];if(!s)return;
  if(a=='sel'&&G.ph=='move'&&!s.go){const b=s.b[+v];if(b&&(b.st=='dock'||b.st=='sea'))s.sel=+v;return}
  if(a=='stay'&&G.ph=='move'&&!s.go&&mfLeft(s).length){s.go='stay';return mfStep(G,now)}
  if(a=='go'&&G.ph=='move'&&!s.go){const [k,c]=String(v).split(':').map(Number),b=s.b[k],sees=mfSees(G,i),r=b&&mfReach(s,b,c=>s.m[c]&&(G.lvOn&&G.lvOn[i]?s.m[c].k:sees(c))).find(r=>r.c==c);if(r){s.go={k,path:r.path};s.sel=null;mfStep(G,now)}return}
  if(a=='fling'&&G.ph=='fling'&&s.shots>0){const [px,py]=String(v).split(',').map(Number);if(!isFinite(px)||!isFinite(py))return;const x=Math.floor(px+G.wind.v[0]),y=Math.floor(py+G.wind.v[1]),r=mfLand(o,x,y);s.shots--;
    if(r.c!=null){o.fx.push({c:r.c,k:r.k});if(r.k=='splash'&&G.lvOn&&G.lvOn[1-i])o.m[r.c].k=G.water=='clear'||Math.random()<[.45,.7,.95][G.lv[1-i]]?1:0}
    if(r.k=='hit')s.mem={c:r.c,t:G.turn};const n=r.k=='hit'?0:mfPings(G,o);G.ev.push({k:r.k,by:i,ping:n});
    G.note[i]=r.k=='out'?'Missed the water completely.':r.k=='hit'?`Boom! ${mfDrop(mfTheir(r.b),r.b)}`:n?'Sploosh… and a ping! There’s a boat right next to it.':'Sploosh.';
    G.hitN=G.hitN||[[],[]];if(r.k=='hit')G.hitN[1-i].push(r.b.t);mfStep(G,now)}}
/* which mines in their own water somebody can see */
const mfSees=(G,i)=>c=>G.water=='clear'||mfNear(G.s[i],+c)||G.s[i].fx.some(f=>f.c==c);
/* moves things along; true when something changed */
function mfStep(G,now){const S2=G.s,late=G.end&&now>=G.end;
  if(G.ph=='move'){for(const [i,s] of S2.entries())if(!s.go&&(!mfLeft(s).length||late||G.away&&G.away[i]&&now-G.at>4000))s.go='stay';if(!S2.every(s=>s.go))return false;mfMoved(G,now);return true}
  if(G.ph=='moved'&&late){mfFling(G,now);return true}
  if(G.ph=='fling'){if(late)S2.forEach(s=>s.shots=0);else if(G.away)S2.forEach((s,i)=>{if(G.away[i]&&now-G.at>4000)s.shots=0});if(S2.some(s=>s.shots>0&&mfLeft(S2[1-S2.indexOf(s)]).length))return false;
    S2.forEach((s,i)=>{const h=(G.hitN||[[],[]])[i],l=[...new Set(h)].map(t=>s.b.find(b=>b.t==t)),g=mfGlow(s).length;G.was=G.was||['',''];G.note[i]=l.length?l.map(b=>mfDrop(mfYour(b),b)).join(' '):!mfLeft(s).length?'':s.fx.length?(g?'Sploosh! A mine pinged, so they heard you.':'Sploosh! Missed you.'):'Theirs missed your water completely.'});G.hitN=null;
    if(mfOver(G,now))return true;mfPhase(G,'in',now);return true}
  if(G.ph=='in'&&late){if(Math.random()<MF_STORM&&S2.some(s=>Object.keys(s.m).length)){const d=mfR(4);S2.forEach(s=>{s.fx=[];s.hitS=mfStorm(s,d)});S2.forEach((s,i)=>{G.note[i]=`Storm! Every mine slides one square ${MF_DIR[d]}.${s.hitS?` One slid into you! ${mfDrop(mfYour(s.hitS),s.hitS)}`:''}${S2[1-i].hitS?` ${mfDrop(mfTheir(S2[1-i].hitS),S2[1-i].hitS)}`:''}`});S2.forEach(s=>delete s.hitS);G.blow=d;if(mfOver(G,now))return true;mfPhase(G,'storm',now)}else mfTurn(G,now);return true}
  if(G.ph=='storm'&&late){mfTurn(G,now);return true}
  return false}
function mfMoved(G,now){const say=[[],[]];let big=false;for(const s of G.s){s.fx=[];for(const c in s.m)delete s.m[c].g}
  G.s.forEach((s,i)=>{if(s.go=='stay')return;const b=s.b[s.go.k],r=mfGo(s,b,s.go.path);s.fx=r.boom.map(c=>({c,k:'hit'}));if(r.boom.length)G.s[1-i].mem={c:r.boom[r.boom.length-1],t:G.turn};
    const tell=(mine,theirs)=>{say[i].push(mine);say[1-i].push(theirs);big=true};if(b.st=='safe')tell(`${mfYour(b)} made it out for ${b.p}!`,`${mfTheir(b)} got away for ${b.p}.`);else if(r.boom.length)tell(`Boom! ${mfDrop(mfYour(b),b)}`,`Boom! ${mfTheir(b)} hit your mine${b.st=='sunk'?' and sank!':` and drops to ${b.p}.`}`);
    if(r.swept&&b.st!='safe')tell(`Swept up ${r.swept} mine${r.swept>1?'s':''}.`,`They swept up ${r.swept} of your mines.`)});
  G.s.forEach((s,i)=>{s.heard=mfPings(G,s);if(s.heard&&say[i].length)say[i].push('A mine pinged, too.')});G.score=G.s.map(s=>s.pts);G.note=say.map(l=>l.join(' '));if(big)G.ev.push({k:'move',boom:G.s.some(s=>s.fx.length),out:G.s.some(s=>s.go!='stay'&&s.b[s.go.k].st=='safe')});
  if(mfOver(G,now))return;if(big)mfPhase(G,'moved',now);else mfFling(G,now)}
function mfFling(G,now){G.hitN=null;G.s.forEach((s,i)=>{s.fx=[];s.shots=mfLeft(G.s[1-i]).length?MF_MINES:0;const n=mfGlow(G.s[1-i]).length;G.note[i]=n?`Ping! There’s a boat right next to ${n>1?'the glowing mines':'the glowing mine'}.`:''});mfPhase(G,'fling',now);mfStep(G,now)}
function mfOver(G,now){if(G.s.some(s=>mfLeft(s).length))return false;G.score=G.s.map(s=>s.pts);mfPhase(G,'over',now);return true}
// ---- the computer. It only uses what somebody in its chair could know ----
function mfBotGo(G,i){const s=G.s[i],L=mfLeft(s);if(!L.length)return null;for(const c in s.m)if(mfNear(s,+c))s.m[c].k=1;const lv=G.lv[i],known=c=>s.m[c]&&s.m[c].k,sea=L.filter(b=>b.st=='sea').sort((a,c)=>c.p-a.p),b=sea[0]||(lv?L[0]:L[mfR(L.length)]),w=c=>1+(known(c)?b.t=='sweeper'?0:MF_BT[b.t].l*[.4,1.2,1.6][lv]:0);
  const C=Array(MF_N*MF_N).fill(1e6);for(let c=0;c<C.length;c++)if(mfProg(s,...mfXY(c))==MF_N-1)C[c]=1;for(let ch=1;ch;){ch=0;for(let c=0;c<C.length;c++){const [x,y]=mfXY(c);for(const [a,e] of MF_D)if(mfIn(x+a,y+e)){const k=mfC(x+a,y+e),v=C[k]+w(k);if(v<C[c]-1e-6){C[c]=v;ch=1}}}}
  let best=null;for(const r of mfReach(s,b,known)){const v=r.path.reduce((a,c)=>a+(c==-1?0:w(c)-1),0)+(r.c==-1?0:C[r.c])+Math.random()*(lv?.7:1.6);if(!best||v<best.v)best={v,r}}return best?[s.b.indexOf(b),best.r.c]:null}
function mfBotAim(G,i){const s=G.s[i],o=G.s[1-i],lv=G.lv[i],g=mfGlow(o),err=[2.6,1.7,1][lv],e=()=>(Math.random()+Math.random()+Math.random()-1.5)*err;let c=-1;const all=[...Array(MF_N*MF_N).keys()].filter(c=>!o.m[c]);
  if(g.length&&(lv||Math.random()<.6)){let l=all.filter(c=>g.every(z=>mfDist(z,c)==1));if(lv)l=l.filter(c=>!Object.keys(o.m).some(z=>!o.m[z].g&&!o.m[z].q&&mfDist(+z,c)==1));if(!l.length)l=all.filter(c=>g.some(z=>mfDist(z,c)==1));if(l.length)c=l[mfR(l.length)]} // every glowing mine touches it, and none that kept still does
  else if(s.mem&&G.turn-s.mem.t<5&&(lv||Math.random()<.5)){const d=G.turn-s.mem.t+1,l=all.filter(c=>mfDist(c,s.mem.c)<=Math.min(2,d)&&c!=s.mem.c);if(l.length)c=l[mfR(l.length)]}
  if(c<0){const l=all.filter(c=>!Object.keys(o.m).some(z=>mfDist(+z,c)==1)),q=l.length?l:all.length?all:[24];c=q[mfR(q.length)]}
  const [x,y]=mfXY(c);return[+(x+.5+e()-G.wind.v[0]).toFixed(2),+(y+.5+e()-G.wind.v[1]).toFixed(2)]}
/* what the computer in chair i does now: [what, with what, how long it thinks], or nothing */
function mfBot(G,i){const s=G.s[i];if(G.ph=='move'&&!s.go&&mfLeft(s).length){const g=mfBotGo(G,i);return g?['go',g.join(':'),700+mfR(900)]:['stay',0,700]}if(G.ph=='fling'&&s.shots>0)return['fling',mfBotAim(G,i).join(','),900+mfR(1100)];return null}
