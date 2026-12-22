/* ---------- Help: rules and controls for the game on screen ---------- */
function openHelp(){
  const h=gm().help(S.mode),li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $('hpT').textContent=h.t;
  $('hpB').innerHTML=`<p class="hgoal">${h.goal}</p><h3>Rules</h3>${li(h.rules)}<h3>Controls</h3>${li(h.ui)}<h3>Buttons at the bottom</h3>${li(['<b>Games</b>: switch games, levels and dailies, or give up the game you’re in.','<b>Undo</b> and <b>Hint</b> appear in games that have them. Dailies have no hints.','<b>Settings</b>: options, stats, completed games and backups.'])}`+
    (S.daily?'<p class="note">This is a daily: the same game for everyone today, one try, no hints. Your score can be shared when you finish.</p>':'');
  $('help').hidden=false;$('help').querySelector('.sh').scrollTop=0;
}
$('bHelp').onclick=openHelp;$('hpInst').onclick=()=>openInstall();$('sInst').onclick=()=>openInstall();
$('sShare').onclick=()=>{const copy=()=>{try{navigator.clipboard.writeText(SHARE_URL).then(()=>toast('Link copied. Paste it into a text.'),()=>toast(SHARE_URL))}catch(e){toast(SHARE_URL)}};
  try{if(navigator.share){navigator.share({title:'Games',text:'Try these games:',url:SHARE_URL}).catch(err=>{if(!err||err.name!='AbortError')copy()});return}}catch(e){}copy()};$('hpBack').onclick=()=>$('help').hidden=true;
