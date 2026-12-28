/* ---------- Mahjong for four, Hong Kong style: the rules and the computer players, with no screens in here (tests/hkmahjong.js plays them).
   A tile is a number: 0 to 135 are four of each kind (kind = tile >> 2), and 136 to 143 are the flowers and seasons, one of each (kinds 34 to 41).
   Kinds: 0-8 dots, 9-17 bamboo, 18-26 characters, 27-30 east south west north, 31-33 red green white. They're also the places in MJ_ART.
   Play goes from player p to p+1, who sits on p's right. Any four sets and a pair wins.
   G.step: 'turn' somebody has a tile to throw · 'claim' people are deciding about the last tile · 'gap' a moment before the next draw ---------- */
const HK={turn:60000,claim:20000,gap:750,done:45000},HK_BASE=[1,2,4,8,16,24,32,48,64,96,128],HK_WIND=['East','South','West','North'],HK_SUIT=['dots','bamboo','characters'],HK_LV=['Easy','Medium','Hard'];
const hkK=t=>t<136?t>>2:t-102,hkSuit=k=>k<27?k/9|0:-1,hkMix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hkNm=k=>k<27?`${k%9+1} of ${HK_SUIT[hkSuit(k)]}`:k<31?HK_WIND[k-27].toLowerCase()+' wind':k<34?['red','green','white'][k-31]+' dragon':k<38?'flower':'season';
const hkWindOf=(G,p)=>(p-G.dealer+4)%4,hkFl=k=>(k-34)%4; // which seat a flower or season belongs to
const hkCnt=l=>{const c=Array(34).fill(0);for(const t of l)if(t<136)c[t>>2]++;return c};

/* How far a hand is from winning. Each suit is taken apart every way there is: hkTab gives, for a pair or not and each number of sets, the way with the most half-finished sets.
   An entry is [pair, sets, halves, groups]; a group is [what, tile, tile...] with places in the suit. Suits are remembered, since the same ones come up all the time */
let hkMemo=new Map();
function hkTab(key,hon){const id=(hon?'h':'')+key,hit=hkMemo.get(id);if(hit)return hit;const i=[...key].findIndex(c=>c!='0');let out;
  if(i<0)out=[[0,0,0,[]]];else{const best={},c=[...key].map(Number);
    const go=(use,what,dp,ds,dh)=>{const d=c.slice();for(const u of use)if(--d[u]<0)return;for(const [p,s,h,g] of hkTab(d.join(''),hon)){const P=p+dp,Z=s+ds,H=Math.min(h+dh,5),k=P*9+Z;if(P>1)continue;if(!best[k]||best[k][2]<H)best[k]=[P,Z,H,what?[[what,...use],...g]:g]}};
    if(!hon&&i<7)go([i,i+1,i+2],'s',0,1,0);go([i,i,i],'s',0,1,0);go([i,i],'p',1,0,0);go([i,i],'h',0,0,1);if(!hon){if(i<8)go([i,i+1],'h',0,0,1);if(i<7)go([i,i+2],'h',0,0,1)}go([i],'',0,0,0);out=Object.values(best)}
  if(hkMemo.size>30000)hkMemo=new Map();hkMemo.set(id,out);return out}
/* c: how many of each kind; m: sets already on the table. Returns [tiles away from winning: -1 has won, 0 is ready, the best way to see the hand] */
function hkSee(c,m){let cur=[[0,m,0,[]]];for(let s=0;s<4;s++){const tab=hkTab(c.slice(s*9,s<3?s*9+9:34).join(''),s==3),nx={};for(const [p,z,h,g] of cur)for(const [P,Z,H,q] of tab){if(p+P>1||z+Z>4)continue;const k=(p+P)*9+z+Z,v=h+H;if(!nx[k]||nx[k][2]<v)nx[k]=[p+P,z+Z,v,q.length?g.concat(q.map(x=>[x[0],...x.slice(1).map(y=>y+s*9)])):g]}cur=Object.values(nx)}
  let b=99,w=null;for(const x of cur){const v=8-2*x[1]-Math.min(x[2],4-x[1])-x[0];if(v<b||v==b&&(x[1]>w[1]||x[1]==w[1]&&x[0]>w[0])){b=v;w=x}}return[b,w[3]]}
/* the same answer without the groups, for the computer players, who ask it thousands of times: a suit as a number in base 5, and for each [pair * 5 + sets] the most half-finished sets, or -1 */
let hkFast=new Map();const hkSlot=new Int8Array(10),hkSlot2=new Int8Array(10);
function hkRow(c,s){const n=s<3?9:7;let k=s==3?1:0;for(let i=s*9;i<s*9+n;i++)k=k*5+c[i];if(s==3)k=-k;let r=hkFast.get(k);if(r)return r;r=new Int8Array(10).fill(-1);for(const [p,z,h] of hkTab(c.slice(s*9,s*9+n).join(''),s==3))if(z<5)r[p*5+z]=Math.max(r[p*5+z],h);if(hkFast.size>60000)hkFast=new Map();hkFast.set(k,r);return r}
function hkNum(c,m){let a=hkSlot,b=hkSlot2;a.fill(-1);a[m]=0;for(let s=0;s<4;s++){const r=hkRow(c,s);b.fill(-1);for(let i=0;i<10;i++)if(a[i]>=0)for(let j=0;j<10;j++)if(r[j]>=0){const p=(i>4)+(j>4),z=i%5+j%5;if(p>1||z>4)continue;const v=a[i]+r[j];if(v>b[p*5+z])b[p*5+z]=v}const t=a;a=b;b=t}
  let w=99;for(let i=0;i<10;i++)if(a[i]>=0)w=Math.min(w,8-2*(i%5)-Math.min(a[i],4-i%5)-(i>4));return w}
const HK_ORPH=[0,8,9,17,18,26,27,28,29,30,31,32,33],hkOrph=c=>{let n=0,p=0;for(const k of HK_ORPH){if(c[k])n++;if(c[k]>1)p=1}return 13-n-p};
const hkAway=(c,m)=>{const a=hkNum(c,m);return m||a<1?a:Math.min(a,hkOrph(c))},hkIsWin=(c,m)=>hkAway(c,m)==-1;
const hkWaits=(c,m)=>{const o=[];for(let k=0;k<34;k++)if(c[k]<4){c[k]++;if(hkIsWin(c,m))o.push(k);c[k]--}return o};

/* What a winning hand is worth. h: {c, melds, fl, wind, round, self, last, kong, rob}. Returns {f, list:[[what, points]], sets, pair} for the best way to count it */
function hkWays(c){const out=[],d=c.slice(),sets=[];const go=(i,pair)=>{while(i<34&&!d[i])i++;if(i>33){if(pair!=null)out.push({sets:sets.slice(),pair});return}
    if(d[i]>2){d[i]-=3;sets.push([i,i,i]);go(i,pair);sets.pop();d[i]+=3}if(pair==null&&d[i]>1){d[i]-=2;go(i,i);d[i]+=2}
    if(i<27&&i%9<7&&d[i+1]&&d[i+2]){d[i]--;d[i+1]--;d[i+2]--;sets.push([i,i+1,i+2]);go(i,pair);sets.pop();d[i]++;d[i+1]++;d[i+2]++}};go(0,null);return out}
function hkScore(h){const open=h.melds.some(m=>m.k!='ckong'),own=[],add=(l,n,f)=>l.push([n,f]);
  if(h.self)add(own,'You drew it yourself',1);if(!open)add(own,'No tiles claimed before winning',1);
  if(!h.fl.length)add(own,'No flowers or seasons',1);h.fl.forEach(k=>{if(hkFl(k)==h.wind)add(own,k<38?'Your own flower':'Your own season',1)});for(const s of [34,38])if([0,1,2,3].every(i=>h.fl.includes(s+i)))add(own,s==34?'All four flowers':'All four seasons',1);
  if(h.kong)add(own,'Won on a kong’s extra tile',1);if(h.rob)add(own,'Robbed a kong',1);if(h.last)add(own,'Won on the very last tile',1);
  let ways=hkWays(h.c);if(!ways.length&&!h.melds.length)ways=[{sets:[],pair:null,orph:1}];let best=null;
  for(const w of ways){const l=own.slice(),sets=h.melds.map(m=>m.t.map(hkK).sort((a,b)=>a-b)).concat(w.sets),tr=sets.filter(s=>s[0]==s[1]).map(s=>s[0]),all=sets.flat().concat(w.pair==null?[]:[w.pair]),su=new Set(all.filter(k=>k<27).map(hkSuit)),hon=all.some(k=>k>26);
    if(w.orph)add(l,'Thirteen orphans',10);else{
      const dr=tr.filter(k=>k>30),wi=tr.filter(k=>k>26&&k<31);dr.forEach(k=>add(l,`Three ${hkNm(k)}s`,1));if(dr.length==3)add(l,'All three dragons',5);if(dr.length==2&&w.pair>30)add(l,'Two dragon sets and a dragon pair',3);
      if(wi.length==4)add(l,'All four winds',10);else if(wi.length==3&&w.pair>26&&w.pair<31)add(l,'Three wind sets and a wind pair',6);if(wi.includes(27+h.wind))add(l,`Three of your own wind (${HK_WIND[h.wind].toLowerCase()})`,1);if(wi.includes(27+h.round))add(l,`Three of the round’s wind (${HK_WIND[h.round].toLowerCase()})`,1);
      if(!su.size)add(l,'Only winds and dragons',10);else{if(su.size==1)add(l,hon?'One suit, plus winds or dragons':'All one suit',hon?3:7);if(!hon&&all.every(k=>k%9==0||k%9==8))add(l,'Only 1s and 9s',10)}
      if(tr.length==4)add(l,'Four sets of the same tile',3);if(!tr.length)add(l,'All runs',1)}
    const f=Math.min(10,l.reduce((a,x)=>a+x[1],0));if(!best||f>best.f)best={f,list:l,sets:w.sets,pair:w.pair,orph:w.orph}}
  return best}

/* ---- the table ---- */
function hkNew(names,ids,now,o={}){const G={names,ids,len:o.len||'east',lv:o.lv||names.map(()=>1),kid:o.kid?1:0,free:o.free?1:0,score:[0,0,0,0],won:[0,0,0,0],first:o.first!=null?o.first:Math.floor(Math.random()*4),round:0,hand:0,rep:0,ev:[],away:[],v:0,easy:o.easy?1:0};G.dealer=G.first;hkDeal(G,now);return G}
const hkMs=(G,ms)=>G.free?0:G.kid?ms*1.5:ms,hkClock=(G,now,ms)=>{G.at=now;G.dur=hkMs(G,ms);G.end=G.dur?now+G.dur:0};
function hkDeal(G,now){for(let k=0;k<400;k++){const w=hkMix([...Array(144)].map((_,i)=>i));Object.assign(G,{phase:'play',wall:w,hands:[0,1,2,3].map(()=>w.splice(0,13)),melds:[[],[],[],[]],fl:[[],[],[],[]],disc:[[],[],[],[]],drawn:null,last:null,cl:null,said:{},rob:null,kd:0,res:null,say:null,log:[]});
    for(let i=0;i<4;i++){const p=(G.dealer+i)%4;let j;while((j=G.hands[p].findIndex(t=>t>135))>=0){G.fl[p].push(hkK(G.hands[p].splice(j,1)[0]));G.hands[p].push(w.pop())}}
    const a=G.easy&&hkAway(hkCnt(G.hands[0]),0);if(!G.easy||a==2&&hkCnt(G.hands[0]).slice(27).some(n=>n==1))break} // the practice hand: a good start for the first player, with an easy tile to throw
  G.hand++;G.ev.push({k:'deal'});hkDraw(G,G.dealer,now)}
function hkDraw(G,p,now,back){let t;G.turn=p;G.cl=null;G.said={};G.rob=null;G.v++;if(!back)G.kd=0;
  for(;;){if(!G.wall.length)return hkEnd(G,-1,now);t=back?G.wall.pop():G.wall.shift();if(t<136)break;G.fl[p].push(hkK(t));G.ev.push({k:'flower',p,t:hkK(t)});back=1}
  G.hands[p].push(t);G.drawn=t;G.step='turn';G.ev.push({k:'draw',p});hkClock(G,now,HK.turn)}
const hkM=(G,p)=>G.melds[p].length;
/* what the player whose turn it is could do besides throwing: [win, kinds to kong] */
function hkOwn(G,p){if(G.step!='turn'||G.turn!=p||G.drawn==null)return{win:false,kong:[]};const c=hkCnt(G.hands[p]);return{win:hkIsWin(c,hkM(G,p)),kong:G.wall.length?c.map((n,k)=>n==4||n&&G.melds[p].some(m=>m.k=='pung'&&hkK(m.t[0])==k)?k:-1).filter(k=>k>=0):[]}}
/* what each of the others could do with a tile that was just thrown */
function hkClaims(G,p,t,rob){const o={},k=hkK(t);for(let i=1;i<4;i++){const q=(p+i)%4,c=hkCnt(G.hands[q]),r={};c[k]++;if(hkIsWin(c,hkM(G,q)))r.win=1;c[k]--;
    if(!rob&&G.wall.length){if(c[k]>1)r.pung=1;if(c[k]==3)r.kong=1;if(i==1&&k<27){const l=[k-2,k-1,k].filter(a=>a>=0&&hkSuit(a)==hkSuit(k)&&a%9<7&&[a,a+1,a+2].every(x=>x==k||c[x]));if(l.length)r.chow=l}}
    if(Object.keys(r).length)o[q]=r}return Object.keys(o).length?o:null}
const hkSay=(G,p,x,now)=>{G.say={p,x,t:now};G.log.unshift({p,x,t:now});G.log=G.log.slice(0,4)};
function hkThrow(G,p,t,now){const h=G.hands[p];h.splice(h.indexOf(t),1);G.disc[p].push(t);G.last={p,t};G.drawn=null;G.kd=0;G.v++;G.said={};G.ev.push({k:'out',p,t:hkK(t)});G.cl=hkClaims(G,p,t);if(G.cl){G.step='claim';hkClock(G,now,HK.claim)}else{G.step='gap';G.at=now}}
const hkTake=(G,p,k,n)=>{const h=G.hands[p],o=[];for(let i=0;i<n;i++)o.push(h.splice(h.findIndex(t=>hkK(t)==k),1)[0]);return o};
/* the claims, once nobody who hasn't answered could still beat the best one: a win, then a pung or kong, then a run. Two who could win: whoever plays sooner */
function hkSettle(G,now){const L=G.last,f=G.rob?G.rob.p:L.p,rank=(q,a)=>a=='win'?30-(q-f+4)%4:a=='chow'?10:a=='pass'?0:20,top=o=>o.win?'win':o.pung?'pung':'chow';let b=null,wait=-1;
  for(const q in G.cl){const s=G.said[q];if(s){const r=rank(+q,s[0]);if(r&&(!b||r>b.r))b={q:+q,a:s[0],v:s[1],r}}else wait=Math.max(wait,rank(+q,top(G.cl[q])))}
  if(wait>(b?b.r:-1))return false;G.v++;
  if(!b){if(G.rob){const r=G.rob;hkAddKong(G,r.p,r.t,now)}else{G.step='gap';G.at=now-HK.gap*.6;G.cl=null}return true}
  const {q,a}=b,t=G.rob?G.rob.t:L.t,k=hkK(t);
  if(a=='win'){if(!G.rob)G.disc[f].pop();else{const h=G.hands[f];h.splice(h.indexOf(t),1)}G.hands[q].push(t);hkEnd(G,q,now,f);return true}
  G.disc[f].pop();const mine=a=='chow'?[b.v,b.v+1,b.v+2].filter(x=>x!=k).flatMap(x=>hkTake(G,q,x,1)):hkTake(G,q,k,a=='pung'?2:3);G.melds[q].push({k:a,t:a=='chow'?[...mine,t].sort((x,y)=>x-y):[...mine,t],from:f});
  G.last=null;G.ev.push({k:'claim',p:q,a});hkSay(G,q,a=='chow'?'Chow!':a=='pung'?'Pung!':'Kong!',now);G.cl=null;G.said={};
  if(a=='kong'){G.kd=1;hkDraw(G,q,now,1)}else{G.turn=q;G.drawn=null;G.step='turn';hkClock(G,now,HK.turn)}return true}
function hkAddKong(G,p,t,now){hkTake(G,p,hkK(t),1);const m=G.melds[p].find(m=>m.k=='pung'&&hkK(m.t[0])==hkK(t));m.k='kong';m.t.push(t);G.rob=null;G.ev.push({k:'claim',p,a:'kong'});G.kd=1;hkDraw(G,p,now,1)}
function hkAct(G,p,a,v,now){if(!(p>=0&&p<4))return false;
  if(a=='deal'){if(G.phase!='done'||now-G.at<800)return false;hkNext(G,now);return true}
  if(G.phase!='play')return false;
  if(G.step=='turn'&&G.turn==p){const o=hkOwn(G,p);
    if(a=='win'&&o.win){hkEnd(G,p,now);return true}
    if(a=='kong'&&o.kong.includes(+v)){const k=+v;G.v++;if(hkCnt(G.hands[p])[k]==4){G.melds[p].push({k:'ckong',t:hkTake(G,p,k,4),from:p});hkSay(G,p,'Kong!',now);G.ev.push({k:'claim',p,a:'kong'});G.kd=1;hkDraw(G,p,now,1);return true}
      const t=G.hands[p].find(x=>hkK(x)==k),cl=hkClaims(G,p,t,1);hkSay(G,p,'Kong!',now);if(cl){G.rob={p,t};G.cl=cl;G.said={};G.step='claim';hkClock(G,now,HK.claim)}else hkAddKong(G,p,t,now);return true}
    if(a=='out'&&G.hands[p].includes(+v)){hkThrow(G,p,+v,now);return true}return false}
  if(G.step=='claim'&&G.cl[p]&&!G.said[p]){const o=G.cl[p];if(a=='pass'||a=='win'&&o.win||a=='pung'&&o.pung||a=='kong'&&o.kong||a=='chow'&&o.chow&&o.chow.includes(+v)){G.said[p]=[a,+v||0];G.v++;hkSettle(G,now);return true}}
  return false}
/* time going by: the next draw, and playing for somebody who's gone or out of time */
function hkStep(G,now){if(G.phase=='done'){if(G.end&&now>=G.end){hkNext(G,now);return true}return false}if(G.phase!='play')return false;
  if(G.step=='gap'){if(now-G.at<HK.gap)return false;hkDraw(G,(G.last.p+1)%4,now);return true}
  const late=G.end&&now>=G.end,gone=p=>G.away[p]&&now-G.at>3500;
  if(G.step=='turn'){if(!late&&!gone(G.turn))return false;const o=hkOwn(G,G.turn);if(o.win)hkEnd(G,G.turn,now);else hkThrow(G,G.turn,late&&G.drawn!=null?G.drawn:hkPick(G,G.turn,2).t,now);return true}
  let ch=false;for(const q in G.cl)if(!G.said[q]&&(late||gone(+q))){G.said[q]=[G.cl[q].win?'win':'pass',0];ch=true}if(ch)hkSettle(G,now);return ch}
function hkEnd(G,w,now,from){const d=[0,0,0,0];let r={w:-1,pay:d};G.v++;
  if(w>=0){const s=hkScore({c:hkCnt(G.hands[w]),melds:G.melds[w],fl:G.fl[w],wind:hkWindOf(G,w),round:G.round,self:from==null,last:!G.wall.length,kong:from==null&&G.kd,rob:!!G.rob}),b=HK_BASE[s.f];for(let p=0;p<4;p++)if(p!=w){d[p]=-b*(from==null||from==p?2:1);d[w]-=d[p]}
    G.won[w]++;r={w,from:from==null?-1:from,b,pay:d,s,t:G.hands[w][G.hands[w].length-1]};d.forEach((x,p)=>G.score[p]+=x);hkSay(G,w,'Mahjong!',now)}
  Object.assign(G,{res:r,cl:null,step:'',drawn:null});
  // the dealer keeps the deal after winning, or when nobody won
  const stay=w<0||w==G.dealer,nd=stay?G.dealer:(G.dealer+1)%4,nr=!stay&&nd==G.first?G.round+1:G.round;r.next=[nd,nr,stay?1:0];
  G.phase=G.len=='one'||nr>=(G.len=='full'?4:1)?'over':'done';hkClock(G,now,HK.done);G.ev.push({k:G.phase,w})}
function hkNext(G,now){const [d,r,s]=G.res.next;G.dealer=d;G.round=r;G.rep=s?G.rep+1:0;hkDeal(G,now)}

/* ---- the computer players, and the coach, who thinks the way they do ---- */
function hkSeen(G,p){const c=hkCnt(G.hands[p]);for(let q=0;q<4;q++){for(const t of G.disc[q])c[hkK(t)]++;for(const m of G.melds[q])if(m.k!='ckong'||q==p)for(const t of m.t)c[hkK(t)]++}return c}
/* how many tiles, of those not seen, would bring this hand closer */
function hkGood(c,m,seen,a=hkAway(c,m)){let n=0;const l=[];for(let k=0;k<34;k++){if(c[k]>3||seen[k]>3||!c[k]&&(k>26||!(k%9&&c[k-1]||k%9<8&&c[k+1]||k%9>1&&c[k-2]||k%9<7&&c[k+2]))&&a<5&&!(m==0&&hkOrph(c)==a))continue;c[k]++;if(hkAway(c,m)<a){n+=4-seen[k];l.push(k)}c[k]--}return[n,l]}
/* roughly what a hand could be worth: one suit, dragons and winds, and nothing claimed */
function hkWorth(G,p,c,melds){const su=[0,0,0];let hon=0;c.forEach((n,k)=>k<27?su[hkSuit(k)]+=n:hon+=n);melds.forEach(m=>{const k=hkK(m.t[0]);k<27?su[hkSuit(k)]+=3:hon+=3});const top=Math.max(...su),n=su[0]+su[1]+su[2]+hon;let v=0;if(top+hon>=n-2)v+=(top+hon==n?3:top+hon==n-1?1.6:.8);
  const w=27+hkWindOf(G,p),has=k=>c[k]+(melds.some(m=>hkK(m.t[0])==k&&m.k!='chow')?3:0);for(const k of [31,32,33,w,27+G.round])v+=has(k)>2?1:has(k)==2?.4:0;return v}
/* how risky a tile is to throw at somebody who looks close: nothing they threw themselves, and not much if most of its kind can be seen */
function hkRisk(G,p,k,seen){let r=0;for(let q=0;q<4;q++)if(q!=p){const near=hkM(G,q)*.22+(G.wall.length<50?.25:0)+(G.wall.length<25?.25:0);if(near<.4||G.disc[q].some(t=>hkK(t)==k))continue;r+=near*(k>26?[1,.8,.35,0][Math.min(3,seen[k]-1)]||0:k%9==0||k%9==8?.6:k%9<3||k%9>5?.85:1)}return r}
/* what to throw: {t, a: tiles away after it, n: tiles that help, l: which} */
function hkPick(G,p,lv){const h=G.hands[p],c=hkCnt(h),m=hkM(G,p),seen=hkSeen(G,p),ks=[...new Set(h.map(hkK))];let l=ks.map(k=>{c[k]--;const a=hkAway(c,m);c[k]++;return{k,a}}),b=Math.min(...l.map(x=>x.a));
  l=l.filter(x=>x.a==b);for(const x of l){c[x.k]--;const [n,g]=hkGood(c,m,seen,x.a);x.n=n;x.l=g;const lone=x.k>26?c[x.k]?0:2.5-(seen[x.k]-1)*-.3:x.k%9==0||x.k%9==8?1.2:x.k%9==1||x.k%9==7?.6:0;
    x.v=n*(b<1?1.6:.9)+(c[x.k]?0:lone);if(lv>1){x.v+=hkWorth(G,p,c,G.melds[p])*(b>2?15:8);const hot=hkRisk(G,p,x.k,seen);x.v-=hot*(b>1?20:b==1?8:2)}if(lv<2)x.v=lv?x.v*.6+Math.random()*9:Math.random()*30+(lone||0)*4;c[x.k]++}
  if(lv<2&&Math.random()<(lv?.03:.12))return{t:h[Math.floor(Math.random()*h.length)],a:b,n:0,l:[]};
  l.sort((x,y)=>y.v-x.v);const x=l[0];return Object.assign({t:h.find(t=>hkK(t)==x.k)},x)}
/* what to do about a tile somebody threw: [what, with what, tiles away before, tiles away after] */
function hkWant(G,p,lv){const o=G.cl[p];if(o.win)return['win',0,0,-1];const c=hkCnt(G.hands[p]),m=hkM(G,p),a=hkAway(c,m),k=hkK(G.last.t);let b=['pass',0,a,a],bv=0;
  const tryIt=(what,v,use)=>{for(const u of use)c[u]--;let A=99;if(what=='kong')A=hkAway(c,m+1);else for(let i=0;i<34;i++)if(c[i]){c[i]--;A=Math.min(A,hkAway(c,m+1));c[i]++}
    let g=(a-A)*10;const prize=k>30||k==27+G.round||k==27+hkWindOf(G,p);if(what!='chow'&&prize)g+=6;if(lv>1){const all=c.slice();const me=G.melds[p].concat({k:what,t:what=='chow'?[v*4,v*4+4,v*4+8]:[k*4,k*4,k*4]}),w0=hkWorth(G,p,hkCnt(G.hands[p]),G.melds[p]),w1=hkWorth(G,p,all,me);g+=(w1-w0)*4}if(what=='kong')g+=A<=a?1:-20;
    for(const u of use)c[u]++;if(A>a)g=-1;if(g>bv){bv=g;b=[what,v,a,A]}};
  if(o.pung)tryIt('pung',0,[k,k]);if(o.kong)tryIt('kong',0,[k,k,k]);if(o.chow)for(const s of o.chow)tryIt('chow',s,[s,s+1,s+2].filter(x=>x!=k));
  if(lv<2&&b[0]!='pass'&&Math.random()<(lv?.2:.45))return['pass',0,a,a];return b}
function hkWantKong(G,p,lv){const o=hkOwn(G,p);for(const k of o.kong){const c=hkCnt(G.hands[p]),m=hkM(G,p),a=hkAway(c,m),n=c[k];c[k]=0;if(hkAway(c,n==4?m+1:m)<=a)return k}return null}
function hkBot(G,p,now){if(G.phase!='play')return null;const lv=G.lv[p];
  if(G.step=='turn'&&G.turn==p){const o=hkOwn(G,p),w=(G.drawn==null?1100:1000)+Math.random()*900;if(o.win)return['win',0,w];const k=lv?hkWantKong(G,p,lv):null;return k!=null?['kong',k,w]:['out',hkPick(G,p,lv).t,w]}
  if(G.step=='claim'&&G.cl[p]&&!G.said[p]){const w=hkWant(G,p,lv);return[w[0],w[1],700+Math.random()*800]}return null}
