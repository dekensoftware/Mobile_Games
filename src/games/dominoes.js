/* ---------- Dominoes ---------- */
const DPAIR=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)DPAIR.push([a,b]);
const DOTS={h:[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,1,2,6,7,8]],v:[[],[4],[2,6],[2,4,6],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]]};
const dz=document.createElement('div');dz.id='dz';dz.hidden=true;board.appendChild(dz);
const dEls=DPAIR.map((_,i)=>{const e=document.createElement('div');e.className='dom gone';e.dataset.t=i;dz.appendChild(e);return e});
const dHalf=(v,o)=>{let h='';for(let k=0;k<9;k++)h+=DOTS[o][v].includes(k)?'<i class="p"></i>':'<i></i>';return h};
function dPut(i,x,y,o,v1,v2,sz,cls,dir){
  const e=dEls[i],bk=cls.includes('bk'),key=o+(bk?'b':v1+''+v2);
  if(e._k!=key){e._k=key;e.innerHTML=`<div class="hf">${dHalf(bk?0:v1,o)}</div><div class="hf">${dHalf(bk?0:v2,o)}</div>`}
  e.className='dom '+o+' '+cls;e.style.setProperty('--s',sz+'px');e.dataset.dir=dir||'';
  e.style.width=(o=='h'?2*sz:sz)+'px';e.style.height=(o=='h'?sz:2*sz)+'px';e.style.transform=`translate(${x}px,${y}px)`;
}
const dSort=(x,y)=>(DPAIR[x][0]+DPAIR[x][1])-(DPAIR[y][0]+DPAIR[y][1])||DPAIR[x][0]-DPAIR[y][0];
const dNm=m=>m[1]=='p'?4:2,dN=()=>dNm(S.mode),dFive=()=>S.mode.endsWith('5'),dTeam=p=>dN()==4?p%2:p;
const dName=p=>S&&S.net&&S.names?S.names[p]:(dN()==4?['You','West','Your partner','East']:['You','Computer'])[p];
const dTeamName=t=>S&&S.net&&S.names?(t?`${S.names[1]} & ${S.names[3]}`:'Your team'):dN()==4?['Your team','West and East'][t]:['You','Computer'][t];
function dNew(mode,seed){
  const st={mode,round:1,scores:[0,0],target:mode=='dp5'?250:mode=='do5'?150:100,lead:-1,seed};pickPersonas(st,['scorer','shedder','controller']);
  if(mode[1]=='p'){ // partners: everyone draws a tile, and the highest total plays first
    const d=shuffle([...Array(28).keys()],seed!=null?prng(seed+1):undefined).slice(0,4),val=id=>{const [a,b]=DPAIR[id];return (a+b)*10+b};
    st.drawFor=d;st.lead=d.reduce((w,id,p)=>val(id)>val(d[w])?p:w,0);
  }
  dDeal(st);if(st.drawFor)st.phase='draw';return st;
}
function dMini(id){const [a,b]=DPAIR[id];return `<span class="dom h mini" style="--s:22px;width:44px;height:22px"><span class="hf">${dHalf(a,'h')}</span><span class="hf">${dHalf(b,'h')}</span></span>`}
function dTieNote(){ // explain the tie-break when the lead was decided by the bigger number
  const t=id=>DPAIR[id][0]+DPAIR[id][1],w=S.drawFor[S.lead],nm=id=>DPAIR[id][1]+'-'+DPAIR[id][0];
  const tied=S.drawFor.filter((id,p)=>p!=S.lead&&t(id)==t(w));
  return tied.length?` ${[w,...tied].map(nm).join(' and ')} both total ${t(w)}, and ties go to the tile with the bigger number, so ${nm(w)} wins.`:' A tie on the total would go to the tile with the bigger number.';
}
function dShowDraw(){
  if(S.phase!='draw')return;
  $('wttl').textContent='Drawing for the lead';
  $('wtxt').innerHTML='<table class="sc"><tr><th></th><th>Drew</th><th>Total</th></tr>'+S.drawFor.map((id,p)=>`<tr${p==S.lead?' class="me"':''}><td>${dName(p)}</td><td>${dMini(id)}</td><td>${DPAIR[id][0]+DPAIR[id][1]}</td></tr>`).join('')+
    `</table><p>${dName(S.lead)} drew highest and ${S.lead==0?'play':'plays'} first.${dTieNote()} After that, whoever goes out leads the next round.</p>`;
  $('bAgain').textContent='Start';$('bRetry').hidden=true;$('win').hidden=false;
}
function dDeal(st){
  const n=dNm(st.mode),d=shuffle([...Array(28).keys()],st.seed!=null?prng(st.seed+st.round*7919):undefined);
  st.hands=[];for(let p=0;p<n;p++)st.hands.push(d.slice(p*7,p*7+7).sort(dSort));
  st.bone=d.slice(n*7);st.pass=[];st.sc=[];st.c=null;st.br={L:[],R:[],U:[],D:[]};st.spin=false;st.passes=0;st.pick=null;st.phase='play';st.must=null;st.lastId=-1;
  if(st.lead<0){ // first round: the highest double (or highest tile) starts
    let best=null;for(let p=0;p<n;p++)for(const id of st.hands[p]){const [a,b]=DPAIR[id],v=(a==b?100:0)+a+b;if(!best||v>best.v)best={p,id,v}}
    st.turn=best.p;st.must=best.id;
  }else st.turn=st.lead;
}
/* the table is a centre tile with up to four branches; All Fives makes a centre double a spinner */
function dOpenS(st){
  const c=st.c;if(!c)return[];
  const v=d=>{const t=st.br[d];return t.length?t[t.length-1].b:d=='R'?c.b:c.a};
  const o=[{dir:'L',v:v('L')},{dir:'R',v:v('R')}];
  if(st.spin&&st.br.L.length&&st.br.R.length)o.push({dir:'U',v:v('U')},{dir:'D',v:v('D')});
  return o;
}
function dAddS(st,id,dir){
  const [a,b]=DPAIR[id];
  if(!st.c){st.c={id,a,b};st.spin=st.mode.endsWith('5')&&a==b;return}
  const v=dOpenS(st).find(e=>e.dir==dir).v;st.br[dir].push(a==v?{id,a,b}:{id,a:b,b:a});
  if(st.mode.endsWith('5')&&!st.spin&&a==b){
    // All Fives: the first double played becomes the spinner, so the table re-centres on it
    const t=st.br[dir].slice(0,-1).reverse().map(x=>({id:x.id,a:x.b,b:x.a})),c=st.c,opp=dir=='L'?'R':'L';
    t.push(dir=='L'?{id:c.id,a:c.a,b:c.b}:{id:c.id,a:c.b,b:c.a});t.push(...st.br[opp]);
    st.c={id,a,b};st.spin=true;st.br={L:dir=='L'?[]:t,R:dir=='L'?t:[],U:[],D:[]};
  }
}
function dEndVals(st){ // what each open end counts; a double on an end counts both halves
  const c=st.c;if(!c)return[];const o=[],eL=!st.br.L.length,eR=!st.br.R.length;
  if(c.a==c.b){if(eL||eR)o.push(2*c.a)}else{if(eL)o.push(c.a);if(eR)o.push(c.b)}
  for(const d of ['L','R','U','D']){const t=st.br[d];if(t.length){const l=t[t.length-1];o.push(l.a==l.b?2*l.b:l.b)}}
  return o;
}
const dSumS=st=>dEndVals(st).reduce((x,y)=>x+y,0);
function dPassPop(p){ // a big "Pass" over the table, and the player's name tag turns red until they play again
  const e=document.createElement('div');e.className='spop pass';
  e.innerHTML=`<b>Pass</b><span>${dName(p)} can’t play</span>`;
  e.style.left=(L.cx||board.clientWidth/2)+'px';e.style.top=(L.cy||board.clientHeight/2)+'px';
  board.appendChild(e);setTimeout(()=>e.remove(),1800);
}
function dPop(team,pts,line){ // brief "+15" burst over the table when points are scored
  const e=document.createElement('div');e.className='spop'+(team?' them':'');
  e.innerHTML=`<b>+${pts}</b><span>${line}</span>`;
  e.style.left=(L.cx||board.clientWidth/2)+'px';e.style.top=(L.cy||board.clientHeight/2)+'px';
  board.appendChild(e);setTimeout(()=>e.remove(),1800);
}
const dCopy=st=>({mode:st.mode,c:st.c,spin:st.spin,br:{L:st.br.L.slice(),R:st.br.R.slice(),U:st.br.U.slice(),D:st.br.D.slice()}});
function dFits(id){if(!S.c)return['C'];const [a,b]=DPAIR[id];return dOpenS(S).filter(e=>e.v==a||e.v==b).map(e=>e.dir)}
function dLegal(p){if(!S.c)return S.must!=null?(S.hands[p].includes(S.must)?[S.must]:[]):S.hands[p].slice();return S.hands[p].filter(id=>dFits(id).length)}
function dBest(p,list){ // computer strategy (also your hints): All Fives points first, then shed heavy tiles and doubles
  let best=null;
  for(const id of list)for(const dir of dFits(id)){
    const [a,b]=DPAIR[id],pe=(S.persona&&S.persona[p])||'',w5=pe=='scorer'?4:pe=='shedder'?2.2:3,wh=pe=='shedder'?1.5:1;let v=(a+b)*wh+(a==b?3:0);
    const t=dCopy(S);dAddS(t,id,dir);
    if(dFive()){const sm=dSumS(t);if(sm&&sm%5==0)v+=sm*w5;if(!S.c&&a==b)v+=6}
    if(pe=='controller'||dN()==4){const ends=dEndVals(t),mine=S.hands[p].filter(x=>x!=id),hold=n=>mine.filter(x=>DPAIR[x].includes(n)).length;v+=(pe=='controller'?1.6:.6)*ends.reduce((s2,n)=>s2+Math.min(2,hold(n)),0)}
    if(!best||v>best.v)best={id,dir,v};
  }
  return best;
}
function dPlace(p,id,dir){
  const h=S.hands[p];h.splice(h.indexOf(id),1);dAddS(S,id,dir);
  S.must=null;S.pick=null;S.passes=0;S.lastId=id;S.lastP=p;if(S.pass)S.pass[p]=false;S.sc=S.sc||[];S.sc[p]=0;
  if(dFive()){const sm=dSumS(S);if(sm&&sm%5==0){const t=dTeam(p);S.sc[p]=sm;S.scores[t]+=sm;render();dPop(t,sm,`${dName(p)} · ${dEndVals(S).join(' + ')} = ${sm}`);if(S.scores[t]>=S.target)return dEndRound(p,'target')}}
  if(!h.length)return dEndRound(p,'domino');
  S.turn=(p+1)%dN();render();save();dKick();
}
const dPips=p=>S.hands[p].reduce((s,id)=>s+DPAIR[id][0]+DPAIR[id][1],0);
function dEndRound(w,why){
  const tp=[0,0];S.hands.forEach((_,p)=>tp[dTeam(p)]+=dPips(p));
  if(why=='blocked')w=S.lastP; // whoever blocked the board scores and leads next
  const tw=dTeam(w);
  let pts=why!='target'?tp[1-tw]:0;if(dFive()||why=='blocked')pts=Math.round(pts/5)*5;
  S.scores[tw]+=pts;
  S.last={tw,why,tp,pts,w};S.rx=(S.rx||[]).concat([{w:tw,b:why=='blocked',pts}]);if(S.scores[0]<S.scores[1])S.trail=1;S.lead=w;S.pick=null;
  const over=S.scores.some(v=>v>=S.target);S.phase=over?'over':'done';
  if(over){won=true;stopTimer();D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;if(S.scores[0]>S.scores[1])D.wins[S.mode]=(D.wins[S.mode]||0)+1}
  render();save();
  if(pts)dPop(tw,pts,`${dTeamName(tw)} · pips left over`);
  if(over&&S.scores[0]>S.scores[1])celebrate('confetti',dShowEnd);else dLater(dShowEnd,pts?1500:900);
}
function dShowEnd(){
  if(S.phase!='done'&&S.phase!='over')return;
  if(S.phase=='over'&&S.daily)return dailyFinish(S.scores[0]>S.scores[1]);
  const l=S.last,over=S.phase=='over',four=dN()==4;
  $('wttl').textContent=over?(S.scores[0]>S.scores[1]?(four?'Your team wins!':'You win!'):(four?dTeamName(1)+' win':'Computer wins')):(l.tw==0?(four?'Your team wins the round':'You win the round'):(four?dTeamName(1)+' win the round':'Computer wins the round'));
  $('wtxt').innerHTML=`<p>${l.why=='domino'?(l.w==0?'You played your last tile!':dName(l.w)+' played the last tile.'):l.why=='blocked'?`${dName(l.w)} blocked the board.`:dName(l.w)+' reached '+S.target+'.'}</p>`+
    `<table class="sc"><tr><th></th><th>Pips left</th><th>Total</th></tr>`+[0,1].map(t=>`<tr${t?'':' class="me"'}><td>${dTeamName(t)}</td><td>${l.tp[t]}</td><td>${S.scores[t]}</td></tr>`).join('')+'</table>'+
    (l.pts?`<p>${dTeamName(l.tw)} scored ${l.pts} for the other side’s pips${l.why=='blocked'||dFive()?', rounded to the nearest 5':''}.</p>`:'')+
    (over?`<p>Games won: ${D.wins[S.mode]||0} of ${D.played[S.mode]}.</p>`:`<p>${dName(S.lead)} ${S.lead==0?'lead':'leads'} the next round. First to ${S.target} wins.</p>`);
  $('bAgain').textContent=over?'New game':'Next round';$('bRetry').hidden=true;$('win').hidden=false;
}
function dNextRound(){if(S.net){netCardsSend({type:'next'});$('win').hidden=true;return}S.round++;dDeal(S);$('win').hidden=true;render();save();dKick()}
function dLater(f,ms){const tok=hhTok;setTimeout(()=>{if(tok==hhTok&&S&&isDO())f()},ms)}
function dKick(){if(S.net)return;
  if(S.phase=='draw')return dLater(dShowDraw,300);
  if(S.phase=='done'||S.phase=='over')return dLater(dShowEnd,300);
  if(S.turn!=0){const p=S.turn,k=S.hands.map(h=>h.length).join()+'/'+S.bone.length+'/'+S.passes;dLater(()=>{if(S.phase=='play'&&S.turn==p&&S.hands.map(h=>h.length).join()+'/'+S.bone.length+'/'+S.passes==k)dAI(p)},750)}
}
function dAI(p){
  const l=dLegal(p);
  if(l.length){const b=dBest(p,l);return dPlace(p,b.id,b.dir)}
  if(S.bone.length){S.hands[p].push(S.bone.pop());render();save();return dLater(()=>{if(S.turn==p&&S.phase=='play')dAI(p)},380)}
  dPass(p);
}
function dPass(p){S.passes++;S.pass=S.pass||[];S.pass[p]=true;dPassPop(p);if(S.passes>=dN())return dEndRound(-1,'blocked');S.turn=(p+1)%dN();render();save();dKick()}
function dNope(id){const e=dEls[id];e.classList.remove('nope');void e.offsetWidth;e.classList.add('nope')}
function doTap(e){
  if(S.net&&S.phase!='play'&&S.phase!='done')return;
  if(S.phase=='draw')return dShowDraw();
  if(S.phase=='done'||S.phase=='over')return dShowEnd();
  if(S.phase!='play'||S.turn!=0)return;
  const tg=e.target.closest('[data-dir]'),dir=tg&&tg.dataset.dir;
  if(S.pick!=null&&dir&&dFits(S.pick).includes(dir))return dGo(S.pick,dir);
  const t=e.target.closest('.dom');if(!t)return;
  const id=+t.dataset.t;if(!S.hands[0].includes(id))return;
  const l=dLegal(0);
  if(!l.includes(id)){dNope(id);toast(!S.c&&S.must!=null?'Lead with your highest tile, the one that isn’t dimmed':l.length?'That tile doesn’t match an open end':S.bone.length?'Nothing fits. Draw from the boneyard.':'Nothing fits. Tap Pass.');return}
  if(!S.net){touched=true;startTimer()}
  const f=dFits(id),c=S.c,o=dOpenS(S);
  // no need to ask which end when it makes no difference: a double by itself on the table, or the same number at both ends (All Fives counts the tiles on the ends, so there it can matter)
  if(f.length>1&&(c.a==c.b&&!S.br.L.length&&!S.br.R.length||!dFive()&&o[0].v==o[1].v))return dGo(id,f[0]);
  if(f.length>1){S.pick=S.pick==id?null:id;render();if(S.pick!=null)toast('Tap the end you want to play it on');return}
  dGo(id,f[0]);
}
// your play: on a phones-only table it goes to the phone running the table
function dGo(id,dir){if(S.net){S.pick=null;netCardsSend({type:'play',id,dir});return}dPlace(0,id,dir)}
function dYouDraw(){
  if(S.net){if(S.phase=='play'&&S.turn==0&&!dLegal(0).length)netCardsSend({type:'pass'});return}
  if(S.phase!='play'||S.turn!=0||dLegal(0).length)return;
  touched=true;startTimer();
  if(S.bone.length){S.hands[0].push(S.bone.pop());S.hands[0].sort(dSort);render();save()}else dPass(0);
}
function dHint(){
  if(S.phase!='play'||S.turn!=0)return toast('Wait for your turn');
  const l=dLegal(0);if(!l.length)return toast(S.bone.length?'Nothing fits. Draw from the boneyard.':'Nothing fits. Tap Pass.');
  const b=dBest(0,l);dEls[b.id].classList.add('hint');
}
function doLayout(){
  slots.forEach(e=>e.remove());slots=[];els.forEach(e=>e.classList.add('gone'));
  L={do:true,BW:board.clientWidth,BH:board.clientHeight};
  L.top=document.createElement('div');L.top.className='dtop';board.appendChild(L.top);slots.push(L.top);
  L.tbl=document.createElement('div');L.tbl.className='dtbl';board.appendChild(L.tbl);slots.push(L.tbl);
  L.msg=document.createElement('div');L.msg.className='dmsg';board.appendChild(L.msg);slots.push(L.msg);
  L.msg.addEventListener('click',e=>{if(e.target.closest('button'))dYouDraw()});
}
function doRender(){
  const {BW,BH}=L,W=Math.min(BW,640),ox=(BW-W)/2,n=dN(),hand=S.hands[0];
  dEls.forEach(e=>{e.className='dom gone';e.dataset.dir=''});
  // other players along the top
  const pill=p=>{const my=S.phase=='play'&&S.turn==p,ps=S.pass&&S.pass[p]&&!my,sc=!ps&&!my&&S.sc&&S.sc[p];return `<span class="seat${dN()==4?' q4':''}${my?' on':''}${ps?' pass':''}${sc?' scored':''}">${dN()==4&&p==2&&!(S&&S.net)?'Partner':dName(p)} · ${S.hands[p].length}${ps?' · passed':''}${sc?' · +'+sc:''}</span>`};
  L.top.innerHTML=n==4?pill(1)+pill(2)+pill(3):pill(1)+`<span class="seat">Boneyard ${S.bone.length}</span>`;
  // your hand along the bottom
  const hu=Math.max(20,Math.min(34,Math.floor((W-16)/Math.max(7,Math.min(hand.length,10))-6)));
  const per=Math.max(1,Math.floor((W-16)/(hu+6))),rows=Math.max(1,Math.ceil(hand.length/per));
  const handTop=BH-8-rows*(2*hu+8)+8;
  const legal=S.phase=='play'&&S.turn==0?new Set(dLegal(0)):null;
  hand.forEach((id,k)=>{
    const r=Math.floor(k/per),inRow=Math.min(per,hand.length-r*per),c=k-r*per,[a,b]=DPAIR[id];
    dPut(id,ox+(W-(inRow*(hu+6)-6))/2+c*(hu+6),handTop+r*(2*hu+8)-(S.pick==id?hu*.45:0),'v',a,b,hu,(legal&&!legal.has(id)?'dim':'')+(S.pick==id?' sel':''));
  });
  // table area: tracker in the top-right corner, spinner and branch ends below and to the left
  const x0=ox+8,w=W-16,y0=44,h=Math.max(150,handTop-56-y0);
  // the tracker grows as big as it can while the table tiles stay large
  const fitU=(tc,tw)=>{let u=44,cx=0,cy=0;const tx=x0+w-tw;
    for(;u>16;u--){cx=x0+Math.max(2.5*u+26,w*.36);cy=y0+h-3*u-22;if(cy-3*u-14<y0)continue;const rx=cx+u/2+8+2*u,ry=cy-u/2-4;if(rx>tx-4&&ry<y0+tw)continue;break}
    return{u,cx,cy}};
  const uMax=fitU(17,7*17+30).u;
  let tc=Math.min(36,Math.floor(w*.1)),TG,tw,fit;
  for(;;tc--){TG=Math.max(3,Math.round(tc*.12));tw=7*tc+6*TG+6;fit=fitU(tc,tw);if(tc<=17||fit.u>=Math.min(uMax,38))break}
  const tx=x0+w-tw,ty=y0;let {u,cx,cy}=fit;
  L.cx=cx;L.cy=cy;
  const played=new Set(),pick=S.pick!=null?new Set(dFits(S.pick)):null,open=new Set(dOpenS(S).map(e=>e.dir));
  let extra='';
  const tag=(dir)=>pick&&pick.has(dir)?'end':'';
  if(S.c){
    const c=S.c,dbl=c.a==c.b;played.add(c.id);
    // block games only play left and right: once both sides have tiles, the first tile no longer matters, so just show the two ends
    const hide=!dFive()&&S.br.L.length&&S.br.R.length,hx=hide?0:dbl?u/2:u,hy=hide?0:dbl?u:u/2;
    if(!hide)dPut(c.id,cx-hx,cy-hy,dbl?'v':'h',c.a,c.b,u,(S.spin?'spin ':'')+(S.lastId==c.id?'new':''));
    const arms={L:{x:cx-hx-8,y:cy,dx:-1},R:{x:cx+hx+8,y:cy,dx:1},U:{x:cx,y:cy-hy-8,dy:-1},D:{x:cx,y:cy+hy+8,dy:1}};
    for(const d of ['L','R','U','D']){
      const t=S.br[d];t.forEach(x=>played.add(x.id));
      const A=arms[d],horiz=d=='L'||d=='R';
      if(t.length){
        const e=t[t.length-1],td=e.a==e.b,o=horiz?(td?'v':'h'):(td?'h':'v'),ww=o=='h'?2*u:u,hh=o=='h'?u:2*u;
        const x=horiz?(A.dx<0?A.x-ww:A.x):A.x-ww/2,y=horiz?A.y-hh/2:(A.dy<0?A.y-hh:A.y);
        const [v1,v2]=d=='L'||d=='U'?[e.b,e.a]:[e.a,e.b];
        dPut(e.id,x,y,o,v1,v2,u,(tag(d)||(open.has(d)&&S.phase=='play'?'tip':''))+(S.lastId==e.id?' new':''),open.has(d)?d:'');
        const lx=horiz?x+ww/2:x+ww+6,ly=horiz?y+hh+3:y+hh/2-8;
        extra+=`<span class="dcnt" style="left:${lx}px;top:${ly}px;transform:translateX(${horiz?'-50%':'0'})">${t.length} tile${t.length==1?'':'s'}</span>`;
      }else if(open.has(d)&&S.phase=='play'){
        const ww=horiz?2*u:u,hh=horiz?u:2*u,x=horiz?(A.dx<0?A.x-ww:A.x):A.x-ww/2,y=horiz?A.y-hh/2:(A.dy<0?A.y-hh:A.y);
        const v=dOpenS(S).find(o=>o.dir==d).v;
        extra+=`<div class="dslot ${tag(d)}" data-dir="${d}" style="left:${x}px;top:${y}px;width:${ww}px;height:${hh}px;font-size:${Math.round(u*.55)}px">${v}</div>`;
      }
    }
    if(dFive()){const sm=dSumS(S);extra+=`<span class="dcnt sum${sm%5==0?' ok':''}" style="left:${x0}px;top:${y0+h-16}px">Ends total ${sm}</span>`}
  }
  // tracker: each number's tiles form an L (down its column to its double, then along its row).
  // Lines for 1-5 run along the left and bottom edges of those tiles so they never cover the numbers.
  const TL=c=>3+c*(tc+TG),LC=['','#ff5a4e','#3d8bff','#6fd16a','#c86bff','#ffd23f'],lw=Math.max(3,Math.round(tc/6)),fs=Math.max(10,Math.round(tc*.42));
  let tiles='',ttx='',lns='';
  for(let r=0;r<7;r++)for(let c=r;c<7;c++){
    const id=DPAIR.findIndex(p=>p[0]==r&&p[1]==c),pl=played.has(id),mi=hand.includes(id),x=TL(c),y=TL(r);
    tiles+=`<rect x="${x}" y="${y}" width="${tc}" height="${tc}" rx="4" fill="${pl?'#174a31':mi?'#ffe9a6':'#f4f1ea'}"/>`;
    ttx+=`<text x="${x+tc/2}" y="${y+tc/2+fs*.36}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${pl?'rgba(255,255,255,.42)':'#1d1f24'}"${pl?' text-decoration="line-through"':''}>${r}·${c}</text>`;
  }
  for(let k=1;k<=5;k++){const xl=TL(k)+lw/2-1,yb=TL(k)+tc-lw/2+1,xe=TL(6)+tc-lw/2;lns+=`<polyline points="${xl},${TL(0)+lw/2} ${xl},${yb} ${xe},${yb}" fill="none" stroke="${LC[k]}" stroke-width="${lw}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`}
  const sz=TL(7)-TG+3;
  L.tbl.innerHTML=`<svg class="trk" style="left:${tx}px;top:${ty}px" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" font-family="Barlow Condensed, sans-serif">${tiles}${ttx}${lns}</svg>`+extra;
  // status pill above your hand
  let txt='',btn='';
  if(S.phase=='play'&&S.turn==0){
    if(legal.size)txt=pick?'Tap the end to play on':!S.c?(S.must!=null?'You lead with your highest tile':'Your lead: play any tile'):'Your turn';
    else if(S.bone.length){txt='Nothing fits';btn=`Draw (${S.bone.length})`}else{txt='Nothing fits';btn='Pass'}
  }else if(S.phase=='play')txt=`${dName(S.turn)} is playing…`;
  else txt=S.phase=='draw'?'Drawing for the lead':'Round over';
  L.msg.innerHTML=`<span>${txt}</span>${btn?`<button>${btn}</button>`:''}`;L.msg.style.top=(handTop-48)+'px';
}

addGame({
  id:'dominoes',name:'Dominoes',cat:'Against the computer',
  modes:{do2:["Dominoes · Draw","Draw"],do5:["Dominoes · All Fives","All Fives"],dp2:["Dominoes · Partners Block","Partners Block"],dp5:["Dominoes · Partners All Fives","Partners All Fives"]},
  dropZones:true,
  hintNote:'Highlights the tile the computer would play, after you stop playing for that long.',
  svg:'<svg viewBox="0 0 44 44"><rect x="13" y="3" width="18" height="38" rx="4" fill="#f4f1ea"/><line x1="15" y1="22" x2="29" y2="22" stroke="#999" stroke-width="1.2"/><g fill="#1d1f24"><circle cx="18" cy="9" r="2"/><circle cx="26" cy="16" r="2"/><circle cx="22" cy="12.5" r="2"/><circle cx="18" cy="28" r="2"/><circle cx="26" cy="28" r="2"/><circle cx="18" cy="35" r="2"/><circle cx="26" cy="35" r="2"/></g></svg>',
  deal(mode,num){return dNew(mode);},
  daily(mode,{seed,rnd,dn}){return dNew(mode,seed);},
  stale(st){return !st.br;},
  layout(){doLayout()},
  render(){doRender();},
  head(B){$('ttl').textContent=NAMES[S.mode];$('stat').textContent=dN()==4?`Us ${S.scores[0]} · Them ${S.scores[1]}`:`You ${S.scores[0]} · Computer ${S.scores[1]}`;},
  kick(){dKick()},
  tap(e){doTap(e)},
  hint(){dHint()},
  autoHint(){if(S.phase=='play'&&S.turn==0&&dLegal(0).length)dHint()},
  again(){if(S.phase=='draw'){S.phase='play';$('win').hidden=true;render();save();dKick();return true}if(S.phase=='done'){dNextRound();return true}return false;},
  busy(){return S.phase!='over'&&(S.round>1||!!S.c);},
  begun(x){return x.phase!='over'&&(x.round>1||!!x.c);},
  points({win}){return Math.max(0,Math.round(500+500*(S.scores[0]-S.scores[1])/S.target));},
  line({win,nm,p}){return `${nm}${p} · ${win?'won':'lost'} ${S.scores[0]}–${S.scores[1]}`;},
  pic({win,t}){const r=S.rx||[];return r.map(x=>x.w==0?`+${x.pts}${x.b?'🔒':''}`:`−${x.pts}${x.b?'🔒':''}`).join(' ')},
  mini({win}){return `${win?'🏆':'😬'} ${S.scores[0]}–${S.scores[1]}`;},
  close(){return Math.abs(S.scores[0]-S.scores[1])<=10;},
  help:m=>{const five=m[2]=='5',part=m[1]=='p';return{t:'Dominoes · '+NAMES[m].split('· ')[1],goal:`First ${part?'team':'player'} to ${({do2:100,do5:150,dp2:100,dp5:250})[m]} points wins.`,
 rules:[part?'Four players, double-six set, seven tiles each, no boneyard. You and North (your partner) play against East and West.':'Two players, double-six set, seven tiles each. The rest are the boneyard.',
  part?'Everyone draws a tile to see who leads the first round; the highest wins, and ties go to the bigger number.':'',
  'Play a tile with a number matching an open end of the line.',
  five?'The first double played is the spinner: tiles can be played off all four of its sides once both of its long sides have tiles.':'Tiles are only played off the left and right ends.',
  part?'If you can’t play, you pass.':'If you can’t play, you draw from the boneyard until you can; with none left, you pass.',
  five?'Whenever the open ends add up to a multiple of 5, the player who made it scores that many points.':'',
  `Going out first scores the other ${part?'team’s':'player’s'} remaining pips${five?', rounded to the nearest 5':''}, and that player leads the next round.`,
  'If nobody can play, the board is blocked: whoever played last scores the other side’s pips, rounded to the nearest 5, and leads next.'].filter(Boolean),
 ui:['Tap a tile to play it. If it fits both ends, tap the end you want.','Bright tiles in your hand can be played; dim ones can’t.','The chart in the corner shows every tile: dark ones are played, yellow ones are yours. The colored L for each number 1–5 runs along its tiles.',five?'“Ends total” shows the current count of the open ends.':'','A name turns red when that player passes'+(five?' and gold when they score':'')+', until their next turn.'].filter(Boolean)}}
});
