// Family Farm without a screen: whole games between computer families, a "person" who follows the advisor, and one who does nothing.
// node tests/farm.js [page.html, ignored] [games] ['{"years":20}'] [a1|a2|a3]
const fs=require('fs'),d=__dirname+'/../src/games/farm/';
const M=new Function(['rules','families'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+';return {agNew,agNext,agAnswer,agDo,agAdvice,agCount,agWorth,agMail,agMine,agBuyPlan,agGoOn,agValue,agElev,AG_CO,AG_WHO,AG_CROP}')();
const N=+process.argv[3]||40,rules=JSON.parse(process.argv[4]||'{}'),mode=process.argv[5]||'a2',more=process.argv[6];let bad=0;const fail=(...a)=>{if(bad++<6)console.log('FAIL',...a)};
const num=x=>typeof x=='number'&&isFinite(x);
function check(G,at){const e=[];G.P.forEach((P,p)=>{['cash','debt','cdebt','coop','short','hands','mach'].forEach(k=>{if(!num(P[k])||P[k]<-1e-6)e.push(`family ${p} ${k}=${P[k]}`)});for(const c in P.grain)if(!num(P.grain[c])||P.grain[c]<-1e-6)e.push('grain '+P.grain[c]);if(!num(M.agWorth(G,p)))e.push('worth');if(P.alive!=(M.agCount(G,p)>0))e.push(`family ${p} alive ${P.alive} with ${M.agCount(G,p)} squares`)});
  G.sq.forEach((s,i)=>{if(s.o<-2||s.o>4||!num(s.h)||s.h<0||s.h>100||(s.c&&!M.AG_CROP[s.c]))e.push(`square ${i} ${JSON.stringify(s)}`)});for(const c in G.price)if(!num(G.price[c]))e.push('price');if(!num(G.C.cash)||G.C.cash<-1e-6)e.push('company cash '+G.C.cash);
  const t=G.news.map(n=>n.t).concat(G.inbox.map(m=>M.agMail(G,m).t+(m.res||''))).join(' | ');if(/undefined|NaN|\[object|null/.test(t))e.push('words: '+t);if(e.length)fail(at,e.slice(0,3).join('\n  '))}
for(const who of ['computers only','a person following the advisor','a person who does nothing']){
  const win=[0,0,0,0,0],how={},news={},yr=[],at={},end=[0,0,0,0,0],pr={corn:0,soy:0,wheat:0,cattle:0},pl={corn:0,soy:0,wheat:0,cattle:0,'':0};let np=0,gone=[0,0,0,0],lon=0,built=0;
  for(let i=1;i<=N;i++){const G=M.agNew(mode,{rules,seed:i*7919,allAI:who=='computers only'});
    while(!G.over){
      if(/advisor/.test(who)){let g=60;while(g--){const a=M.agAdvice(G);if(!a)break;const e=M.agDo(G,0,a.o);if(e){fail('advice refused:',e,JSON.stringify(a.o));break}}G.inbox.forEach((m,j)=>M.agAnswer(G,j,m.k=='ev'?i%2:m.k=='lend'))}
      if(G.q==3){for(const c in pr)pr[c]+=G.price[c];np++;G.sq.forEach(s=>pl[s.c]++)}
      M.agNext(G);check(G,`seed ${i*7919} year ${G.year} ${G.q}`);G.news.forEach(n=>news[n.k]=(news[n.k]||0)+1);
      if(G.q==0&&[2,4,7,10,13].includes(G.year)&&!G.over){const a=at[G.year]=at[G.year]||{n:0,s:[0,0,0,0,0],w:[0,0,0,0],h:[0,0,0,0],m:[0,0,0,0],c:[0,0,0,0]};a.n++;for(let p=0;p<5;p++)a.s[p]+=M.agCount(G,p);G.P.forEach((P,p)=>{a.w[p]+=M.agWorth(G,p);a.h[p]+=P.hands;a.m[p]+=P.mach;a.c[p]+=P.cash-P.debt})}}
    win[G.win]++;how[G.how]=(how[G.how]||0)+1;yr.push(G.year);G.P.forEach((P,p)=>{if(!P.alive)gone[p]++;end[p]+=M.agCount(G,p)});end[4]+=M.agCount(G,4);built+=G.built}
  yr.sort((a,b)=>a-b);console.log(`${who}: wins ${win.map((n,p)=>M.AG_WHO[p].s+' '+n).join(', ')} · ${JSON.stringify(how)} · middle game ends in year ${yr[N>>1]}`);
  if(more){const f=(a,n,d=1)=>a.map(x=>(x/n).toFixed(d)).join(' ');console.log('  squares at end',f(end,N),'gone',gone.join(' '),'co-op',built);for(const y in at){const a=at[y];console.log(`  y${y} squares ${f(a.s,a.n)} worth ${f(a.w,a.n,0)} cash-debt ${f(a.c,a.n,0)} hands ${f(a.h,a.n)} mach ${f(a.m,a.n)}`)}console.log('  prices',Object.keys(pr).map(c=>c+' '+(pr[c]/np).toFixed(2)).join(' '),'planted',Object.keys(pl).map(c=>(c||'idle')+' '+(pl[c]/np).toFixed(1)).join(' '));console.log('  ',JSON.stringify(news))}}
// a rich person who buys the company out in some year, auctions a square most winters, and keeps farming ten years past the end
{let sold=0,auc=0,past=0,back=0,ended=0;for(let i=1;i<=Math.min(N,60);i++){const G=M.agNew(mode,{rules,seed:i*7919}),yr=2+i%16;let done=0,was=null;
  while(true){if(G.over){if(!M.agGoOn(G)){ended++;break}if(G.over||G.how||G.q)fail('carrying on left the game over')}if(G.year>25){past++;break}
    if(G.year>=yr&&!done&&G.q==i%4){const b=M.agBuyPlan(G,0);G.P[0].cash+=b.short+20;const n=M.agCount(G,0);if(b.n){const e=M.agDo(G,0,{k:'buyco'});if(e)fail('buyout refused:',e);else{done=1;sold++;if(G.coop&&!G.built||M.agCount(G,4)||M.agCount(G,0)!=n+b.n||!G.C.gone||M.agElev(G)!=0)fail('buyout left something behind')}}}
    if(!G.q&&i%3){const j=M.agMine(G,0).find(j=>!G.sq[j].home);if(j!=null&&!M.agDo(G,0,{k:'auction',i:j,nb:i%2}))was=j}
    let g=60;while(g--){const a=M.agAdvice(G);if(!a)break;const e=M.agDo(G,0,a.o);if(e){fail('advice refused:',e,JSON.stringify(a.o));break}}G.inbox.forEach((m,j)=>M.agAnswer(G,j,m.k=='ev'?i%2:m.k=='lend'));
    const nb=was!=null&&i%2;M.agNext(G);check(G,`buyout seed ${i*7919} year ${G.year} ${G.q}`);if(was!=null){if(G.sq[was].o!=0)auc++;if(nb&&G.sq[was].o==4&&!G.news.some(n=>n.k=='taken'))fail('the company won a neighbors-only auction');was=null}
    if(G.C.gone&&M.agCount(G,4))back++}}
  console.log(`buying the company out: ${sold} times, ${auc} squares auctioned off, ${past} games went on to year 25, ${ended} ended first, the company came back ${back} times`);if(back)fail('a bought-out company came back')}
console.log(bad?`Farm: ${bad} problems`:'ok   Family Farm rules');process.exitCode=bad?1:0;
