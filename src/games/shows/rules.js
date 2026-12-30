/* ---------- The game shows: the rules, with no screens in here. The same rules run a solo game, a phones-only game and the TV (tests/shows.js plays them).
   A game G has G.k (which show), G.P (the players: {n:name, b:computer}), G.ph (where we are), G.end (when this part runs out; every part does, so nobody can hold up the game).
   gsStep(G,now) moves time along and plays for the computers; gsAct(G,seat,what,x,now) is a person doing something; gsView(G,seat) is what one person may know. ---------- */
/* o.run is one person playing for the money: a short game with no opponents, where a few mistakes end a round instead of passing the turn */
const GS={},gsEv=(G,k)=>{G.ev=[(G.ev?G.ev[0]:0)+1,k]};
function gsGo(G,ph,ms,now){if(G.kid&&ms>=8000)ms*=1.5; // a kid at the table: more time
  G.ph=ph;G.end=ms?now+ms:0;G.dur=ms||0;G.pn=(G.pn||0)+1;G.bt=G.P.map(()=>0)}
/* typing takes time: most of a second for each letter past the first twelve, so a long answer gets a longer clock, up to 25 seconds more. l is every way of saying it */
const gsMore=l=>Math.min(25000,Math.max(0,Math.max(0,...[].concat(l).map(t=>String(t||'').length))-12)*850);
/* and nobody is cut off in the middle of a word: while somebody is typing, there are always a few seconds left (up to 15 more in all) */
function gsTyping(G,p,now){const mine=['ans','face','tsolve','bsolve'].includes(G.ph)&&G.who==p||['play','steal','solve'].includes(G.ph)&&G.cur==p&&!(G.k=='survey'&&G.run)||G.ph=='fans'&&G.fp.includes(p)&&G.fa[p]==null;if(!mine||!G.end)return false;
  if(!G.ty||G.ty[0]!=G.pn)G.ty=[G.pn,15000];const add=Math.min(G.ty[1],4500-(G.end-now));if(!(add>0))return false;G.ty[1]-=add;G.end+=add}
const gsRnd=n=>Math.floor(Math.random()*n),gsMix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=gsRnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* is this answer close enough? small typing slips, extra little words, "what is", and a last name alone are all fine */
const GS_LIT=new Set('a an the some my your their his her our its of to in on at for from with and or is are was were what who whats whos where it they you i do get go have be being something someone'.split(' '));
const gsWords=s=>{const w=dtNorm(s).split(' ').filter(Boolean),k=w.filter(x=>!GS_LIT.has(x));return k.length?k:w};
/* a slip of the finger is fine, but a guess that is some other real answer isn't a slip: Ireland isn't a typo for Iceland. (Unless they sound alike: dessert, desert.) */
const GS_NAMED='Iceland Ireland Austria Australia Niger Nigeria Iran Iraq Slovakia Slovenia Mali Malawi Malta Malaysia Mauritius Mauritania Paraguay Uruguay Guinea Guyana Gambia Zambia Zimbabwe Namibia Latvia Lithuania Libya Liberia Lebanon India Indiana Indonesia Dominica Dominican Romania Armenia Albania Algeria Angola Andorra Bolivia Bosnia Botswana Bulgaria Burma Belarus Belgium Belize Benin Brunei Bahrain Bahamas Barbados Bermuda Bangladesh Cambodia Cameroon Canada Colombia Columbia Croatia Denmark Ecuador Egypt England Estonia Ethiopia Finland France Greece Greenland Grenada Granada Guatemala Haiti Honduras Hungary Israel Italy Jamaica Japan Jordan Kenya Korea Kuwait Kosovo Macedonia Moldova Monaco Mongolia Montana Montenegro Morocco Mozambique Myanmar Nepal Netherlands Nicaragua Norway Pakistan Panama Peru Poland Portugal Qatar Russia Rwanda Samoa Senegal Serbia Siberia Syria Singapore Somalia Spain Sudan Suriname Sweden Switzerland Swaziland Taiwan Tanzania Thailand Tonga Tunisia Turkey Uganda Ukraine Vatican Venezuela Vietnam Yemen Scotland Wales Arizona Arkansas Kansas Texas Virginia Georgia Carolina Dakota Alabama Alaska Florida Louisiana Nebraska Nevada Oregon Tennessee Michigan Minnesota Missouri Mississippi'.split(' ');
let gsKn=null;const gsKnown=()=>{if(gsKn)return gsKn;gsKn=new Set();const add=t=>{const w=gsWords(t);gsKn.add(w.join(''));w.forEach(x=>x.length>3&&gsKn.add(x))};GS_NAMED.forEach(add);KA_CATS.forEach(c=>c.q.forEach(q=>[...q.a,...q.w].forEach(add)));KA_FINAL.forEach(q=>[...q.a,...q.x].forEach(add));ES_DATA.forEach(q=>q.a.forEach(a=>a.t.forEach(add)));OC_DATA.forEach(q=>{q.a.forEach(a=>a.t.forEach(add));q.x.forEach(t=>t.forEach(add))});return gsKn};
const gsForm=(x,y)=>{const [a,b]=x.length<y.length?[x,y]:[y,x];return b.startsWith(a)&&/^(n|an|d|ed|r|er|ing)$/.test(b.slice(a.length))&&!(GS_NAMED.includes(x[0].toUpperCase()+x.slice(1))&&GS_NAMED.includes(y[0].toUpperCase()+y.slice(1)))}; // Africa and African are the same idea
const gsNear=(x,y)=>x==y||y.length>4&&!/\d/.test(x+y)&&dtLev(x,y)<=(y.length>8?2:1)&&!(gsKnown().has(x)&&dtKidNorm(x)!=dtKidNorm(y)&&!gsForm(x,y)),gsExact=(x,alts)=>alts.some(a=>gsWords(a).join('')==gsWords(x).join('')||gsWords(dtNum(a)).join('')==gsWords(dtNum(x)).join(''));
/* as typed, and then again with every number as digits, so seven and 7 are the same answer */
const GS_UNIT=/^(\d[\d.]*) (mile|foot|feet|inch|inche|yard|year|day|week|month|hour|minute|second|dollar|cent|percent|degree|pound|ounce|time|people|point|player|mph|gallon|card|game|state)s?$/;
function gsSame(guess,alts){const g=dtNum(guess),D=dtDig(g).split(' ');if(D[0])alts=alts.filter(a=>{const t=dtDig(dtNum(a));return !t||t.split(' ').every(n=>D.includes(n))}); // fifty-two isn't fifty
  if(gsSame1(guess,alts))return true;if(D[0]&&alts.some(a=>{const m=dtNum(a).match(GS_UNIT);return m&&m[1]==g}))return true;return alts.some(a=>{const t=dtNum(a);return dtDig(g)+dtDig(t)!=dtDig(guess)+dtDig(a)&&!!dtDig(t)&&gsSame1(g,[t],a)})}
function gsSame1(guess,alts,raw){const g=gsWords(guess);if(!g.length)return false;const gs=g.join(' ');
  return alts.some(a=>{const t=gsWords(a),ts=t.join(' ');if(!t.length)return false;if(gs==ts||g.join('')==t.join(''))return true;if(t.some(w=>w.length==1&&!g.includes(w))||raw&&t.some(w=>/^\d+(st|nd|rd|th)?$/.test(w)&&!g.includes(w)))return false; // Model A isn't Model T
    if(/^[\d ]+$/.test(ts)||ts.length<3)return g.length<4&&g.includes(ts)&&g.every(w=>w==ts||!/^\d+$/.test(w));
    const near=gsNear;if(near(g.join(''),t.join('')))return true;
    if(t.every(w=>g.some(x=>near(x,w)))&&g.length<=t.length+4)return true; // everything in the answer is in the guess
    const L=Math.max(...t.map(w=>w.length));return t.length>1&&g.every(w=>t.some(x=>near(w,x)))&&t.some(w=>w.length==L&&g.some(x=>near(x,w)))&&L>3})}
/* for the lists of what people say: other words for the same thing. Pasta sauce is spaghetti sauce, and swimming is swim */
const GS_SYN={};'spaghetti pasta|soda pop coke cola|couch sofa|tv television|car auto automobile vehicle|police cop policeman policewoman officer|trash garbage rubbish|mom mother mommy mama|dad father daddy|grandma grandmother granny|grandpa grandfather|kid child children|phone cellphone telephone smartphone iphone|purse handbag pocketbook|bike bicycle|fridge refrigerator|plane airplane aircraft|doctor physician|store shop|gift present|photo picture pic photograph|pant trouser|taxi cab|commercial ad advertisement|lawyer attorney|coat jacket|cup mug glass|money cash|rug carpet|bathroom restroom washroom toilet|bunny rabbit|movie film|bucket pail|faucet tap spigot|vomit puke barf|pee urinate|poop poo|sick ill|mad angry|scared afraid|oven stove|job work|exercise workout|dinner supper|bug insect|rock stone|shell seashell|wood forest|highway freeway interstate|road street|stair step|lamp light|hat cap|friend buddy pal|house home|vacation holiday trip|hamburger burger|donut doughnut|glove mitten|tub bathtub|buy purchase|yell scream shout holler|talk chat speak|clean tidy|cry weep|run jog|lawn grass yard|dog puppy pup|cat kitten kitty|pig hog|boat ship|sleep nap|pistol gun|luggage suitcase|sneaker shoe|firefighter fireman|mailman mail postman|spouse wife husband|tale story|jelly jam|flashlight torch|pajama pj|homework schoolwork|mayo mayonnaise|vet veterinarian|sauce gravy|book novel|supermarket grocery|dentist orthodontist|rooster chicken hen|pill medicine medication|beer alcohol|snack munchie|ache pain|present gift|stream creek|stocking sock|sweater sweatshirt hoodie|napkin serviette|meal food|shovel spade|fast quick|large big huge|small little tiny'.split('|').forEach(l=>{const w=l.split(' ').map(dtNorm);w.forEach(x=>GS_SYN[x]=GS_SYN[x]||w[0])});
const gsStem=w=>{let r=w;for(const e of ['ing','ed'])if(r.length>e.length+2&&r.endsWith(e)&&/[aeiouy]/.test(r.slice(0,-e.length))){r=r.slice(0,-e.length).replace(/([^aeiouls])\1$/,'$1');break}return r.length>3?r.replace(/e$/,''):r},gsSyn2={};for(const k in GS_SYN)gsSyn2[gsStem(k)]=GS_SYN[k];
const gsCanon=s=>gsWords(String(s).toLowerCase().replace(/\b(cell|mobile|smart) ?phones?\b/g,'phone').replace(/\b(tennis|running) shoes?\b/g,'shoe').replace(/\bthrow(ing)? up\b/g,'vomit').replace(/\bwork(ing)? out\b/g,'exercise').replace(/\b(trash|garbage) ?(can|bin)s?\b/g,'trashcan').replace(/\bice box\b/g,'fridge')).map(w=>GS_SYN[w]||gsSyn2[gsStem(w)]||gsStem(w));
function gsAlike(guess,alts){return gsAlike1(guess,alts)||/\d/.test(dtNum(guess))&&gsAlike1(dtNum(guess),alts.map(dtNum))}
function gsAlike1(guess,alts){const g=gsCanon(guess);return !!g.length&&alts.some(a=>{const t=gsCanon(a);return g.join(' ')==t.join(' ')||t.join('').length>2&&t.every(w=>g.includes(w))&&g.length<=t.length+4})}
function gsStep(G,now){let did=false;const e=GS[G.k];
  if(G.end&&now>=G.end){e.time(G,now);did=true}
  G.P.forEach((p,i)=>{if(!p.b||G.ph=='over')return;const t=G.bt[i];if(t===0){const m=e.bot(G,i);G.bt[i]=m?{at:now+m[2],a:m[0],x:m[1]}:1}else if(t.at&&now>=t.at){const n=G.pn;G.bt[i]=1;gsAct(G,i,t.a,t.x,now);did=true;if(G.pn==n&&G.bt[i]===1&&e.more)G.bt[i]=0}});if(e.tick&&e.tick(G,now))did=true;return did}
function gsAct(G,p,a,x,now){if(a=='typ')return p>=0&&p<G.P.length&&!!G.end&&gsTyping(G,p,now)!==false;const f=GS[G.k].act[a];if(!f||!(p>=0&&p<G.P.length))return false;return f(G,p,x,now)!==false}
const gsView=(G,p)=>{const v=JSON.parse(JSON.stringify(G));v.me=p;for(const k of ['bt','rs','un','lg','pc','ff','fk','rl','ty','kn','no','sk'])delete v[k];GS[G.k].hide(v,p,G);return v};
const gsTxt=x=>String(x==null?'':x).trim().slice(0,70);
/* ===== When the computer judged an answer wrong, the person in charge puts it right (Everybody Says and Off the Charts; Know It All has its own way, below) =====
   unsay: an answer that was close but not the same is taken back right away, and play goes on from there as a miss.
   fix: once the whole board is showing, any typed answer can be matched to one on the board, or to nothing, and the round is added up again from G.lg, the list of everything said */
const gsLog=(G,p,x,i,h,o)=>{G.lg.push(Object.assign({p,x:gsTxt(x),i,h},o))};
function gsMark(G,i,alts,x){const p=G.k=='survey'&&G.ph=='face'?G.who:G.cur;G.un=i>=0&&i<100&&!G.P[p].b&&!gsExact(x,alts)?JSON.stringify(Object.assign({},G,{own:undefined,un:undefined})):''} // how things stood before a close answer was accepted
function gsUnsay(G,now){if(!G.un)return false;const s=JSON.parse(G.un),x=G.lg[G.lg.length-1].x,i=G.lg[G.lg.length-1].i,pn=G.pn,ev=G.ev;for(const k in G)if(!(k in s)&&k!='own')delete G[k];Object.assign(G,s,{pn,ev,un:''});if(i<100){G.open.push(i);if(G.by)G.by[i]=null}const V=GS[G.k];V[G.ph=='face'?'face':G.ph=='steal'?'steal':'said'](G,x,now,-1);G.un=''}
const gsFixes=G=>{const V=GS[G.k];if(!V.rows)return[];const ph=G.ph=='fix'?G.bk:G.ph;if(!(ph=='fend'||ph=='src'&&G.k=='charts'||ph=='end'&&G.k=='survey'&&V.all(G)))return[];return V.rows(G,ph).map((r,n)=>Object.assign(r,{n})).filter(r=>r.x&&!G.P[r.p].b&&!r.d)};
function gsBoss(G,a,x,now){const V=GS[G.k];if(a=='unsay')return G.lg&&x==G.lg.length?gsUnsay(G,now):false;const l=gsFixes(G);if(!l.length)return false;
  if(a=='fix'&&G.ph!='fix'){G.bk=G.ph;G.fk=-1;gsEv(G,'in');return gsGo(G,'fix',90000,now)}if(G.ph!='fix')return false;
  if(a=='fixn'){G.fk=l.some(r=>r.n==x)?x:-1;return gsGo(G,'fix',90000,now)}
  if(a=='fixto'&&Array.isArray(x)&&x[0]===G.fk&&l.some(r=>r.n==x[0])){const i=x[1];if(i!==-1&&!V.free(G,G.fk).includes(i))return false;V.refix(G,G.fk,i);G.fk=-1;gsEv(G,'in');return gsGo(G,'fix',90000,now)}
  if(a=='fixok')return gsFixed(G,now);return false}
const gsFixed=(G,now)=>gsGo(G,G.bk,G.bk=='src'?6000:2600,now);
/* what the person in charge sees. mine is true for them alone: it has everybody's answers in it */
function gsBossV(v,G){if(G.un&&G.lg.length&&['heard','faced','stolen','choose','play','face','steal'].includes(G.ph)){const e=G.lg[G.lg.length-1];v.uns=[G.lg.length,e.x]}const l=gsFixes(G),V=GS[G.k];if(!l.length)return v;if(G.ph!='fix')v.fixb=1;else{const T=n=>V.alts(G,n);v.fxl=l.map(r=>[r.n,r.p,r.x,r.i>=0&&r.i<100?T(r.n)[r.i].t[0]:r.i>=100?'':null]);v.fxk=G.fk;if(G.fk>=0){const f=V.free(G,G.fk);v.fxa=T(G.fk).map((a,i)=>[i,a.t[0],f.includes(i)?1:0])}}return v}

/* ===== Know It All ===== */
const KA_ROW=[200,400,600,800,1000];
/* Questions can also come from somebody's spreadsheet (sheet.js): then G.cx has the categories, numbered from 1000, and G.fx the final question, if there is one.
   o.study is a class: the teacher moves things along, and may judge the answers. o.all is studying alone: every question on the board, and no strikes */
/* what time of year it is, for the holiday categories ("Name@xmas" in quiz-data.js) */
const gsSeason=(d=new Date())=>{const n=(d.getMonth()+1)*100+d.getDate();return Object.entries({xmas:[1201,1231],newyear:[1227,1231],halloween:[1001,1031],thanks:[1101,1130],valentine:[201,214],patrick:[301,317],easter:[318,425],july:[620,707]}).filter(([k,[a,b]])=>n>=a&&n<=b||k=='newyear'&&n<108).map(e=>e[0])};
const gsCat=(G,c)=>c>=1000?G.cx[c-1000]:KA_CATS[c],gsFinQ=G=>G.cx?G.fx:KA_FINAL[G.fin];
/* the silly categories come in families, like “Bad Reviews” and “Bad Reviews: Movies and Books”. One is on the first board most of the time, and never two of a family in a game */
const kaFamN=n=>(n.match(/^(Opposite Titles|Opposite Songs|Opposite Movies|Fictional Job Descriptions|Bad Reviews|Before and After|Two Clues, One Answer|Villain’s Point of View|First Name Basis)/)||[])[1],kaFam=i=>kaFamN(KA_CATS[i].n),kaFlip=i=>!!kaFam(i);
GS.quiz={title:'Know It All',icon:'💡',min:3,max:6,
  make(P,o,used=[],set=null){if(set)return this.own(P,o,set);const N=o.len=='full'&&!o.run?2:1,c=this.cats(N,used);
    const R_=[...Array(N)].map((_,r)=>{const cats=c.slice(r*6,r*6+6),bet=[];while(bet.length<r+1){const k=gsRnd(6)+6*(1+gsRnd(4));if(!bet.some(b=>b%6==k%6))bet.push(k)}return{cats,done:Array(30).fill(0),bet}});
    return{k:'quiz',o,P,sc:P.map(()=>0),R:R_,rd:0,ctl:gsRnd(P.length),fin:gsRnd(KA_FINAL.length),used:c,cell:-1,who:-1,out:[],lock:P.map(()=>0),ps:[],run:o.run?1:0,left:10,x:0,streak:0,log:o.run?[]:undefined}},
  /* six categories for each board, new ones first. One on every board has picture clues, and one fits the time of year if there is one. Holiday categories are scarce the rest of the year */
  cats(N,used=[],on=gsSeason()){const all=gsMix(KA_CATS.map((_,i)=>i)),s=i=>KA_CATS[i].s,fresh=all.filter(i=>!used.includes(i)&&(!s(i)||on.includes(s(i))||Math.random()<.2)),rest=used.filter(i=>KA_CATS[i]).concat(all.filter(i=>!used.includes(i)&&!fresh.includes(i))),out=[];
    for(let r=0;r<N;r++){const b=[],take=f=>{for(const l of [fresh,rest]){const k=l.findIndex(f);if(k>=0){b.push(l.splice(k,1)[0]);return}}},want=f=>{const k=fresh.findIndex(f);if(k>=0)b.push(fresh.splice(k,1)[0])};want(i=>on.includes(s(i)));if(!r&&Math.random()<.65)want(kaFlip);take(i=>KA_CATS[i].q.every(q=>q.pic));while(b.length<6)take(i=>kaFlip(i)?!b.concat(out).some(j=>kaFam(j)==kaFam(i)):on.includes(s(i))?b.filter(j=>s(j)).length<2:1);out.push(...gsMix(b))}return out},
  own(P,o,set){const R=[];for(let r=0;r*6<set.cx.length;r++){const cats=set.cx.slice(r*6,r*6+6).map((_,i)=>1000+r*6+i),done=[...Array(30)].map((_,k)=>set.cx[r*6+k%6]&&k%6<cats.length&&set.cx[r*6+k%6].q[k/6|0]?0:1),open=gsMix(done.map((d,k)=>d||k<6?-1:k).filter(k=>k>=0)),bet=done.filter(d=>!d).length>=10&&!o.all?open.slice(0,1):[];R.push({cats,done,bet})}
    return{k:'quiz',o,P,sc:P.map(()=>0),R,rd:0,ctl:gsRnd(P.length),used:[],cx:set.cx,fx:set.fx,cell:-1,who:-1,out:[],lock:P.map(()=>0),ps:[],run:o.run?1:0,left:o.all?R[0].done.filter(d=>!d).length:10,x:0,streak:0,cn:0,log:[]}},
  most:(G,p)=>G.o.study?Math.max(500,G.sc[p]):G.sc[p], // in class every team plays the final, even with nothing
  same:(G,x,a)=>G.cx?kaSame(x,a):gsSame(x,a),
  start(G,now){gsEv(G,'intro');gsGo(G,'intro',3200,now)},
  val:G=>KA_ROW[G.cell/6|0]*(G.run?2:G.rd+1),clue:G=>gsCat(G,G.R[G.rd].cats[G.cell%6]).q[G.cell/6|0],
  /* how much longer for a long answer. Word games like Before and After need some working out first, too */
  xt(G,f){if(G.opt||G.o.ans=='loud')return 0;const q=f?gsFinQ(G):this.clue(G);return q?gsMore(q.a[0])+(!f&&/^Before and After/.test(gsCat(G,G.R[G.rd].cats[G.cell%6]).n)?8000:0):0},
  read:q=>1300+q.length*42,rdc(G){const q=this.clue(G);return this.read(q.q)+(q.pic?1500:0)},
  wr(G){return this.clue(G).w},opts(G){return gsMix([this.clue(G).a[0],...this.wr(G)])},
  pick(G,k,now){const R_=G.R[G.rd];if(!(k>=0&&k<30)||R_.done[k])return false;R_.done[k]=1;G.cell=k;G.cn=(G.cn||0)+1;G.who=-1;G.out=[];G.said='';G.ok=null;G.opt=G.o.ans=='pick'?this.opts(G):null;G.lock=G.P.map(()=>0);G.ps=[];
    G.left--;if(R_.bet.includes(k)){G.bet=0;G.who=G.ctl;gsEv(G,'bet');gsGo(G,'bet',G.run?0:25000,now)}else if(G.run){G.who=0;gsEv(G,'open');gsGo(G,'ans',G.o.all?0:this.rdc(G)+this.xt(G)+(G.opt?9000:18000),now)}else{gsEv(G,'open');gsGo(G,'read',this.rdc(G),now)}},
  top(G){return Math.max(G.sc[G.who],1000*(G.run?2:G.rd+1))},
  judge(G,x,now,force){const p=G.who,st=G.o.study,v=G.bet||this.val(G)*(G.run&&G.streak>=2?2:1);G.said=gsTxt(x);G.ok=force!=null?!!force:!!G.said&&this.same(G,G.said,this.clue(G).a);G.amt=v;const typed=this.typed(G,p);
    if(G.run){G.pst=G.streak;if(G.ok){G.sc[0]+=v;G.streak++}else{if(G.bet)G.sc[0]-=v;if(!G.o.all)G.x++;G.streak=0}if(G.log)G.log.push({c:gsCat(G,G.R[G.rd].cats[G.cell%6]).n,q:this.clue(G).q,pic:this.clue(G).pic,a:this.clue(G).a[0],ok:G.ok?1:0});gsEv(G,G.ok?'right':'wrong');return gsGo(G,'show',G.ok?3200:G.o.all?0:typed?8000:4200,now)} // three in a row, and the money doubles until you miss
    G.pc=G.ctl;G.lost=!G.ok&&(G.bet||!G.o.keep)?v:0;G.sc[p]+=G.ok?v:-G.lost;this.note(G,typed,{p,x:G.said,ok:G.ok?1:0,amt:v,lost:G.bet||!G.o.keep?v:0,cn:G.cn,q:this.clue(G).q,a:this.clue(G).a});gsEv(G,G.ok?'right':'wrong');
    if(G.ok)G.ctl=p;else G.out.push(p);gsGo(G,G.ok||G.bet||G.out.length>=G.P.length?'show':'miss',G.ok||G.bet||G.out.length>=G.P.length?st?0:typed&&this.can(Object.assign({},G,{ph:'show'}))?5500:3400:st?2600:typed?3600:1700,now)},
  /* somebody typed a real answer and it was turned down: the person in charge can say it was right after all */
  typed:(G,p)=>!G.o.study&&G.o.ans!='pick'&&G.P[p]&&!G.P[p].b,
  can(G){const f=G.ph=='fshow',p=f?G.ord[G.fi]:G.who,x=f?G.fa[p]:G.said;return ['miss','show','fshow'].includes(G.ph)&&G.ok!=null&&p>=0&&!!this.typed(G,p)&&!!x&&(!G.ok||!G.run&&!gsExact(x,(f?gsFinQ(G):this.clue(G)).a))}, // or a close one was accepted, and it was really something else
  /* the person in charge can change their mind about any answer so far, not only the one that's up. G.rl is the latest ones: turned down, or close and accepted */
  note(G,typed,e){if(!typed||G.run||G.o.study||!e.x||e.ok&&gsExact(e.x,e.a))return;G.rn=(G.rn||0)+1;e.id=G.rn;e.a=e.a[0];G.rl=[e,...(G.rl||[])].slice(0,12)},
  rules(G){const up=e=>!e.f&&e.cn==G.cn&&['miss','read','buzz','ans'].includes(G.ph)||e.f&&['fans','fshow'].includes(G.ph)&&G.fi<G.ord.length-1;
    return(G.rl||[]).map(e=>({id:e.id,x:e.x,p:e.p,ok:e.ok,q:e.q,a:up(e)?'':e.a,d:(e.ok?-1:1)*(e.amt+e.lost)}))},
  rerule(G,id,now){const e=(G.rl||[]).find(e=>e.id==id);if(!e)return false;const p=e.p,was=G.sc[p],cur=e.f?G.ph=='fshow'&&G.ord[G.fi]==p:e.cn==G.cn&&G.cell>=0&&(['miss','show'].includes(G.ph)&&G.who==p||!e.ok&&['miss','buzz','ans'].includes(G.ph));
    if(cur){if(!e.f&&!['show'].includes(G.ph))Object.assign(G,{ph:'miss',who:p,said:e.x,ok:!!e.ok,amt:e.amt,lost:e.ok?0:e.lost});if(this.flip(G,now)===false)return false}else{G.sc[p]+=(e.ok?-1:1)*(e.amt+e.lost);G.pn++}
    e.ok=e.ok?0:1;return G.sc[p]-was},
  /* nobody left who could still buzz: no need to sit and wait */
  tick(G,now){if(G.ph!='buzz'||G.o.study||G.run||G.end<=now+700||!G.P.every((p,i)=>G.out.includes(i)||G.ps[i]||p.b&&G.bt[i]===1))return false;G.end=now+700;return true},
  /* the teacher changes their mind, or the computer's: a wrong answer was right after all, or the other way around */
  flip(G,now){const p=G.ph=='fshow'?G.ord[G.fi]:G.who;if(!['miss','show','fshow'].includes(G.ph)||!(p>=0)||G.ok==null)return false;if(G.ph=='fshow'){G.sc[p]+=(G.ok?-2:2)*G.fb[p];G.ok=!G.ok;gsEv(G,G.ok?'right':'wrong');G.pn++;return}
    if(G.run){if(G.ok)return false;G.sc[0]+=G.amt*(G.bet?2:1);if(!G.o.all)G.x--;G.streak=G.pst+1;G.ok=true;const l=G.log&&G.log[G.log.length-1];if(l)l.ok=1;gsEv(G,'right');return gsGo(G,'show',2600,now)}
    if(G.ok){G.sc[p]-=G.amt;G.lost=G.bet||!G.o.keep?G.amt:0;G.sc[p]-=G.lost;G.ok=false;if(!G.o.study&&G.pc!=null)G.ctl=G.pc;gsEv(G,'wrong');G.pn++;return}G.sc[p]+=(G.lost||0)+G.amt;G.lost=0;G.ok=true;G.ctl=p;G.out=G.out.filter(x=>x!=p);gsEv(G,'right');gsGo(G,'show',G.o.study?0:3400,now)},
  next(G,now){G.bet=0;G.who=-1;if(G.R[G.rd].done.every(Boolean)||G.run&&(G.left<=0||G.x>=3)){if(G.rd+1<G.R.length){G.rd++;G.ctl=G.sc.indexOf(Math.min(...G.sc));G.cell=-1;gsEv(G,'intro');return gsGo(G,'intro',3200,now)}
      G.fp=G.sc.map((s,i)=>s>0||G.o.study?i:-1).filter(i=>i>=0);G.fb=G.P.map(()=>null);G.fa=G.P.map(()=>null);G.opt=G.o.ans=='pick'?gsFinQ(G)?gsMix([gsFinQ(G).a[0],...gsFinQ(G).x]):null:null;if(!G.fp.length||!gsFinQ(G)||G.o.all){gsEv(G,'over');return gsGo(G,'over',0,now)}gsEv(G,'bet');return gsGo(G,'fbet',G.run?0:G.o.study?60000:30000,now)}
    G.cell=-1;gsGo(G,'pick',G.run?0:G.o.study?45000:25000,now)},
  time(G,now){const R_=G.R[G.rd];switch(G.ph){case 'intro':case 'cats':case 'show':return this.next2(G,now);
      case 'pick':{const l=R_.done.map((d,i)=>d?-1:i).filter(i=>i>=0);return this.pick(G,l[0],now)}
      case 'bet':G.bet=G.bet||Math.min(this.top(G),this.val(G));gsEv(G,'open');return gsGo(G,'ans',this.rdc(G)+this.xt(G)+(G.o.study?45000:22000),now);
      case 'read':gsEv(G,'go');return gsGo(G,'buzz',G.o.study?15000:8000,now);case 'buzz':gsEv(G,'none');return gsGo(G,'show',G.o.study?0:3400,now);case 'ans':return this.judge(G,'',now);
      case 'miss':G.who=-1;gsEv(G,'go');return gsGo(G,'buzz',G.o.study?10000:6000,now);
      case 'fbet':G.fp.forEach(p=>{if(G.fb[p]==null)G.fb[p]=0});gsEv(G,'open');return gsGo(G,'fans',this.read(gsFinQ(G).q)+this.xt(G,1)+(G.o.study?60000:32000),now);
      case 'fans':G.ord=G.fp.slice().sort((a,b)=>G.sc[a]-G.sc[b]);G.fi=-1;return this.fnext(G,now);case 'fshow':return this.fnext(G,now)}},
  /* before a board opens, its categories come up one at a time, with a line about each (it’s in quiz-data.js). Somebody's own questions go straight to the board */
  cat(G,i,now){const c=G.R[G.rd].cats;if(i>=c.length)return this.board(G,now);G.ci=i;gsEv(G,'cat');gsGo(G,'cats',1900+kaIntro(gsCat(G,c[i]).n).length*26,now)},
  skip(G,now){if(G.ph!='cats'&&G.ph!='intro')return false;this.board(G,now)},
  board(G,now){G.ph='intro';G.ci=-1;this.next2(G,now)},
  next2(G,now){if(G.ph=='intro'&&!G.cx&&G.ci!==-1)return this.cat(G,0,now);if(G.ph=='cats')return this.cat(G,G.ci+1,now);if(G.ph=='intro'){G.ci=null;G.cell=-1;gsGo(G,'pick',G.run?0:G.o.study?45000:25000,now)}else this.next(G,now)},
  fnext(G,now){G.fi++;if(G.fi>=G.ord.length){gsEv(G,'over');return gsGo(G,'over',0,now)}const p=G.ord[G.fi];G.ok=!!G.fa[p]&&this.same(G,G.fa[p],gsFinQ(G).a);G.sc[p]+=G.ok?G.fb[p]:-G.fb[p];this.note(G,this.typed(G,p),{p,x:G.fa[p]||'',ok:G.ok?1:0,amt:G.fb[p],lost:G.fb[p],f:1,q:gsFinQ(G).q,a:gsFinQ(G).a});gsEv(G,G.ok?'right':'wrong');gsGo(G,'fshow',G.o.study?0:this.can(Object.assign({},G,{ph:'fshow'}))?6500:4200,now)},
  act:{skip(G,p,x,now){return GS.quiz.skip(G,now)},
    pick(G,p,k,now){if(G.ph!='pick'||p!=G.ctl)return false;return GS.quiz.pick(G,+k,now)},
    buzz(G,p,x,now){if(G.ph=='read'){G.lock[p]=now+700;return false}if(G.ph!='buzz'||G.out.includes(p)||G.ps[p]||now<G.lock[p])return false;G.who=p;gsEv(G,'buzz');gsGo(G,'ans',G.o.study?G.o.ans=='loud'?60000:G.opt?20000:40000+GS.quiz.xt(G):G.opt?9000:18000+GS.quiz.xt(G),now)}, // too early costs you a moment
    pass(G,p){if(G.ph!='read'&&G.ph!='buzz'||G.o.study||G.run||G.out.includes(p)||G.ps[p])return false;G.ps[p]=1},
    bet(G,p,n,now){if(G.ph!='bet'||p!=G.who)return false;G.bet=Math.max(5,Math.min(GS.quiz.top(G),Math.round(+n)||5));gsEv(G,'open');gsGo(G,'ans',GS.quiz.rdc(G)+GS.quiz.xt(G)+(G.o.study?45000:22000),now)},
    say(G,p,x,now){if(G.ph=='ans'&&p==G.who&&G.o.ans!='loud')return GS.quiz.judge(G,x,now);if(G.ph=='fans'&&G.fp.includes(p)&&G.fa[p]==null){G.fa[p]=gsTxt(x);gsEv(G,'in');if(G.fp.every(q=>G.fa[q]!=null))GS.quiz.time(G,now);return}return false},
    fbet(G,p,n,now){if(G.ph!='fbet'||!G.fp.includes(p)||G.fb[p]!=null)return false;G.fb[p]=Math.max(0,Math.min(GS.quiz.most(G,p),Math.round(+n)||0));gsEv(G,'in');if(G.fp.every(q=>G.fb[q]!=null))GS.quiz.time(G,now)},
    next(G,p,x,now){if(G.ph!='show'||!G.run&&G.end-now>2200)return false;GS.quiz.next(G,now)}},
  bot(G,p){const row=G.cell/6|0,wrong=()=>gsMix(this.wr(G))[0];
    if(G.ph=='pick'&&p==G.ctl){const l=G.R[G.rd].done.map((d,i)=>d?-1:i).filter(i=>i>=0),c=l.filter(i=>i%6==G.last);const k=c.length&&Math.random()<.6?c[0]:l[gsRnd(Math.min(9,l.length))];G.last=k%6;return['pick',k,1500+gsRnd(1300)]}
    if(G.ph=='bet'&&p==G.who)return['bet',Math.round(this.top(G)*(.25+Math.random()*.5)/100)*100,2400];
    if(G.ph=='buzz'&&!G.out.includes(p)){const know=[.62,.54,.46,.38,.3][row];return Math.random()<know/(1+G.out.length*.4)?['buzz',0,1100+gsRnd(3600)+row*250]:null}
    if(G.ph=='ans'&&p==G.who){const ok=Math.random()<(G.bet?.6:.84);return['say',ok?this.clue(G).a[0]:wrong(),(G.bet?this.rdc(G):0)+1700+gsRnd(1800)]}
    if(G.ph=='fbet'&&G.fp.includes(p))return['fbet',Math.round(G.sc[p]*(.2+Math.random()*.7)/100)*100,2500+gsRnd(4000)];
    if(G.ph=='fans'&&G.fp.includes(p))return['say',Math.random()<.5?gsFinQ(G).a[0]:gsMix(gsFinQ(G).x)[0],7000+gsRnd(9000)];return null},
  hide(v,p,G){const R_=v.R[v.rd];v.cats=R_.cats.map(c=>gsCat(G,c).n);if(G.ph=='cats')v.cd=kaIntro(v.cats[G.ci]);if(G.cx){v.nr=Math.max(...R_.cats.map(c=>gsCat(G,c).q.length));if(G.swap)v.ph='swap'}v.done=R_.done;v.rds=v.R.length;v.val=G.cell>=0?this.val(G):0;v.bb=G.cell>=0&&R_.bet.includes(G.cell);delete v.R;delete v.used;
    const f=/^f|over/.test(G.ph)&&gsFinQ(G)&&G.fp;if(f&&G.fp.length){v.cat=gsFinQ(G).n;v.q=G.ph=='fbet'?'':gsFinQ(G).q;const s=G.fi>=G.ord?.length-1||G.ph=='over';v.a=G.ph=='over'||G.ph=='fshow'&&(G.fi>=G.ord.length-1||G.ok)?gsFinQ(G).a[0]:'';
      const seen=new Set(G.ord?G.ord.slice(0,(G.fi==null?-1:G.fi)+1):[]);v.fin1=G.fb.map(x=>x!=null);v.fin2=G.fa.map(x=>x!=null);v.fb=G.fb.map((x,i)=>i==p||seen.has(i)?x:null);v.fa=G.fa.map((x,i)=>i==p||seen.has(i)?x:null)}
    else if(G.cell>=0&&!f){v.cat=v.cats[G.cell%6];v.q=G.ph=='bet'?'':this.clue(G).q;if(v.q&&this.clue(G).pic)v.pic=this.clue(G).pic;v.a=G.ph=='show'?this.clue(G).a[0]:'';if(G.who>=0&&G.ph=='bet')v.top=this.top(G)}
    if(G.ph!='over')delete v.log;delete v.pst;['own','cx','fx','al','tm','seen'].forEach(k=>delete v[k]);delete v.fin;delete v.last;if(v.opt&&!['ans','fans','show'].includes(G.ph))delete v.opt}};

/* ===== Lucky Letters ===== */
const LL_W=[500,900,700,300,800,550,400,'B',600,350,650,900,'L',700,600,450,500,300,'B',800,550,400,2500,650],LL_VOW='AEIOU',LL_ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ',LL_FREQ='TNSRHLDCMPGBYFWKVXJZQ';
/* Scrambled: a letter goes in the next open square of its word, in the order it was called, so the words still have to be unscrambled. Letters in G.pin are in their right places: that costs $250, or comes free on the starred spaces of the wheel */
const LL_STAR=[1,8,13,19];
const llP=(G,i)=>(G.own||LL_DATA)[i],esQ=(G,i)=>(G.own||ES_DATA)[i];
/* ---- reading a Lucky Letters board the way a person does: v is what's on the screen, got the letters called. Everyday words come from all the text in the four game shows.
   known: a saying in this category that fits. guess: the likeliest word for each blank, and odds that they're all right. p: how likely each letter is to be up there. f: how much is showing.
   When it's scrambled, a word only has to hold the letters showing, in any order, except the ones pinned in place */
const LL_LV=[['0','Easy'],['1','Normal'],['2','Hard']];
let LL_LEX=null,llMemo={};
function llLex(){if(LL_LEX)return LL_LEX;const n=new Map(),add=(t,k)=>gsTxt2W(t).forEach(w=>n.set(w,(n.get(w)||0)+k));LL_DATA.forEach(x=>add(x[1],2));KA_CATS.forEach(c=>c.q.forEach(q=>{add(q.q,1);q.a.forEach(a=>add(a,1))}));ES_DATA.forEach(q=>{add(q.q,1);q.a.forEach(a=>a.t.forEach(t=>add(t,1)))});OC_DATA.forEach(q=>q.a.forEach(a=>a.t.forEach(t=>add(t,1))));
  LL_LEX={};n.forEach((c,w)=>(LL_LEX[w.length]=LL_LEX[w.length]||[]).push([w,Math.pow(c,.8)]));return LL_LEX}
const gsTxt2W=t=>String(t).toUpperCase().replace(/[’‘]/g,"'").split(/[^A-Z']+/).filter(w=>/[A-Z]/.test(w));
const LL_EN={E:.6,T:.5,A:.48,O:.45,N:.44,I:.44,R:.44,S:.44,L:.34,H:.28,D:.27,C:.27,G:.22,U:.21,M:.21,P:.2,B:.2,F:.15,Y:.15,W:.14,K:.13,V:.08,X:.02,J:.02,Z:.02,Q:.01};
/* could this word (or saying) be what's on the board? */
function llFits(w,b,at,pins,got,toss){if(w.length!=b.length)return false;const need=[],have=[];
  for(let i=0;i<w.length;i++){const c=b[i],x=w[i],L=x>='A'&&x<='Z';if(c!='_'&&!(c>='A'&&c<='Z')||!L){if(c!=x)return false;continue}
    if(!pins||pins[at+i]){if(c=='_'?!toss&&got.includes(x):c!=x)return false}else{have.push(x);if(c!='_')need.push(c)}}
  if(!pins)return true;for(const c of need){const i=have.indexOf(c);if(i<0)return false;have.splice(i,1)}return toss||!have.some(x=>got.includes(x))}
const llHash=(s,k)=>{let h=2166136261^k;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return(h>>>0)/4294967296};
function llRead(v,got,toss,all,no,who,knows,recalls){const key=who+v.cat+v.t+got+(v.pins||'')+no;if(llMemo.all!=all)llMemo={all,m:new Map()};if(llMemo.m.has(key))return llMemo.m.get(key);if(llMemo.m.size>40)llMemo.m.clear();const flat=s=>s.replace(/[^A-Z]/g,''),b=v.t,sq=(b.match(/[A-Z_]/g)||[]).length,f=(sq-(b.match(/_/g)||[]).length)/sq-(v.pins?.08:0),lex=llLex(),miss={},p={};let odds=1,guess=b;
  const known=(all.find(x=>x[1].length==b.length&&x[0]==v.cat&&(()=>{let at=0;const Z=b.split(' '),X=x[1].split(' ');return X.length==Z.length&&X.every((w,i)=>{const z=Z[i],ok=llFits(w,z,at,v.pins,got,toss);at+=z.length+1;return ok})})()&&!no.includes(flat(x[1]))&&knows(x[1]))||[])[1]||'';
  for(const m of b.matchAll(/[A-Z_']+/g)){const w=m[0],at=m.index;if(!w.includes('_')&&(!v.pins||[...w].every((c,i)=>c=="'"||v.pins[at+i])))continue;const c=(lex[w.length]||[]).filter(([x,n])=>llFits(x,w,at,v.pins,got,toss)&&recalls(x,n)),sum=c.reduce((t,x)=>t+x[1],0);
    if(!sum){odds=0;const n=(w.match(/_/g)||[]).length;for(const l in LL_EN)miss[l]=(miss[l]??1)*Math.pow(1-LL_EN[l]/6,n);continue}
    const hid=new Map();let top=c[0];for(const x of c){if(x[1]>top[1])top=x;for(const l of new Set(x[0]))if(l!="'"&&!got.includes(l))hid.set(l,(hid.get(l)||0)+x[1])}
    hid.forEach((q,l)=>miss[l]=(miss[l]??1)*(1-q/sum));odds*=top[1]/sum;guess=guess.slice(0,at)+top[0]+guess.slice(at+w.length)}
  for(const l in LL_EN)p[l]=1-(miss[l]??1);if(guess.includes('_')||no.includes(flat(guess))){guess='';odds=0}const r={f,known,guess,odds,p};llMemo.m.set(key,r);return r}
/* somebody who knows the answer calls a letter that's in it. Anybody else goes by what looks likely and by habit (T, N, S, R first), which is sometimes wrong */
function llPick(set,k,got,R,care){const l=[...set].filter(c=>!got.includes(c));if(!l.length)return '';const sure=k?l.filter(c=>k.includes(c)):[];if(sure.length)return sure[gsRnd(sure.length)];
  const w=l.map(c=>Math.pow(.02+(R.p[c]||0)*.75+(LL_EN[c]||0)*.25,care));let x=Math.random()*w.reduce((a,b)=>a+b,0);return l[w.findIndex(q=>(x-=q)<=0)]||l[0]}
GS.wheel={title:'Lucky Letters',icon:'🎡',min:3,max:6,
  make(P,o,used=[],own=null){const LL_DATA_=own||LL_DATA,N=o.len=='full'&&!o.run?5:3,all=LL_DATA_.map((_,i)=>i),fr=all.filter(i=>!used.includes(i)),ix=own?all:gsMix(fr.length>N+2?fr:all),pz=[],cats=new Set();
    for(const i of ix){if(pz.length>=N+1)break;const c=LL_DATA_[i][0];if(cats.has(c)&&!own)continue;cats.add(c);pz.push(i)} // a different category each time; the first is the toss-up
    const bz=own?ix.filter(i=>!pz.includes(i)).sort((a,b)=>Math.abs(own[a][1].length-12)-Math.abs(own[b][1].length-12))[0]:gsMix(ix.filter(i=>!pz.includes(i)&&LL_DATA_[i][1].length<=16&&LL_DATA_[i][1].length>=8))[0];
    return{k:'wheel',own,o,P,sc:P.map(()=>0),rm:P.map(()=>0),pz,bz,used:[...pz,bz],rd:o.run?1:0,N,cur:gsRnd(P.length),st:0,got:'',pin:'',mix:+o.mix?1:0,sk:this.skills(P,o.lv),ang:0,sp:0,rot:0,out:[],msg:'',run:o.run?1:0,x:0}},
  mul:G=>G.run?G.rd:1,
  /* how good each computer is, from 0 to 4: the level picked (Easy, Normal, Hard), then one is a bit hopeless, one average and one sharp. sd decides which sayings and words each of them happens to know this game */
  skills(P,lv){const l=lv==null?1:+lv,m=gsMix([0,1,2]),b=P.map((p,i)=>i).filter(i=>P[i].b),r=b.length==1?[1]:b.length==2?gsMix([0,2]):b.map((_,k)=>m[k%3]);return{sd:gsRnd(1e6),s:P.map((_,i)=>l+(r[b.indexOf(i)]??1))}},
  ans:G=>llP(G,G.bon?G.bz:G.pz[G.rd])[1],flat:s=>s.replace(/[^A-Z]/g,''),
  start(G,now){gsEv(G,'intro');G.rev=[];gsGo(G,'intro',3000,now)},
  left(G,set){return [...new Set(this.flat(this.ans(G)))].filter(c=>set.includes(c)&&!G.got.includes(c))},
  scr:G=>!!G.mix&&(!!G.bon||G.rd>0),
  /* the scrambled toss-up: G.tl is what's in each square and G.tp the squares that are sure to be right. Letters come up in the next open square of their word; once they're all up, they move to where they belong, one at a time */
  tset(G){if(!G.tl){G.tl=[...this.ans(G)].map(c=>/[A-Z]/.test(c)?'_':c);G.tp=G.tl.map(()=>0)}},
  tword(G,i){const t=this.ans(G),a=t.lastIndexOf(' ',i)+1,b=(t+' ').indexOf(' ',i);return[...Array(b-a)].map((_,k)=>a+k).filter(k=>/[A-Z]/.test(t[k]))},
  tfix(G){const t=this.ans(G),l=[...t].map((c,i)=>/[A-Z]/.test(c)&&G.tl[i]!=c?i:-1).filter(i=>i>=0);if(!l.length)return false;const i=l[gsRnd(l.length)],j=this.tword(G,i).find(k=>G.tl[k]==t[i]&&t[k]!=t[i]);G.tl[j]=G.tl[i];G.tl[i]=t[i];G.tp[i]=1;return true},
  /* what may still be picked in the bonus round: three consonants and a vowel, and one more of either when it's scrambled */
  bmay(G){const v=G.bp.replace(/[^AIOU]/g,'').length,c=G.bp.length-v,x=G.mix?1:0;return((c<3||x&&c<4&&v<2?LL_FREQ:'')+(v<1||x&&v<2&&c<4?'AOIU':'')).replace(/./g,l=>G.got.includes(l)?'':l)},
  mixed(G,got=G.got){const t=this.ans(G),out=[...t].map(c=>/[A-Z]/.test(c)?'_':c),pin=out.map(()=>0);let at=0;for(const w of t.split(' ')){const L=[...w].map((c,i)=>/[A-Z]/.test(c)?at+i:-1).filter(i=>i>=0),one=L.length==1,open=[];
      for(const i of L)if(G.pin.includes(t[i])||one&&got.includes(t[i])){out[i]=t[i];pin[i]=1}else open.push(i);
      for(const c of got)if(!G.pin.includes(c))for(const i of L)if(t[i]==c&&!pin[i])out[open.shift()]=c;at+=w.length+1}return{t:out.join(''),pin}},
  loose(G){const t=this.ans(G),p=this.mixed(G).pin;return[...G.got].filter(c=>[...t].some((x,i)=>x==c&&!p[i]))},
  toss(G,now){gsGo(G,'toss',850,now)},
  turn(G,now,p=G.cur){G.cur=p;if(!this.left(G,LL_ABC).length&&!(this.scr(G)&&this.loose(G).length))return this.won(G,p,now,true);gsGo(G,'turn',15000,now)},
  pass(G,now,why){G.msg=why;if(G.run)G.x++;if(G.kn&&G.kn.rd==G.rd){const a=this.left(G,LL_FREQ).length?1:6;G.kn.n+=a;G.kn.at=G.kn.at.map(x=>x-.01*a)} // the longer it goes on, the more it comes to people
    const n=(G.cur+1)%G.P.length;gsGo(G,'pass',1900,now);G.nx=n},
  /* wrong guesses at this puzzle. They can only be put right once it's showing, so the person in charge isn't told anything early. It takes the puzzle away from whoever got it */
  note(G,p,x){if(G.P[p].b||!gsTxt(x)||G.run||G.bon)return;G.rn=(G.rn||0)+1;G.rl=[{id:G.rn,p,x:gsTxt(x),rd:G.rd,rm:G.rm[p]},...(G.rl||[]).filter(e=>e.rd==G.rd)].slice(0,8)},
  rules(G){return G.ph!='won'||G.bon||G.run?[]:(G.rl||[]).filter(e=>e.rd==G.rd&&e.p!=G.who).map(e=>({id:e.id,x:e.x,p:e.p,ok:0,q:'',a:this.ans(G),d:G.rd?Math.max(1000*this.mul(G),e.rm):1000,from:G.who}))},
  rerule(G,id,now){const e=this.rules(G).find(e=>e.id==id);if(!e)return false;if(G.who>=0)G.sc[G.who]-=G.win;const w=G.rl.find(x=>x.id==id);G.rm[e.p]=w.rm;if(!G.rd)G.cur=e.p;this.won(G,e.p,now);return G.win},
  won(G,p,now){G.who=p;const m=G.rd?Math.max(1000*this.mul(G),G.rm[p]):1000;G.sc[p]+=m;G.win=m;G.all=1;gsEv(G,'solve');gsGo(G,'won',5600,now)},
  next(G,now){G.rd++;G.x=0;G.all=0;G.got='';G.pin='';G.no=[];G.rev=[];G.out=[];G.rm=G.P.map(()=>0);G.msg='';if(G.rd<=G.N){G.cur=G.rd==1?G.cur:(G.st+1)%G.P.length;G.st=G.cur;gsEv(G,'intro');return gsGo(G,'intro',3000,now)}
    if(G.run&&!G.sc[0]){G.rd=G.N;G.all=1;gsEv(G,'over');return gsGo(G,'over',0,now)}
    G.bon=1;const t=Math.max(...G.sc);G.who=G.sc.indexOf(t);G.cur=G.who;G.got='RSTLNE';G.bp='';gsEv(G,'bet');gsGo(G,'bpick',30000,now)},
  time(G,now){switch(G.ph){case 'intro':return G.rd?this.turn(G,now):this.toss(G,now);
      case 'toss':if(G.mix){this.tset(G);const t=this.ans(G),l=[...t].map((c,i)=>/[A-Z]/.test(c)&&!G.rev.includes(i)?i:-1).filter(i=>i>=0);let go=G.out.length<G.P.length;
          if(go&&l.length){const i=l[gsRnd(l.length)],w=this.tword(G,i);G.rev.push(i);const at=w.find(k=>G.tl[k]=='_');G.tl[at]=t[i];if(w.length==1)G.tp[at]=1}else if(go)go=this.tfix(G);
          if(!go){G.all=1;G.who=-1;G.cur=gsRnd(G.P.length);gsEv(G,'none');return gsGo(G,'won',4200,now)}gsEv(G,'letter');gsGo(G,'toss',l.length>1?850:l.length?2200:1300,now);return}
        {const t=this.ans(G),l=[...t].map((c,i)=>/[A-Z]/.test(c)&&!G.rev.includes(i)?i:-1).filter(i=>i>=0);if(l.length<=1||G.out.length>=G.P.length){G.all=1;G.who=-1;G.cur=gsRnd(G.P.length);gsEv(G,'none');return gsGo(G,'won',4200,now)}
        G.rev.push(l[gsRnd(l.length)]);gsEv(G,'letter');gsGo(G,'toss',850,now);return}
      case 'tsolve':return this.miss(G,now);case 'turn':gsEv(G,'none');return this.pass(G,now,'Out of time');
      case 'spin':{const w=LL_W[G.w];if(w=='B'){G.rm[G.cur]=0;gsEv(G,'bust');return this.pass(G,now,'Bankrupt!')}if(w=='L'){gsEv(G,'none');return this.pass(G,now,'Lose a turn')}gsEv(G,'land');return gsGo(G,'letter',20000,now)}
      case 'letter':case 'vowel':case 'place':gsEv(G,'none');return this.pass(G,now,'Out of time');case 'solve':gsEv(G,'wrong');return this.pass(G,now,'Out of time');
      case 'pass':G.msg='';if(G.run&&G.x>=3){G.all=1;G.who=-1;G.rm[0]=0;gsEv(G,'none');return gsGo(G,'won',4200,now)}return this.turn(G,now,G.nx);case 'hit':G.msg='';G.new='';return this.turn(G,now);case 'won':return this.next(G,now);
      case 'bpick':{let l;while(G.bp.length<4+(G.mix?1:0)&&(l=this.bmay(G))){G.bp+=l[0];G.got+=l[0]}return this.bgo(G,now)}
      case 'bshow':if(this.scr(G)&&this.loose(G).length){gsEv(G,'in');return gsGo(G,'bfix',20000,now)}gsEv(G,'go');return gsGo(G,'bsolve',this.type(G,20,30),now);
      case 'bfix':return this.bput(G,this.loose(G)[0],now);
      case 'bsolve':G.all=1;G.bw=0;gsEv(G,'none');return gsGo(G,'bend',5000,now);case 'bend':gsEv(G,'over');return gsGo(G,'over',0,now)}},
  bput(G,c,now){G.pin+=c;G.new=c;gsEv(G,'letter');gsGo(G,'bsolve',45000,now)}, // a letter goes where it belongs, and the clock starts
  bgo(G,now){gsEv(G,'letter');gsGo(G,'bshow',2600,now)},
  /* time to type an answer: a moment to think, and most of a second for every letter, so a long puzzle gets longer */
  type(G,think,least){return Math.round(1000*Math.max(least,think+this.ans(G).length*.9))},
  miss(G,now){G.out.push(G.who);gsEv(G,'wrong');G.who=-1;gsGo(G,'toss',1400,now)},
  guess(G,p,c,now,v){const t=this.ans(G),n=[...t].filter(x=>x==c).length;G.got+=c;G.new=c;if(!n){gsEv(G,'none');return this.pass(G,now,`No ${c}`)}
    if(!v)G.rm[p]+=LL_W[G.w]*n*this.mul(G);G.msg=`${n==1?'One':n==2?'Two':n==3?'Three':n==4?'Four':n} ${c}${n>1?'’s':''}!`;if(this.scr(G)&&!v&&LL_STAR.includes(G.w)){G.pin+=c;G.msg=G.msg.replace('!',', right where '+(n>1?'they belong':'it belongs')+'!')}gsEv(G,'letter');gsGo(G,'hit',900+n*450,now)},
  act:{buzz(G,p,x,now){if(G.ph!='toss'||G.out.includes(p))return false;G.who=p;gsEv(G,'buzz');gsGo(G,'tsolve',GS.wheel.type(G,10,16),now)},
    spin(G,p,x,now){if(G.ph!='turn'||p!=G.cur||!GS.wheel.left(G,LL_FREQ).length)return false;G.w=gsRnd(24);G.rot=(G.rot||0)+360*(3+gsRnd(2))+((-G.w*15-(G.rot||0))%360+360)%360+(gsRnd(9)-4);G.sp++;gsEv(G,'spin');gsGo(G,'spin',3900,now)},
    vowel(G,p,x,now){if(G.ph!='turn'||p!=G.cur||G.rm[p]<250||![...LL_VOW].some(c=>!G.got.includes(c)))return false;G.rm[p]-=250;gsGo(G,'vowel',20000,now)},
    place(G,p,x,now){if(G.ph!='turn'||p!=G.cur||!GS.wheel.scr(G)||G.rm[p]<250||!GS.wheel.loose(G).length)return false;gsGo(G,'place',20000,now)},
    solve(G,p,x,now){if(G.ph!='turn'||p!=G.cur)return false;gsGo(G,'solve',GS.wheel.type(G,26,35),now)},
    letter(G,p,c,now){c=String(c||'').toUpperCase();if(G.ph=='bfix')return p==G.who&&/^[A-Z]$/.test(c)&&GS.wheel.loose(G).includes(c)?GS.wheel.bput(G,c,now):false;if(G.ph=='place'){if(p!=G.cur||!/^[A-Z]$/.test(c)||!GS.wheel.loose(G).includes(c))return false;G.rm[p]-=250;G.pin+=c;G.new=c;const n=[...GS.wheel.ans(G)].filter(x=>x==c).length;G.msg=n>1?`The ${c}’s are where they belong`:`${c} is where it belongs`;gsEv(G,'letter');return gsGo(G,'hit',1700,now)}
      if(!/^[A-Z]$/.test(c)||G.got.includes(c)||p!=(G.ph=='bpick'?G.who:G.cur))return false;const v=LL_VOW.includes(c);
      if(G.ph=='bpick'){if(!GS.wheel.bmay(G).includes(c))return false;G.bp+=c;G.got+=c;gsEv(G,'in');if(G.bp.length>=4+(G.mix?1:0))GS.wheel.bgo(G,now);return}
      if(G.ph=='letter'&&!v)return GS.wheel.guess(G,p,c,now);if(G.ph=='vowel'&&v)return GS.wheel.guess(G,p,c,now,1);return false},
    say(G,p,x,now){const W=GS.wheel,ok=W.flat(gsTxt2(x))==W.flat(W.ans(G));if(!ok&&(['tsolve','bsolve'].includes(G.ph)&&p==G.who||G.ph=='solve'&&p==G.cur))(G.no=G.no||[]).push(W.flat(gsTxt2(x)));
      if(G.ph=='tsolve'&&p==G.who){if(ok){G.cur=p;return W.won(G,p,now)}W.note(G,p,x);return W.miss(G,now)}
      if(G.ph=='solve'&&p==G.cur){if(ok)return W.won(G,p,now);W.note(G,p,x);gsEv(G,'wrong');return W.pass(G,now,'That’s not it')}
      if(G.ph=='bsolve'&&p==G.who){if(!ok){gsEv(G,'wrong');G.bt[p]=0;return}G.all=1;G.bw=25000;G.sc[p]+=25000;gsEv(G,'solve');return gsGo(G,'bend',5600,now)}return false},
    back(G,p,x,now){if(G.ph!='solve'&&G.ph!='place'||p!=G.cur)return false;G.ph='turn';G.bt=G.P.map(()=>0)}},
  /* the computers play from the board alone. They get what a phone gets (hide), so there's no answer to peek at: see llRead */
  bot(G,p){const v={};this.hide(v,p,G);if(!G.kn||G.kn.rd!=G.rd)G.kn={rd:G.rd,n:0,at:G.P.map((_,i)=>[.89,.85,.78,.7,.61][G.sk.s[i]]+Math.random()*.2+(G.bon?.05:0)+(v.cat=='Before and After'?.06:0))};
    const no=G.no||[],q=G.sk.s[p],more=G.kn.n*.012,h=(s,k)=>llHash(s,G.sk.sd+p*977+k),KN=[.12,.28,.5,.68,.88][q]+more,WD=[.3,.45,.62,.78,.95][q]+more; // the sayings it knows, and the words that come to mind: common ones nearly always
    const R=llRead(v,G.got,v.toss,G.own||LL_DATA,no,p+'.'+G.kn.n+'.'+G.sk.sd,s=>h(s,1)<KN,(w,c)=>h(w,2)<WD*(.7+.3*c)),k=R.f>=G.kn.at[p]?R.known:'',sure=k||(R.odds>.6&&R.f>=Math.min(.92,G.kn.at[p]-.06)?R.guess:''),any=k||R.guess;
    const pick=set=>llPick(set,k,G.got,R,[1.8,2.5,3.2,4,4.5][q]); // which letter to call
    if(G.ph=='toss')return!G.out.includes(p)&&sure?['buzz',0,250+gsRnd(550)]:null;
    if(G.ph=='tsolve')return p==G.who?['say',sure||any||'?',2200+gsRnd(1500)]:null;
    if(G.ph=='bpick'||G.ph=='bsolve'||G.ph=='bfix'){if(p!=G.who)return null;if(G.ph=='bpick')return['letter',pick(this.bmay(G)),900];if(G.ph=='bfix')return['letter',gsMix(v.lo)[0],1800];const x=k||(R.odds>.6?R.guess:'');return x?['say',x,4000+gsRnd(9000)]:null}
    if(p!=G.cur)return null;const V=[...LL_VOW].filter(c=>!G.got.includes(c)).join('');
    switch(G.ph){
      case 'turn':{const buy=G.rm[p]>=250&&V,pv=buy?Math.max(...[...V].map(c=>k?+k.includes(c):R.p[c]||0)):0,hid=(v.t.match(/_/g)||[]).length;
        if(v.lo&&v.lo.length&&G.rm[p]>=500&&R.f>.4&&!sure&&Math.random()<.25)return['place',0,1500];
        if(sure&&(!v.cons||hid<4||Math.random()<.7))return['solve',0,1700]; // knows it: mostly solves, and sometimes spins again for more money
        if(buy&&(!v.cons||pv>.45&&Math.random()<.4))return['vowel',0,1500];return v.cons?['spin',0,1200+gsRnd(800)]:['solve',0,1700]}
      case 'letter':return['letter',pick([...LL_FREQ].filter(c=>!G.got.includes(c)).join('')),1500+gsRnd(1400)];case 'vowel':return['letter',pick(V),1500+gsRnd(1200)];
      case 'place':return['letter',gsMix(v.lo)[0],1500];case 'solve':return['say',any||'I HAVE NO IDEA',2300]}return null},
  more:1,
  hide(v,p,G){const t=this.ans(G),toss=!G.bon&&!G.rd,wait=G.ph=='bpick';v.cat=llP(G,G.bon?G.bz:G.pz[Math.min(G.rd,G.N)])[0];v.t=[...t].map((c,i)=>!/[A-Z]/.test(c)?c:G.all||(toss?G.rev.includes(i):G.got.includes(c)&&!(wait&&!'RSTLNE'.includes(c)))?c:'_').join('');v.toss=toss;delete v.pz;delete v.bz;delete v.used;delete v.rev;
    delete v.pin;delete v.tl;delete v.tp;if(G.ph=='bpick')v.may=this.bmay(G);if(toss&&G.mix&&!G.all){this.tset(G);v.t=G.tl.join('');v.pins=G.tp}else if(this.scr(G)&&!G.all){const x=this.mixed(G,wait?'RSTLNE':G.got);v.t=x.t;v.pins=x.pin;v.lo=this.loose(G)}
    v.cons=this.left(G,LL_FREQ).length>0;v.vow=[...LL_VOW].some(c=>!G.got.includes(c));if(G.ph=='spin')delete v.w}};
const gsTxt2=x=>String(x||'').toUpperCase().slice(0,60);

/* ===== Everybody Says: seats 0,2,4… are one team and 1,3,5… the other ===== */
GS.survey={title:'Everybody Says',icon:'📋',min:4,max:10,
  make(P,o,used=[],own=null){const N=o.len=='full'&&!o.run?5:3,all=(own||ES_DATA).map((_,i)=>i),fr=all.filter(i=>!used.includes(i)),qs=(own?all:gsMix(fr.length>=N+5?fr:all)).slice(0,N+5);
    return{k:'survey',own,o,P,qs:qs.slice(0,N),fq:qs.slice(N),used:qs,mul:N==3?[1,2,3]:[1,1,1,2,3],rd:0,N,sc:[0,0],pot:0,open:[],x:0,fo:[0,0],tm:-1,cur:-1,said:'',ok:null,who:-1,run:o.run?1:0}},
  mem:(G,t)=>G.P.map((_,i)=>i).filter(i=>i%2==t),q:G=>esQ(G,G.qs[G.rd]),
  find(q,x,skip=[]){const g=gsTxt(x);if(!g)return -1;const hit=f=>q.a.findIndex((a,i)=>!skip.includes(i)&&f(a));for(const f of [a=>gsExact(g,a.t),a=>gsSame(g,a.t),a=>gsAlike(g,a.t)]){const i=hit(f);if(i>=0)return i}return -1},
  start(G,now){gsEv(G,'intro');this.round(G,now)},
  round(G,now){G.open=[];G.lg=[];G.un='';G.pot=0;G.x=0;G.tm=-1;G.cur=-1;G.said='';G.ok=null;G.who=-1;G.f1=null;const a=this.mem(G,0),b=this.mem(G,1);G.fo=G.run?[0,0]:[a[G.rd%a.length],b[G.rd%b.length]];gsGo(G,'intro',2600,now)},
  /* for the money: one clock for the whole board. It stops while an answer is being checked */
  xt:(G,q)=>gsMore((q||GS.survey.q(G)).a.map(a=>a.t[0])), // by the longest answer up there, which doesn't give any one of them away
  CLK:40000,beat(G,now){const ms=G.lft==null?this.CLK:G.lft;G.cur=0;G.tm=0;G.said='';G.ok=null;gsGo(G,'play',ms,now);G.dur=this.CLK},
  add(G,i){G.open.push(i);G.pot+=this.q(G).a[i].n*G.mul[G.rd]},
  all(G){return G.open.length>=this.q(G).a.length},
  turn(G,now){if(G.run)return this.beat(G,now);const m=this.mem(G,G.tm);G.cur=m[(m.indexOf(G.cur)+1)%m.length];G.said='';G.ok=null;gsGo(G,'play',30000+this.xt(G),now)},
  time(G,now){switch(G.ph){case 'intro':gsEv(G,'open');return gsGo(G,'read',1500+this.q(G).q.length*45,now);case 'read':gsEv(G,'go');if(G.run){G.lft=null;return this.beat(G,now)}return gsGo(G,'buzz',12000,now);
      case 'buzz':G.who=G.fo[gsRnd(2)];gsEv(G,'buzz');return gsGo(G,'face',16000+this.xt(G),now);case 'face':return this.face(G,'',now);
      case 'faced':return this.faced(G,now);case 'choose':return this.choose(G,1,now);
      case 'play':if(G.run)return this.end(G,0,now);return this.said(G,'',now);case 'heard':{if(this.all(G)||G.run&&G.x>=3)return this.end(G,G.tm,now);if(G.x>=3){const o=this.mem(G,1-G.tm);G.cur=o[G.rd%o.length];G.said='';G.ok=null;gsEv(G,'bet');return gsGo(G,'steal',35000+this.xt(G),now)}return this.turn(G,now)}
      case 'steal':return this.steal(G,'',now);case 'stolen':return this.end(G,G.ok?1-G.tm:G.tm,now);
      case 'end':{const l=this.q(G).a.map((_,i)=>i).filter(i=>!G.open.includes(i));if(l.length){G.open.push(l[l.length-1]);gsEv(G,'flip');return gsGo(G,'end',l.length>1?800:G.lg.some(e=>e.x&&e.i<0&&!e.d&&!G.P[e.p].b)?6000:3000,now)}G.rd++;if(G.rd<G.N)return this.start(G,now);return this.fast(G,now)}
      case 'fin':return this.fgo(G,now);case 'fm':return this.fdone(G,now);
      case 'fshow':{G.fs++;if(G.fs<5){const r=this.fres(G,G.fi,G.fs);gsEv(G,r?'right':'none');return gsGo(G,'fshow',1500,now)}G.fi++;if(!G.run&&G.fi<2&&this.ftot(G)<200)return this.fgo(G,now);if(this.rows(G,'fend').some(r=>r.x&&r.i<0&&!G.P[r.p].b))return gsGo(G,'fend',6000,now);return this.fover(G,now)}
      case 'fend':return this.fover(G,now);case 'fix':return gsFixed(G,now)}},
  fover(G,now){if(G.run){const t=this.ftot(G);G.tb=t>=120?25000:0;G.sc[0]+=t*100+G.tb}gsEv(G,'over');gsGo(G,'over',0,now)},
  face(G,x,now,force){const q=this.q(G),i=force!=null?force:this.find(q,x,G.open);gsMark(G,i,i>=0?q.a[i].t:[],x);gsLog(G,G.who,x,i,'f');G.said=gsTxt(x);G.ok=i>=0;gsEv(G,G.ok?'right':'wrong');if(G.ok)this.add(G,i);
    if(!G.f1){G.f1={p:G.who,i};G.fw=i==0?G.who:-1;G.f2=0}else{const a=G.f1.i<0?99:G.f1.i,b=i<0?99:i;G.f2=1;G.fw=a==99&&b==99?-2:b<a?G.who:G.f1.p}gsGo(G,'faced',2100,now)},
  faced(G,now){if(G.fw>=0){G.tm=G.fw%2;G.cur=G.fw;return gsGo(G,'choose',15000,now)}
    if(G.fw==-1){G.who=G.fo[0]==G.who?G.fo[1]:G.fo[0];G.said='';G.ok=null;return gsGo(G,'face',16000+this.xt(G),now)}
    G.tm=gsRnd(2);G.cur=G.fo[G.tm];return this.choose(G,1,now)}, // neither one had it: a coin decides
  choose(G,play,now){if(!play)G.tm=1-G.tm;G.cur=G.fo[G.tm];gsEv(G,'in');this.turn(G,now)},
  said(G,x,now,force){G.lft=Math.max(1500,G.end-now);const i=force!=null?force:this.find(this.q(G),x,G.open);gsMark(G,i,i>=0?this.q(G).a[i].t:[],x);G.said=gsTxt(x);G.ok=i>=0;if(i>=0)this.add(G,i);else G.x++;G.dup=i<0&&force==null&&this.find(this.q(G),x)>=0;gsLog(G,G.cur,x,i,'p',G.dup?{d:1}:{});if(G.run&&G.dup)G.x--;gsEv(G,G.ok?'right':'wrong');gsGo(G,'heard',G.run?1100:2000,now)},
  steal(G,x,now,force){const i=force!=null?force:this.find(this.q(G),x,G.open);gsMark(G,i,i>=0?this.q(G).a[i].t:[],x);gsLog(G,G.cur,x,i,'s');G.said=gsTxt(x);G.ok=i>=0;if(i>=0)this.add(G,i);gsEv(G,G.ok?'right':'wrong');gsGo(G,'stolen',2600,now)},
  /* the round, added up from what was said. Without three strikes there was no steal, so the points go to the team that played */
  rows(G,ph){return ph=='fend'?[0,1].slice(0,G.run?1:G.fi).flatMap(w=>G.fd[w].map((x,k)=>({p:G.fp[w],x,i:this.fidx(G,w,k)}))):G.lg.map(e=>Object.assign({},e))},
  alts(G,n){return G.bk=='fend'?esQ(G,G.fq[n%5]).a:this.q(G).a},
  free(G,n){const a=this.alts(G,n).map((_,i)=>i);return G.bk=='fend'?a:a.filter(i=>!G.lg.some((e,m)=>m!=n&&e.i==i))},
  refix(G,n,i){if(G.bk=='fend'){G.ff=G.ff||[{},{}];G.ff[n/5|0][n%5]=i;return}G.lg[n].i=i;this.tally(G)},
  tally(G){const q=this.q(G),got=[...new Set(G.lg.map(e=>e.i).filter(i=>i>=0))],x=G.lg.filter(e=>e.h=='p'&&e.i<0&&!(G.run&&e.d)).length,s=G.lg.find(e=>e.h=='s');G.sc[G.wt]-=G.win;G.x=Math.min(3,x);G.pot=got.reduce((t,i)=>t+q.a[i].n*G.mul[G.rd],0);G.wt=!G.run&&x>=3&&s&&s.i>=0?1-G.tm:G.tm;G.clr=G.run&&got.length>=q.a.length?1:0;G.win=G.run?G.pot*100+(G.clr?5000:0):G.pot;G.sc[G.wt]+=G.win},
  end(G,t,now){G.un='';G.wt=t;G.win=G.run?G.pot*100+(this.all(G)?5000:0):G.pot;G.clr=G.run&&this.all(G)?1:0;G.sc[t]+=G.win;gsEv(G,'solve');gsGo(G,'end',2200,now)},
  fast(G,now){G.ft=G.run||G.sc[0]>=G.sc[1]?0:1;const m=this.mem(G,G.ft);G.fp=[m[0],m[1%m.length]];G.fd=[Array(5).fill(''),Array(5).fill('')];G.fi=0;G.fs=-1;gsEv(G,'bet');gsGo(G,'fin',G.run?6500:5000,now)},
  fgo(G,now){G.fs=-1;G.dp=Array(5).fill(0);gsEv(G,'open');gsGo(G,'fm',(G.run?45000:G.fi?70000:60000)+Math.min(30000,G.fq.reduce((t,i)=>t+this.xt(G,esQ(G,i))*.5,0)),now)},
  fidx(G,w,k){const f=G.ff&&G.ff[w][k];return f!=null?f:this.find(esQ(G,G.fq[k]),G.fd[w][k])},
  fres(G,w,k){const i=this.fidx(G,w,k);if(i<0||w&&i==this.fidx(G,0,k))return 0;return esQ(G,G.fq[k]).a[i].n},
  ftot(G){let t=0;for(let w=0;w<2;w++)for(let k=0;k<5;k++)if(w<G.fi||w==G.fi&&k<=G.fs&&G.ph!='fm')t+=this.fres(G,w,k);return t},
  fdone(G,now){gsEv(G,'none');gsGo(G,'fshow',1400,now);G.fs=-1},
  act:{buzz(G,p,x,now){if(G.ph!='buzz'&&G.ph!='read'||!G.fo.includes(p))return false;G.who=p;gsEv(G,'buzz');gsGo(G,'face',16000+GS.survey.xt(G),now)},
    say(G,p,x,now){const V=GS.survey;if(G.ph=='face'&&p==G.who)return V.face(G,x,now);if(G.run&&G.ph=='heard'&&G.x<3&&!V.all(G)&&gsTxt(x))V.turn(G,now);if(G.ph=='play'&&p==G.cur)return V.said(G,x,now);if(G.ph=='steal'&&p==G.cur)return V.steal(G,x,now);return false},
    choose(G,p,x,now){if(G.ph!='choose'||p!=G.cur)return false;return GS.survey.choose(G,+x,now)},
    draft(G,p,x){if(G.ph!='fm'||p!=G.fp[G.fi]||!Array.isArray(x)||!(x[0]>=0&&x[0]<5))return false;const V=GS.survey,k=x[0],q=esQ(G,G.fq[k]);G.fd[G.fi][k]=gsTxt(x[1]);if(G.fi){const i=V.find(q,x[1]);G.dp[k]=G.fd[0][k]&&(i>=0?i==V.find(q,G.fd[0][k]):gsSame(x[1]||'',[G.fd[0][k]]))?1:0}},
    done(G,p,x,now){if(G.ph!='fm'||p!=G.fp[G.fi])return false;GS.survey.fdone(G,now)}},
  bot(G,p){const say=(q,skip,ok)=>{const l=q.a.map((a,i)=>({a,i})).filter(z=>!skip.includes(z.i));if(!l.length||Math.random()>ok)return ES_WRONG[gsRnd(ES_WRONG.length)];let r=Math.random()*l.reduce((s,z)=>s+z.a.n,0);for(const z of l)if((r-=z.a.n)<=0)return z.a.t[0];return l[0].a.t[0]};
    if(G.ph=='buzz'&&G.fo.includes(p))return['buzz',0,500+gsRnd(3000)];if(G.ph=='face'&&p==G.who)return['say',say(this.q(G),G.open,.85),1900+gsRnd(1500)];if(G.ph=='choose'&&p==G.cur)return['choose',1,1800];
    if(G.ph=='play'&&p==G.cur)return['say',say(this.q(G),G.open,.82-.09*G.open.length),2400+gsRnd(2200)];if(G.ph=='steal'&&p==G.cur)return['say',say(this.q(G),G.open,.5),3000+gsRnd(2000)];
    if(G.ph=='fm'&&p==G.fp[G.fi]){const k=G.fd[G.fi].findIndex(x=>!x);if(k<0)return['done',0,900];const q=esQ(G,G.fq[k]),u=G.fi?this.find(q,G.fd[0][k]):-1;return['draft',[k,say(q,[u],.9)],1700+gsRnd(1500)]}return null},
  more:1,
  hide(v,p,G){const q=G.rd<G.N?this.q(G):null;v.q=q&&G.ph!='intro'?q.q:'';v.n=q?q.a.length:0;v.b=q?q.a.map((a,i)=>G.open.includes(i)?[a.t[0],a.n]:0):[];v.m=G.mul[Math.min(G.rd,G.N-1)];delete v.qs;delete v.used;delete v.f1;
    if(G.fq){delete v.fq;if(G.fd){v.fqs=G.ph=='fin'?[]:G.fq.map(i=>esQ(G,i).q);v.fr=[0,1].map(w=>[0,1,2,3,4].map(k=>w<G.fi||w==G.fi&&k<=G.fs&&G.ph!='fm'||G.ph=='over'&&w<=G.fi-1?[G.fd[w][k]||'—',this.fres(G,w,k)]:null));v.tot=this.ftot(G);
        const mine=G.ph=='fm'&&p==G.fp[G.fi];v.fd=mine?G.fd[G.fi]:null;v.cnt=G.fd[Math.min(1,G.fi)].filter(Boolean).length;if(G.ph=='fm'&&G.fi&&p==G.fp[1])v.fr[0]=v.fr[0].map(()=>null); // the second player doesn't get to see the first one's answers
        if(G.ph=='over'){v.best=G.fq.map(i=>esQ(G,i).a[0].t[0])}}}}};

/* ===== Off the Charts: real lists, and the further down the list your answer is, the more it's worth. Two misses and you lose what you've won on this list, so bank it in time ===== */
/* the made-up surveys from Everybody Says turn up here too, and say whose guess they are */
ES_DATA.forEach(q=>{if(q.a.length>=6)OC_DATA.push({e:'Claude',q:q.q,s:'According to Claude',u:'out of 100',x:[],a:q.a.slice(0,8).map(a=>({t:a.t,n:String(a.n)}))})});
const OC_OLD=e=>/^1[89]\d0s$/.test(e),OC_ERA={all:()=>true,old:OC_OLD,new:e=>/^20|Today/.test(e),world:e=>e=='World',google:e=>e=='Google'};
GS.charts={title:'Off the Charts',icon:'📊',min:3,max:6,
  make(P,o,used=[],own=null){if(own){const N=Math.min(o.len=='full'?7:4,own.length),ls=gsMix(own.map((_,i)=>i)).slice(0,N);return{k:'charts',own:own.map(q=>({e:'Yours',q:q.q,s:'Your own list',u:'points',x:[],a:q.a.map(a=>({t:a.t,n:String(a.n)}))})),o,P,ls,used:[],N,rd:0,sc:P.map(()=>0),st:gsRnd(P.length),open:[],by:[],pts:P.map(()=>0),miss:P.map(()=>0),out:P.map(()=>0),cur:-1,said:'',ok:null,run:0}}const N=o.len=='full'&&!o.run?7:4,ok=OC_ERA[o.era]||OC_ERA.all,all=gsMix(OC_DATA.map((_,i)=>i).filter(i=>ok(OC_DATA[i].e))),ls=[],me=i=>OC_DATA[i].e=='Claude',kind=i=>OC_DATA[i].s.split(',')[0].slice(0,22)+(OC_DATA[i].q.includes('song')?1:0);
    if(ok('Claude')){const c=all.filter(me),f=c.filter(i=>!used.includes(i));ls.push(...(f.length>1?f:c).slice(0,N>4?2:1))} // a mix: a couple of guesses among the real ones
    for(const pass of [i=>!used.includes(i)&&!ls.some(j=>kind(j)==kind(i)),i=>!used.includes(i),()=>true])for(const i of all)if(ls.length<N&&!me(i)&&!ls.includes(i)&&pass(i))ls.push(i);const mx=gsMix(ls);ls.splice(0,N,...mx); // different kinds of lists first, and nothing seen lately
    return{k:'charts',o,P,ls,used:ls.slice(),N,rd:0,sc:P.map(()=>0),st:gsRnd(P.length),open:[],by:[],pts:P.map(()=>0),miss:P.map(()=>0),out:P.map(()=>0),cur:-1,said:'',ok:null,run:o.run?1:0}},
  L:G=>(G.own||OC_DATA)[G.ls[G.rd]],mul:G=>G.rd==G.N-1?2:1,
  start(G,now){gsEv(G,G.rd?'open':'intro');G.how='';G.lg=[];G.un='';G.open=[];G.by=[];G.near=[];G.hint=[];G.hs=G.P.map(()=>0);G.cold=0;G.cur=-1;G.said='';G.ok=null;for(const k of ['pts','miss','out'])G[k]=G.P.map(()=>0);gsGo(G,'intro',3600,now)},
  find(L,x,skip=[]){const g=gsTxt(x);if(!g)return -1;const w=gsWords(g),dir=['west','north','south','east','new'].filter(d=>w.includes(d)),ok=t=>dir.every(d=>gsWords(t).includes(d)); // West Virginia isn't Virginia
    const look=l=>{const hit=f=>l.findIndex((a,i)=>!skip.includes(l==L.a?i:-1)&&f(l==L.a?a.t:a));const i=hit(t=>t.some(y=>gsWords(y).join(' ')==w.join(' ')));return i>=0?i:hit(t=>gsSame(g,t.filter(ok)))},ex=(l,f)=>l.findIndex((x,i)=>!(l==L.a&&skip.includes(i))&&gsWords(f(x)).join(' ')==w.join(' ')),e1=ex(L.a,x=>x.t[0]);if(e1>=0)return e1;const e2=ex(L.x,x=>x[0]);if(e2>=0)return 100+e2;const i=look(L.a);if(i>=0)return i;const j=look(L.x);if(j>=0)return 100+j;return L.e=='Claude'||L.e=='Yours'?L.a.findIndex((a,i)=>!skip.includes(i)&&gsAlike(g,a.t)):-1},
  turn(G,now,again){const n=G.P.length;if(G.open.length>=this.L(G).a.length||G.out.every(Boolean))return this.done(G,now);if(!again){let c=G.cur<0?(G.st+G.rd-1+n)%n:G.cur;do c=(c+1)%n;while(G.out[c]);G.cur=c}G.said='';G.ok=null;G.how='';gsGo(G,'play',(G.run?45000:35000)+gsMore(this.L(G).a.map(a=>a.t[0])),now)},
  /* a hint: the first letter and the length of a hidden answer. Everybody sees it, and that answer is worth half from then on */
  val:(G,i)=>(i+1)*(G.run?1000:10)*GS.charts.mul(G)/(G.hint[i]?2:1),
  mask:t=>t.replace(/ \(.*\)/,'').split(' ').map((w,j)=>[...w].map((c,k)=>j==0&&k==0||!/[\p{L}\d]/u.test(c)?c:'_').join('')).join('   '),
  /* what each player won on this list, played over again from what was said */
  tally(G){return G.P.map((_,p)=>{let t=0,m=0,o=0;for(const e of G.lg){if(e.p!=p||o)continue;if(e.h=='b')o=1;else if(e.d)continue;else if(e.i>=0&&e.i<100)t+=(e.i+1)*(G.run?1000:10)*this.mul(G)/(e.hn[e.i]?2:1);else if(e.i<0&&++m>1){t=0;o=1}}return t})},
  rows(G){return G.lg.map(e=>Object.assign({},e,e.h=='b'?{x:''}:{}))},alts(G){return this.L(G).a},
  free(G,n){return this.L(G).a.map((_,i)=>i).filter(i=>!G.lg.some((e,m)=>m!=n&&e.i==i))},
  refix(G,n,i){const was=this.tally(G);G.lg[n].i=i;this.tally(G).forEach((t,p)=>G.sc[p]+=t-was[p]);G.by=[];G.lg.forEach(e=>{if(e.i>=0&&e.i<100&&!e.d)G.by[e.i]=e.p})},
  give(G){const l=this.L(G).a.map((_,i)=>i).filter(i=>!G.open.includes(i)&&!G.hint[i]);if(!l.length)return false;G.hint[l[gsRnd(l.length)]]=1;G.cold=0;gsEv(G,'letter');return true},
  bank(G,p){G.sc[p]+=G.pts[p];G.out[p]=1},
  done(G,now){G.un='';G.P.forEach((_,p)=>{if(!G.out[p])this.bank(G,p)});G.cur=-1;gsEv(G,'solve');gsGo(G,'end',1500,now)},
  time(G,now){switch(G.ph){case 'intro':gsEv(G,'go');return this.turn(G,now);case 'play':return this.said(G,'',now);case 'heard':if(G.how=='hit')G.cold=0;else if(['near','miss','bust'].includes(G.how))G.cold++;G.free=0;if(!G.run&&G.cold>=Math.max(2,G.out.filter(o=>!o).length)&&!G.out.every(Boolean)&&this.give(G))G.free=1;return this.turn(G,now,G.how=='dup');
      case 'end':{const l=this.L(G).a.map((_,i)=>i).filter(i=>!G.open.includes(i));if(l.length){G.open.push(l[l.length-1]);gsEv(G,'flip');return gsGo(G,'end',l.length>1?900:600,now)}return gsGo(G,'src',9000,now)}
      case 'fix':return gsFixed(G,now);
      case 'src':G.rd++;if(G.rd<G.N)return this.start(G,now);G.rd--;gsEv(G,'over');return gsGo(G,'over',0,now)}},
  said(G,x,now,force){const L=this.L(G),p=G.cur;let i=force!=null?force:this.find(L,x,G.open);gsMark(G,i,i>=100?L.x[i-100]:i>=0?L.a[i].t:[],x);G.said=gsTxt(x);G.ok=false;
    if(force==null&&(i<0||i>=100)){const j=this.find(L,x);if(j>=0&&j<100){G.how='dup';G.un='';gsLog(G,p,x,-1,'p',{d:1});gsEv(G,'none');return gsGo(G,'heard',1500,now)}}
    gsLog(G,p,x,i>=100&&G.near.includes(i)?-1:i,'p',{hn:G.hint.slice()});
    if(i>=0&&i<100){G.how='hit';G.ok=true;G.open.push(i);G.by[i]=p;G.won=this.val(G,i);G.pts[p]+=G.won;G.at=i;gsEv(G,'right')}
    else if(i>=100&&!G.near.includes(i)){G.how='near';G.near.push(i);G.at=L.a.length+i-100;gsEv(G,'none')}
    else{G.how='miss';G.miss[p]++;if(G.miss[p]>=2){G.how='bust';G.lost=G.pts[p];G.pts[p]=0;G.out[p]=2;gsEv(G,'bust')}else gsEv(G,'wrong')}
    gsGo(G,'heard',G.how=='hit'?2200:2600,now)},
  act:{say(G,p,x,now){if(G.ph!='play'||p!=G.cur||!gsTxt(x))return false;GS.charts.said(G,x,now)},
    hint(G,p,x,now){if(G.ph!='play'||p!=G.cur||G.hs[p]>=(G.run?2:1)||!GS.charts.give(G))return false;G.un='';G.hs[p]++;G.end=Math.max(G.end,now+20000);G.dur=Math.max(G.dur,20000)},
    bank(G,p,x,now){if(G.ph!='play'||p!=G.cur)return false;G.un='';gsLog(G,p,'',0,'b');GS.charts.bank(G,p);G.how='bank';G.said='';G.ok=true;gsEv(G,'in');gsGo(G,'heard',1500,now)},
    next(G,p,x,now){if(G.ph!='src')return false;GS.charts.time(G,now)}},
  bot(G,p){if(G.ph!='play'||p!=G.cur)return null;const L=this.L(G),l=L.a.map((_,i)=>i).filter(i=>!G.open.includes(i)),r=Math.random(),m=this.mul(G)*(G.run?100:1);
    if(G.pts[p]&&(G.miss[p]&&r<.25+G.pts[p]/m/220||!G.miss[p]&&G.pts[p]/m>140&&r<.4))return['bank',0,2200+gsRnd(1500)];
    const wait=3000+gsRnd(3200);if(Math.random()<.7-.05*G.open.length&&l.length){const w=i=>(9-i)*(G.hint[i]?3:1);let t=Math.random()*l.reduce((s,i)=>s+w(i),0);for(const i of l)if((t-=w(i))<=0)return['say',L.a[i].t[0],wait]}
    if(L.x.length&&Math.random()<.4)return['say',L.x[gsRnd(L.x.length)][0],wait];return['say',ES_WRONG[gsRnd(ES_WRONG.length)],wait]},
  hide(v,p,G){const L=this.L(G),up=['end','src','over','fix'].includes(G.ph);v.e=L.e;v.q=L.q;v.n=L.a.length;v.m=this.mul(G);v.b=L.a.map((a,i)=>G.open.includes(i)?[a.t[0],a.n,G.by[i]==null?-1:G.by[i]]:0);v.hb=L.a.map((a,i)=>G.hint[i]&&!G.open.includes(i)?this.mask(a.t[0]):0);v.val=L.a.map((_,i)=>this.val(G,i));v.canh=G.ph=='play'&&p==G.cur&&G.hs[p]<(G.run?2:1)&&L.a.some((_,i)=>!G.hint[i]&&!G.open.includes(i));v.src=G.ph=='src'?L.s:'';v.un=L.u;v.xl=G.ph=='src'?L.x.slice(0,3).map(a=>a[0]):[];for(const k of ['ls','used','near','st','hint','cold'])delete v[k]}};
