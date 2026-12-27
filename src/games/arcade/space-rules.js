/* ---------- Alien Invasion: how it plays. No screen in here, so tests can play it (tests/space.js).
   The sky is 100 across and 140 tall. The aliens march side to side together, drop a step at each edge, and get faster as there are fewer of them ---------- */
const SP_W=100,SP_H=140,SP_Y=124,SP_COLS=8,SP_PTS=[30,20,20,10,10],SP_DX=10.2,SP_DY=8.6,SP_SH=1.4;
const SP_UP=['twin','rapid','guard','big'],SP_UPN={twin:'Double shot',rapid:'Rapid fire',guard:'Shield',big:'Power shot',life:'Extra ship'};
/* retro: 36 aliens in a 6 by 6 block, three shields, one shot at a time and no extra ships. retro is a string of the twists that are on: m moving shields, z zigzag bombs, f fast bombs, i invisible aliens */
const SP_RPTS=[30,25,20,15,10,5];
function spNew(plus,retro){const G=spNew0(plus);if(retro!=null)Object.assign(G,{retro:'r'+retro,next:1e12});return G}
function spNew0(plus){return{plus:plus?1:0,x:50,want:50,wave:0,lives:3,score:0,ship:0,next:2000,shots:[],bombs:[],drops:[],up:{},ev:[],t:0,cool:0,hurt:0,ufo:null,ufoIn:14}}
function spWave(G,rnd=Math.random){if(G.retro)return spRetro(G);G.wave++;const boss=G.plus&&G.wave%5==0;G.al=[];if(boss){G.boss={x:50,y:26,hp:26+G.wave*3,max:26+G.wave*3,t:0,dir:1};for(let c=0;c<6;c++)G.al.push({c:c+1,r:3,k:2})}else{G.boss=null;for(let r=0;r<5;r++)for(let c=0;c<SP_COLS;c++)G.al.push({c,r,k:r==0?0:r<3?1:2})}
  G.ox=14.3;G.oy=22+Math.min(5,(G.wave-1)%5)*4.3;G.dir=1;G.n0=G.al.length;G.mt=.8;G.beat=0;G.shots=[];G.bombs=[];G.drops=[];G.ufo=null;G.intro=1.5;
  G.sh=[14,38,62,86].map(x=>({x:x-7,y:106,m:['0111111110','1111111111','1111111111','1111111111','1111111111','1110000111','1100000011'].map(r=>[...r].map(Number))}))}
function spRetro(G){G.wave++;G.boss=null;G.al=[];for(let r=0;r<6;r++)for(let c=0;c<6;c++)G.al.push({c,r,k:r});Object.assign(G,{ox:20,oy:20+Math.min(5,G.wave-1)*3.6,dx:12,dy:8,dir:1,n0:36,mt:.8,beat:0,shots:[],bombs:[],drops:[],ufo:null,intro:1.5,seen:3.5});
  G.sh=[22,50,78].map(x=>({x:x-7,x0:x-7,y:105,m:['0011111100','0111111110','1111111111','1111111111','1111111111','1111111111','1111111111'].map(r=>[...r].map(Number))}))}
const spAt=(G,a)=>[G.ox+a.c*(G.dx||SP_DX),G.oy+a.r*(G.dy||SP_DY)];
/* knock a hole in a shield. True if there was anything there */
function spDent(G,x,y,r){for(const s of G.sh){const i=Math.floor((x-s.x)/SP_SH),j=Math.floor((y-s.y)/SP_SH);if(j<0||j>6||i<0||i>9||!s.m[j][i])continue;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(s.m[j+b]&&s.m[j+b][i+a]&&Math.hypot(a,b)<=r)s.m[j+b][i+a]=0;return true}return false}
function spGain(G,n,x,y){G.score+=n;if(G.score>=G.next){G.next+=G.next<3000?3000:5000;G.lives++;G.ev.push(['life'])}}
/* ---- against other people (src/party/space.js): everybody has aliens of their own, and earns charges to make trouble with.
   A charge comes from every 8 aliens, each saucer and each wave, and you can hold 4. G.vs: this is one of those games. G.foes: ships somebody sent ---- */
const SP_ATK={hurry:['⏩','Hurry',1,'Their aliens speed up'],rain:['☄️','Bombs',1,'Twice the bombs'],drop:['⬇️','Drop',1,'Their aliens drop two steps'],dive:['🦅','Divers',2,'Three ships dive at them'],row:['👾','New row',2,'Another row of aliens'],bomber:['🛸','Bomber',3,'A tough bomber, low down']};
function spCharge(G,n=1){if(!G.vs)return;const o=G.ch||0;G.ch=Math.min(4,o+n);if(G.ch>o)G.ev.push(['charge'])}
function spPay(G,k){const a=SP_ATK[k];if(!a||(G.ch||0)<a[2]||G.lives<=0)return false;G.ch-=a[2];return true}
function spLow(G){let l=0;for(const a of G.al)l=Math.max(l,spAt(G,a)[1]);return l}
/* somebody's trouble arrives. It waits until there's a wave on the screen and a ship to bother */
function spHit(G,k){(G.inq=G.inq||[]).push(k)}
function spArrive(G,rnd){const k=G.inq.shift();G.ev.push(['atk',k]);G.fx=G.fx||{};G.foes=G.foes||[];if(k=='hurry'||k=='rain')G.fx[k]=(G.fx[k]||0)+7;
  if(k=='drop')G.oy+=Math.max(0,Math.min(7.2,SP_Y-14-spLow(G))); // it can bring them close, but not land them
  if(k=='row'){const top=Math.min(...G.al.map(a=>a.r))-1;for(let c=0;c<(G.retro?6:SP_COLS);c++)G.al.push({c,r:top,k:0});const y=spAt(G,{c:0,r:top})[1];if(y<18)G.oy+=Math.max(0,Math.min(18-y,SP_Y-14-spLow(G)));G.n0=Math.max(G.n0,G.al.length)}
  if(k=='dive')for(let i=0;i<3;i++)G.foes.push({k,x:15+rnd()*70,y:-4,wait:i*.8,hp:1,t:rnd()*6});
  if(k=='bomber'){const l=rnd()<.5;G.foes.push({k,x:l?-10:110,y:Math.max(44,Math.min(94,spLow(G)+11)),v:l?27:-27,hp:4,n:4,t:0,b:.6})}}
function spFoes(G,d,rnd){for(const f of G.foes){f.t+=d;if(f.wait>0){f.wait-=d;continue}
    if(f.k=='dive'){f.y+=40*d;f.x+=(Math.max(-1,Math.min(1,(G.x-f.x)/8))*15+Math.sin(f.t*5)*16)*d;if(f.y>SP_Y+8)f.dead=1;else if(spDent(G,f.x,f.y+2,1.5)){f.dead=1;G.ev.push(['tick',f.x,f.y])}else if(Math.abs(f.x-G.x)<5.6&&Math.abs(f.y-SP_Y)<5&&!G.safe){f.dead=1;spHurt(G);break}}
    else{f.x+=f.v*d;if((f.x>104&&f.v>0)||(f.x<-4&&f.v<0)){f.v*=-1;if(--f.n<=0)f.dead=1}if((f.b-=d)<=0&&f.x>4&&f.x<96){f.b=.62;G.bombs.push({x:f.x,y:f.y+4,v:44,k:0,t:0})}}}
  G.foes=G.foes.filter(f=>!f.dead)}
function spHurt(G){if(G.up.guard){delete G.up.guard;G.safe=1;G.ev.push(['guard']);return}G.lives--;G.up={};G.hurt=1.6;G.shots=[];if(G.foes)G.foes=G.foes.filter(f=>f.k!='dive');G.ev.push(['hurt',G.x,SP_Y]);if(G.lives<=0)G.ev.push(['dead'])}
/* the computer's player: line up with an alien, and get out of the way most of the time. M is its memory. Returns what it wants to send, if anything */
function spBot(G,M,dt,rnd=Math.random){if((M.t=(M.t||0)-dt)<=0){M.t=.12+rnd()*.1;const bad=[...G.bombs,...(G.foes||[]).filter(f=>f.k=='dive')].filter(b=>b.y>84&&Math.abs(b.x-G.x)<8);if(bad.length&&rnd()<.85){const b=bad[0];G.want=G.x+(G.x>=b.x?9:-9);if(G.want<6)G.want=G.x+14;if(G.want>94)G.want=G.x-14}
    else{let best=null;for(const a of G.al||[]){const [x,y]=spAt(G,a),q=Math.abs(x-G.x)-y*.2;if(!best||q<best.q)best={q,x}}const f=(G.foes||[]).find(f=>f.k=='bomber');G.want=f?f.x+f.v*.25:best?best.x+G.dir*3+(rnd()-.5)*4:50}}
  spStep(G,dt,true,rnd);if((M.a=(M.a??6)-dt)>0||!G.ch)return null;M.a=2+rnd()*4;if(G.ch<2&&rnd()<.5)return null;const l=Object.keys(SP_ATK).filter(k=>SP_ATK[k][2]<=G.ch),k=l[Math.floor(rnd()*l.length)];return spPay(G,k)?k:null}
function spStep(G,dt,fire,rnd=Math.random){if(G.lives<=0)return;for(let n=Math.ceil(dt/.0125),d=dt/n;n--&&G.lives>0;)spSub(G,d,fire,rnd)}
function spSub(G,d,fire,rnd){G.t+=d;if(G.hurt>0){G.hurt-=d;if(G.hurt<=0){G.bombs=[];G.safe=2;G.x=G.want=50}return}if(G.intro>0)G.intro-=d;G.safe=Math.max(0,(G.safe||0)-d);
  if(G.retro){G.seen=Math.max(0,G.seen-d);if(G.retro.includes('m'))for(const s of G.sh)s.x=s.x0+Math.sin(G.t*.9)*13}
  G.want=Math.max(5,Math.min(95,G.want));const mv=105*d;G.x+=Math.max(-mv,Math.min(mv,G.want-G.x));for(const k in G.up)if(k!='guard'&&(G.up[k]-=d)<=0)delete G.up[k];
  G.cool-=d;const max=G.plus?G.up.rapid?6:3:1;if(fire&&G.cool<=0&&G.intro<=.4&&G.shots.length+(G.up.twin?1:0)<=max-(G.up.twin?0:1)+(G.up.twin?1:0)){const y=SP_Y-4;if(G.up.twin)G.shots.push({x:G.x-2.6,y},{x:G.x+2.6,y});else G.shots.push({x:G.x,y});if(G.up.big)G.shots.forEach(s=>{if(s.y==y)s.big=1});G.cool=G.plus?G.up.rapid?.13:.3:.14;G.ev.push(['shoot'])}
  if(G.vs){if(G.inq&&G.inq.length&&G.intro<=0&&!G.done&&G.al.length&&!(G.gap>0)){G.gap=.7;spArrive(G,rnd)}G.gap=Math.max(0,(G.gap||0)-d);if(G.fx)for(const k in G.fx)if((G.fx[k]-=d)<=0)delete G.fx[k];if(G.foes&&G.foes.length)spFoes(G,d,rnd);if(G.hurt>0||G.lives<=0)return;
    if(G.rush&&G.intro<=0&&(G.rt=(G.rt??9)-d)<=0){G.rt=9;spHit(G,'drop')}}
  const live=G.al;if(live.length&&G.intro<=0){G.mt-=d;if(G.mt<=0){const q=live.length/G.n0;G.mt=(.045+.62*q*q*.55+.3*q)*Math.max(.55,1.06-G.wave*.05)*(G.fx&&G.fx.hurry?.42:1)*(G.rush?.7:1);let lo=99,hi=0,low=0;for(const a of live){const [x,y]=spAt(G,a);lo=Math.min(lo,x);hi=Math.max(hi,x);low=Math.max(low,y)}
      if(G.dir>0&&hi+2>95||G.dir<0&&lo-2<5){G.dir*=-1;G.oy+=3.6;if(low+3.6>98)for(const s of G.sh)s.m=s.m.map((r,j)=>s.y+j*SP_SH<low+7?r.map(()=>0):r);if(low+3.6>SP_Y-5){G.lives=0;G.ev.push(['landed']);return}}else G.ox+=2*G.dir;G.beat++;G.ev.push(['march',G.beat%4])}}
  if(G.intro<=0){const max=Math.min(9,2+Math.floor(G.wave/2)+(G.boss?2:0))+(G.fx&&G.fx.rain?4:0);G.bt=(G.bt??1)-d;if(G.bt<=0&&G.bombs.length<max){G.bt=(.35+rnd()*1.1)*Math.max(.5,1.1-G.wave*.05)*(G.fx&&G.fx.rain?.4:1);if(live.length){const near=rnd()<.35,cols=[...new Set(live.map(a=>a.c))],c=near?cols.reduce((b,c)=>Math.abs(G.ox+c*(G.dx||SP_DX)-G.x)<Math.abs(G.ox+b*(G.dx||SP_DX)-G.x)?c:b):cols[Math.floor(rnd()*cols.length)],a=live.filter(a=>a.c==c).reduce((b,a)=>a.r>b.r?a:b),[x,y]=spAt(G,a);const rf=G.retro||'';G.bombs.push({x,y:y+3,z:rf.includes('z')?1:0,v:(36+Math.min(26,G.wave*2.4)+rnd()*8)*(rf.includes('f')?1.5:1),k:Math.floor(rnd()*3),t:0})}if(G.boss)for(const q of [-9,9])G.bombs.push({x:G.boss.x+q,y:G.boss.y+8,v:40+G.wave,vx:q*.9,k:1,t:0})}}
  if(!G.ufo&&!G.boss&&G.intro<=0&&(G.ufoIn-=d)<=0){const l=rnd()<.5;G.ufo={x:l?-8:108,v:l?19:-19};G.ufoIn=17+rnd()*12;G.ev.push(['ufo'])}if(G.ufo){G.ufo.x+=G.ufo.v*d;if(G.ufo.x<-9||G.ufo.x>109)G.ufo=null}
  if(G.boss){const b=G.boss;b.t+=d;b.x+=b.dir*(13+G.wave*.6)*d;if(b.x>80)b.dir=-1;if(b.x<20)b.dir=1;b.y=26+Math.sin(b.t*1.3)*5}
  for(const s of G.shots){s.y-=(G.plus?128:118)*d;if(s.y<4){s.dead=1;continue}
    if(G.ufo&&Math.abs(s.x-G.ufo.x)<6.5&&Math.abs(s.y-13)<3.5){const p=G.retro?200:[50,100,150,300][Math.floor(rnd()*4)];G.ev.push(['ufohit',G.ufo.x,13,p]);if(G.plus)G.drops.push({x:Math.max(8,Math.min(92,G.ufo.x)),y:16,k:SP_UP[Math.floor(rnd()*4)]});G.ufo=null;spGain(G,p);spCharge(G);s.dead=1;continue}
    if(G.foes&&G.foes.length){const f=G.foes.find(f=>!(f.wait>0)&&Math.abs(s.x-f.x)<(f.k=='dive'?4.4:7.5)&&Math.abs(s.y-f.y)<4);if(f){s.dead=1;if(--f.hp<=0){G.foes=G.foes.filter(x=>x!=f);const p=f.k=='dive'?50:200;spGain(G,p);G.ev.push(['ufohit',f.x,f.y,p])}else G.ev.push(['tick',s.x,s.y]);continue}}
    if(G.boss&&Math.abs(s.x-G.boss.x)<14&&Math.abs(s.y-G.boss.y)<7.5){G.boss.hp-=s.big?3:1;s.dead=1;G.ev.push(['tick',s.x,s.y]);if(G.boss.hp<=0){G.ev.push(['boss',G.boss.x,G.boss.y]);spGain(G,1000);G.drops.push({x:G.boss.x,y:G.boss.y,k:'life'});G.boss=null}continue}
    let hit=false;for(const a of live){if(a.dead)continue;const [x,y]=spAt(G,a);if(Math.abs(s.x-x)<(s.big?5.4:3.9)&&Math.abs(s.y-y)<3.4){a.dead=1;hit=true;const p=(G.retro?SP_RPTS:SP_PTS)[Math.max(0,a.r)];if(G.vs&&(G.kc=(G.kc||0)+1)%8==0)spCharge(G);if(G.retro)G.seen=.7;spGain(G,p);G.ev.push(['pop',x,y,a.k,p]);if(G.plus&&rnd()<.055)G.drops.push({x,y,k:SP_UP[Math.floor(rnd()*4)]});if(!s.big){s.dead=1;break}}}if(hit&&s.big&&(s.big=(s.big||1)+1)>3)s.dead=1;if(s.dead)continue;
    if(spDent(G,s.x,s.y,1)){s.dead=1;continue}for(const b of G.bombs)if(!b.dead&&Math.abs(b.x-s.x)<1.5&&Math.abs(b.y-s.y)<2.6){b.dead=1;if(!s.big)s.dead=1;G.ev.push(['tick',b.x,b.y]);break}}
  if(live.some(a=>a.dead))G.al=live.filter(a=>!a.dead);G.shots=G.shots.filter(s=>!s.dead);
  for(const b of G.bombs){if(b.dead)continue;b.t+=d;b.y+=b.v*d;b.x+=((b.vx||0)+(b.z?Math.cos(b.t*6)*42:0))*d;if(b.y>SP_Y+7){b.dead=1;continue}if(spDent(G,b.x,b.y+1.5,1.5)){b.dead=1;G.ev.push(['tick',b.x,b.y]);continue}
    if(Math.abs(b.x-G.x)<4.6&&b.y>SP_Y-3&&b.y<SP_Y+4&&!G.safe){b.dead=1;spHurt(G);if(G.hurt>0)break}}
  G.bombs=G.bombs.filter(b=>!b.dead);for(const p of G.drops){p.y+=25*d;if(p.y>SP_H)p.dead=1;else if(Math.abs(p.x-G.x)<6.5&&Math.abs(p.y-SP_Y)<5){p.dead=1;if(p.k=='life')G.lives++;else G.up[p.k]=p.k=='guard'?1:11;G.ev.push(['got',p.k])}}G.drops=G.drops.filter(p=>!p.dead);
  if(!G.al.length&&!G.boss&&!G.done){G.done=1.1;spCharge(G);G.ev.push(['clear'])}if(G.done&&(G.done-=d)<=0){G.done=0;spWave(G,rnd)}}
