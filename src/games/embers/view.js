/* ---------- Embers: the screen ----------
   Map on top (or on the left on a wide screen), one panel below it, and the bar that ends the year.
   emU is what's being looked at; it isn't saved. Orders are carried out on S at once, with a copy kept for Undo. */
let emU={tab:'news',w:-1,mv:null,undo:[],busy:0,ret:'news'},emBg=null,emLast=null;
const emF=n=>{n=Math.round(n);return n.toLocaleString('en-US')},emSg=n=>(Math.round(n)>=0?'+':'−')+Math.abs(Math.round(n)),emS1=(n,w)=>`${n} ${w}${n==1?'':'s'}`;
const emBtn=(a,t,c='',x='')=>`<button data-e="${a}" class="${c}" ${x}>${t}</button>`;
const emShipTxt=s=>[['c','cruiser'],['r','raider'],['t','troopship']].filter(x=>s[x[0]]).map(x=>emS1(s[x[0]],x[1])).join(', ')||'no ships';
const emOwner=p=>p==0?'Yours':p<0?'Independent':p==EM_OLD?'The Old Empire':EM_WHO[p].s;
const EM_JICO={farm:'food',mine:'metal',ember:'ember',trade:'cred',lab:'sci',yard:'hull',fort:'fort'};
function emOpen(){ // the game's own rule changes from the Balance lab
  return D.set.embers||{};
}
function emSay(e){if(e)toast(e);return !e}
function emOrder(o){ // give an order, remembering how things stood
  const was=JSON.stringify(S),e=emDo(S,0,o);if(!emSay(e))return false;emU.undo.push(was);touched=true;emU.adv=null;render();save();return true}

/* ---- map ---- */
function emMapBox(){const c=$('emcv'),W=c.clientWidth,H=c.clientHeight,k=Math.min(W/104,H/121),kx=Math.min(W/105,k*1.36);return{W,H,k,kx,ox:(W-100*kx)/2,oy:(H-118*k)/2}} // a wide space stretches the map a little sideways
const emXY=(m,x,y)=>[m.ox+x*m.kx,m.oy+y*m.k];
function emDraw(fr){ // fr: 0 to 1 while a year plays out, showing the fleets of the year just past
  const c=$('emcv');if(!c||!c.clientWidth)return;const q=Math.min(3,Math.max(1,devicePixelRatio||1)),m=emMapBox(),G=S;if(c.width!=Math.round(m.W*q)||c.height!=Math.round(m.H*q)){c.width=Math.round(m.W*q);c.height=Math.round(m.H*q);emBg=null}
  const g=c.getContext('2d');g.setTransform(q,0,0,q,0,0);if(!emBg||emBg.s!=G.seed)emBg={s:G.seed,c:emSky(Math.round(m.W*q/1.5),Math.round(m.H*q/1.5),G.seed)};g.drawImage(emBg.c,0,0,m.W,m.H);
  const see=G.W.map((w,i)=>emSees(G,i)),kn=G.W.map((w,i)=>see[i]?{own:w.own,o:emOrbit(w),s:w.st[emOrbit(w)]||null,pop:w.pop}:G.seen[i]);
  // whose space it is
  g.globalCompositeOperation='lighter';G.W.forEach((w,i)=>{const k=kn[i];if(!k||k.own<0)return;const [x,y]=emXY(m,w.x,w.y),R=15*m.k,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,EM_COL[k.own]+(k.own==4?'30':'4a'));gr.addColorStop(1,EM_COL[k.own]+'00');g.fillStyle=gr;g.fillRect(x-R,y-R,2*R,2*R)});g.globalCompositeOperation='source-over';
  const line=(a,b,col,w,dash)=>{g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([])};
  if(G.P[0].alive)emSupply(G,0).link.forEach(([a,b])=>line(emXY(m,G.W[a].x,G.W[a].y),emXY(m,G.W[b].x,G.W[b].y),'rgba(79,214,194,.5)',1.6));
  const mv=emU.mv,sel=mv?mv.from:emU.w;
  if(mv&&mv.to>=0)line(emXY(m,G.W[mv.from].x,G.W[mv.from].y),emXY(m,G.W[mv.to].x,G.W[mv.to].y),'#fff',2,[6,5]);
  const fs=Math.max(9.5,Math.min(13,m.k*2.75));g.textAlign='center';
  G.W.forEach((w,i)=>{const [x,y]=emXY(m,w.x,w.y),k=kn[i],r=(w.t=='throne'?4.6:2.1+Math.sqrt(k?k.pop:4)*.42)*m.k,px=Math.round(r*2.5*q/8)*8;
    g.globalAlpha=k?(see[i]?1:.62):.4;const im=emPlanet(w.t,w.look,Math.max(24,px));g.drawImage(im,x-r*1.25,y-r*1.25,r*2.5,r*2.5);
    if(k&&k.own>=0){g.strokeStyle=EM_COL[k.own];g.lineWidth=k.own==0?2:1.6;if(!see[i])g.setLineDash([3,3]);g.beginPath();g.arc(x,y,r*1.22,0,7);g.stroke();g.setLineDash([]);if(k.own<4&&G.P[k.own].cap==i){g.beginPath();g.arc(x,y,r*1.22+3,0,7);g.lineWidth=1;g.stroke()}}
    g.globalAlpha=1;if(sel==i||mv&&mv.to==i||emU.adv&&(emU.adv.o.to===i||emU.adv.o.w===i&&emU.adv.o.to==null)){g.strokeStyle=emU.adv&&sel!=i?'#ffd75e':'#fff';g.lineWidth=2.2;g.beginPath();g.arc(x,y,r*1.22+6,0,7);g.stroke()}
    g.font=`600 ${fs}px Barlow,sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(6,9,18,.8)';g.lineJoin='round';g.fillStyle=k?(k.own==0?'#bff5ea':'#e6ebf5'):'#9aa5b8';const ty=y+r*1.22+fs+1;g.strokeText(w.n,x,ty);g.fillText(w.n,x,ty);
  });
  G.W.forEach((w,i)=>{const [x,y]=emXY(m,w.x,w.y),k=kn[i],r=(w.t=='throne'?4.6:2.1+Math.sqrt(k?k.pop:4)*.42)*m.k;
    if(k&&k.s&&emCount(k.s)){const n=emCount(k.s),t=''+n,bx=x+r*1.05,by=y-r*1.05,bw=fs*.62*t.length+fs+5;g.fillStyle='rgba(8,11,20,.9)';g.strokeStyle=EM_COL[k.o];g.lineWidth=1.4;g.beginPath();g.roundRect?g.roundRect(bx-4,by-fs*.75,bw,fs*1.45,5):g.rect(bx-4,by-fs*.75,bw,fs*1.45);g.fill();g.stroke();g.fillStyle=EM_COL[k.o];g.beginPath();g.moveTo(bx+fs*.75,by);g.lineTo(bx-.5,by-fs*.36);g.lineTo(bx-.5,by+fs*.36);g.fill();g.textAlign='left';g.font=`700 ${fs}px Barlow,sans-serif`;g.fillText(t,bx+fs*.75+2.5,by+fs*.36);g.textAlign='center'}
    if(k&&w.own==0&&w.un>45||w.own==0&&emBlockaded(G,w)){g.fillStyle='#ff7a45';g.font=`700 ${fs+3}px Barlow,sans-serif`;g.fillText('!',x-r*1.35,y-r*.7)}
    if(w.own==0&&w.proj||see[i]&&w.proj&&w.proj.x=='beacon'){g.fillStyle='#ffd98a';g.font=`${fs+1}px sans-serif`;g.fillText('✦',x-r*1.3,y+r*.9)}
  });
  const F=fr!=null&&emLast?emLast.F:G.F;
  F.forEach(f=>{const A=G.W[f.a],B=G.W[f.b],t=Math.min(1,(f.tot-f.left+(fr||0))/f.tot),fx=A.x+(B.x-A.x)*t,fy=A.y+(B.y-A.y)*t;if(f.p&&!G.W.some(w=>w.own==0&&Math.hypot(w.x-fx,w.y-fy)<=G.R.range*1.15)&&G.W[f.b].own!=0&&!(G.spy[f.p]>=G.year))return;
    const a=emXY(m,fx,fy),b=emXY(m,B.x,B.y);line(a,b,EM_COL[f.p]+'99',1.3,[2,5]);const big=f.s.c?'c':f.s.t?'t':'r';emShipArt(g,big,a[0],a[1],Math.max(.55,m.k*.16),EM_COL[f.p],Math.atan2(b[1]-a[1],b[0]-a[0]));
    if(fr==null){g.font=`700 ${fs-.5}px Barlow,sans-serif`;g.textAlign='left';const t=`${emCount(f.s)} · ${f.left}y`;g.lineWidth=3;g.strokeStyle='rgba(6,9,18,.85)';g.strokeText(t,a[0]+9,a[1]-6);g.fillStyle=EM_COL[f.p];g.fillText(t,a[0]+9,a[1]-6);g.textAlign='center'}});
  if(fr>.75&&emLast)G.news.forEach(n=>{if(n.see&&['took','took2','fell','lost','won','siege','rebel','pirate'].includes(n.k)&&n.w!=null){const [x,y]=emXY(m,G.W[n.w].x,G.W[n.w].y),z=(fr-.75)*4,R=(4+z*9)*m.k,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(255,236,190,${1-z})`);gr.addColorStop(.4,`rgba(255,130,50,${.8*(1-z)})`);gr.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}});
}

/* ---- panel pieces ---- */
function emTop(f){const P=S.P[0],it=(k,v,d,t)=>`<div class="emres" title="${t}">${emIco(k)}<b>${v}</b><i class="${d&&d[0]=='−'?'neg':''}">${d}</i></div>`;
  return it('food',emF(P.food),emSg(f.netFood),'Food')+it('metal',emF(P.metal),emSg(f.metal-f.metalUse),'Metal')+it('ember',emF(P.ember),emSg(f.ember),'Ember, the fuel for ships')+it('cred',emF(P.cred),emSg(f.netCred),'Credits')+it('sci',P.age<4?emF(P.sci)+'<small>/'+emAgeCost(S,0)+'</small>':'✓',emSg(f.sci),'Research')}
const emBar=(v,c)=>`<span class="embar"><i style="width:${Math.max(0,Math.min(100,v))}%;background:${c}"></i></span>`;
function emYield(w,hop,j){const o=emOut(S,w,hop,j,true);if(j=='fort')return'Guns ×3';const k=EM_JOBS[j][1];return j=='yard'?`${Math.round(o.hull)} metal a year into ships`:`+${Math.round(j=='trade'?o.cred:o[k])}`}
function emMood(q){const a=emRel(S,0,q).att[q]+S.P[0].rep;return a>45?'Warm':a>15?'Friendly':a>-15?'Cool':a>-45?'Sour':'Furious'}
function emNewsPanel(){
  const G=S,nw=G.news.filter(n=>n.see),pri=['beacon','wrath','took','fell','cap','wonder','joined','rebel','dead','war','won','lost','siege','age','hungry','broke','cut','peace','pirate','free','start'],lead=nw.slice().sort((a,b)=>(!!b.big-!!a.big)||((pri.indexOf(a.k)+99)%99-(pri.indexOf(b.k)+99)%99))[0];
  let h=`<canvas id="emsc" class="emscene"></canvas><h2 class="emh">${G.year==1&&!G.over?'The first year':'News of year '+(G.over?G.year:G.year-1)}</h2>`;
  G.inbox.forEach((m,i)=>{const face=m.q?emFace(m.q):'',t=m.ev?EM_EV[m.ev].t(G,G.W[m.w]):`${EM_WHO[m.q].n} offers ${m.d=='peace'?`a treaty: no fighting for ${G.R.treaty} years`:`a trade pact worth about ${Math.round(emPactPay(G,0,m.q))} credits a year to each of you`}.`;
    h+=`<div class="emcard ask">${face}<div><p>${t}</p>${m.done?`<p class="emans">${m.res}</p>`:`<div class="emrow">${m.ev?emBtn('yes',EM_EV[m.ev].a[0],'',`data-i="${i}"`)+emBtn('no',EM_EV[m.ev].b[0],'',`data-i="${i}"`):emBtn('yes','Accept','go',`data-i="${i}"`)+emBtn('no','Decline','',`data-i="${i}"`)}</div>`}</div></div>`});
  h+=nw.length?`<ul class="emnews">${nw.slice().sort((a,b)=>!!b.big-!!a.big).map(n=>`<li class="k-${n.k}${n.big?' embig':''}" ${n.w!=null?`data-e="see" data-w="${n.w}"`:''}><i style="background:${n.p>=0&&n.p<5?EM_COL[n.p]:EM_COL['-1']}"></i>${n.t}</li>`).join('')}</ul>`:'<p class="emnote">A quiet year. The mines ran, the farms grew, and nobody shot at you.</p>';
  if(G.year==1&&!G.tut)h+=`<div class="emcard"><div><p><b>Where to begin.</b> Tap one of your worlds on the map to choose its job. You start with a small fleet at ${G.W[G.P[0].cap].n}, enough to take an independent world nearby. Then end the year and see what happens. The Advisor button makes a suggestion.</p>${emBtn('t-learn','New to this? Learn to play')}</div></div>`;
  h+='<h3>Standing</h3>'+emStand();
  const ev=G.inbox.find(m=>m.ev&&!(lead&&lead.big));emU.scene=ev?[ev.ev,G.W[ev.w],0]:[lead?lead.k:'',lead&&lead.w!=null?G.W[lead.w]:G.W[Math.max(0,G.P[0].cap)],lead?lead.p:0];return h}
function emStand(){const s=[0,1,2,3].map(p=>emScore(S,p)),mx=Math.max(...s,1);return`<div class="emstand">${[0,1,2,3].sort((a,b)=>s[b]-s[a]).map(p=>`<div><span>${EM_WHO[p].s}</span>${emBar(s[p]/mx*100,EM_COL[p])}<b>${S.P[p].alive?s[p]:'gone'}</b></div>`).join('')}</div>`}
function emWorldPanel(i){
  const G=S,w=G.W[i],T=EM_T[w.t],see=emSees(G,i),k=see?null:G.seen[i],mine=w.own==0;let h=`<div class="emwh"><canvas id="empl" width="220" height="220"></canvas><div><h2 class="emh">${w.n}</h2><p class="emnote">${T.n}</p>`;
  if(!see&&!k)return h+`<p>Your old charts show where it is, and nothing more. Send ships, or take a world closer to it.</p></div></div><div class="emrow">${emBtn('to','Send ships here','go')}</div>`;
  const own=see?w.own:k.own,pop=see?w.pop:k.pop,job=see?w.job:k.job,guns=see?w.guns:k.guns,o=see?emOrbit(w):k.o,sh=see?(o>=0?w.st[o]:null):k.s;
  h+=`<p><b style="color:${EM_COL[own]}">${emOwner(own)}</b>${own>=0&&own<4&&G.P[own].cap==i?' · capital':''}${see?'':` · last seen in year ${k.y}`}</p><p>${pop.toFixed(1)} million people${mine?` of ${T.cap}`:''} · ${EM_JOBS[job][0]}</p></div></div>`;
  if(mine){const sup=emSupply(G,0),hop=sup.hop[i],tr=[];
    if(emBlockaded(G,w))tr.push('An enemy fleet is overhead. Nothing gets in or out.');else if(hop<0)tr.push('Cut off: no supply line reaches it. Hold a world in between, or make one nearby a fortress.');
    if(w.sh)tr.push(`Changing over: half output for ${emS1(w.sh,'more year')}.`);if(w.un>=30)tr.push(w.un>70?'Close to rebellion. Ships in orbit help calm it.':'People here are restless.');
    if(w.proj)tr.push(`Building ${EM_WON[w.proj.x].n[0].toLowerCase()+EM_WON[w.proj.x].n.slice(1)}: ${emS1(w.proj.left,'year')} to go.`);
    if(tr.length)h+=`<p class="emwarn">${tr.join('<br>')}</p>`;
    h+=`<div class="emfacts"><div>Unrest ${emBar(w.un,w.un>60?'#f0596b':'#f2a14e')}</div><div>Ember in the ground <b>${emF(w.em)}</b></div><div>${hop?`Links to the capital <b>${hop<0?'none':hop}</b>`:'<b>Your capital</b>'}</div><div>Guns <b>${Math.round(w.guns)}</b></div></div>`;
    h+=`<h3>What should ${w.n} do?</h3><div class="emjobs">${Object.keys(EM_JOBS).map(j=>emBtn('job',`${emIco(EM_JICO[j])}<b>${EM_JOBS[j][0]}</b><small>${emYield(w,Math.max(0,hop),j)}</small>`,w.job==j?'on':'',`data-j="${j}"`)).join('')}</div>`;
    if(w.job=='yard')h+=`<h3>Building</h3><div class="emjobs three">${['r','c','t'].map(x=>emBtn('build',`<b>${EM_SHIPS[x].n[0].toUpperCase()+EM_SHIPS[x].n.slice(1)}s</b><small>${Math.round(emCost(G,0,x)*10)/10} metal each</small>`,w.b==x?'on':'',`data-b="${x}"`)).join('')}</div><p class="emnote">Raiders are fast and cheap. Cruisers win battles. Only troopships can take a world.</p><div class="emrow">${emBtn('pause',w.b?'Stop building (free)':'Start building again (free)')}</div>`;
    h+=`<h3>In orbit</h3><p>${sh&&o==0?emShipTxt(sh):o>0?`<b style="color:${EM_COL[o]}">${EM_WHO[o].s}</b>: ${emShipTxt(sh)}`:'No ships here.'}</p>`;
    const wo=Object.keys(EM_WON).filter(x=>G.wonders[x]==null&&G.P[0].age>=EM_WON[x].age);
    h+=`<div class="emrow">${w.st[0]?emBtn('from','Send ships','go'):''}${wo.length&&!w.proj?emBtn('wond','Build a wonder'):''}</div>`;
  }else{
    const need=emTroopsNeeded(G,w);
    h+=`<div class="emfacts"><div>In orbit <b>${sh?(o==0?'your ':'')+emShipTxt(sh):'nothing'}</b></div><div>Guns <b>${Math.round(guns)}</b></div><div>Troopships to take it <b>about ${need}</b></div><div>Ember in the ground <b>${emF(w.em)}</b></div></div>`;
    if(w.t=='throne')h+=`<p class="emnote">The heart of the Old Empire. Its guard shrinks a little every year. Hold it for ${G.R.hold} years and you win.</p>`;
    if(w.proj&&see)h+=`<p class="emwarn">${EM_WON[w.proj.x].n} is being built here: ${emS1(w.proj.left,'year')} to go.</p>`;
    if(own==-1){const inf=w.inf[0]||0,ot=Object.entries(w.inf).filter(e=>e[0]!='0'&&e[1]>0).sort((a,b)=>b[1]-a[1])[0];
      h+=`<h3>Winning them over</h3><div class="emfacts one"><div>Your envoys ${emBar(inf,EM_COL[0])}</div>${ot&&see?`<div>${EM_WHO[ot[0]].s}’s envoys ${emBar(ot[1],EM_COL[ot[0]])}</div>`:''}</div><p class="emnote">Fill the bar first and the world joins you without a fight. One envoy a year each.</p>`}
    h+=`<div class="emrow">${emBtn('to','Send ships here','go')}${own==-1?emBtn('envoy',`Send an envoy · ${emEnvoyCost(w)} credits`):own>0&&own<4?emBtn('who','Talk to '+EM_WHO[own].s,'',`data-q="${own}"`):''}</div>`;
    if(w.st[0])h+=`<div class="emrow">${emBtn('from','Move your fleet from here')}</div>`}
  return h}
function emMovePanel(){
  const G=S,m=emU.mv;if(m.from<0)return`<h2 class="emh">You have no ships to send</h2><p>Give a world the job of shipyard first.</p><div class="emrow">${emBtn('x','Back')}</div>`;
  const A=G.W[m.from],at=emShips(A,0);let h=`<h2 class="emh">${m.to<0?'Send ships from '+A.n:A.n+' → '+G.W[m.to].n}</h2>`;
  if(m.to<0)h+='<p class="emask">Tap where they should go on the map.</p>';
  h+=['c','r','t'].filter(k=>at[k]).map(k=>`<div class="emstep"><span>${EM_SHIPS[k].n[0].toUpperCase()+EM_SHIPS[k].n.slice(1)}s</span>${emBtn('less','−','',`data-k="${k}" aria-label="One less"`)}<b>${m.s[k]}<small> of ${at[k]}</small></b>${emBtn('more','+','',`data-k="${k}" aria-label="One more"`)}${emBtn('all',m.s[k]==at[k]?'None':'All','',`data-k="${k}"`)}</div>`).join('');
  if(m.to>=0&&emCount(m.s)){const t=emTrip(G,0,m.from,m.to,m.s),B=G.W[m.to],see=emSees(G,m.to),k=G.seen[m.to],own=see?B.own:k?k.own:null;
    h+=`<div class="emfacts"><div>Arrives <b>${t.yrs==1?'next year':'in '+t.yrs+' years'}</b></div><div class="${t.ember>G.P[0].ember?'neg':''}">Ember <b>${t.ember} of ${emF(G.P[0].ember)}</b></div></div>`;
    if(own!==0){if(own==null)h+='<p class="emwarn">You know nothing about this world. They’d be flying in blind.</p>';
      else{const o=see?emOrbit(B):k.o,ds=o>0?(see?B.st[o]:k.s):null,q=emOdds(G,0,m.s,o,ds,see?B.guns:k.guns),need=emTroopsNeeded(G,B),lose=q>1?.85*Math.pow(1/q,1.5):.7,left=Math.floor(m.s.t*(1-lose));
        const od=q>=2.2?['The battle should be easy.','good']:q>=1.45?['You should win the battle.','good']:q>=1.05?['It could go either way, leaning yours.','mid']:q>=.8?['It could go either way, leaning theirs.','mid']:['You would lose this battle.','bad'];
        h+=`<p class="emodds ${od[1]}">${od[0]}${q>1.05&&q<90?` Expect to lose about ${Math.round(lose*100)}% of your ships.`:''}<br>${q>1?(left>=need?`Enough troopships should be left to take the world (${need} needed).`:left?`About ${left} troopships would be left, and you need ${need}. Without them you can only blockade.`:`Without troopships you can only blockade it. It takes about ${need}.`):''}${see?'':` That’s based on what you saw in year ${k.y}.`}</p>`;
        if(own>0&&own<4){const r=emRel(G,0,own);h+=`<p class="emwarn">${r.s=='peace'?`Your treaty with ${EM_WHO[own].s} forbids this. Declare war first, on the Rivals tab.`:r.s=='war'?'':`This means war with ${EM_WHO[own].n}.`}</p>`}}}}
  h+=`<div class="emrow">${emBtn('x','Cancel')}${m.to>=0&&emBtn('swap','From another world')}${m.to>=0?emBtn('send','Send them · 1 order','go',emCount(m.s)?'':'disabled'):''}</div>`.replace('false','');return h}
function emListPanel(){const G=S,sup=emSupply(G,0);const m=emMine(G,0).sort((a,b)=>G.W[b].pop-G.W[a].pop),fl=G.F.filter(f=>f.p==0);
  let h=`<h2 class="emh">${emS1(m.length,'world')}</h2><div class="emlist">${m.map(i=>{const w=G.W[i],hop=sup.hop[i],o=emOut(G,w,hop),k=EM_JOBS[w.job][1];return`<button data-e="see" data-w="${i}"><canvas data-pl="${i}" width="72" height="72"></canvas><span><b>${w.n}</b><small>${w.pop.toFixed(1)}m · ${w.st[0]?emCount(w.st[0])+' ships':'no ships'}${hop<0?' · <em>cut off</em>':''}${w.un>=30?' · <em>restless</em>':''}${w.sh?' · changing over':''}</small></span><span class="emj">${emIco(EM_JICO[w.job])}${w.job=='fort'?'':w.job=='yard'?(w.b?EM_SHIPS[w.b].n+'s':'stopped'):'+'+Math.round(w.job=='trade'?o.cred:o[k])}</span></button>`}).join('')}</div>`;
  if(fl.length)h+=`<h3>On the way</h3><ul class="emnews">${fl.map(f=>`<li data-e="see" data-w="${f.b}"><i style="background:${EM_COL[0]}"></i>${emShipTxt(f.s)} to ${G.W[f.b].n}, ${f.left==1?'arriving next year':'arriving in '+f.left+' years'}</li>`).join('')}</ul>`;
  const f=emFlow(G,0);h+=`<h3>The books, each year</h3><div class="emfacts"><div>Worlds earn <b>${emSg(f.cred)}</b></div><div>Trade pacts <b>${emSg(f.pact)}</b></div><div>Keeping ships <b>${emSg(-f.wage)}</b></div><div>Luxuries <b>${emSg(-f.lux)}</b></div><div>Farms grow <b>${emSg(f.food)}</b></div><div>People eat <b>${emSg(-f.eat)}</b></div><div>Mines dig <b>${emSg(f.metal)}</b></div><div>Shipyards use <b>${emSg(-f.metalUse)}</b></div></div><p class="emnote">Every new age makes people expect more luxuries. Food that won’t fit in the stores is sold.</p>`;return h}
function emAgePanel(){const G=S,P=G.P[0],c=emAgeCost(G,0),AN=['First','Second','Third','Fourth'];let h='';
  if(P.age<4){const rdy=P.sci>=c;h+=`<h2 class="emh">${rdy?'Choose your '+AN[P.age]+' Age':'Toward the '+AN[P.age]+' Age'}</h2>${rdy?'':emBar(P.sci/c*100,'#ab97ff')+`<p class="emnote">${emF(P.sci)} of ${c} research</p>`}<div class="emtech">${EM_AGES[P.age].map(t=>`<div class="emcard"><div><b>${t[1]}</b><p>${t[2]}</p>${rdy?emBtn('tech','Choose this','go',`data-x="${t[0]}"`):''}</div></div>`).join('')}</div><p class="emnote">You can only ever have one of the two. Choosing doesn’t use an order.</p>`}
  else h+='<h2 class="emh">The Fourth Age</h2><p class="emnote">There’s nothing left to learn that the old empire knew.</p>';
  if(P.tech.length)h+=`<h3>What you’ve learned</h3><ul class="emnews">${P.tech.map((x,i)=>{const t=EM_AGES[i].find(y=>y[0]==x);return`<li><i style="background:#ab97ff"></i><b>${t[1]}.</b> ${t[2]}</li>`}).join('')}</ul>`;
  h+=`<h3>Wonders</h3>${Object.entries(EM_WON).map(([x,X])=>{const at=G.wonders[x],b=G.W.findIndex(w=>w.own==0&&w.proj&&w.proj.x==x),k=emWonCost(G,x),can=at==null&&b<0&&P.age>=X.age;
    return`<div class="emcard${at!=null?' done':''}"><div><b>✦ ${X.n}</b><p>${X.d}</p><p class="emnote">${at!=null?`Stands on ${G.W[at].n}${G.W[at].own==0?', which is yours':G.W[at].own>0&&G.W[at].own<4?`, held by ${EM_WHO[G.W[at].own].s}`:''}. Whoever holds the world has the wonder.`:b>=0?`You’re building it on ${G.W[b].n}: ${emS1(G.W[b].proj.left,'year')} to go.`:`${k.cred} credits, ${k.metal} metal, ${k.yrs} years${P.age<X.age?` · needs the ${AN[X.age-1]} Age`:''}`}</p>${can?emBtn('wonx','Build it','go',`data-x="${x}" ${P.cred<k.cred||P.metal<k.metal?'disabled':''}`):''}</div></div>`}).join('')}`;
  const th=G.W[0].own,rk=[0,1,2,3].sort((a,b)=>emScore(G,b)-emScore(G,a)).indexOf(0)+1;
  h+=`<h3>Ways to win</h3><div class="emways"><div><b>The throne</b><span>Hold the Throneworld ${G.R.hold} years in a row.</span>${emBar(P.hold/G.R.hold*100,'#e4e8f2')}</div><div><b>The Beacon</b><span>Reach the Fourth Age and light it.</span>${emBar(P.age*20+(G.W.some(w=>w.own==0&&w.proj&&w.proj.x=='beacon')?10:0),'#ffb35c')}</div><div><b>The fortune</b><span>Have ${emF(G.R.bank)} credits at the end of a year.</span>${emBar(P.cred/G.R.bank*100,'#f2c14e')}</div><div><b>The long game</b><span>Have the highest score after year ${G.R.years}. You’re ${['first','second','third','last'][rk-1]} now.</span></div></div>`;return h}
function emWill(q,d){const v=emWilling(S,q,0,d);return v>15?'likely':v>-12?'could go either way':'unlikely'}
function emRivalPanel(){const G=S,me=emStrength(G,0);let h=G.reply?`<div class="emcard ask">${emFace(G.reply.q)}<div><p class="emquote">“${G.reply.t}”</p></div></div>`:'';
  h+=[1,2,3].map(q=>{const W=EM_WHO[q],P=G.P[q],r=emRel(G,0,q),kn=G.W.filter((w,i)=>emSees(G,i)?w.own==q:(G.seen[i]||{}).own==q).length,st=emStrength(G,q)/Math.max(1,me);if(!P.alive)return`<div class="emriv gone">${emFace(q)}<div><h2 class="emh">${W.n}</h2><p>Gone. ${W.f[0].toUpperCase()+W.f.slice(1)} is a story people tell now.</p></div></div>`;
    const rel=r.s=='war'?'<em>At war with you</em>':r.s=='peace'?`Treaty until year ${r.till}`:'No agreement',ex=(r.pact?' · trade pact':'')+(r.map>G.year?' · shared charts':'');
    return`<div class="emriv" style="--o:${EM_COL[q]}">${emFace(q)}<div><h2 class="emh">${W.n}</h2><p class="emnote">${W.d}${W.perk?' '+W.perk:''}</p><p>${rel}${ex}</p><p>Mood: <b>${emMood(q)}</b> · Strength: <b>${st>1.6?'far stronger than you':st>1.15?'stronger than you':st>.85?'about your equal':st>.55?'weaker than you':'much weaker than you'}</b> · Worlds you know of: <b>${kn}</b></p>${P.age?`<p>Learned: ${P.tech.map((x,i)=>EM_AGES[i].find(y=>y[0]==x)[1]).join(', ')}</p>`:''}
    <div class="emrow w">${r.s!='peace'?emBtn('deal',`Offer a treaty<small>${emWill(q,'peace')}</small>`,'',`data-q="${q}" data-d="peace"`):''}${r.s!='war'&&!r.pact?emBtn('deal',`Offer a trade pact<small>${emWill(q,'pact')}</small>`,'',`data-q="${q}" data-d="pact"`):''}${r.s!='war'&&!(r.map>G.year)?emBtn('deal',`Share charts<small>${emWill(q,'maps')}</small>`,'',`data-q="${q}" data-d="maps"`):''}${emBtn('deal','Send a gift<small>60 credits</small>','',`data-q="${q}" data-d="gift"`)}${G.spy[q]>=G.year?'':emBtn('spy','Send spies<small>40 credits, 5 years</small>','',`data-q="${q}"`)}${r.s!='war'?emBtn('deal','Declare war','warb',`data-q="${q}" data-d="war"`):''}</div></div></div>`}).join('');
  return h+'<p class="emnote">Each of these uses one of your orders. Breaking a treaty hurts your name with everyone.</p>'}
function emWonderPick(i){const P=S.P[0];return`<h2 class="emh">Build on ${S.W[i].n}</h2>${Object.keys(EM_WON).filter(x=>S.wonders[x]==null&&P.age>=EM_WON[x].age).map(x=>{const c=emWonCost(S,x);return`<div class="emcard"><div><b>✦ ${EM_WON[x].n}</b><p>${EM_WON[x].d}</p><p class="emnote">${c.cred} credits, ${c.metal} metal, ${c.yrs} years. ${S.W[i].n} makes less while it’s building.</p>${emBtn('wonat','Build it here','go',`data-x="${x}" ${P.cred<c.cred||P.metal<c.metal?'disabled':''}`)}</div></div>`}).join('')}<div class="emrow">${emBtn('x','Back')}</div>`}
function emAdvPanel(){const a=emU.adv,o=a.o,G=S;let t='';
  if(o.k=='job')t=o.job=='yard'&&G.W[o.w].job=='yard'?`Have ${G.W[o.w].n} build ${EM_SHIPS[o.b].n}s.`:`Turn ${G.W[o.w].n} over to ${EM_JOBS[o.job][0].toLowerCase()}.`;else if(o.k=='move')t=`Send ${emShipTxt(o.s)} from ${G.W[o.w].n} to ${G.W[o.to].n}.`;else if(o.k=='envoy')t=`Send an envoy to ${G.W[o.w].n}.`;else if(o.k=='wonder')t=`Build ${EM_WON[o.x].n} on ${G.W[o.w].n}.`;
  return`<div class="emcard ask adv"><div><b>Your advisor</b><p>${t} ${a.why}</p><div class="emrow">${emBtn('advgo','Do it','go')}${emBtn('advno','Something else')}${emBtn('advx','Close')}</div></div></div>`}

/* ---- the whole screen ---- */
function emRender(){
  const r=$('em'),G=S;if(emU.st!==S)emU={tab:'news',w:-1,mv:null,undo:[],busy:0,st:S}; // a different game
  if(!$('emcv')){r.innerHTML='<div id="emtop"></div><div id="emmap"><canvas id="emcv"></canvas><div id="empulse" hidden></div><div id="emcoach" hidden></div></div><div id="empan"><div id="emtabs"></div><div id="embody"></div></div><div id="emend"></div><div id="emlab" hidden></div>'}
  r.classList.toggle('wide',r.clientWidth>r.clientHeight*1.05&&r.clientWidth>620);
  emTutCheck();
  $('emtop').innerHTML=emTop(emFlow(G,0));
  const rd=G.P[0].age<4&&G.P[0].sci>=emAgeCost(G,0),bx=G.inbox.some(m=>!m.done);
  $('emtabs').innerHTML=[['news','News',bx],['worlds','Worlds'],['ages','Ages',rd],['riv','Rivals']].map(([k,t,dot])=>emBtn('tab',t+(dot?'<i></i>':''),emU.tab==k&&!emU.mv&&emU.w<0?'on':'',`data-t="${k}"`)).join('');
  const key=emU.mv?'mv':emU.won?'won':emU.w>=0?'w'+emU.w:emU.tab,b=$('embody'),top=emU.key==key?b.scrollTop:0;emU.key=key;
  b.innerHTML=(emU.adv?emAdvPanel():'')+(emU.mv?emMovePanel():emU.won?emWonderPick(emU.w):emU.w>=0?emBtn('x','‹ Back','emback')+emWorldPanel(emU.w):emU.tab=='worlds'?emListPanel():emU.tab=='ages'?emAgePanel():emU.tab=='riv'?emRivalPanel():emNewsPanel());b.scrollTop=top;
  const n=emOrders(G,0);$('emend').innerHTML=G.over?emBtn('over','How it ended','go'):`<div class="empips" aria-label="${G.left} orders left"><span>${[...Array(n)].map((x,i)=>`<i class="${i<G.left?'on':''}"></i>`).join('')}</span><small>${G.left?emS1(G.left,'order')+' left':'No orders left'}</small></div>${emBtn('undo','Undo','',emU.undo.length&&!emU.busy?'':'disabled')}${emBtn('end','End year '+G.year,'go',emU.busy?'disabled':'')}`;
  const pl=$('empl');if(pl)pl.getContext('2d').drawImage(emPlanet(G.W[emU.w].t,G.W[emU.w].look,220),0,0);
  b.querySelectorAll('[data-pl]').forEach(c=>{const w=G.W[c.dataset.pl];c.getContext('2d').drawImage(emPlanet(w.t,w.look,72),0,0)});
  if($('emsc'))emScene($('emsc'),G,...emU.scene);
  if(!emU.busy)emDraw();
  emTutDraw();
}
function emEnd(){
  if(emU.busy||S.over)return;const st=S;emLast={F:JSON.parse(JSON.stringify(S.F))};emEndYear(S);touched=true;emU.undo=[];emU.w=-1;emU.mv=null;emU.won=0;emU.adv=null;emU.tab='news';emU.key='';emU.busy=1;moves++;
  save();render();let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  const t0=performance.now(),dur=rm?1:1100,step=t=>{if(S!==st){emU.busy=0;return}const f=Math.min(1,(t-t0)/dur);emDraw(f);if(f<1)return requestAnimationFrame(step);emU.busy=0;emLast=null;render();if(S.over)emOver()};requestAnimationFrame(step);
  setTimeout(()=>{if(emU.busy&&S===st){emU.busy=0;emLast=null;render();if(S.over)emOver()}},dur+700); // in case the screen was asleep
}
const EM_HOW={throne:p=>`${p?EM_WHO[p].n+' has':'You have'} held the Throneworld long enough that nobody remembers who had it before.`,beacon:p=>`The Beacon is lit. From one end of the galaxy to the other, people look up and know that ${p?EM_WHO[p].n+' is':'you are'} in charge.`,bank:p=>`${p?EM_WHO[p].n+' has':'You have'} bought the galaxy, and still ${p?'has':'have'} change.`,last:p=>`${p?EM_WHO[p].n+' is':'You are'} the only governor left.`,score:p=>`The years are up. The historians have compared notes and named ${p?EM_WHO[p].n:'you'}.`,gone:()=>'Your last world has fallen. The others will finish this without you.'};
function emChart(){const h=S.hist,W=300,H=110,mx=Math.max(...h.flat(),1);return`<svg viewBox="0 0 ${W} ${H+14}" class="emchart">${[3,2,1,0].map(p=>`<polyline points="${h.map((a,i)=>`${(i/(h.length-1||1)*(W-4)+2).toFixed(1)},${(H-a[p]/mx*(H-6)).toFixed(1)}`).join(' ')}" fill="none" stroke="${EM_COL[p]}" stroke-width="${p?2:3}"/>`).join('')}<text x="2" y="${H+12}" font-size="10" fill="currentColor">Year 1</text><text x="${W-2}" y="${H+12}" font-size="10" text-anchor="end" fill="currentColor">Year ${S.year}</text></svg>`}
function emOver(){
  const win=S.win==0;if(!won){won=true;D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(win)D.wins[S.mode]=(D.wins[S.mode]||0)+1;save()}
  const show=()=>{$('wttl').textContent=win?'The galaxy is yours':EM_WHO[S.win].n+' wins';$('wtxt').innerHTML=`<p>${EM_HOW[S.how](S.win)}</p><div class="emwin">${emChart()}${emStand()}</div>`;$('bAgain').textContent='New game';$('bRetry').hidden=true;$('win').hidden=false};
  render();if(win&&!emU.party){emU.party=1;celebrate('confetti',show)}else show()}
function emHintGo(){if(S.over||emU.busy)return;emU.skip=[];emU.adv=S.left?emAdvice(S):S.P[0].sci>=emAgeCost(S,0)?emAdvice(S):null;emShowAdv()}
function emShowAdv(){if(!emU.adv){toast(S.left?'Your advisor has nothing to suggest':'No orders left. End the year.');render();return}if(emU.adv.o.k=='age'){emU.adv=null;emU.w=-1;emU.mv=null;emU.tab='ages';render();return toast('Choose what your scholars learned')}emU.mv=null;emU.w=-1;emU.won=0;render();$('embody').scrollTop=0}
function emBest(to){ // the fleet most able to go there
  let b=-1,bs=-1;S.W.forEach((w,i)=>{if(!w.st[0]||i==to)return;const s=emPower(S,0,w.st[0])+w.st[0].t*2-emDist(w,S.W[to])*.25;if(s>bs||b<0){bs=s;b=i}});return b}
const emAll=i=>i>=0?Object.assign({},S.W[i].st[0]):emNo();
function emClick(e){
  const t=e.target.closest('[data-e]');if(!t||!$('em').contains(t))return;const d=t.dataset,U=emU,G=S,i=U.w,w=G.W[i];if(d.e.startsWith('l-'))return emLabClick(d);
  if(U.busy)return;if(d.e.startsWith('t-'))return emTutClick(d.e.slice(2));if(emTutStop(d))return;
  switch(d.e){
    case'tab':U.tab=d.t;U.w=-1;U.mv=null;U.won=0;G.reply=null;break;
    case'x':if(U.mv){const m=U.mv;U.mv=null;U.w=m.ret}else if(U.won)U.won=0;else U.w=-1;break;
    case'see':U.w=+d.w;U.mv=null;U.won=0;break;
    case'job':return void emOrder({k:'job',w:i,job:d.j,b:'c'});
    case'build':return void emOrder({k:'job',w:i,job:'yard',b:d.b});
    case'pause':return void emOrder({k:'pause',w:i});
    case'from':U.mv={from:i,to:-1,s:emAll(i),ret:i};break;
    case'to':{const b=emBest(i);U.mv={from:b,to:i,s:emAll(b),ret:i,tried:[b]};break}
    case'swap':{const m=U.mv,all=G.W.map((x,j)=>j).filter(j=>G.W[j].st[0]&&j!=m.to),n=all[(all.indexOf(m.from)+1)%all.length];if(all.length<2)toast('Those are the only ships you have');else{m.from=n;m.s=emAll(n)}break}
    case'less':U.mv.s[d.k]=Math.max(0,U.mv.s[d.k]-1);break;
    case'more':U.mv.s[d.k]=Math.min(emShips(G.W[U.mv.from],0)[d.k],U.mv.s[d.k]+1);break;
    case'all':{const x=emShips(G.W[U.mv.from],0)[d.k];U.mv.s[d.k]=U.mv.s[d.k]==x?0:x;break}
    case'send':{const m=U.mv;U.mv=null;U.w=-1;U.tab='worlds';if(!emOrder({k:'move',w:m.from,to:m.to,s:m.s})){U.mv=m;break}return}
    case'envoy':return void emOrder({k:'envoy',w:i});
    case'who':U.tab='riv';U.w=-1;break;
    case'wond':U.won=1;break;
    case'wonat':U.won=0;return void emOrder({k:'wonder',w:i,x:d.x});
    case'wonx':{const sup=emSupply(G,0),at=emMine(G,0).filter(j=>sup.hop[j]>=0&&!G.W[j].proj).sort((a,b)=>sup.hop[a]-sup.hop[b])[0];if(at==null){toast('No world is free to build it');break}return void emOrder({k:'wonder',w:at,x:d.x})}
    case'tech':U.key='';return void emOrder({k:'tech',x:d.x});
    case'deal':U.key='';return void emOrder({k:'deal',to:+d.q,d:d.d});
    case'spy':return void emOrder({k:'spy',to:+d.q});
    case'yes':case'no':emAnswer(G,+d.i,d.e=='yes');U.undo=[];touched=true;emLook(G);render();save();return;
    case'undo':if(U.undo.length){S=U.st=JSON.parse(U.undo.pop());U.adv=null;U.mv=null;render();save()}return;
    case'end':return emEnd();
    case'over':return emOver();
    case'advgo':{const o=U.adv.o;U.adv=null;return void emOrder(o)}
    case'advno':U.skip.push(JSON.stringify(U.adv.o));U.adv=emAdvice(G,U.skip);return emShowAdv();
    case'advx':U.adv=null;break;
  }
  render()}
function emTapMap(e){
  if(emU.busy||e.target.id!='emcv')return;const c=$('emcv').getBoundingClientRect(),m=emMapBox(),x=e.clientX-c.left,y=e.clientY-c.top;let b=-1,bd=Math.max(24,m.k*7);
  S.W.forEach((w,i)=>{const [X,Y]=emXY(m,w.x,w.y),d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;b=i}});
  if(emU.mv&&emU.mv.from>=0){if(b>=0&&b!=emU.mv.from)emU.mv.to=b}else{emU.w=b;emU.won=0;emU.adv=null}render()}
$('win').addEventListener('click',e=>{if(e.target.id=='win'&&S&&S.mode[0]=='e')$('win').hidden=true}); // tap beside the result to look at the map
$('em').addEventListener('click',e=>{if(!S||S.mode[0]!='e')return;emTapMap(e);emClick(e)});
