/* ---------- Hamster Roundup: the rules, with no drawing (tests/arcade.js plays it). Hamsters roll around a floor of squares; you build walls to shut off empty space.
   Squares: 0 open, 1 closed off. A wall grows out both ways from where you start it, and a hamster that bumps a growing half knocks it down ---------- */
const HR_SP={j1:4.2,j2:5.8,j3:7.6},HR_R=.72,HR_GROW=13,HR_NEED=75;
function hrLevel(G,lv,wide,rnd=Math.random){const w=wide?28:20,h=wide?20:28,n=lv+1;Object.assign(G,{lv,w,h,cells:new Array(w*h).fill(0),lives:n,time:40+n*20,t:0,pct:0,wall:null,ev:[],out:''});
  G.balls=[];for(let i=0;i<n;i++){let x,y,k=0;do{x=2+rnd()*(w-4);y=2+rnd()*(h-4)}while(k++<40&&G.balls.some(b=>Math.hypot(b.x-x,b.y-y)<3));const s=HR_SP[G.mode]*(.92+rnd()*.16);G.balls.push({x,y,vx:rnd()<.5?s:-s,vy:rnd()<.5?s:-s,c:i})}return G}
const hrSolid=(G,x,y)=>{const a=Math.floor(x-HR_R),b=Math.floor(x+HR_R),c=Math.floor(y-HR_R),d=Math.floor(y+HR_R);if(a<0||c<0||b>=G.w||d>=G.h)return true;for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)if(G.cells[j*G.w+i])return true;return false};
/* start a wall at a square: dir 'v' goes up and down, 'h' goes left and right. Each half remembers how far it has to go */
function hrBuild(G,cx,cy,dir){if(G.wall||G.out||cx<0||cy<0||cx>=G.w||cy>=G.h||G.cells[cy*G.w+cx])return false;const at=k=>dir=='v'?(cy+k)*G.w+cx:cy*G.w+cx+k,free=k=>{const x=dir=='v'?cx:cx+k,y=dir=='v'?cy+k:cy;return x>=0&&y>=0&&x<G.w&&y<G.h&&!G.cells[y*G.w+x]};
  let a=1,b=0;while(free(-a))a++;while(free(1+b))b++;G.wall={x:cx,y:cy,dir,A:{n:a,len:0,on:1},B:{n:b,len:0,on:b>0?1:0}};G.ev.push(['build',cx,cy]);return true}
const hrBox=(W,k)=>{const h=W[k],s=k=='A';if(W.dir=='v')return[W.x,s?W.y+1-h.len:W.y+1,W.x+1,s?W.y+1:W.y+1+h.len];return[s?W.x+1-h.len:W.x+1,W.y,s?W.x+1:W.x+1+h.len,W.y+1]};
function hrFill(G){const see=new Uint8Array(G.w*G.h),q=[];for(const b of G.balls){const k=Math.floor(b.y)*G.w+Math.floor(b.x);if(!see[k]&&!G.cells[k]){see[k]=1;q.push(k)}}
  while(q.length){const k=q.pop(),x=k%G.w;for(const j of [x>0?k-1:-1,x<G.w-1?k+1:-1,k-G.w,k+G.w])if(j>=0&&j<see.length&&!see[j]&&!G.cells[j]){see[j]=1;q.push(j)}}
  const add=[];for(let k=0;k<see.length;k++)if(!see[k]&&!G.cells[k]){G.cells[k]=1;add.push(k)}G.pct=Math.floor(G.cells.reduce((a,c)=>a+c,0)/G.cells.length*100);return add}
function hrStep(G,dt){if(G.out)return;G.t+=dt;G.time-=dt;const n=Math.max(1,Math.ceil(dt*HR_SP[G.mode]*1.1/.22));dt/=n;
  for(let s=0;s<n&&!G.out;s++){for(const b of G.balls){const x=b.x+b.vx*dt;if(hrSolid(G,x,b.y)){b.vx=-b.vx;b.hit=1}else b.x=x;const y=b.y+b.vy*dt;if(hrSolid(G,b.x,y)){b.vy=-b.vy;b.hit=1}else b.y=y}
    const W=G.wall;if(!W)continue;for(const k of ['A','B']){const h=W[k];if(!h.on)continue;h.len=Math.min(h.n,h.len+HR_GROW*dt);const [x0,y0,x1,y1]=hrBox(W,k),b=G.balls.find(b=>b.x+HR_R>x0&&b.x-HR_R<x1&&b.y+HR_R>y0&&b.y-HR_R<y1);
        if(b){h.on=0;G.lives--;G.ev.push(['break',b.x,b.y,k]);if(W.dir=='v')b.vx=-b.vx;else b.vy=-b.vy;if(G.lives<=0){G.out='lives';G.ev.push(['out']);break}continue}
        if(h.len>=h.n){h.on=0;for(let i=0;i<h.n;i++){const j=k=='A'?-i:1+i;G.cells[W.dir=='v'?(W.y+j)*G.w+W.x:W.y*G.w+W.x+j]=1}const add=hrFill(G);G.ev.push(['shut',add,G.pct]);if(G.pct>=HR_NEED){G.out='clear';G.ev.push(['clear']);break}}}
    if(!W.A.on&&!W.B.on)G.wall=null}
  if(!G.out&&G.time<=0){G.time=0;G.out='time';G.ev.push(['out'])}}
const hrPay=G=>({room:(G.pct-HR_NEED)*10*G.lv+G.pct*G.lv,lives:G.lives*50,time:Math.floor(G.time)*2});
