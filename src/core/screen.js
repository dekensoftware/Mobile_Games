/* elements */
for(let id=0;id<108;id++){const e=document.createElement('div');e.className='card gone';e.dataset.id=id;board.appendChild(e);els[id]=e}
const colX=i=>L.ox+i*(L.cw+L.g);
function allCards(){return piles().flatMap(q=>q.p)}
function paintFaces(){if(netHL)return;
  const seen=new Set();
  allCards().forEach(c=>{
    seen.add(c.id);const e=els[c.id],key=c.s+'-'+c.r+(c.hi==null?'':'-'+c.hi);
    if(e.dataset.f!=key){e.dataset.f=key;e.innerHTML=c.r==0?`<div class="face jk"><span class="rk">★</span><span class="st">${c.hi==null?'JKR':c.hi?'HIGH':'LOW'}</span><span class="big">🃏</span></div><div class="back"></div>`:`<div class="face${red(c.s)?' r':''}"><span class="rk">${RK[c.r]}</span><span class="st">${SU[c.s]}</span><span class="big">${SU[c.s]}</span></div><div class="back"></div>`}
  });
  els.forEach((e,i)=>{e.classList.toggle('gone',!seen.has(i));e.classList.remove('dim','hint','tr')});
}
function layout(){
  const own=gm(),v=own.view||'board';VIEWS.forEach(id=>$(id).hidden=v!=id);board.hidden=v!='board';domZ.hidden=!own.dropZones;
  if(own.layout)return own.layout();
  const n=S.tab.length,BW=board.clientWidth,BH=board.clientHeight,W=Math.min(BW,n*(BW>=700&&BH>=500?170:104)),g=Math.max(2,Math.round(W*.008));
  let cw=Math.floor((W-g*(n+1))/n);cw=Math.max(22,Math.min(cw,Math.floor(BH/(1.42*4.2))));
  const ch=Math.round(cw*1.42);
  L={n,g,cw,ch,ox:(BW-(cw*n+g*(n-1)))/2,top:g,ty:g*3+ch,stockSlot:null};
  board.style.setProperty('--cw',cw+'px');board.style.setProperty('--ch',ch+'px');
  slots.forEach(e=>e.remove());slots=[];
  const mk=(x,cls,txt,p)=>{const e=document.createElement('div');e.className='slot '+cls;e.textContent=txt;if(p)e.dataset.p=p;e.style.transform=`translate(${x}px,${L.top}px)`;board.prepend(e);slots.push(e);return e};
  if(isFC()){for(let i=0;i<4;i++)mk(colX(i),'cell','');for(let i=0;i<4;i++)mk(colX(4+i),'','A')}
  else if(isSP()){for(let i=0;i<8;i++)mk(colX(i),'','');L.stockSlot=mk(colX(9),'','','stock')}
  else{L.stockSlot=mk(colX(0),'','','stock');for(let i=0;i<4;i++)mk(colX(3+i),'','A')}
  for(let i=0;i<n;i++){const e=document.createElement('div');e.className='slot';e.style.transform=`translate(${colX(i)}px,${L.ty}px)`;board.prepend(e);slots.push(e)}
  paintFaces();
}

function put(c,x,y,z,kind){
  P[c.id]=[x,y];const e=els[c.id];if(e.style.visibility)e.style.visibility='';if(e.style.transformOrigin)e.style.transformOrigin='';
  if(!e.classList.contains('drag')){e.style.transform=`translate(${x}px,${y}px)`;e.style.zIndex=z}
  e.classList.toggle('up',c.up);e.classList.toggle('full',kind=='full');e.classList.toggle('side',kind=='side');
}
function render(){if(netHL)return;
  const own=gm();if(own.render){own.render();ui();if(own.autoHint)scheduleHint();return}












  const {g,cw,ch}=L;
  if(isFC())S.cells.forEach((p,i)=>p.forEach(c=>put(c,colX(i),L.top,2,'full')));
  else if(isSP())S.stock.forEach((c,i)=>put(c,colX(9)-Math.floor(i/10)*cw*.16,L.top,1+i,''));
  else{
    S.stock.forEach((c,i)=>put(c,colX(0),L.top,1+i,''));
    const st=Math.max(0,S.waste.length-(S.mode=='k3'?3:1)),last=S.waste.length-1;
    S.waste.forEach((c,i)=>put(c,colX(1)+Math.max(0,i-st)*cw*.36,L.top,1+i,i==last?'full':i>=st?'side':''));
    L.stockSlot.textContent=!S.stock.length&&S.waste.length?'↻':'';
  }
  const fx=isFC()?4:isSP()?0:3;
  S.found.forEach((p,f)=>p.forEach((c,i)=>put(c,colX(fx+f),L.top,1+i,i==p.length-1?'full':'')));
  const avail=board.clientHeight-L.ty-g-ch;
  S.tab.forEach((p,t)=>{
    if(!p.length)return;
    let dn=ch*.13,up=ch*.37;const nd=p.filter(c=>!c.up).length,nu=p.length-nd-1;
    if(nd*dn+nu*up>avail&&nu>0)up=Math.max(ch*.2,(avail-nd*dn)/nu);
    if(nd*dn+nu*up>avail&&nd>0)dn=Math.max(ch*.05,(avail-nu*up)/nd);
    let y=L.ty;p.forEach((c,i)=>{put(c,colX(t),y,100+i,i==p.length-1?'full':'');y+=c.up?up:dn});
  });
  ui();scheduleHint();
}
function fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function ui(){ui0();document.body.classList.toggle('words',!!S&&!!gm().words);if(S&&S.daily){$('ttl').textContent='Daily · '+(gm().dailyName?gm().dailyName():NAMES[S.mode]);$('bHint').hidden=true}}
function ui0(){
  const B=(id,show,txt,pressed)=>{const b=$(id);b.hidden=!show;if(txt!=null)b.textContent=txt;if(pressed==null)b.removeAttribute('aria-pressed');else b.setAttribute('aria-pressed',!!pressed)};
  $('bUndo').hidden=!gm().undo;$('bFin').hidden=true;B('bAlt',false);B('bHint',true,'Hint');
  if(gm().head)return gm().head(B);















  $('ttl').textContent=isFC()?'FreeCell #'+S.num:NAMES[S.mode];
  if(isFC()&&!S.daily)B('bAlt',true,'History');
  $('stat').textContent=`Moves ${moves} · ${fmt(secs)}`;
  $('bUndo').disabled=!hist.length||won;
  const f=!won&&canFinish();$('bFin').hidden=!f;$('bHint').hidden=f;
}
function canFinish(){
  if(isSP())return false;
  if(isFC())return S.tab.every(p=>p.every((c,i)=>i==0||p[i-1].r>c.r));
  return S.tab.every(p=>p.every(c=>c.up));
}

