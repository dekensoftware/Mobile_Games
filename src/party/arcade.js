/* ===== Moving pictures at Game Night: Mini Golf, Bowling and Alien Invasion =====
   Every screen (a phone, the TV, another house's TV) runs the ball by itself with the same rules, so only who hit it, and how, has to be sent.
   A picture is a box with the class arbox. arFeed gives it the latest from the table; it draws itself until it's taken off the page.
   The drawing is the single-player games' own (src/games/arcade). They keep their game in S and a few globals, so arIn puts this picture's in their place while they work. ===== */
const AR_KIND={},AR_ON=new Set(),AR_STEP=1/80;let arRaf=0,arLast=0;
function arIn(I,f){const w=[S,gfAim,gfPic,bwDrag,bwCam,bwSay,acFx,acG,acPause];[S,gfAim,gfPic,bwDrag,bwCam,bwSay,acFx,acG]=I.w;acPause=false;try{return f()}finally{I.w=[S,gfAim,gfPic,bwDrag,bwCam,bwSay,acFx,acG];[S,gfAim,gfPic,bwDrag,bwCam,bwSay,acFx,acG,acPause]=w}}
function arFeed(el,kind,v,now,send){const K=AR_KIND[kind];if(!K)return;let I=el._ar;if(!I){el.innerHTML=`${v.tv?'':'<div class="acbar"></div>'}<div class="acw"><canvas></canvas></div>${K.foot&&!v.tv?'<div class="arfoot"></div>':''}`;I=el._ar={el,w:[{phase:'play',card:[],hold:0,G:{},P:[]},null,null,null,0,null,[],null],acc:0};if(send)K.ptr(el,f=>arIn(I,f))}
  I.now=now;I.send=send;const s=JSON.stringify(v);if(I.vs!=s){I.vs=s;I.v=v;arIn(I,()=>K.feed(I,v))}AR_ON.add(el);if(!arRaf){arLast=0;arRaf=requestAnimationFrame(arLoop)}}
const arTV=(inn,now)=>{if(!netPocketOn)inn.querySelectorAll('.arbox[data-ar]').forEach(e=>{try{arFeed(e,e.dataset.ar,JSON.parse(e.dataset.v),now)}catch(x){console.error(x)}})};
const arHtml=(kind,v)=>`<div class="arbox ar-${kind}" data-ar="${kind}" data-v="${escHtml(JSON.stringify(v))}"></div>`;
function arLoop(ts){arRaf=0;const dt=Math.min(.1,(ts-(arLast||ts))/1000);arLast=ts;
  for(const el of AR_ON){if(!el.isConnected){AR_ON.delete(el);continue}const I=el._ar,cv=el.querySelector('canvas'),w=cv.parentNode;if(!w.clientWidth)continue;
    try{arIn(I,()=>{const K=AR_KIND[I.v.k];if(!acG||acG.W!=w.clientWidth||acG.H!=w.clientHeight){const dpr=Math.min(2,window.devicePixelRatio||1);acG={W:w.clientWidth,H:w.clientHeight,dpr};cv.width=Math.round(acG.W*dpr);cv.height=Math.round(acG.H*dpr)}
      K.step(I,dt);acFx=acFx.filter(f=>(f.t+=dt)<f.life);const c=cv.getContext('2d');c.setTransform(acG.dpr,0,0,acG.dpr,0,0);c.lineCap=c.lineJoin='round';K.draw(c,acG,ts/1000);const b=el.querySelector('.acbar'),h=b&&K.bar(I);if(b&&I.bar!=h){I.bar=h;b.innerHTML=h}const f=el.querySelector('.arfoot'),q=f&&K.foot(I);if(f&&I.foot!=q){I.foot=q;f.innerHTML=q}})}catch(e){if(!I.err){I.err=1;console.error(e)}}}
  if(AR_ON.size)arRaf=requestAnimationFrame(arLoop)}
/* eighteen people, eighteen colors */
const AR_COL=['#ff5a4f','#3f8cff','#ffd23f','#b06bff','#ff9a3c','#2fd6d0','#ff7ac0','#a6e34a','#8c5a35','#1f4fa8','#ffffff','#5b6470','#d11f7a','#0d8f6e','#ffc9a3','#7a1f2b','#c9c2ff','#e0b000'];
const arBall=c=>{const h=AR_COL[c%18];return[h,'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*.42).toString(16).padStart(2,'0')).join('')]};
/* standings with the fewest (golf) or the most (bowling) on top. rows: [name, small text, big number, sort by, color, mine] */
const arTable=(rows,head,cls='')=>`<div class="art ${cls}">${head?`<small>${head}</small>`:''}${rows.map(([n,s,b,,col,me])=>`<div class="${me?'me':''}"><i style="background:${col}"></i><b>${escHtml(n)}</b><span>${s}</span><em>${b}</em></div>`).join('')}</div>`;
