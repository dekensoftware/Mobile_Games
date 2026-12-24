/* ---------- Word wheel ---------- */
const WLV={ // most answers allowed per word length; other real words still earn a free letter
  w7:{L:7,min:3,lo:8,cap:{3:3,4:4,5:3,6:2,7:1}},
  w8:{L:8,min:4,lo:9,cap:{4:4,5:4,6:3,7:2,8:1}},
  w9:{L:9,min:4,lo:10,cap:{4:4,5:4,6:3,7:2,8:2,9:1}}};
WLV.w7f=WLV.w7;WLV.w8f=WLV.w8;WLV.w9f=WLV.w9;
const wFree=m=>m[m.length-1]=='f'; // 'any letters' versions: the middle letter isn't required
const wDone={w7:new Set(),w8:new Set(),w9:new Set(),w7f:new Set(),w8f:new Set(),w9f:new Set(),g1:new Set(),g4:new Set(),g16:new Set()};
let WALL=null,WCOM=null,WTIER=new Map(),wLoading=null,wsel=[],wtap=false,wptr=null,wNewWord='',wFlash=null;
function wLoad(){
  if(WALL)return Promise.resolve();if(wLoading)return wLoading;
  wLoading=fetch('words.txt',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error('load');return r.text()}).then(t=>{
    const a=new Set(),c=[],tm=new Map(),TI={'+':1,'*':2,'^':3};for(const l of t.split('\n')){if(!l)continue;const ti=TI[l[0]];if(ti){const w=l.slice(1).trim();a.add(w);c.push(w);tm.set(w,ti)}else a.add(l.trim())}
    WTIER=tm;
    WALL=a;WCOM=c;
  }).catch(e=>{wLoading=null;throw e});
  return wLoading;
}
const wCnt=w=>{const c={};for(const ch of w)c[ch]=(c[ch]||0)+1;return c};
const wFits=(w,c)=>{const d={};for(const ch of w){d[ch]=(d[ch]||0)+1;if(d[ch]>(c[ch]||0))return false}return true};
function wGen(mode,num){ // puzzle #num is always the same: a long word, one of its letters in the middle
  const lv=WLV[mode],fr=wFree(mode),R_=prng(num*104729+lv.L*7919+(fr?31:0)),seeds=WCOM.filter(w=>w.length==lv.L);
  for(let t=0;t<800;t++){
    const seed=seeds[Math.floor(R_()*seeds.length)],c=wCnt(seed);
    const pool=WCOM.filter(w=>w!='lewis'&&w.length>=lv.min&&w.length<=lv.L&&wFits(w,c));
    const ls=Object.keys(c);for(let i=ls.length-1;i>0;i--){const j=Math.floor(R_()*(i+1));[ls[i],ls[j]]=[ls[j],ls[i]]}
    for(const ctr of ls){
      const tg=wPick(fr?pool:pool.filter(w=>w.includes(ctr)),lv,R_,[seed]);
      if(tg.length>=lv.lo){
        const outer=seed.split('');outer.splice(outer.indexOf(ctr),1);
        for(let i=outer.length-1;i>0;i--){const j=Math.floor(R_()*(i+1));[outer[i],outer[j]]=[outer[j],outer[i]]}
        return{center:ctr,outer,targets:tg.sort((a,b)=>a.length-b.length||(a<b?-1:1))};
      }
    }
  }
  return null;
}
const WVER=5; // bump when the answer list changes, so puzzles in progress pick up the new words
function wUpgrade(){ // same letters, answers rebuilt from the current list; words already found stay found
  const st=S;wLoad().catch(()=>{});if(!st.targets||(st.wv||0)>=WVER)return;
  wLoad().then(()=>{
    if(S!==st||(st.wv||0)>=WVER)return;
    const lv=WLV[st.mode],c=wCnt([...st.outer,st.center].join(''));
    const fr=wFree(st.mode),full=WCOM.filter(w=>w.length==lv.L&&(fr||w.includes(st.center))&&wFits(w,c));
    const tg=new Set(wPick(WCOM.filter(w=>w.length>=lv.min&&w.length<=lv.L&&(fr||w.includes(st.center))&&wFits(w,c)),lv,prng(st.num*7+1),[...st.found,...full.slice(0,1)]));
    st.bonus=st.bonus.filter(w=>{if(tg.has(w)){if(!st.found.includes(w))st.found.push(w);return false}return true});
    st.targets=[...tg].sort((a,b)=>a.length-b.length||(a<b?-1:1));st.wv=WVER;
    render();save();
  }).catch(()=>{});
}
function wPick(all,lv,R_,keep){ // keep the most familiar words, up to the cap for each length
  const out=new Set(keep),by={};all.forEach(w=>(by[w.length]=by[w.length]||[]).push(w));
  for(const L in by){
    const room=(lv.cap[L]||0)-[...out].filter(w=>w.length==L).length;
    by[L].filter(w=>!out.has(w)).map(w=>[WTIER.get(w)||3,R_(),w]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,Math.max(0,room)).forEach(x=>out.add(x[2]));
  }
  return [...out];
}
function wNext(mode){for(let i=1;;i++)if(!wDone[mode].has(i))return i}
function wNew(mode,num){return{mode,num:num||wNext(mode),pending:true,found:[],bonus:[],reveal:{}}}
function wFill(){ // the word list loads the first time a word game opens
  const st=S;
  wLoad().then(()=>{
    if(S!==st||!st.pending)return;
    const g=wGen(st.mode,st.num);if(!g){toast('Couldn’t make that puzzle. Try another.');return}
    Object.assign(st,g);st.wv=WVER;delete st.pending;S0=encS(st);layout();render();save();
  }).catch(()=>{if(S===st){st.loadFail=true;render()}});
}
function wBuild(){
  const box=$('wd'),land=box.clientWidth>box.clientHeight*1.25;box.classList.toggle('land',land);
  const D_=land?Math.max(160,Math.min(box.clientHeight-58,300,Math.round(box.clientWidth*.42))):Math.max(190,Math.min(box.clientWidth-24,290,Math.round(box.clientHeight*.42)));
  const wh=$('wwheel');wh.style.width=wh.style.height=D_+'px';
  wh.querySelectorAll('.wl,.wring').forEach(e=>e.remove());
  if(!S.outer)return;
  const ring=document.createElement('div');ring.className='wring';wh.prepend(ring);
  const k=S.outer.length,R=D_*.365,r=Math.min(D_*.128,R*Math.sin(Math.PI/k)*.93);L.wpos=[];
  S.outer.forEach((ch,i)=>{const a=-Math.PI/2+i*2*Math.PI/k;L.wpos.push([D_/2+R*Math.cos(a),D_/2+R*Math.sin(a)])});
  L.wpos.push([D_/2,D_/2]);L.wr=r;
  [...S.outer,S.center].forEach((ch,i)=>{
    const e=document.createElement('div'),cr=i==k?r*1.15:r;e.className='wl'+(i==k&&!wFree(S.mode)?' c':'');e.dataset.i=i;e.textContent=ch;
    e.style.cssText=`width:${2*cr}px;height:${2*cr}px;left:${L.wpos[i][0]-cr}px;top:${L.wpos[i][1]-cr}px;--r:${cr}px`;
    wh.appendChild(e);
  });
}
function wRender(){
  const sl=$('wslots');
  if(!S.targets){
    sl.innerHTML=`<div class="wmsg">${S.loadFail?'The word list couldn’t be loaded. Check your connection and open the game again.':'Loading words…'}</div>`;
    $('wcur').innerHTML='';$('wlines').innerHTML='';return;
  }
  const lv=WLV[S.mode];
  const words=S.targets.map(w=>S.found.includes(w)?`<div class="ww f${w==wNewWord?' new':''}">${[...w].map(ch=>`<span>${ch}</span>`).join('')}</div>`:
    (rv=>`<div class="ww">${[...w].map((ch,i)=>S.gaveUp||rv.includes(i)?`<span class="h">${ch}</span>`:'<span></span>').join('')}</div>`)(wShown(w))).join('');
  sl.innerHTML=`<div class="wws">${words}</div>`+(S.bonus.length?`<div class="winfo"><b>Other words you found:</b> ${S.bonus.slice().sort().join(', ')}</div>`:'')+
    `<div class="winfo">${wFree(S.mode)?'Use any of the letters. Every word has':'Every word uses the gold letter and has'} at least ${lv.min} letters.</div>`;
  for(let b=38;b>=14;b-=2){sl.style.setProperty('--b',b+'px');if(!(sl.scrollHeight>sl.clientHeight+1))break} // biggest tiles that fit without scrolling
  wNewWord='';
  wDrawSel();
}
function wDrawSel(px,py){
  if(!S.targets)return;
  const word=wsel.map(i=>i<S.outer.length?S.outer[i]:S.center).join('');
  const wh=$('wwheel');wh.querySelectorAll('.wl').forEach(e=>e.classList.toggle('s',wsel.includes(+e.dataset.i)));
  let pts=wsel.map(i=>L.wpos[i].join(',')).join(' ');if(px!=null&&wsel.length)pts+=` ${px},${py}`;
  $('wlines').innerHTML=wsel.length?`<polyline points="${pts}" fill="none" stroke="#2a8a55" stroke-width="${Math.max(6,L.wr*.35)}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`:'';
  const cur=$('wcur');
  if(wFlash){cur.innerHTML=`<div class="wword ${wFlash.cls}">${wFlash.txt}</div>`;return}
  cur.innerHTML=word?`<div class="wword">${word}</div>${wtap?'<button data-w="back" aria-label="Remove last letter">⌫</button><button data-w="ok" aria-label="Enter word">✓</button><button data-w="x" aria-label="Clear">✕</button>':''}`:'';
}
function wAt(x,y){
  const r=$('wwheel').getBoundingClientRect(),px=x-r.left,py=y-r.top;
  for(let i=0;i<L.wpos.length;i++){const [cx,cy]=L.wpos[i];if(Math.hypot(px-cx,py-cy)<=L.wr*1.05)return i}
  return -1;
}
function wSay(cls,txt){wFlash={cls,txt};wDrawSel();clearTimeout(wSay.t);wSay.t=setTimeout(()=>{wFlash=null;wDrawSel()},cls=='good'?650:1100)}
function wSubmit(){
  const lv=WLV[S.mode],w=wsel.map(i=>i<S.outer.length?S.outer[i]:S.center).join('');wsel=[];wtap=false;
  if(!w)return wDrawSel();
  if(!WALL){wSay('dup','Checking…');wLoad().then(()=>wCheck(w)).catch(()=>wSay('bad','Word list didn’t load'));return}
  wCheck(w);
}
function wCheck(w){
  const lv=WLV[S.mode];
  if(w.length<lv.min)return wSay('bad',`${lv.min}+ letters`);
  if(!wFree(S.mode)&&!w.includes(S.center))return wSay('bad','Use the gold letter');
  if(S.found.includes(w)||S.bonus.includes(w))return wSay('dup','Already found');
  if(!S.targets.includes(w)&&!(WALL&&WALL.has(w)))return wSay('bad','Not in the word list');
  touched=true;startTimer();
  if(S.targets.includes(w)){
    S.found.push(w);moves++;wNewWord=w;wSay('good',w);render();
    if(S.found.length>=S.targets.length)return wWin();
    save();return;
  }
  // a real word that isn't on the list reveals a letter: same length first, then shorter (never a longer word)
  S.bonus.push(w);
  wSay('bonus',wReveal(w.length)?'Good word, not in this puzzle · free letter':'Good word, not in this puzzle');
  render();save();
}
function wWin(){
  won=true;stopTimer();if(!S.daily)wDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};
  const nb_=!D.best[S.mode]||secs<D.best[S.mode];if(nb_)D.best[S.mode]=secs;save();
  celebrate('confetti',()=>{
    if(S.daily)return dailyFinish(true);
    $('wttl').textContent='Solved!';
    $('wtxt').textContent=`Puzzle #${S.num}: all ${S.targets.length} words in ${fmt(secs)}${S.bonus.length?`, plus ${S.bonus.length} bonus word${S.bonus.length==1?'':'s'}`:''}. ${nb_?'New best time!':'Best: '+fmt(D.best[S.mode])+'.'}`;
    $('bAgain').textContent='Next: puzzle #'+wNext(S.mode);$('bRetry').hidden=true;$('win').hidden=false;
  });
}
function wSlots(){ // the puzzle's words grouped by length: the ones found, then the blanks still open
  const g={};S.targets.forEach(w=>{const x=g[w.length]=g[w.length]||{n:0,found:[],open:[]};x.n++;(S.found.includes(w)?x.found:x.open).push(w)});
  return g;
}
function wShown(w){const r=S.reveal[w];return Array.isArray(r)?r:[...Array(r||0).keys()]} // letter positions showing (older saves kept a count from the left)
function wReveal(len){ // show one more letter, always leaving one hidden. A bonus word (len given) shows a random letter in a word of that length, else the next shorter; a hint fills in the shortest word from the left
  const left=S.targets.filter(w=>!S.found.includes(w)&&wShown(w).length<w.length-1&&(!len||w.length<=len)); // a bonus word only helps with words no longer than itself
  if(!left.length)return false;
  let w,i;
  if(len){
    const rank=w=>w.length==len?0:w.length<len?len-w.length:100+w.length,best=Math.min(...left.map(rank)),pool=left.filter(x=>rank(x)==best);
    w=pool[Math.floor(Math.random()*pool.length)];const sh=wShown(w),hid=[...w].map((c,k)=>k).filter(k=>!sh.includes(k));i=hid[Math.floor(Math.random()*hid.length)];
  }else{
    left.sort((a,b)=>a.length-b.length||wShown(b).length-wShown(a).length);w=left[0];const sh=wShown(w);i=[...w].findIndex((c,k)=>!sh.includes(k));
  }
  S.reveal[w]=[...wShown(w),i];return true;
}
function wHint(){
  if(!S.targets||won)return;
  if(!wReveal())return toast('Every word left has all but its last letter showing');
  touched=true;render();save();
}
function wShuffle(){
  if(!S.outer)return;const o=S.outer;
  for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}
  wsel=[];wtap=false;layout();render();save(false);
}
const wwh=$('wwheel');
/* slide across letters to spell and let go to enter; or tap letters one at a time and tap the last one again (or ✓) to enter. */
wwh.addEventListener('pointerdown',e=>{
  if(!S||!isWD()||!S.targets||won||wptr)return;
  const i=wAt(e.clientX,e.clientY);if(i<0)return;e.preventDefault();
  const tap=wtap&&wsel.length>0;
  wptr={pid:e.pointerId,i0:i,moved:false,tap};
  if(!tap){wsel=[i];wtap=false}
  try{wwh.setPointerCapture(e.pointerId)}catch(_){}
  wDrawSel();
});
wwh.addEventListener('pointermove',e=>{
  if(!wptr||e.pointerId!=wptr.pid||wptr.tap)return;
  const r=wwh.getBoundingClientRect(),i=wAt(e.clientX,e.clientY);
  if(i>=0){if(wsel.length>1&&wsel[wsel.length-2]==i){wsel.pop()}else if(!wsel.includes(i)){wsel.push(i);wptr.moved=true}}
  wDrawSel(e.clientX-r.left,e.clientY-r.top);
});
function wUp(e){
  if(!wptr||e.pointerId!=wptr.pid)return;
  const g=wptr;wptr=null;
  if(e.type=='pointercancel'){if(!g.tap)wsel=[];return wDrawSel()}
  if(g.tap){ // tap a new letter to add it; tap the last letter again to enter the word
    const i=wAt(e.clientX,e.clientY);
    if(i==g.i0){if(wsel[wsel.length-1]==i)return wSubmit();if(!wsel.includes(i))wsel.push(i)}
    return wDrawSel();
  }
  if(g.moved&&wsel.length>1)return wSubmit();
  wsel=[g.i0];wtap=true;wDrawSel();
}
wwh.addEventListener('pointerup',wUp);wwh.addEventListener('pointercancel',wUp);
$('wcur').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w=='ok')wSubmit();else if(b.dataset.w=='back'){wsel.pop();if(!wsel.length)wtap=false;wDrawSel()}else{wsel=[];wtap=false;wDrawSel()}});

addGame({
  id:'wordwheel',name:'Word wheel',cat:'Words and Puzzles',
  modes:{w7:["Word wheel · 7 letters","7 · gold letter"],w8:["Word wheel · 8 letters","8 · gold letter"],w9:["Word wheel · 9 letters","9 · gold letter"],w7f:["Word wheel · 7 · any letters","7 · any letters"],w8f:["Word wheel · 8 · any letters","8 · any letters"],w9f:["Word wheel · 9 · any letters","9 · any letters"]},
  view:'wd',words:true,numbered:true,
  svg:'<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" fill="rgba(0,0,0,.25)"/><circle cx="22" cy="22" r="7" fill="#ffd75e"/><g fill="#f4f1ea"><circle cx="22" cy="8" r="5"/><circle cx="34" cy="15" r="5"/><circle cx="34" cy="29" r="5"/><circle cx="22" cy="36" r="5"/><circle cx="10" cy="29" r="5"/><circle cx="10" cy="15" r="5"/></g><polyline points="22,8 34,15 22,22 22,36" fill="none" stroke="#2a8a55" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  deal(mode,num){return wNew(mode,num);},
  daily(mode,{seed,rnd,dn}){return wNew(mode,1000000+dn);},
  layout(){wBuild()},
  render(){wRender();},
  head(B){$('ttl').textContent=(wFree(S.mode)?'Word wheel '+WLV[S.mode].L+' · any':NAMES[S.mode])+(S.num?' #'+S.num:'');$('stat').textContent=S.targets?`${S.found.length} of ${S.targets.length} · ${fmt(secs)}`:'';B('bAlt',true,'Shuffle');},
  kick(){if(S.pending)wFill()},
  resumed(){if(!S.pending)wUpgrade();},
  hint(){wHint()},
  alt(){return wShuffle();},
  again(){if(!S.gaveUp||S.daily)return false;const dn=wDone[S.mode];let n=S.num+1;while(dn.has(n))n++;newGame(S.mode,n);return true;},
  begun(x){return (x.found||[]).length+(x.bonus||[]).length>0;},
  canGiveUp(){return !!(S.sol||S.targets);},
  giveScore(){return Math.round(600*S.found.length/S.targets.length);},
  giveDetail(){return `${S.found.length} of ${S.targets.length} words`;},
  revealed(snap){return [...$('wslots').querySelectorAll('.ww:not(.f) span')];},
  giveUp(){S.gaveUp=true;S.shown=S.targets.filter(w=>!S.found.includes(w))},
  answerText(){return 'The words you didn’t get are shown in gold.';},
  points({win,t,par}){return par({7:240,8:360,9:480}[WLV[S.mode].L]);},
  line({win,nm,p,t}){return `${nm}${p} · all ${S.targets.length} words in ${t}${S.bonus.length?`, ${S.bonus.length} bonus`:''}`;},
  pic({win,t}){const by={};S.targets.forEach(w=>{const L=w.length;by[L]=by[L]||[0,0];by[L][1]++;if(S.found.includes(w))by[L][0]++});
    return Object.keys(by).sort((a,b)=>a-b).map(L=>`${L} ${'🟢'.repeat(by[L][0])}${'⚪'.repeat(by[L][1]-by[L][0])}`).join('  ')+(S.bonus.length?`  ✨${S.bonus.length}`:'');},
  dailyName(){return 'Word wheel '+WLV[S.mode].L+(wFree(S.mode)?' · any':'');},
  help:m=>({t:'Word wheel',goal:'Find every word on the list using the letters in the wheel.',
 rules:[wFree(m)?'Any letters: use any of the letters; the middle one isn’t required.':'Gold letter: every word must use the gold middle letter.','Each letter can be used once per word. Words have at least 4 letters, and one uses every letter.','A real word that isn’t on the list shows a free letter in a word the same length or shorter.'],
 ui:['Slide across letters and let go to enter a word, or tap them one at a time and tap the last letter again.','⌫ removes the last letter. Shuffle mixes up the wheel.','Hint shows a letter in the shortest word left.']})
});
