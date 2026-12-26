/* ---------- Mini Golf: the holes and how the ball rolls. No screen in here, so tests can play it (tests/arcade.js).
   A hole is 20 across and 30 tall. out: the outline. inn: walls inside it, [x0,y0,x1,y1]. sand, water: ovals [x,y,rx,ry]. moat: a ring of water with a bridge at the bottom.
   bump: round bumpers [x,y,r]. hill: [x,y,w,h,ax,ay], ground that pushes the ball. bowl: [x,y,r0,r1,a], a round slope that pulls in (or pushes out, below 0).
   mill: [x,y,arm,arms,turning speed]. slide: [x,y,w,h,how far,seconds for a round trip]. tube: [in x,in y,out x,out y] ---------- */
const gfBox=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],GF_R=.36,GF_EDGE=.3,GF_MAX=31,GF_TOP=8;
const GF=[
 {n:'Straight Shot',par:2,tee:[10,24],cup:[10,6],out:gfBox(6,3,14,27)},
 {n:'Around the Corner',par:2,tee:[6,24],cup:[15.5,7],out:[[3,4],[18,4],[18,10],[9,10],[9,27],[3,27]]},
 {n:'Day at the Beach',par:2,tee:[10,24],cup:[10,6],out:gfBox(4,3,16,27),sand:[[10,14.5,3.4,2.6],[5.6,8.5,1.5,3],[14.4,8.5,1.5,3]]},
 {n:'Bumper Crop',par:2,tee:[10,24],cup:[10,6],out:gfBox(3,3,17,27),bump:[[10,11,1.2],[6,13.5,1],[14,13.5,1],[8,17.5,1],[12,17.5,1]]},
 {n:'The Windmill',par:3,tee:[10,24],cup:[10,6],out:gfBox(4,3,16,27),inn:[[4,11,8.1,12.2],[11.9,11,16,12.2]],mill:[[10,15.8,3.2,3,1.1]]},
 {n:'Duck Pond',par:3,tee:[10,24],cup:[10,6],out:gfBox(2,3,18,27),water:[[10,14.5,4.8,3.8]]},
 {n:'Down the Drainpipe',par:3,tee:[10,25],cup:[6.5,6],out:gfBox(4,3,16,28),inn:[[4,13,16,15]],tube:[[10,16.7,10,11.4]],sand:[[13.8,20,1.8,2]]},
 {n:'Over the Hill',par:2,tee:[10,25],cup:[10,6],out:gfBox(5,3,15,28),hill:[[5,11,10,5,0,15]]},
 {n:'Rush Hour',par:3,tee:[10,25],cup:[10,6],out:gfBox(3,3,17,28),slide:[[10,18.5,5,1.4,4.2,3.6],[10,11.5,5,1.4,-4.2,2.9]]},
 {n:'Zigzag',par:4,tee:[6,25.5],cup:[6,6],out:gfBox(3,3,17,28),inn:[[3,20.5,12,21.5],[8,15,17,16],[3,9.5,12,10.5]]},
 {n:'The Salad Bowl',par:2,tee:[10,25],cup:[10,9],out:gfBox(2,2,18,28),bowl:[[10,9,0,5.6,8]],bump:[[10,18,1.6]]},
 {n:'Pinball',par:3,tee:[10,26],cup:[10,6],out:gfBox(3,3,17,28),bump:[[6.5,9,1],[13.5,9,1],[10,12.5,1.3],[6.8,16,1],[13.2,16,1],[10,20,1.2]],hill:[[3.2,19,2.2,3,0,-45],[14.6,19,2.2,3,0,-45]]},
 {n:'Three Trains',par:3,tee:[10,26],cup:[10,5.5],out:gfBox(3,3,17,28),slide:[[10,21,6,1.2,3.6,4.4],[10,15.5,6,1.2,-3.6,3.3],[10,10,6,1.2,3.6,2.5]]},
 {n:'Castle Moat',par:3,tee:[10,26],cup:[10,9],out:gfBox(2,2,18,28),moat:[[10,9,3.2,5.2,1.35]]},
 {n:'The Snake',par:4,tee:[4.5,25.5],cup:[4.5,5.5],out:[[2,3],[18,3],[18,19],[7,19],[7,28],[2,28],[2,14],[13,14],[13,8],[2,8]],sand:[[15.5,11,1.6,1.4]]},
 {n:'Pick a Pipe',par:2,tee:[10,25.5],cup:[5,6],out:gfBox(2,3,18,28),inn:[[2,13,18,15],[9.5,7,10.5,13]],tube:[[5,16.7,5,11.4],[15,16.7,15,11.4]],bump:[[5.6,20.5,1.1]],sand:[[14,6.5,2.6,1.6]]},
 {n:'Double Trouble',par:3,tee:[10,26],cup:[10,5],out:gfBox(4,2,16,28),inn:[[4,18.2,6,19.8],[14,18.2,16,19.8],[4,10.7,6,12.3],[14,10.7,16,12.3]],mill:[[10,19,3.5,3,1.1],[10,11.5,3.5,3,-1.4]]},
 {n:'The Volcano',par:3,tee:[10,26],cup:[10,10],out:gfBox(2,2,18,28),bowl:[[10,10,1.4,4.8,-11]]}];
const GF_COURSE={f1:[0,1,2,3,4,5,6,7,8],f2:[9,10,11,12,13,14,15,16,17],f3:[...Array(18).keys()]};
function gfSegs(h){if(h.segs)return h.segs;const o=[],p=l=>l.forEach((a,i)=>o.push([...a,...l[(i+1)%l.length]]));p(h.out);(h.inn||[]).forEach(b=>p(gfBox(...b)));return h.segs=o}
const gfIn=(p,x,y)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r},gfOval=(o,x,y)=>((x-o[0])/o[2])**2+((y-o[1])/o[3])**2<1;
const gfSlide=(s,t)=>{const a=t*6.2832/s[5];return{x:s[0]+Math.sin(a)*s[4],v:Math.cos(a)*s[4]*6.2832/s[5]}};
const gfWet=(h,x,y)=>(h.water||[]).some(o=>gfOval(o,x,y))||(h.moat||[]).some(([a,b,r0,r1,g])=>{const d=Math.hypot(x-a,y-b);return d>r0&&d<r1&&!(Math.abs(x-a)<g&&y>b)});
function gfHole(G,i){const h=GF[i];Object.assign(G,{i,n:0,x:h.tee[0],y:h.tee[1],vx:0,vy:0,st:'rest',t:0,roll:0,fx:h.tee[0],fy:h.tee[1],ev:[]})}
function gfHit(G,a,p){if(G.st!='rest')return false;p=Math.max(.04,Math.min(1,p));const v=GF_MAX*Math.pow(p,1.15);G.vx=Math.cos(a)*v;G.vy=Math.sin(a)*v;G.fx=G.x;G.fy=G.y;G.n++;G.st='roll';G.roll=0;G.ev.push(['hit',p]);return true}
function gfStep(G,dt){if(G.st=='in'||G.st=='up')return;for(let n=Math.ceil(dt/.00417),d=dt/n;n--;){gfSub(G,d);if(G.st=='in'||G.st=='up')return}}
function gfBounce(G,px,py,rad,wx,wy,e,k){const dx=G.x-px,dy=G.y-py,d=Math.hypot(dx,dy);if(d>=rad||d<1e-6)return false;const nx=dx/d,ny=dy/d;G.x=px+nx*rad;G.y=py+ny*rad;const v=(G.vx-wx)*nx+(G.vy-wy)*ny;if(v<0){G.vx-=(1+e)*v*nx;G.vy-=(1+e)*v*ny;if(v<-1.5)G.ev.push(['bounce',Math.min(1,-v/20),k])}return true}
function gfNear(G,x0,y0,x1,y1){const a=x1-x0,b=y1-y0,q=Math.max(0,Math.min(1,((G.x-x0)*a+(G.y-y0)*b)/(a*a+b*b||1)));return[x0+a*q,y0+b*q]}
function gfSub(G,d){const h=GF[G.i];G.t+=d;let ax=0,ay=0,hit=false;for(const [x,y,w,q,a,b] of h.hill||[])if(G.x>x&&G.x<x+w&&G.y>y&&G.y<y+q){ax+=a;ay+=b}
  for(const [x,y,r0,r1,a] of h.bowl||[]){const e=Math.hypot(G.x-x,G.y-y);if(e>r0&&e<r1&&e>.05){ax+=(x-G.x)/e*a;ay+=(y-G.y)/e*a}}
  const sand=(h.sand||[]).some(o=>gfOval(o,G.x,G.y)),fr=(sand?26:4.6)+(G.roll>14?(G.roll-14)*6:0),A=Math.hypot(ax,ay);
  if(G.st=='roll'){G.roll+=d;G.vx+=ax*d;G.vy+=ay*d;let v=Math.hypot(G.vx,G.vy);const nv=Math.max(0,v-(fr+v*.22)*d);if(v>0){G.vx*=nv/v;G.vy*=nv/v}G.x+=G.vx*d;G.y+=G.vy*d}
  const R=GF_R+GF_EDGE;for(const s of gfSegs(h)){const [px,py]=gfNear(G,...s);if(gfBounce(G,px,py,R,0,0,.76,'wall'))hit=true}
  for(const [x,y,r] of h.bump||[])if(gfBounce(G,x,y,r+GF_R,0,0,1.12,'bump')){hit=true;G.bz=[x,y,G.t]}
  for(const m of h.mill||[])for(let k=0;k<m[3];k++){const a=m[4]*G.t+k*6.2832/m[3],[px,py]=gfNear(G,m[0],m[1],m[0]+Math.cos(a)*m[2],m[1]+Math.sin(a)*m[2]);if(gfBounce(G,px,py,GF_R+.24,-(py-m[1])*m[4],(px-m[0])*m[4],.6,'mill'))hit=true}
  for(const s of h.slide||[]){const q=gfSlide(s,G.t),px=Math.max(q.x-s[2]/2,Math.min(q.x+s[2]/2,G.x)),py=Math.max(s[1]-s[3]/2,Math.min(s[1]+s[3]/2,G.y));if(px==G.x&&py==G.y){G.y=G.y<s[1]?s[1]-s[3]/2-GF_R-.02:s[1]+s[3]/2+GF_R+.02;G.vy=(G.y<s[1]?-1:1)*Math.max(2,Math.abs(G.vy));hit=true}else if(gfBounce(G,px,py,GF_R,q.v,0,.6,'slide'))hit=true}
  if(!gfIn(h.out,G.x,G.y)||(h.inn||[]).some(b=>G.x>b[0]&&G.x<b[2]&&G.y>b[1]&&G.y<b[3])){G.x=G.fx;G.y=G.fy;G.vx=G.vy=0} // squeezed through something: back where it was hit from
  const v=Math.hypot(G.vx,G.vy);if(G.st=='rest'){if(hit&&v>.3){G.st='roll';G.roll=0}return}
  const c=Math.hypot(G.x-h.cup[0],G.y-h.cup[1]);if(c<.62&&v<12||c<.34&&v<17){G.x=h.cup[0];G.y=h.cup[1];G.vx=G.vy=0;G.st='in';G.ev.push(['in',G.n]);return}
  for(const u of h.tube||[])if(Math.hypot(G.x-u[0],G.y-u[1])<.95){G.x=u[2];G.y=u[3];const s=Math.max(6,Math.min(16,v*.8)),k=(((G.n*7+u[0]*3)%5)-2)*.05;G.vx=Math.sin(k)*s;G.vy=-Math.cos(k)*s;G.ev.push(['tube',u[2],u[3]])}
  if(gfWet(h,G.x,G.y)){G.ev.push(['splash',G.x,G.y]);G.n++;G.x=G.fx;G.y=G.fy;G.vx=G.vy=0;gfRest(G);return}
  if(v<.14&&A<=fr)gfRest(G)}
function gfRest(G){G.vx=G.vy=0;if(G.n>=GF_TOP){G.n=GF_TOP;G.st='up';G.ev.push(['up'])}else{G.st='rest';G.ev.push(['rest'])}}
