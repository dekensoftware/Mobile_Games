/* ---------- Nonograms ---------- */
const NGN={n5:5,n10:10,n15:15},ngDone={n5:new Set(),n10:new Set(),n15:new Set()};
function ngClues(a){const o=[];let c=0;for(const v of a){if(v==1)c++;else if(c){o.push(c);c=0}}if(c)o.push(c);return o}
function ngSolveLine(cl,kn){
  const n=kn.length,k=cl.length,canF=new Array(n).fill(false),canE=new Array(n).fill(false),memo=new Map(),seen=new Set();
  const fits=(s,len)=>{for(let i=s;i<s+len;i++)if(kn[i]==0)return false;return s+len==n||kn[s+len]!=1};
  const feas=(b,p)=>{const key=b*64+p;if(memo.has(key))return memo.get(key);let ok=false;
    if(b==k){ok=true;for(let i=p;i<n;i++)if(kn[i]==1){ok=false;break}}
    else for(let s=p;s+cl[b]<=n;s++){if(s>p&&kn[s-1]==1)break;if(fits(s,cl[b])&&feas(b+1,Math.min(n,s+cl[b]+1))){ok=true;break}}
    memo.set(key,ok);return ok};
  if(!feas(0,0))return null;
  const walk=(b,p)=>{const key=b*64+p;if(seen.has(key))return;seen.add(key);
    if(b==k){for(let i=p;i<n;i++)canE[i]=true;return}
    const len=cl[b];
    for(let s=p;s+len<=n;s++){if(s>p&&kn[s-1]==1)break;if(!fits(s,len))continue;const np=Math.min(n,s+len+1);if(!feas(b+1,np))continue;
      for(let i=p;i<s;i++)canE[i]=true;for(let i=s;i<s+len;i++)canF[i]=true;if(s+len<n)canE[s+len]=true;walk(b+1,np)}};
  walk(0,0);
  return kn.map((v,i)=>v!=-1?v:canF[i]&&!canE[i]?1:canE[i]&&!canF[i]?0:-1);
}
function ngLineSolvable(sol,n){
  const rc=[],cc=[];
  for(let r=0;r<n;r++)rc.push(ngClues(sol.slice(r*n,r*n+n)));
  for(let c=0;c<n;c++){const a=[];for(let r=0;r<n;r++)a.push(sol[r*n+c]);cc.push(ngClues(a))}
  const g=new Array(n*n).fill(-1);
  for(let ch=true;ch;){
    ch=false;
    for(let r=0;r<n;r++){const ln=g.slice(r*n,r*n+n);if(!ln.includes(-1))continue;const o=ngSolveLine(rc[r],ln);if(!o)return false;o.forEach((v,i)=>{if(v!=ln[i]){g[r*n+i]=v;ch=true}})}
    for(let c=0;c<n;c++){const ln=[];for(let r=0;r<n;r++)ln.push(g[r*n+c]);if(!ln.includes(-1))continue;const o=ngSolveLine(cc[c],ln);if(!o)return false;o.forEach((v,i)=>{if(v!=ln[i]){g[i*n+c]=v;ch=true}})}
  }
  return !g.includes(-1);
}
function ngGen(n,num){ // puzzle #num is always the same, and always solvable by logic alone
  const R_=prng(num*7919+n*1000003);
  for(let t=0;t<500;t++){const s=[];for(let i=0;i<n*n;i++)s.push(R_()<0.6?1:0);if(ngLineSolvable(s,n))return s}
  return new Array(n*n).fill(1);
}
function ngNext(mode){for(let i=1;;i++)if(!ngDone[mode].has(i))return i}
function ngNew(mode,num){const n=NGN[mode];num=num||ngNext(mode);return{mode,num,n,sol:ngGen(n,num).join(''),cur:'0'.repeat(n*n)}}
const ngB=$('ngb');let ngKey='',ngCells=[],ngRowC=[],ngColC=[],ngR=[],ngC=[];
const ngSame=(a,b)=>a.length==b.length&&a.every((v,i)=>v==b[i]);
function ngBuild(){
  const n=S.n,box=$('ng'),s=S.sol;
  ngR=[];ngC=[];for(let r=0;r<n;r++)ngR.push(ngClues([...s.slice(r*n,r*n+n)].map(Number)));
  for(let c=0;c<n;c++){const a=[];for(let r=0;r<n;r++)a.push(+s[r*n+c]);ngC.push(ngClues(a))}
  const mr=Math.max(1,...ngR.map(x=>x.length)),mc=Math.max(1,...ngC.map(x=>x.length));
  const aw=box.clientWidth-24,ah=box.clientHeight-NGBAR-20;
  let cs=Math.floor(Math.min((aw-mr*14-10)/n,(ah-mc*17-10)/n,52));cs=Math.max(13,cs);
  const fs=Math.max(12,Math.min(18,Math.round(cs*.52)));
  ngB.style.gridTemplateColumns=`${Math.ceil(mr*fs*.95+10)}px repeat(${n},${cs}px)`;
  ngB.style.gridTemplateRows=`${Math.ceil(mc*fs*1.1+8)}px repeat(${n},${cs}px)`;
  ngB.style.setProperty('--cs',cs+'px');ngB.style.fontSize=fs+'px';
  const key=S.mode+'#'+S.num;if(ngKey==key)return ngApply();
  ngKey=key;ngAct=-1;ngSel=-1;$('ngpop').hidden=true;ngB.innerHTML='';ngCells=[];ngRowC=[];ngColC=[];
  ngB.appendChild(document.createElement('div'));
  ngC.forEach((cl,c)=>{const e=document.createElement('div');e.className='ngcc';e.dataset.l='c'+c;e.innerHTML=(cl.length?cl:[0]).map(v=>`<span>${v}</span>`).join('');ngB.appendChild(e);ngColC.push(e)});
  for(let r=0;r<n;r++){
    const e=document.createElement('div');e.className='ngrc';e.dataset.l='r'+r;e.innerHTML=(ngR[r].length?ngR[r]:[0]).map(v=>`<span>${v}</span>`).join('');ngB.appendChild(e);ngRowC.push(e);
    for(let c=0;c<n;c++){const d=document.createElement('div');d.className='ngx'+(c%5==4||c==n-1?' br':'')+(r%5==4||r==n-1?' bb':'')+(r==0?' t0':'')+(c==0?' l0':'');d.dataset.i=r*n+c;ngB.appendChild(d);ngCells.push(d)}
  }
  ngFit();
}
/* a row or column whose filled squares match its clue is done and locked; tap its clue to unlock it */
let ngDR=[],ngDC=[];
function ngLines(){
  const n=S.n,cur=S.cur;ngDR=[];ngDC=[];
  for(let r=0;r<n;r++){const a=[];for(let c=0;c<n;c++)a.push(cur[r*n+c]=='1'?1:0);ngDR.push(ngSame(ngClues(a),ngR[r]))}
  for(let c=0;c<n;c++){const a=[];for(let r=0;r<n;r++)a.push(cur[r*n+c]=='1'?1:0);ngDC.push(ngSame(ngClues(a),ngC[c]))}
}
function ngLocked(i){const n=S.n,r=(i/n)|0,c=i%n,u=S.unl||[];return(ngDR[r]&&!u.includes('r'+r))||(ngDC[c]&&!u.includes('c'+c))}
function ngToggleLine(k){
  const r=k[0]=='r',i=+k.slice(1);if(!(r?ngDR[i]:ngDC[i]))return;
  S.unl=S.unl||[];const j=S.unl.indexOf(k);if(j>=0)S.unl.splice(j,1);else S.unl.push(k);
  ngRender();save(false);toast(j>=0?`${r?'Row':'Column'} ${i+1} locked`:`${r?'Row':'Column'} ${i+1} unlocked`);
}
const ngMode=()=>D.set.ngm!=null?D.set.ngm:D.set.ngx?1:0;
let ngSel=-1;
function ngHidePop(){$('ngpop').hidden=true;if(ngSel>=0&&ngCells[ngSel])ngCells[ngSel].classList.remove('sel');ngSel=-1}
function ngShowPop(i){
  ngHidePop();if(won)return;
  if(ngLocked(i)){ngAct=i;ngRender();toast('That line is done. Tap its clue to unlock it.');return}
  ngSel=i;ngAct=i;ngRender();ngCells[i].classList.add('sel');
  const cur=S.cur[i],pop=$('ngpop'),opts=[];
  if(cur!='1')opts.push(['1','Fill','pf']);if(cur!='2')opts.push(['2','✕','']);if(cur!='0')opts.push(['0','Clear','']);
  pop.innerHTML=opts.map(o=>`<button data-v="${o[0]}" class="${o[2]}">${o[1]}</button>`).join('');pop.hidden=false;
  const r=ngW.getBoundingClientRect(),c=ngCells[i].getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
  let x=c.left-r.left+c.width/2-pw/2,y=c.top-r.top-ph-8;
  if(y<NGBAR)y=c.bottom-r.top+8;
  pop.style.left=Math.max(6,Math.min(r.width-pw-6,x))+'px';pop.style.top=Math.min(r.height-ph-6,y)+'px';
}
$('ngpop').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||ngSel<0)return;
  const i=ngSel,before=S.cur;snap();
  const a=[...S.cur];a[i]=b.dataset.v;S.cur=a.join('');ngHidePop();
  ngNp={arr:[...before],pid:-1};ngEnd({pointerId:-1});
  if(!won)ngRender();
});
const NGBAR=50,ngW=$('ng');let ngV={s:1,x:0,y:0},ngAct=-1;
function ngFit(){ngV.s=1;ngApply()}
function ngApply(){
  const bw=ngB.offsetWidth*ngV.s,bh=ngB.offsetHeight*ngV.s,W=ngW.clientWidth,H=ngW.clientHeight;
  ngV.x=bw<=W-16?(W-bw)/2:Math.min(12,Math.max(W-bw-12,ngV.x));
  ngV.y=bh<=H-NGBAR-10?NGBAR+(H-NGBAR-bh)/2:Math.min(NGBAR+6,Math.max(H-bh-12,ngV.y));
  ngB.style.transform=`translate(${ngV.x}px,${ngV.y}px) scale(${ngV.s})`;
}
function ngRender(){
  const n=S.n,cur=S.cur,ar=ngAct<0?-1:(ngAct/n)|0,ac=ngAct<0?-1:ngAct%n;
  ngLines();
  ngCells.forEach((d,i)=>{d.classList.toggle('on',cur[i]=='1');d.classList.toggle('xx',cur[i]=='2');d.classList.toggle('cr',((i/n)|0)==ar||i%n==ac);d.classList.toggle('lk',ngLocked(i))});
  ngRowC.forEach((e,r)=>e.classList.toggle('act',r==ar));ngColC.forEach((e,c)=>e.classList.toggle('act',c==ac));
  const rs=[],cs=[];
  for(let r=0;r<n;r++){const a=[];for(let c=0;c<n;c++)a.push(cur[r*n+c]);rs.push(ngStat(a,ngR[r]))}
  for(let c=0;c<n;c++){const a=[];for(let r=0;r<n;r++)a.push(cur[r*n+c]);cs.push(ngStat(a,ngC[c]))}
  const mark=(e,st)=>[...e.children].forEach((sp,k)=>{sp.classList.toggle('m',st[k]==1);sp.classList.toggle('bad',st[k]==2)});
  ngRowC.forEach((e,r)=>mark(e,rs[r]));ngColC.forEach((e,c)=>mark(e,cs[c]));
  const bar=$('ngbar'),cl=(a,st)=>a.length?a.map((v,k)=>`<i class="${['','m','bad'][st[k]]}">${v}</i>`).join(' '):'0';
  bar.innerHTML=ngAct<0?'<span class="tip">Pinch to zoom. Use two fingers, or drag outside the squares, to move the puzzle.</span>'
    :`<span>Row ${ar+1}: <b>${cl(ngR[ar],rs[ar])}</b></span><span>Column ${ac+1}: <b>${cl(ngC[ac],cs[ac])}</b></span>`;
  ngRowC.forEach((e,r)=>e.classList.toggle('ok',ngDR[r]));ngColC.forEach((e,c)=>e.classList.toggle('ok',ngDC[c]));
}
/* clue number status for one line: 0 open, 1 met (crossed out), 2 can't be right (red).
   A block counts once it is closed off by an ✕ or the edge on both sides, matching clues from each end. */
function ngStat(a,cl){
  const n=a.length,st=cl.map(()=>0);if(!cl.length)return st;
  const runs=[];for(let i=0;i<n;){if(a[i]=='1'){let j=i;while(j<n&&a[j]=='1')j++;runs.push(j-i);i=j}else i++}
  if(ngSame(runs,cl)&&!runs.includes(0))return st.fill(1);
  const sum=cl.reduce((x,y)=>x+y,0),fill=runs.reduce((x,y)=>x+y,0);
  let groups=0;for(let i=0,on=false;i<n;i++){if(a[i]=='2'){on=false;continue}if(a[i]=='1'&&!on){groups++;on=true}}
  if(fill>sum||Math.max(0,...runs)>Math.max(...cl)||groups>cl.length)return st.fill(2);
  const pass=(idx,dir)=>{ // walk in from one end while every square is settled
    let k=dir>0?0:cl.length-1,i=dir>0?0:n-1;
    while(i>=0&&i<n&&k>=0&&k<cl.length){
      if(a[i]=='2'){i+=dir;continue}
      if(a[i]=='0')return;
      let j=i;while(j>=0&&j<n&&a[j]=='1')j+=dir;
      if(j>=0&&j<n&&a[j]!='2')return;
      const len=Math.abs(j-i);
      if(len==cl[k]){if(st[k]!=2)st[k]=1}else{st[k]=2;return}
      k+=dir;i=j;
    }
  };
  pass(0,1);pass(0,-1);
  return st;
}
let ngNp=null;
function ngPaint(t){
  const n=S.n,r0=(ngNp.i/n)|0,c0=ngNp.i%n;let r=(t/n)|0,c=t%n;
  if(!ngNp.axis&&t!=ngNp.i)ngNp.axis=r==r0?'r':c==c0?'c':Math.abs(c-c0)>=Math.abs(r-r0)?'r':'c';
  if(ngNp.axis=='r')r=r0;if(ngNp.axis=='c')c=c0;
  const a=[...ngNp.arr];
  if(r==r0)for(let k=Math.min(c,c0);k<=Math.max(c,c0);k++){const j=r0*n+k;if(a[j]==ngNp.from&&!ngNp.lock.has(j))a[j]=ngNp.v}
  else for(let k=Math.min(r,r0);k<=Math.max(r,r0);k++){const j=k*n+c0;if(a[j]==ngNp.from&&!ngNp.lock.has(j))a[j]=ngNp.v}
  ngAct=t;S.cur=a.join('');ngRender();
}
/* one finger paints; two fingers pinch and move; one finger outside the squares moves */
const ngPtrs=new Map();let ngGest=null,ngPan=null,ngGLock=false;
ngW.addEventListener('pointerdown',e=>{
  if(e.target.closest('#ngpop'))return;
  ngCells.forEach(d=>d.classList.remove('hintc','wrong'));
  if(ngSel>=0)ngHidePop();
  ngPtrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  try{ngW.setPointerCapture(e.pointerId)}catch(_){}
  if(ngPtrs.size==2){
    if(ngNp){S.cur=ngNp.arr.join('');hist.pop();ngNp=null;ngRender()}
    ngPan=null;const [a,b]=[...ngPtrs.values()];
    ngGest={d0:Math.hypot(a.x-b.x,a.y-b.y)||1,m0:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},v0:{...ngV}};ngGLock=true;return;
  }
  if(ngPtrs.size>2||ngGLock)return;
  const d=e.target.closest('.ngx');
  if(!d||won||ngMode()==2){const l=e.target.closest('[data-l]');ngPan={x:e.clientX,y:e.clientY,v0:{...ngV},pid:e.pointerId,line:l&&!won?l.dataset.l:null,pick:d&&!won?+d.dataset.i:-1};return}
  e.preventDefault();
  if(ngLocked(+d.dataset.i)){ngAct=+d.dataset.i;ngRender();toast('That line is done. Tap its clue to unlock it.');return}
  const i=+d.dataset.i,cur=S.cur[i],v=ngMode()==1?(cur=='2'?'0':'2'):(cur=='1'?'0':'1');
  snap();const lock=new Set();ngCells.forEach((_,j)=>{if(ngLocked(j))lock.add(j)});ngNp={i,v,from:cur,axis:null,arr:[...S.cur],pid:e.pointerId,lock};
  ngPaint(i);
});
ngW.addEventListener('pointermove',e=>{
  if(!ngPtrs.has(e.pointerId))return;
  ngPtrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ngGest&&ngPtrs.size>=2){
    if(ngSel>=0)ngHidePop();
    const [a,b]=[...ngPtrs.values()],r=ngW.getBoundingClientRect(),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    const s=Math.max(1,Math.min(4,ngGest.v0.s*Math.hypot(a.x-b.x,a.y-b.y)/ngGest.d0));
    const bx=(ngGest.m0.x-r.left-ngGest.v0.x)/ngGest.v0.s,by=(ngGest.m0.y-r.top-ngGest.v0.y)/ngGest.v0.s;
    ngV.s=s;ngV.x=m.x-r.left-bx*s;ngV.y=m.y-r.top-by*s;ngApply();return;
  }
  if(ngPan&&e.pointerId==ngPan.pid){ngV.x=ngPan.v0.x+e.clientX-ngPan.x;ngV.y=ngPan.v0.y+e.clientY-ngPan.y;ngApply();return}
  if(ngNp&&e.pointerId==ngNp.pid){const el=document.elementFromPoint(e.clientX,e.clientY),d=el&&el.closest&&el.closest('.ngx');if(d)ngPaint(+d.dataset.i)}
});
function ngUp(e){
  ngPtrs.delete(e.pointerId);
  if(ngGest&&ngPtrs.size<2)ngGest=null;
  if(ngPan&&ngPan.pid==e.pointerId){const tap=Math.hypot(e.clientX-ngPan.x,e.clientY-ngPan.y)<8&&e.type=='pointerup';if(tap&&ngPan.line)ngToggleLine(ngPan.line);else if(tap&&ngPan.pick>=0)ngShowPop(ngPan.pick);ngPan=null}
  if(!ngPtrs.size)ngGLock=false;
  if(ngNp&&ngNp.pid==e.pointerId)ngEnd(e);
}
ngW.addEventListener('pointerup',ngUp);ngW.addEventListener('pointercancel',ngUp);
ngW.addEventListener('contextmenu',e=>e.preventDefault());
function ngEnd(e){
  if(!ngNp||e.pointerId!=ngNp.pid)return;
  const changed=S.cur!=ngNp.arr.join('');
  if(changed&&S.unl&&S.unl.length){ngLines();const n=S.n,t=new Set();ngNp.arr.forEach((v,j)=>{if(v!=S.cur[j]){t.add('r'+((j/n)|0));t.add('c'+j%n)}});
    S.unl=S.unl.filter(k=>!(t.has(k)&&(k[0]=='r'?ngDR:ngDC)[+k.slice(1)]));ngRender()}
  if(changed){ngLines();S.cur=[...S.cur].map((v,i)=>v=='0'&&ngLocked(i)?'2':v).join('');ngRender()} // finished lines get ✕ in their blank squares
  ngNp=null;
  if(!changed){hist.pop();return}
  moves++;ui();
  if([...S.sol].every((v,i)=>(v=='1')==(S.cur[i]=='1'))){
    won=true;stopTimer();if(!S.daily)ngDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};
    const nb_=!D.best[S.mode]||secs<D.best[S.mode];if(nb_)D.best[S.mode]=secs;
    S.cur=S.cur.replace(/2/g,'0');render();save();
    $('wttl').textContent='Solved!';
    $('wtxt').textContent=`Puzzle #${S.num} in ${fmt(secs)}. ${nb_?'New best time!':'Best: '+fmt(D.best[S.mode])+'.'} ${NAMES[S.mode].split(' · ')[1]} puzzles solved: ${ngDone[S.mode].size}.`;
    $('bAgain').textContent='Next: puzzle #'+ngNext(S.mode);$('bRetry').hidden=true;celebrate('confetti',()=>S.daily?dailyFinish(true):$('win').hidden=false);return;
  }
  save();
}

/* ---------- Nonogram hint ---------- */
function ngHint(){
  if(won)return;
  ngHidePop();ngCells.forEach(d=>d.classList.remove('hintc','wrong'));
  const n=S.n,cur=S.cur,sol=S.sol;
  for(let i=0;i<n*n;i++)if((cur[i]=='1'&&sol[i]!='1')||(cur[i]=='2'&&sol[i]=='1')){
    ngAct=i;ngRender();ngCells[i].classList.add('wrong');toast(`The square at row ${((i/n)|0)+1}, column ${i%n+1} is wrong`);return;
  }
  const kn=[...cur].map(v=>v=='1'?1:v=='2'?0:-1);
  const tryLine=(cells,cl,label)=>{
    const ln=cells.map(i=>kn[i]);if(!ln.includes(-1))return false;
    const o=ngSolveLine(cl,ln);if(!o)return false;
    const k=o.findIndex((v,j)=>ln[j]==-1&&v!=-1);if(k<0)return false;
    const i=cells[k];ngAct=i;ngRender();ngCells[i].classList.add('hintc');
    toast(`${label} tells you whether this square is filled or empty`);return true;
  };
  for(let r=0;r<n;r++)if(tryLine([...Array(n)].map((_,c)=>r*n+c),ngR[r],`Row ${r+1}’s clue`))return;
  for(let c=0;c<n;c++)if(tryLine([...Array(n)].map((_,r)=>r*n+c),ngC[c],`Column ${c+1}’s clue`))return;
  toast('No single clue settles another square right now. Try combining a row and a column.');
}
addGame({
  id:'nonogram',name:'Nonogram',cat:'Words and Puzzles',
  modes:{n5:["Nonogram · 5×5","5×5"],n10:["Nonogram · 10×10","10×10"],n15:["Nonogram · 15×15","15×15"]},
  view:'ng',undo:true,numbered:true,
  svg:'<svg viewBox="0 0 44 44"><rect x="4" y="4" width="36" height="36" rx="4" fill="#f4f1ea"/><g fill="#1f2a24"><rect x="8" y="8" width="8" height="8"/><rect x="18" y="8" width="8" height="8"/><rect x="28" y="18" width="8" height="8"/><rect x="8" y="28" width="8" height="8"/><rect x="18" y="28" width="8" height="8"/><rect x="28" y="28" width="8" height="8"/></g></svg>',
  deal(mode,num){return ngNew(mode,num);},
  daily(mode,{seed,rnd,dn}){return ngNew(mode,1000000+dn);},
  layout(){ngBuild()},
  render(){ngRender();},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`#${S.num} · ${fmt(secs)}`;$('bUndo').disabled=!hist.length||won;
    B('bAlt',true,['Mode: Fill','Mode: ✕','Mode: Pick'][ngMode()]);},
  hint(){ngHint()},
  alt(){D.set.ngm=(ngMode()+1)%3;delete D.set.ngx;ngHidePop();save(false);ui();toast(['Tap or drag to fill squares','Tap or drag to mark squares that stay empty','Tap a square to choose fill, ✕ or clear. Drag to move the puzzle.'][D.set.ngm]);},
  beforeUndo(){ngHidePop()},
  again(){if(!S.gaveUp||S.daily)return false;const dn=ngDone[S.mode];let n=S.num+1;while(dn.has(n))n++;newGame(S.mode,n);return true;},
  busy(){return !won&&/[12]/.test(S.cur);},
  begun(x){return /[12]/.test(x.cur||'');},
  canGiveUp(){return !!(S.sol||S.targets);},
  giveScore(){let right=0,wrong=0,tot=0;[...S.sol].forEach((v,i)=>{if(v=='1'){tot++;if(S.cur[i]=='1')right++}else if(S.cur[i]=='1')wrong++});return Math.max(0,Math.round(500*(right-wrong)/Math.max(1,tot)))},
  snap(){return S.cur;},
  revealed(snap){return ngCells.filter((d,i)=>snap[i]!=S.cur[i]);},
  giveUp(){S.cur=[...S.sol].map(v=>v=='1'?'1':'2').join('');S.gaveUp=true},
  answerText(){return 'The finished picture is shown.';},
  points({win,t,par}){return par({n5:45,n10:240,n15:720}[S.mode]);},
  line({win,nm,p,t}){return `${nm}${p} · solved in ${t}`;},
  pic({win,t}){const n=parseInt(S.mode.slice(1));return `🧩 ${n}×${n} ${win?`solved in ⏱ ${t} ✓`:'gave up'}`},
  help:()=>({t:'Nonogram',goal:'Fill in the squares to reveal a hidden picture.',
 rules:['The numbers beside each row and above each column are the lengths of its filled runs, in order.','Runs in the same line have at least one empty square between them.','Use ✕ to mark squares you know are empty.'],
 ui:['The Mode button switches between Fill, ✕ and Pick. Tap or drag across squares.','In Pick mode, tap a square for Fill, ✕ or Clear.','Clue numbers turn gray when they’re met and red when the line can’t work.','A finished line locks and fills its blanks with ✕.','Pinch to zoom and drag to move on bigger puzzles.']})
});
