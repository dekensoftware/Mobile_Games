/* ---------- Welcome: a first look at everything in the collection ---------- */
function openWelcome(){
  const nm=FAM.length,nw=MODES.length;
  let h=`<div class="fh"><span></span><button class="sm" data-w="close">Close</button></div>`;
  h+=`<div class="wlhero"><h2>Games</h2><p>${nm} games and ${nw} ways to play: cards, puzzles, words, and games against the computer. Free, and your progress saves as you go.</p></div>`;
  h+=`<div class="wlgrid">${FAM.map((f,i)=>`<button class="wlt" data-f="${i}">${SVGI[f.icon]}<b>${f.name}</b><small>${f.modes.length>1?f.modes.length+' ways to play':'Numbered deals'}</small></button>`).join('')}</div>`;
  h+=`<div class="wlnote"><span class="fake">Games</span><div>Tap a game above to start. Later, tap <b>Games</b> at the bottom of the screen to switch games or pick a level.</div></div>`;
  h+=`<div class="pbtns"><button data-w="today">Today’s dailies</button><button data-w="games" style="background:rgba(255,255,255,.14);color:#fff">All games &amp; levels</button></div>`;
  h+=`<p class="pnote">Dailies are new puzzles each day, the same for everyone, so you can compare scores with friends.</p>`;
  $('wlc').innerHTML=h;$('welcome').hidden=false;$('welcome').scrollTop=0;
  D.once=D.once||{};D.once.wel=1;save(false);
}
$('welcome').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  $('welcome').hidden=true;
  if(b.dataset.w=='games')return openPicker();
  if(b.dataset.w=='today')return openToday();
  if(b.dataset.f!=null)pickMode(FAM[b.dataset.f].modes[0][0]);
});
$('sWel').onclick=()=>{$('sheet').hidden=true;openWelcome()};

