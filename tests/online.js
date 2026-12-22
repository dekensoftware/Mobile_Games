// Two phones and no TV, over a stand-in for Firebase: join by code, play a few turns through the real buttons and screens.   node tests/online.js page.html [game ...]
const {chromium}=require('./browser');const path=require('path'),fs=require('fs'),os=require('os');
const [,,file,...g]=process.argv,games=g.length?g:['hearts','dom','sarge','tri','bs','mind'];
(async()=>{const h=fs.readFileSync(file,'utf8').replace('let netHL=null;','let netHL=null;window.__S=()=>S;');const f=path.join(os.tmpdir(),'online_page.html');fs.writeFileSync(f,h);const b=await chromium.launch();let bad=0;const W=ms=>new Promise(r=>setTimeout(r,ms));
 for(const game of games){const errs=[];const mk=async nm=>{const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await require('./fake-firebase')(ctx);const p=await ctx.newPage();p.on('pageerror',e=>errs.push(nm+': '+e.message));p.on('dialog',d=>d.accept());
   await p.addInitScript(n=>{if(sessionStorage.x)return;sessionStorage.x=1;localStorage.setItem('solitaire2',JSON.stringify({set:{mode:'k1',sfx:false,netName:n},saves:{},wins:{},done:'',at:0,once:{pl:1,pl2:1,wb:1,wr:1,wel:1,gcp:1},daily:{date:'2099-01-01',res:{},shown:{}}}))},nm);
   await p.goto('file://'+f);await p.waitForTimeout(1000);await p.evaluate(()=>{for(const i of ['today','welcome'])document.getElementById(i).hidden=true});return p};
  const A=await mk('Ann'),B=await mk('Ben');await A.click('#bNew');await A.click('#pGnPocket');await W(3000);const code=await A.locator('.npcc').textContent();
  await B.click('#bNew');await B.fill('#pGnCode',code);await B.click('#pGnJoin');await W(3000);await A.locator(`button[data-g="${game}"]`).click();await W(400);await A.locator('button[data-a="play"]').click();await W(2200);
  if(game=='dom')for(const p of [A,B]){await p.locator('.nseats button.free').first().click();await W(900)}
  await A.locator('button[data-a="start"]').click();await W(2500);
  // turns: tap whatever the phone lights up
  const step=()=>{const vis=e=>e&&e.offsetParent!==null,q=s=>[...document.querySelectorAll(s)].filter(vis),R=a=>a[Math.floor(Math.random()*a.length)],tap=e=>{e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}));e.click()};
    const S=window.__S();if(document.body.classList.contains('netcards')){if(S.mode=='hh'&&S.phase=='pass'){for(let i=0;i<3&&S.sel.length<3;i++)tap(R(q('#board .card.up')))}else{const c=q('#board .card.up:not(.dim),#board .dom:not(.gone),#board .end');if(c.length)tap(R(c))}const m=q('.hmsg button:not([disabled]),.dmsg button,#win .cta,#bAgain');if(m.length)tap(R(m));return 'table'}
    const t=q('.nph input[type=text],.nph .ptext');if(t.length){t[0].value='dog';t[0].dispatchEvent(new Event('input',{bubbles:true}))}const x=q('.nph button:not([disabled]):not([data-a=endgame]):not([data-a=shuffle])');if(x.length)R(x).click();return 'screen'};
  const saw=new Set(),states=new Set();for(let i=0;i<45;i++){for(const p of [A,B]){saw.add(await p.evaluate(step).catch(e=>'ERR '+e.message.split('\n')[0]));states.add(await p.evaluate(()=>{const S=__S();return document.body.classList.contains('netcards')?JSON.stringify([S.phase,S.turn,S.trickNo,S.hands&&S.hands.map(h=>h.length)]):document.querySelector('.nph')?.innerText.slice(0,80)}))}await W(220)}
  const table=!['mind'].includes(game),tbtn=await A.evaluate(()=>{const e=document.getElementById('ntblb');return !!e&&e.offsetParent!==null});
  const ok=!errs.length&&(!table||saw.has('table'))&&states.size>4&&!(table&&tbtn);if(!ok)bad++;console.log(`${ok?'ok   ':'FAIL '}${game}: ${states.size} different moments, ${[...saw].join(' + ')}${tbtn?', Table button':''}${ok?'':' '+errs.slice(0,3).join(' | ')}`);await A.context().close();await B.context().close()}
 await b.close();process.exitCode=bad?1:0})();
