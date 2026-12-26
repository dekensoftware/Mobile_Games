/* ---------- Cryptogram: a saying in a substitution code. #12 is the same for everyone. S.txt is the saying, S.key what each of A to Z turns into,
   S.map your letter for each code letter ('.' for none), S.giv the code letters filled in for you ---------- */
const CGL={r1:4,r2:2,r3:0},CGA='ABCDEFGHIJKLMNOPQRSTUVWXYZ';for(const m in CGL)ngDone[m]=new Set();
const cgLet=t=>[...new Set(t.toUpperCase().replace(/[^A-Z]/g,''))];
function cgNew(mode,num){num=num||cgNext(mode);const R_=prng(num*6151+mode.charCodeAt(1)*7919),N=CG_DATA.length,k=num%1000000||num,ord=shuffle([...Array(N)].map((_,i)=>i),prng(mode.charCodeAt(1)*31337)),[txt,who]=CG_DATA[ord[(k-1)%N]];
  let key;do key=shuffle([...CGA],R_).join('');while([...key].some((c,i)=>c==CGA[i])); // no letter stands for itself
  const n=c=>txt.toUpperCase().split(c).length-1,ls=cgLet(txt).sort((a,b)=>n(b)-n(a)||(a<b?-1:1)),pick=shuffle(ls.slice(0,9),R_).slice(0,CGL[mode]),map=Array(26).fill('.');let giv='';
  for(const c of pick){const x=key[CGA.indexOf(c)];giv+=x;map[CGA.indexOf(x)]=c}
  return{mode,num,txt,who,key,giv,map:map.join('')}}
function cgNext(mode){const g=D.saves[mode],n=g&&g.S&&g.S.num||0;for(let i=n+1;;i++)if(!ngDone[mode].has(i))return i}
const cgCode=c=>S.key[CGA.indexOf(c)],cgAt=x=>S.map[CGA.indexOf(x)],cgPlain=x=>CGA[S.key.indexOf(x)],cgAll=()=>cgLet(S.txt).map(cgCode),cgSet=(x,c)=>{const a=[...S.map];a[CGA.indexOf(x)]=c;S.map=a.join('')};
const cgB=$('cg');let cgSel=-1,cgKey='',cgOrd=[],cgBad='',cgMsg='',cgT0=0;
function cgBuild(){const k=S.mode+'#'+S.num+(S.daily||'');if(k!=cgKey){cgKey=k;cgSel=-1;cgBad='';cgMsg='';cgB.innerHTML='';cgT0=0}
  if(!cgB.firstChild){let i=0;cgOrd=[];const word=w=>`<span class="cgw">${[...w].map(ch=>{const c=ch.toUpperCase();if(!/[A-Z]/.test(c))return `<u>${esc_(ch)}</u>`;const x=cgCode(c);cgOrd.push(x);return `<i data-i="${i++}" data-x="${x}"><b></b><small>${x}</small></i>`}).join('')}</span>`;
    cgB.innerHTML=`<div class="cgm" role="status"></div><div class="cgq"><div>${S.txt.split(' ').map(word).join('')}</div><p class="cgby">${esc_(S.who)}</p></div><div class="cgk">${['QWERTYUIOP','ASDFGHJKL','ZXCVBNM<'].map(r=>`<div>${[...r].map(c=>c=='<'?'<button class="wide" data-k="<" aria-label="Erase">⌫</button>':`<button data-k="${c}">${c}</button>`).join('')}</div>`).join('')}</div>`}
  // the biggest letters that fit without scrolling, if there is such a size
  const q=cgB.querySelector('.cgq');let t=Math.min(44,Math.floor((cgB.clientWidth-20)/9));for(;t>19;t--){q.style.setProperty('--t',t+'px');if(q.scrollHeight<=q.clientHeight+1&&q.scrollWidth<=q.clientWidth+1)break}q.style.setProperty('--t',t+'px')}
const esc_=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function cgRender(){const x=cgSel>=0?cgOrd[cgSel]:'',used={},over=!!(won||S.gaveUp);for(const y of cgAll()){const c=cgAt(y);if(c!='.')(used[c]=used[c]||[]).push(y)}
  cgB.querySelectorAll('i[data-i]').forEach(e=>{const y=e.dataset.x,c=cgAt(y);e.firstChild.textContent=c=='.'?'':c;e.className=[+e.dataset.i==cgSel?'sel':'',y==x&&!over?'same':'',S.giv.includes(y)?'giv':'',c!='.'&&used[c].length>1?'two':'',cgBad==y?'bad':''].join(' ')});
  cgB.querySelectorAll('.cgk button').forEach(b=>{const k=b.dataset.k;b.classList.toggle('used',!!used[k]);b.classList.toggle('on',!!x&&cgAt(x)==k)});
  const n=x?cgOrd.filter(y=>y==x).length:0,tw=Object.entries(used).find(([,l])=>l.length>1);
  cgB.querySelector('.cgm').textContent=over?'':cgMsg||(tw?`${tw[1].join(' and ')} can’t both be ${tw[0]}.`:x?`${x} is in here ${n==1?'once':n==2?'twice':n+' times'}.`:'Tap a letter, then what you think it stands for.');
  cgB.querySelector('.cgby').textContent=S.mode!='r3'||over?S.who:'';cgB.classList.toggle('done',over)}
/* after a letter goes in, move on to the next empty square */
function cgStep(d=1){const n=cgOrd.length;for(let k=1;k<=n;k++){const i=((cgSel+d*k)%n+n)%n;if(cgAt(cgOrd[i])=='.'){cgSel=i;break}}const e=cgB.querySelector(`i[data-i="${cgSel}"]`);if(e)e.scrollIntoView({block:'nearest'})}
function cgPut(c){if(won||S.gaveUp)return;if(cgSel<0)return toast('Tap a letter in the puzzle first');const x=cgOrd[cgSel];cgBad=cgMsg='';if(S.giv.includes(x)){cgRender();return toast('That letter came with the puzzle')}if(cgAt(x)==c)return cgRender();
  snap();cgSet(x,c);moves++;if(c!='.')cgStep();if(cgAll().every(y=>cgAt(y)==cgPlain(y)))return cgWin();render();save()}
function cgWin(){won=true;stopTimer();cgSel=-1;if(!S.daily)ngDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};const nb=!D.best[S.mode]||secs<D.best[S.mode];if(nb)D.best[S.mode]=secs;render();save();
  cgB.querySelectorAll('i[data-i]').forEach((e,i)=>{e.style.animation=`rvl .38s ease-out ${i*18}ms both`;setTimeout(()=>{e.style.animation=''},3000)});
  $('wttl').textContent='Solved!';$('wtxt').textContent=`Puzzle #${S.num} in ${fmt(secs)}. ${nb?'New best time!':'Best: '+fmt(D.best[S.mode])+'.'} ${NAMES[S.mode].split(' · ')[1]} puzzles solved: ${ngDone[S.mode].size}.`;
  $('bAgain').textContent='Next: puzzle #'+cgNext(S.mode);$('bRetry').hidden=true;celebrate('confetti',()=>S.daily?dailyFinish(true):$('win').hidden=false)}
/* the hint: a wrong letter first, then the selected letter, or else the one that turns up most */
function cgHint(){if(won||S.gaveUp)return;const all=cgAll(),w=all.find(y=>cgAt(y)!='.'&&cgAt(y)!=cgPlain(y));if(w){cgBad=w;cgSel=cgOrd.indexOf(w);cgMsg=`${w} isn’t ${cgAt(w)}.`;return cgRender()}
  const n=y=>cgOrd.filter(z=>z==y).length,x=cgSel>=0&&cgAt(cgOrd[cgSel])=='.'?cgOrd[cgSel]:all.filter(y=>cgAt(y)=='.').sort((a,b)=>n(b)-n(a))[0];if(!x)return;cgSel=cgOrd.indexOf(x);const c=cgPlain(x);cgPut(c);if(!won){cgMsg=`${x} stands for ${c}.`;cgRender()}}
cgB.addEventListener('pointerdown',e=>{const c=e.target.closest('i[data-i]');if(c&&!won&&!S.gaveUp){const i=+c.dataset.i;cgBad=cgMsg='';cgSel=cgSel==i?-1:i;touched=true;startTimer();cgRender()}});
cgB.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)cgPut(b.dataset.k=='<'?'.':b.dataset.k)});
document.addEventListener('keydown',e=>{if(!S||S.mode[0]!='r'||won||S.gaveUp||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName)||[...document.querySelectorAll('.ov,.sheet')].some(x=>!x.hidden)||cgB.hidden)return;const k=e.key;
  if(/^[a-z]$/i.test(k)){if(cgSel<0)cgStep();cgPut(k.toUpperCase())}else if(k=='Backspace'||k=='Delete'){if(cgSel>=0)cgPut('.')}else if(k=='ArrowRight'||k=='ArrowLeft'){cgBad=cgMsg='';const n=cgOrd.length;cgSel=cgSel<0?0:(cgSel+(k=='ArrowRight'?1:n-1))%n;startTimer();cgRender()}else return;e.preventDefault()});
addGame({
  id:'cryptogram',name:'Cryptogram',cat:'Words and Puzzles',
  modes:{r1:['Cryptogram · Easy','Easy'],r2:['Cryptogram · Medium','Medium'],r3:['Cryptogram · Hard','Hard']},
  view:'cg',undo:true,numbered:true,
  svg:'<svg viewBox="0 0 44 44"><rect x="3" y="6" width="38" height="32" rx="5" fill="#f4f1ea"/><g font-family="Barlow Condensed,sans-serif" font-weight="800" text-anchor="middle"><g font-size="14" fill="#1f5fd1"><text x="11" y="20">C</text><text x="22" y="20">A</text><text x="33" y="20">T</text></g><path d="M7 23h8M18 23h8M29 23h8" stroke="#1f2a24" stroke-width="1.800"/><g font-size="10.500" fill="#a5402d"><text x="11" y="33.500">X</text><text x="22" y="33.500">Q</text><text x="33" y="33.500">M</text></g></g></svg>',
  deal(mode,num){return cgNew(mode,num)},
  daily(mode,{dn}){return cgNew(mode,1000000+dn)},
  layout(){cgBuild()},
  render(){cgBuild();cgRender()},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`#${S.num} · ${fmt(secs)}`;$('bUndo').disabled=!hist.length||won},
  hint(){cgHint()},
  beforeUndo(){cgBad=cgMsg=''},
  again(){if(!S.gaveUp||S.daily)return false;newGame(S.mode);return true},
  busy(){return !won&&this.begun(S)},
  begun(x){return [...x.map].filter(c=>c!='.').length!=x.giv.length},
  canGiveUp(){return true},
  giveScore(){const l=cgAll().filter(y=>!S.giv.includes(y)),r=l.reduce((t,y)=>t+(cgAt(y)=='.'?0:cgAt(y)==cgPlain(y)?1:-1),0);return Math.max(0,Math.round(500*r/Math.max(1,l.length)))},
  snap(){return S.map},
  revealed(was){return [...cgB.querySelectorAll('i[data-i]')].filter(e=>{const k=CGA.indexOf(e.dataset.x);return was[k]!=S.map[k]})},
  giveUp(){cgSel=-1;cgBad=cgMsg='';cgAll().forEach(y=>cgSet(y,cgPlain(y)));S.gaveUp=true},
  answerText(){return 'The whole saying is shown.'},
  points({par}){return par({r1:240,r2:360,r3:540}[S.mode])},
  line({nm,p,t}){return `${nm}${p} · solved in ${t}`},
  pic({win,t}){return `🔐 ${NAMES[S.mode].split(' · ')[1]} ${win?`solved in ⏱ ${t} ✓`:'gave up'}`},
  help:()=>({t:'Cryptogram',goal:'Work out the hidden saying. Every letter has been swapped for another one.',
 rules:['The small red letters are the code. A code letter stands for the same real letter everywhere in the puzzle.','No letter ever stands for itself.','Easy fills in four letters for you, and Medium two. Both tell you who said it. Hard doesn’t help at all.'],
 ui:['Tap a letter in the puzzle, then tap what you think it stands for. It’s filled in everywhere at once.','Dimmed letters on the keyboard are already used. If you use one twice, both turn red.','Hint points out a wrong letter first. If there isn’t one, it fills in the letter you’ve selected.','A one-letter word is almost always A or I, and a letter after an apostrophe is usually S or T.']})
});
