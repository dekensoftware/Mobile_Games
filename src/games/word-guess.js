/* ---------- Word guess: find the hidden five-letter words, one board or many at once ---------- */
const WGN={g1:{n:1,max:6,P:0},g4:{n:4,max:9,P:14},g16:{n:16,max:21,P:120}};
let WGP=null,WG5=null,wgAnim=-1,wgShake=false;
function wgLists(){
  if(WGP)return;
  WG5=new Set([...WW_ALL].filter(w=>/^[a-z]{5}$/.test(w)));
  WGP=WW_COM.filter(w=>/^[a-z]{5}$/.test(w)&&WW_TIER.get(w)<=2&&!/[^s]s$/.test(w)&&!w.endsWith('ed')&&/[aeiouy]/.test(w));
}
function wgNext(mode){let n=(D.wgLast&&D.wgLast[mode])||0;do n++;while(wwDone[mode].has(n));return n}
function wgNew(mode,num){
  num=num||wgNext(mode);
  if(num<1000000){D.wgLast=D.wgLast||{};D.wgLast[mode]=num}
  return{mode,num,pending:true,guesses:[],cur:''};
}
function wgFill(){
  const st=S;
  wwLoad().then(()=>{
    if(S!==st||!st.pending)return;wgLists();
    const N=WGN[st.mode].n,R_=prng(st.num*48271+N*131+7),a=[];
    while(a.length<N){const w=WGP[Math.floor(R_()*WGP.length)];if(!a.includes(w))a.push(w)}
    st.ans=a;delete st.pending;S0=encS(st);layout();render();save();
  }).catch(()=>{if(S===st){st.loadFail=true;render()}});
}
function wgEval(g,a){ // 2 right spot, 1 in the word elsewhere, 0 not in the word (repeated letters counted fairly)
  const r=[0,0,0,0,0],left={};
  for(let i=0;i<5;i++){if(g[i]==a[i])r[i]=2;else left[a[i]]=(left[a[i]]||0)+1}
  for(let i=0;i<5;i++)if(r[i]!=2&&left[g[i]]){r[i]=1;left[g[i]]--}
  return r;
}
const wgSolved=()=>S.ans.map(a=>S.guesses.indexOf(a)); // guess index that solved each board, or -1
function wgScore(){
  const {max,P}=WGN[S.mode],sv=wgSolved();
  if(S.ans.length==1)return sv[0]<0?0:1200-150*(sv[0]+1);
  return Math.round(1000*sv.reduce((t,k)=>t+(k<0?0:max-k),0)/P);
}
function wgLine(win){
  const {max}=WGN[S.mode],sv=wgSolved(),g=S.guesses.length,ns=sv.filter(x=>x>=0).length;
  if(S.ans.length==1)return win?`got it in ${g}/${max} · ${fmt(secs)}`:`missed it (X/${max})`;
  return win?`all ${S.ans.length} in ${g}/${max} guesses · ${fmt(secs)}`:`${ns} of ${S.ans.length} words in ${max} guesses`;
}
function wgBuild(){
  const k=$('wgk');
  if(!k.childElementCount){
    k.innerHTML=['qwertyuiop','asdfghjkl','+zxcvbnm-'].map(r=>`<div class="wgkr">${[...r].map(c=>c=='+'?'<button class="wide" data-k="enter">Enter</button>':c=='-'?'<button class="wide" data-k="back" aria-label="Delete">⌫</button>':`<button data-k="${c}">${c}</button>`).join('')}</div>`).join('')+'<div id="wgq" hidden><button class="cl" data-k="clear">Clear</button><button class="go" data-k="enter">Submit</button></div>';
  }
  const wg=$('wg');wg.classList.toggle('land',wg.clientWidth>wg.clientHeight*1.25);
  if(!S.ans)return;
  const b=$('wgb'),N=S.ans.length,cols=N==1?1:2,W=b.clientWidth-16,H=b.clientHeight-12;
  const tg=3,gg=N==1?0:10;
  let t=Math.floor((W-gg*(cols-1)-cols*(6+4*tg))/(5*cols));
  if(N==1)t=Math.min(t,Math.floor((H-6-5*tg)/6));
  t=Math.max(14,Math.min(t,N==1?64:40));
  b.style.setProperty('--t',t+'px');b.style.setProperty('--tg',tg+'px');b.style.setProperty('--gg',gg+'px');
  b.style.gridTemplateColumns=`repeat(${cols},auto)`;
}
function wgRender(){
  const b=$('wgb');
  if(!S.ans){b.innerHTML=`<div class="wmsg">${S.loadFail?'The word list couldn’t be loaded. Check your connection and open the game again.':'Loading words…'}</div>`;$('wgmsg').textContent='';wgKeys();return}
  const {max}=WGN[S.mode],sv=wgSolved(),G=S.guesses,over=won||S.over,N=S.ans.length;
  const tile=(ch,cls,d)=>`<div class="wgT ${cls}"${d!=null?` style="animation-delay:${d}ms"`:''}>${ch||''}</div>`;
  // with several words, solved boards move to the top in the order they were solved, folded to the answer row
  const order=S.ans.map((a,i)=>i);if(N>1)order.sort((x,y)=>(sv[x]<0?99:sv[x])-(sv[y]<0?99:sv[y])||x-y);
  const fold=order.filter(bi=>N>1&&sv[bi]>=0);
  b.innerHTML=(fold.length?`<div class="wgDn">${fold.map(bi=>{const fl=sv[bi]==wgAnim;return `<div class="wgB ok" data-b="${bi}"><span class="wgN">${sv[bi]+1}</span><div class="wgR">${[...S.ans[bi]].map((ch,i)=>tile(ch,'c'+(fl?' flip':''),fl?i*90:null)).join('')}</div></div>`}).join('')}</div>`:'')+order.filter(bi=>!fold.includes(bi)).map(bi=>{const a=S.ans[bi];
    const end=sv[bi]>=0?sv[bi]+1:G.length;let h='';
    for(let r=0;r<end;r++){const ev=wgEval(G[r],a),fl=r==wgAnim;h+=`<div class="wgR">${[...G[r]].map((ch,i)=>tile(ch,['a','p','c'][ev[i]]+(fl?' flip':''),fl?i*90:null)).join('')}</div>`}
    if(sv[bi]<0){
      if(over)h+=`<div class="wgR">${[...a].map(ch=>tile(ch,'ans')).join('')}</div>`;
      else{
        const c=wgAuto?wgAuto.s:S.cur;h+=`<div class="wgR${wgShake?' bad':''}">${[0,1,2,3,4].map(i=>tile(c[i],c[i]?'in'+(i==c.length-1&&!wgBk?' pop':''):i==c.length?'cur'+(wgBk?' pop':''):'')).join('')}</div>`;
        if(N==1)for(let r=G.length+1;r<max;r++)h+=`<div class="wgR">${tile()+tile()+tile()+tile()+tile()}</div>`;
      }
    }
    return `<div class="wgB${sv[bi]>=0&&N>1?' ok':over&&sv[bi]<0&&N>1?' miss':wgAuto&&wgAuto.b==bi?' auto':''}" data-b="${bi}">${h}</div>`;
  }).join('');
  wgAnim=-1;wgShake=false;
  const q=$('wgq');if(q){q.hidden=over||!!wgAuto||S.cur.length<5;q.classList.toggle('l',D.set.wgSide=='l')}
  const left=max-G.length;
  $('wgmsg').textContent=over?'':wgAuto?'All green! Playing it for you':N>1?`${left} guess${left==1?'':'es'} left`:'';
  wgKeys();
}
function wgKeys(){ // color the keyboard from what the guesses have shown
  const k=$('wgk');if(!k.childElementCount)return;
  const st={};
  if(S.ans){
    const sv=wgSolved(),open=S.ans.filter((a,i)=>sv[i]<0);
    const used=new Set(S.guesses.join(''));
    if(S.ans.length==1){S.guesses.forEach(g=>wgEval(g,S.ans[0]).forEach((v,i)=>{st[g[i]]=Math.max(st[g[i]]??-1,v)}))}
    else used.forEach(ch=>{st[ch]=open.some(a=>a.includes(ch))?-1:0;if(st[ch]==-1&&open.length==1){S.guesses.forEach(g=>wgEval(g,open[0]).forEach((v,i)=>{if(g[i]==ch)st[ch]=Math.max(st[ch],v)}))}});
  }
  // key corners match the unsolved boards as laid out on screen (solved ones fold away to the top)
  const q4=S.ans&&S.ans.length==4?[0,1,2,3].map(i=>{const a=S.ans.filter((x,k)=>wgSolved()[k]<0)[i];if(!a)return{o:{},solved:true};const o={};S.guesses.forEach(g=>wgEval(g,a).forEach((v,j)=>{o[g[j]]=Math.max(o[g[j]]??-1,v)}));return{o,solved:false}}):null;
  const COL=['rgba(0,0,0,.35)','#c49a1a','#2a8a55'],POS=['0 0','100% 0','0 100%','100% 100%'];
  k.querySelectorAll('button[data-k]').forEach(e=>{
    const ch=e.dataset.k,v=st[ch];e.classList.toggle('u',v===-1&&!q4);e.classList.toggle('a',v===0);e.classList.toggle('p',v===1&&!q4);e.classList.toggle('c',v===2&&!q4);
    if(q4&&ch.length==1&&v===-1)e.style.background=q4.map((b,i)=>{const c=b.solved?'rgba(0,0,0,.15)':b.o[ch]==null?'rgba(255,255,255,.24)':COL[b.o[ch]];return `linear-gradient(${c},${c}) ${POS[i]}/50% 50% no-repeat`}).join(',');
    else e.style.background='';
  });
}
let wgBk=false;
/* once the guesses have turned every spot of a word green, there's nothing left to work out, so it types that word in and plays it for you.
   Each word needs a guess of its own anyway, so this never costs one. wgAuto is what it's typing; your own letters wait in S.cur */
let wgAuto=null,wgAutoT=0;
const wgKnown=()=>{const sv=wgSolved();return S.ans.findIndex((a,i)=>sv[i]<0&&[0,1,2,3,4].every(k=>S.guesses.some(g=>g[k]==a[k])))};
function wgAutoSoon(ms){
  const t=++wgAutoT,st=S,live=()=>t==wgAutoT&&S===st&&!!st.ans&&!won&&!st.over;wgAuto=null;if(!live()||wgKnown()<0)return;
  const step=()=>{if(!live()){if(t==wgAutoT)wgAuto=null;return}
    if(document.hidden||[...document.querySelectorAll('.ov,.sheet,#pick,#today')].some(x=>!x.hidden))return setTimeout(step,400);
    if(!wgAuto){const b=wgKnown();if(b<0)return;clearTimeout(wgSay.t);wgAuto={b,s:'',w:st.ans[b]};wgRender();const e=$('wgb').querySelector('.wgB.auto');if(e)e.scrollIntoView({block:'nearest',behavior:'smooth'});return setTimeout(step,500)}
    if(wgAuto.s.length<5){wgAuto.s=wgAuto.w.slice(0,wgAuto.s.length+1);wgRender();return setTimeout(step,wgAuto.s.length<5?130:480)}
    const w=wgAuto.w;wgAuto=null;wgSubmit(w)};
  setTimeout(step,ms)}
function wgKey(key){
  if(!S||!isWG()||!S.ans||won||S.over)return;
  if(key=='enter')return wgAuto?undefined:wgSubmit();
  if(key=='back'){if(S.cur){S.cur=S.cur.slice(0,-1);wgBk=true;wgRender()}return}
  if(key=='clear'){S.cur='';wgBk=true;wgRender();return}
  if(/^[a-z]$/.test(key)&&S.cur.length<5){S.cur+=key;wgBk=false;startTimer();wgRender()}
}
function wgSay(t){$('wgmsg').textContent=t;clearTimeout(wgSay.t);wgSay.t=setTimeout(()=>{if(isWG()&&S.ans&&!won)wgRender()},1500)}
function wgSubmit(auto){
  const g=auto||S.cur;
  if(g.length<5){wgShake=true;wgRender();return wgSay('Not enough letters')}
  if(!auto&&!WG5){wgSay('Checking…');return wwLoad().then(()=>{wgLists();wgSubmit()})}
  if(!auto&&!WG5.has(g)&&!S.ans.includes(g)){wgShake=true;wgRender();wgSay('Not a valid word');setTimeout(()=>{if(S.cur==g){S.cur='';wgRender();$('wgmsg').textContent='Not a valid word'}},450);return}
  if(S.guesses.includes(g)){wgShake=true;wgRender();return wgSay('Already guessed')}
  S.guesses.push(g);if(!auto)S.cur='';wgAnim=S.guesses.length-1;moves=S.guesses.length;
  const sv=wgSolved(),all=sv.every(x=>x>=0),out=S.guesses.length>=WGN[S.mode].max;
  const hit=S.ans.length>1?S.ans.indexOf(g):-1,from=hit>=0&&document.querySelector(`#wgb .wgB[data-b="${hit}"] .wgR:last-child`);
  const r0=from&&from.getBoundingClientRect();
  if(all||out)return wgEnd(all);
  render();save();
  if(hit>=0)wgFound(hit,r0);
  wgAutoSoon(hit>=0?1900:1150);
}
function wgFound(bi,r0){ // "Found one!" and the word glides from its board up to the found row
  clearTimeout(wgSay.t);const m=$('wgmsg');m.textContent='Found one!';m.classList.remove('found');void m.offsetWidth;m.classList.add('found');
  wgSay.t=setTimeout(()=>{m.classList.remove('found');if(isWG()&&S.ans&&!won)wgRender()},1600);
  if(!r0||!r0.width)return;const b=$('wgb'),to=b.querySelector(`.wgB[data-b="${bi}"] .wgR`);if(!to)return;
  b.scrollTo({top:0,behavior:'smooth'});
  const fly=document.createElement('div');fly.className='wgfly';fly.style.setProperty('--t',b.style.getPropertyValue('--t'));fly.style.setProperty('--tg',b.style.getPropertyValue('--tg'));
  fly.innerHTML=to.innerHTML.replace(/ flip/g,'').replace(/animation-delay:[^"]*/g,'');fly.style.left=r0.left+'px';fly.style.top=r0.top+'px';
  document.body.appendChild(fly);to.style.visibility='hidden';
  setTimeout(()=>{const r1=to.getBoundingClientRect();fly.style.transform=`translate(${r1.left-r0.left}px,${r1.top-r0.top}px)`},b.scrollTop>0?350:30);
  setTimeout(()=>{fly.remove();to.style.visibility=''},1250);
}
function wgDistHTML(m,hl,daily){ // bars: how many games finished in each number of guesses (all games, or dailies only)
  const src=daily?D.wgDistD:D.wgDist,{n,max}=WGN[m],dd=(src&&src[m])||{},ks=[];for(let k=n;k<=max;k++)ks.push(k);ks.push('X');
  const top=Math.max(1,...ks.map(k=>dd[k]||0));
  return `<div class="wgd">${ks.map(k=>`<div class="wgdr${k==hl?' hl':''}"><span>${k=='X'?'✕':k}</span><i style="width:${Math.max(7,100*(dd[k]||0)/top)}%">${dd[k]||0}</i></div>`).join('')}</div>`;
}
function wgEnd(win){
  won=true;stopTimer();S.over=1;
  D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;
  if(win){if(!S.daily)wwDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1}
  const dk=win?S.guesses.length:'X';S.dk=dk;
  for(const key of S.daily?['wgDist','wgDistD']:['wgDist']){D[key]=D[key]||{};const dd=D[key][S.mode]=D[key][S.mode]||{};dd[dk]=(dd[dk]||0)+1}
  render();save();
  const N=S.ans.length,g=S.guesses.length,ns=wgSolved().filter(x=>x>=0).length,rec=`Won ${D.wins[S.mode]||0} of ${Math.max(D.played[S.mode],D.wins[S.mode]||0)}.`;
  const show=()=>{
    if(S.daily)return dailyFinish(win);
    $('wttl').textContent=win?(N==1?['Genius!','Magnificent!','Impressive!','Splendid!','Great!','Phew!'][g-1]||'Solved!':'Solved!'):'Out of guesses';
    $('wtxt').textContent=win?`Puzzle #${S.num}: ${N==1?'got it':'all '+N+' words'} in ${g} guess${g==1?'':'es'}. ${rec}`:`Puzzle #${S.num}: ${N==1?'the word was '+S.ans[0].toUpperCase():ns+' of '+N+' words found. The rest are shown in gold'}. ${rec}`;
    $('wtxt').innerHTML+=`<div style="margin-top:10px;font-weight:600">Your games by number of guesses</div>`+wgDistHTML(S.mode,win?g:'X');
    $('bAgain').textContent='Next: puzzle #'+wgNext(S.mode);$('bRetry').hidden=true;$('win').hidden=false;
  };
  if(win)endLater(()=>celebrate('confetti',show),600);else endLater(show,900);
}
$('wgk').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)wgKey(b.dataset.k)});
document.addEventListener('keydown',e=>{
  if(!S||!isWG()||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(['pick','today','welcome','sheet','win','dpop','list','bk','ask','help','inst','lvl'].some(id=>$(id)&&!$(id).hidden))return;
  const k=e.key=='Enter'?'enter':e.key=='Backspace'?'back':e.key.length==1?e.key.toLowerCase():'';
  if(k&&(k=='enter'||k=='back'||/^[a-z]$/.test(k))){e.preventDefault();wgKey(k)}
});

addGame({
  id:'wordguess',name:'Word guess',cat:'Words and Puzzles',
  modes:{g1:["Word guess · 1 word","1 word"],g4:["Word guess · 4 words","4 words"],g16:["Word guess · 16 words","16 words"]},
  view:'wg',words:true,numbered:true,settings:'side',
  svg:'<svg viewBox="0 0 44 44"><g font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="9" text-anchor="middle"><rect x="2" y="9" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="10.7" y="9" width="7.2" height="7.2" rx="1.2" fill="rgba(0,0,0,.35)"/><rect x="19.4" y="9" width="7.2" height="7.2" rx="1.2" fill="#c49a1a"/><rect x="28.1" y="9" width="7.2" height="7.2" rx="1.2" fill="rgba(0,0,0,.35)"/><rect x="36.8" y="9" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="2" y="18.4" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="10.7" y="18.4" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="19.4" y="18.4" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="28.1" y="18.4" width="7.2" height="7.2" rx="1.2" fill="#c49a1a"/><rect x="36.8" y="18.4" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="2" y="27.8" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="10.7" y="27.8" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="19.4" y="27.8" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="28.1" y="27.8" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/><rect x="36.8" y="27.8" width="7.2" height="7.2" rx="1.2" fill="#2a8a55"/></g></svg>',
  deal(mode,num){return wgNew(mode,num);},
  daily(mode,{seed,rnd,dn}){return wgNew(mode,1000000+dn);},
  layout(){wgBuild()},
  render(){wgRender();},
  head(B){$('ttl').textContent='Word guess'+(S.num&&!S.daily?' #'+S.num:'');B('bHint',false);if(S.ans){const n=S.ans.length,sv=wgSolved().filter(x=>x>=0).length;$('stat').textContent=`${n>1?`${sv}/${n} found · `:''}Guess ${Math.min(S.guesses.length+(won?0:1),WGN[S.mode].max)}/${WGN[S.mode].max}`}else $('stat').textContent='';},
  kick(){if(S.pending)wgFill()},
  resumed(){if(S.ans)wgAutoSoon(700)},
  begun(x){return !x.over&&(x.guesses||[]).length>0;},
  canGiveUp(){return !!S.ans&&!S.over;},
  giveScore(){return wgScore();},
  giveDetail(){if(S.ans.length>1){return `${wgSolved().filter(x=>x>=0).length} of ${S.ans.length} words`;}},
  revealed(snap){return [...$('wgb').querySelectorAll('.wgT.ans')];},
  giveUp(){S.over=1;S.gaveUp=true;D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1},
  answerText(){return `The ${S.ans.length==1?'answer is':'words you didn’t get are'} shown in gold.`;},
  points({win,t,par}){return wgScore();},
  line({win,nm,p,t}){return `${nm}${p} · ${wgLine(win)}`;},
  pic({win,t}){const sv=wgSolved(),{max}=WGN[S.mode];
    if(S.ans.length==1)return S.guesses.map(g=>wgEval(g,S.ans[0]).map(v=>['⬛','🟨','🟩'][v]).join('')).join('\n');
    const cell=k=>k<0?'❌':KEYCAP(k+1);
    if(S.ans.length==4)return sv.map(cell).join(' ');
    return [0,1,2,3].map(r=>sv.slice(r*4,r*4+4).map(k=>k<0?'❌':String(k+1).padStart(2,' ')).join(' ')).join('\n');},
  mini({win}){const sv=wgSolved(),n=sv.filter(x=>x>=0).length,{max}=WGN[S.mode];return S.ans.length==1?(win?`🟩 ${S.guesses.length}/${max}`:`❌ X/${max}`):`${win?'✅':'❌'} ${n}/${S.ans.length} in ${S.guesses.length}`},
  close(){return S.guesses.length==WGN[S.mode].max;},
  dailyName(){return 'Word guess';},
  help:m=>({t:'Word guess',goal:WGN[m].n==1?'Guess the hidden five-letter word in 6 tries.':`Guess all ${WGN[m].n} hidden five-letter words in ${WGN[m].max} tries. Each guess is played on every board at once.`,
 rules:['Each guess must be a real five-letter word.','Green: right letter in the right spot. Gold: in the word, but in a different spot. Dark: not in the word.','A repeated letter is only colored as many times as it appears in the answer.'],
 ui:['When your guesses have turned every spot of a word green, it’s played for you. It never costs you a guess you didn’t need.','Type with the keyboard and tap Enter. Once five letters are in, big Submit and Clear buttons appear; Settings picks which side they’re on.',WGN[m].n==1?'Keys take the best color each letter has shown.':WGN[m].n==4?'Each key is split in four corners, one per board still open, in the same layout as the boards.':'Cream keys are letters you’ve tried that are still in an unsolved word. Dark keys can’t help anymore.',WGN[m].n>1?'A solved word folds into the row at the top, in the order you found it, with the guess number that got it.':'','Your results by number of guesses are kept in Settings → Games finished.'].filter(Boolean)})
});
