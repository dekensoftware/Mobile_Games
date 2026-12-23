// Get Off My Lawn without a screen: a computer player tries every level many times, plus somebody who does nothing.
// node tests/lawn.js [page.html, ignored] [games]
const fs=require('fs');const M=new Function(fs.readFileSync(__dirname+'/../src/games/lawn/rules.js','utf8')+';return{LW_LV,LW_DEF,LW_FOE,lwStart,lwStep,lwBot,lwGot,lwSlots,lwStars}')();
const N=+process.argv[3]||30;let bad=0;const fail=(...a)=>{if(bad++<8)console.log('FAIL',...a)};const BEST=['lemon','sprink','gnome','cake','rake','wash','cooler','tater','dog','blower','zap','flam','radio'];
function play(lv,bot,care,seed,deck){const G=M.lwStart(lv,deck,seed);let n=0;while(!G.over&&G.t<(lv?700:3000)){if(bot)M.lwBot(G,care);M.lwStep(G,.05);
  if(++n%40==0){if(!(G.cash>=0)||G.D.some(d=>!(d.hp>0))||G.F.some(f=>!isFinite(f.y)||!isFinite(f.hp)||f.l<0||f.l>5)||new Set(G.D.map(d=>d.l*9+d.r)).size!=G.D.length)fail('level',lv,'seed',seed,'at',G.t)}G.ev=[]}if(!G.over&&lv)fail('level',lv,'seed',seed,'never ended');return G}
const rows=[];for(let lv=1;lv<=M.LW_LV.length;lv++){const deck=BEST.filter(k=>M.lwGot(lv-1).includes(k)).slice(0,M.lwSlots(lv-1)),r={};for(const [who,care] of [['good',1],['slow',2.6]]){let w=0,s=0,t=0,by={};for(let i=0;i<N;i++){const G=play(lv,true,care,i*7919+lv,deck);t+=G.t;if(G.over=='won'){w++;s+=M.lwStars(G)}else by[G.by]=(by[G.by]||0)+1}r[who]=`${Math.round(w/N*100)}% ${w?(s/w).toFixed(1):'-'}★ ${Math.round(t/N)}s`;r['by_'+who]=JSON.stringify(by);if(who=='good'&&!w)fail('level',lv,'was never won')}
  if(play(lv,false,1,lv,deck).over!='lost')fail('level',lv,'wins itself');console.log(String(lv).padStart(2),M.LW_LV[lv-1].n.padEnd(24),'good player',r.good,'· slow player',r.slow,r.by_good,r.by_slow)}
{const w=[];for(let i=0;i<Math.min(N,12);i++)w.push(play(0,true,1,i*31+7,BEST.slice(0,7)).wave);console.log('endless: reached wave',w.sort((a,b)=>a-b).join(' '))}
console.log(bad?`Lawn: ${bad} problems`:'ok   Get Off My Lawn rules');process.exitCode=bad?1:0;
