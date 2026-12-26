// Scanning the TV's code with a phone that has never opened the site: the app saves itself for offline use, and that must not throw the phone off the table. Neither may a reload.   node tests/scan.js [folder with the web copy]
const {chromium}=require('./browser');const path=require('path'),fs=require('fs'),http=require('http');
const D=path.resolve(process.argv[2]||path.join(__dirname,'../Mobile_Game'));
(async()=>{const TY={html:'text/html; charset=utf-8',js:'text/javascript',webmanifest:'application/manifest+json',png:'image/png',txt:'text/plain'};
 // the service worker only starts on https, so the test copy is told localhost counts too (browsers agree)
 const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0];if(f.endsWith('/'))f+='index.html';const p=path.join(D,f);if(!p.startsWith(D)||!fs.existsSync(p)){r.writeHead(404);return r.end()}let b=fs.readFileSync(p);if(f.endsWith('index.html'))b=b.toString().replace("location.protocol=='https:'&&window.top===window","window.top===window");r.setHeader('Content-Type',TY[p.split('.').pop()]||'application/octet-stream');r.end(b)}).listen(0,'127.0.0.1');
 await new Promise(r=>srv.once('listening',r));const U=`http://localhost:${srv.address().port}/`;const b=await chromium.launch();let bad=0;const W=ms=>new Promise(r=>setTimeout(r,ms)),ok=(n,x,m='')=>{if(!x)bad++;console.log(`${x?'ok   ':'FAIL '}${n} ${x?'':m}`)};
 const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await require('./fake-firebase')(c);const p=await c.newPage();let loads=0;p.on('load',()=>loads++);p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__netForceWeb=1});
 const at=()=>p.evaluate(()=>!!document.getElementById('netPh'));
 await p.goto(U+'?table=ABCD');await W(1500);ok('the scan goes straight to the table',await at());
 for(let i=0;i<40&&!await p.evaluate(async()=>!!navigator.serviceWorker&&!!(await navigator.serviceWorker.getRegistration())?.active).catch(()=>false);i++)await W(500);await W(3500);
 ok('the offline copy is saved',await p.evaluate(()=>!!navigator.serviceWorker.controller));ok('and the phone is still at the table',await at(),`page loads: ${loads}`);
 await p.reload();await W(2000);ok('a reload comes back to the table',await at());
 await W(1500);ok('it says it’s looking for the table',/Looking for table ABCD/.test(await p.innerText('#netPh')));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await p.locator('.nleave').first().click().catch(()=>{});await W(500);ok('leaving works',!await at());await p.reload();await W(2000);ok('and then a reload stays away',!await at());
 await b.close();srv.close();process.exitCode=bad?1:0})().catch(e=>{console.log('FAIL',e);process.exit(1)});
