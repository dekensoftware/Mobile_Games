/* ---------- Sudoku. Every puzzle is made on the spot from its number, so #12 is the same for everyone, and each one can be solved by logic alone.
   The same step-by-step solver grades the puzzles and explains the hints ---------- */
const SDL={q1:{top:2,need:0,give:38},q2:{top:2,need:2,give:0},q3:{top:3,need:3,give:0},q4:{top:4,need:4,give:0}};
for(const m in SDL)ngDone[m]=new Set();
const SDU=[],SDP=[];for(let k=0;k<9;k++)SDU.push([...Array(9)].map((_,i)=>k*9+i));for(let k=0;k<9;k++)SDU.push([...Array(9)].map((_,i)=>i*9+k));
for(let k=0;k<9;k++)SDU.push([...Array(9)].map((_,i)=>((k/3|0)*3+(i/3|0))*9+k%3*3+i%3));
for(let i=0;i<81;i++)SDP.push([...new Set(SDU.filter(u=>u.includes(i)).flat())].filter(x=>x!=i));
const SDC=new Uint8Array(512);for(let i=1;i<512;i++)SDC[i]=SDC[i>>1]+(i&1);
const sdDs=m=>{const o=[];for(let d=1;d<10;d++)if(m>>(d-1)&1)o.push(d);return o},sdD=m=>31-Math.clz32(m)+1,sdAnd=a=>a.length<2?''+a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const sdUN=u=>u<9?`row ${u+1}`:u<18?`column ${u-8}`:'this box',sdBox=i=>(i/27|0)*3+(i%9/3|0),sdSee=(a,b)=>a!=b&&(((a/9|0)==(b/9|0))||a%9==b%9||sdBox(a)==sdBox(b));
function sdStart(v,el){const c=new Array(81).fill(0),V=v.slice();for(let i=0;i<81;i++)if(!V[i]){let m=511;for(const p of SDP[i])if(V[p])m&=~(1<<(V[p]-1));c[i]=m&~(el?el[i]:0)}return{v:V,c}}
function sdPut(st,i,d){st.v[i]=d;st.c[i]=0;const b=~(1<<(d-1));for(const p of SDP[i])st.c[p]&=b}
const sdDo=(st,s)=>{if(s.put)sdPut(st,s.put[0],s.put[1]);else for(const [i,m] of s.cut)st.c[i]&=~m};
/* find the next step, simplest kind first. lv: 1 only place in a box; 2 only place in a line, or only number for a square; 3 pairs and lines through boxes; 4 triples and the winged ones.
   out(step) may return true to stop */
function sdFind(st,top,out){const {v,c}=st;let stop=false;const T=s=>stop=stop||out(s)===true;
  const single=(a,b,lv)=>{for(let u=a;u<b&&!stop;u++){let one=0,two=0;for(const i of SDU[u]){two|=one&c[i];one|=c[i]}let m=one&~two;while(m&&!stop){const bit=m&-m;m&=m-1;const i=SDU[u].find(x=>c[x]&bit),d=sdD(bit);
    T({lv,k:'h'+u,put:[i,d],cells:[],units:[u],say:u>17?`In this box, ${d} can only go here.`:`In ${sdUN(u)}, ${d} can only go here.`})}}};
  single(18,27,1);if(stop||top<2)return;single(0,18,2);
  for(let i=0;i<81&&!stop;i++)if(!v[i]&&SDC[c[i]]==1){const d=sdD(c[i]);T({lv:2,k:'n',put:[i,d],cells:[],units:[],say:`Nothing but ${d} can go here.`})}
  if(stop||top<3)return;
  const cutOf=(cells,m)=>cells.filter(i=>c[i]&m).map(i=>[i,c[i]&m]);
  for(let d=1;d<10&&!stop;d++){const bit=1<<(d-1);
    for(let b=18;b<27&&!stop;b++){const w=SDU[b].filter(i=>c[i]&bit);if(w.length<2||w.length>3)continue;for(const [same,u] of [[w.every(i=>(i/9|0)==(w[0]/9|0)),w[0]/9|0],[w.every(i=>i%9==w[0]%9),9+w[0]%9]])if(same){const cut=cutOf(SDU[u].filter(i=>!SDU[b].includes(i)),bit);if(cut.length)T({lv:3,k:'p'+b+u,cut,cells:w,units:[b,u],say:`In this box, ${d} only fits in ${sdUN(u)}. So ${d} can’t go anywhere else in ${sdUN(u)}.`})}}
    for(let u=0;u<18&&!stop;u++){const w=SDU[u].filter(i=>c[i]&bit);if(w.length<2||w.length>3||!w.every(i=>sdBox(i)==sdBox(w[0])))continue;const b=18+sdBox(w[0]),cut=cutOf(SDU[b].filter(i=>!SDU[u].includes(i)),bit);if(cut.length)T({lv:3,k:'c'+u+b,cut,cells:w,units:[u,b],say:`In ${sdUN(u)}, ${d} only fits inside this box. So ${d} can’t go anywhere else in the box.`})}}
  const naked=(n,lv)=>{for(let u=0;u<27&&!stop;u++){const E=SDU[u].filter(i=>c[i]&&SDC[c[i]]<=n);if(E.length<n)continue;const go=(k,pick,m)=>{if(stop)return;if(pick.length==n){if(SDC[m]!=n)return;const cut=cutOf(SDU[u].filter(i=>!pick.includes(i)),m);if(cut.length){const ds=sdDs(m);T({lv,k:'n'+n+u+pick,cut,cells:pick,units:[u],say:`These ${n==2?'two':'three'} squares take up ${sdAnd(ds)}, so nothing else in ${sdUN(u)} can be ${ds.length==2?ds.join(' or '):`${ds[0]}, ${ds[1]} or ${ds[2]}`}.`})}return}
      for(let j=k;j<E.length;j++)if(SDC[m|c[E[j]]]<=n)go(j+1,[...pick,E[j]],m|c[E[j]])};go(0,[],0)}};
  const hidden=(n,lv)=>{for(let u=0;u<27&&!stop;u++){const W=[];for(let d=1;d<10;d++){let w=0;SDU[u].forEach((i,x)=>{if(c[i]>>(d-1)&1)w|=1<<x});if(SDC[w]>1&&SDC[w]<=n)W.push([d,w])}if(W.length<n)continue;const go=(k,ds,w)=>{if(stop)return;if(ds.length==n){if(SDC[w]!=n)return;const cells=SDU[u].filter((_,x)=>w>>x&1),m=ds.reduce((a,d)=>a|1<<(d-1),0),cut=cells.filter(i=>c[i]&~m).map(i=>[i,c[i]&~m]);if(cut.length)T({lv,k:'d'+n+u+ds,cut,cells,units:[u],say:`In ${sdUN(u)}, ${sdAnd(ds)} only fit in these ${n==2?'two':'three'} squares, so nothing else can go in them.`});return}
      for(let j=k;j<W.length;j++)if(SDC[w|W[j][1]]<=n)go(j+1,[...ds,W[j][0]],w|W[j][1])};go(0,[],0)}};
  naked(2,3);if(!stop)hidden(2,3);if(stop||top<4)return;naked(3,4);if(!stop)hidden(3,4);
  for(let d=1;d<10&&!stop;d++){const bit=1<<(d-1);for(const [a,b,rn,cn] of [[0,9,'rows','columns'],[9,0,'columns','rows']]){const R_=[];for(let k=0;k<9;k++){const w=[];SDU[a+k].forEach((i,x)=>{if(c[i]&bit)w.push(x)});if(w.length==2)R_.push([k,w])}
    for(let x=0;x<R_.length&&!stop;x++)for(let y=x+1;y<R_.length&&!stop;y++)if(R_[x][1][0]==R_[y][1][0]&&R_[x][1][1]==R_[y][1][1]){const w=R_[x][1],keep=[R_[x][0],R_[y][0]],cells=keep.flatMap(k=>w.map(j=>SDU[a+k][j])),cut=cutOf(w.flatMap(j=>SDU[b+j]).filter(i=>!cells.includes(i)),bit);
      if(cut.length)T({lv:4,k:'x'+d+a+keep,cut,cells,units:[a+keep[0],a+keep[1]],say:`In ${rn} ${keep[0]+1} and ${keep[1]+1}, ${d} only fits in ${cn} ${w[0]+1} and ${w[1]+1}. That uses up the ${d}s in those two ${cn}.`})}}}
  for(let i=0;i<81&&!stop;i++)if(SDC[c[i]]==2){const Q=SDP[i].filter(j=>SDC[c[j]]==2&&SDC[c[j]&c[i]]==1);for(let x=0;x<Q.length&&!stop;x++)for(let y=x+1;y<Q.length&&!stop;y++){const p=Q[x],q=Q[y],z=c[p]&c[q];if(SDC[z]!=1||z&c[i]||(c[p]|c[q]|c[i])!=(c[i]|z)||(c[p]&c[i])==(c[q]&c[i]))continue;const cut=cutOf(SDP[p].filter(j=>j!=i&&sdSee(j,q)),z),d=sdD(z);
    if(cut.length)T({lv:4,k:'w'+i+'-'+p+'-'+q,cut,cells:[i,p,q],pivot:i,units:[],say:`The outlined square is ${sdDs(c[i]).join(' or ')}. Either way, one of the other two is ${d}, so a square in line with both of them can’t be ${d}.`})}}}
const sdNextStep=(st,top)=>{let r=null;sdFind(st,top,s=>(r=s,true));return r};
function sdGrade(v,top){const st=sdStart(v);let left=v.filter(x=>!x).length,g=1;while(left){const s=sdNextStep(st,top);if(!s)return 0;if(s.lv>g)g=s.lv;sdDo(st,s);if(s.put)left--}return g} // the hardest step it needs, or 0 if this much logic isn't enough
function sdFull(R_){const v=new Array(81).fill(0),c=new Array(81).fill(511);
  const go=()=>{let b=-1,n=10;for(let i=0;i<81;i++)if(!v[i]){let m=511;for(const p of SDP[i])if(v[p])m&=~(1<<(v[p]-1));c[i]=m;if(SDC[m]<n){n=SDC[m];b=i}}if(b<0)return true;if(!n)return false;for(const d of shuffle(sdDs(c[b]),R_)){v[b]=d;if(go())return true}v[b]=0;return false};go();return v}
function sdMake(mode,num){const o=SDL[mode],R_=prng(num*7919+mode.charCodeAt(1)*1000003);let last=null;
  for(let t=0;t<400;t++){const sol=sdFull(R_),v=sol.slice(),ord=shuffle([...Array(41)].map((_,i)=>i),R_);let n=81;
    for(const i of ord){const j=80-i,a=v[i],b=v[j];if(n-(i==j?1:2)<o.give)continue;v[i]=v[j]=0;if(sdGrade(v,o.top))n-=i==j?1:2;else{v[i]=a;v[j]=b}}
    last={given:v.join(''),sol:sol.join('')};if(!o.need||sdGrade(v,o.top)>=o.need)return last}
  return last}
function sdNext(mode){const g=D.saves[mode],n=g&&g.S&&g.S.num||0;for(let i=n+1;;i++)if(!ngDone[mode].has(i))return i}
function sdNew(mode,num){num=num||sdNext(mode);const p=sdMake(mode,num);return{mode,num,given:p.given,sol:p.sol,cur:p.given,notes:new Array(81).fill(0),el:new Array(81).fill(0)}}
/* ---- on the screen ---- */
let sdSel=-1,sdLit=0,sdPen=false,sdHintOn=null,sdCells=[],sdKey='';
const sdB=$('sd');
function sdBuild(){
  const key=S.mode+'#'+S.num+(S.daily||'');if(key!=sdKey){sdKey=key;sdSel=-1;sdLit=0;sdHintOn=null;sdPen=false}
  if(!sdCells.length){sdB.innerHTML=`<div class="sdm" id="sdm" role="status"></div><div class="sdg" id="sdg" aria-label="Sudoku"></div><div class="sdp" id="sdp"><div class="sdt"><button data-t="n">Notes</button><button data-t="e">Erase</button><button data-t="f">Fill notes</button></div><div class="sdn">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}">${d}<small></small></button>`).join('')}</div></div>`;
    const g=$('sdg');for(let i=0;i<81;i++){const e=document.createElement('div');e.className='sdc'+(i%9%3==2&&i%9<8?' br':'')+((i/9|0)%3==2&&i<72?' bb':'');e.dataset.i=i;g.appendChild(e);sdCells.push(e)}}
  const W=sdB.clientWidth,H=sdB.clientHeight,wide=W>H*1.05;sdB.classList.toggle('wide',wide);
  const s=wide?Math.min(H-24,W*.62):Math.min(W-12,H-214,640),c=Math.floor((s-6)/9);sdB.style.setProperty('--c',c+'px');sdB.style.setProperty('--pw',(wide?Math.min(300,W-c*9-60):c*9+6)+'px')}
function sdClash(cur){const b=new Set();for(const u of SDU){const at={};for(const i of u){const d=cur[i];if(d=='0')continue;if(at[d]!=null){b.add(i);b.add(at[d])}else at[d]=i}}return b}
function sdRender(){
  const cur=S.cur,bad=sdClash(cur),sd=sdSel>=0?cur[sdSel]:String(sdLit),h=sdHintOn,cutAt=h&&h.cut?new Map(h.cut):null;
  sdCells.forEach((e,i)=>{const d=cur[i],n=S.notes[i],giv=S.given[i]!='0';
    e.classList.toggle('g',giv);e.classList.toggle('sel',i==sdSel);e.classList.toggle('pe',!h&&sdSel>=0&&i!=sdSel&&sdSee(i,sdSel));e.classList.toggle('sm',!h&&d!='0'&&d==sd&&i!=sdSel);e.classList.toggle('bad',bad.has(i));
    e.classList.toggle('hu',!!h&&h.units.some(u=>SDU[u].includes(i)));e.classList.toggle('hc',!!h&&h.cells.includes(i));e.classList.toggle('hp',!!h&&(h.put&&h.put[0]==i||h.pivot==i));e.classList.toggle('hw',!!h&&h.wrong==i);
    const key=d+'|'+n+'|'+(cutAt&&cutAt.has(i)?cutAt.get(i):0)+'|'+(sd!='0'?sd:'')+(h&&h.show?'|'+(h.show[i]||0):'');if(e.dataset.k==key)return;e.dataset.k=key;
    const m=d!='0'?0:h&&h.show&&(h.cells.includes(i)||cutAt&&cutAt.has(i))?h.show[i]:n; // while a hint is up, its squares show what could go in them
    e.innerHTML=d!='0'?`<b>${d}</b>`:m?`<div class="nt">${[1,2,3,4,5,6,7,8,9].map(x=>`<i class="${cutAt&&cutAt.has(i)&&cutAt.get(i)>>(x-1)&1?'no':''}${sd==x&&!h?' s':''}">${m>>(x-1)&1?x:''}</i>`).join('')}</div>`:''});
  $('sdp').querySelectorAll('.sdn button').forEach(b=>{const d=b.dataset.d,k=9-[...cur].filter(x=>x==d).length;b.classList.toggle('out',k<=0);b.lastChild.textContent=k>0?k:'✓';b.classList.toggle('pen',sdPen);b.classList.toggle('has',sdPen&&sdSel>=0&&cur[sdSel]=='0'&&!!(S.notes[sdSel]>>(d-1)&1));b.classList.toggle('lit',!h&&!won&&sdSel<0&&d==sdLit)});
  const nb=$('sdp').querySelector('[data-t=n]');nb.setAttribute('aria-pressed',sdPen);nb.textContent=sdPen?'Notes: on':'Notes: off';
  $('sdm').innerHTML=h?`<span>${h.say}${h.cut?' <em>Tap Hint for the next step.</em>':''}</span>`:won?'':bad.size?'<span>The red numbers clash.</span>':sdSel<0?sdLit?`<span>Showing every ${sdLit}. Tap ${sdLit} again to stop.</span>`:'<span>Tap a square, then a number.</span>':sdPen?'<span>Notes: jot down what could go in this square.</span>':''}
function sdSetN(d){ // put a number in the selected square, or note it. With no square selected, light up every one of that number
  if(won||S.gaveUp)return;const i=sdSel,hid=sdHintOn;sdHintOn=null;if(i<0){sdLit=sdLit==d&&!hid?0:d;return sdRender()}if(S.given[i]!='0'){sdRender();return toast('That number came with the puzzle')}
  const b=1<<(d-1);if(sdPen){if(S.cur[i]!='0')return toast('Erase the number first');snap();S.notes[i]^=b}
  else{snap();const a=[...S.cur],on=a[i]==d;a[i]=on?'0':String(d);S.cur=a.join('');if(!on){S.notes[i]=0;SDP[i].forEach(p=>S.notes[p]&=~b)}}
  sdAfter()}
function sdAfter(){moves++;render();if(S.cur==S.sol)return sdWin();save()}
function sdErase(){const i=sdSel;sdHintOn=null;if(won||i<0||S.given[i]!='0'||S.cur[i]=='0'&&!S.notes[i])return sdRender();snap();if(S.cur[i]!='0'){const a=[...S.cur];a[i]='0';S.cur=a.join('')}else S.notes[i]=0;sdAfter()}
function sdFill(){if(won)return;sdHintOn=null;const c=sdStart([...S.cur].map(Number),S.el).c;snap();S.notes=c.slice();sdAfter()}
function sdWin(){won=true;stopTimer();sdSel=-1;sdLit=0;sdHintOn=null;if(!S.daily)ngDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};
  const nb=!D.best[S.mode]||secs<D.best[S.mode];if(nb)D.best[S.mode]=secs;render();save();
  sdCells.forEach((e,i)=>{e.style.animation='none';void e.offsetWidth;e.style.animation=`rvl .38s ease-out ${((i/9|0)+i%9)*45}ms both`;setTimeout(()=>{e.style.animation=''},1400)});
  $('wttl').textContent='Solved!';$('wtxt').textContent=`Puzzle #${S.num} in ${fmt(secs)}. ${nb?'New best time!':'Best: '+fmt(D.best[S.mode])+'.'} ${NAMES[S.mode].split(' · ')[1]} puzzles solved: ${ngDone[S.mode].size}.`;
  $('bAgain').textContent='Next: puzzle #'+sdNext(S.mode);$('bRetry').hidden=true;celebrate('confetti',()=>S.daily?dailyFinish(true):$('win').hidden=false)}
/* the hint: a wrong number first, then the simplest next step. If something has to be ruled out before any number can go in, it says that first and remembers it */
function sdHint(){if(won)return;sdLit=0;const w=[...S.cur].findIndex((d,i)=>d!='0'&&d!=S.sol[i]);
  if(w>=0){sdSel=w;sdHintOn={wrong:w,cells:[],units:[],say:`This ${S.cur[w]} is wrong.`};return sdRender()}
  const v=[...S.cur].map(Number),st0=sdStart(v,S.el),st=sdStart(v,S.el),steps=[];
  for(let k=0;k<200;k++){const s=sdNextStep(st,4);if(!s)break;steps.push(s);sdDo(st,s);if(s.put)break}
  if(!steps.length||!steps[steps.length-1].put)return toast('No hint for this one');
  const goal=steps.pop(),id=s=>s.k+'|'+s.cut.map(x=>x.join(':')).join();let need=steps; // leave out anything the last step doesn't rest on
  const works=list=>{const t=sdStart(v,S.el);for(const s of list){let ok=false;sdFind(t,4,x=>x.cut&&x.k==s.k&&s.cut.every(([i,m])=>{const y=x.cut.find(z=>z[0]==i);return y&&(y[1]&m)==(m&t.c[i])||!(t.c[i]&m)})?(ok=true):false);if(!ok)return false;sdDo(t,s)}let hit=false;sdFind(t,2,x=>x.put&&x.put[0]==goal.put[0]&&x.k==goal.k?(hit=true):false);return hit};
  for(let k=need.length-1;k>=0;k--){const l=need.filter((_,j)=>j!=k);if(works(l))need=l}
  const s=need[0]||goal;sdHintOn=Object.assign({show:st0.c},s);if(s.put)sdSel=s.put[0];else{sdSel=-1;s.cut.forEach(([i,m])=>{S.el[i]|=m;S.notes[i]&=~m});save(false)}
  touched=true;sdRender()}
sdB.addEventListener('pointerdown',e=>{const c=e.target.closest('.sdc');if(!c||won)return;const i=+c.dataset.i;sdHintOn=null;sdLit=0;sdSel=sdSel==i?-1:i;touched=true;startTimer();sdRender()});
sdB.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||won)return;const t=b.dataset.t;if(t=='n'){sdPen=!sdPen;sdHintOn=null;return sdRender()}if(t=='e')return sdErase();if(t=='f')return sdFill();if(b.dataset.d)sdSetN(+b.dataset.d)});
document.addEventListener('keydown',e=>{if(!S||S.mode[0]!='q'||won||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName)||[...document.querySelectorAll('.ov,.sheet')].some(x=>!x.hidden)||sdB.hidden)return;const k=e.key;
  if(/^[1-9]$/.test(k))sdSetN(+k);else if(k=='Backspace'||k=='Delete'||k=='0')sdErase();else if(k=='n'||k=='N'){sdPen=!sdPen;sdRender()}else if(k.startsWith('Arrow')){sdHintOn=null;sdLit=0;const i=sdSel<0?40:sdSel,r=i/9|0,c=i%9,m={ArrowUp:[8,0],ArrowDown:[1,0],ArrowLeft:[0,8],ArrowRight:[0,1]}[k];sdSel=sdSel<0?40:(r+m[0])%9*9+(c+m[1])%9;startTimer();sdRender()}else return;e.preventDefault()});
addGame({
  id:'sudoku',name:'Sudoku',cat:'Words and Puzzles',
  modes:{q1:['Sudoku · Easy','Easy'],q2:['Sudoku · Medium','Medium'],q3:['Sudoku · Hard','Hard'],q4:['Sudoku · Expert','Expert']},
  view:'sd',undo:true,numbered:true,
  svg:'<svg viewBox="0 0 44 44"><rect x="4" y="4" width="36" height="36" rx="4" fill="#f4f1ea"/><path d="M16 4v36M28 4v36M4 16h36M4 28h36" stroke="#5d6168" stroke-width="1.8"/><g font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="12" text-anchor="middle"><text x="10" y="14.500" fill="#1f2a24">5</text><text x="34" y="14.500" fill="#1f2a24">3</text><text x="22" y="26.500" fill="#1f5fd1">7</text><text x="10" y="38.500" fill="#1f2a24">9</text><text x="34" y="38.500" fill="#1f5fd1">1</text></g></svg>',
  deal(mode,num){return sdNew(mode,num)},
  daily(mode,{dn}){return sdNew(mode,1000000+dn)},
  layout(){sdBuild()},
  render(){sdRender()},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`#${S.num} · ${fmt(secs)}`;$('bUndo').disabled=!hist.length||won},
  hint(){sdHint()},
  beforeUndo(){sdHintOn=null},
  again(){if(!S.gaveUp||S.daily)return false;newGame(S.mode);return true},
  busy(){return !won&&S.cur!=S.given},
  begun(x){return x.cur!=x.given},
  canGiveUp(){return true},
  giveScore(){let r=0,t=0;[...S.given].forEach((g,i)=>{if(g!='0')return;t++;if(S.cur[i]==S.sol[i])r++;else if(S.cur[i]!='0')r--});return Math.max(0,Math.round(500*r/Math.max(1,t)))},
  snap(){return S.cur},
  revealed(snap){return sdCells.filter((_,i)=>snap[i]!=S.cur[i])},
  giveUp(){sdSel=-1;sdLit=0;sdHintOn=null;S.cur=S.sol;S.gaveUp=true},
  answerText(){return 'The finished puzzle is shown.'},
  points({win,t,par}){return par({q1:300,q2:480,q3:840,q4:1320}[S.mode])},
  line({nm,p,t}){return `${nm}${p} · solved in ${t}`},
  pic({win,t}){return `🔢 ${NAMES[S.mode].split(' · ')[1]} ${win?`solved in ⏱ ${t} ✓`:'gave up'}`},
  help:()=>({t:'Sudoku',goal:'Fill the grid so every row, every column and every 3×3 box has the numbers 1 to 9 once each.',
 rules:['The dark numbers come with the puzzle and can’t be changed.','Every puzzle has one answer, and you never have to guess.','Easy and Medium only need you to find the one place a number can go. Hard needs you to rule things out with pairs. Expert needs three-square patterns too.'],
 ui:['Tap a square, then a number. Tap the same number again to take it back.','With no square selected, tap a number to light up every one of it on the board. Tap it again to stop.','The small number on each button is how many are left to place.','Turn Notes on to jot down what could go in a square. Notes clear themselves when you place a number that rules them out.','Fill notes writes every number that still fits into every empty square.','Numbers that clash turn red. Hint explains the next step you could take, and points out a wrong number first.','On a keyboard: arrow keys, 1 to 9, Backspace, and N for notes.']})
});
