/* ===== Mahjong for four, Hong Kong style. The rules and the computer players are in mahjong-rules.js; this is the TV, the phones and the coach. Playing alone is the same table (src/games/cat-tables.js) =====
   A tile on the screen only names its picture (#hkf0 and up), so what goes to the phones stays small and everybody can choose their own set of tiles. */
function hkDefs(){let e=document.getElementById('hkdefs');if(!e){e=document.createElement('div');e.id='hkdefs';e.setAttribute('aria-hidden','true');document.body.appendChild(e)}const k=D.set.mjSet?1:0;if(e._k!==k){e._k=k;e.innerHTML=`<svg width="0" height="0"><defs>${mjArt().map((a,i)=>`<g id="hkf${i}">${a}</g>`).join('')}</defs></svg>`}}
const hkArt=k=>`<svg viewBox="0 0 60 78"><use href="#hkf${k}"/></svg>`,hkT=(k,x='')=>`<i class="hkt${x}">${hkArt(k)}</i>`,hkBk='<i class="hkt bk"></i>',hkCap=s=>s[0].toUpperCase()+s.slice(1);
const hkMeld=(m,mine)=>`<span class="hkm">${m.t.map((t,i)=>m.k=='ckong'&&(!mine||i==0||i==3)?hkBk:hkT(hkK(t))).join('')}</span>`;
const hkList=(l,or='or')=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' '+or+' '+l[l.length-1];
/* "3, 6 or 9 of dots, or a red dragon" */
function hkSpeak(ks){const o=[];for(let s=0;s<3;s++){const l=ks.filter(k=>hkSuit(k)==s);if(l.length)o.push(hkList(l.map(k=>String(k%9+1)))+' of '+HK_SUIT[s])}ks.filter(k=>k>26).forEach(k=>o.push(hkNm(k)));return o.length>2?hkList(o):o.join(' or ')}
/* the coach: what a good player would do here and why. {h: what to do, p: why, t: a tile to point at, a: a button to point at} */
function hkCoach(G,p){if(G.phase!='play')return null;const c=hkCnt(G.hands[p]),m=hkM(G,p),ready=l=>l.length?`any ${hkSpeak(l)} wins`:'';
  if(G.step=='claim'&&G.cl[p]&&!G.said[p]){const o=G.cl[p],w=hkWant(G,p,2),k=hkK(G.rob?G.rob.t:G.last.t),n=hkNm(k);
    if(w[0]=='win')return{h:'Take it. You win!',p:`The ${n} finishes your fourth set or your pair.`,a:'win'};
    if(w[0]=='pass'){const a=hkAway(c,m);return{h:'Pass',p:a==0?`You’re already ready to win. Wait for your tile: ${ready(hkWaits(c,m))}.`:o.pung&&!o.chow?`You have two of these, but taking it wouldn’t get you closer. Those tiles do more where they are.`:'Taking it wouldn’t get you any closer to winning, and it would show everybody part of your hand.',a:'pass'}}
    return{h:`Take it: ${w[0]=='chow'?'chow':w[0]}`,p:`It finishes a set${w[0]=='chow'?` (${w[1]%9+1}-${w[1]%9+2}-${w[1]%9+3})`:` of ${hkNm(k)}s`}${w[3]<w[2]?w[3]==0?', and then you’re one tile from winning':', so you’re a step closer':''}. The set goes face up on the table and stays there.`,a:w[0],v:w[1]}}
  if(G.step=='turn'&&G.turn==p){const o=hkOwn(G,p);if(o.win)return{h:'You have it: four sets and a pair!',p:'Tap Mahjong! to win.',a:'win'};
    const kg=hkWantKong(G,p,2);if(kg!=null)return{h:`Kong: you have all four ${hkNm(kg)}s`,p:'They count as one set, and you get an extra tile.',a:'kong',v:kg};
    const x=hkPick(G,p,2),k=x.k,seen=hkSeen(G,p);c[k]--;const near=k<27&&[k-2,k-1,k+1,k+2].some(j=>j>=0&&hkSuit(j)==hkSuit(k)&&c[j]),tail=x.a==0?`Then you’re ready: ${ready(hkWaits(c,m))}.`:x.l.length?`Then a ${hkSpeak(x.l.slice(0,5))} would help${x.l.length>5?', and there are others':''}.`:'';
    const sets=hkSee(c,m)[1],inRun=c[k]&&sets.some(g=>g[0]=='s'&&g[1]!=g[2]&&g.includes(k))&&!sets.some(g=>g[0]=='p'&&g[1]==k);const why=inRun&&c[k]==1?'You only need one of these, for your run. This one is extra.':c[k]>1?'You already have a set of these, and the fourth one isn’t needed.':c[k]?'You have more pairs than you need, and only the last pair of the hand stays a pair.':k>26?seen[k]>2?'Most of these are gone, so you can’t make a set of them.':'It’s all alone. Winds and dragons can’t be in a run, so you’d need two more just like it.':!near?'Nothing in your hand goes with it.':'It’s doing the least for your hand. The other tiles have better chances of turning into sets.';
    return{h:`Throw the ${hkNm(k)}`,p:why+' '+tail,t:x.t}}
  return null}
/* what each tile in the hand is part of: a set, the pair, half of a set, or nothing */
function hkMarks(ts,m){const o={},l=ts.slice(),g=hkSee(hkCnt(ts),m)[1];let h=4-m-g.filter(x=>x[0]=='s').length;for(const x of g){if(x[0]=='h'&&--h<0)continue;for(const k of x.slice(1)){const i=l.findIndex(t=>hkK(t)==k);if(i>=0)o[l.splice(i,1)[0]]=x[0]}}return o}
/* the end of a hand, on any screen */
function hkResult(G,i,big){const r=G.res,nm=p=>p==i?'You':escHtml(G.names[p]);if(!r)return'';if(r.w<0)return`<div class="hkres"><h2>Nobody won</h2><p>The wall ran out of tiles. The same dealer deals again.</p>${hkChips(G,i)}</div>`;
  const s=r.s,me=r.w==i,used=[],set=(ks,x='')=>`<span class="hkm${x}">${ks.map(k=>hkT(k)).join('')}</span>`,hd=s.orph?set(G.hands[r.w].map(hkK).sort((a,b)=>a-b)):s.sets.map(x=>set(x)).join('')+set([s.pair,s.pair]);
  return`<div class="hkres"><h2>${me?'🀄 You win!':`${nm(r.w)} wins!`}</h2><p>${r.from<0?`${me?'You':'They'} drew the winning tile`:`${nm(r.from)} threw the winning tile`}: ${hkNm(hkK(r.t))}</p><div class="hkwin">${G.melds[r.w].map(m=>hkMeld(m,1)).join('')}${hd}${G.fl[r.w].length?set(G.fl[r.w],' f'):''}</div>
    <div class="hkpts">${s.list.length?s.list.map(([n,f])=>`<div><span>${me?n:n.replace(/^You drew it yourself/,'Drew it themselves').replace(/^Your own/,'Their own').replace('your own','their own')}</span><b>${f}</b></div>`).join(''):'<div><span>A plain hand: four sets and a pair</span><b>0</b></div>'}<div class="t"><span>${s.f} point${s.f==1?'':'s'}${s.list.reduce((a,x)=>a+x[1],0)>10?' (10 is the most)':''}, worth</span><b>${r.b} chip${r.b==1?'':'s'}</b></div></div>
    <p class="hksm">${r.from<0?'Everybody pays double, because the winning tile was drawn.':`Everybody pays ${me?'you':nm(r.w)}. ${nm(r.from)==='You'?'You pay':nm(r.from)+' pays'} double for throwing it.`}</p>${hkChips(G,i)}</div>`}
const hkSg=n=>n>0?'+'+n:n<0?'−'+-n:'0',hkChips=(G,i)=>`<div class="hkch">${[0,1,2,3].sort((a,b)=>G.score[b]-G.score[a]).map(p=>`<div class="${p==i?'me':''}"><b>${p==i?'You':escHtml(G.names[p])}</b><span>${G.res?hkSg(G.res.pay[p]):''}</span><em>${hkSg(G.score[p])}</em></div>`).join('')}</div>`;
function NetMahjongTV(root,tr,carry){
  const T=netBase(root,tr,carry,'mahjong','Mahjong','pty hkm4');hkDefs();Object.assign(T,{G:null,help:{}});T.morph=true;T.maxP=4;T.opts={len:'east',lv:'0'};const LEN=[['one','One hand'],['east','One round'],['full','Full game']],LVS=HK_LV.map((n,i)=>[String(i),n]),HELP=['Off','Marks','Coach'];
  netPartyKit(T,1,'The real game, Hong Kong style. Draw a tile, throw a tile, and be first to four sets and a pair. Four play, and computers fill the empty seats.');
  T.isBreak=()=>T.phase=='final'||!!T.G&&T.G.phase!='play';const now=()=>T.now(),nm=p=>escHtml(T.G.names[p]),wind=(G,p)=>HK_WIND[hkWindOf(G,p)],helpOf=id=>T.help[id]??1;
  T.handle=m=>{const host=m.from==T.host,G=T.G;if(m.type=='help'||m.type=='opt'&&m.id=='help'){if([0,1,2].includes(+m.val))T.help[m.from]=+m.val;return}
    if(m.type=='opt'&&host&&T.phase=='lobby'){if(m.id=='len'&&LEN.some(x=>x[0]==m.val))T.opts.len=m.val;if(m.id=='lv'&&LVS.some(x=>x[0]==m.val))T.opts.lv=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    if(!G||T.phase!='play')return;const i=G.ids.indexOf(m.from);if(i<0||!['out','win','pung','kong','chow','pass','deal'].includes(m.type))return;hkAct(G,i,m.type,m.val,now());after()};
  function start(){let ids=T.players(),n=1;ids=ids.filter(x=>!T.isBot(x)).concat(ids.filter(T.isBot)).slice(0,4);if(!ids.length)return;while(ids.length<4){while(T.cl['bot'+n])n++;const nm=NET_BOTS.find(x=>!Object.values(T.cl).some(c=>c.name==x))||'🤖 Bot';T.cl['bot'+n]={name:nm,bot:1,last:0};ids.push('bot'+n)}
    if(!T.solo){const h=ids.filter(x=>!T.isBot(x)),b=ids.filter(T.isBot);if(h.length==2)ids=[h[0],b[0],h[1],b[1]]} // two people sit across from each other
    T.G=hkNew(ids.map(x=>T.cl[x].name),ids,now(),{len:T.opts.len,lv:ids.map(()=>+T.opts.lv),kid:ids.some(T.isKid),free:T.solo,easy:T.opts.easy,first:T.opts.easy?0:null});T.phase='play';after()}
  T.iv=setInterval(()=>{const G=T.G;if(T.dead||T.phase!='play'||!G)return;G.away=G.ids.map(x=>!T.alive(x));if(hkStep(G,now())){after();T.push()}},120);T.onPause=()=>clearInterval(T.iv);
  function after(){const G=T.G;if(!G)return;for(const e of G.ev.splice(0)){if(e.k=='out')tvSound('play');else if(e.k=='claim')tvSound(e.a=='kong'?'gong':'knock');else if(e.k=='flower')tvSound('ding');else if(e.k=='deal')tvSound('swoosh');else if(e.k=='done'||e.k=='over'){if(G.res.w>=0){tvSound('win');tvConfetti(T.popL,120)}else tvSound('pass')}if(e.k=='over')T.phase='final'}
    T.ck=T.phase=='play'&&G.phase=='play'&&G.end&&G.step!='gap'?{end:G.end,dur:G.dur}:null}
  // ---- the phones ----
  const table=(G,i)=>`<div class="hko">${[3,2,1].map(d=>{const p=(i+d)%4,on=G.step=='turn'&&G.turn==p;return`<div class="hkq${on?' on':''}"><p><b>${nm(p)}</b></p><small>${wind(G,p)}${p==G.dealer?' · dealer':''} · ${hkSg(G.score[p])}</small>${G.melds[p].length||G.fl[p].length?`<div class="hkms">${G.melds[p].map(m=>hkMeld(m)).join('')}${G.fl[p].map(k=>hkT(k,hkFl(k)==hkWindOf(G,p)?' own':'')).join('')}</div>`:''}<div class="hkd">${thrown(G,p)}</div></div>`}).join('')}</div>`;
  const thrown=(G,p)=>G.disc[p].map((t,j)=>hkT(hkK(t),G.last&&G.last.p==p&&j==G.disc[p].length-1&&G.step!='turn'?' new':'')).join('');
  let memo={};const coach=(G,i)=>{const k=i+'/'+G.v+'/'+G.hand;if(memo[i]&&memo[i].k==k)return memo[i].r;const r=hkCoach(G,i);memo[i]={k,r};return r};
  T.view=id=>{const G=T.G,i=G?G.ids.indexOf(id):-1,host=T.host==id,t=now(),hl=helpOf(id),flat=!!(T.solo||netPocketOn);
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'len',label:'How long',opts:LEN,val:T.opts.len},{t:'opt',id:'lv',label:'Computers',opts:LVS,val:T.opts.lv}]);u.blocks.splice(u.blocks.length-1,0,{t:'opt',id:'help',label:'Help',opts:HELP.map((n,k)=>[String(k),n]),val:String(hl)},{t:'html',h:'<div class="hkbar"><button data-hkl="tut">📖 How to play</button><button data-hkl="set">🀄 Change the tiles</button></div>'});u.key='lobby'+T.opts.len+T.opts.lv+hl;return{ui:u}}
    if(i<0)return{ui:Object.assign(T.watchUI(),{key:'w'})};
    if(T.phase=='final'){const pl=1+G.score.filter(x=>x>G.score[i]).length;return{ui:{key:'final',head:'Mahjong',blocks:[...(G.len=='one'?[]:[{t:'msg',h:pl==1?'🏆 You won the most chips!':'You came in '+['','1st','2nd','3rd','4th'][pl]}]),{t:'html',h:hkResult(G,i)}]}}}
    const hd=`${HK_WIND[G.round]} round`;
    if(G.phase!='play')return{ui:{key:'bt'+G.hand,head:hd,buzz:1,timer:T.solo?undefined:{end:G.end,dur:G.dur},blocks:[{t:'html',h:hkResult(G,i)},{t:'btn',a:'deal',label:'Next hand',gold:1}]}};
    const me=G.step=='turn'&&G.turn==i,cl=G.step=='claim'&&G.cl[i]&&!G.said[i]?G.cl[i]:null,h=G.hands[i],dr=me?G.drawn:null,mk=hl?hkMarks(h,hkM(G,i)):{},co=hl>1?coach(G,i):null,own=me?hkOwn(G,i):null;
    const ts=h.filter(x=>x!==dr).sort((a,b)=>a-b).concat(dr!=null?[dr]:[]),lt=cl?hkK(G.rob?G.rob.t:G.last.t):null,by=cl?(G.rob||G.last).p:0;
    const tile=x=>`<button class="${mk[x]?'g'+mk[x]:''}${x===dr?' dr':''}${co&&co.t===x?' co':''}"${me?` data-a="out" data-val="${x}"`:' disabled'} aria-label="${hkNm(hkK(x))}">${hkArt(hkK(x))}</button>`;
    const say=G.say&&t-G.say.t<3500&&G.say.p!=i?`${nm(G.say.p)}: ${G.say.x}`:'';let big,small;
    if(cl)[big,small]=[`${nm(by)} ${G.rob?'is adding to a pung with':'threw'} the ${hkNm(lt)}`,'Do you want it?'];
    else if(me)[big,small]=own.win?['You have a winning hand!','']:[dr!=null?`You drew the ${hkNm(hkK(dr))}`:'Now throw a tile','Tap a tile, then tap it again to throw it'];
    else[big,small]=[say||(G.step=='claim'?'Somebody may want that tile…':G.step=='gap'?`${nm(G.last.p)==nm(i)?'You':nm(G.last.p)} threw the ${hkNm(hkK(G.last.t))}`:`${nm(G.turn)}’s turn`),''];
    let hint='';if(co)hint=`<div class="hkco"><b>${escHtml(co.h)}</b><span>${escHtml(co.p)}</span></div>`;
    else if(hl&&G.step!='gap'){const c=hkCnt(h),m=hkM(G,i),d=me?Math.max(0,hkAway(c,m)):hkAway(c,m),w=!me&&d==0?hkWaits(c,m):null;small=w?`Ready! You win with a ${hkSpeak(w)}`:own&&own.win?'':cl?small:d==0&&me?`${small}. The right one makes you ready`:`${small?small+'. ':''}${d} tile${d==1?'':'s'} from being ready`}
    const on=x=>co&&co.a==x?' co':'',bt=[];const three=ks=>ks.map(k=>hkT(k)).join('');
    if(cl){if(cl.win)bt.push(`<button class="gold${on('win')}" data-a="win">Mahjong!</button>`);if(cl.pung)bt.push(`<button class="go${on('pung')}" data-a="pung"><b>Pung</b><span class="hkm">${three([lt,lt,lt])}</span></button>`);if(cl.kong)bt.push(`<button class="go${on('kong')}" data-a="kong"><b>Kong</b><span class="hkm">${three([lt,lt,lt,lt])}</span></button>`);for(const s of cl.chow||[])bt.push(`<button class="go${co&&co.a=='chow'&&co.v==s?' co':''}" data-a="chow" data-val="${s}"><b>Chow</b><span class="hkm">${three([s,s+1,s+2])}</span></button>`);bt.push(`<button class="${on('pass').trim()}" data-a="pass">Pass</button>`)}
    else if(me){if(own.win)bt.push(`<button class="gold${on('win')}" data-a="win">Mahjong!</button>`);for(const k of own.kong)bt.push(`<button class="go${on('kong')}" data-a="kong" data-val="${k}"><b>Kong</b><span class="hkm">${three([k,k,k,k])}</span></button>`);bt.push('<button class="gold hkthrow" data-hkl="throw">Throw it</button>')}
    return{ui:{key:`p${G.hand}-${me?'m'+G.v:cl?'c'+G.v:'w'}`,buzz:me||cl?1:0,turn:me||cl?1:0,calm:1,head:hd,timer:T.solo?undefined:{end:G.end,dur:G.dur},blocks:[
      {t:'html',h:`<div class="hkinf"><span>You’re <b>${wind(G,i)}</b>${i==G.dealer?' (dealer)':''} · <b>${hkSg(G.score[i])}</b></span><span>${G.wall.length} left</span><button data-a="help" data-val="${(hl+1)%3}">Help: ${HELP[hl]}</button></div>`+(flat?table(G,i):`<div class="hktv">${G.last?hkT(hkK(G.last.t)):''}</div>`)},
      {t:'html',h:`<div class="hkmy">${G.melds[i].map(m=>hkMeld(m,1)).join('')}${G.fl[i].map(k=>hkT(k,hkFl(k)==hkWindOf(G,i)?' own':'')).join('')}${flat&&G.disc[i].length?`<span class="hkmd"><small>You threw</small>${thrown(G,i)}</span>`:''}</div>`},
      {t:'html',h:`<div class="hksay${cl?' cl':me?' me':''}">${cl?hkT(lt):''}<div><b>${big}</b>${hint||(small?`<span>${small}</span>`:'')}</div></div>`},
      {t:'html',h:`<div class="hkhand${me?' my':''}">${ts.map(tile).join('')}</div>`},
      {t:'html',h:`<div class="hkbt n${bt.length}">${bt.join('')}</div>`}]}}};
  // ---- the TV ----
  T.draw=()=>{const G=T.G,t=now();const h=`<div class="ntitle"><b>Mahjong</b><span>${G&&T.phase=='play'?`${HK_WIND[G.round]} round · hand ${G.hand} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml());return}
    if(T.phase=='final'||G.phase!='play'){const w=[0,1,2,3].filter(p=>G.score[p]==Math.max(...G.score));T.paint(h+`<div class="hkend">${T.phase=='final'&&G.len!='one'?`<h1>🏆 ${w.map(nm).join(' & ')} ${w.length>1?'tie':'wins the game'}!</h1>`:''}${hkResult(G,-1,1)}<p class="hksm">${T.phase=='final'?netAgain():'Anyone can start the next hand from their phone.'}</p></div>`);return}
    const say=G.say&&t-G.say.t<2600?G.say:null;
    T.paint(h+`<div class="hktb">${[0,1,2,3].map(p=>`<div class="hkp s${p}${G.step=='turn'&&G.turn==p?' on':''}"><p><i>${wind(G,p)[0]}</i><b>${nm(p)}</b><span>${p==G.dealer?'dealer · ':''}${hkSg(G.score[p])}</span></p><div class="hkms">${G.melds[p].map(m=>hkMeld(m)).join('')}${G.fl[p].map(k=>hkT(k,hkFl(k)==hkWindOf(G,p)?' own':'')).join('')}<span class="hkbk">${hkBk.repeat(G.hands[p].length)}</span></div><div class="hkd">${thrown(G,p)}</div>${say&&say.p==p?`<em>${say.x}</em>`:''}</div>`).join('')}
      <div class="hkc"><small>${HK_WIND[G.round]} round</small>${G.last?hkT(hkK(G.last.t))+`<b>${hkCap(hkNm(hkK(G.last.t)))}</b>`:'<b>Good luck!</b>'}<small>${G.wall.length} tiles left</small></div></div>`)};
  T.bot=id=>{const G=T.G;if(!G||T.phase!='play')return null;const i=G.ids.indexOf(id),b=i<0?null:hkBot(G,i,now());return b&&{type:b[0],val:b[1],wait:b[2]}};
  T.snap=()=>({phase:T.phase,opts:T.opts,help:T.help,G:Object.assign({},T.G,{ev:[],say:null,log:[]})});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.opts=st.opts||T.opts;T.help=st.help||{};const G=T.G=st.G,t=now();if(T.phase=='play'){G.away=[];G.ev=[];const d=G.end?G.dur:0;G.at=t;G.end=d?t+d:0}after()}
  T.push(true);return T}
/* what a tap does before it goes to the table: the first tap on a tile picks it up, and the second one throws it. The picked tile is marked with a style of its own, so drawing the screen again doesn't lose it */
let hkUp=null;const hkUpCss=document.head.appendChild(document.createElement('style'));
function hkLift(v){hkUp=v;hkUpCss.textContent=v==null?'':`.hkhand [data-val="${v}"]{transform:translateY(-12px);z-index:2}.hkhand [data-val="${v}"] svg{box-shadow:0 0 0 3px #ffd75e,0 8px 12px rgba(0,0,0,.5)}.nph .hkbt .hkthrow{opacity:1;pointer-events:auto}`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.hkhand [data-a=out]');if(t){if(hkUp!=t.dataset.val){hkLift(t.dataset.val);sfx('pop');e.stopPropagation()}else hkLift(null);return}
  const b=e.target.closest&&e.target.closest('[data-hkl]');if(!b)return;e.stopPropagation();const k=b.dataset.hkl;
  if(k=='throw'){const x=hkUp!=null&&document.querySelector(`.hkhand [data-val="${hkUp}"]`);if(x)x.click();else toast('Tap a tile first')}
  if(k=='set'){D.set.mjSet=D.set.mjSet?0:1;save(false);hkDefs();toast(D.set.mjSet?'Simple tiles: big numbers and colors':'Classic tiles')}
  if(k=='tut')hkTutOpen()},true);
addPartyGame({id:'mahjong',name:'Mahjong',icon:MJ_ICON,min:1,players:'1 to 4 · computers fill the empty seats',
  blurb:'The real one, Hong Kong style. Draw a tile, throw a tile, and be first to four sets and a pair.',
  how:['Everyone has 13 tiles. On your turn draw one and throw one away.','A set is three alike, four alike, or a run of three in one suit. Four sets and a pair win.','Claim a thrown tile to finish a set: three or four alike from anyone, a run only from the player just before you.','Win with better hands for more chips. Whoever throws the winning tile pays double.','New to it? Tap How to play on your phone for the tutorial.'],
  tv:()=>NetMahjongTV,phone:()=>(root,tr,id,getName,room)=>{hkDefs();setTimeout(hkFirst,600);return NetUIPhone(root,tr,id,getName,room,'mahjong')},wall:['Tiles & more',6],phonesOnly:true});
