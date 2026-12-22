// Embers without a screen: whole games between computer governors, and a "person" who follows the advisor.
// node tests/embers.js [page.html, ignored] [games] ['{"years":60}'] [e1|e2|e3]
const fs=require('fs'),d=__dirname+'/../src/games/embers/';
const M=new Function(['rules','rivals'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+';return {emNew,emYear,emEndYear,emAnswer,emDo,emAdvice,emMine,emScore,emAgeCost,emOdds,emCount,EM_AGES,EM_JOBS,EM_WHO}')();
const N=+process.argv[3]||40,rules=JSON.parse(process.argv[4]||'{}'),mode=process.argv[5]||'e2';let bad=0;
const check=(G,at)=>{const e=[];const num=x=>typeof x=='number'&&isFinite(x);
  G.P.forEach((P,p)=>['food','metal','ember','cred','sci'].forEach(k=>{if(!num(P[k])||P[k]<-1e-6)e.push(`governor ${p} ${k}=${P[k]}`)}));
  G.W.forEach(w=>{if(!num(w.pop)||w.pop<=0||!num(w.un)||w.un<0||w.un>100||!num(w.em)||w.em<0||!num(w.guns)||!num(w.prog)||!M.EM_JOBS[w.job])e.push(w.n+' '+JSON.stringify(w));const o=Object.keys(w.st);if(o.length>1)e.push(w.n+' two fleets in orbit '+JSON.stringify(w.st));o.forEach(k=>['r','c','t'].forEach(s=>{if(!Number.isInteger(w.st[k][s])||w.st[k][s]<0)e.push(w.n+' ships '+JSON.stringify(w.st))}))});
  G.F.forEach(f=>{if(f.left<=0||!['r','c','t'].every(s=>Number.isInteger(f.s[s])&&f.s[s]>=0)||!M.emCount(f.s))e.push('fleet '+JSON.stringify(f))});
  if(/undefined|NaN|\[object/.test(JSON.stringify(G.news.map(n=>n.t))+JSON.stringify(G.inbox.map(m=>m.res||''))))e.push('news: '+G.news.map(n=>n.t).join(' | '));
  if(e.length&&bad++<5)console.log('FAIL',at,e.slice(0,3).join('\n  '))};
for(const who of ['computers only','a person following the advisor','a person who does nothing']){
  const how={},win=[0,0,0,0],news={},yr=[];
  for(let i=1;i<=N;i++){const G=M.emNew(mode,{rules,seed:i*7919,allAI:who=='computers only'});
    while(!G.over){
      if(who[2]!='m'&&/advisor/.test(who)){let g=30;while(g--){const a=M.emAdvice(G);if(!a)break;const o=a.o.k=='age'?{k:'tech',x:M.EM_AGES[G.P[0].age][i%2][0]}:a.o;const e=M.emDo(G,0,o);if(e){if(!/orders left/.test(e)&&bad++<5)console.log('FAIL advice refused:',e,JSON.stringify(o));break}}G.inbox.forEach((m,j)=>M.emAnswer(G,j,i%2))}
      M.emEndYear(G);check(G,`seed ${i*7919} year ${G.year}`);G.news.forEach(n=>news[n.k]=(news[n.k]||0)+1)}
    how[G.how]=(how[G.how]||0)+1;win[G.win]++;yr.push(G.year)}
  yr.sort((a,b)=>a-b);console.log(`${who}: wins ${win.map((n,p)=>M.EM_WHO[p].s+' '+n).join(', ')} · by ${JSON.stringify(how)} · middle game ends in year ${yr[N>>1]}\n   ${JSON.stringify(news)}`)}
console.log(bad?`Embers: ${bad} problems`:'ok   Embers rules');process.exitCode=bad?1:0;
