/* ===== Price Check: the rules and the computer players, with no screens in it =====
   A round: everybody bids on one thing (bid, bidshow), and the closest without going over goes up on stage. Some stage games take the closest two or three. Everybody else says who they think will win (intro), then it's played (play, result).
   After G.n rounds everybody spins the big wheel (wheel, wheelshow), and the two highest play the bonus round for a cart each (case, caseshow). The most money wins.
   G.score is everybody's money. G.S is the stage game: g which one (PRC_G), who's up there, cur whose turn, st ask or anim (until: when the moving picture is done). Prices are played to the nearest dollar.
   G.tok changes whenever there's something new to answer. G.cue is the latest thing to hear: [number, name, detail] ---------- */
const PRC_LEN=[['2','2'],['3','3'],['4','4'],['6','6']],PRC_LV=[['0','Easy'],['1','Normal'],['2','Hard']],PRC_T={bid:30,intro:12,turn:30,spin:15,cart:50,show:14},PRC_WH=[100,5,90,25,70,45,10,65,30,85,40,95,50,75,20,80,35,60,15,55];
const prcR=i=>Math.max(1,Math.round(PRC_DATA[i][2])),prcUSD=v=>'$'+(v%1?v.toFixed(2):Math.round(v).toLocaleString('en-US')),prcC=v=>'$'+(v/100).toFixed(2),prcRnd=n=>Math.floor(Math.random()*n),prcMix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=prcRnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},prcTot=w=>w.reduce((a,b)=>a+b,0);
function prcNew(names,ids,now,o={}){const G={names,ids,bots:names.map((_,i)=>(o.bots||[])[i]?1:0),score:names.map(()=>0),n:+o.n||3,lv:o.lv??1,kid:o.kid?1:0,free:o.free?1:0,r:0,used:[],old:o.used||[],seen:o.seen||[],gs:[],deck:[],last:[],away:names.map(()=>0),tok:0,cue:[0,''],ph:'',end:0,dur:0,at:now};prcCue(G,'theme');prcBidUp(G,now);return G}
const prcCue=(G,k,x)=>{G.cue=[G.cue[0]+1,k,x]};
const prcEnd=(G,s,now,always)=>{const ms=s*1000*(G.kid?1.5:1);G.dur=ms;G.end=G.free&&!always?0:now+ms;G.at=now;G.tok++};
/* n things between two prices that haven't come up. ok: something more they have to be */
function prcPick(G,n,lo,hi,ok){const all=prcMix(PRC_DATA.map((_,i)=>i).filter(i=>prcR(i)>=lo&&prcR(i)<=hi)),un=all.filter(i=>!G.used.includes(i)),fr=un.filter(i=>!G.old.includes(i)),pool=fr.length>n+6?fr:un.length>n+2?un:all;let l=null;for(let t=0;t<500&&!l;t++){const p=prcMix(pool).slice(0,n);if(!ok||ok(p))l=p}l=l||pool.slice(0,n);G.used.push(...l.filter(i=>!G.used.includes(i)));return l}
const prcApart=k=>l=>{const s=l.map(prcR).sort((a,b)=>a-b);return s.every((v,i)=>!i||v>=s[i-1]*k&&v>s[i-1])};
/* what somebody typed as a price: 12, $12.99, 1,200 or twelve */
function prcRead(s){const t=String(s??'').replace(/[$,\s]/g,'');if(/^\d*\.?\d+$|^\d+\.$/.test(t))return Math.min(99999,Math.round(+t));const n=dtNum(String(s||'').replace(/dollars?|bucks?/gi,' ')).replace(/[$,\s]/g,'');return/^\d+(\.\d+)?$/.test(n)?Math.min(99999,Math.round(+n)):null}

/* ---- the bid ---- */
function prcBidUp(G,now){G.S=null;G.ph='bid';G.it=prcPick(G,1,3,700)[0];G.ans=G.names.map(()=>null);
  // whoever was just on stage sits one out, as long as three are left to bid
  G.sit=G.names.length-G.last.length>=3?G.last.slice():[];prcEnd(G,PRC_T.bid,now)}
function prcBidOver(G,now){const p=prcR(G.it),l=G.ans.map((a,i)=>a!=null?i:-1).filter(i=>i>=0);G.rank=l.sort((a,b)=>(G.ans[a]>p)-(G.ans[b]>p)||Math.abs(p-G.ans[a])-Math.abs(p-G.ans[b])||(G.first||[]).indexOf(a)-(G.first||[]).indexOf(b));
  if(!l.length){G.rank=G.names.map((_,i)=>i).filter(i=>!G.sit.includes(i)&&!G.away[i]);if(!G.rank.length)G.rank=[0]}else{const w=G.rank[0];G.bidWin=G.ans[w]==p?1500:500;G.score[w]+=G.bidWin}G.none=l.length?0:1;
  const g=prcGame(G);G.gs.push(g);G.S={g,who:G.rank.slice(0,PRC_G[g].np[1])};if(G.S.who.length<PRC_G[g].np[0])G.S.who=[...G.S.who,...prcMix(G.names.map((_,i)=>i).filter(i=>!G.S.who.includes(i)))].slice(0,PRC_G[g].np[0]);
  G.ph='bidshow';prcCue(G,'up',l.length&&G.ans[G.rank[0]]==p?1:0);prcEnd(G,PRC_T.show,now)}
/* which stage game: every one before any comes back, the ones not played lately first, and about one in three is for two or three players */
function prcGame(G){if(!G.deck.length){const K=Object.keys(PRC_G),old=l=>l.sort((a,b)=>G.seen.indexOf(b)-G.seen.indexOf(a)),one=old(prcMix(K.filter(k=>PRC_G[k].np[1]==1))),duo=old(prcMix(K.filter(k=>PRC_G[k].np[1]>1))),l=[];let next=1+prcRnd(2);while(one.length||duo.length){if(duo.length&&(l.length==next||!one.length)){l.push(duo.pop());next+=3}else l.push(one.pop())}G.deck=l}return G.deck.shift()}
function prcIntro(G,now){const S=G.S;G.ph='intro';S.ready=[];S.say=G.names.map(()=>null);S.cur=S.who[0];S.st='intro';S.win={};S.k=0;PRC_G[S.g].make(G,S);prcCue(G,'intro',S.g);prcEnd(G,PRC_T.intro,now)}

/* ---- the stage. ask: waiting for somebody (S.cur, or anybody up there when it's null). anim: something is moving, and then PRC_G[g].after says what's next ---- */
const prcAsk=(G,now,s=PRC_T.turn,always)=>{G.S.st='ask';prcEnd(G,s,now,always)},prcAnim=(G,ms,now)=>{G.S.st='anim';G.S.until=now+ms;G.end=0;G.tok++};
function prcDone(G,now,win,msg){const S=G.S;S.win=win;S.msg=msg;for(const p in win)G.score[p]+=win[p];const ok=p=>(win[p]||0)>0&&win[p]>=(S.g=='drop'?1000:PRC_G[S.g].min||0);S.good=S.who.length>1?S.who.filter(ok):ok(S.who[0])?[S.who[0]]:[];
  S.tip=[];S.say.forEach((x,i)=>{if(x!=null&&(S.who.length>1?S.good.includes(+x):(S.good.length>0)==(x=='1'))){S.tip.push(i);G.score[i]+=250}});G.last=S.who.slice();G.ph='result';prcCue(G,S.good.length?'win':'lose',Math.max(0,...Object.values(win)));prcEnd(G,PRC_T.show,now)}
const PRC_SLOT=[100,500,1000,0,10000,0,1000,500,100],PRC_HOLES=[10000,5000,5000,2500,2500,2500,2500,...Array(8).fill(1000),...Array(10).fill(500),...Array(8).fill(250),...Array(7).fill(100)];
const prcNum=x=>x==null||x===''?null:prcRead(x),prcFake=p=>{const f=Math.random()<.5?1.35+Math.random()*.45:.52+Math.random()*.2;return Math.max(1,Math.round(p*f)==p?p+3:Math.round(p*f))},prcTurn=S=>{S.cur=S.who[(S.who.indexOf(S.cur)+1)%S.who.length]};
/* the greens for One Good Putt are Mini Golf holes (src/games/arcade/golf-rules.js), and the ball rolls by the same rules. A better line-up tees off closer. prcRoll plays a putt out: where the ball is every 1/20 of a second, when it hits something, and whether it goes in */
const PRC_TEE=[24.5,22,18.5,13.5,10],PRC_GREEN=[{mill:[[10,15.4,2.9,2,1]]},{bump:[[8.3,14.6,.8],[12.6,12.2,.8],[6,17.6,.8]]},{slide:[[10,15.7,3.6,1.3,3.8,3.6]]},{hill:[[4,14.6,12,2.6,0,11]],sand:[[5.6,9.3,1.6,2.3],[14.4,9.3,1.6,2.3]]},{sand:[[10,14.6,2.2,.8]],bump:[[6.2,18,1],[13.8,18,1]]}];
function prcGreen(k,ok){const id='prc'+k+'_'+ok;if(!GF[id])GF[id]=Object.assign({n:'Price Check '+id,par:3,cup:[10,6],out:gfBox(4,3,16,27)},PRC_GREEN[k],{tee:[10,PRC_TEE[ok]]});return id}
const prcHoleOf=id=>{const [k,ok]=id.slice(3).split('_');return prcGreen(+k,+ok)};
function prcRoll(id,a,f,t){const B={};gfHole(B,prcHoleOf(id));B.t=t;gfHit(B,a,f);B.ev=[];const path=[[B.x,B.y]],hits=[];let n=0;while(B.st=='roll'&&n<900){gfStep(B,1/80);n++;for(const e of B.ev.splice(0))if(e[0]=='bounce'&&hits.length<9)hits.push(+(n/80).toFixed(2));if(n%4==0||B.st!='roll')path.push([+B.x.toFixed(2),+B.y.toFixed(2)])}return{path,hits,in:B.st=='in'?1:0,sec:+(n/80).toFixed(2)}}
/* a computer finds a putt that would go in, and then its hands shake */
function prcAim(id,lv,t=2.6){const h=GF[prcHoleOf(id)],b=Math.atan2(h.cup[1]-h.tee[1],h.cup[0]-h.tee[0]);let g=[b,.6];for(let i=0;i<70;i++){const a=b+(i<8?0:(Math.random()-.5)*(i<40?.5:1.6)),f=i<8?.35+i*.07:.3+Math.random()*.55;if(prcRoll(id,a,f,t).in){g=[a,f];break}}const z=()=>Math.random()+Math.random()-1,k=[.12,.08,.05][lv];return[+(g[0]+z()*k).toFixed(4),+Math.max(.08,Math.min(1,g[1]*(1+z()*k*1.4))).toFixed(3),+t.toFixed(2)]}
const PRC_G={
  drop:{n:'Chip Drop',ic:'🟡',np:[1,1],top:'$10,000 a chip',how:'Pick the right price to earn chips. Then drop them through the pegs.',
    make(G,S){S.q=prcPick(G,4,5,110).map(i=>{const p=prcR(i),f=prcFake(p);return{i,l:[p,f].sort((a,b)=>a-b)}});S.chips=1;S.won=[];S.dn=0},go(G,S,now){prcAsk(G,now)},
    act(G,S,p,x,now){if(S.k<4){if(x!=='0'&&x!=='1')return false;const q=S.q[S.k];S.pk=+x;S.ok=q.l[+x]==prcR(q.i)?1:0;S.chips+=S.ok;prcCue(G,S.ok?'ding':'buzz');prcAnim(G,2000,now);return true}
      const s=+x;if(!(s>=0&&s<9))return false;let c=s*2;const l=[c];for(let i=0;i<12;i++){c+=c==0?1:c==16?-1:Math.random()<.5?1:-1;l.push(c)}S.path=l;S.dn++;S.chips--;S.won.push(PRC_SLOT[c/2]);prcCue(G,'drop',PRC_SLOT[c/2]);prcAnim(G,4300,now);return true},
    after(G,S,now){if(S.k<4){S.k++;S.pk=null;return prcAsk(G,now)}if(S.chips>0)return prcAsk(G,now);const t=prcTot(S.won);prcDone(G,now,{[S.cur]:t},`${S.won.length} chip${S.won.length>1?'s':''}: ${prcUSD(t)}`)},
    bot(G,S,p){if(S.k<4){const q=S.q[S.k],f=prcFeel(G,p,q.i);return[Math.abs(Math.log(f/q.l[0]))<Math.abs(Math.log(f/q.l[1]))?'0':'1']}return[String(2+prcRnd(5))]}},
  climb:{n:'Billy the Climber',ic:'🐐',np:[1,1],top:'$7,500',how:'Price three things. Billy climbs a step for every dollar you’re off. 25 steps, and then it’s a cliff.',
    make(G,S){S.q=prcPick(G,3,7,48);S.pos=0;S.seen=[]},go(G,S,now){prcAsk(G,now)},num:1,
    act(G,S,p,x,now){const v=prcNum(x);if(v==null)return false;const real=prcR(S.q[S.k]),d=Math.abs(v-real),n=Math.min(d,26-S.pos);S.from=S.pos;S.pos=Math.min(26,S.pos+d);S.seen.push([v,real]);S.sec=n*.24;prcCue(G,d?'climb':'exact',[n,S.pos>25?1:0]);prcAnim(G,S.sec*1000+(S.pos>25?2300:1500),now);return true},
    after(G,S,now){if(S.pos>25)return prcDone(G,now,{},'Billy went over the cliff');if(++S.k>2)return prcDone(G,now,{[S.cur]:7500},S.pos==25?'Right on the edge!':`Billy stopped at ${S.pos}`);prcAsk(G,now)},
    bot(G,S,p){return[String(prcNice(prcFeel(G,p,S.q[S.k])))]}},
  putt:{n:'One Good Putt',ic:'⛳',np:[1,1],top:'$6,000',how:'Line up four things from cheapest to priciest. The more you get right in a row, the closer you putt from. Then sink it in one.',
    make(G,S){S.q=prcPick(G,4,3,90,prcApart(1.25));S.ord=[0,1,2,3].sort((a,b)=>prcR(S.q[a])-prcR(S.q[b]));S.l=[];S.ok=null;S.try=0;S.gr=prcRnd(PRC_GREEN.length)},go(G,S,now){prcAsk(G,now,40)},
    act(G,S,p,x,now){if(S.ok==null){const j=+x;if(!(j>=0&&j<4))return false;const at=S.l.indexOf(j);if(at>=0){S.l.splice(at);G.tok++;return true}S.l.push(j);if(S.l.length==3)S.l.push([0,1,2,3].find(n=>!S.l.includes(n)));if(S.l.length<4){prcCue(G,'tap');G.tok++;return true}
        S.ok=0;while(S.ok<4&&S.l[S.ok]==S.ord[S.ok])S.ok++;S.h=prcGreen(S.gr,S.ok);S.rev=1;prcCue(G,'count',S.ok);prcAnim(G,1500+S.ok*600+1500,now);return true}
      const [a,f,t]=String(x).split(',').map(Number),T=(now-S.t0)/1000;if(!(Math.abs(a)<7)||!(f>0&&f<=1))return false;const u=t>=0&&Math.abs(t-T)<2.5?t:T;S.try++;S.hit=[a,f,u];const r=prcRoll(S.h,a,f,u);S.path=r.path;S.in=r.in;prcCue(G,'putt',[r.in,r.sec,r.hits]);prcAnim(G,r.sec*1000+1900,now);return true},
    after(G,S,now){if(!S.try||S.ok==4&&S.try==1&&!S.in){S.hit=S.path=null;S.bp=null;prcAsk(G,now,25);S.t0=now;return}prcDone(G,now,S.in?{[S.cur]:6000}:{},S.in?'In the hole!':'Just missed')},
    bot(G,S,p,now){if(S.ok==null){const o=[0,1,2,3].sort((a,b)=>prcFeel(G,p,S.q[a])-prcFeel(G,p,S.q[b]));return[String(o[S.l.length]),1100]}if(!S.bp)S.bp=prcAim(S.h,G.lv,Math.max(0,(now-S.t0)/1000)+2.6);return[S.bp.join(','),2600]}},
  clock:{n:'Higher, Lower!',ic:'⏱️',np:[1,1],top:'$8,000',how:'Name the exact price, to the dollar. You’ll hear “higher” or “lower”. Two things, 45 seconds.',
    make(G,S){S.q=prcPick(G,2,12,130);S.log=[]},go(G,S,now){S.lo=0;S.hi=0;prcAsk(G,now,45,1)},num:1,
    act(G,S,p,x,now){const v=prcNum(x);if(v==null)return false;const r=prcR(S.q[S.k]);S.log.push([v,v==r?0:v<r?1:-1]);if(v==r){prcCue(G,'exact');S.log=[];if(++S.k>1)prcAnim(G,900,now);else G.tok++}else{prcCue(G,v<r?'higher':'lower');G.tok++}return true},
    after(G,S,now){prcDone(G,now,{[S.cur]:8000},'Both of them, in time!')},late(G,S,now){prcDone(G,now,S.k?{[S.cur]:2000}:{},S.k?`Got one. The other was ${prcUSD(prcR(S.q[1]))}`:`Time! It was ${prcUSD(prcR(S.q[0]))}`)},
    bot(G,S,p){const a=S.log.filter(z=>z[1]>0).map(z=>z[0]),b=S.log.filter(z=>z[1]<0).map(z=>z[0]),lo=a.length?Math.max(...a)+1:1,hi=b.length?Math.min(...b)-1:0,f=Math.round(prcFeel(G,p,S.q[S.k]));return[String(!S.log.length?f:hi?Math.floor((lo+hi)/2):Math.max(lo,Math.round(lo*1.35))),[2600,2100,1600][G.lv]]}},
  slide:{n:'Price Window',ic:'🪜',np:[1,1],top:'$5,000',how:'A window slides up the prices. Stop it when you think the real price is inside.',
    make(G,S){const i=S.i=prcPick(G,1,20,450)[0],p=prcR(i),sp=Math.max(20,Math.round(p*(1.1+Math.random()*.7)));S.lo=Math.max(1,Math.round(p-sp*(.2+Math.random()*.65)));S.hi=S.lo+sp;S.w=Math.max(5,Math.round(sp*[.27,.24,.21][G.lv]))},go(G,S,now){prcAsk(G,now,13,1);G.dur=13000;G.end=now+13000;S.t0=now+1000},
    at:(S,v)=>Math.round(S.lo+v/100*(S.hi-S.lo-S.w)),
    act(G,S,p,x,now){const v=+x;if(!(v>=0&&v<=100))return false;S.v=v;const a=this.at(S,v),r=prcR(S.i);S.in=r>=a&&r<=a+S.w?1:0;prcCue(G,'stop',S.in);prcAnim(G,2600,now);return true},
    after(G,S,now){prcDone(G,now,S.in?{[S.cur]:5000}:{},`The price is ${prcUSD(prcR(S.i))}`)},late(G,S,now){this.act(G,S,S.cur,'100',now)},
    bot(G,S,p,now){const f=prcFeel(G,p,S.i),v=Math.max(3,Math.min(96,(f-S.w/2-S.lo)/(S.hi-S.lo-S.w)*100));return[String(v),Math.max(300,S.t0+v*120-now)]}},
  punch:{n:'Punch It',ic:'👊',np:[1,1],top:'$10,000',how:'Is the real price higher or lower than the tag? Every right answer is a punch at the board. Keep what you find, or give it back and punch again.',
    make(G,S){S.q=prcPick(G,4,5,120).map(i=>({i,t:prcFake(prcR(i))}));S.left=0;S.b=prcMix(PRC_HOLES);S.open=[]},go(G,S,now){prcAsk(G,now)},
    act(G,S,p,x,now){if(S.k<4){if(x!=='1'&&x!=='0')return false;const q=S.q[S.k];S.pk=+x;S.ok=(prcR(q.i)>q.t)==(x==='1')?1:0;S.left+=S.ok;prcCue(G,S.ok?'ding':'buzz');prcAnim(G,2000,now);return true}
      if(S.has!=null){if(x==='keep'){prcDone(G,now,{[S.cur]:S.has},`Kept ${prcUSD(S.has)}`);return true}if(x==='go'){S.has=null;prcCue(G,'tap');prcAsk(G,now);return true}return false}
      const h=+x;if(!(h>=0&&h<40)||S.open.includes(h))return false;S.open.push(h);S.left--;prcCue(G,'punch',S.b[h]);prcAnim(G,2000,now);return true},
    after(G,S,now){if(S.k<4){S.k++;S.pk=null;if(S.k<4||S.left)return prcAsk(G,now);return prcDone(G,now,{},'No punches this time')}S.has=S.b[S.open[S.open.length-1]];if(!S.left)return prcDone(G,now,{[S.cur]:S.has},`${prcUSD(S.has)} behind the last one`);prcAsk(G,now)},
    bot(G,S,p){if(S.k<4)return[prcFeel(G,p,S.q[S.k].i)>S.q[S.k].t?'1':'0'];if(S.has!=null)return[S.has>=1000||S.has>=500&&S.left==1?'keep':'go'];let h;do h=prcRnd(40);while(S.open.includes(h));return[String(h)]}},
  seven:{n:'Seven Bucks',ic:'💵',np:[1,1],top:'$5,000 and up',how:'You have $7. Guess the price one number at a time. Every number you’re off by costs a dollar. Have one left at the end and you win.',
    make(G,S){S.i=prcPick(G,1,110,999)[0];S.d=[...String(prcR(S.i))].map(Number);S.bk=7;S.k=1;S.g=S.g;S.gs=[null]},go(G,S,now){prcAsk(G,now)},
    act(G,S,p,x,now){const d=+x;if(!/^\d$/.test(x))return false;const off=Math.abs(d-S.d[S.k]);S.gs[S.k]=d;S.off=off;S.bk=Math.max(0,S.bk-off);prcCue(G,off==0?'exact':S.bk<1?'buzz':'pay',off);prcAnim(G,2300,now);return true},
    after(G,S,now){S.k++;if(S.bk<1){S.k=3;return prcDone(G,now,{},`It’s ${prcUSD(prcR(S.i))}, and the money’s gone`)}if(S.k<S.d.length)return prcAsk(G,now);const w=5000+(S.bk-1)*250;prcDone(G,now,{[S.cur]:w},`${prcUSD(S.bk)} left over`)},
    bot(G,S,p){const f=String(Math.round(Math.max(100,Math.min(999,prcFeel(G,p,S.i))))),near=+f[0]==S.d[0];return[near?f[S.k]:S.k==1?'5':String(4+prcRnd(3))]}},
  cart:{n:'Fill the Cart',ic:'🛒',np:[1,1],top:'$6,000',how:'Put things in the cart until the total lands between the two numbers. Go over and you lose.',
    make(G,S){S.q=prcPick(G,6,3,55,prcApart(1.08));const c=prcMix(S.q).slice(0,3).map(prcR),t=prcTot(c),w=Math.max(7,Math.round(t*[.2,.16,.12][G.lv]));S.lo=t-prcRnd(w+1);S.hi=S.lo+w;S.in=[];S.sum=0},go(G,S,now){prcAsk(G,now)},
    act(G,S,p,x,now){const j=+x;if(!(j>=0&&j<6)||S.in.includes(j))return false;S.in.push(j);S.sum+=prcR(S.q[j]);prcCue(G,S.sum>S.hi?'buzz':S.sum>=S.lo?'exact':'pay',1);prcAnim(G,1900,now);return true},
    after(G,S,now){if(S.sum>S.hi)return prcDone(G,now,{},`${prcUSD(S.sum)} is too much`);if(S.sum>=S.lo)return prcDone(G,now,{[S.cur]:6000},`${prcUSD(S.sum)} is right in there`);prcAsk(G,now)},
    bot(G,S,p){const l=S.q.map((i,j)=>[prcFeel(G,p,i),j]).filter(z=>!S.in.includes(z[1])),mid=(S.lo+S.hi)/2-S.sum;const one=l.filter(z=>Math.abs(z[0]-mid)<(S.hi-S.lo)*.6);if(one.length)return[String(one[0][1])];const low=l.filter(z=>z[0]<mid*.75).sort((a,b)=>b[0]-a[0]);return[String((low[0]||l.sort((a,b)=>a[0]-b[0])[0])[1])]}},
  war:{n:'Price War',ic:'⚔️',np:[2,2],top:'$5,000',how:'Two players take turns at one price. After every guess it’s “higher” or “lower”. The first to name it, to the dollar, wins.',
    make(G,S){S.i=prcPick(G,1,25,320)[0];S.lo=0;S.hi=0;S.log=[]},go(G,S,now){prcAsk(G,now,20)},num:1,
    act(G,S,p,x,now){const v=prcNum(x);if(v==null)return false;const r=prcR(S.i),w=v==r?0:v<r?1:-1;S.log.push([v,w,p]);if(w>0)S.lo=Math.max(S.lo,v);if(w<0)S.hi=S.hi?Math.min(S.hi,v):v;prcCue(G,w?w>0?'higher':'lower':'exact');prcAnim(G,w?1300:1600,now);return true},
    after(G,S,now){const l=S.log[S.log.length-1];if(!l[1])return prcDone(G,now,{[S.cur]:5000},`${prcUSD(l[0])}, right on the dollar`);prcTurn(S);prcAsk(G,now,20)},
    bot(G,S,p){const f=Math.round(prcFeel(G,p,S.i)),lo=S.lo+1,hi=S.hi?S.hi-1:0;let v=f;if(hi){v=f>=lo&&f<=hi&&S.log.length<3?f:Math.floor((lo+hi)/2)+(hi-lo>6?prcRnd(3)-1:0);v=Math.max(lo,Math.min(hi,v))}else if(v<lo)v=Math.round(lo*1.4)+1;return[String(Math.max(1,v))]}},
  tip:{n:'The Last Straw',ic:'🐪',np:[2,3],top:'$3,000 each',how:'Take turns putting something in one cart. Whoever pushes it over the limit is out, and the others win.',
    make(G,S){S.q=prcPick(G,9,3,48,prcApart(1.02));S.max=Math.round(prcTot(S.q.map(prcR))*(.45+Math.random()*.15)/5)*5;S.in=[];S.sum=0;S.by=[]},go(G,S,now){prcAsk(G,now,20)},
    act(G,S,p,x,now){const j=+x;if(!(j>=0&&j<9)||S.in.includes(j))return false;S.in.push(j);S.by.push(p);S.sum+=prcR(S.q[j]);prcCue(G,S.sum>S.max?'snap':'pay',1);prcAnim(G,S.sum>S.max?2500:1500,now);return true},
    after(G,S,now){if(S.sum>S.max){const w={};S.who.filter(p=>p!=S.cur).forEach(p=>w[p]=3000);return prcDone(G,now,w,`${prcUSD(S.sum)}. ${G.names[S.cur]} pushed it over`)}prcTurn(S);prcAsk(G,now,20)},
    bot(G,S,p){return[String(S.q.map((i,j)=>[prcFeel(G,p,i),j]).filter(z=>!S.in.includes(z[1])).sort((a,b)=>a[0]-b[0])[0][1])]}},
  race:{n:'Quick Pick',ic:'⚡',np:[2,3],top:'$5,000',how:'Which one costs more? First right tap gets the point, and a wrong one locks you out. First to three wins.',
    make(G,S){S.pts={};S.who.forEach(p=>S.pts[p]=0);this.nx(G,S)},nx(G,S){S.q=prcPick(G,2,3,1300,l=>prcApart(1.3)(l)&&!prcApart(6)(l));S.a=prcR(S.q[0])>prcR(S.q[1])?0:1;S.bad=[];S.got=null;S.rev=0;S.cur=null},go(G,S,now){prcAsk(G,now,12,1);S.t0=now},
    act(G,S,p,x,now){if(x!=='0'&&x!=='1'||S.bad.includes(p)||now-S.t0<500)return false;if(+x==S.a){S.pts[p]++;S.got=p;S.rev=1;prcCue(G,'ding');prcAnim(G,2300,now)}else{S.bad.push(p);prcCue(G,'buzz');if(S.who.every(q=>S.bad.includes(q))){S.rev=1;prcAnim(G,2300,now)}else G.tok++}return true},
    after(G,S,now){const w=S.who.find(p=>S.pts[p]>=3);if(w!=null)return prcDone(G,now,{[w]:5000},S.who.map(p=>`${G.names[p]} ${S.pts[p]}`).join(', '));if(++S.k>11){const m=Math.max(...Object.values(S.pts)),l=S.who.filter(p=>S.pts[p]==m),o={};l.forEach(p=>o[p]=Math.round(5000/l.length));return prcDone(G,now,m?o:{},'Out of questions')}this.nx(G,S);prcAsk(G,now,12,1);S.t0=now},
    late(G,S,now){S.rev=1;prcCue(G,'buzz');prcAnim(G,1800,now)},
    bot(G,S,p){return S.bad.includes(p)?null:[prcFeel(G,p,S.q[0])>prcFeel(G,p,S.q[1])?'0':'1',[3400,2500,1700][G.lv]+prcRnd(2600)]}}};

/* ---- the big wheel: one at a time, least money first, or all at once when there are more than six. One or two spins, closest to a dollar without going over. A tie for a place in the bonus round gets one more spin each ---- */
function prcWheel(G,now){G.ph='wheel';G.S=null;const o=G.names.map((_,i)=>i).sort((a,b)=>G.score[a]-G.score[b]);G.W={o,at:0,all:o.length>6?1:0,w:G.names.map(()=>({s:[],until:0,done:0}))};prcCue(G,'wheelup');prcEnd(G,PRC_T.spin+(G.W.all?20:4),now)}
const prcMay=(G,i)=>{const W=G.W,w=W.w[i];return!!w&&!w.done&&!w.until&&(W.all||W.o[W.at]==i)};
function prcSpin(G,i,x,now){if(!prcMay(G,i))return false;const w=G.W.w[i];if(x==='stay'){if(!w.s.length)return false;w.done=now;prcCue(G,'tap');G.tok++;return true}if(x!=='spin')return false;w.s.push(PRC_WH[prcRnd(20)]);w.until=now+4600;prcCue(G,'wheel',[i,w.s[w.s.length-1]]);G.tok++;if(!G.W.all)G.end=0;return true}
function prcWheelStep(G,now){const W=G.W;let c=false;W.w.forEach((w,i)=>{if(w.until&&now>=w.until){w.until=0;c=true;const t=prcTot(w.s);if(w.s.length>1||t>=100){w.done=now;prcCue(G,t==100?'dollar':t>100?'aww':'ding');if(t==100)G.score[i]+=1000}else if(!W.all){prcCue(G,'tap');prcEnd(G,PRC_T.spin,now)}G.tok++}});
  if(!W.all){const i=W.o[W.at],w=W.w[i];if(w&&w.done&&now-w.done>1500){W.at++;c=true;if(W.at<W.o.length)prcEnd(G,PRC_T.spin+3,now)}}
  if(W.w.every(w=>w.done&&now-w.done>1500)){prcFinal(G,now);return true}return c}
function prcFinal(G,now){const W=G.W,T=W.w.map(w=>prcTot(w.s)),val=i=>T[i]<=100?T[i]:-T[i];W.x={};let o=G.names.map((_,i)=>i).sort((a,b)=>val(b)-val(a));
  // somebody has to spin again when a tie is for first or second
  const cut=[...new Set([o[0],o[1]].filter(i=>i!=null).map(val))].map(v=>o.filter(i=>val(i)==v)).filter(l=>l.length>1);for(const l of cut){const v=prcMix(PRC_WH);l.forEach((i,k)=>W.x[i]=v[k%20])}o.sort((a,b)=>val(b)-val(a)||(W.x[b]||0)-(W.x[a]||0));G.fin=o.slice(0,2);G.ph='wheelshow';prcCue(G,'final');prcEnd(G,PRC_T.show,now)}

/* ---- the bonus round: two carts. The higher spinner sees the first and bids on it or passes it over; the other one takes what's left. Each has a car in it. Closest to their own cart without going over wins $15,000. Within $250 wins both carts, $30,000 ---- */
function prcCase(G,now){const set=()=>{const l=[...prcPick(G,1,2e4,8e4),...prcPick(G,3,40,3000,prcApart(1.05))];return{it:l,sum:prcTot(l.map(prcR))}};G.ph='case';G.C={sets:[set(),set()],s:0,who:G.fin,cur:0,own:[null,null],bid:[null,null],pass:0,rev:0,st:'ask'};prcCue(G,'case');prcEnd(G,PRC_T.cart,now)}
function prcCaseAct(G,i,a,x,now){const C=G.C,c=C.who.indexOf(i);if(C.st!='ask'||c!=C.cur)return false;if(a=='x'&&x==='pass'){if(C.s||C.pass||C.cur)return false;C.pass=1;C.cur=1;prcCue(G,'tap');prcEnd(G,PRC_T.cart,now);return true}
  const v=a=='num'?prcNum(x):null;if(v==null)return false;C.own[c]=C.s;C.bid[c]=Math.max(1,v);if(C.s){C.st='anim';C.until=now+1200;G.ph='caseshow';G.end=0;G.tok++;prcCue(G,'roll');return true}C.s=1;C.cur=1-c;prcCue(G,'case');prcEnd(G,PRC_T.cart,now);return true}
function prcCaseStep(G,now){const C=G.C;if(C.st!='anim'||now<C.until)return false;if(C.rev<2){C.rev++;prcCue(G,C.rev==1?'roll':'ding');C.until=now+3800;G.tok++;return true}
  const d=[0,1].map(k=>C.sets[C.own[k]].sum-C.bid[k]),ok=[0,1].filter(k=>d[k]>=0).sort((a,b)=>d[a]-d[b]);C.st='done';C.d=d;C.win=ok.length?ok[0]:null;if(C.win!=null){C.both=d[C.win]<=250?1:0;C.amt=C.both?30000:15000;G.score[C.who[C.win]]+=C.amt}prcCue(G,C.win!=null?'jackpot':'lose');prcEnd(G,PRC_T.show+4,now);return true}

/* ---- everything anybody can do: num is a typed price, x is a tap ---- */
function prcAct(G,i,a,x,now){x=x==null?x:String(x);
  if(a=='next'){if(now-G.at<900)return false;if(G.ph=='bidshow')prcIntro(G,now);else if(G.ph=='result'){if(++G.r>=G.n)prcWheel(G,now);else{prcBidUp(G,now);prcCue(G,'bid')}}else if(G.ph=='wheelshow')prcCase(G,now);else if(G.ph=='caseshow'&&G.C.st=='done'){G.ph='over';G.end=0;prcCue(G,'over')}else return false;return true}
  if(i<0)return false;
  if(G.ph=='bid'){if(a!='num'||G.ans[i]!=null||G.sit.includes(i))return false;const v=prcNum(x);if(v==null)return false;G.ans[i]=Math.max(1,v);(G.first=G.first||[]).push(i);prcCue(G,'in');G.hold=now;return true}
  if(G.ph=='intro'&&a=='x'){const S=G.S;if(S.who.includes(i)){if(x!=='ready'||S.ready.includes(i))return false;S.ready.push(i);return true}if(S.say[i]!=null||!(S.who.length>1?S.who.includes(+x):x==='0'||x==='1'))return false;S.say[i]=x;return true}
  if(G.ph=='play'){const S=G.S,g=PRC_G[S.g];if(S.st!='ask'||!(S.cur==null?S.who.includes(i):S.cur==i)||(a!='x'&&a!='num'))return false;return g.act(G,S,i,x,now)}
  if(G.ph=='wheel'&&a=='x')return prcSpin(G,i,x,now);if(G.ph=='case')return prcCaseAct(G,i,a,x,now);return false}
function prcStep(G,now){const late=G.end&&now>=G.end+700;
  if(G.ph=='bid'){if(late||G.ans.every((a,i)=>a!=null||G.away[i]||G.sit.includes(i))&&now-(G.hold||0)>700){G.hold=0;prcBidOver(G,now);G.first=[];return true}return false}
  if(['bidshow','result','wheelshow'].includes(G.ph)||G.ph=='caseshow'&&G.C.st=='done')return late?prcAct(G,-1,'next',null,now+1000):false;
  if(G.ph=='intro'){const S=G.S;if(late||S.who.every(p=>S.ready.includes(p)||G.away[p]||G.bots[p])&&S.say.every((s,i)=>s!=null||S.who.includes(i)||G.away[i]||G.free&&!G.bots[i]&&0)&&now-G.at>2500){G.ph='play';S.k=PRC_G[S.g].num||S.k?S.k:0;prcCue(G,'play',S.g);PRC_G[S.g].go(G,S,now);return true}return false}
  if(G.ph=='play'){const S=G.S,g=PRC_G[S.g];if(S.st=='anim'){if(now>=S.until){g.after(G,S,now);return true}return false}if(late||S.st=='ask'&&S.cur!=null&&G.away[S.cur]&&now-G.at>4000){if(g.late&&late)g.late(G,S,now);else{const b=g.bot(G,S,S.cur??S.who[0],now);if(!b||!g.act(G,S,S.cur??S.who[0],b[0],now))prcEnd(G,5,now)}return true}return false}
  if(G.ph=='wheel'){const W=G.W;let c=false;W.w.forEach((w,i)=>{if(prcMay(G,i)&&(late||G.away[i]&&now-G.at>3000)){prcSpin(G,i,w.s.length&&(late||prcTot(w.s)>50)?'stay':'spin',now);c=true}});if(late&&W.all)G.end=now+9000;return prcWheelStep(G,now)||c}
  if(G.ph=='case'){const i=G.C.who[G.C.cur];if(late||G.away[i]&&now-G.at>4000){const b=prcBot(G,i,now,1);return prcCaseAct(G,i,b[0],String(b[1]),now)}return false}
  if(G.ph=='caseshow')return prcCaseStep(G,now);return false}

/* a computer has a feel for what things cost, better on Hard. It's the same feel for the same thing all game */
function prcFeel(G,i,n){G.feel=G.feel||{};const k=i+'.'+n;if(G.feel[k]==null){let z=0;for(let j=0;j<6;j++)z+=Math.random();G.feel[k]=Math.round(PRC_DATA[n][2]*Math.exp((z-3)/.71*[.6,.38,.2][G.lv])*100)/100}return G.feel[k]}
const prcNice=v=>v<20?Math.max(1,Math.round(v)):v<100?Math.round(v/5)*5-(Math.random()<.4?1:0):v<2000?Math.round(v/10)*10-(Math.random()<.4?1:0):Math.round(v/250)*250;
/* what a computer does next: [num or x, the value, how long it thinks] */
function prcBot(G,i,now,force){const w=2300+Math.random()*4000;
  if(G.ph=='bid')return G.ans[i]!=null||G.sit.includes(i)?null:['num',prcNice(prcFeel(G,i,G.it)*.88),w];
  if(G.ph=='intro'){const S=G.S;if(S.who.includes(i))return S.ready.includes(i)?null:['x','ready',900];return S.say[i]!=null?null:['x',S.who.length>1?String(S.who[prcRnd(S.who.length)]):Math.random()<.6?'1':'0',900+Math.random()*1500]}
  if(G.ph=='play'){const S=G.S;if(S.st!='ask'||!(S.cur==null?S.who.includes(i):S.cur==i))return null;const b=PRC_G[S.g].bot(G,S,i,now);return b&&['x',b[0],b[1]??2200+Math.random()*2200]}
  if(G.ph=='wheel'){if(!prcMay(G,i))return null;const s=G.W.w[i].s;return['x',!s.length||s[0]<=[45,55,60][G.lv]?'spin':'stay',1400+Math.random()*900]}
  if(G.ph=='case'){const C=G.C;if(C.who[C.cur]!=i||C.st!='ask')return null;const t=prcTot(C.sets[C.s].it.map(n=>prcFeel(G,i,n)));if(!C.s&&!C.cur&&!C.pass&&!force&&(i*7+G.used.length)%5<2)return['x','pass',4500];return['num',prcNice(t*.9),5000+Math.random()*2500]}
  return null}
