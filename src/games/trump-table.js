/* ---------- What Euchre and Pitch share: a table of four with partners across from each other, a trump suit, and computer players that think by
   dealing out the cards they can't see many different ways and playing each one through. They never look at anyone's real cards. ---------- */
const tbTeam=p=>p%2,tbNames=tm=>tm?`${SEAT[1]} & ${SEAT[3]}`:`${SEAT[0]} & ${SEAT[2]}`,tbNm=c=>c.r==0?(c.hi?'high joker':'low joker'):RK[c.r]+SU[c.s];
const tbLow=(a,k)=>a.reduce((x,y)=>k(y)<k(x)?y:x),tbHigh=(a,k)=>a.reduce((x,y)=>k(y)>k(x)?y:x);
/* hands for the seats in need ({seat:how many}) out of the unseen cards; ok(seat,card) says what's possible (nobody holds a suit they've shown they don't have) */
function tbDeal(pool,need,ok){
  const seats=Object.keys(need).map(Number);
  for(let t=0;t<10;t++){const d=shuffle(pool.slice()),out={};let bad=false;
    for(const q of seats.slice().sort((a,b)=>d.filter(c=>ok(a,c)).length-d.filter(c=>ok(b,c)).length)){out[q]=[];
      for(let i=0;i<d.length&&out[q].length<need[q];)if(t==9||ok(q,d[i]))out[q].push(d.splice(i,1)[0]);else i++;
      if(out[q].length<need[q]){bad=true;break}}
    if(!bad||t==9){out.rest=d;seats.forEach(q=>out[q]=out[q]||[]);return out}}
}
/* the best of these choices: value(choice,deal) is averaged over n deals, the same deals for every choice */
function tbThink(choices,n,deal,value){
  if(choices.length<2)return choices[0];const tot=choices.map(()=>0);
  for(let i=0;i<n;i++){const d=deal();choices.forEach((c,k)=>tot[k]+=value(c,d))}
  return choices[tot.indexOf(Math.max(...tot))]}
/* the screen: o={trump,isTr(c),legal,label(p),msg,gold(p),over(){extra cards}} */
function tbRender(o){
  const st=S,{cw,ch,sp,BW,BH,ya,yb,cx,cy}=L,W=Math.min(BW,560);
  const seat=[[cx-cw/2,BH+ch],[-cw*.72,cy-ch*.5],[cx-cw/2,-ch*.72],[BW-cw*.28,cy-ch*.5]],spot=[[cx-cw/2,cy+ch*.2],[cx-cw*1.5,cy-ch*.5],[cx-cw/2,cy-ch*1.2],[cx+cw*.5,cy-ch*.5]];
  const e=L.logo,k='tb'+o.trump;if(e.dataset.k!=k){e.dataset.k=k;const z=Math.min(cw*4.2,Math.max(cw*3,L.yb*.55));e.style.cssText=`width:${z}px;height:${z}px;left:${cx-z/2}px;top:${cy-z/2}px`;
    e.innerHTML=o.trump<0?'':`<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2">${HH_TSUIT[o.trump][0]}</g><g fill="${red(o.trump)?'#ff1f3d':'#16181d'}">${HH_TSUIT[o.trump][0]}</g></svg>`}
  els.forEach(x=>x.classList.remove('dim','tr'));
  for(let p=1;p<4;p++)st.hands[p].forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,''));
  st.won.forEach((w,p)=>w.forEach((c,i)=>put(c,seat[p][0],seat[p][1],1+i,'')));
  st.trick.forEach((x,i)=>put(x.c,spot[x.p][0],spot[x.p][1],200+i,'full'));
  const h=st.hands[0],n=h.length,r1=n>7?Math.ceil(n/2):0,ok=o.legal?new Set(o.legal.map(c=>c.id)):null;
  h.forEach((c,i)=>{const row2=i>=r1,kk=row2?i-r1:i,cnt=row2?n-r1:r1,sx=Math.min(cw*1.04,Math.max(sp,(W-16-cw)/Math.max(1,cnt-1))),x=cx-((cnt-1)*sx+cw)/2+kk*sx;
    c.up=true;put(c,x,(row2?yb:ya)-(st.sel.includes(c.id)||st.fresh==c.id?ch*.22:0),(row2?60:20)+kk,sx<cw*.62?'side':'');
    els[c.id].classList.toggle('dim',!!ok&&!ok.has(c.id));els[c.id].classList.toggle('tr',o.isTr(c))});
  if(o.extra)o.extra({cw,ch,cx,cy,seat});
  L.lab.forEach((lb,p)=>{lb.hidden=false;lb.textContent=o.label(p,p%2?'\n':' · ');lb.classList.toggle('on',st.turn==p&&!['collect','done','over'].includes(st.phase));lb.classList.toggle('pts',!!o.gold(p))});
  const m=L.msg;m.classList.add('ru');m.classList.remove('bid');m.hidden=!o.msg;if(o.msg){m.innerHTML=o.msg;m.style.top=(cy+ch*(o.msgAt||.35))+'px';
    const top=ya-10-(n>7||BH<620?0:0),b=m.offsetTop+m.offsetHeight/2;if(b>(r1?ya:yb)-8)m.style.top=((r1?ya:yb)-8-m.offsetHeight/2)+'px'}
}
/* a hand or the whole game is over */
function tbEnd(over,winTeam,show){const st=S;st.phase=over?'over':'done';
  if(over){st.winner=winTeam;if(!netHL){won=true;stopTimer();D.played=D.played||{};D.played[st.mode]=(D.played[st.mode]||0)+1;if(winTeam==0)D.wins[st.mode]=(D.wins[st.mode]||0)+1}}
  render();save();hhLater(show,1000)}
function tbShow(title,html,over,win){ // the result box
  const st=S;if(over&&st.daily)return dailyFinish(win);
  const f=()=>{$('wttl').textContent=title;$('wtxt').innerHTML=html+(over&&!st.net?`<p>Games won: ${D.wins[st.mode]||0} of ${D.played[st.mode]}.</p>`:'');$('bAgain').textContent=over?'New game':'Next hand';$('bRetry').hidden=true;$('win').hidden=false};
  over&&win?celebrate('confetti',f):f()}
