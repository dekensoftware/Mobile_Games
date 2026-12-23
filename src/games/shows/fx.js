/* ---------- The game shows: lights and effects. gsShow(v,id,el,m,o) is called after a screen is painted; when something new has happened it sets off the sound, the lights and the flying bits.
   They all live in their own layers, so the show underneath is never touched. On the TV that's inside the 1280 by 720 stage; on a phone it's a layer over the show ---------- */
const gsCalm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;let gsLast={},gsHosts=new Set();
const GS_LOOK={quiz:'kn',wheel:'lw',survey:'sv',charts:'oc'};
/* the layer for effects */
function gsHost(el,m){const tv=m=='tv';let h=el._fx;if(!h||!h.isConnected){h=document.createElement('div');h.className='gsfx '+(tv?'tv':'ph');h.innerHTML='<canvas></canvas><div class="gsfl"></div><div class="gswl"></div>';h._tv=tv;h._p=[];if(tv)el.parentNode.insertBefore(h,el.nextSibling);else document.body.appendChild(h);el._fx=h;gsHosts.add(h)}
  if(tv){h._w=1280;h._h=720}else{const r=el.getBoundingClientRect();h._w=r.width;h._h=r.height;h.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`}h._el=el;h._s=tv?1:Math.min(1,.42+h._w/1600);h.style.setProperty('--w',h._w+'px');return h}
/* where something is, in the layer's own measurements */
function gsAt(h,e){if(!e)return[h._w/2,h._h*.45];const a=h.getBoundingClientRect(),b=e.getBoundingClientRect(),k=h._w/(a.width||1);return[(b.left+b.width/2-a.left)*k,(b.top+b.height/2-a.top)*k]}
/* confetti, coins, bills and sparks */
const GS_CF=['#ffd75e','#ff5a4e','#3d8bff','#6fd16a','#c86bff','#ff9f43','#ffffff'];
function gsBits(h,k,n,x,y,o={}){if(gsCalm())return;const s=h._s,max=h._tv?190:120;for(let i=0;i<n&&h._p.length<max;i++){const a=o.a==null?Math.random()*6.283:o.a+(Math.random()-.5)*(o.w||1),v=(o.v||520)*s*(.35+Math.random()*.75),rain=o.rain;
    h._p.push({k,x:rain?Math.random()*h._w:x,y:rain?-30-Math.random()*(o.d||500)*s:y,vx:rain?(Math.random()-.5)*60*s:Math.cos(a)*v,vy:rain?(170+Math.random()*190)*s:Math.sin(a)*v-(k=='spark'?0:160*s),g:(k=='spark'?260:rain?60:760)*s,r:Math.random()*6.283,vr:(Math.random()-.5)*(k=='coin'?16:9),z:(k=='coin'?17:k=='bill'?21:k=='spark'?4:9)*(s*.6+.4)*(.75+Math.random()*.5),c:o.c||GS_CF[i%7],t:0,l:k=='spark'?.7+Math.random()*.6:rain?6:2.6,w:Math.random()*6.283})}
  if(!h._on&&h._p.length){h._on=1;h._t=performance.now();requestAnimationFrame(()=>gsFrame(h))}}
function gsFrame(h){const c=h.firstChild,q=h._tv?.7:Math.min(1.5,devicePixelRatio||1),W=Math.round(h._w*q),H=Math.round(h._h*q);if(c.width!=W||c.height!=H){c.width=W;c.height=H}const g=c.getContext('2d'),now=performance.now(),dt=Math.min(.05,(now-h._t)/1000);h._t=now;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
  h._p=h._p.filter(p=>{p.t+=dt;p.vy+=p.g*dt;if(p.k!='spark'){p.vx*=1-dt*.9;if(p.k!='coin'&&p.vy>260*h._s)p.vy+=(230*h._s-p.vy)*dt*5}else{p.vx*=1-dt*1.6;p.vy*=1-dt*1.2}p.x+=p.vx*dt+(p.k=='bill'||p.k=='conf'?Math.sin(p.t*4+p.w)*40*dt:0);p.y+=p.vy*dt;p.r+=p.vr*dt;return p.t<p.l&&p.y<h._h+40});
  for(const p of h._p){const f=Math.cos(p.r),z=p.z;g.globalAlpha=Math.min(1,(p.l-p.t)*2.5);if(p.k=='spark'){g.setTransform(q,0,0,q,p.x*q,p.y*q);g.strokeStyle=p.c;g.lineWidth=z*.7;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(-p.vx*.05,-p.vy*.05);g.stroke();continue}
    if(p.k=='coin'){g.setTransform(q*Math.max(.12,Math.abs(f)),0,0,q,p.x*q,p.y*q);g.fillStyle='#b87a12';g.beginPath();g.arc(0,0,z,0,7);g.fill();g.fillStyle=f>0?'#ffd34d':'#f3b92c';g.beginPath();g.arc(0,0,z*.82,0,7);g.fill();g.fillStyle='#b87a12';g.font=`800 ${z*1.3}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,z*.08)}
    else{const a=p.w+p.t*(p.k=='bill'?.9:2),ca=Math.cos(a)*q,sa=Math.sin(a)*q;g.setTransform(ca,sa,-sa*f,ca*f,p.x*q,p.y*q);if(p.k=='bill'){g.fillStyle='#2f8f57';g.fillRect(-z,-z*.48,z*2,z*.96);g.fillStyle='#c9efcf';g.fillRect(-z*.88,-z*.36,z*1.76,z*.72);g.fillStyle='#2f8f57';g.beginPath();g.arc(0,0,z*.27,0,7);g.fill()}else{g.fillStyle=p.c;g.fillRect(-z*.5,-z*.75,z,z*1.5)}}}
  g.globalAlpha=1;if(h._p.length&&h.isConnected)requestAnimationFrame(()=>gsFrame(h));else{h._on=0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H)}}
const gsFire=(h,n)=>{for(let i=0;i<n;i++)setTimeout(()=>{if(h.isConnected)gsBits(h,'spark',26,h._w*(.15+Math.random()*.7),h._h*(.15+Math.random()*.35),{v:430,c:GS_CF[i%7]})},300+i*420)};
/* one soft wash of colored light */
function gsWash(h,c){const f=h.children[1];f.style.background=`radial-gradient(closest-side,transparent 30%,${c})`;if(f.animate)f.animate([{opacity:0},{opacity:.75,offset:.18},{opacity:0}],{duration:gsCalm()?900:750,easing:'ease-out'})}
/* whatever font this device has, the words stay on the screen */
const gsFit=(b,w)=>{const x=b.offsetWidth;if(x>w)b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)*w/x+'px'};
/* big words across the stage */
function gsWord(h,t,c='',ms=1500,sub=''){const e=document.createElement('div');e.className='gsw '+c+(gsCalm()?' calm':'');e.style.setProperty('--d',ms+'ms');e.style.setProperty('--n',Math.max(6,t.length));e.innerHTML=(/\bray\b/.test(c)?'<i></i>':'')+`<b>${gsE(t)}</b>${sub?`<em>${gsE(sub)}</em>`:''}`;if(!h._tv&&h._el.querySelector('.typing'))e.classList.add('hi');h.lastChild.appendChild(e);e.querySelectorAll('b,em').forEach(b=>gsFit(b,h._w*.93));while(h.lastChild.children.length>3)h.lastChild.firstChild.remove();setTimeout(()=>e.remove(),ms+60)}
/* the title, one letter at a time */
function gsLogo(h,k){const e=document.createElement('div'),t=GS[k].title,cut=t.lastIndexOf(' '),w=[t.slice(0,cut),t.slice(cut+1)];let n=0;e.className=`gslogo ${GS_LOOK[k]}${gsCalm()?' calm':''}`;e.innerHTML=`<i></i><div>${w.map(x=>`<p style="--n:${Math.max(7,...w.map(y=>y.length))}">${[...x].map(c=>c==' '?'&nbsp;':`<b style="--i:${n++}">${c}</b>`).join('')}</p>`).join('')}</div>`;h.lastChild.appendChild(e);const ps=[...e.querySelectorAll('p')];ps.forEach(p=>gsFit(p,h._w*.93));const z=Math.min(...ps.map(p=>parseFloat(getComputedStyle(p).fontSize)));ps.forEach(p=>p.style.fontSize=z+'px');setTimeout(()=>{if(h.isConnected)gsBits(h,'conf',h._tv?70:40,h._w/2,h._h*.45,{v:760})},1100);setTimeout(()=>e.remove(),3500)}
/* a number flying from the middle to somebody's money */
function gsFly(h,t,to,c=''){const e=document.createElement('div');e.className='gsfly '+c;e.textContent=t;h.lastChild.appendChild(e);const [x,y]=gsAt(h,to),k=h._el.querySelector('.kas'),a=k?gsAt(h,k):[h._w/2,h._h*.5];if(!e.animate||gsCalm())return setTimeout(()=>e.remove(),900);const T=(p,s)=>`translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) scale(${s})`;
  e.animate([{transform:T(a,.2),opacity:0},{transform:T(a,1.25),opacity:1,offset:.22},{transform:T(a,1),opacity:1,offset:.5},{transform:T([x,y],.4),opacity:.9}],{duration:1050,easing:'ease-in-out',fill:'both'}).onfinish=()=>{e.remove();if(!/bad/.test(c)&&h.isConnected)gsBits(h,'spark',14,x,y,{v:260,c:'#ffd75e'})}}
const gsShake=(el,k=1)=>{if(!el.animate||gsCalm())return;const d=[0,-9,8,-6,5,-3,0].map(x=>({transform:`translateX(${x*k}px)`}));(el.firstElementChild||el).animate(d,{duration:420})};

/* the lights behind the TV stage: beams from above and bulbs chasing around the edge */
function gsLights(T,kind){const e=document.createElement('div');e.className='gsbg '+GS_LOOK[kind];e.innerHTML='<i></i><i></i><i></i><i></i><u></u><u></u><s></s>';T.stage.insertBefore(e,T.stage.firstChild);T.bgl=e;return e}
const gsMood=v=>v.ph=='over'||['won','bend'].includes(v.ph)&&v.who>=0&&v.bw!==0||v.ph=='show'&&v.ok||v.ph=='end'&&v.k=='survey'?'win':gsBedFor(v)?'tense':v.ph=='intro'?'open':'';

function gsShow(v,id,el,m,o={}){const vol=o.vol||1,chk=o.chk||(()=>el.isConnected&&!document.hidden);el._loud=m!='pad';if(o.lights){const c=`gsbg ${GS_LOOK[v.k]} ${gsMood(v)}`;if(o.lights.className!=c)o.lights.className=c}
  if(o.bed)gsBedSet(gsBedFor(v),o.bed,chk);
  if(!v.ev||gsLast[id]===v.ev[0])return;const load=gsLast[id]===undefined;gsLast[id]=v.ev[0];if(load&&v.ev[0]>1)return;
  const h=gsHost(el,m);h._chk=chk;const e=v.ev[1],ph=v.ph,tv=m=='tv',k=v.k,first=e=='intro'&&v.ev[0]==1,hot=el.querySelector('.gscash,.gsp .hot,.est.hot'),mid=[h._w/2,h._h*.45];
  if(m=='pad'){if(e=='right'||e=='solve'||e=='wrong'||e=='bust'){const me=v.k=='survey'?(v.ph=='end'?v.wt:v.cur>=0?v.cur%2:-1)==v.me%2:(v.who>=0&&v.k!='charts'?v.who:v.cur)==v.me;if(me&&v.me>=0){const good=e=='right'||e=='solve';gsWash(h,good?'#38d17a':'#ff3b2e');if(good)gsBits(h,'conf',30,...mid)}}return}
  gsCue(v,vol,{first,deg:el._deg});
  const amt=v.amt||v.bet||v.val;
  switch(e){
    case 'intro':if(first){gsLogo(h,k);break}gsBits(h,'spark',30,...mid);break;
    case 'bet':if(k=='quiz')gsWord(h,ph=='bet'?'BIG BET!':'FINAL QUESTION','ray gold',1800);else if(k=='wheel')gsWord(h,'BONUS ROUND','ray gold',1800,'$25,000');else gsWord(h,ph=='steal'?'STEAL!':'SPEED ROUND',ph=='steal'?'red':'ray gold',ph=='steal'?1300:1800);gsBits(h,'spark',40,...mid,{v:800,c:'#ffe58a'});break;
    case 'buzz':gsWash(h,['#ffd75e','#5ec8ff','#ff8a5e','#8dff9a','#e08dff','#ffffff'][(v.who+6)%6]);if(tv&&hot)gsBits(h,'spark',18,...gsAt(h,hot),{v:300,c:'#fff'});break;
    case 'right':gsWash(h,'#38d17a');if(k=='quiz'){const a=ph=='fshow'?v.fb[v.ord[v.fi]]:amt,big=v.bet||ph=='fshow'||a>=1600;gsFly(h,'+'+gsM(a),hot);gsBits(h,'coin',big?34:16,...mid,{a:-1.57,w:2.2,v:big?820:620});if(big)gsBits(h,'conf',tv?70:40,...mid,{v:800});if(v.run&&v.streak==2)gsWord(h,'ON A ROLL!','gold',1600,'Double money')}
      else if(k=='charts'){const r=el.querySelector('.ocb .nw'),p=gsAt(h,r);gsBits(h,'spark',14+(v.at||0)*4,...p,{v:320+(v.at||0)*50,c:'#ffd75e'});if(v.at>4){gsWord(h,['DEEP CUT!','WAY DOWN!','ROCK BOTTOM!'][v.at-5]||'DEEP CUT!','gold',1350,'+'+(v.run?gsM(v.won):v.won));gsBits(h,'conf',tv?60:34,...p)}}
      else{gsBits(h,'spark',22,...mid,{v:460,c:'#ffd75e'});if(ph=='heard'&&v.b&&v.b[0]&&v.open&&v.open[v.open.length-1]===0)gsWord(h,'TOP ANSWER!','gold',1200);if(ph=='stolen')gsWord(h,'STOLEN!','ray gold',1700)}break;
    case 'wrong':if(k=='survey'&&(ph=='heard'||ph=='stolen')){if(v.dup)break;gsWord(h,ph=='stolen'?'✗':'✗'.repeat(Math.max(1,v.x)),'x',1250);gsShake(el);gsWash(h,'#ff3b2e');break}
      gsWash(h,'#ff3b2e');gsShake(el,.8);if(k=='quiz'&&(ph=='fshow'||v.bet))gsFly(h,'−'+gsM(ph=='fshow'?v.fb[v.ord[v.fi]]:amt),hot,'bad');else if(k=='quiz'&&v.run)gsWord(h,'✗'.repeat(v.x),'x',1150);else if(k=='charts'&&v.how=='miss')gsWord(h,'✗','x',900);break;
    case 'bust':gsWash(h,'#ff3b2e');gsShake(el,1.6);gsWord(h,k=='wheel'?'BANKRUPT':'BUSTED!','red drop',1750);gsBits(h,'bill',tv?46:28,...mid,{v:900});break;
    case 'none':if(k=='charts'&&v.how=='near')gsWord(h,'SO CLOSE!','gold',1000);if(k=='wheel'&&ph=='pass'){if(/^Lose/.test(v.msg||''))gsWord(h,'LOSE A TURN','red drop',1500);gsWash(h,'#7a8cff')}break;
    case 'letter':if(k=='wheel'&&ph=='hit'){const l=[...el.querySelectorAll('.llb .nw')];l.forEach((x,i)=>setTimeout(()=>{if(h.isConnected)gsBits(h,'spark',12,...gsAt(h,x),{v:230,c:'#fff3b0'})},i*300));if(l.length>2)gsWord(h,`${l.length} OF THEM!`,'gold',1300)}break;
    case 'land':if(LL_W[v.w]==2500){gsWord(h,'$2,500!','ray gold',1500);gsBits(h,'coin',30,...mid,{a:-1.57,w:2.4,v:800})}break;
    case 'in':if(v.how=='bank'&&ph=='heard'&&v.cur>=0&&v.pts[v.cur]){gsWord(h,'BANKED!','green',1200);gsBits(h,'coin',26,h._w/2,h._h*.7,{a:-1.57,w:1.6,v:760})}break;
    case 'solve':if(k=='charts'){if(v.run&&v.pts[0])gsBits(h,'coin',20,...mid,{a:-1.57,w:2,v:700});break}if(ph=='won'&&v.who<0)break;gsWash(h,'#ffd75e');if(ph=='bend'){gsWord(h,'$25,000!','ray gold',3000);gsBits(h,'bill',tv?80:50,0,0,{rain:1,d:900});gsFire(h,5)}else{if(k=='wheel')gsWord(h,v.toss?'YOU GOT IT!':'SOLVED!','ray gold',1700);else if(v.clr)gsWord(h,'CLEAN SWEEP!','ray gold',1900,'+$5,000');gsBits(h,'conf',tv?90:50,...mid,{v:900});gsBits(h,'coin',18,...mid,{a:-1.57,w:2.4,v:820})}break;
    case 'over':gsWash(h,'#ffd75e');gsBits(h,'conf',tv?110:60,...mid,{v:1000});gsBits(h,v.run?'bill':'conf',tv?70:46,0,0,{rain:1,d:1500});gsFire(h,tv?9:6)}}
/* nothing keeps playing once the show has left the screen */
setInterval(()=>gsHosts.forEach(h=>{if(!h.isConnected)return gsHosts.delete(h);if(!h._el.isConnected||h._chk&&!h._chk()){h._p=[];h.lastChild.innerHTML='';if(!h._tv){h.remove();h._el._fx=null}}}),200);
/* money counts up instead of jumping */
function gsCount(el){el.querySelectorAll('[data-m]').forEach(b=>{const n=+b.dataset.m,f=b.dataset.f=='$'?gsM:x=>x.toLocaleString();if(b._m===undefined&&b.dataset.m0==null||b._m===n){b._m=n;return}const a=b._m||0;b._m=n;clearInterval(b._iv);if(gsCalm())return;const ms=b.dataset.m0!=null?1900:750,t0=performance.now();b.textContent=f(a);
    b._iv=setInterval(()=>{const q=Math.min(1,(performance.now()-t0)/ms),e=1-Math.pow(1-q,3);b.textContent=f(q>=1?n:Math.round((a+(n-a)*e)/10)*10);if(q>=1||!b.isConnected)clearInterval(b._iv)},40);if(b.animate&&n>a&&b.dataset.m0==null)b.animate([{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(1)'}],{duration:700})})}
