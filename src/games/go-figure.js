/* ---------- Go Figure!, after the old Windows game: put four numbers and three operations in a line so it comes to the target. #12 is the same for everyone.
   The line can be worked out by the order of operations (S.l 0) or strictly left to right (S.l 1, with brackets drawn in to say so), and every puzzle has an answer both ways.
   S.nums and S.goal are the puzzle, S.at which number sits in each of the four spots (-1 for none), and S.op the three operations ('' for none) ---------- */
const FGM=['c2','c3','c4','c5'],FGO='+−×÷';for(const m of FGM)ngDone[m]=new Set();
const fgGcd=(a,b)=>b?fgGcd(b,a%b):Math.abs(a)||1,fgShow=v=>(v.n<0?'−':'')+Math.abs(v.n)+(v.d>1?'/'+v.d:'');
/* one step: a fraction {n,d}, w the operations it took so far (1 + 2 − 4 × 8 ÷), c whether it's been whole numbers all along, and k and l the way it was made, however it was written down: 2 + 3 is 3 + 2 */
const fgNum=n=>({n,d:1,w:0,c:1,k:'n',l:['n'+n]}),fgStr=v=>v.k+v.l.slice().sort().join(''),fgFlat=(v,k)=>v.k==k?v.l:[k+'('+fgStr(v)+')'],fgFlip=l=>l.map(s=>({'+':'-','-':'+','*':'/','/':'*'})[s[0]]+s.slice(1));
function fgCalc(a,o,b){const i=FGO.indexOf(o);let n,d;if(i<2){n=a.n*b.d+(i?-1:1)*b.n*a.d;d=a.d*b.d}else if(i==2){n=a.n*b.n;d=a.d*b.d}else{if(!b.n)return null;n=a.n*b.d;d=a.d*b.n}
  if(d<0){n=-n;d=-d}const g=fgGcd(n,d),k=i<2?'+':'*',r=fgFlat(b,k);return{n:n/g,d:d/g,w:a.w|b.w|1<<i,c:a.c&&b.c&&d==g&&n>=0?1:0,k,l:[...fgFlat(a,k),...(i%2?fgFlip(r):r)]}}
/* what a line comes to, or null if it divides by zero */
function fgLine(ns,os,ltr){let v=ns.map(fgNum),o=os.slice();for(const now of ltr?['+−×÷']:['×÷','+−'])for(let i=0;i<o.length;)if(now.includes(o[i])){const x=fgCalc(v[i],o[i],v[i+1]);if(!x)return null;v.splice(i,2,x);o.splice(i,1)}else i++;return v[0]}
const fgOrders=(()=>{const o=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)if(a!=b&&b!=c&&a!=c)o.push([a,b,c,6-a-b-c]);return o})(),fgOps=(()=>{const o=[];for(const a of FGO)for(const b of FGO)for(const c of FGO)o.push([a,b,c]);return o})();
/* every target these numbers can make without fractions or going below zero: {target: {really different ways: the operations each takes}} */
function fgWays(nums,ltr){const out=new Map(),seen=new Set();for(const at of fgOrders){const ns=at.map(i=>nums[i]),k=ns.join();if(seen.has(k))continue;seen.add(k);
    for(const os of fgOps){const v=fgLine(ns,os,ltr);if(!v||!v.c)continue;if(!out.has(v.n))out.set(v.n,new Map());out.get(v.n).set(fgStr(v),v.w)}}return out}
/* every line that hits the target, whole-number ones first */
function fgAnswers(nums,goal,ltr){const a=[];for(const at of fgOrders)for(const op of fgOps){const v=fgLine(at.map(i=>nums[i]),op,ltr);if(v&&v.n==goal&&v.d==1)a.push({at,op,c:v.c})}return a.sort((x,y)=>y.c-x.c)}
/* the levels: how big the numbers and targets are, and which will do. w is how many ways there are, l the operations each one takes, and it has to be so for both ways of working it out */
const FGL={c2:{hi:9,lo:1,t:[10,40],ok:w=>w>=3},
  c3:{hi:12,lo:1,t:[10,100],ok:(w,l)=>w<=4&&l.every(o=>o>3)},                 // adding and subtracting aren't enough
  c4:{hi:25,lo:2,t:[20,200],ok:(w,l,N)=>w<=2&&Math.max(...N)>10&&l.every(o=>o&12&&o&10)}, // hardly any ways, and none of them is only adding and multiplying
  c5:{hi:13,lo:1,t:[24,24],ok:()=>true}};
function fgMake(mode,num){const R=prng(num*7349+mode.charCodeAt(1)*10111),L=FGL[mode],r=(a,b)=>a+Math.floor(R()*(b-a+1));
  for(;;){const nums=[0,0,0,0].map(()=>r(L.lo,L.hi));if(nums.some(n=>nums.filter(m=>m==n).length>2))continue;
    const A=fgWays(nums,0),fit=([t,w])=>t>=L.t[0]&&t<=L.t[1]&&!nums.includes(t)&&L.ok(w.size,[...w.values()],nums),a=[...A].filter(fit);if(!a.length)continue;
    const B=fgWays(nums,1),c=a.map(x=>x[0]).filter(t=>B.has(t)&&fit([t,B.get(t)])).sort((a,b)=>a-b);if(c.length)return{nums,goal:c[r(0,c.length-1)]}}}
function fgNew(mode,num){num=num||fgNext(mode);const z=fgMake(mode,num);return{mode,num,nums:z.nums,goal:z.goal,at:[-1,-1,-1,-1],op:['','',''],l:D.set.fgL?1:0}}
function fgNext(mode){const g=D.saves[mode],n=g&&g.S&&g.S.num||0;for(let i=n+1;;i++)if(!ngDone[mode].has(i))return i}
/* fgCur is the spot waiting to be filled: 'n2' or 'o1', or '' for the first empty one */
const fgB=$('fg'),fgOver=()=>!!(won||S.gaveUp),fgFull=()=>S.at.every(i=>i>=0)&&S.op.every(Boolean);let fgCur='',fgMsg='',fgKey='';
const fgVal=n=>fgLine(S.at.slice(0,n).map(i=>S.nums[i]),S.op.slice(0,n-1),S.l); // what the first n numbers come to
function fgText(){const n=S.at.map(i=>S.nums[i]),o=S.op;return S.l?`((${n[0]} ${o[0]} ${n[1]}) ${o[1]} ${n[2]}) ${o[2]} ${n[3]}`:`${n[0]} ${o[0]} ${n[1]} ${o[1]} ${n[2]} ${o[2]} ${n[3]}`}
function fgRender(){const k=S.mode+S.num+(S.daily||''),over=fgOver(),full=fgFull();if(k!=fgKey){fgKey=k;fgCur=fgMsg=''}
  if(!fgB.firstChild){const par=(c,t)=>`<u class="${c}">${t}</u>`,n=i=>`<button class="fgs" data-s="n${i}"></button>`,o=i=>`<button class="fgs op" data-s="o${i}"></button>`,nm={'+':'plus','−':'minus','×':'times','÷':'divided by'};
    fgB.innerHTML=`<div class="fgt"><small>Make</small><b></b></div><div class="fge">${par('','((')+n(0)+o(0)+n(1)+par('',')')+o(1)+n(2)+par('',')')+o(2)+n(3)}</div><div class="fgm" role="status"></div><div class="fgn">${[0,1,2,3].map(i=>`<button data-n="${i}"></button>`).join('')}</div><div class="fgo">${[...FGO].map(o=>`<button data-o="${o}" aria-label="${nm[o]}">${o}</button>`).join('')}</div><div class="fgl" role="group" aria-label="How it’s worked out"><button data-l="0">Order of operations</button><button data-l="1">Left to right</button></div><button class="fgc" data-c="1">Clear</button>`}
  const q=s=>fgB.querySelector(s),nx=fgCur||'',en=S.at.indexOf(-1),eo=S.op.indexOf('');q('.fgt b').textContent=S.goal;fgB.classList.toggle('done',over);fgB.classList.toggle('ltr',!!S.l);
  fgB.querySelectorAll('.fgs').forEach(b=>{const s=b.dataset.s,i=+s[1],t=s[0]=='n'?S.at[i]>=0?String(S.nums[S.at[i]]):'':S.op[i];if(b.textContent!=t)b.textContent=t;b.classList.toggle('on',!!t);b.classList.toggle('cur',!over&&(nx?nx==s:s=='n'+en||s=='o'+eo));b.disabled=over;b.setAttribute('aria-label',t?`${t}, tap to take it out`:s[0]=='n'?'a number goes here':'an operation goes here')});
  fgB.querySelectorAll('[data-n]').forEach((b,i)=>{b.textContent=S.nums[i];b.disabled=over||S.at.includes(i)});fgB.querySelectorAll('[data-o]').forEach(b=>b.disabled=over);
  fgB.querySelectorAll('[data-l]').forEach(b=>{b.classList.toggle('sel',+b.dataset.l==S.l);b.setAttribute('aria-pressed',+b.dataset.l==S.l);b.disabled=over});q('.fgc').hidden=over||!fgAny();
  let n=0;while(n<4&&S.at[n]>=0&&(!n||S.op[n-1]))n++;const v=n>1?fgVal(n):0; // as far as it's filled in without a gap
  q('.fgm').innerHTML=over&&full?`<b class="ok">= ${S.goal}</b>`:(n>1?`<b>${v?`${full?'=':'So far:'} ${fgShow(v)}`:'You can’t divide by zero'}</b>`:'')+(fgMsg?`<span>${fgMsg}</span>`:n>1?'':'<span>Use all four numbers, once each.</span>')}
const fgAny=()=>S.at.some(i=>i>=0)||S.op.some(Boolean);
function fgTap(d){if(fgOver())return;fgMsg='';
  if(d.l!=null){const l=+d.l;if(l==S.l)return;snap();S.l=l;D.set.fgL=l}
  else if(d.c){snap();S.at=[-1,-1,-1,-1];S.op=['','',''];fgCur=''}
  else if(d.s){const i=+d.s[1],num=d.s[0]=='n',has=num?S.at[i]>=0:S.op[i];if(has){snap();if(num)S.at[i]=-1;else S.op[i]='';fgCur=d.s}else fgCur=fgCur==d.s?'':d.s;touched=true;startTimer()}
  else if(d.n!=null){const i=fgCur[0]=='n'?+fgCur[1]:S.at.indexOf(-1);if(i<0||S.at.includes(+d.n))return;snap();S.at[i]=+d.n;moves++;if(fgCur[0]=='n')fgCur=''}
  else if(d.o){const i=fgCur[0]=='o'?+fgCur[1]:S.op.indexOf('');if(i<0){toast('Tap an operation in the line to change it');return}snap();S.op[i]=d.o;moves++;if(fgCur[0]=='o')fgCur=''}
  fgDone()}
function fgDone(){if(fgFull()){const v=fgVal(4);if(v&&v.n==S.goal&&v.d==1)return fgWin()}render();save()}
function fgWin(){won=true;fgCur='';stopTimer();if(!S.daily)ngDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};const nb=!D.best[S.mode]||secs<D.best[S.mode];if(nb)D.best[S.mode]=secs;render();save();
  $('wttl').textContent='Go figure!';$('wtxt').textContent=`${fgText()} = ${S.goal}. Puzzle #${S.num} in ${fmt(secs)}. ${nb?'New best time!':'Best: '+fmt(D.best[S.mode])+'.'} ${NAMES[S.mode].split(' · ')[1]} puzzles solved: ${ngDone[S.mode].size}.`;
  $('bAgain').textContent='Next: puzzle #'+fgNext(S.mode);$('bRetry').hidden=true;celebrate('confetti',()=>S.daily?dailyFinish(true):$('win').hidden=false)}
/* the hint: whatever can't be right comes out first, and then the next number and operation go in */
function fgHint(){if(fgOver())return;const N=S.nums,same=(a,i)=>S.at[i]<0||N[S.at[i]]==N[a.at[i]],op=(a,i)=>!S.op[i]||S.op[i]==a.op[i],wrong=a=>[0,1,2,3].filter(i=>!same(a,i)).length+[0,1,2].filter(i=>!op(a,i)).length,L=fgAnswers(N,S.goal,S.l);let a=L[0];for(const x of L)if(wrong(x)<wrong(a))a=x;
  snap();fgCur='';if(wrong(a)){[0,1,2,3].forEach(i=>{if(!same(a,i))S.at[i]=-1});[0,1,2].forEach(i=>{if(!op(a,i))S.op[i]=''});fgMsg='What’s left is right.'}
  else{const i=S.at.indexOf(-1),j=S.op.indexOf('');if(i>=0)S.at[i]=N.findIndex((n,k)=>n==N[a.at[i]]&&!S.at.includes(k));if(j>=0)S.op[j]=a.op[j];fgMsg=''}
  fgDone()}
fgB.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)fgTap(b.dataset)});
addGame({
  id:'gofigure',name:'Go Figure!',cat:'Words and Puzzles',
  modes:{c2:['Go Figure! · Easy','Easy'],c3:['Go Figure! · Medium','Medium'],c4:['Go Figure! · Hard','Hard'],c5:['Go Figure! · Always 24','Always 24']},
  view:'fg',undo:true,numbered:true,
  svg:'<svg viewBox="0 0 44 44"><rect x="2" y="2" width="40" height="40" rx="8" fill="#e8792b"/><g fill="#fff8e6"><rect x="6" y="18" width="14" height="14" rx="3"/><rect x="24" y="18" width="14" height="14" rx="3"/></g><g font-family="Barlow Condensed,sans-serif" font-weight="800" text-anchor="middle"><text x="22" y="14.500" font-size="13" fill="#fff8e6">24</text><text x="13" y="29.500" font-size="13" fill="#7a2f0b">6</text><text x="31" y="29.500" font-size="13" fill="#7a2f0b">4</text><text x="22" y="40" font-size="10" fill="#fff8e6">+ − × ÷</text></g></svg>',
  deal(mode,num){return fgNew(mode,num)},
  daily(mode,{dn}){return fgNew(mode,1000000+dn)},
  layout(){},
  render(){fgRender()},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`#${S.num} · ${fmt(secs)}`;$('bUndo').disabled=!hist.length||won},
  hint(){fgHint()},
  beforeUndo(){fgMsg=fgCur=''},
  again(){if(!S.gaveUp||S.daily)return false;newGame(S.mode);return true},
  busy(){return !won&&this.begun(S)},
  begun(x){return x.at.some(i=>i>=0)||x.op.some(Boolean)},
  canGiveUp(){return true},
  giveScore(){return 0},
  giveUp(){const a=fgAnswers(S.nums,S.goal,S.l)[0];S.at=a.at.slice();S.op=a.op.slice();fgCur=fgMsg='';S.gaveUp=true},
  answerText(){return `${fgText()} = ${S.goal}`},
  points({par}){return par({c2:60,c3:120,c4:240,c5:90}[S.mode])},
  line({nm,p,t}){return `${nm}${p} · solved in ${t}`},
  pic({win,t}){return `🧮 ${NAMES[S.mode].split(' · ')[1]} ${win?`solved in ⏱ ${t} ✓`:'gave up'}`},
  help:()=>({t:'Go Figure!',goal:'Put the four numbers in a line, with operations between them, so it comes to the target.',
 rules:['Use all four numbers, once each. You can use any operation as often as you like.','Order of operations: multiplying and dividing come first, then adding and subtracting. So 2 + 3 × 4 is 14.','Left to right: each step uses the answer so far, and brackets are drawn in to show it. So (2 + 3) × 4 is 20.','You can switch between the two whenever you like. Every puzzle has an answer both ways, though it’s often a different one.','You never need fractions or negative numbers, but you can use them if they help.','Easy has several answers. Medium takes some multiplying or dividing. Hard has only one or two answers. In Always 24, the target never changes.'],
 ui:['Tap numbers and operations to fill in the line from left to right.','Tap anything in the line to take it out, then tap what should go there instead. Tap an empty spot to fill that one next.','Hint puts in the next number and operation. If something in the line can’t be right, it takes that out first.','It’s solved as soon as the line comes to the target.']})
});
