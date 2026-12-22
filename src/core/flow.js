/* game flow */
function startTimer(){if(netHL)return;if(timer||won)return;timer=setInterval(()=>{if(!document.hidden){secs++;ui();if(secs%15==0)save(false)}},1000)}
function stopTimer(){if(netHL)return;clearInterval(timer);timer=null}
function check(){
  if(won||!S.found.every(p=>p.length==13))return;
  won=true;stopTimer();stopFin();D.wins[S.mode]=(D.wins[S.mode]||0)+1;
  let msg=`${moves} moves in ${fmt(secs)}. `;
  if(isFC()){done.add(S.num);msg=`Game #${S.num}: `+msg+`FreeCell games completed: ${done.size}.`}
  else msg+=`${NAMES[S.mode]} wins: ${D.wins[S.mode]}.`;
  $('wttl').textContent='You won!';$('bRetry').hidden=true;
  $('bAgain').textContent=isFC()&&S.seq?'Next: game #'+nextFC(S.num):'Next game';
  save();ui();clearHints();$('wtxt').textContent=msg;celebrate('cards',()=>S.daily?dailyFinish(true):$('win').hidden=false);
}

