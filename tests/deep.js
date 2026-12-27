// Plays every single-player game for a long time, on purpose looking for trouble: lost or doubled cards, scores that aren't numbers, "undefined" on the screen,
// games that freeze, and saves that come back different.   node tests/deep.js page.html [seconds for each] [modes, like do5,hh]
const {chromium}=require('./browser');const path=require('path'),fs=require('fs'),os=require('os');
const secs=+process.argv[3]||12,only=process.argv[4]&&process.argv[4].split(',');
(async()=>{const h=fs.readFileSync(process.argv[2],'utf8').replace('let netHL=null;','let netHL=null;window.__t={S:()=>S,D:()=>D,modes:()=>MODES,won:()=>won,moves:()=>moves,gm:()=>gm()};');const f=path.join(os.tmpdir(),`deep_${process.pid}.html`);fs.writeFileSync(f,h);
 const words=fs.readFileSync(path.join(__dirname,'../src/words.txt'),'utf8'),b=await chromium.launch();let bad=0;
 const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+((e.stack||'').match(/at ([\w.]+)/g)||[]).slice(0,4).join(' < ')));p.on('dialog',d=>d.accept());
 await p.addInitScript(w=>{window.fetch=u=>String(u).includes('words.txt')?Promise.resolve({ok:true,text:()=>Promise.resolve(w)}):Promise.reject(new Error('off'));
  if(!localStorage.solitaire2)localStorage.setItem('solitaire2',JSON.stringify({set:{mode:'k1',sfx:false},saves:{},wins:{},done:'',at:0,once:{pl:1,pl2:1,wb:1,wr:1,wel:1,gcp:1},daily:{date:'2099-01-01',res:{},shown:{}}}))},words);
 await p.goto('file://'+f);await p.waitForTimeout(800);
 const modes=(await p.evaluate(()=>{const rt=setTimeout.bind(window);window.__rt=rt;window.setTimeout=(f,ms,...a)=>rt(f,(ms||0)/40,...a);return __t.modes()})).filter(m=>!only||only.includes(m));
 for(const m of modes){errs.length=0;const r=await p.evaluate(async([m,secs])=>{
   const $=id=>document.getElementById(id),wait=ms=>new Promise(r=>__rt(r,ms)),pr=[],say=(k,x)=>{if(pr.filter(z=>z.startsWith(k)).length<2)pr.push(k+': '+x)},rnd=a=>a[Math.floor(Math.random()*a.length)];
   for(const e of document.querySelectorAll('.sheet,#win,#today,#welcome,#dpop,#pick'))e.hidden=true;newGame(m);await wait(40);
   const t0=performance.now(),str=()=>JSON.stringify(__t.S());let last=str(),lastT=t0,ends=0,resumes=0,nextR=t0+900,changes=0,longest=0,n=0,cardN=0,titles={};
   const tap=e=>{e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}));e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}));e.click&&e.click()};
   const vis=q=>[...document.querySelectorAll(q)].filter(e=>e.offsetParent!==null&&!e.disabled);
   const walk=(o,at)=>{if(typeof o=='number'&&!isFinite(o))say('not a number',at);else if(o&&typeof o=='object')for(const k in o)walk(o[k],at+'.'+k)};
   const PILES=['hands','deck','stock','waste','tab','cells','found','discard','bone','trick','todo','pile','board'];
   const cards=()=>{const S=__t.S(),out=[];const dig=o=>{if(o&&typeof o=='object'){if(o.id!=null&&o.r!=null)out.push(o.id);else for(const k in o)dig(o[k])}};PILES.forEach(k=>S[k]&&dig(k=='tab'&&S.out!=null&&!Array.isArray(S.out)&&m[0]=='t'?S.tab.filter((c,i)=>!(S.out>>i&1)):S[k]));return out};
   while(performance.now()-t0<secs*1000){n++;const now=performance.now(),S=__t.S();
     if(!$('win').hidden){ends++;const t=$('wttl').textContent;titles[t]=(titles[t]||0)+1;if(/undefined|NaN|null|\[object/.test($('win').textContent))say('words on the result',$('win').textContent.slice(0,160));tap($('bAgain'));await wait(8);if(!$('win').hidden&&$('wttl').textContent==t&&ends>400)say('result won’t go away',t);last='';lastT=now;continue}
     // puzzles are solved the way someone who knew the answer would
     if(m[0]=='n'&&S.sol){const i=[...S.sol].findIndex((v,j)=>v=='1'&&S.cur[j]!='1');const c=i>=0&&document.querySelectorAll('.ngx')[i];if(c)tap(c)}
     else if(m[0]=='m'&&S.g){const L=S.g.map((v,j)=>[v,j]).filter(([v])=>!(v&7)),x=rnd(L);if(x)msAct(x[1],false);if(Math.random()<.004){const q=S.g.findIndex(v=>v&1&&!(v&4));if(q>=0&&S.placed)msAct(q,Math.random()<.5)}}
     else if(m[0]=='g'&&S.ans){const w=Math.random()<.35?rnd(S.ans):rnd(['crane','moist','pudgy','flbkv','zebra','their']);for(const k of w)wgKey(k);wgKey('enter');if(Math.random()<.2)wgKey('clear')}
     else if(m[0]=='w'&&S.targets){const w=Math.random()<.7?S.targets.find(x=>!S.found.includes(x)):rnd(['zzz','rate','tone','alone','stone']);if(w)wwCheck(w)}
     else{if(Math.random()<.5&&!$('bHint').hidden)tap($('bHint'));
       const hint=vis('#board .hint,#board .dom.end,#board .dslot.end,.dslot.end'),btn=vis('.hmsg button,.dmsg button,#fr button,#fr [data-k],#em [data-e]:not([data-e^=l-]):not([data-e=t-learn]):not([data-e=t-real]):not([data-e=undo]),#ag [data-a]:not([data-a^=l-]):not([data-a=undo]),.slot[data-p=stock]'),any=vis('#board .card.up,#board .dom,#board .dslot,#board .slot,#board .card');
       if(hint.length&&Math.random()<.75)tap(rnd(hint));if(btn.length&&Math.random()<(hint.length?.3:.8)){const go=btn.filter(e=>/go/.test(e.className));tap(rnd(go.length&&Math.random()<.6?go:btn))}if(any.length&&Math.random()<.4)tap(rnd(any))}
     await wait(3);const s=str();if(s!=last){last=s;changes++;lastT=performance.now()}longest=Math.max(longest,performance.now()-lastT);
     if(n%6==0){walk(__t.S(),m);const c=cards();if(c.length&&new Set(c).size!=c.length){const d=c.filter((x,i)=>c.indexOf(x)!=i);say('a card in two places',d.slice(0,4)+' of '+c.length+' '+s.slice(0,700))}
       if(__t.gm().solitaire){if(!cardN)cardN=c.length;if(c.length!=cardN&&s==str())say('cards missing',c.length+' of '+cardN)}
       const txt=($('board').innerText+' '+$('ttl').textContent+' '+$('stat').textContent+($('ag')?$('ag').innerText:'')+($('em')?$('em').innerText:''));if(/undefined|NaN|\[object/.test(txt))say('words on the screen',txt.match(/.{0,60}(undefined|NaN|\[object).{0,40}/)[0])}
     // leave and come back, the way reopening the app does
     if(performance.now()>nextR&&$('win').hidden&&!__t.won()){nextR=performance.now()+1500;save();const D=__t.D(),before=JSON.stringify(D.saves[m].S);D.saves[m]=JSON.parse(JSON.stringify(D.saves[m]));resume(m);resumes++;const after=str(),norm=t=>t.replace(/"callEnd":\d+/,'').replace(/^.*$/s,x=>m[0]=='p'&&m!='pr'?[...x].sort().join(''):x);if(!(S.over&&m[0]=='m')&&norm(after)!=norm(before)){let i=0;while(before[i]==after[i])i++;say('came back different',before.slice(Math.max(0,i-80),i+80)+' >>> '+after.slice(Math.max(0,i-80),i+80))}last='';lastT=performance.now()}
     if(__t.won()&&$('win').hidden&&performance.now()-lastT<12000){await wait(20);continue}
     if(performance.now()-lastT>2500&&$('win').hidden){if(__t.gm().solitaire||/^[gwn]/.test(m)){newGame(m);cardN=0}else{say('nothing happens any more',JSON.stringify({s:str().slice(0,1500),btn:vis('button').map(e=>e.textContent.slice(0,14)),msg:($('board').innerText||'').slice(0,200)}));newGame(m)}await wait(40);last='';lastT=performance.now()}}
   return{ends,changes,resumes,longest:Math.round(longest),titles,pr}},[m,secs]);
  const e=[...new Set(errs.filter(x=>!/setPointerCapture|releasePointerCapture/.test(x)))],ok=!e.length&&!r.pr.length;if(!ok)bad++;
  console.log(`${ok?'ok   ':'FAIL '}${m.padEnd(4)} ${r.changes} moves, ${r.ends} endings, reopened ${r.resumes}×, longest pause ${r.longest} ms  ${Object.entries(r.titles).slice(0,4).map(([t,n])=>t+' '+n).join(', ')}${[...e.slice(0,4),...r.pr].map(x=>'\n       '+x.slice(0,1500)).join('')}`);if(!ok)await p.screenshot({path:path.join(os.tmpdir(),`deep_${m}.png`)})}
 await b.close();fs.unlinkSync(f);console.log(bad?`\n${bad} games had trouble`:'\nEvery game held up.');process.exitCode=bad?1:0})();
