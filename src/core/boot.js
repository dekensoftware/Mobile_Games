try{
  const d=JSON.parse(localStorage.getItem(KEY));
  if(d&&d.set)adopt(d);
  else{const o=JSON.parse(localStorage.getItem('klondike'));if(o)D.wins.k1=o.wins||0}
}catch(e){}
mergeDone(EARLIER);
// one time only: clear the word wheel's list of other words found, so they can be tried again
function onceClearOther(){D.once=D.once||{};if(D.once.wb)return;D.once.wb=1;for(const k in D.saves){const g=D.saves[k];if(k[0]=='w'&&g&&g.S&&Array.isArray(g.S.bonus))g.S.bonus=[]}}
// one time only: start the word wheel over (regular and today's daily), with the new word lists
let resetWW=false;
function onceResetWW(){D.once=D.once||{};if(D.once.wr)return;D.once.wr=1;resetWW=true;
  for(const k of Object.keys(D.saves))if(k[0]=='w')delete D.saves[k];
  if(D.daily&&D.daily.res)for(const k of Object.keys(D.daily.res))if(k[0]=='w')delete D.daily.res[k];
  for(const k of Object.keys(HM))if(k[0]=='w')delete HM[k];}
onceClearOther();onceResetWW();
// default daily playlist, set once (an emptied playlist stays empty)
if(!D.once||!D.once.pl){D.once=D.once||{};D.once.pl=1;D.set.playlist=['g1','fc','dp5','sp1','n5','h4','w7','k3','m1']}
if(!D.once.pl2){D.once.pl2=1;const pl=D.set.playlist=D.set.playlist||[];if(!pl.includes('g1'))pl.unshift('g1')}
S=blank(D.set.mode);
resumeCurrent();
booting=false;
if(resetWW)save();
if(!D.once||!D.once.wel)setTimeout(openWelcome,80);
else if(!D.daily||D.daily.date!=today()){ensureDay();setTimeout(openToday,80)}
connectCloud();
