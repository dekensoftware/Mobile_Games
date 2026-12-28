/* ---------- Mahjong: take the tiles off two at a time. #12 is the same deal every time, and every deal can be cleared.
   A shape is written as how many tiles are stacked on each square, a row at a time. The turtle has half squares, so mjPlaces spells it out.
   S.t is the face on each place (a character, '0' and up) and S.g is '1' where the tile has been taken. S.tall: the turtle stands up, for a phone held upright ---------- */
const MJ_SHAPE={i2:'1........1/11......11/1111111111/1122222211/1213333121/1214444121/1234444321/1133333311/.11222211./..111111..',
  i3:'33.1111.33/3311111133/.11111111./1113333111/1123443211/1113333111/.11122111./3311111133/33.1111.33',
  i4:'11......11/1..1..1..1/11.1..1.11/.11322311./1334334331/.13444431./1344444431/.13333331./1.111111.1/1.1....1.1',
  i5:'1..1..1..1/.1.1..1.1./..132231../1134334311/..234432../2234444322/.13444431./1.133331.1/1..1221..1/1..1..1..1',
  i6:'2222....../242422..../22.3342.../.....342../...33443../..34433.../.3443...../.243....22/.24433222./..222222..'};
for(const m of ['i1',...Object.keys(MJ_SHAPE)])ngDone[m]=new Set();
const mjPl={};
function mjPlaces(mode,tall){const key=mode+(tall?'t':'');if(mjPl[key])return mjPl[key];let l=[]; // [x, y, level], in half squares, in the order they're drawn: from the bottom up, and each one over the ones above it and to its left
  if(mode=='i1'){const box=(x0,x1,y0,y1,z)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)l.push([x*2,y*2,z])};
    [[1,12],[3,10],[2,11],[1,12],[1,12],[2,11],[3,10],[1,12]].forEach(([a,b],y)=>box(a,b,y,y,0));l.push([0,7,0],[26,7,0],[28,7,0]);box(4,9,1,6,1);box(5,8,2,5,2);box(6,7,3,4,3);l.push([13,7,4]);if(tall)l=l.map(([x,y,z])=>[y,x,z])}
  else MJ_SHAPE[mode].split('/').forEach((r,y)=>[...r].forEach((c,x)=>{for(let z=0;z<+c;z++)l.push([x*2,y*2,z])}));
  l.sort((a,b)=>a[2]-b[2]||a[1]-b[1]||a[0]-b[0]);const at=(z,x,y,f)=>l.map((q,j)=>q[2]==z&&f(q[0]-x,q[1]-y)?j:-1).filter(j=>j>=0);
  l.up=l.map(([x,y,z])=>at(z+1,x,y,(a,b)=>Math.abs(a)<2&&Math.abs(b)<2));l.lf=l.map(([x,y,z])=>at(z,x,y,(a,b)=>a==-2&&Math.abs(b)<2));l.rt=l.map(([x,y,z])=>at(z,x,y,(a,b)=>a==2&&Math.abs(b)<2));
  l.w=Math.max(...l.map(q=>q[0]))/2+1;l.h=Math.max(...l.map(q=>q[1]))/2+1;l.z=Math.max(...l.map(q=>q[2]));return mjPl[key]=l}
const mjFree=(L,g,i)=>g[i]!='1'&&L.up[i].every(j=>g[j]=='1')&&(L.lf[i].every(j=>g[j]=='1')||L.rt[i].every(j=>g[j]=='1'));
const mjId=c=>c.charCodeAt(0)-48,mjKin=c=>{const k=mjId(c);return k>37?38:k>33?34:k}; // any flower goes with any flower, and any season with any season
/* Lay faces down backwards: take two open places at a time, and give each two a matching pair. Whoever plays it can take them off in that same order */
function mjFill(L,g,pairs,rnd){for(let t=0;t<400;t++){const h=[...g],out=[...g].map(()=>''),ps=shuffle(pairs.slice(),rnd);let ok=true;
    for(const [a,b] of ps){const f=h.map((v,i)=>v!='1'&&mjFree(L,h,i)?i:-1).filter(i=>i>=0);if(f.length<2){ok=false;break}
      const pick=()=>{const tot=f.reduce((s,i)=>s+1+L[i][2]*1.5,0);let r=rnd()*tot,k=0;while(k<f.length-1&&(r-=1+L[f[k]][2]*1.5)>0)k++;return f.splice(k,1)[0]}; // the high ones a little more often, so no tall stack is left alone at the end
      const i=pick(),j=pick();out[i]=a;out[j]=b;h[i]=h[j]='1'}
    if(ok)return out}return null}
function mjNew(mode,num,tall){num=num||mjNext(mode);if(tall==null)tall=mode=='i1'&&innerHeight>innerWidth;const L=mjPlaces(mode,tall),R_=prng(num*7717+mode.charCodeAt(1)*104729+(tall?31:0)),C=k=>String.fromCharCode(48+k),pr=[];
  for(let k=0;k<34;k++)pr.push([C(k),C(k)],[C(k),C(k)]);for(const s of [34,38]){const o=shuffle([0,1,2,3],R_).map(x=>C(s+x));pr.push([o[0],o[1]],[o[2],o[3]])}
  return{mode,num,tall:tall?1:0,t:mjFill(L,'0'.repeat(144),pr,R_).join(''),g:'0'.repeat(144),sh:0}}
function mjNext(mode){const g=D.saves[mode],n=g&&g.S&&g.S.num||0;for(let i=n+1;;i++)if(!ngDone[mode].has(i))return i}
const mjL=()=>mjPlaces(S.mode,S.tall),mjOpen=()=>{const L=mjL(),o={};for(let i=0;i<144;i++)if(mjFree(L,S.g,i))(o[mjKin(S.t[i])]=o[mjKin(S.t[i])]||[]).push(i);return Object.values(o).filter(l=>l.length>1)},mjLeft=()=>[...S.g].filter(c=>c=='0').length;

/* ---------- the pictures on the tiles ---------- */
const MJ_ART=(()=>{const R='#c22b2b',G='#1c7a45',B='#1d4f9e',K='#16181d',cjk='font-family="\'Noto Serif CJK SC\',\'Songti SC\',\'STSong\',\'Noto Sans CJK SC\',\'PingFang SC\',\'Microsoft YaHei\',serif" font-weight="700" text-anchor="middle"',emo='font-family="\'Apple Color Emoji\',\'Segoe UI Emoji\',\'Noto Color Emoji\',sans-serif" text-anchor="middle"';
  const pip=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="none" stroke="#fdf8ea" stroke-width="${r*.2}"/><circle cx="${x}" cy="${y}" r="${r*.24}" fill="#fdf8ea"/>`,
    stick=(x,y,h,c,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-4" y="${-h/2}" width="8" height="${h}" rx="4" fill="${c}"/><path d="M-5 0h10" stroke="#fdf8ea" stroke-width="2.500"/><path d="M0 ${-h/2+4}v${h/2-8}M0 4v${h/2-8}" stroke="#fdf8ea" stroke-width="1.400" opacity=".75"/></g>`,
    corner=(t,c)=>`<text x="9" y="18" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="17" text-anchor="middle" fill="${c}">${t}</text>`;
  const D9=[[[30,39,19,R]],[[30,21,11,G],[30,57,11,B]],[[14,17,9.500,B],[30,39,9.500,R],[46,61,9.500,G]],[[17,21,10,B],[43,21,10,G],[17,57,10,G],[43,57,10,B]],[[15,18,9,B],[45,18,9,G],[30,39,9,R],[15,60,9,G],[45,60,9,B]],[[18,16,9,G],[42,16,9,G],[18,40,9,R],[42,40,9,R],[18,62,9,R],[42,62,9,R]],[[13,13,7.500,G],[30,20,7.500,G],[47,27,7.500,G],[18,45,8,R],[42,45,8,R],[18,64,8,R],[42,64,8,R]],[12,30,48,66].flatMap(y=>[[18,y,8,B],[42,y,8,B]]),[[13,G],[39,R],[65,B]].flatMap(([y,c])=>[12,30,48].map(x=>[x,y,8,c]))].map(l=>l.map(a=>pip(...a)).join(''));
  const B9=[`<text x="30" y="55" font-size="42" ${emo}>🦚</text>`,[[30,21,30,G],[30,57,30,B]],[[30,21,30,G],[17,57,30,B],[43,57,30,B]],[[17,21,30,G],[43,21,30,B],[17,57,30,B],[43,57,30,G]],[[13,21,30,G],[47,21,30,B],[30,39,30,R],[13,57,30,B],[47,57,30,G]],[[14,21,30,G],[30,21,30,G],[46,21,30,G],[14,57,30,B],[30,57,30,B],[46,57,30,B]],[[30,14,20,R],[14,38,20,G],[30,38,20,B],[46,38,20,G],[14,62,20,G],[30,62,20,B],[46,62,20,G]],[[10,21,30,G],[24,21,28,G,-22],[36,21,28,G,22],[50,21,30,G],[10,57,30,B],[24,57,28,B,22],[36,57,28,B,-22],[50,57,30,B]],[14,39,64].flatMap((y,k)=>[14,30,46].map(x=>[x,y,21,[R,B,G][k]]))].map(l=>typeof l=='string'?l:l.map(a=>stick(...a)).join(''));
  const C9=[...'一二三四五六七八九'].map((c,k)=>`<text x="33" y="35" font-size="30" ${cjk} fill="${K}">${c}</text><text x="30" y="70" font-size="32" ${cjk} fill="${R}">萬</text>${corner(k+1,B)}`);
  const W=[['東','E'],['南','S'],['西','W'],['北','N']].map(([c,e])=>`<text x="32" y="59" font-size="44" ${cjk} fill="${K}">${c}</text>${corner(e,B)}`);
  const DR=[`<text x="30" y="56" font-size="48" ${cjk} fill="${R}">中</text>`,`<text x="30" y="56" font-size="46" ${cjk} fill="${G}">發</text>`,`<rect x="11" y="13" width="38" height="52" rx="3" fill="none" stroke="${B}" stroke-width="5"/><rect x="18" y="20" width="24" height="38" rx="2" fill="none" stroke="${B}" stroke-width="2"/>`];
  const sp=(l,n,c)=>l.map((e,k)=>`<rect width="60" height="78" fill="${c}" opacity=".18"/><text x="30" y="49" font-size="37" ${emo}>${e}</text><rect y="59" width="60" height="19" fill="${c}"/><text x="30" y="73.500" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="16" text-anchor="middle" fill="#fff">${n}</text>`);
  return[...D9,...B9,...C9,...W,...DR,...sp(['🌸','🌻','🌹','🌷'],'FLOWER','#b3367f'),...sp(['🌱','🌞','🍁','⛄'],'SEASON','#1d5fae')]})();
/* the simple set: big numbers, and a color and a mark for each family. Tiles that match look exactly the same, flowers and seasons too */
const MJ_SIMPLE=(()=>{const big=(t,c,s=60,y=53)=>`<text x="30" y="${y}" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${c}">${t}</text>`,bg=c=>`<rect width="60" height="78" style="fill:var(--mt,${c})"/>`,word=(t,c)=>`<rect y="60" width="60" height="18" fill="${c}"/><text x="30" y="74" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="16" text-anchor="middle" fill="#fff">${t}</text>`;
  const fam=(b,c,mark)=>[...'123456789'].map(n=>bg(b)+big(n,c)+mark),B='#1346a8',G='#0d6b33',R='#b3201d',V='#6a2a9c';
  return[...fam('#cfe2ff',B,`<circle cx="30" cy="67" r="7" fill="${B}"/>`),...fam('#cdf2d3',G,`<rect x="12" y="63" width="36" height="8" rx="4" fill="${G}"/>`),...fam('#ffd6d2',R,`<path d="M30 58l9 9-9 9-9-9z" fill="${R}"/>`),
    ...[['E','EAST'],['S','SOUTH'],['W','WEST'],['N','NORTH']].map(([l,w])=>bg('#ead9fb')+big(l,V)+word(w,V)),
    ...[['RED','#d42a22'],['GREEN','#178a45'],['WHITE','#7b8494']].map(([w,c])=>`${bg('#fff')}<path d="M30 6l22 24-22 24L8 30z" fill="${w=='WHITE'?'#fff':c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`+word(w,c)),
    ...Array(4).fill(bg('#ffe0f2')+`<g fill="#d6338a">${[0,72,144,216,288].map(a=>`<circle cx="30" cy="18" r="9.500" transform="rotate(${a} 30 31)"/>`).join('')}</g><circle cx="30" cy="31" r="7" fill="#ffd23f"/>`+word('FLOWER','#b3186c')),
    ...Array(4).fill(bg('#ffedb8')+`<g stroke="#d98200" stroke-width="5" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M30 8v5" transform="rotate(${a} 30 31)"/>`).join('')}</g><circle cx="30" cy="31" r="12" fill="#f5a300"/>`+word('SEASON','#a86200'))]})();
const mjArt=()=>D.set.mjSet?MJ_SIMPLE:MJ_ART,mjZoom=()=>+D.set.mjZoom||1;
const MJ_NAME=[...'123456789'].map(n=>n+' of dots').concat([...'123456789'].map(n=>n+' of bamboo'),[...'123456789'].map(n=>n+' of characters'),['East wind','South wind','West wind','North wind','Red dragon','Green dragon','White dragon'],['Cherry blossom','Sunflower','Rose','Tulip'].map(x=>x+', a flower'),['Spring','Summer','Fall','Winter'].map(x=>x+', a season'));

/* ---------- the board ---------- */
const mjB=$('mj');let mjKey='',mjEl=[],mjSel=-1,mjHi=[],mjStuck=false;
function mjBuild(){const L=mjL(),k=[S.mode,S.num,S.tall,S.daily||'',D.set.mjSet?1:0].join();if(k!=mjKey||!mjB.firstChild){mjKey=k;mjSel=-1;mjHi=[];
    mjB.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${mjArt().map((a,i)=>`<g id="mjf${i}">${a}</g>`).join('')}</defs></svg><div class="mjm" role="status"></div><div class="mjw"><div class="mjb">${L.map(([x,y,z],i)=>`<div class="mjt" data-i="${i}" role="button" style="left:calc(var(--w)*${x/2} + var(--d)*${L.z-z});top:calc(var(--h)*${y/2} + var(--d)*${L.z-z})"><svg viewBox="0 0 60 78"><use/></svg></div>`).join('')}</div></div>`;
    mjEl=[...mjB.querySelectorAll('.mjt')];mjEl.forEach(e=>{e.className='mjt now'});requestAnimationFrame(()=>requestAnimationFrame(()=>mjEl.forEach(e=>e.classList.remove('now'))))}
  const b=mjB.querySelector('.mjw'),D_=.11,z=mjZoom(),fit=Math.max(18,Math.min(76,(b.clientWidth-4)/(L.w+D_*(L.z+1)),(b.clientHeight-4)/(L.h*1.3+D_*(L.z+1)))),w=Math.min(fit*z,Math.max(fit,120)),s=mjB.querySelector('.mjb').style,was=b._w,at=[(b.scrollLeft+b.clientWidth/2)/(b.scrollWidth||1),(b.scrollTop+b.clientHeight/2)/(b.scrollHeight||1)];b.classList.toggle('z',z>1);
  s.setProperty('--w',w.toFixed(2)+'px');s.setProperty('--h',(w*1.3).toFixed(2)+'px');s.setProperty('--d',(w*D_).toFixed(2)+'px');s.width=w*(L.w+D_*(L.z+1))+'px';s.height=w*(L.h*1.3+D_*(L.z+1))+'px';
  if(was!==w){b._w=w;const [x,y]=was?at:[.5,.5];b.scrollLeft=x*b.scrollWidth-b.clientWidth/2;b.scrollTop=y*b.scrollHeight-b.clientHeight/2}}
/* bring tiles into view: both at once if they fit, or one and then the other */
let mjPan=0;
function mjShow(l){const b=mjB.querySelector('.mjw');if(mjZoom()<=1)return;clearTimeout(mjPan);const B=b.getBoundingClientRect(),r=l.map(i=>mjEl[i].getBoundingClientRect()),x0=Math.min(...r.map(q=>q.left)),x1=Math.max(...r.map(q=>q.right)),y0=Math.min(...r.map(q=>q.top)),y1=Math.max(...r.map(q=>q.bottom));
  if(x0>=B.left&&x1<=B.right&&y0>=B.top&&y1<=B.bottom)return;if(l.length>1&&(x1-x0>B.width||y1-y0>B.height)){mjShow([l[0]]);mjPan=setTimeout(()=>mjShow([l[1]]),1500);return}b.scrollBy({left:(x0+x1)/2-B.left-B.width/2,top:(y0+y1)/2-B.top-B.height/2,behavior:'smooth'})}
function mjRender(){const L=mjL(),dim=D.set.mjdim!==0,op=mjOpen(),n=mjLeft(),pairs=op.reduce((a,l)=>a+(l.length>>1),0);mjStuck=!won&&!S.gaveUp&&n>0&&!op.length;
  mjEl.forEach((e,i)=>{const gone=S.g[i]=='1',f=!gone&&mjFree(L,S.g,i),id=mjId(S.t[i]),u=e.querySelector('use');if(e._f!=id){e._f=id;u.setAttribute('href','#mjf'+id)}
    ['gone','sel','hi','dim'].forEach((c,k)=>e.classList.toggle(c,[gone,i==mjSel,mjHi.includes(i),dim&&!gone&&!f&&!S.gaveUp][k]));e.setAttribute('aria-label',MJ_NAME[id]+(f?'':', blocked'));e.setAttribute('aria-hidden',gone)});
  const m=mjB.querySelector('.mjm'),h=won||S.gaveUp?'':mjStuck?`<b>No matches left.</b><button data-mj="sh">Shuffle</button><button data-mj="un"${hist.length?'':' disabled'}>Undo</button>`:mjZoom()>1&&mjSel>=0?`<span class="mjp"><svg viewBox="0 0 60 78"><use href="#mjf${mjId(S.t[mjSel])}"/></svg>Find the match</span>`:`<span>${n} tiles left · ${pairs} ${pairs==1?'match':'matches'} open${S.sh?` · ${S.sh} shuffle${S.sh>1?'s':''}`:''}</span>`;if(m._h!=h){m._h=h;m.innerHTML=h}}
function mjNo(i,t){const e=mjEl[i];e.classList.remove('no');void e.offsetWidth;e.classList.add('no');if(t)toast(t)}
let mjTold=0;
function mjTap(i){if(won||S.gaveUp||S.g[i]=='1')return;const L=mjL();touched=true;startTimer();mjHi=[];
  if(!mjFree(L,S.g,i)){mjNo(i,mjTold++<3?(L.up[i].some(j=>S.g[j]!='1')?'There’s a tile on top of that one':'That one is blocked on both sides'):'');return mjRender()}
  if(mjSel==i)mjSel=-1;else if(mjSel>=0&&mjKin(S.t[i])==mjKin(S.t[mjSel])){const a=mjSel;mjSel=-1;snap();S.g=[...S.g].map((c,j)=>j==a||j==i?'1':c).join('');moves++;sfx('pop');if(!mjLeft())return mjWin();render();save();return}
  else mjSel=i;mjRender()}
function mjWin(){won=true;stopTimer();if(!S.daily)ngDone[S.mode].add(S.num);D.wins[S.mode]=(D.wins[S.mode]||0)+1;D.best=D.best||{};const nb=!S.sh&&(!D.best[S.mode]||secs<D.best[S.mode]);if(nb)D.best[S.mode]=secs;render();save();
  $('wttl').textContent='All clear!';$('wtxt').textContent=`Deal #${S.num} in ${fmt(secs)}${S.sh?`, with ${S.sh} shuffle${S.sh>1?'s':''}`:''}. ${nb?'New best time!':D.best[S.mode]?'Best without shuffling: '+fmt(D.best[S.mode])+'.':'Clear one without shuffling to set a best time.'} ${NAMES[S.mode].split(' · ')[1]} cleared: ${D.wins[S.mode]}.`;
  $('bAgain').textContent='Next: deal #'+mjNext(S.mode);$('bRetry').hidden=true;celebrate('confetti',()=>S.daily?dailyFinish(true):$('win').hidden=false)}
/* the tiles that are left trade places, so that they can all be taken off. Two in one stack can't be saved that way */
function mjShuffle(){if(won||!mjStuck)return;const by={};[...S.t].forEach((c,i)=>{if(S.g[i]=='0')(by[mjKin(c)]=by[mjKin(c)]||[]).push(c)});const pr=[];Object.values(by).forEach(l=>{while(l.length>1)pr.push([l.pop(),l.pop()])});
  const o=mjFill(mjL(),S.g,pr,Math.random);if(!o)return toast('Shuffling can’t help here, because the last tiles are stacked up. Undo a few moves instead.');snap();S.t=[...S.t].map((c,i)=>S.g[i]=='0'?o[i]:c).join('');S.sh++;moves++;mjSel=-1;mjHi=[];
  mjEl.forEach((e,i)=>{if(S.g[i]=='0'){e.style.animation='none';void e.offsetWidth;e.style.animation=`rvl .38s ease-out ${i%12*14}ms both`;setTimeout(()=>{e.style.animation=''},800)}});render();save()}
mjB.addEventListener('pointerdown',e=>{if(mjZoom()>1)return;const t=e.target.closest('.mjt');if(t&&!t.classList.contains('gone')){e.preventDefault();mjTap(+t.dataset.i)}});
mjB.addEventListener('click',e=>{const t=mjZoom()>1&&e.target.closest('.mjt');if(t&&!t.classList.contains('gone'))return mjTap(+t.dataset.i); // big tiles: a slide moves the board, so only a real tap counts
  const b=e.target.closest('[data-mj]');if(b)b.dataset.mj=='sh'?mjShuffle():$('bUndo').click()});
let mjHn=0;
function mjHint(){if(won||S.gaveUp)return;const op=mjOpen();if(!op.length)return toast('No matches left. Undo, or shuffle the rest.');mjSel=-1;const L=mjL(),l=op[mjHn++%op.length].slice().sort((a,b)=>L[b][2]-L[a][2]);mjHi=l.slice(0,2);touched=true;startTimer();mjRender();mjShow(mjHi)}
function mjSync(){for(const [id,v] of [['segMjz',mjZoom()],['segMjs',D.set.mjSet?1:0]])document.querySelectorAll(`#${id} button`).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==v));$('mjSample').innerHTML=[2,13,23,28,31,34,38].map(i=>`<svg viewBox="0 0 60 78">${mjArt()[i]}</svg>`).join('')}
$('segMjz').onclick=$('segMjs').onclick=e=>{const b=e.target.closest('button');if(!b)return;D.set[b.parentNode.id=='segMjz'?'mjZoom':'mjSet']=+b.dataset.v;touched=true;syncSettings();save(false);if(gm().id=='mahjong')render();else hkDefs()};
const MJ_ICON='<svg viewBox="0 0 44 44"><rect x="9" y="7" width="29" height="35" rx="4" fill="#b98232"/><rect x="6" y="4" width="29" height="35" rx="4" fill="#fdf8ea"/><g fill="none" stroke-width="3"><circle cx="20.500" cy="13" r="5" stroke="#1c7a45"/><circle cx="20.500" cy="30" r="5" stroke="#c22b2b"/></g><circle cx="20.500" cy="13" r="1.600" fill="#1c7a45"/><circle cx="20.500" cy="30" r="1.600" fill="#c22b2b"/></svg>';
addGame({
  id:'mahjong',name:'Mahjong',cat:'Solitaire',
  modes:{i1:['Mahjong · Turtle','Turtle'],i2:['Mahjong · Cat','Cat'],i3:['Mahjong · Castle','Castle'],i4:['Mahjong · Crab','Crab'],i5:['Mahjong · Spider','Spider'],i6:['Mahjong · Dragon','Dragon']},
  view:'mj',settings:'mahjong',undo:true,numbered:true,
  svg:MJ_ICON,
  deal(mode,num){return mjNew(mode,num)},
  daily(mode,{dn}){return mjNew(mode,1000000+dn)},
  layout(){mjBuild()},
  render(){mjBuild();mjRender()},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=`#${S.num} · ${fmt(secs)}`;$('bUndo').disabled=!hist.length||won;B('bAlt',true,D.set.mjdim!==0?'Dim: On':'Dim: Off')},
  alt(){D.set.mjdim=D.set.mjdim!==0?0:1;save(false);render();toast(D.set.mjdim?'Blocked tiles are dimmed':'All tiles look the same')},
  hint(){mjHint()},
  beforeUndo(){mjSel=-1;mjHi=[]},
  again(){if(!S.gaveUp||S.daily)return false;newGame(S.mode);return true},
  busy(){return !won&&this.begun(S)},
  begun(x){return x.g.includes('1')},
  canGiveUp(){return !!S.daily},
  giveScore(){return Math.round(500*(144-mjLeft())/144)},
  giveUp(){mjSel=-1;mjHi=[];S.gaveUp=true},
  answerText(){return 'You get points for the tiles you cleared.'},
  points({par}){return Math.max(500,par(420)-75*(S.sh||0))},
  line({nm,p,t}){return `${nm}${p} · cleared in ${t}`},
  pic({win,t}){return `🀄 ${NAMES[S.mode].split(' · ')[1]} ${win?`cleared in ⏱ ${t} ✓`:`${144-mjLeft()} of 144 tiles`}`},
  help:()=>({t:'Mahjong',goal:'Clear the board by taking off matching tiles, two at a time.',
 rules:['You can take a tile when nothing is on top of it and its left or right side is open.','The two tiles have to be the same, except that any flower goes with any other flower, and any season with any other season.','There are four of every other tile. When you can see three or four of one, think about which two to take first.','Every deal can be cleared, but not in every order.'],
 ui:['Tap one tile, then the one that matches it.','Tiles you can’t take yet are dimmed. The Dim button turns that off for a harder game.','Hint shows a match. Tap it again to see another.','Settings has bigger tiles, which you slide around with a finger, and a simple set with large numbers and a color for each family.','If you run out of matches, undo or shuffle the rest. Only games without a shuffle count for your best time.','Choose from six shapes. The Turtle stands up on a phone and lies down on a wide screen, so its deals are different there.']})
});
