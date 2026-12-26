/* ---------- Bowling: the lane, the pins and the score. No screen in here, so tests can play it (tests/arcade.js).
   Everything is in meters. The foul line is z=0 and the head pin stands at z=BW_L (a real lane is 18; this one is shorter, so the pins are big enough to see).
   A pin that's been hit tips over in the direction it's sliding, and while it lies there it can take down others ---------- */
const BW_L=10,BW_W=.525,BW_R=.108,BW_PIN=.058,BW_TALL=.38;
const BW_AT=[];for(let r=0;r<4;r++)for(let i=0;i<=r;i++)BW_AT.push([(i-r/2)*.3048,BW_L+r*.264]);
const bwRack=up=>BW_AT.map(([x,z],i)=>({i,x,z,vx:0,vz:0,a:0,w:0,d:0,s:up?up[i]:1,gone:up?!up[i]:false})); // s: still standing
function bwSet(G,fresh){if(fresh)G.up=Array(10).fill(1);G.pins=bwRack(G.up);G.b=null;G.st='aim';G.t=0;G.x=G.x||0;G.ev=[]}
/* x: where the ball starts. tx: where it's headed by the time it gets to the pins. v: speed. spin: -1 to 1, which way and how much it hooks */
function bwThrow(G,x,tx,v,spin){if(G.st!='aim')return false;v=Math.max(4.2,Math.min(9.5,v));G.b={x,z:0,vx:(tx-x)/BW_L*v,vz:v,spin,r:0,g:0};G.st='roll';G.t=0;G.still=0;G.ev.push(['roll',v]);return true}
function bwStep(G,dt,rnd=Math.random){if(G.st!='roll')return;for(let n=Math.ceil(dt/.002),d=dt/n;n--&&G.st=='roll';)bwSub(G,d,rnd)}
function bwKnock(G,p,vx,vz,rnd){const v=Math.hypot(vx,vz);p.vx+=vx;p.vz+=vz;if(p.s&&v>.22){p.s=0;p.d=Math.atan2(p.vx,p.vz);p.w=5+Math.min(9,v*2.2);p.tw=(rnd()-.5)*5;G.ev.push(['pin',Math.min(1,v/5)])}else if(p.s){p.vx=p.vz=0;p.wob=.5}}
function bwSub(G,d,rnd){const b=G.b;G.t+=d;let busy=false;
  if(b&&!b.done){if(!b.g){b.vx+=b.spin*(b.z>BW_L*.42?1.1:.15)*d;b.vz-=.18*d}b.x+=b.vx*d;b.z+=b.vz*d;b.r+=b.vz*d/BW_R;
    if(!b.g&&b.z<BW_L+1.15){if(G.bump){const m=BW_W-.03;if(Math.abs(b.x)>m){b.x=Math.sign(b.x)*m;b.vx*=-.75;b.spin*=-.3;G.ev.push(['rail'])}}else if(Math.abs(b.x)>BW_W){b.g=Math.sign(b.x);b.x=b.g*(BW_W+.115);b.vx=0;b.hit||G.ev.push(['gutter'])}}
    if(b.z>BW_L+1.5)b.done=1;else busy=true}
  for(const p of G.pins){if(p.gone)continue;
    if(!p.s){p.a=Math.min(1.5708,p.a+p.w*d);p.x+=p.vx*d;p.z+=p.vz*d;const v=Math.hypot(p.vx,p.vz),nv=Math.max(0,v-(p.a>1.5?3.4:1.2)*d);if(v>0){p.vx*=nv/v;p.vz*=nv/v}p.d+=(p.tw||0)*d*Math.min(1,v);p.tw=(p.tw||0)*(1-d*1.5);if(Math.abs(p.x)>.78){p.x=Math.sign(p.x)*.78;p.vx*=-.55;p.tw=(rnd()-.5)*12}if(p.z>BW_L+1.35){p.gone=true;continue}if(v>.05||p.a<1.57)busy=true}
    if(b&&!b.done&&!b.g&&p.a<1.2){const dx=p.x-b.x,dz=p.z-b.z,e=Math.hypot(dx,dz),R=BW_R+BW_PIN;if(e<R&&e>0){const nx=dx/e,nz=dz/e,v=(b.vx-p.vx)*nx+(b.vz-p.vz)*nz;p.x=b.x+nx*R;p.z=b.z+nz*R;if(v>0){const J=1.72*v/(1/4.4+1);b.vx-=J*nx/4.4;b.vz=Math.max(.6,b.vz-J*nz/4.4);b.hit=1;bwKnock(G,p,J*nx+(rnd()-.5)*.25*v,J*nz,rnd)}}}
    for(const q of G.pins){if(q===p||q.gone||!q.s||p.s)continue;const L=BW_TALL*Math.sin(p.a),ex=p.x+Math.sin(p.d)*L,ez=p.z+Math.cos(p.d)*L,l=(ex-p.x)**2+(ez-p.z)**2,k=l?Math.max(0,Math.min(1,((q.x-p.x)*(ex-p.x)+(q.z-p.z)*(ez-p.z))/l)):0,cx=p.x+(ex-p.x)*k,cz=p.z+(ez-p.z)*k,dx=q.x-cx,dz=q.z-cz,e=Math.hypot(dx,dz);
      if(e<BW_PIN*1.9&&e>0){const nx=dx/e,nz=dz/e,sw=p.a<1.5?p.w*BW_TALL*k*.45:0,v=(p.vx+Math.sin(p.d)*sw-q.vx)*nx+(p.vz+Math.cos(p.d)*sw-q.vz)*nz;if(v>0){const J=.8*v;p.vx-=J*nx;p.vz-=J*nz;bwKnock(G,q,J*nx,J*nz,rnd)}}}}
  G.still=busy?0:G.still+d;if(G.still>.45||G.t>9){G.st='down';G.t=0;const was=G.up.reduce((a,c)=>a+c,0);G.up=G.pins.map(p=>p.s?1:0);G.got=was-G.up.reduce((a,c)=>a+c,0);G.ev.push(['down',G.got])}}
/* the score sheet, from the list of how many pins went down each time. N: how many frames (Game Night can play a short game; the last one always gets the extra balls). f: the frame being bowled (from 0), k: which ball of it, rack: whether all ten pins are set up for it */
function bwCard(l,N=10){const F=[];let i=0,sum=0,live=true;for(let f=0;f<N;f++){const a=l[i],b=l[i+1],c=l[i+2],m=n=>n==10?'X':n?String(n):'–';let s=[],t=null;
    if(f<N-1){if(a==10){s=['','X'];if(b!=null&&c!=null)t=10+b+c;i++}else{if(a!=null)s=[m(a)];if(b!=null){s.push(a+b==10?'/':m(b));if(a+b<10)t=a+b;else if(c!=null)t=10+c}i+=2}}
    else{const r=l.slice(i,i+3);r.forEach((n,k)=>{const p=r[k-1];s.push(k&&p<10&&p+n==10&&s[k-1]!='/'?'/':m(n))});if(r.length==3||r.length==2&&r[0]+r[1]<10)t=r.reduce((x,y)=>x+y,0)}
    if(t==null)live=false;if(live)sum+=t;F.push({s,t:live?sum:null})}return F}
function bwNow(l,N=10){let i=0;for(let f=0;f<N-1;f++){if(i>=l.length)return{f,k:0,rack:true};if(l[i]==10){i++;continue}if(i+1>=l.length)return{f,k:1,rack:false};i+=2}const r=l.slice(i);if(!r.length)return{f:N-1,k:0,rack:true};if(r.length==1)return{f:N-1,k:1,rack:r[0]==10};if(r.length==2&&(r[0]==10||r[0]+r[1]==10))return{f:N-1,k:2,rack:r[1]==10||r[0]<10};return{f:N-1,k:r.length,over:true}}
const bwTotal=(l,N)=>bwCard(l,N).reduce((a,f)=>f.t==null?a:f.t,0);
/* Gus: he's decent, and he hooks it a little */
function bwGus(G,rnd=Math.random){const n=()=>(rnd()+rnd()+rnd()-1.5)*2/3,up=BW_AT.filter((p,i)=>G.up[i]);let t=.055;if(up.length<10){const f=up.reduce((a,p)=>p[1]<a[1]-.01?p:a);t=f[0]}const s=.3+rnd()*.15,v=6.6+n()*.6,tt=BW_L*.58/v;return[-.12,t-s*1.1*tt*tt/2-.03*s+n()*.34,v,s]}
/* a split: the head pin is down, and what's left has a gap in it */
function bwSplit(up){const u=BW_AT.filter((p,i)=>up[i]);if(up[0]||u.length<2)return false;const x=u.map(p=>p[0]).sort((a,b)=>a-b);return x.some((v,i)=>i&&v-x[i-1]>.31)}
