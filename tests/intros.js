// Know It All: every category has a line for its introduction that doesn't give an answer away, and the upside-down categories are well formed.   node tests/intros.js
const fs=require('fs'),d=require('path').join(__dirname,'../src/games/shows/');const M=new Function(['quiz-data','quiz-wrong','quiz-intros'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+';return{KA_CATS,KA_WRONG,KA_INTRO,kaIntro}')();let bad=0;const no=m=>{bad++;console.log('FAIL '+m)};
const low=s=>s.toLowerCase().replace(/[’'.]/g,'');
if(M.KA_CATS.length!=M.KA_WRONG.length)no(`${M.KA_CATS.length} categories, ${M.KA_WRONG.length} lines of wrong answers`);const names=new Set();
M.KA_CATS.forEach((c,i)=>{if(names.has(c.n))no('two called '+c.n);names.add(c.n);const t=M.kaIntro(c.n);if(!t)return no('no line: '+c.n);if(t.length>85)no('long: '+c.n);if(c.q.length!=5||M.KA_WRONG[i].length!=5)no('not five: '+c.n);
  c.q.forEach((q,k)=>{const w=M.KA_WRONG[i][k]||[];if(w.length!=3||w.some(x=>q.a.some(a=>low(a)==low(x))))no(c.n+' wrong answers '+k+': '+w);for(const a of q.a)if(a.length>2&&new RegExp('(^|[^a-z])'+low(a).replace(/[^a-z0-9 ]/g,'.')+'s?($|[^a-z])').test(low(t)))no('gives it away: '+c.n+': '+t+' ('+a+')')})
  if(/^Opposite (T|S|M)/.test(c.n))c.q.forEach(q=>{if(!/ (Not by|Not starring|Not directed by|Did not come out in|Didn’t win) /.test(q.q))no('form: '+q.q)})});
M.KA_CATS.forEach(c=>{if(/^(Fictional Job|Bad Reviews|Two Clues|Villain)/.test(c.n))c.q.forEach(q=>{if(!/ Name the /.test(q.q))no('doesn’t say what to name: '+q.q)});if(/^Before and After/.test(c.n))c.q.forEach(q=>{const n={Three:3,Four:4,Five:5}[(q.q.match(/(\w+) words$/)||[])[1]];if(q.a[0].split(' ').length!=n)no('word count: '+q.q+' '+q.a[0])})});
for(const n in M.KA_INTRO)if(![...names].some(x=>x==n||x.startsWith(n+':')))no('nothing called '+n);
console.log(bad?'':`ok   ${names.size} categories, all introduced`);process.exitCode=bad?1:0;
