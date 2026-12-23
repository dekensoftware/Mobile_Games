/* ---------- TriPeaks: clear three peaks by taking cards one higher or lower than the last one. Every deal can be won ---------- */
const TP_KIDS=[];for(let i=0;i<3;i++)TP_KIDS.push([3+2*i,4+2*i]);for(let j=0;j<6;j++)TP_KIDS.push([9+j+(j>>1),10+j+(j>>1)]);for(let j=0;j<9;j++)TP_KIDS.push([18+j,19+j]);for(let j=0;j<10;j++)TP_KIDS.push([]);
const TP_X=[],TP_Y=[];for(let i=0;i<3;i++){TP_X.push(1.5+3*i);TP_Y.push(0)}for(let j=0;j<6;j++){TP_X.push(1+j+(j>>1));TP_Y.push(1)}for(let j=0;j<9;j++){TP_X.push(.5+j);TP_Y.push(2)}for(let j=0;j<10;j++){TP_X.push(j);TP_Y.push(3)}
const tpNext=(a,b,wrap)=>Math.abs(a-b)==1||wrap&&Math.abs(a-b)==12,tpWrap=m=>m!='t2';
const tpOpen=(out,i)=>!(out>>i&1)&&TP_KIDS[i].every(k=>out>>k&1);
/* find a way to win from here, or null. Looks at every order of play, remembering where it has been */
function tpSolve(R_,stk,out,at,top,wrap,cap=60000){const seen=new Set(),path=[];let n=0;const full=(1<<28)-1;
  const go=(out,at,top)=>{if(out==full)return true;const key=(out*25+at)*14+top;if(seen.has(key))return false;seen.add(key);if(++n>cap)return false;
    for(let i=0;i<28;i++)if(tpOpen(out,i)&&tpNext(R_[i],top,wrap)){path.push(i);if(go(out|1<<i,at,R_[i]))return true;path.pop()}
    if(at<stk.length){path.push(-1);if(go(out,at+1,stk[at]))return true;path.pop()}return false};
  return go(out,at,top)?path:n>cap?undefined:null}
function tpNew(mode,num){num=num||1+Math.floor(Math.random()*99999);let d;for(let k=0;k<200;k++){d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});shuffle(d,prng(num*100003+k*7919));
    if(tpSolve(d.slice(0,28).map(c=>c.r),d.slice(29).map(c=>c.r),0,0,d[28].r,tpWrap(mode)))break}
  const tab=d.slice(0,28),waste=[d[28]],stock=d.slice(29).reverse();tab.forEach((c,i)=>c.up=i>17);waste[0].up=true;return{mode,num,tab,stock,waste,out:0,score:0,run:0,best:0}}
const tpFree=()=>S.tab.map((c,i)=>i).filter(i=>tpOpen(S.out,i)),tpFits=i=>tpNext(S.tab[i].r,top(S.waste).r,tpWrap(S.mode)),tpLeft=()=>S.tab.filter((c,i)=>!(S.out>>i&1)).length,tpPeaks=o=>[0,1,2].filter(i=>o>>i&1).length;
function tpTake(i){snap();const b=tpPeaks(S.out);S.out|=1<<i;const c=Object.assign({},S.tab[i],{up:true});S.waste.push(c);S.run++;S.best=Math.max(S.best,S.run);S.score+=S.run;const pk=tpPeaks(S.out);if(pk>b){S.score+=pk==3?30:15;toast(pk==3?'All three peaks!':`Peak cleared! +15`)}
  S.tab.forEach((x,k)=>{if(!x.up&&tpOpen(S.out,k))x.up=true});tpAfter()}
function tpDraw(){if(!S.stock.length)return toast('The pile is empty');snap();const c=S.stock.pop();c.up=true;S.waste.push(c);S.run=0;S.score-=5;tpAfter()}
function tpAfter(){moves++;touched=true;startTimer();clearHints();render();if(!tpLeft())return tpWin();save();if(!S.stock.length&&!tpFree().some(tpFits))tpStuck()}
function tpWin(){won=true;stopTimer();S.score+=S.stock.length*5;D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.tp=D.tp||{};const o=D.tp[S.mode],nb=o==null||S.score>o;if(nb)D.tp[S.mode]=S.score;render();save();
  $('wttl').textContent='You won!';$('wtxt').textContent=`${S.score} points, with a longest streak of ${S.best}. ${nb?'That’s your best score!':'Your best is '+D.tp[S.mode]+'.'} Wins: ${D.wins[S.mode]}.`;$('bAgain').textContent='Next deal';$('bRetry').hidden=true;celebrate('cards',()=>S.daily?dailyFinish(true):$('win').hidden=false)}
function tpStuck(){if(S.daily)return toast('No moves left. Undo, or give up');const st=S;setTimeout(()=>{if(S!==st||won||S.stock.length||tpFree().some(tpFits))return;$('wttl').textContent='No moves left';$('wtxt').textContent=`${tpLeft()} card${tpLeft()==1?'':'s'} to go. Every deal can be won, so try it again, or tap outside this box and undo.`;$('bAgain').textContent='New deal';$('bRetry').hidden=false;$('win').hidden=false},700)}
function tpHint(){clearHints();const p=tpSolve(S.tab.map(c=>c.r),S.stock.slice().reverse().map(c=>c.r),S.out,0,top(S.waste).r,tpWrap(S.mode),250000);
  if(p&&p.length){const c=p[0]<0?top(S.stock):S.tab[p[0]];els[c.id].classList.add('hint');return}
  toast(p===null?'This can’t be won from here. Undo a few':'I can’t find a way from here. Try undoing a few')}
function tpLayout(){const BW=board.clientWidth,BH=board.clientHeight,W=Math.min(BW-8,BH*1.25,980),cw=Math.floor(Math.min(W/10.12*1.12,(BH-40)/(1.42*4.7))),ch=Math.round(cw*1.42),gx=Math.min(cw*1.14,(W-cw)/9);
  L={cw,ch,gx,ox:(BW-gx*9-cw)/2,sy:Math.min(ch*.92,(BH-ch*2.5)/4)};const th=L.sy*3+ch,gap=Math.min(ch*1.5,Math.max(12,(BH-th-ch-50)/2));L.oy=Math.max(8,(BH-th-gap-ch-34)/2.1);L.wy=L.oy+th+gap;
  board.style.setProperty('--cw',cw+'px');board.style.setProperty('--ch',ch+'px');slots.forEach(e=>e.remove());slots=[];
  const s=document.createElement('div');s.className='slot';s.dataset.p='stock';s.style.transform=`translate(${BW/2-cw*1.5}px,${L.wy}px)`;board.prepend(s);
  const n=document.createElement('div');n.className='tpn';n.style.transform=`translate(0,${L.wy+ch+6}px)`;board.prepend(n);slots=[s,n];L.n=n;L.BW=BW;paintFaces()}
function tpRender(){const{cw,ch,gx,ox,oy,sy,wy,BW}=L;S.tab.forEach((c,i)=>{if(!(S.out>>i&1)){put(c,ox+TP_X[i]*gx,oy+TP_Y[i]*sy,10+TP_Y[i]*20+i,TP_Y[i]==3||tpOpen(S.out,i)?'full':'');els[c.id].classList.toggle('dim',false)}});
  const n=S.stock.length;S.stock.forEach((c,i)=>{c.up=false;put(c,BW/2-cw*1.5-Math.min(n-1-0,23)*.0-(n-1-i)*cw*.055,wy,200+i,'')});S.waste.forEach((c,i)=>put(c,BW/2+cw*.3,wy,300+i,i==S.waste.length-1?'full':''));
  L.n.innerHTML=`<span>${n} left in the pile</span><b>${S.run>1?`Streak of ${S.run}`:''}</b>`}
addGame({
  id:'tripeaks',name:'TriPeaks',cat:'Solitaire',
  modes:{t1:['TriPeaks','Classic'],t2:['TriPeaks · Harder','Harder (kings stop)']},
  undo:true,
  svg:'<svg viewBox="0 0 44 44"><g fill="#fff" stroke="#16181d" stroke-width="1.200"><rect x="6" y="6" width="9" height="13" rx="1.800" fill="#2f6fb5"/><rect x="18" y="6" width="9" height="13" rx="1.800" fill="#2f6fb5"/><rect x="30" y="6" width="9" height="13" rx="1.800" fill="#2f6fb5"/><rect x="1.500" y="15" width="9" height="13" rx="1.800"/><rect x="12" y="15" width="9" height="13" rx="1.800"/><rect x="23" y="15" width="9" height="13" rx="1.800"/><rect x="33.500" y="15" width="9" height="13" rx="1.800"/><rect x="17.500" y="30" width="9" height="13" rx="1.800"/></g><g font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="9" text-anchor="middle"><text x="6" y="25" fill="#c8102e">7</text><text x="16.500" y="25" fill="#16181d">9</text><text x="27.500" y="25" fill="#c8102e">K</text><text x="38" y="25" fill="#16181d">A</text><text x="22" y="40" fill="#16181d">8</text></g></svg>',
  deal(mode,num){return tpNew(mode,num)},
  daily(mode,{dn}){return tpNew(mode,200000+dn)},
  layout(){tpLayout()},
  render(){tpRender()},
  head(B){$('ttl').textContent='TriPeaks #'+S.num;$('stat').textContent=`${String(S.score).replace('-','−')} points · ${tpLeft()} to go`;$('bUndo').disabled=!hist.length||won},
  piles(a){a.push({t:'tab',p:S.tab.filter((c,i)=>!(S.out>>i&1))},{t:'stock',p:S.stock},{t:'waste',p:S.waste});return a},
  tap(e){if(won)return;clearHints();const ce=e.target.closest('.card');if(!ce)return;const id=+ce.dataset.id;if(S.stock.some(c=>c.id==id))return tpDraw();const i=S.tab.findIndex(c=>c.id==id);if(i<0||S.out>>i&1)return;if(tpOpen(S.out,i)&&tpFits(i))return tpTake(i);shake([id])},
  hint(){tpHint()},
  giveScore(){return Math.round(500*(28-tpLeft())/28)},
  giveDetail(){return `${28-tpLeft()} of 28 cards cleared`},
  points({win}){return Math.max(0,Math.min(1200,650+S.score*2))},
  line({nm,p,t}){return `${nm}${p} · ${S.score} points in ${t}`},
  pic({win,t}){const pk=tpPeaks(S.out);return '⛰️'.repeat(pk)+'▫️'.repeat(3-pk)+(win?` ${S.score} points · longest streak ${S.best}`:` ${28-tpLeft()} of 28 cards`)},
  help:m=>({t:'TriPeaks',goal:'Clear all 28 cards off the three peaks.',
    rules:['Take any face-up card that’s one higher or one lower than the card at the bottom right. Suits don’t matter.',tpWrap(m)?'Kings and aces connect, so you can go around the corner: Q, K, A, 2.':'In this version kings and aces don’t connect.','A face-down card turns over once both cards on top of it are gone.','When nothing fits, tap the pile for a new card.','Each card in a streak is worth one more than the last: 1, 2, 3 and so on. A new card from the pile ends the streak and costs 5 points.','The first two peaks are worth 15 points each and the last one 30. Cards left in the pile when you win are worth 5 each.','Every deal can be won.'],
    ui:['Hint looks ahead and shows a move that can still lead to a win. It tells you if there isn’t one.','Undo goes back as far as you like.']})
});
