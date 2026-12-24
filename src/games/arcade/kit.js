/* ---------- What the moving arcade games share: the clock that runs them, the canvas, sounds, and the boxes between levels.
   A game says arcade:{step(dt),draw(ctx,g,t),bar(),panel()} and keeps S.phase as 'ready','play','clear' or 'over' ---------- */
let acRaf=0,acLast=0,acPause=false,acG=null,acFx=[],acKey='';const acSn={};
const acEl=()=>$(gm().view),acCovered=()=>document.hidden||[...document.querySelectorAll('.ov,.sheet,#pick,#today')].some(x=>!x.hidden);
function acTick(){if(!acRaf){acLast=0;acRaf=requestAnimationFrame(acLoop)}}
function acLoop(ts){acRaf=0;const a=S&&gm().arcade;if(!a||acEl().hidden)return;acRaf=requestAnimationFrame(acLoop);const dt=Math.min(.05,(ts-(acLast||ts))/1000);acLast=ts;const on=!acPause&&!acCovered();
  if(on&&S.phase=='play')a.step(dt);if(on||S.phase!='play')acFx=acFx.filter(f=>(f.t+=dt)<f.life);const cv=acEl().querySelector('canvas'),w=cv&&cv.parentNode;if(!cv)return;if(w.clientWidth&&(!acG||acG.W!=w.clientWidth||acG.H!=w.clientHeight))acSize();if(!acG)return;
  const c=cv.getContext('2d');c.setTransform(acG.dpr,0,0,acG.dpr,0,0);c.lineCap=c.lineJoin='round';a.draw(c,acG,ts/1000);const k=a.bar();if(k!=acKey){acKey=k;acEl().querySelector('.acbar').innerHTML=k}}
function acSize(){const el=acEl(),w=el.querySelector('.acw'),c=el.querySelector('canvas');if(!w.clientWidth)return;const dpr=Math.min(2,window.devicePixelRatio||1),W=w.clientWidth,H=w.clientHeight;c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);acG={W,H,dpr}}
function acShell(id,extra=''){const el=$(id);if(!el.querySelector('canvas'))el.innerHTML=`<div class="acbar"></div><div class="acw"><canvas></canvas><div class="aco" hidden></div></div>${extra}`;return el}
function acBox(){const o=acEl().querySelector('.aco'),h=acPause&&S.phase=='play'?`<h2>Paused</h2><button class="go" data-w="pause">Keep going</button><button data-w="new">Start over</button>`:S.phase=='play'?'':gm().arcade.panel();o.hidden=!h;o.innerHTML=h?`<div class="bx">${h}</div>`:''}
function acShow(){acSize();acKey='';acBox();acTick()}
function acSetPause(v){acPause=v;v?stopTimer():startTimer();acBox();save(false)}
function acClick(w){if(w=='pause')return acSetPause(!acPause);if(w=='new'){acPause=false;return newGame()}}
addEventListener('visibilitychange',()=>{if(document.hidden&&S&&gm().arcade&&S.phase=='play'&&!acPause)acSetPause(true)});
/* a finished game: remember the best score and level for each way to play */
function acOver(score,lv){S.phase='over';S.over=true;stopTimer();D.ac=D.ac||{};const o=D.ac[S.mode]||{s:0,l:0};S.rec=score>o.s&&score>0;D.ac[S.mode]={s:Math.max(o.s,score),l:Math.max(o.l,lv)};D.played=D.played||{};D.played[S.mode]=(D.played[S.mode]||0)+1;touched=true;acBox();ui();save()}
const acBest=()=>D.ac&&D.ac[S.mode]||{s:0,l:0},acPop=(k,x,y,life,o)=>{if(acFx.length<200)acFx.push(Object.assign({k,x,y,t:0,life},o))};
/* sounds: a list of [from Hz, to Hz, seconds, wave, loudness, start] */
function acTone(name,list,gap=50){if(D.set.sfx===false)return;const now=performance.now();if(now-(acSn[name]||0)<gap)return;acSn[name]=now;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state=='suspended')actx.resume()}catch(e){return}
  for(const [a,b,d,ty,v,at=0] of list){const t=actx.currentTime+at,o=actx.createOscillator(),g=actx.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+d+.02)}}
const AC_WIN=[[523,523,.14,'triangle',.18],[659,659,.14,'triangle',.18,.11],[784,784,.3,'triangle',.2,.22]],AC_LOSE=[[330,300,.22,'sawtooth',.1],[262,240,.22,'sawtooth',.1,.2],[196,120,.5,'sawtooth',.12,.4]];
