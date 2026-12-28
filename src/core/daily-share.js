/* ---------- Daily shares: an emoji picture for each game, plus badges for how it went ---------- */
const SHORT=m=>({fc:'FreeCell',hh:'Hearts',h4:'Hearts 4',hs:'Spades',ho:'Oh Hell',hb:'Bullshit',hr:'Rummy',hq:'Rummy 4',hk:'Canasta',hn:'Canasta 2',hm:'Sgt Major',hj:'Sgt Major +10',hu:'Euchre',hv:'Euchre Stick',hp:'Pitch 10',hi:'Pitch Hi-Lo',h9:'High Nine',hg:'Gin',t1:'TriPeaks',t2:'TriPeaks Harder'})[m]||NAMES[m].replace('Word guess · ','Guess ').replace('Word wheel · ','Wheel ').replace('Solitaire · ','Solitaire ').replace('Dominoes · ','').replace(' letters','').replace(' words',' words').replace('Minesweeper · ','Mines ').replace('Nonogram · ','Nonogram ').replace('Spider · ','Spider ').replace('Sudoku · ','Sudoku ').replace('Cryptogram · ','Cryptogram ').replace('Mahjong · ','Mahjong ');
const tierDot=sc=>sc>=900?'🟣':sc>=650?'🟢':sc>=350?'🟡':'🔴';
const KEYCAP=n=>n<=10?['0️⃣','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟'][n]:String(n);
const bar=(f,n=10,on='🟩',off='⬜')=>{const k=Math.round(Math.max(0,Math.min(1,f))*n);return on.repeat(k)+off.repeat(n-k)};
function dailyPic(win){ // a few emoji lines that show how you played, never the answer
  return gm().pic?gm().pic({win,t:fmt(secs)}):'';
}
function dailyMini(win,pic){ // one short line for the playlist report card
  if(gm().mini)return gm().mini({win});











  const p=(pic||'').split('\n');return p.length==1&&p[0].length<=34?p[0]:'';
}
function dailyTitle(win,sc){ // a word for how it went
  if(S.gaveUp||!win)return 'Rough day';
  if(S.trail)return 'Comeback';
  if(gm().close&&gm().close())return 'Nail-biter';
  return sc>=900?'Flawless':'';
}
function dailyStreak(){ // days in a row with at least one daily finished
  const d=today(),st=D.streak||{d:'',n:0};if(st.d==d)return st.n;
  const y=new Date();y.setDate(y.getDate()-1);const yd=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;
  D.streak={d,n:st.d==yd?st.n+1:1};return D.streak.n;
}
let dpQ=[],dpAfter='';
function dailyFinish(win){
  if(!S.daily)return;
  const m=S.mode;ensureDay();
  if(S.daily==D.daily.date&&!D.daily.res[m]){
    const sc=dailyScore(win);let pic='';try{pic=dailyPic(win)}catch(e){}
    D.dbest=D.dbest||{};const best=sc>(D.dbest[m]||0)&&D.dbest[m]!=null;if(sc>(D.dbest[m]||0)||D.dbest[m]==null)D.dbest[m]=Math.max(sc,D.dbest[m]||0);
    let mini='';try{mini=dailyMini(win,pic)}catch(e){}
    D.daily.res[m]={won:!!win,score:sc,line:dailyLine(win,sc),pic,mini,title:dailyTitle(win,sc),best,dot:tierDot(sc)};dailyStreak();
    dpQ=[['one',m]];
    const pl=D.set.playlist||[];
    if(pl.length&&pl.every(x=>D.daily.res[x])&&!D.daily.shown.pl){D.daily.shown.pl=1;dpQ.push(['pl'])}
    if(dailyModes().every(x=>D.daily.res[x])&&!D.daily.shown.all){D.daily.shown.all=1;dpQ.push(['all'])}
    save();
  }else dpQ=[['one',m]];
  dpAfter=(D.set.playlist||[]).includes(m)?'next':'today';
  showDp();
}
function dpText(kind,m){
  const r=D.daily.res,st=D.streak&&D.streak.d==today()&&D.streak.n>1?` · 🔥 ${D.streak.n}-day streak`:'';
  const head=`🎲 Daily games · ${dateLabel(D.daily.date)}${st}`;
  if(kind=='one'){const x=r[m];if(!x)return head+'\n'+NAMES[m]+': not finished';
    return head+`\n${x.dot||''} ${x.line}${x.title?` · ${x.title}`:''}${x.best?' 🏅 New best!':''}`+(x.pic?'\n'+x.pic:'')}
  const list=kind=='pl'?(D.set.playlist||[]):dailyModes().filter(x=>r[x]),tot=list.reduce((a,x)=>a+((r[x]&&r[x].score)||0),0);
  const one=x=>{const y=r[x];if(!y)return `▫️ ${SHORT(x)} · not played`;const pic=(y.pic||'').split('\n');
    const short=y.mini!=null?(y.mini?' '+y.mini:''):pic.length>2||pic[0].length>34?'':' '+pic[0];return `${y.dot||''} ${SHORT(x)}${short} · ${y.score.toLocaleString()}${y.best?' 🏅':''}`};
  const yd=D.yday&&kind=='pl'&&D.yday.tot?(tot>=D.yday.tot?` · ${(tot-D.yday.tot).toLocaleString()} more than yesterday`:''):'';
  return head+(kind=='all'?' · every daily':'')+'\n'+list.map(one).join('\n')+`\nTotal ${tot.toLocaleString()}${yd}`;
}
function showDp(){
  const [kind,m]=dpQ[0],r=D.daily.res[m];
  $('dpT').textContent=kind=='pl'?'Playlist complete!':kind=='all'?'Every daily done!':r&&r.won?'Daily complete':'Daily over';
  $('dpX').textContent=dpText(kind,m);
  $('dpD').innerHTML=kind=='one'&&D.wgDistD&&D.wgDistD[m]?`<div style="font-weight:600;margin-top:4px">Your dailies by number of guesses</div>`+wgDistHTML(m,S.mode==m&&S.daily?S.dk:null,true):'';
  $('win').hidden=true;$('dpop').hidden=false;
}
const SHARE_URL='https://dekensoftware.github.io/Mobile_Games/';
function shareText(t){
  const copy=()=>{try{navigator.clipboard.writeText(t).then(()=>toast('Copied. Paste it into a text.'),()=>toast('Press and hold the results to copy them'))}catch(e){toast('Press and hold the results to copy them')}};
  try{if(navigator.share){navigator.share({text:t}).catch(err=>{if(!err||err.name!='AbortError')copy()});return}}catch(e){}
  copy();
}
$('dpS').onclick=()=>shareText($('dpX').textContent);
$('dpC').onclick=()=>{
  dpQ.shift();if(dpQ.length)return showDp();
  $('dpop').hidden=true;
  const next=(D.set.playlist||[]).find(x=>!D.daily.res[x]);
  if(dpAfter=='next'&&next)return playDaily(next);
  openToday();
};
function openToday(){
  ensureDay();if(S)save(false);
  const pl=D.set.playlist||[],res=D.daily.res,today_=D.daily.date;
  const st=m=>{if(res[m])return res[m].line.replace(/^.*? — /,'');const g=D.saves[m+'@d'];return g&&g.S&&g.S.daily==today_&&!g.won?'In progress':'Not started'};
  const row=(m,i)=>`<div class="trow${res[m]?' done':''}">${i!=null?`<span class="tn">${i+1}</span>`:''}<div class="tt"><b>${NAMES[m]}</b><small>${st(m)}</small></div>${res[m]?`<button class="sm2" data-v="${m}">View</button><button data-p="${m}">Score</button>`:`<button data-p="${m}">Play</button>`}</div>`;
  const next=pl.find(m=>!res[m]);
  let h=`<div class="fh"><h2>Today</h2><button class="sm" data-t="close">Close</button></div><p class="tdate">${dateLabel(today_)}</p><h3>Your daily playlist</h3>`;
  if(!pl.length)h+=`<div class="pnow"><div>Pick the daily games you want to play each day, in order, with Edit playlist below.</div></div>`;
  else h+=`<p class="tdate" style="margin:0 0 6px">${pl.filter(m=>res[m]).length} of ${pl.length} done${pl.length>3&&pl.some(m=>!res[m])?' · showing the next 3':''}</p><div class="tlist">${pl.map((m,i)=>[m,i]).filter(([m])=>!res[m]).slice(0,3).map(([m,i])=>row(m,i)).join('')}</div><div class="pbtns" style="margin-top:10px">${next?`<button data-p="${next}">Play next: ${NAMES[next]}</button>`:'<button data-t="sharepl">Share playlist results</button>'}</div>`;
  h+=`<div class="pbtns" style="margin-top:8px"><button data-t="edit" style="background:rgba(255,255,255,.14);color:#fff">Edit playlist</button></div>`;
  const fin=dailyModes().filter(m=>res[m]);
  if(fin.length)h+=`<h3>Finished today</h3><div class="tlist">${fin.map(m=>row(m)).join('')}</div>`;
  const ip=Object.keys(D.saves).filter(k=>NAMES[k]&&inProg(k)).sort((a,b)=>(D.saves[b].t||0)-(D.saves[a].t||0)).slice(0,3);
  if(ip.length)h+=`<h3>Pick up where you left off</h3><div class="tlist">${ip.map(k=>`<div class="trow"><div class="tt"><b>${NAMES[k]}${k=='fc'?' #'+D.saves[k].S.num:''}</b><small>In progress</small></div><button data-c="${k}">Continue</button></div>`).join('')}</div>`;
  h+=`<div class="pbtns" style="margin-top:16px"><button data-t="games">All games</button></div>`;
  h+=`<details class="tall"><summary>All daily games · ${dailyModes().filter(m=>res[m]).length} of ${dailyModes().length} done</summary><div class="tlist">${dailyModes().map(m=>row(m)).join('')}</div></details>`;
  h+=`<p class="pnote">Dailies are the same for everyone today: no hints, no restarts and one try each. They start over at midnight.</p>`;
  $('tdy').innerHTML=h;$('today').hidden=false;$('today').scrollTop=0;
}
function openPlEdit(){
  const pl=D.set.playlist||[];
  let h=`<div class="fh"><h2>Playlist</h2><button class="sm" data-t="done">Done</button></div><p class="pnote" style="margin-top:0">Tap a game to add it, or tap it again to take it out. Use the arrows to change the order.</p>`;
  h+=`<div class="tlist" style="margin:10px 0 6px">${pl.map((m,i)=>`<div class="trow"><span class="tn">${i+1}</span><div class="tt"><b>${NAMES[m]}</b></div><button class="ic" data-up="${i}" aria-label="Move up">↑</button><button class="ic" data-dn="${i}" aria-label="Move down">↓</button><button class="ic" data-rm="${i}" aria-label="Remove">✕</button></div>`).join('')||'<p class="pnote">Nothing yet.</p>'}</div>`;
  h+=FAM.filter(f=>!gameOf(f.modes[0][0]).noDaily).map(f=>`<h3>${f.name}</h3><div class="pchips">${f.modes.filter(([m])=>!gameOf(m).noDaily).map(([m,l])=>`<button class="pchip${pl.includes(m)?' on':''}" data-add="${m}">${l=='Play'?f.name:l}</button>`).join('')}</div>`).join('');
  $('tdy').innerHTML=h;
}
$('today').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset,pl=D.set.playlist=D.set.playlist||[];
  if(d.t=='close'){$('today').hidden=true;return scheduleHint()}
  if(d.t=='games'){$('today').hidden=true;return openPicker()}
  if(d.t=='edit')return openPlEdit();
  if(d.t=='done'){save();return openToday()}
  if(d.t=='sharepl')return shareText(dpText('pl'));
  if(d.v)return viewDaily(d.v);
  if(d.p)return playDaily(d.p);
  if(d.c){$('today').hidden=true;touched=true;save(false);resume(d.c,false);return save()}
  if(d.add){const i=pl.indexOf(d.add);if(i>=0)pl.splice(i,1);else pl.push(d.add);save(false);return openPlEdit()}
  if(d.rm!=null){pl.splice(+d.rm,1);save(false);return openPlEdit()}
  if(d.up!=null&&+d.up>0){const i=+d.up;[pl[i-1],pl[i]]=[pl[i],pl[i-1]];save(false);return openPlEdit()}
  if(d.dn!=null&&+d.dn<pl.length-1){const i=+d.dn;[pl[i+1],pl[i]]=[pl[i],pl[i+1]];save(false);return openPlEdit()}
});

