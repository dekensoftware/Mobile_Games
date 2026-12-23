// Every single-player game: open it, take hints and tap things at high speed, and make sure nothing breaks.   node tests/solo.js page.html
const {chromium}=require('./browser');const path=require('path'),fs=require('fs'),os=require('os');
(async()=>{const s=fs.readFileSync(process.argv[2],'utf8'),h=s.replace('let netHL=null;','let netHL=null;window.__t={S:()=>S,modes:()=>MODES,won:()=>won};');const f=path.join(os.tmpdir(),'solo_page.html');fs.writeFileSync(f,h);
 const words=fs.readFileSync(path.join(__dirname,'../src/words.txt'),'utf8');const b=await chromium.launch();let bad=0;
 const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+((e.stack||'').match(/at (\w+)/)||[])[1]));p.on('dialog',d=>d.accept());
 await p.addInitScript(w=>{const rf=window.fetch;window.fetch=u=>String(u).includes('words.txt')?Promise.resolve({ok:true,text:()=>Promise.resolve(w)}):Promise.reject(new Error('off'));
  if(!localStorage.solitaire2)localStorage.setItem('solitaire2',JSON.stringify({set:{mode:'k1',sfx:false},saves:{},wins:{},done:'',at:0,once:{pl:1,pl2:1,wb:1,wr:1,wel:1,gcp:1},daily:{date:'2099-01-01',res:{},shown:{}}}))},words);
 await p.goto('file://'+f);await p.waitForTimeout(800);const modes=await p.evaluate(()=>{const rt=setTimeout.bind(window);window.__rt=rt;window.setTimeout=(f,ms,...a)=>rt(f,(ms||0)/40,...a);return __t.modes()});
 for(const m of modes){errs.length=0;const r=await p.evaluate(async m=>{const $=id=>document.getElementById(id),wait=ms=>new Promise(r=>__rt(r,ms));for(const e of document.querySelectorAll('.sheet,#win,#today,#welcome,#dpop,#pick'))e.hidden=true;
   newGame(m);await wait(30);const a=JSON.stringify(__t.S());let ends=0,moved=false;const t0=performance.now();
   while(performance.now()-t0<1500){moved=moved||JSON.stringify(__t.S())!=a;if(!$('win').hidden){ends++;$('bAgain').click();await wait(10);continue}
     if(!$('bHint').hidden)$('bHint').click();const own=[...document.querySelectorAll('.hmsg button:not([disabled]),.dmsg button,#fr button,#fr [data-k],#em [data-e]:not([disabled]):not([data-e^=l-]):not([data-e=t-learn]):not([data-e=t-real]),#ag [data-a]:not([disabled]):not([data-a^=l-])')],cards=[...document.querySelectorAll('#board .card.hint,#board .dom,#board .dslot,#board .card.up')],cells=[...document.querySelectorAll('#ms .mc,#wgk button,#board .slot')];
     for(const all of [cards,own,cells]){const set=all.filter(e=>e.offsetParent!==null),e=set[Math.floor(Math.random()*set.length)];if(e&&e.isConnected){e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}));e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}));e.click&&e.click()}}
     await wait(4)}
   const S=__t.S();moved=moved||JSON.stringify(S)!=a;$('bHelp').click();const help=$('hpT').textContent;$('help').hidden=true;$('bNew').click();const menu=!$('pick').hidden;$('pick').hidden=true;$('bSet').click();$('sheet').hidden=true;return{moved,ends,help,menu,mode:S.mode}},m);
  const e=errs.filter(x=>!/setPointerCapture|releasePointerCapture/.test(x)),ok=!e.length&&r.menu&&r.help&&r.mode==m&&(r.moved||/^[nw]/.test(m));if(!ok)bad++;console.log(`${ok?'ok   ':'FAIL '}${m.padEnd(4)} ${r.help}${r.ends?`, finished ${r.ends}×`:''}${ok?'':'  '+JSON.stringify(r)+' '+[...new Set(e)].slice(0,3).join(' | ')}`)}
 await b.close();process.exitCode=bad?1:0})();
