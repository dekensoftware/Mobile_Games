/* ===== Double Take ===== 30 numbered squares. Find two alike to win a prize, and what's behind them, bit by bit, is a picture puzzle. Solve it and you keep what you've won.
   G.b is what's on each square: a place in TW_PRIZE, 'W' (wild: goes with anything) or 'T' (take: get a prize from somebody else; alone, it doubles the pot) ===== */
const twList=TW_PUZ.trim().split('\n').map(l=>{const [,k,a,z]=l.match(/^(\w) (.*?) = (.*)$/);return{k,a:a.split('|'),z:z.split(' / ').map(r=>r.split(' '))}});
const twPics=p=>p.z.flat().filter(t=>t[0]=='{').map(t=>t.slice(1,-1).replace('~',' '));
/* a picture by name: one of ours, one of Picture Reveal's drawings, or an emoji */
const twPic=n=>{if(TW_ART[n])return PEEK_S(TW_ART[n]);const p=PEEK_PICS.find(p=>p[0][0]=='<'&&p[1].split('|')[0]==n);return p?p[0]:TW_EMO[n]};
const twCan=p=>typeof peekCan!='function'||twPics(p).every(n=>peekCan(twPic(n))); // only puzzles this screen can draw
const twVal=l=>l.reduce((a,i)=>a+(i<0?1000:TW_PRIZE[i][2]),0);
/* every word counts here: "tiger" isn't "eye of the tiger". A slip or two is fine */
const twSame=(g,alts)=>{const near=(x,t)=>x==t||dtLev(x,t)<=(t.length>11?2:t.length>5?1:0),j=s=>dtNorm(s).replace(/ /g,''),raw=s=>s.toLowerCase().replace(/[^a-z0-9]/g,''),x=j(g),n=s=>j(dtNum(s));return !!x&&alts.some(a=>{if(dtDig(g)==dtDig(a)&&(near(x,j(a))||near(raw(g),raw(a)))||n(g)==n(a))return true;const w=gsWords(a),q=gsWords(g);return w.length>1&&w.join('').length>5&&w.join(' ')==q.join(' ')})};
/* ---------- the winner's circle: whoever is ahead after the last puzzle gets 15 squares hiding seven pairs of cars and one odd one out. Match all seven in 35 seconds and the last car matched is theirs.
   When nobody wins, the next try on this device gets five more seconds, up to 75, until somebody does (D.twX is the extra). The cars and their prices are Price Check's ---------- */
const TW_CLK=35,twCars=()=>{const c=PRC_DATA.map((d,i)=>i).filter(i=>PRC_DATA[i][2]>20000),k=i=>/^Honda Civic/.test(PRC_DATA[i][0]);let v=0;return gsMix(c).filter(i=>!k(i)||!v++).slice(0,8)}; // one Civic at a time: they look too much alike
const twCarN=i=>PRC_DATA[i][0].replace(/ (pickup|Hybrid|with a HEMI)$/,''),twCarP=i=>prcR(i);
GS.pairs={title:'Double Take',icon:'🧩',min:3,max:6,SOLVE:2000,more:1,
  /* is there a winner to play for a car? */
  ace(G){const m=Math.max(...G.sc);return m>0?G.lw>=0&&G.sc[G.lw]==m?G.lw:G.sc.indexOf(m):-1},
  circle(G,now){const p=this.ace(G);if(p<0)return false;const ids=twCars(),sec=Math.min(75,TW_CLK+(D.twX||0));G.car={ids,b:gsMix([...ids.slice(0,7),...ids]),done:Array(15).fill(0),sel:[],n:0,sec:Math.round(sec*(G.kid?1.5:1)),win:-1,sn:{},t:0,back:0,last:-1};G.who=G.cur=p;G.win=0;G.msg='';gsEv(G,'intro');gsGo(G,'rdy',G.run?0:20000,now);return true},
  race(G,now){gsEv(G,'go');gsGo(G,'race',1,now);G.dur=G.car.sec*1000;G.end=now+G.dur},
  carEnd(G,now){const c=G.car,p=G.cur;c.sel=[];if(c.n>6){c.win=c.last;G.win=twCarP(c.win);G.sc[p]+=G.win;D.twX=0}else{G.win=0;D.twX=Math.min(75-TW_CLK,(D.twX||0)+5);c.next=TW_CLK+D.twX}save(false);gsEv(G,c.win>=0?'solve':'none');gsGo(G,'cend',G.run?60000:13000,now)},
  /* two that don't match go back by themselves in a moment, or as soon as another square is picked */
  tick(G,now){const c=G.car;if(G.ph=='race'&&c.sel.length>1&&now>=c.back){c.sel=[];return true}return false},
  make(P,o,used=[]){const N=o.run?3:o.len=='full'?4:2,all=gsMix(twList.map((_,i)=>i)).filter(i=>twCan(twList[i])),f=all.filter(i=>!used.includes(i)),l=(f.length>=N?f:all).slice(0,N);
    // not two that are only letters, or two of the same kind of place, in one game when it can be helped
    const plain=i=>!twPics(twList[i]).length;for(let k=1;k<N;k++)if(plain(l[k])&&l.slice(0,k).some(plain)){const r=f.find(i=>!l.includes(i)&&!plain(i));if(r!=null)l[k]=r}
    return{k:'pairs',o,P,zs:l,used:l.slice(),N,rd:0,sc:P.map(()=>0),st:gsRnd(P.length),cur:-1,who:-1,run:o.run?1:0,x:0,sel:[],gone:[],b:[],got:P.map(()=>[]),said:''}},
  Z:G=>twList[G.zs[G.rd]],
  start(G,now){const pr=gsMix(TW_PRIZE.map((_,i)=>i)).slice(0,12);Object.assign(G,{b:gsMix([...pr,...pr,'W','W','W','W','T','T']),gone:Array(30).fill(0),sel:[],got:G.P.map(()=>[]),sn:{},t:0,x:0,pot:10000,who:-1,said:'',msg:'',all:0,lt:0,ok:null,win:0,cur:(G.st+G.rd)%G.P.length});gsEv(G,G.rd?'open':'intro');gsGo(G,'intro',3600,now)},
  left:G=>G.b.map((_,i)=>i).filter(i=>!G.gone[i]),
  one(G,now){G.sel=[];G.said='';G.msg='';if(this.left(G).length<2){G.gone=G.gone.map(()=>1);G.all=1;return this.ask(G,now)}gsGo(G,'one',G.run?30000:25000,now)},
  ask(G,now){G.said='';gsGo(G,'solve',(G.run?60000:35000)+gsMore(this.Z(G).a[0]),now)},
  next(G,now){G.cur=(G.cur+1)%G.P.length;if(G.all&&!G.run&&++G.lt>=G.P.length)return this.end(G,-1,now);this.one(G,now)},
  see(G,i){G.sn[i]=G.t},
  /* the second square is up: is it a pair? */
  pair(G,now){G.t++;const [a,b]=G.sel,A=G.b[a],B=G.b[b],p=G.cur,w=A=='W'||B=='W';G.sel.forEach(i=>this.see(G,i));if(A!==B&&!w){if(G.run)G.pot=Math.max(1000,G.pot-500);gsEv(G,'flip');return gsGo(G,'miss',G.run?1900:2300,now)}
    const X=A=='W'?B:A;if(w&&X!='W'){const t=G.b.findIndex((c,i)=>c===X&&i!=a&&i!=b&&!G.gone[i]);if(t>=0)G.sel.push(t)} // a wild card brings the real match with it
    if(X=='W'){G.got[p].push(-1);G.msg='Two wilds! $1,000'}
    else if(X=='T'){if(G.run){G.pot*=2;G.msg='The pot doubles!'}else{const q=G.got.map((l,i)=>i).filter(i=>i!=p&&G.got[i].length).sort((x,y)=>Math.max(...G.got[y].map(i=>twVal([i])))-Math.max(...G.got[x].map(i=>twVal([i]))))[0];if(q==null){G.got[p].push(-1);G.msg='Nothing to take, so have $1,000'}else{const l=G.got[q],m=l.reduce((x,i)=>twVal([i])>twVal([x])?i:x);l.splice(l.indexOf(m),1);G.got[p].push(m);G.msg=[q,m]}}}
    else{G.got[p].push(X);G.msg=''}gsEv(G,'right');gsGo(G,'hit',2700,now)},
  end(G,p,now){G.who=p;G.all=1;G.sel=[];G.gone=G.gone.map(()=>1);G.win=0;if(p>=0){G.lw=p;G.win=twVal(G.got[p])+(G.run?G.pot:this.SOLVE);G.sc[p]+=G.win}gsEv(G,p>=0?'solve':'none');gsGo(G,'won',G.run?60000:11000,now)},
  time(G,now){switch(G.ph){case 'intro':gsEv(G,'go');return this.one(G,now);
    case 'one':case 'two':{const l=this.left(G).filter(i=>!G.sel.includes(i));return void gsAct(G,G.cur,'pick',l[gsRnd(l.length)],now)}
    case 'miss':return this.next(G,now);
    case 'hit':G.sel.forEach(i=>G.gone[i]=1);G.sel=[];G.msg='';if(this.left(G).length<2||G.run)return this.one(G,now);return gsGo(G,'offer',14000,now);
    case 'offer':return this.one(G,now);case 'solve':return this.said(G,'',now);
    case 'heard':if(G.ok)return this.end(G,G.cur,now);if(G.run&&G.x>=3)return this.end(G,-1,now);return this.next(G,now);
    case 'won':G.rd++;if(G.rd<G.N)return this.start(G,now);G.rd--;if(this.circle(G,now))return;gsEv(G,'over');return gsGo(G,'over',0,now);
    case 'rdy':return this.race(G,now);case 'race':return this.carEnd(G,now);case 'cend':gsEv(G,'over');return gsGo(G,'over',0,now)}},
  /* a guess that was turned down can be put right once the puzzle is showing */
  rules(G){return G.ph!='won'||G.run?[]:(G.rl||[]).filter(e=>e.rd==G.rd&&e.p!=G.who).map(e=>({id:e.id,x:e.x,p:e.p,ok:0,q:'',a:this.Z(G).a[0],d:twVal(G.got[e.p])+this.SOLVE,from:G.who}))},
  rerule(G,id,now){const e=this.rules(G).find(e=>e.id==id);if(!e)return false;if(G.who>=0)G.sc[G.who]-=G.win;this.end(G,e.p,now);return G.win},
  said(G,x,now){G.said=gsTxt(x);G.ok=twSame(x,this.Z(G).a);if(!G.ok)G.x++;if(!G.ok&&!G.run&&!G.P[G.cur].b&&G.said){G.rn=(G.rn||0)+1;G.rl=[{id:G.rn,p:G.cur,x:G.said,rd:G.rd},...(G.rl||[]).filter(e=>e.rd==G.rd)].slice(0,8)}gsEv(G,G.ok?'in':'wrong');gsGo(G,'heard',G.ok?1100:2300,now)},
  act:{pick(G,p,x,now){if(!(G.ph=='one'||G.ph=='two')||p!=G.cur||!Number.isInteger(x)||x<0||x>29||G.gone[x]||G.sel.includes(x))return false;G.sel.push(x);if(G.ph=='two')return GS.pairs.pair(G,now);gsEv(G,'in');gsGo(G,'two',G.run?30000:25000,now)},
    solve(G,p,x,now){if(p!=G.cur||!(G.ph=='offer'||G.run&&G.ph=='one'))return false;gsEv(G,'in');GS.pairs.ask(G,now)},
    go(G,p,x,now){if(p!=G.cur||G.ph!='offer')return false;GS.pairs.one(G,now)},
    say(G,p,x,now){if(p!=G.cur||G.ph!='solve'||!gsTxt(x)&&!G.run)return false;GS.pairs.said(G,x,now)},
    never(G,p,x,now){if(p!=G.cur||G.ph!='solve'||G.all)return false;GS.pairs.one(G,now)}, // changed your mind before guessing
    next(G,p,x,now){if(G.ph!='won'&&!(G.ph=='cend'&&(p==G.cur||G.run)))return false;GS.pairs.time(G,now)},
    race(G,p,x,now){if(p!=G.cur||G.ph!='rdy')return false;GS.pairs.race(G,now)},
    car(G,p,x,now){const c=G.car;if(p!=G.cur||G.ph!='race'||!Number.isInteger(x)||x<0||x>14||c.done[x])return false;if(c.sel.length>1)c.sel=[];if(c.sel.includes(x))return false;c.sel.push(x);c.sn[x]=++c.t;if(c.sel.length<2){gsEv(G,'in');return}
      const [a,b]=c.sel;if(c.b[a]!==c.b[b]){c.back=now+900;gsEv(G,'flip');return}c.done[a]=c.done[b]=1;c.sel=[];c.last=c.b[a];c.n++;if(c.n>6)return GS.pairs.carEnd(G,now);gsEv(G,'right')}},
  /* the computers remember like people do: what was just turned over, mostly */
  bot(G,p){if(p!=G.cur)return null;if(G.ph=='rdy')return['race',0,6500];
    if(G.ph=='race'){const c=G.car,L=c.b.map((_,i)=>i).filter(i=>!c.done[i]),one=c.sel.length==1?c.sel[0]:-1,k=L.filter(i=>i!=one&&c.sn[i]&&Math.random()<Math.pow(.94,c.t-c.sn[i])),n=L.filter(i=>i!=one&&!c.sn[i]),r=l=>l[gsRnd(l.length)],w=800+gsRnd(600);if(one>=0){const m=k.find(i=>c.b[i]===c.b[one]);return['car',m??r(n.length?n:L.filter(i=>i!=one)),w]}const a=k.find(i=>k.some(j=>j!=i&&c.b[j]===c.b[i]));return['car',a??r(n.length?n:L),w]}
    if(!['one','two','offer','solve'].includes(G.ph))return null;const L=this.left(G),mem=L.filter(i=>G.sn[i]!=null&&Math.random()<.8*Math.pow(.9,G.t-G.sn[i])),wait=1500+gsRnd(1500),any=l=>l[gsRnd(l.length)];
    if(G.ph=='one'){for(const i of mem)if(G.b[i]!='W'&&mem.some(j=>j!=i&&G.b[j]===G.b[i]))return['pick',i,wait];const n=L.filter(i=>G.sn[i]==null);return['pick',any(n.length?n:L),wait]}
    if(G.ph=='two'){const a=G.sel[0],l=L.filter(i=>i!=a),m=mem.find(i=>i!=a&&(G.b[i]===G.b[a]||G.b[i]=='W'));if(m!=null)return['pick',m,wait];const n=l.filter(i=>G.sn[i]==null);return['pick',any(n.length?n:l),wait]}
    const f=1-L.length/30;if(G.ph=='offer')return[Math.random()<Math.pow(f,2)*.75?'solve':'go',0,wait];
    if(G.ph=='solve')return['say',Math.random()<(G.all?.4:.7)?this.Z(G).a[0]:any(twList).a[0],3000+gsRnd(2500)];return null},
  hide(v,p,G){v.wc=G.ph=='won'&&G.rd+1>=G.N&&this.ace(G)>=0?1:0;if(G.car){const c=G.car,all=G.ph=='cend';v.car={ids:c.ids,sec:c.sec,n:c.n,sel:c.sel,done:c.done,win:c.win,next:c.next,b:c.b.map((x,i)=>all||c.done[i]||c.sel.includes(i)?x:null)}}v.b=G.b.map((c,i)=>G.sel.includes(i)?c:null);v.z=G.zs[G.rd];v.val=G.got.map(twVal);delete v.zs;delete v.used;delete v.sn}};
/* the puzzle, drawn as one picture 600 by 400. Each line is as big as it can be and still fit with the rest */
let twCx;const twWide=s=>{twCx=twCx||document.createElement('canvas').getContext('2d');twCx.font='800 100px "Barlow Condensed",sans-serif';return twCx.measureText(s).width/100};
function twDraw(z){const p=twList[z],W=t=>t=='+'||t=='-'?.5:t=='—'?4:t[0]=='{'?1.15:t[0]=='['?twWide(t.slice(1,-1))+.7:t[0]=='_'?twWide(t.slice(1))*.5:t=='~'?1.2:twWide(t),gap=.24,wd=l=>l.reduce((a,t)=>a+W(t),0)+gap*(l.length-1),ht=l=>l[0]=='—'?.35:l.some(t=>t[0]=='{')?1.25:l[0][0]=='['?1.4:1,F=Math.min(190,570/Math.max(...p.z.map(wd)),380/p.z.reduce((a,l)=>a+ht(l),0));let y=(400-F*p.z.reduce((a,l)=>a+ht(l),0))/2,h='';
  for(const l of p.z){const H=ht(l)*F,c=y+H/2;let x=(600-wd(l)*F)/2;for(const t of l){const w=W(t)*F,tx=(s,z,f='#1b2a4a')=>`<text x="${(x+w/2).toFixed(1)}" y="${(c+z*.36).toFixed(1)}" font-size="${z.toFixed(1)}" text-anchor="middle" fill="${f}">${escHtml(s)}</text>`;
      if(t[0]=='{'){const a=twPic(t.slice(1,-1).replace('~',' ')),s=1.15*F;h+=a[0]=='<'?a.replace('<svg ',`<svg x="${(x+w/2-s/2).toFixed(1)}" y="${(c-s/2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" `):`<text class="em" x="${(x+w/2).toFixed(1)}" y="${(c+F*.34).toFixed(1)}" font-size="${(F*.95).toFixed(1)}" text-anchor="middle">${a}</text>`}
      else if(t=='—')h+=`<rect x="${x.toFixed(1)}" y="${(c-5).toFixed(1)}" width="${w.toFixed(1)}" height="10" rx="5" fill="#1b2a4a"/>`;else if(t=='~');
      else if(t=='+'||t=='-')h+=tx(t=='-'?'−':'+',F*.72,'#d9432f');else if(t[0]=='[')h+=`<rect x="${(x+4).toFixed(1)}" y="${(c-F*.6).toFixed(1)}" width="${(w-8).toFixed(1)}" height="${(F*1.2).toFixed(1)}" fill="none" stroke="#1b2a4a" stroke-width="10"/>`+tx(t.slice(1,-1),F);
      else h+=tx(t[0]=='_'?t.slice(1):t,t[0]=='_'?F*.5:F);x+=w+gap*F}y+=H}
  return`<svg viewBox="0 0 600 400" font-family="Barlow Condensed,sans-serif" font-weight="800">${h}</svg>`}
/* how it reads, for afterward: BEE + LEAF, IT OR, KNOT */
const twHow=z=>{const p=twList[z];return twPics(p).length?p.z.map(l=>l.join(' ').replace(/[{}]/g,'').replace(/~/g,' ').replace(/ - /g,' − ').replace(/^- /,'− ').toUpperCase()).join(', '):''};
