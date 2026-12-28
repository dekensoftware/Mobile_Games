/* ---------- Games screen ---------- */
function started(m,g){ // a game you've made at least one move in and haven't finished
  if(!g||!g.S||g.won)return false;const b=gameOf(m).begun;
  return b?!!b(g.S):(g.moves||0)>0;
}
function inProg(m){return started(m,D.saves[m])}
function unfin(m){ // your regular game, or today's daily, started and not finished
  const d=D.saves[m+'@d'];
  return inProg(m)||!!(d&&d.S&&d.S.daily==today()&&!(D.daily&&D.daily.res&&D.daily.res[m])&&started(m,d));
}
function nowName(){return NAMES[S.mode]+(gm().numbered&&S.num?' #'+S.num:'')}
function openPicker(){
  save(false);const cur=S.mode;
  $('pNow').innerHTML=`<div class="pbtns" style="margin-bottom:12px"><button data-a="today" class="tbtn">Today’s dailies</button></div><div class="pnow"><div><small>Now playing</small><b>${S.daily?'Daily · ':''}${nowName()}</b></div><div class="pbtns"><button data-a="go">Continue</button>${S.daily?'':'<button data-a="restart">Restart</button><button data-a="new">New game</button>'}${canGiveUp()?`<button data-a="giveup">${isSol()&&!S.daily?'End game':'Give up'}</button>`:''}</div></div>`;
  // jump back in: the last few games you played, always including one you left unfinished
  const fam=m=>FAM.find(f=>f.modes.some(x=>x[0]==m)),lvl=m=>{const f=fam(m),x=f.modes.find(y=>y[0]==m);return f.modes.length>1?x[1]:''};
  let rec=(D.recent||[]).filter(m=>m!=cur&&NAMES[m]).slice(0,4);
  if(!rec.some(unfin)){const ip=[...(D.recent||[]),...MODES].find(m=>m!=cur&&NAMES[m]&&unfin(m));if(ip)rec=[...rec.slice(0,3),ip]}
  let h='';
  if(rec.length)h+=`<h3>Jump back in</h3><div class="rgrid">${rec.map(m=>`<button class="rtile" data-m="${m}">${SVGI[fam(m).icon]}<span><b>${fam(m).name}</b><small>${lvl(m)}${unfin(m)?`${lvl(m)?' · ':''}<em>Unfinished</em>`:''}</small></span></button>`).join('')}</div>`;
  h+=['Solitaire','Words and Puzzles','Against the computer','Game shows','Arcade and Strategy'].map(c=>`<h3>${c}</h3><div class="igrid">`+
    FAM.map((f,i)=>[f,i]).filter(([f])=>f.cat==c).map(([f,i])=>`<button class="itile${f.modes.some(m=>m[0]==cur)?' cur':''}" data-f="${i}">${SVGI[f.icon]}<b>${f.name}</b>${f.modes.some(m=>unfin(m[0]))?'<i title="Unfinished"></i>':''}</button>`).join('')+'</div>').join('');
  if(netWeb())h+=`<h3>Game Night</h3><div class="pgn"><p>Party games on a TV for 2 to 8 people, with everyone playing on their own phone, from anywhere.</p><p class="pgnstep"><b>1 · The TV.</b> In the TV’s web browser (or on a computer or tablet), go to<br><b class="pgnurl">dekensoftware.github.io/Mobile_Games/tv</b></p><div class="pbtns"><button class="tbtn" id="pGnTV">📺 Or use this screen as the TV</button></div><div class="pbtns"><button class="tbtn" id="pGnPocket">📱 No TV? Play with phones only</button></div><p class="pgnstep"><b>2 · The phones.</b> Scan the code on the TV, or type the 4-letter code here:</p><div class="pgnj"><input id="pGnCode" maxlength="5" placeholder="CODE" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="tbtn" id="pGnJoin">📱 Join a table</button></div></div>`;
  else if(NET_BETA)h+='<div class="pbtns" style="margin:14px 0 4px"><button id="pNetTest">Multiplayer test table (dominoes)</button></div>';
  $('pList').innerHTML=h+'<p class="pnote">A green dot means you’ve made a move in a game there (regular or today’s daily) and haven’t finished it.</p>';
  $('pick').hidden=false;$('pick').scrollTop=0;
}
function closePicker(){$('pick').hidden=true;scheduleHint()}
function playFC(){
  const n=parseInt($('fcNum').value,10);
  if(!(n>=1&&n<=32000)){toast('Enter a game number from 1 to 32000');return}
  $('lvl').hidden=true;closePicker();touched=true;save(false);
  newGame('fc',n,true);
  if(done.has(n))toast(`You've completed game #${n} before`);
}
$('pick').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id=='pClose'||b.dataset.a=='go')return closePicker();
  if(b.dataset.a=='today'){closePicker();return openToday()}
  if(b.dataset.a=='restart'){closePicker();return restart()}
  if(b.dataset.a=='giveup'){closePicker();return giveUp()}
  if(b.dataset.a=='new'){closePicker();touched=true;return newGame(S.mode)}
  if(b.dataset.f!=null){const f=FAM[b.dataset.f];if(f.modes.length==1&&!f.fc){closePicker();return pickMode(f.modes[0][0])}return openLevels(f)}
  const m=b.dataset.m;if(!m)return;
  closePicker();pickMode(m);
});
function openLevels(f){ // pick a level (or a FreeCell deal number) for a game with several
  const cur=S.mode;$('lvT').textContent=f.name;
  const chips=l=>`<div class="pchips lv">${l.map(([m,l])=>`<button class="pchip${m==cur?' on':''}" data-m="${m}">${l}${unfin(m)?'<i title="Unfinished"></i>':''}</button>`).join('')}</div>`,at=f.more?f.modes.findIndex(x=>x[0]==f.more[0]):-1;
  $('lvB').innerHTML=(f.more?`<h3>${f.more[1]}</h3>${chips(f.modes.slice(0,at))}<h3>${f.more[2]}</h3>${chips(f.modes.slice(at))}`:chips(f.modes))+
    (f.fc?`<p class="note" style="margin:10px 0 4px">${f.modes.length?'Or play a numbered deal:':''}</p><div class="pfc"><input id="fcNum" inputmode="numeric" autocomplete="off" aria-label="FreeCell game number" value="${nextFC(0)}"><button id="fcGo">Play #</button></div>`:'');
  $('lvl').hidden=false;
}
$('lvl').addEventListener('click',e=>{
  if(e.target.id=='lvl'||e.target.id=='lvX')return $('lvl').hidden=true;
  const b=e.target.closest('button');if(!b)return;
  if(b.id=='fcGo'){$('lvl').hidden=true;closePicker();return playFC()}
  if(b.dataset.m){$('lvl').hidden=true;closePicker();pickMode(b.dataset.m)}
});
let askGo=null;
function pickMode(m){ // choosing a game offers today's daily first, until that daily has been played
  ensureDay();
  const go=d=>{$('ask').hidden=true;touched=true;save(false);if(d)return playDaily(m);if(m==S.mode&&!S.daily)return scheduleHint();resume(m,false);save()};
  if(S.daily==D.daily.date&&S.mode==m&&!won)return;
  if(D.daily.res[m]||gameOf(m).noDaily)return go(false);
  const g=D.saves[m+'@d'],ip=g&&g.S&&g.S.daily==D.daily.date&&!g.won;
  $('askT').textContent=NAMES[m];
  $('askX').textContent=ip?'You have today’s daily in progress.':'Today’s daily is still open: the same game for everyone, with no hints and one try.';
  $('askD').textContent=ip?'Continue today’s daily':'Play today’s daily';
  $('askR').textContent=m==S.mode&&!S.daily?'Keep playing this game':inProg(m)?'Continue my regular game':'Regular game';
  askGo=go;$('ask').hidden=false;
}
$('askD').onclick=()=>askGo&&askGo(true);
$('askR').onclick=()=>askGo&&askGo(false);
$('ask').addEventListener('click',e=>{if(e.target.id=='ask')$('ask').hidden=true});
$('pick').addEventListener('keydown',e=>{if(e.target.id=='fcNum'&&e.key=='Enter')playFC()});
$('pick').addEventListener('focusin',e=>{if(e.target.id=='fcNum')e.target.select()});

