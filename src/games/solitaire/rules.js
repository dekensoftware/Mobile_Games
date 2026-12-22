/* rules */
function piles(){
  const a=[];if(gm().piles)return gm().piles(a);






  if(isFC())S.cells.forEach((p,i)=>a.push({t:'cell',i,p}));
  else{a.push({t:'stock',p:S.stock});if(isK())a.push({t:'waste',p:S.waste})}
  S.found.forEach((p,i)=>a.push({t:'found',i,p}));S.tab.forEach((p,i)=>a.push({t:'tab',i,p}));return a;
}
function where(id){for(const q of piles()){const k=q.p.findIndex(c=>c.id==id);if(k>=0)return{t:q.t,i:q.i,k}}}
const pile=w=>w.t=='waste'?S.waste:w.t=='stock'?S.stock:w.t=='found'?S.found[w.i]:w.t=='cell'?S.cells[w.i]:S.tab[w.i];
function altRun(p,k){for(let j=k+1;j<p.length;j++)if(red(p[j].s)==red(p[j-1].s)||p[j].r!=p[j-1].r-1)return false;return true}
function suitRun(p,k){for(let j=k+1;j<p.length;j++)if(!p[j].up||p[j].s!=p[k].s||p[j].r!=p[j-1].r-1)return false;return true}
function movable(w){
  const p=pile(w);if(!p[w.k]||!p[w.k].up)return false;
  if(w.t=='tab')return isFC()?altRun(p,w.k):isSP()?suitRun(p,w.k):true;
  if(w.t=='found'&&!isK())return false;
  return w.k==p.length-1;
}
function cap(toEmpty){
  const free=S.cells.filter(p=>!p.length).length,e=S.tab.filter(p=>!p.length).length-(toEmpty?1:0);
  return (free+1)*2**Math.max(0,e);
}
function fits(w,d){
  if(w.t==d.t&&w.i==d.i)return false;
  const p=pile(w),c=p[w.k],n=p.length-w.k,t=top(pile(d));
  if(d.t=='found')return !isSP()&&n==1&&w.t!='found'&&(t?t.s==c.s&&t.r==c.r-1:c.r==1);
  if(d.t=='cell')return n==1&&!t&&w.t!='cell';
  if(d.t!='tab')return false;
  if(isSP())return !t||(t.up&&t.r==c.r+1);
  if(isFC()&&n>cap(!t))return false;
  return t?t.up&&red(t.s)!=red(c.s)&&t.r==c.r+1:(isFC()||c.r==13);
}
function snap(){hist.push(encS(S));if(hist.length>300)hist.shift();touched=true;startTimer()}
function flipTops(){S.tab.forEach(p=>{if(p.length&&!top(p).up)top(p).up=true})}
function clearRuns(){ // Spider: a full King-to-Ace run of one suit goes off the table
  S.tab.forEach(p=>{
    const k=p.length-13;if(k<0||p[k].r!=13||!p[k].up||!suitRun(p,k))return;
    S.found.find(f=>!f.length).push(...p.splice(k).reverse());
  });
  flipTops();
}
function doMove(w,d,auto){
  if(!fits(w,d))return false;
  if(!auto)snap();
  const p=pile(w),run=p.splice(w.k);pile(d).push(...run);
  flipTops();
  if(!auto){moves++;if(isFC())autoplay();if(isSP())clearRuns();render();save();check()}
  return true;
}
function safe(c){ // FreeCell automatic play: only when nothing could still need this card
  if(c.r<=2)return true;
  return S.found.every((p,s)=>red(s)==red(c.s)||p.length>=c.r-1);
}
function autoplay(){
  for(let go=true;go;){
    go=false;
    const src=[];S.cells.forEach((p,i)=>p.length&&src.push({t:'cell',i,k:0}));S.tab.forEach((p,i)=>p.length&&src.push({t:'tab',i,k:p.length-1}));
    for(const w of src){if(!safe(pile(w)[w.k]))continue;for(let i=0;i<4;i++)if(doMove(w,{t:'found',i},true)){go=true;break}if(go)break}
  }
}
function tabOrder(w){const n=S.tab.length,b=w.t=='tab'?w.i:-1,o=[];for(let j=1;j<=n;j++)o.push((b+j+n)%n);return o}
function autoMove(w){
  const p=pile(w),n=p.length-w.k,c=p[w.k];
  if(n==1&&w.t!='found'&&!isSP())for(let i=0;i<4;i++)if(doMove(w,{t:'found',i}))return;
  const o=tabOrder(w);
  if(isSP())for(const i of o){const t=top(S.tab[i]);if(t&&t.s==c.s&&doMove(w,{t:'tab',i}))return}
  for(const i of o)if(S.tab[i].length&&doMove(w,{t:'tab',i}))return;
  if(isFC()&&n==1&&w.t!='cell')for(let i=0;i<4;i++)if(doMove(w,{t:'cell',i}))return;
  if(!(w.t=='tab'&&w.k==0))for(const i of o)if(!S.tab[i].length&&doMove(w,{t:'tab',i}))return;
  shake(p.slice(w.k).map(c=>c.id));
}
function shake(ids){if(netHL)return;ids.forEach(id=>{const e=els[id];e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');setTimeout(()=>e.classList.remove('shake'),320)});scheduleHint()}
function drawStock(){
  if(isFC())return false;
  if(isSP()){
    if(!S.stock.length)return false;
    if(S.tab.some(p=>!p.length)){toast('Fill every column before dealing');return false}
    snap();S.tab.forEach(p=>{const c=S.stock.pop();c.up=true;p.push(c)});clearRuns();
    moves++;render();save();check();return true;
  }
  if(!S.stock.length&&!S.waste.length)return false;
  snap();
  if(!S.stock.length){S.stock=S.waste.reverse();S.stock.forEach(c=>c.up=false);S.waste=[]}
  else for(let k=0;k<(S.mode=='k3'?3:1)&&S.stock.length;k++){const c=S.stock.pop();c.up=true;S.waste.push(c)}
  moves++;render();save();return true;
}

