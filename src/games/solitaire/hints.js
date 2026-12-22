/* hints: only moves that make progress */
function lateral(w,d){
  if(d.t=='found')return false;
  if(w.t=='found')return true;                       // taking a card back off a foundation
  if(d.t=='tab'&&!pile(d).length)return true;        // empty-column moves are obvious; no hint
  const t=top(pile(d));
  if(w.t=='cell')return !t;                          // free cell to empty column just swaps spaces
  if(w.t!='tab')return false;                        // waste plays always help
  const p=pile(w),c=p[w.k];
  if(w.k==0)return !t;                               // whole column to an empty column
  const par=p[w.k-1];if(!par.up)return false;        // uncovers a face-down card
  if(isSP())return par.r==c.r+1&&(par.s==c.s||!t||t.s!=c.s);
  return red(par.s)!=red(c.s)&&par.r==c.r+1;         // already sitting on an equally good card
}
function hintCards(){
  const out=[];
  for(const q of piles()){
    if(q.t=='stock')continue;
    for(let k=0;k<q.p.length;k++){
      const w={t:q.t,i:q.i,k};if(!movable(w))continue;
      const dests=S.found.map((_,i)=>({t:'found',i})).concat(S.tab.map((_,i)=>({t:'tab',i})));
      if(dests.some(d=>fits(w,d)&&!lateral(w,d)))out.push(q.p[k].id);
    }
  }
  return out;
}
function clearHints(){els.forEach(e=>e.classList.remove('hint'));slots.forEach(e=>e.classList.remove('hint'))}
function showHints(manual){
  clearHints();if(won||drag)return;
  const ids=hintCards();
  ids.forEach(id=>{const w=where(id);(w.t=='tab'?pile(w).slice(w.k):[pile(w)[w.k]]).forEach(c=>els[c.id].classList.add('hint'))});
  if(ids.length)return;
  if(isK()){
    if(S.stock.length)return els[top(S.stock).id].classList.add('hint');
    if(S.waste.length)return L.stockSlot.classList.add('hint');
  }
  if(isSP()&&S.stock.length&&!S.tab.some(p=>!p.length))return els[top(S.stock).id].classList.add('hint');
  if(manual)toast(isFC()&&S.cells.some(p=>!p.length)?'Only free-cell moves left':isSP()&&S.stock.length?'Fill every column, then deal':'No moves that make progress');
}
function scheduleHint(){clearTimeout(hintT);clearHints();if(S&&!S.daily&&gm().autoHint&&D.set.hints&&!won)hintT=setTimeout(()=>gm().autoHint(),D.set.delay*1000)}

