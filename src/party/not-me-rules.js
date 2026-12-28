/* ===== Not Me!: the rules and the computer player, with no screens in here (tests/not-me.js plays them) =====
   25 suspects in a police lineup, new every game. Everybody has been given one of them, and hunts the suspect of the next player around the table (with two players, each other's).
   Every round everybody does the same thing at once: spin for a word (or three colors), attach it to something people wear, and hear "That's me" or "Not me!". Or accuse somebody instead; a wrong one costs the round.
   Words are only ones the picture settles by itself, so nobody can argue about an answer.
   A suspect is a list, so it stays small on its way to the phones: see NM_P for what each place is ---------- */
const NM_COL=[['red','#d8322f'],['blue','#2f6fd6'],['green','#2f9a48'],['yellow','#f2c91f'],['purple','#8a4bc4'],['white','#ffffff']],NM_SKIN=['#f3c9a5','#d99f73','#a86a42','#754527'],NM_LV=['Easy','Medium','Hard'],NM_CNT=25,NM_TIME=75000;
const NM_P={hat:{c:0,s:1,p:2},hair:{c:4,l:5},glasses:{c:6,s:7},nose:{s:8},ears:{s:9},beard:{l:10},shirt:{c:11,p:12},tie:{c:13,l:14,p:15}}; // 3: which hat, 16: skin, 17: mouth, 18: name. -1 for a color (or a beard's length) means they don't have one
const NM_WORD={striped:['p',0,['hat','shirt','tie']],dotted:['p',1,['hat','shirt','tie']],plain:['p',2,['hat','shirt','tie']],big:['s',1,['hat','glasses','nose','ears']],small:['s',0,['hat','glasses','nose','ears']],long:['l',1,['hair','tie','beard']],short:['l',0,['hair','tie','beard']]},NM_WEAR=['hat','hair','glasses','shirt','tie'];
const NM_HE='Gus Otis Earl Walt Hank Rex Lou Bart Moe Ned Vic Abe Clem Sid Hal Burt'.split(' '),NM_SHE='Mabel Pearl Dot Fern Opal Trudy Inez Peg Wilma Greta Flo Hazel Bea Edna Sal Joan'.split(' ');
const NM_CRIME=['Who stole the casserole?','Who ate the last donut?','Who swiped the garden gnome?','Who let the goats out?','Who took the good parking spot?','Who ate the wedding cake?','Who shaved the neighbor’s hedge?','Who took all the bingo prizes?','Who put a fish in the mailbox?','Who switched the salt and the sugar?','Who drank Grandma’s root beer?','Who rang every doorbell on the street?','Who painted the cow blue?','Who stole second base?','Who put the canoe on the roof?'];
const nmR=n=>Math.floor(Math.random()*n),nmMix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=nmR(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const nmHas=(s,k)=>{const p=NM_P[k];return s[p.c??p.l??p.s]>=0};
/* does a suspect fit a question? sp: {w: a word} or {c: three colors}, k: what it's attached to */
function nmFit(s,sp,k){if(!nmHas(s,k))return false;const p=NM_P[k];return sp.w?s[p[NM_WORD[sp.w][0]]]==NM_WORD[sp.w][1]:sp.c.includes(s[p.c])}
const nmOn=sp=>sp.w?NM_WORD[sp.w][2]:NM_WEAR,nmSay=sp=>sp.w||sp.c.map(i=>NM_COL[i][0]).join(', ').replace(/, (\w+)$/,' or $1'),nmAsk=q=>{const s=`${nmSay(q.sp)} ${q.k}?`;return s[0].toUpperCase()+s.slice(1)};
const nmSpin=()=>Math.random()<.45?{c:nmMix([0,1,2,3,4,5]).slice(0,3).sort((a,b)=>a-b)}:{w:Object.keys(NM_WORD)[nmR(7)]};
function nmLineup(){for(;;){const he=nmMix(NM_HE),she=nmMix(NM_SHE),L=[];while(L.length<NM_CNT){const tie=Math.random()<.6,hat=Math.random()<.75,beard=he.length&&Math.random()<.5?tie?0:Math.random()<.75?1:0:-1;
    L.push([hat?nmR(6):-1,nmR(2),nmR(3),nmR(3),nmR(6),nmR(2),Math.random()<.55?nmR(6):-1,nmR(2),nmR(2),nmR(2),beard,nmR(6),nmR(3),tie?nmR(6):-1,nmR(2),nmR(3),nmR(4),nmR(2),beard>=0||!she.length?he.pop():she.pop()])}
    if(new Set(L.map(s=>s.slice(0,16).join())).size==NM_CNT)return nmMix(L)}}
/* p: everybody at the table. me: who they are (a place in L), out: who they've crossed out, st: spin pick mark done, q: everything they've asked, was: the last round's question */
function nmNew(names,ids,now,o={}){const L=nmLineup(),who=nmMix([...Array(NM_CNT).keys()]);
  const G={names,ids,L,crime:NM_CRIME[nmR(NM_CRIME.length)],auto:!!o.auto,free:!!o.free,kid:!!o.kid,lv:o.lv||[],p:names.map((n,i)=>({me:who[i],out:[],st:'spin',sp:null,q:[],was:null,acc:0,got:0,bad:0})),round:0,ph:'play',score:names.map(()=>0),ev:[],end:0,dur:0};nmRound(G,now);return G}
const nmPrey=(G,i)=>(i+1)%G.p.length,nmHunter=(G,i)=>(i+G.p.length-1)%G.p.length;
function nmRound(G,now){G.round++;G.at=now;G.dur=NM_TIME*(G.kid?1.5:1);G.end=G.free?0:now+G.dur;for(const p of G.p){p.was=p.now||null;p.now=null;p.st='spin';p.sp=null;p.acc=0}}
/* the suspects it could still be, going by the answers */
const nmCould=(G,i)=>{const p=G.p[i];return G.L.map((s,j)=>j).filter(j=>j!=p.me&&!p.no?.includes(j)&&p.q.every(q=>nmFit(G.L[j],q.sp,q.k)==q.y))};
function nmAct(G,i,a,v,now){const p=G.p[i];if(!p||G.ph!='play')return;
  if(a=='x'){v=+v;if(!(v>=0&&v<NM_CNT)||v==p.me)return;if(p.acc)return nmAccuse(G,i,v,now);p.out=p.out.includes(v)?p.out.filter(x=>x!=v):[...p.out,v];return}
  if(a=='acc'&&(p.st=='spin'||p.st=='pick')){p.acc=p.acc?0:1;return}
  if(a=='spin'&&p.st=='spin'){p.sp=nmSpin();p.st='pick';p.acc=0;G.ev.push({k:'spin',by:i});return}
  if(a=='put'&&p.st=='pick'&&nmOn(p.sp).includes(v)){const y=nmFit(G.L[G.p[nmPrey(G,i)].me],p.sp,v),q={sp:p.sp,k:v,y};p.q.push(q);p.now=q;p.st='mark';p.acc=0;G.ev.push({k:y?'yes':'no',by:i});if(G.auto)nmCross(G,i);if(G.auto&&!G.free)p.st='done';return nmStep(G,now)}
  if(a=='cross'&&p.st=='mark'){nmCross(G,i);p.st='done';return nmStep(G,now)}
  if(a=='done'&&p.st=='mark'){p.st='done';return nmStep(G,now)}}
function nmCross(G,i){const p=G.p[i],q=p.q[p.q.length-1];G.L.forEach((s,j)=>{if(j!=p.me&&nmFit(s,q.sp,q.k)!=q.y&&!p.out.includes(j))p.out.push(j)})}
function nmAccuse(G,i,v,now){const p=G.p[i],ok=v==G.p[nmPrey(G,i)].me;p.acc=0;p.sp=null;p.now={a:v,y:ok};p.st='done';if(ok)p.got=1;else{p.bad++;p.no=[...(p.no||[]),v];if(!p.out.includes(v))p.out.push(v)}G.ev.push({k:ok?'got':'wrong',by:i});nmStep(G,now)}
/* moves things along; true when something changed. The round somebody's caught in is played out, so two people can tie */
function nmStep(G,now){if(G.ph!='play')return false;let ch=false;G.p.forEach((p,i)=>{if(p.st!='done'&&(G.end&&now>=G.end||G.away&&G.away[i]&&now-G.at>4000)){p.st='done';p.sp=null;ch=true}});if(G.p.some(p=>p.st!='done'))return ch;
  G.score=G.p.map(p=>p.got);if(G.p.some(p=>p.got)){G.ph='over';G.end=0;G.ev.push({k:'over'})}else{nmRound(G,now);G.ev.push({k:'round'})}return true}
/* what the computer in chair i does now: [what, with what, how long it thinks] */
function nmBot(G,i){const p=G.p[i],lv=G.lv[i]??1;if(G.ph!='play'||p.st=='done')return null;const l=nmCould(G,i);
  if(p.acc)return['x',l[nmR(l.length)],900];if(p.st=='spin')return l.length==1&&(lv||p.lag)?['acc',0,900]:(p.lag=l.length==1,['spin',0,700+nmR(700)]);
  if(p.st=='pick'){const o=nmOn(p.sp).map(k=>[Math.abs(l.filter(j=>nmFit(G.L[j],p.sp,k)).length-l.length/2)+Math.random()*[99,3.5,.3][lv],k]).sort((a,b)=>a[0]-b[0]);return['put',o[0][1],900+nmR(1300)]}
  return['cross',0,500]}
