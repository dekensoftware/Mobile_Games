/* ---------- win celebrations ---------- */
const fxC=document.createElement('canvas');fxC.id='fx';fxC.hidden=true;document.body.appendChild(fxC);
function fxCard(ctx,c,x,y,w,h){
  ctx.fillStyle='#fff';ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(x,y,w,h,w*.1);else ctx.rect(x,y,w,h);ctx.fill();ctx.stroke();
  ctx.fillStyle=red(c.s)?'#c8102e':'#16181d';ctx.textAlign='left';ctx.textBaseline='top';
  ctx.font=`700 ${Math.round(w*.62)}px "Barlow Condensed",sans-serif`;ctx.fillText(RK[c.r],x+w*.08,y+h*.04);
  ctx.font=`${Math.round(w*.74)}px "Apple Symbols","Segoe UI Symbol",sans-serif`;ctx.textAlign='right';ctx.textBaseline='bottom';ctx.fillText(SU[c.s],x+w*.94,y+h*.98);
}
/* ---- little sound effects (Settings › Sound effects) ---- */
function sfx(kind){if(netHL)return;
  if(D.set.sfx===false)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state=='suspended')actx.resume()}catch(e){return}
  const t=actx.currentTime,noise=(dur,f0,f1,vol,q=1)=>{const n=Math.floor(actx.sampleRate*dur),b=actx.createBuffer(1,n,actx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const src=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain();src.buffer=b;f.type='lowpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);src.connect(f).connect(g).connect(actx.destination);src.start(t)};
  if(kind=='boom'){noise(1.6,2400,60,.9);const o=actx.createOscillator(),g=actx.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(30,t+.6);g.gain.setValueAtTime(.8,t);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.7)}
  else if(kind=='pop')noise(.18,1800,200,.35);
  else if(kind=='fire')noise(.9,900,300,.25,4);
  else noise(.35,500,3000,.2,6); // whoosh
}
/* thrown-away cards leave the table in style: a different trick each time */
const TOSS=['fire','poof','fly','hole','rocket','sparkle','melt','zap'];
if(location.hash=='#fxtest')window.__fx={TOSS,get S(){return S},msAct};
function tossFx(ids){if(netHL)return;
  const kind=TOSS[Math.floor(Math.random()*TOSS.length)];
  let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  if(rm)return;
  const br=board.getBoundingClientRect();
  ids.forEach((id,k)=>{const e=els[id];if(!e||!e.animate)return;const r=e.getBoundingClientRect();if(!r.width)return;
    const w=document.createElement('div');w.className='toss';w.style.cssText=`left:${r.left-br.left}px;top:${r.top-br.top}px;width:${r.width}px;height:${r.height}px`;
    const c=e.cloneNode(true);c.classList.remove('hint','dim','mini');c.style.cssText=`transform:scale(${r.width/e.offsetWidth});transform-origin:0 0;transition:none;visibility:visible;z-index:auto`;w.appendChild(c);board.appendChild(w);
    e.style.visibility='hidden';
    const d=k*110,cx=r.width/2,cy=r.height/2,A=(f,o)=>w.animate(f,Object.assign({delay:d,fill:'forwards',easing:'ease-in'},o));
    const bits=(ch,n,f,o)=>{for(let i=0;i<n;i++){const b=document.createElement('span');b.className='tbit';b.textContent=ch;b.style.left=cx+'px';b.style.top=cy+'px';w.appendChild(b);
      b.animate(f(i),Object.assign({delay:d+(o&&o.stag?i*o.stag:0),duration:700,fill:'forwards',easing:'ease-out'},o||{}))}};
    const rnd=(a,b)=>a+Math.random()*(b-a);let an,dur=800;
    if(kind=='fire'){dur=1100;an=A([{filter:'none',opacity:1,transform:'none'},{filter:'sepia(1) saturate(4) hue-rotate(-20deg) brightness(1.2)',opacity:1,offset:.35},{filter:'sepia(1) brightness(.15)',opacity:.9,transform:'scale(.85) translateY(-6px)',offset:.75},{filter:'brightness(0)',opacity:0,transform:'scale(.4) translateY(-20px)'}],{duration:dur});
      bits('🔥',6,i=>[{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)}px,${rnd(0,cy)}px) scale(.4)`,opacity:0},{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)*.6}px,${rnd(-cy*.2,cy*.4)}px) scale(1.3)`,opacity:1,offset:.4},{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)*.3}px,${-cy*1.6}px) scale(.5)`,opacity:0}],{duration:1000,stag:60})}
    else if(kind=='poof'){an=A([{transform:'none',opacity:1},{transform:'scale(1.15)',opacity:1,offset:.25},{transform:'scale(0)',opacity:0}],{duration:450,delay:d+150});
      bits('💨',7,i=>{const a=i/7*6.28;return[{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*cx*1.6}px,${Math.sin(a)*cy*1.3}px) scale(1.4)`,opacity:.9,offset:.5},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*cx*2.2}px,${Math.sin(a)*cy*1.8}px) scale(1.8)`,opacity:0}]},{duration:900,delay:d+250})}
    else if(kind=='fly'){const a=rnd(0,6.28),D_=Math.max(br.width,br.height)*1.2;an=A([{transform:'none'},{transform:`translate(${Math.cos(a)*D_}px,${Math.sin(a)*D_}px) rotate(${rnd(540,1080)*(Math.random()<.5?-1:1)}deg) scale(.6)`}],{duration:dur,easing:'cubic-bezier(.5,0,.9,.6)'})}
    else if(kind=='hole'){bits('🕳️',1,()=>[{transform:'translate(-50%,-50%) scale(0)',opacity:0},{transform:'translate(-50%,-50%) scale(2.4)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) scale(2.4)',opacity:1,offset:.8},{transform:'translate(-50%,-50%) scale(0)',opacity:0}],{duration:1100});
      dur=1000;an=A([{transform:'none',opacity:1},{transform:'rotate(720deg) scale(0)',opacity:.2}],{duration:800,delay:d+250,easing:'cubic-bezier(.6,0,.9,.5)'})}
    else if(kind=='rocket'){bits('🚀',1,()=>[{transform:`translate(-50%,0) translate(0,${cy}px) rotate(-45deg) scale(1.6)`,opacity:0},{transform:`translate(-50%,0) translate(0,${cy}px) rotate(-45deg) scale(1.6)`,opacity:1,offset:.25},{transform:`translate(-50%,0) translate(0,${-br.height*1.3}px) rotate(-45deg) scale(1.6)`,opacity:1}],{duration:1000,easing:'ease-in'});
      bits('💨',4,i=>[{transform:`translate(-50%,-50%) translate(0,${cy*1.6}px) scale(.5)`,opacity:.9},{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)}px,${cy*2.2}px) scale(1.5)`,opacity:0}],{delay:d+250,duration:800,stag:90});
      an=A([{transform:'none'},{transform:'translateY(4px)',offset:.25},{transform:`translateY(${-br.height*1.3}px)`}],{duration:1000})}
    else if(kind=='sparkle'){an=A([{opacity:1,transform:'none',filter:'none'},{opacity:1,filter:'brightness(2.2)',transform:'scale(1.05)',offset:.4},{opacity:0,transform:'scale(.2)',filter:'brightness(3)'}],{duration:700});
      bits('✨',8,i=>{const a=i/8*6.28;return[{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*cx*2}px,${Math.sin(a)*cy*1.5}px) scale(1.2) rotate(180deg)`,opacity:0}]},{delay:d+200})}
    else if(kind=='melt'){dur=1100;w.style.transformOrigin='50% 100%';an=A([{transform:'none',filter:'none'},{transform:'scaleY(.6) scaleX(1.1)',filter:'blur(1px)',offset:.5},{transform:'scaleY(0) scaleX(1.4)',filter:'blur(3px)',opacity:.3}],{duration:dur});
      bits('💧',4,i=>[{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)*.8}px,${cy}px)`,opacity:0},{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)*.8}px,${cy}px)`,opacity:1,offset:.3},{transform:`translate(-50%,-50%) translate(${rnd(-cx,cx)*.8}px,${cy*2.4}px)`,opacity:0}],{delay:d+300,duration:900,stag:100,easing:'ease-in'})}
    else { // zap
      bits('⚡',2,i=>[{transform:`translate(-50%,-50%) translate(${i?cx*.4:-cx*.4}px,${-cy*1.4}px) scale(1.8)`,opacity:0},{transform:`translate(-50%,-50%) translate(${i?cx*.2:-cx*.2}px,${-cy*.3}px) scale(2)`,opacity:1,offset:.2},{opacity:1,offset:.5},{transform:`translate(-50%,-50%) translate(0,0) scale(2)`,opacity:0}],{duration:600});
      an=A([{transform:'none',filter:'none'},{transform:'translate(-3px,1px)',filter:'brightness(3)',offset:.2},{transform:'translate(3px,-1px)',filter:'invert(1)',offset:.35},{transform:'translate(-2px,0)',filter:'brightness(3)',offset:.5},{transform:'scale(1.1)',filter:'brightness(4)',opacity:1,offset:.65},{transform:'scale(0)',opacity:0}],{duration:850})}
    setTimeout(()=>w.remove(),d+dur+500);
  });
  setTimeout(()=>sfx(kind=='fire'?'fire':kind=='poof'||kind=='sparkle'?'pop':kind=='zap'?'pop':'whoosh'),40);
}
/* Minesweeper: the mine you hit goes off, and sets off the rest */
function msBoom(done){
  done=ending(done);
  let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  const ctx=fxC.getContext&&fxC.getContext('2d'),cell=msCs[S.boom];
  sfx('boom');if(navigator.vibrate)try{navigator.vibrate([60,40,200])}catch(e){}
  if(rm||!ctx||!cell)return setTimeout(done,700);
  const dpr=Math.min(2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;
  fxC.width=W*dpr;fxC.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);fxC.hidden=false;fxC.style.opacity=1;
  const ctr=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]};
  const [x0,y0,cs]=ctr(cell),big=Math.max(70,Math.min(W,H)*.35);
  // the other mines go off in a chain, nearest first
  const others=[];S.g.forEach((v,i)=>{if(i!=S.boom&&(v&1)&&!(v&4)){const r=msCs[i].getBoundingClientRect();if(r.bottom>0&&r.top<H&&r.right>0&&r.left<W){const [x,y]=ctr(msCs[i]);others.push([x,y,Math.hypot(x-x0,y-y0)])}}});
  others.sort((a,b)=>a[2]-b[2]);
  const blasts=[{x:x0,y:y0,t:0,R:big}],step=Math.min(140,1300/Math.max(1,others.length));
  others.slice(0,30).forEach((o,k)=>blasts.push({x:o[0],y:o[1],t:350+k*step,R:Math.max(28,cs*1.8)}));
  const parts=[];
  blasts.forEach((b,k)=>{const n=k?14:70;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(k?.5:1)*(1+Math.random()*5)*b.R/60;
    parts.push({b,a,v,x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(k?1:2),s:(k?2:3)+Math.random()*4,kind:Math.random()<.35?'debris':'spark',life:700+Math.random()*700})}
    for(let i=0;i<(k?3:14);i++)parts.push({b,x:b.x+(Math.random()-.5)*b.R*.6,y:b.y+(Math.random()-.5)*b.R*.4,vx:(Math.random()-.5)*.6,vy:-.4-Math.random()*.8,s:b.R*(.25+Math.random()*.3),kind:'smoke',life:1400+Math.random()*900})});
  const ms=$('ms');if(ms.animate)ms.animate([0,1,2,3,4,5,6,7].map(i=>({transform:i==7?'none':`translate(${(Math.random()-.5)*18*(1-i/7)}px,${(Math.random()-.5)*18*(1-i/7)}px)`})),{duration:450});
  const t0=performance.now(),last=350+Math.min(30,others.length)*step+2300;let raf=0,ended=false,popped=new Set([0]);
  const finish=()=>{if(ended)return;ended=true;fxStop=null;cancelAnimationFrame(raf);fxC.onclick=null;fxC.style.opacity=0;setTimeout(()=>{fxC.hidden=true;ctx.clearRect(0,0,W,H)},420);done()};
  fxC.onclick=fxStop=finish;
  const frame=now=>{const T=now-t0;ctx.clearRect(0,0,W,H);
    if(T<120){ctx.fillStyle=`rgba(255,250,220,${.85*(1-T/120)})`;ctx.fillRect(0,0,W,H)}
    parts.forEach(p=>{if(p.kind!='smoke')return;const t=T-p.b.t-220;if(t<0||t>p.life)return;const q=t/p.life;p.x+=p.vx;p.y+=p.vy;const R=p.s*(1+q*1.5);ctx.fillStyle=`rgba(50,45,40,${.3*(1-q)*Math.min(1,t/300)})`;ctx.beginPath();ctx.arc(p.x,p.y,R,0,6.28);ctx.fill()});
    blasts.forEach((b,k)=>{const t=T-b.t;if(t<0)return;if(!popped.has(k)){popped.add(k);if(k%3==1)sfx('pop')}
      if(t<500){const q=t/500,R=b.R*(.3+q*1.3);ctx.strokeStyle=`rgba(255,255,255,${.6*(1-q)})`;ctx.lineWidth=4*(1-q)+1;ctx.beginPath();ctx.arc(b.x,b.y,R,0,6.28);ctx.stroke()}
      if(t<800){const q=t/800,R=b.R*(.35+.75*Math.sqrt(q)),g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,R);
        const f=Math.min(1,(1-q)*1.6);g.addColorStop(0,`rgba(255,255,235,${f})`);g.addColorStop(.3,`rgba(255,215,70,${f})`);g.addColorStop(.65,`rgba(245,100,20,${.9*f})`);g.addColorStop(1,'rgba(120,20,0,0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,R,0,6.28);ctx.fill()}});
    parts.forEach(p=>{if(p.kind=='smoke')return;const t=T-p.b.t;if(t<0||t>p.life)return;const q=t/p.life;
      if(p.kind=='smoke')return;
      p.vy+=.12;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;
      if(p.kind=='spark'){ctx.fillStyle=`rgba(255,${Math.floor(220-q*160)},${Math.floor(80-q*80)},${1-q})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s*(1-q*.6),0,6.28);ctx.fill()}
      else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(t/90);ctx.fillStyle=`rgba(70,60,55,${1-q})`;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.7);ctx.restore()}});
    if(T>last)return finish();raf=requestAnimationFrame(frame)};
  raf=requestAnimationFrame(frame);
}
function celebrate(kind,done){if(netHL)return;
  done=ending(done);
  let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  const ctx=fxC.getContext&&fxC.getContext('2d');
  if(rm||!ctx)return setTimeout(done,450);
  const dpr=Math.min(2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;
  fxC.width=W*dpr;fxC.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  fxC.hidden=false;fxC.style.opacity=1;
  let raf=0,ended=false;const t0=performance.now();
  const finish=()=>{if(ended)return;ended=true;fxStop=null;cancelAnimationFrame(raf);fxC.onclick=null;fxC.style.opacity=0;setTimeout(()=>{fxC.hidden=true;ctx.clearRect(0,0,W,H)},420);done()};
  fxC.onclick=fxStop=finish;
  if(kind=='cards'&&L&&L.cw&&S&&S.found){
    // the classic bouncing-card cascade off the foundations, leaving trails
    const br=board.getBoundingClientRect(),cw=L.cw,ch=L.ch,piles=S.found.map(p=>p.slice()),queue=[],act=[];
    for(let more=true;more;){more=false;piles.forEach(p=>{if(p.length){queue.push(p.pop());more=true}})}
    let next=t0;const g=.45*H/700;
    const step=now=>{
      if(now>=next&&queue.length){const c=queue.shift(),pp=P[c.id]||[0,0];act.push({c,x:br.left+pp[0],y:br.top+pp[1],vx:(2+Math.random()*4)*(Math.random()<.5?-1:1)*Math.max(1,W/420),vy:-Math.random()*7});next=now+200}
      for(let i=act.length-1;i>=0;i--){const a=act[i];a.vy+=g;a.x+=a.vx;a.y+=a.vy;if(a.y+ch>H){a.y=H-ch;a.vy=-a.vy*.72}fxCard(ctx,a.c,a.x,a.y,cw,ch);if(a.x<-cw-4||a.x>W+4)act.splice(i,1)}
      if((!queue.length&&!act.length)||now-t0>9000)return finish();
      raf=requestAnimationFrame(step);
    };
    raf=requestAnimationFrame(step);return;
  }
  const cols=['#ffd75e','#c8102e','#ffffff','#45a874','#1f5fd1','#ff9f43'],ps=[];
  for(let i=0;i<180;i++)ps.push({x:W/2+(Math.random()-.5)*W*.25,y:H*.38,vx:(Math.random()-.5)*15,vy:-Math.random()*15-4,r:Math.random()*6,vr:(Math.random()-.5)*.35,w:6+Math.random()*7,h:4+Math.random()*5,c:cols[i%cols.length]});
  const step=now=>{
    ctx.clearRect(0,0,W,H);
    for(const p of ps){p.vy+=.33;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w*Math.abs(Math.cos(p.r*1.7))+1,p.h);ctx.restore()}
    if(now-t0>2900)return finish();
    raf=requestAnimationFrame(step);
  };
  raf=requestAnimationFrame(step);
}

