// Two builds side by side: deals the same game in both, plays the same moves, and compares everything on screen,
// the daily score, the share text and the help. Use it after restructuring, when nothing should look different.
//   node tests/compare.js old.html new.html
const {chromium}=require('./browser');const path=require('path'),fs=require('fs'),os=require('os');
const [,,oldF,newF]=process.argv;
const hook=f=>{const s=fs.readFileSync(f,'utf8').replace('let netHL=null;','let netHL=null;window.__t={S:()=>S,setS:x=>{S=x},won:x=>{won=x},secs:x=>{secs=x},moves:()=>moves,D:()=>D,modes:()=>MODES,L:()=>L,names:()=>NAMES,daily:m=>!!gameOf(m).daily};');
  const o=path.join(os.tmpdir(),'cmp_'+path.basename(path.dirname(path.resolve(f)))+'_'+path.basename(f));fs.writeFileSync(o,s);return 'file://'+o};
(async()=>{const b=await chromium.launch();const runs=[];
 for(const f of [oldF,newF]){const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};window.__seed=x=>{s=x};const RD=Date,t0=RD.UTC(2026,11,21,18,0,0);window.Date=class extends RD{constructor(...a){a.length?super(...a):super(t0)}static now(){return t0}};
    window.setTimeout=(f=>(g,ms,...a)=>f(()=>{},0))(window.setTimeout.bind(window));window.setInterval=()=>0;
    window.fetch=u=>String(u).includes('words.txt')?Promise.resolve({ok:true,text:()=>Promise.resolve(window.__words)}):Promise.reject(new Error('off'));
    localStorage.setItem('solitaire2',JSON.stringify({set:{mode:'k1',sfx:false},saves:{},wins:{},done:'',at:0,once:{pl:1,pl2:1,wb:1,wr:1,wel:1,gcp:1},daily:{date:'2026-12-21',res:{},shown:{}}}))});
  const words=fs.readFileSync(path.join(__dirname,'../src/words.txt'),'utf8');await p.addInitScript(w=>{window.__words=w},words);
  await p.goto(hook(f));await p.waitForTimeout(1200);
  const out=await p.evaluate(async()=>{const T=window.__t,out={},$=id=>document.getElementById(id);
    const tick=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});
    const snap=k=>{const S=T.S(),o={};const vis=e=>e&&!e.hidden;
      o.title=$('ttl').textContent;o.stat=$('stat').textContent;['bUndo','bHint','bAlt','bFin'].forEach(i=>o[i]=vis($(i))?$(i).textContent+($(i).disabled?' off':''):'-');
      ['ms','ng','wd','wg','fr'].forEach(i=>o['v'+i]=!!$(i).hidden);document.querySelectorAll('#board .coin').forEach(e=>e.remove()); /* pennies in flight land on their own clock */o.board=$('board').hidden+$('board').innerHTML;['ms','ng','wd','wg','fr'].forEach(i=>o['h'+i]=$(i).innerHTML);
      o.state=JSON.stringify(S);out[k]=o};
    for(const m of [...T.modes()].sort()){for(const kind of ['new','daily']){if(kind=='daily'&&!T.daily(m))continue;window.__seed(4242);const k=m+' '+kind;
      try{if(kind=='new')newGame(m);else{start(makeDaily(m),true)}for(let i=0;i<30;i++)await tick();
        const S=T.S();const pre=!!(S.sol||S.targets||S.ans||!'nwg'.includes(m[0]));out[k+' loaded']=pre;snap(k);
        openHelp();out[k+' help']=$('hpT').textContent+$('hpB').innerHTML;$('help').hidden=true;
        syncSettings();out[k+' settings']=$('sGameH').textContent+$('sHintNote').textContent+['sgHints','sgSide','sgFC','sgNone','sgPK','rowAnte','rowProg'].map(i=>$(i).hidden).join();
        out[k+' now']=nowName()+unfin(m)+canGiveUp();
        try{out[k+' cards']=JSON.stringify(piles())}catch(e){out[k+' cards']='n/a'}
        for(const id of ['bHint','bAlt']){if(!$(id).hidden){try{$(id).onclick()}catch(e){out[k+id+' err']=e.message}for(let i=0;i<5;i++)await tick();snap(k+' after '+id);['fcl'].forEach(x=>$(x)&&($(x).hidden=true))}}
        // tap things: every card or square once
        const cs=[...document.querySelectorAll('#board .card,#board .dom,#board .hmsg button')].slice(0,60);for(const c of cs){if(c.isConnected)c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1,clientX:50,clientY:50}));if(c.isConnected&&c.tagName=='BUTTON')c.click()}
        snap(k+' tapped');out[k+' busy']=nowName()+unfin(m);
        T.secs(95);
        for(const win of [true,false]){for(const [n,f] of [['score',()=>dailyScore(win)],['line',()=>dailyLine(win,700)],['pic',()=>dailyPic(win)],['mini',()=>dailyMini(win,'x')],['word',()=>dailyTitle(win,700)]]){let v;try{v=f()}catch(e){v='threw'}out[`${k} ${win?'win':'loss'} ${n}`]=v}}
        try{out[k+' partial']=JSON.stringify([giveUpScore(),giveUpDetail()])}catch(e){out[k+' partial']='threw'}
        if(canGiveUp()){giveUp();snap(k+' gave up')}
        $('win').hidden=true;$('bAgain').onclick();for(let i=0;i<30;i++)await tick();snap(k+' again');resume(m,false);for(let i=0;i<30;i++)await tick();snap(k+' resumed')
      }catch(e){out[k+' ERR']=e.message+(e.stack||'').split('\n')[1]}}}
    out.fams=[...document.querySelectorAll('.itile')].map(x=>x.textContent).join();openPicker();out.picker=$('pList').innerHTML;openWelcome();out.welcome=$('wlc').innerHTML;
    return out});
  runs.push({out,errs});await p.close()}
 await b.close();
 const [a,c]=runs,keys=[...new Set([...Object.keys(a.out),...Object.keys(c.out)])];let same=0;const diff=[];
 const eq=(x,y)=>JSON.stringify(x)==JSON.stringify(y);
 for(const k of keys){if(eq(a.out[k],c.out[k]))same++;else{const x=a.out[k],y=c.out[k];if(x&&typeof x=='object'&&y)for(const f in x)if(!eq(x[f],y[f])){let i=0;const s=String(x[f]),t=String(y[f]);while(s[i]==t[i]&&i<s.length)i++;diff.push([k+' · '+f,s.slice(Math.max(0,i-20),i+80),t.slice(Math.max(0,i-20),i+80)])}if(!x||typeof x!='object'||!y)diff.push([k,String(x).slice(0,160),String(y).slice(0,160)])}}
 console.log(`${same} of ${keys.length} the same`);if(process.env.ERRS)console.log(keys.filter(k=>/ERR|err$/.test(k)).map(k=>k+': '+JSON.stringify(a.out[k])).join('\n'));
 const lim=+process.env.MAX||40;diff.slice(0,lim).forEach(d=>console.log('DIFF',d.join('\n   ')));if(diff.length>lim)console.log('… and',diff.length-lim,'more');
 console.log('page errors',a.errs.slice(0,3),c.errs.slice(0,3));process.exitCode=diff.length||c.errs.length?1:0})();
