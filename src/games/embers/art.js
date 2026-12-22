/* ---------- Embers: pictures, all drawn by the page (no image files) ---------- */
const EM_COL={0:'#4fd6c2',1:'#f0596b',2:'#f2c14e',3:'#ab97ff',4:'#e4e8f2','-1':'#8993a6'};
function emHash(x,y,z){let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,2147483647-1640531527|0)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function emNz(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),w=f(z-Z),l=(a,b,t)=>a+(b-a)*t;
  const c=k=>l(l(emHash(X,Y,Z+k),emHash(X+1,Y,Z+k),u),l(emHash(X,Y+1,Z+k),emHash(X+1,Y+1,Z+k),u),v);return l(c(0),c(1),w)}
function emFbm(x,y,z,o){let a=.5,n=0,t=0;for(let i=0;i<o;i++){n+=a*emNz(x,y,z);t+=a;a*=.5;x=x*2.03+7.1;y=y*2.03+3.7;z=z*2.03+1.9}return n/t}
const emMix=(a,b,t)=>{t=Math.max(0,Math.min(1,t));return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const EM_AIR={garden:[110,180,255],ocean:[90,170,255],desert:[255,200,140],iron:[210,150,120],lava:[255,110,40],ice:[180,225,255],city:[150,170,220],throne:[255,215,150]};
const emArtC={};
function emPlanet(t,look,px){ // a lit ball with weather, seas, cracks or city lights, by kind of world. Kept once drawn
  const key=t+look+'_'+px;if(emArtC[key])return emArtC[key];
  const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d'),im=g.createImageData(px,px),d=im.data,R=px*.40,o=px/2,s=(look%997)*1.37,oct=px>120?6:4,air=EM_AIR[t],tilt=((look>>3)%100)/100-.5,ct=Math.cos(tilt),st=Math.sin(tilt);
  for(let j=0;j<px;j++)for(let i=0;i<px;i++){const X=(i-o+.5)/R,Y=(j-o+.5)/R,r2=X*X+Y*Y,k=(j*px+i)*4,r=Math.sqrt(r2);
    if(r>1){const a=Math.max(0,1-(r-1)/.17);if(a>0){const lit=Math.max(0,.25-(X*.6+Y*.5)*.75);d[k]=air[0];d[k+1]=air[1];d[k+2]=air[2];d[k+3]=a*a*a*190*lit}if(r>1+1.2/R)continue}
    const Z=Math.sqrt(Math.max(0,1-r2)),x=X*ct-Y*st,y=X*st+Y*ct,n=emFbm(x*1.7+s,y*1.7+s*.7,Z*1.7,oct),lam=Math.max(0,-X*.56-Y*.46+Z*.69);
    let q,gl=null,sp=0;
    if(t=='garden'||t=='ocean'){const sea=t=='ocean'?.6:.49,m=emFbm(x*3+s,y*3,Z*3+9,3);
      if(n<sea){q=emMix([12,42,86],[36,116,158],(n-sea+.22)/.22);sp=Math.pow(Math.max(0,-X*.35-Y*.3+Z*.89),24)*.35}else q=emMix(emMix([48,110,58],[126,138,74],m*1.5-.3),[150,120,84],(n-sea)*5-.4);
      if(Math.abs(y)>.8+m*.16)q=[232,240,246];
      const cl=emFbm(x*2.2+s*2+Z,y*4.4,Z*2.2+5,oct);if(cl>.53)q=emMix(q,[248,250,255],(cl-.53)*7)}
    else if(t=='desert'){const b=Math.sin((y*5+n*3.4)*3.1)*.5+.5;q=emMix([150,92,54],[232,186,122],b*.65+n*.4);if(n>.62)q=emMix(q,[108,62,42],(n-.62)*5)}
    else if(t=='iron'){const m=emFbm(x*5+s,y*5,Z*5,3);q=emMix([74,56,54],[168,112,88],n*1.6-.35);q=emMix(q,[196,186,180],(m-.58)*3);const cr=emNz(x*5+s,y*5+3,Z*5);if(cr>.74)q=emMix(q,[44,34,36],(cr-.74)*7)}
    else if(t=='lava'){q=emMix([30,22,26],[84,58,54],n*1.4-.2);const cr=1-Math.abs(2*emFbm(x*2.4+s,y*2.4,Z*2.4+4,oct)-1),h=Math.max(0,(cr-.86)/.14);if(h>0)gl=[255,90+130*h*h,20+70*h*h*h,Math.min(1,h*1.5)]}
    else if(t=='ice'){q=emMix([128,170,204],[240,248,255],n*1.7-.35);const cr=1-Math.abs(2*emFbm(x*3+s,y*3,Z*3,4)-1);if(cr>.93)q=emMix(q,[60,112,160],(cr-.93)*9)}
    else{const land=n>.44,m=emNz(x*9+s,y*9,Z*9);q=land?emMix([66,72,92],[122,122,134],n*1.6-.3):[26,38,64];const u=Math.abs(Math.sin(x*26+n*3))*Math.abs(Math.sin(y*26+n*3));if(land&&m>.42&&u>.45)gl=t=='throne'?[255,214,130,Math.min(1,(m-.42)*4)]:[255,226,160,Math.min(1,(m-.42)*3)]}
    const sh=.05+lam*1.15,rim=Math.pow(1-Z,2.6)*.75*(lam+.12),aa=Math.max(0,Math.min(1,(1-r)*R+.5));
    for(let e=0;e<3;e++){let v=q[e]*sh+sp*255*lam+air[e]*rim;if(gl)v=v*(1-gl[3]*(1-lam*.55))+gl[e]*gl[3]*(1-lam*(t=='lava'?.2:.75));d[k+e]=Math.min(255,v)}
    d[k+3]=Math.max(d[k+3],255*aa)}
  g.putImageData(im,0,0);
  if(t=='throne'||t=='ice'&&look%3==0||t=='desert'&&look%4==0){ // rings, drawn behind then in front
    const f=document.createElement('canvas');f.width=f.height=px;const h=f.getContext('2d'),col=t=='throne'?'255,214,140':t=='ice'?'200,225,245':'226,196,150';
    const half=(a,b)=>{h.save();h.translate(o,o);h.rotate(-.32);h.scale(1,.26);[[1.2,.05,.55],[1.13,.028,.3]].forEach(([q,w,al])=>{h.beginPath();h.arc(0,0,R*q,a,b);h.lineWidth=R*w*2;h.strokeStyle=`rgba(${col},${al})`;h.stroke()});h.restore()};
    half(Math.PI,2*Math.PI);h.drawImage(c,0,0);half(0,Math.PI);return emArtC[key]=f}
  return emArtC[key]=c;
}
function emStars(g,W,H,seed,n){let s=seed;const r=()=>{s=Math.imul(s^s>>>15,2246822519)+0x9E3779B9|0;return((s^s>>>13)>>>0)/4294967296};for(let i=0;i<n;i++){const x=r()*W,y=r()*H,m=r(),q=m>.96?1.5:m>.8?1:.6;g.fillStyle=`rgba(${m>.5?'220,230,255':'255,226,200'},${.2+r()*.6})`;g.beginPath();g.arc(x,y,q*W/520+.25,0,7);g.fill()}}
function emSky(W,H,seed){ // the galaxy behind the map: dust lit from the middle by the old empire's glow
  const k=.25,w=Math.ceil(W*k),h=Math.ceil(H*k),a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d'),im=g.createImageData(w,h),s=seed%991;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=i/w,y=j/h*(H/W),n=emFbm(x*3+s,y*3,1.5,5),m=emFbm(x*5+s,y*5,8.5,4),cd=Math.hypot(x-.5,(j/h-.5)*1.05),e=Math.max(0,1-cd*2.1),v=Math.max(0,n-.4)*1.9,q=(j*w+i)*4;
    im.data[q]=9+v*34+e*e*70*n+Math.max(0,m-.55)*60*e;im.data[q+1]=12+v*40+e*e*36*n;im.data[q+2]=22+v*62+e*e*14*n;im.data[q+3]=255}
  g.putImageData(im,0,0);const c=document.createElement('canvas');c.width=W;c.height=H;const b=c.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(a,0,0,W,H);emStars(b,W,H,seed,240);return c;
}
/* little ship shapes, pointing right */
function emShipArt(g,k,x,y,s,col,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);const P=(f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
  const gr=g.createLinearGradient(-26,0,-10,0);gr.addColorStop(0,'rgba(255,150,60,0)');gr.addColorStop(1,'rgba(255,190,110,.95)');
  if(k=='r'){P(gr,[-22,-1.2],[-8,-2.2],[-8,2.2],[-22,1.2]);P('#c9d2e0',[12,0],[-6,-3.4],[-8,0],[-6,3.4]);P(col,[-1,-1.6],[-9,-7],[-6,-1.6]);P(col,[-1,1.6],[-9,7],[-6,1.6])}
  else if(k=='t'){P(gr,[-26,-2],[-13,-3.4],[-13,3.4],[-26,2]);P('#97a2b4',[12,-2.5],[8,-5.6],[-12,-5.6],[-13,5.6],[8,5.6],[12,2.5]);P('#6c778a',[6,-5.6],[2,-5.6],[2,5.6],[6,5.6]);P(col,[-3,-5.6],[-9,-5.6],[-9,5.6],[-3,5.6])}
  else{P(gr,[-34,-2.4],[-17,-4],[-17,4],[-34,2.4]);P('#aeb8c8',[24,0],[10,-4],[-14,-6],[-18,-3],[-18,3],[-14,6],[10,4]);P('#d9e0ea',[24,0],[10,-4],[-14,-6],[-10,-1.5]);P(col,[2,-5],[-7,-10],[-13,-10],[-10,-5.6]);P(col,[-2,5],[-8,8.6],[-13,8.6],[-11,5.6]);g.fillStyle='#ffe9b0';for(let i=0;i<5;i++)g.fillRect(-8+i*4,-.6,1.6,1.2)}
  g.restore()}
/* the picture above the news. k is what happened, w the world, p whose doing */
function emScene(cv,G,k,w,p){
  const W=cv.width=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)),H=cv.height=Math.round(cv.clientHeight*Math.min(2,devicePixelRatio||1)),g=cv.getContext('2d'),u=H/150;if(!W||!H)return;
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0a0f1c');bg.addColorStop(1,{lost:'#2b1016',fell:'#2b1016',siege:'#24131a',war:'#2b1016',rebel:'#2d1710',wonder:'#2a2110',beacon:'#33240d',took:'#0f2a2b',joined:'#0f2a2b'}[k]||'#131c33');g.fillStyle=bg;g.fillRect(0,0,W,H);
  emStars(g,W,H,(w?w.look:G.seed)+7,150);let s=(w?w.look:5)+G.year*31;const r=()=>{s=Math.imul(s^s>>>15,2246822519)+0x9E3779B9|0;return((s^s>>>13)>>>0)/4294967296},glow=(x,y,R,c,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.35,`rgba(${c},${a*.35})`);q.addColorStop(1,`rgba(${c},0)`);g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);g.globalCompositeOperation='source-over'};
  const px=W-H*.52,py=H*.66,big=Math.round(H*1.95);
  if(w)g.drawImage(emPlanet(w.t,w.look,Math.min(560,big)),px-big/2,py-big/2,big,big);
  const mine=EM_COL[0],their=EM_COL[p]||EM_COL['-1'],boom=n=>{for(let i=0;i<n;i++){const x=W*.3+r()*W*.42,y=H*(.15+r()*.6),R=(8+r()*20)*u;glow(x,y,R*1.7,'255,140,50',.9);glow(x,y,R*.6,'255,240,200',1)}},beam=(x,y,X,Y,c)=>{g.globalCompositeOperation='lighter';g.strokeStyle=c;g.lineCap='round';[[5,.18],[2,.6],[.8,1]].forEach(([w,a])=>{g.globalAlpha=a;g.lineWidth=w*u;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()});g.globalAlpha=1;g.globalCompositeOperation='source-over'},
    fleet=(x,y,n,col,dir,sc=1)=>{for(let i=0;i<n;i++)emShipArt(g,i%4==3?'r':i%3==2?'t':'c',x-(i%3)*34*u*dir*sc+r()*8*u,y+(Math.floor(i/3)*26+(i%3)*13)*u*sc,(i==0?1.25:.85)*u*sc,col,dir>0?.1:Math.PI-.1)};
  if(['took','took2','fell','lost','won','war','wrath'].includes(k)){const att=k=='fell'||k=='lost'&&p||k=='wrath'?their:k=='took2'?their:mine,dfn=k=='took'||k=='won'?EM_COL['-1']:mine;
    if(k=='wrath'){fleet(W*.45,H*.22,6,EM_COL[4],-1,1.1)}else{for(let i=0;i<5;i++)beam(W*(.2+r()*.14),H*(.2+r()*.5),W*(.52+r()*.2),H*(.2+r()*.5),r()<.6?att:'#ffb35c');fleet(W*.24,H*.26,5,att,1);if(k!='took')fleet(W*.6,H*.3,3,dfn,-1,.8);boom(k=='took'?3:6)}}
  else if(k=='siege')fleet(W*.42,H*.2,6,their,1);
  else if(k=='built'||k=='start'&&0)fleet(W*.42,H*.35,4,mine,-1);
  else if(k=='pirate'){fleet(W*.34,H*.3,3,'#5a6072',-1,.9);boom(1)}
  else if(k=='rebel'||k=='fever'){for(let i=0;i<9;i++)glow(px+(r()-.6)*H*.8,py+(r()-.55)*H*.7,(7+r()*14)*u,'255,110,40',.9)}
  else if(k=='refugees'||k=='admiral')fleet(W*.44,H*.24,k=='admiral'?4:7,EM_COL[4],1,k=='admiral'?1.1:.7);
  else if(k=='beacon'||k=='winbeacon'){const x=px-H*.05;g.globalCompositeOperation='lighter';const q=g.createLinearGradient(x-26*u,0,x+26*u,0);q.addColorStop(0,'rgba(255,190,90,0)');q.addColorStop(.5,'rgba(255,236,190,.95)');q.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=q;g.fillRect(x-26*u,0,52*u,H*.45);g.globalCompositeOperation='source-over';glow(x,H*.4,90*u,'255,190,90',1)}
  else if(k=='wonder'){g.save();g.translate(W*.3,H*.5);g.strokeStyle='#ffd98a';for(let i=0;i<3;i++){g.lineWidth=(4-i)*u;g.globalAlpha=1-i*.25;g.beginPath();g.ellipse(0,0,(46+i*13)*u,(16+i*5)*u,-.35+i*.5,0,7);g.stroke()}g.restore();glow(W*.3,H*.5,58*u,'255,205,120',.9)}
  else if(k=='age'){for(let i=0;i<16;i++){const a=i/16*6.28;beam(W*.3+Math.cos(a)*24*u,H*.5+Math.sin(a)*24*u,W*.3+Math.cos(a)*(44+r()*26)*u,H*.5+Math.sin(a)*(44+r()*26)*u,'#ffd98a')}glow(W*.3,H*.5,50*u,'255,225,160',1)}
  else if(k=='cut'||k=='hungry'||k=='broke'||k=='dry'){g.fillStyle='rgba(6,8,14,.35)';g.fillRect(0,0,W,H)}
  else if(k=='joined'||k=='free'||k=='strikers'){for(let i=0;i<22;i++)glow(W*(.15+r()*.75),H*(.08+r()*.5),(3+r()*9)*u,['255,190,90','120,230,210','255,120,150'][i%3],.9)}
  else if(k=='strike')glow(px-H*.2,py-H*.12,34*u,'255,150,50',1);
  else if(w){emShipArt(g,'t',W*.36,H*.36,.9*u,mine,.05);emShipArt(g,'r',W*.52,H*.2,.7*u,mine,.05)}
}
/* the other governors */
const EM_FACE={
 1:`<rect width="100" height="100" fill="#3a1219"/><path d="M0 70L100 20V100H0z" fill="#54202a"/><path d="M4 100c2-22 16-29 30-32h32c14 3 28 10 30 32z" fill="#7d1f2e"/><path d="M2 82l22-13 9 6-19 25H1zM98 82L76 69l-9 6 19 25h13z" fill="#d6a94d"/><path d="M34 66h32l-5 16H39z" fill="#4d121c"/><path d="M37 58h26v13l-13 9-13-9z" fill="#b9805f"/><path d="M30 34c0-15 9-22 20-22s20 7 20 22l-1 17c-2 10-10 18-19 18s-17-8-19-18z" fill="#cf9470"/><path d="M29 38c-2-20 8-29 21-29s23 9 21 29l-4-11c-10-4-24-4-34 0z" fill="#8d9099"/><path d="M34 40l12 3M66 40l-12 3" stroke="#5b5d64" stroke-width="3.2" stroke-linecap="round"/><path d="M38 46h7M55 46h7" stroke="#23171a" stroke-width="3" stroke-linecap="round"/><path d="M50 45l-3 11h6" fill="none" stroke="#a66e50" stroke-width="2"/><path d="M42 62h16" stroke="#7a3d33" stroke-width="2.6" stroke-linecap="round"/><path d="M62 35l5 20" stroke="#f0c3a8" stroke-width="1.8"/><circle cx="50" cy="90" r="5" fill="#d6a94d"/>`,
 2:`<rect width="100" height="100" fill="#3b2c0d"/><circle cx="50" cy="44" r="42" fill="#5a4313"/><path d="M8 100c3-20 18-27 32-29h20c14 2 29 9 32 29z" fill="#1f5a50"/><path d="M26 100l12-30 12 14 12-14 12 30z" fill="#e7b741"/><path d="M41 57h18v16l-9 9-9-9z" fill="#6f4430"/><path d="M50 2c17 0 23 11 21 23 5 7 3 15 0 19H29c-3-4-5-12 0-19C27 13 33 2 50 2z" fill="#241722"/><path d="M33 36c0-12 8-17 17-17s17 5 17 17l-1 12c-2 10-9 17-16 17s-14-7-16-17z" fill="#8a573d"/><path d="M32 36c5-9 11-12 18-12s13 3 18 12c1-14-7-21-18-21S31 22 32 36z" fill="#2f1e2c"/><path d="M37 38q5-4 10-1M53 37q5-3 10 1" fill="none" stroke="#2a1720" stroke-width="2"/><path d="M37 44q5-4 10 0q-5 3-10 0M53 44q5-4 10 0q-5 3-10 0" fill="#f6efe6"/><circle cx="42.5" cy="43.6" r="1.9" fill="#1d1016"/><circle cx="58" cy="43.6" r="1.9" fill="#1d1016"/><path d="M50 45l-2 8h4" fill="none" stroke="#6a3f2b" stroke-width="1.6"/><path d="M43 58q7-3 14 0q-7 6-14 0" fill="#b3344a"/><path d="M31 50v10M69 50v10" stroke="#e7b741" stroke-width="2"/><circle cx="31" cy="63" r="3.6" fill="#f5d36e"/><circle cx="69" cy="63" r="3.6" fill="#f5d36e"/><path d="M36 9l28 8M64 9L36 17" stroke="#f5d36e" stroke-width="2"/><circle cx="50" cy="13" r="3" fill="#ef5b6c"/>`,
 3:`<rect width="100" height="100" fill="#221c42"/><path d="M12 8h12v84H12zM30 8h7v84h-7zM64 8h10v84H64zM80 8h8v84h-8z" fill="#332a61"/><path d="M6 100c1-32 12-44 20-56C30 20 40 10 50 10s20 10 24 34c8 12 19 24 20 56z" fill="#5b47a5"/><path d="M27 100c-2-28 0-44 5-56 3-17 10-23 18-23s15 6 18 23c5 12 7 28 5 56z" fill="#3a2c74"/><path d="M34 42c0-13 7-19 16-19s16 6 16 19l-1 10c-2 9-9 15-15 15s-13-6-15-15z" fill="#e6bd9c"/><path d="M34 52c4 3 9 4 16 4s12-1 16-4c2 18-5 38-16 44-11-6-18-26-16-44z" fill="#efeaf5"/><path d="M42 57q8 5 16 0q-8-3-16 0" fill="#a4594f"/><path d="M36 37q6-4 11 0M53 37q5-4 11 0" fill="none" stroke="#efeaf5" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="45" r="5.6" fill="#bfe9ff" fill-opacity=".45" stroke="#e7c76b" stroke-width="1.8"/><circle cx="58" cy="45" r="5.6" fill="#bfe9ff" fill-opacity=".45" stroke="#e7c76b" stroke-width="1.8"/><path d="M47.6 45h4.8" stroke="#e7c76b" stroke-width="1.8"/><circle cx="42.6" cy="45.4" r="1.7" fill="#2b2140"/><circle cx="57.4" cy="45.4" r="1.7" fill="#2b2140"/><circle cx="84" cy="80" r="15" fill="#ffd98a" fill-opacity=".25"/><path d="M78 72h12l2 16H76z" fill="#ffd98a"/><path d="M79 72q5-8 10 0" fill="none" stroke="#e7c76b" stroke-width="2"/>`};
const emFace=(q,cls='')=>`<svg class="emface ${cls}" viewBox="0 0 100 100" aria-hidden="true">${EM_FACE[q]}</svg>`;
const EM_ICO={food:'<path d="M12 21V8M12 12c-4 0-6-2-6-5 4 0 6 2 6 5zM12 12c4 0 6-2 6-5-4 0-6 2-6 5zM12 17c-4 0-6-2-6-5 4 0 6 2 6 5zM12 17c4 0 6-2 6-5-4 0-6 2-6 5zM12 8c-2-2-2-4 0-6 2 2 2 4 0 6z" fill="#9ed36a"/>',metal:'<path d="M3 17l3-7h12l3 7zM8 9l2-4h4l2 4z" fill="#b9c4d6"/>',ember:'<path d="M12 2l5 8-5 12-5-12z" fill="#ff9142"/><path d="M12 2l5 8h-5z" fill="#ffc98a"/>',cred:'<circle cx="12" cy="12" r="9" fill="#f2c14e"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="#8a6516" stroke-width="2"/>',sci:'<circle cx="12" cy="12" r="3" fill="#b9a8ff"/><g fill="none" stroke="#b9a8ff" stroke-width="1.7"><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></g>',hull:'<path d="M22 12L8 7l-5 2 2 3-2 3 5 2z" fill="#cfd8e6"/>',fort:'<path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z" fill="#8fb1d9"/>'};
const emIco=k=>`<svg class="emico" viewBox="0 0 24 24" aria-hidden="true">${EM_ICO[k]}</svg>`;
