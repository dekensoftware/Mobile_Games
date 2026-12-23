// Taps land where the picture shows things: quarters and squares in Get Off My Lawn, and no stretched picture in any arcade game.
// node tests/taps.js page.html
const {chromium}=require('./browser'),os=require('os'),path=require('path'),OUT=path.join(os.tmpdir(),'taps-'+process.pid+'.html');let bad=0;
const fs=require('fs');
(async()=>{fs.writeFileSync(OUT,fs.readFileSync(process.argv[2],'utf8').replace('let netHL=null;','let netHL=null;window.__e=c=>eval(c);'));
const b=await chromium.launch();for(const [w,h] of [[390,844],[360,600],[412,780],[820,1180]]){const cx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:3}),p=await cx.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+OUT);await p.waitForTimeout(600);const E=c=>p.evaluate(c=>__e(c),c);
const fit=id=>E(`(()=>{const c=document.querySelector('${id}'),r=c.getBoundingClientRect();return (c.height/c.width*r.width/r.height).toFixed(3)})()`);
await E(`for(const e of document.querySelectorAll('.sheet,#win,#today,#welcome,#dpop,#pick'))e.hidden=true;D.set.sfx=false;newGame('l1')`);await p.tap('[data-n="1"]');await p.tap('#lw [data-w=go]');await p.waitForTimeout(400);const f1=await fit('#lwcv');
// tap a coin where it is really painted: find its pixels on the screen, not in the game's own numbers
await E(`S.G.C.push({id:777,x:2.5,y:5.5,v:25,t:0});S.G.cash=0;lwU.say=null`);await p.waitForTimeout(150);
const at=await E(`(()=>{const c=$('lwcv'),r=c.getBoundingClientRect(),g=lwU.g;return[r.left+(g.x+2.5*g.cw)*r.width/(c.width/g.dpr),r.top+(g.y+5.5*g.ch)*r.height/(c.height/g.dpr)]})()`);await p.touchscreen.tap(...at);await p.waitForTimeout(80);const got=await E('S.G.cash');
await E('S.G.cash=500');await p.tap('#lwbar [data-k=lemon]');const c2=await E(`(()=>{const c=$('lwcv'),r=c.getBoundingClientRect(),g=lwU.g;return[r.left+(g.x+1.5*g.cw)*r.width/(c.width/g.dpr),r.top+(g.y+6.5*g.ch)*r.height/(c.height/g.dpr)]})()`);await p.touchscreen.tap(...c2);await p.waitForTimeout(100);const put=await E(`S.G.D.map(d=>d.l+','+d.r).join()`);
await E(`newGame('j2')`);await p.tap('#jz .go');await p.waitForTimeout(250);const f2=await fit('#jz canvas');await E(`newGame('v2')`);await p.tap('#pp .go');await p.waitForTimeout(250);const f3=await fit('#pp canvas');
const ok=[f1,f2,f3].every(x=>Math.abs(x-1)<.01)&&got==25&&put=='1,6';if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+`taps line up at ${w}x${h}`+(ok?'':` stretch ${f1} ${f2} ${f3}, quarter ${got}, placed ${put}`));await cx.close()}await b.close();fs.unlinkSync(OUT);process.exitCode=bad?1:0})();
