/* Every Game Night game adds itself with addPartyGame({...}) at the bottom of its own file.
   id, name, icon, min, players, blurb, how   what the lists on the phones and the TV say
   tv:()=>...  phone:()=>...                  its TV and its phone (most use netUIPhone, which draws whatever the TV describes)
   wall:'Cards & tiles' or 'Party games'      which of the two lists it's in (they're alphabetical)
   phonesOnly:true                            it works without a TV
    A game that shows more on the TV than its phones do also sets T.mid (see phones-only.js) */
function netRoom(){const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=c[Math.floor(Math.random()*c.length)];return s=='PETS'?netRoom():s} // PETS is the monsters' trading post
const NET_GAMES=[],NET_ENG={},NET_ROWS=['Cards & tiles','Party games'];
function addPartyGame(g){NET_GAMES.push(g)}
const netGame=id=>NET_GAMES.find(g=>g.id==id),netPhonesOnly=id=>{const g=netGame(id);return !!g&&!!g.phonesOnly};
const netWall=()=>NET_ROWS.map(r=>[r,NET_GAMES.filter(g=>g.wall==r).sort((a,b)=>a.name.localeCompare(b.name)).map(g=>g.id)]);
/* Seats at a card table: people in the order they joined (the host can mix them up), computers in whatever is left. */
function cardSeats(T){
  T.order=[];T.seatName=p=>T.G.names[p];T.isCpu=p=>!T.G.ids[p];T.away=p=>{const id=T.G.ids[p];return id&&!T.alive(id)};
  T.sitDown=(seats=[0,1,2,3])=>{const hum=T.order.filter(T.alive).concat(T.players().filter(id=>!T.order.includes(id))).slice(0,seats.length),used=[],ids=[null,null,null,null],names=['','','',''];
    seats.forEach((q,i)=>{ids[q]=hum[i]||null});
    seats.forEach(q=>{if(ids[q]){names[q]=T.cl[ids[q]].name;return}
      const pool=DOM_NTVN.filter(n=>!used.includes(n)),n=pool[Math.floor(Math.random()*pool.length)]||'Computer';used.push(n);names[q]='🤖 '+n});
    T.order=[];return{ids,names}};
  // the host's buttons before and after a game; true when it was one of them
  T.tableButtons=(m,start)=>{if(m.from!=T.host)return false;
    if(m.type=='shuffle'&&T.phase=='lobby'){T.order=dtShuf(T.players());return true}
    if(m.type=='start'&&T.phase=='lobby'){start();return true}
    return false};
}
/* The table kit: what every TV game shares, so a game only brings its rules and its two screens.
   A game sets T.handle(m), T.view(id) (what one phone sees), T.draw() (the TV picture), and optionally
   T.snap() for saving the table, T.hostPick(), T.onLeft(id). */
const netKicked={}; // phones the host took off the table (they can come back by joining again)
/* Results: for a few seconds after they come up, every phone only says to look at the TV, so nobody taps past them by accident. After somebody does go on, the host can go back:
   the game is put back the way it was a moment before, the same way a TV that reloads picks up where it left off. NET_LOOK.ms is how long, NET_LOOK.back how long the way back is offered */
const NET_LOOK={ms:window.__netLook??4500,back:30000},netNext=u=>u&&!u.blocks.some(b=>b.t=='gs')&&u.blocks.some(b=>b.t=='btn'&&(b.a=='next'||b.a=='again'));
function netLookAt(T,vs){const now=Date.now();let sig=T.lookSig?T.lookSig():null;if(!T.lookSig&&T.phase!='play'&&T.phase!='lobby'&&T.kind!='menu'){const x=vs.find(([id,v])=>id==T.host&&netNext(v.ui))||vs.find(([id,v])=>netNext(v.ui));sig=x?T.phase+x[1].ui.key:null}
  if(sig!==T.lk.sig){T.lk={sig,until:sig==null?0:now+NET_LOOK.ms};if(sig!=null)setTimeout(()=>{if(!T.dead)T.push()},NET_LOOK.ms+40)}if(T.lk.until<=now)return;
  for(const [,v] of vs){v.look=1;const u=v.ui;if(!u||u.blocks.some(b=>['gs','leave','text','submit','review'].includes(b.t)))continue;
    v.ui=netPocketOn?Object.assign({},u,{blocks:u.blocks.filter(b=>b.t!='btn'||!['next','again'].includes(b.a))}):{key:u.key+'#',head:u.head,blocks:[{t:'look'}]}}}
const netLocked=(T,m)=>(m.type=='next'||m.type=='again')&&T.lk.sig!=null&&Date.now()<T.lk.until;
/* Play again goes back to the lobby in every game. A game with something else to put away does it in T.onAgain */
function netStep(T,m){if(m.type=='again'){if(m.from==T.host&&(T.phase=='final'||T.phase=='over')){T.tok++;T.phase='lobby';T.G=null;if(T.onAgain)T.onAgain()}return}
  const go=T.snap&&T.restore&&(m.type=='next'&&T.phase!='play'||m.type=='gs'&&m.a=='next'&&T.G&&T.G.ph=='src')&&!(T.noBack&&T.noBack()),was=go&&JSON.stringify(T.snap()),q=T.handle&&T.handle(m);if(go&&JSON.stringify(T.snap())!=was)T.back={st:was,at:Date.now(),ph:T.phase};return q}
const netCanBack=T=>!!T.back&&T.phase==T.back.ph&&Date.now()-T.back.at<NET_LOOK.back;
/* The game's over: everybody's phone (just the teacher's in class) can start another one or go back to the game list. Whoever does is the host from then on, so nobody is stuck because the host put their phone down */
const netOver=T=>T.kind!='menu'&&(T.over?T.over():T.phase=='final'||T.phase=='over'),netAgain=()=>netClass()?'The host taps Play again on their phone.':'Anyone can tap Play again on their phone.';
const NET_IDLE=window.__netIdle||20000; // with nobody touching anything, the end of a game goes back to the game list by itself (never in class)
function netIdle(T){if(!netOver(T)||netClass()||!T.host){T.idle=0;return}const now=Date.now();if(!T.idle)T.idle=now+NET_IDLE+(T.lk.sig!=null?NET_LOOK.ms:0);else if(now>=T.idle&&T.switchTo){T.idle=0;T.switchTo('menu')}}
/* the buttons at the end are the same in every game, so a game's last screen doesn't bring any */
function netFin(T,id,v){if(!v.ui||!netOver(T))return v;const u=v.ui,can=!netClass()||id==T.host;v.ui=Object.assign({},u,{blocks:[...u.blocks.filter(b=>!(b.t=='btn'&&b.a=='again')),can?{t:'btn',a:'again',label:'Play again',gold:1}:{t:'note',p:'The host can start another game.'}]});return v}
function netEnd(T,id,v){const u=v.ui,can=!netClass()||id==T.host;if(can&&!v.look&&T.idle)v.till=T.idle;if(!u){if(can&&!v.look)v.fin=1;return}
  if(v.look){v.ui=Object.assign({},u,{blocks:u.blocks.filter(b=>!(b.t=='btn'&&b.a=='again'))});return}if(!can)return;
  const pa=b=>b.t=='btn'&&b.a=='again';v.ui=Object.assign({},u,{fin:1,blocks:[...u.blocks.filter(b=>!pa(b)),...u.blocks.filter(pa),{t:'btn',a:'endgame',label:'All games'}]})}
const NET_GONE=15000; // how long a phone can be quiet before the game goes on without it
function netBase(root,tr,carry,kind,title,cls){if(carry&&carry.solo)return ctBase(carry,kind,title); // one person against the computer (src/games/cat-tables.js)
  const T={root,tr,kind,title,impWas:carry&&carry.imp,room:carry&&carry.room||netRoom(),cl:carry&&carry.cl||{},host:carry&&carry.host||null,phase:'lobby',tok:0,n:0,sent:{},lk:{sig:null,until:0},back:null,wrap:f=>f()};
  // the host keeps their place for 25 seconds when their phone goes quiet, and in class for five minutes, so the teacher's screen never lands on a student's phone because the teacher's went to sleep
  T.born=Date.now();T.holdHost=()=>{const h=T.cl[T.host],q=Date.now();return !!h&&q-h.last<(netClass()?300000:25000)&&h.last>0};
  // after a reload nobody is host until the one we had checks in, or doesn't for a while
  T.hostWas=null;if(T.host&&!T.cl[T.host]){T.hostWas=T.host;T.host=null}const saved=id=>T.hostWas&&T.hostWas!=id&&Date.now()-T.born<(netClass()?300000:9000);
  T.now=()=>Date.now();T.alive=id=>!!(id&&T.cl[id]&&(T.cl[id].bot||Date.now()-T.cl[id].last<NET_GONE));T.isBot=id=>!!(T.cl[id]&&T.cl[id].bot);
  (carry&&carry.bots||[]).forEach(([id,name])=>{T.cl[id]={name,bot:1,last:0}});T.send=m=>{const c=m.to&&T.cl[m.to];if(c&&c.via)m=Object.assign({},m,{to:c.via,for:m.to});T.tr.send(m)};
  T.tr.on=m=>T.wrap(()=>{
    if(m._server){if(m._server=='left'&&m.room==T.room&&T.cl[m.id]){const c=T.cl[m.id];c.last=Math.min(c.last,Date.now()-NET_GONE+5000)}return} // the Pi says a phone dropped: it has five seconds to come back
    if(m.to&&m.to!='tv'||m.room&&m.room!=T.room||!m.from||m.from=='tv')return;
    if(netKicked[m.from]){if(m.type=='hello')delete netKicked[m.from];else return}
    if(m.mr)return netHouseMsg(T,m); // another house's TV
    if(netClass())classClean(m);
    const c=T.cl[m.from]=T.cl[m.from]||{name:'Player',last:0};c.last=Date.now();if(m.h)c.h=+m.h||1;if(m.name){c.nm=String(m.name).slice(0,16);c.name=netHTagged(T,c)}if(m.kid!=null)c.kid=!!m.kid;if(String(m.from).includes('~'))c.via=String(m.from).split('~')[0];
    if(m.type=='hello'||m.got!=null&&c.vn&&m.got!=c.vn&&Date.now()-c.vt>2500)T.sent[m.from]=null; // it says which screen it has. Not the last one sent? Then that got lost, and it goes again
    if((!T.host||!T.alive(T.host)&&!T.holdHost())&&!c.bot&&!c.via&&!saved(m.from)){T.host=m.from;T.hostWas=null}
    if(m.type=='tmsg'){c.via||netMsgGot(T,m);return}
    if(m.type=='game'&&m.from==T.host&&T.phase=='lobby'&&m.game!=T.kind&&T.switchTo&&(!netPocketOn||netPhonesOnly(m.game))&&!(netClass()&&CLASS_NO.includes(m.game)))return T.switchTo(m.game);
    if((m.type=='again'||m.type=='endgame')&&m.from!=T.host&&netOver(T)&&!netClass()&&!netLocked(T,m)){if(c.via||c.bot)m=Object.assign({},m,{from:T.host});else T.host=m.from}
    if(m.type=='endgame'&&m.from==T.host&&T.kind!='menu'&&T.switchTo)return T.switchTo('menu');
    if(m.type=='sethost'&&m.from==T.host&&T.alive(m.id)&&!T.cl[m.id].bot&&!T.cl[m.id].via){T.host=m.id;T.flash&&T.flash(`<b>${escHtml(T.cl[m.id].name)}</b> is the host now`);T.push(true);return}
    if(m.type=='kick'&&m.from==T.host&&m.id&&m.id!=T.host&&T.cl[m.id]){const ids=[m.id,...Object.keys(T.cl).filter(x=>T.cl[x].via==m.id)];
      ids.forEach(id=>{const k=T.cl[id];if(!k)return;if(k.bot){delete T.cl[id];return}netKicked[id]=1;k.last=0;k.off=1;T.send({type:'kicked',to:id});T.onLeft&&T.onLeft(id)});
      T.flash&&T.flash(`<b>${escHtml(T.cl[m.id]?T.cl[m.id].name:'A player')}</b> left the table`);T.push(true);return}
    if(T.bot&&m.from==T.host&&T.phase=='lobby'&&(m.type=='addbot'||m.type=='rmbot')){const bs=Object.keys(T.cl).filter(T.isBot);
      if(m.type=='rmbot'&&bs.length)delete T.cl[bs[bs.length-1]];
      if(m.type=='addbot'&&T.players().length<(T.maxP||8)){const used=bs.map(b=>T.cl[b].name),nm=NET_BOTS.find(n=>!used.includes(n))||'🤖 Bot';let k=1;while(T.cl['bot'+k])k++;T.cl['bot'+k]={name:nm,bot:1,last:0}}
      return T.push()}
    if(T.imp&&T.imp.msg(m))return T.push();
    if(m.type=='ruling'){if(m.from==T.host&&T.rules&&T.phase!='lobby'){const r=T.rules().find(r=>r.id===m.id);if(r&&(!r.to||r.to.some(t=>t[0]===m.pick))){const t=T.rerule(r.id,m.pick);if(t){tvSound('ding');T.flash(`⚖️ ${t}`)}T.push()}}return}
    if(netLocked(T,m))return;if(m.type=='goback'){if(m.from==T.host&&netCanBack(T)&&T.restore)T.restore(JSON.parse(T.back.st));return}
    if(m.type=='stir'){if(T.idle)T.idle=Math.max(T.idle,Date.now()+NET_IDLE);return T.push()}
    const quiet=netStep(T,m)=='quiet'; // live drawing strokes don't need every phone's screen rechecked
    if(m.type=='leave'){delete T.cl[m.from];if(T.host==m.from)T.host=null}
    if(!quiet)T.push()});
  T.push=force=>T.wrap(()=>{if(T.dead)return;T.draw&&T.draw();
    if(T.kind!='menu'&&T.phase!=T.lastPh){if(T.lastPh=='lobby'&&T.phase!='lobby'&&T.tr.stat){const hu=Object.keys(T.cl).filter(x=>T.alive(x)&&!T.cl[x].bot);
      T.tr.stat({g:T.kind,n:hu.length,k:hu.filter(x=>T.cl[x].kid).length,b:(T.G&&T.G.ids?T.G.ids.filter(x=>!x).length:0)+Object.keys(T.cl).filter(x=>T.alive(x)&&T.cl[x].bot).length,m:netPocketOn?'phones':'tv'})}T.lastPh=T.phase}
    const tbl={pl:Object.keys(T.cl).filter(T.alive).map(x=>[x,T.cl[x].name,T.cl[x].bot?1:0,T.cl[x].kid?1:0,T.cl[x].via?1:0]),game:T.kind=='menu'?'':T.title};
    const lk=netPocketOn?netClass()?0:2:netLinked(T)?1:0; // 1: more than one TV, so phones can send them a message. 2: no TV, and messages go to everybody's phone (not in class)
    const vs=[];for(const id in T.cl)if(T.alive(id)&&!T.cl[id].bot)vs.push([id,Object.assign(netFin(T,id,(netPocketOn?pocketView:(T,id,v)=>v)(T,id,T.imp?T.imp.view(id,T.view(id)):T.view(id))),{type:'view',to:id,kind:T.kind,room:T.room},id==T.host?{tbl}:{},lk?{lk}:{})]);netLookAt(T,vs);
    netIdle(T);if(T.dead)return;for(const [id,v] of vs){
      if(id==T.host&&!v.look&&netCanBack(T)){v.back=1;if(v.ui)v.ui=Object.assign({},v.ui,{blocks:[...v.ui.blocks,{t:'btn',a:'goback',label:'↩ Back to the last results'}]})}
      // answers the host can change their mind about: T.rules() is a list of {id, q, x: what was said, n: who, ok, y: what the button says, h and p: what it asks first}, and T.rerule(id) does it
      if(id==T.host&&T.rules&&v.ui&&T.phase!='lobby'){const l=T.rules().slice(0,10);if(l.length)v.rl=l}
      if(netOver(T))netEnd(T,id,v);else if(v.ui&&!v.look&&id==T.host&&T.kind!='menu'&&T.phase!='lobby'&&(T.isBreak?T.isBreak():/^(show|reveal|final)$/.test(T.phase)))v.ui=Object.assign({},v.ui,{blocks:[...v.ui.blocks,{t:'btn',a:'endgame',label:'End game · back to the game list',end:1}]});
      const k=JSON.stringify(v);if(force||T.sent[id]!=k){T.sent[id]=k;const c=T.cl[id];c.vn=(c.vn||0)+1;c.vt=Date.now();T.send(Object.assign({},v,{vn:c.vn}))}}
    if(T.bot)for(const id in T.cl)if(T.cl[id].bot&&!T.botT[id]){const r=T.bot(id);if(r)T.botT[id]=setTimeout(()=>{T.botT[id]=0;if(T.dead||!T.cl[id])return; // a computer player "thinks" a moment, then looks again before it acts
        const r2=T.bot(id);if(r2){const {wait,...msg}=r2;T.tr.on(Object.assign({from:id,room:T.room},msg))}},r.wait||1400)}
    T.autosave()});
  T.botT={};
  T.beat=setInterval(()=>{T.send({type:'tv',all:true,room:T.room,from:'tv',now:Date.now(),game:T.kind,title:T.title,pocket:netPocketOn?1:0});
    for(const id in T.cl){const c=T.cl[id],on=T.alive(id);if(!on&&!c.off&&c.last){c.off=1;T.onLeft&&T.wrap(()=>T.onLeft(id))}else if(on)c.off=0;if(!on&&Date.now()-c.last>60000&&!(id==T.host&&T.holdHost())){delete T.cl[id];delete T.sent[id]}}
    if(T.host&&!T.alive(T.host)&&!T.holdHost()){T.host=null;const k=(T.hostPick&&T.hostPick())||Object.keys(T.cl).find(id=>T.alive(id)&&!T.cl[id].bot);if(k)T.host=k}
    T.push(!T.tr.reliable&&++T.n%4==0)},1500);
  // the screen: laid out at 1280×720 and scaled to fit
  root.innerHTML=`<div class="ntv ${cls||''}"><div class="ntvin"><div class="ntvc"></div><div class="npl"></div></div></div>`;
  T.box=root.firstChild;T.stage=T.box.firstChild;T.inn=T.stage.firstChild;T.popL=T.stage.lastChild;
  const fit=()=>{const w=T.box.clientWidth,h=T.box.clientHeight,k=Math.min(w/1280,h/720);T.stage.style.transform=`translate(${(w-1280*k)/2}px,${(h-720*k)/2}px) scale(${k})`};
  T.ro=new ResizeObserver(fit);T.ro.observe(T.box);setTimeout(fit,0);
  T.mq=[];T.mirT=setInterval(()=>netSceneSend(T),100); // for another house's TV
  T.paint=h=>{if(netLinked(T)&&(T.phase=='lobby'))h=h.replace(`Room ${T.room}`,`Room ${T.room} · ${netHLine(T)}`);if(h!=T.last){T.last=h;if(T.morph&&T.inn.firstChild){const t=document.createElement('div');t.innerHTML=h;netMorph(T.inn,t)}else T.inn.innerHTML=h;return true}};
  T.lays={};T.layer=(name,h)=>{let e=T.lays[name];if(!e){e=T.lays[name]=document.createElement('div');e.className='nlay';T.stage.insertBefore(e,T.popL)}if(e._h!==h){e._h=h;e.innerHTML=h}};
  T.flash=h=>{netTap(['flash',h]);let w=T.lays._flash;if(!w){w=T.lays._flash=document.createElement('div');w.className='nflash';T.stage.insertBefore(w,T.popL)}const e=document.createElement('span');e.innerHTML=h;w.appendChild(e);while(w.children.length>5)w.firstChild.remove();setTimeout(()=>e.remove(),3600)};
  T.banner=()=>D.set.sfx!==false&&(!actx||actx.state!='running')?`<div class="nsnd">Click or press OK on the remote to turn on the table's sound</div>`:'';
  T.qrBlock=()=>{const web=netWeb(),code=T.qrCode?T.qrCode():T.room,url=web?location.origin+location.pathname+'?table='+code:T.url||location.origin+'/';let qr='';try{qr=qrSvg(web?url:url+'?table='+code,5)}catch(e){}
    return `<!--qr--><div class="nqr">${qr}<div>${web?`<p>Scan with your phone’s camera to join.</p><p class="nwifi">Or open the Games app, go to Games → Game Night, and type <b>${code}</b></p>`:`<p>Scan with your phone’s camera to join.</p><p class="nwifi">Your phone must be on the home Wi‑Fi.</p>`}${web?'':`<p class="nsmall">${url.replace(/^https?:\/\//,'').replace(/\/$/,'')}</p>`}${netSrv.v==1?'<p class="nsmall nold">The Pi is running the old server.py. Copy the new one over and restart it.</p>':''}</div></div><!--/qr-->`};
  T.later=(f,ms)=>{const k=T.tok;setTimeout(()=>{if(k==T.tok&&!T.dead)T.wrap(()=>{f();T.push()})},ms)};
  T.isKid=id=>!!(id!=null&&T.cl[id]&&T.cl[id].kid);
  T.clockSet=sec=>{if(sec&&Object.keys(T.cl).some(id=>T.cl[id].kid&&T.alive(id)))sec=Math.round(sec*1.5); // a kid at the table: 50% more time
    T.ck=sec?{end:Date.now()+sec*1000,dur:sec*1000}:null;T.tick=-1};
  T.clk=setInterval(()=>{if(!T.ck)return;const left=Math.max(0,Math.ceil((T.ck.end-Date.now())/1000)),e=T.stage.querySelector('.pclkw .dtclk'),f=T.stage.querySelector('.pclkw .dttvf');
    if(e&&e.textContent!=String(left))e.textContent=left;if(f){f.style.width=Math.max(0,100*(T.ck.end-Date.now())/T.ck.dur)+'%';f.classList.toggle('low',left<=5)}
    if(left<=5&&left>0&&left!=T.tick){T.tick=left;tvSound('tick')}},200);
  T.waiting=ids=>Object.keys(T.cl).filter(id=>T.alive(id)&&!ids.includes(id)).map(id=>T.cl[id].name);
  const unlock=()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}setTimeout(()=>{T.last='';T.wrap(()=>T.draw&&T.draw())},100)};
  root.addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
  T.redraw=()=>{T.last='';T.wrap(()=>T.draw&&T.draw())};T.busy=()=>T.kind!='menu'&&T.phase!='lobby';
  // the table is saved on the Pi as it goes, so a TV that reloads (or a Fire Stick that naps) picks up where it left off
  T.autosave=()=>{if((netSrv.v<2&&!netWeb())||T.dead)return;const s=JSON.stringify({kind:T.kind,room:T.room,host:T.host||T.hostWas,bots:Object.keys(T.cl).filter(T.isBot).map(id=>[id,T.cl[id].name]),mir:Object.fromEntries(Object.entries(T.tr.mir||{}).map(([i,m])=>[i,{h:m.h,name:m.name}])),imp:T.imp?{ty:T.imp.ty,on:T.imp.m.on,set:T.imp.m.set}:undefined,state:T.phase!='lobby'&&T.snap?T.snap():null});
    if(s==T.saved)return;T.saved=s;if(!T.svT)T.svT=setTimeout(()=>{T.svT=0;netStore.put('tables/tv',Object.assign(JSON.parse(T.saved),{at:Date.now()}))},800)}; // at most every 0.8 seconds, however busy it gets
  T.pause=()=>{T.dead=true;T.tok++;clearInterval(T.beat);clearInterval(T.mirT);clearInterval(T.scrT);clearInterval(T.clk);clearTimeout(T.svT);T.ro.disconnect();T.imp&&T.imp.off();T.onPause&&T.onPause();root.removeEventListener('pointerdown',unlock);removeEventListener('keydown',unlock)};
  T.stop=()=>{T.pause();T.tr.close&&T.tr.close()};
  netInfo().then(()=>{if(netSrv.ip)T.url=`http://${netSrv.ip}:${netSrv.port}/`;T.last='';T.wrap(()=>T.draw&&T.draw())});
  return T;
}
const netSeats=()=>(D.set.netSeats||[]).filter(Boolean).slice(0,5); // other people playing on this phone
/* Phones only: one phone quietly runs the table, and everyone sees all of the game on their own phone (src/net/phones-only.js). */
let netPocketOn=false;
function netPocketStart(){ // this phone runs the table, then joins it like everyone else
  netPocketOn=true;const room=netRoom(),o=document.createElement('div');o.id='netPocket';document.body.appendChild(o);
  netTV=netMakeTV('menu',o,netFB({room,id:'tv',role:'tv'}),{room,cl:{},host:null});
  netSeenRoom=room;netSeenGame=null;netJoin()}
/* Phones only, Hearts and Spades: this phone shows the same card table as the single-player game.
   The table's own state stands in for S while it's up; taps go to the phone running the table instead of playing here. */
const netCards={on:false,P:null,prev:null,seat:null,mode:'',myTurn:false};
function netCardsShow(P,sp){const first=!netCards.on;netCards.P=P;
  if(first){netCards.on=true;netCards.prev=S;netCards.blk=window.netBlock;netCards.seat=SEAT.slice();window.netBlock=true;hhTok++;document.body.classList.add('netcards');const ph=document.getElementById('netPh');if(ph)ph.style.visibility='hidden';
    let lv=document.getElementById('ncLeave');if(!lv){lv=document.createElement('button');lv.id='ncLeave';lv.textContent='Leave table';lv.onclick=()=>{if(!confirm('Leave the table?'))return;const P_=netCards.P;netCardsHide();P_.seats().forEach(x=>P_.send({type:'leave',from:x.id}));P_.onLeave&&P_.onLeave()};document.querySelector('footer').appendChild(lv)}}
  const keep=S&&S.net&&S.phase==sp.phase&&S.handNo==sp.handNo?S.sel:[],same=S&&S.net&&S.mode==sp.mode&&S.handNo==sp.handNo?S:null;
  if(same&&sp.mine!=null)['amt','want','wantBid'].forEach(k=>{if(same[k]!=null&&sp[k]==null)sp[k]=same[k]});
  if(same&&sp.mine&&same.mine&&sp.phase=='draw'&&same.phase=='draw'&&same.dk)sp.dk=same.dk; // 500 Rum: the discards you're thinking of taking
  const prev=!first&&S&&S.net&&S.mode==sp.mode?S:null;
  if(sp.callLeft)sp.callEnd=Date.now()+sp.callLeft;
  S=Object.assign(sp,{sel:sp.phase=='pass'||sp.phase=='bx'||(sp.mode=='hb'&&sp.phase=='play'&&sp.turn==0)||(sp.mine&&same&&same.mine)?keep.filter(id=>sp.hands[0].some(c=>c.id==id)):[]});won=false;
  sp.names.forEach((n,k)=>SEAT[k]=n);$('win').hidden=true;
  if(first||netCards.mode!=sp.mode){netCards.mode=sp.mode;layout()}else if(sp.mode[0]!='d')paintFaces();
  render();if(!gm().netHead)$('ttl').textContent=sp.mode=='ho'?'Oh Hell · '+(sp.trump<0?'no trump':SU[sp.trump]+' trump'):sp.title;if(!gm().netHead)$('stat').textContent=sp.mode=='hb'?`Room ${sp.room} · ${BSR[sp.rank]} · pile ${sp.pile.length}`:sp.mode=='ho'?`Room ${sp.room} · Round ${sp.handNo+1}/25 · ${sp.n} card${sp.n>1?'s':''}`:`Room ${sp.room} · Hand ${sp.handNo+1}`;
  if(sp.mode[0]=='d'){$('ttl').textContent='Dominoes';$('stat').textContent=`Room ${sp.room} · Game ${sp.game} · ${sp.scores[0]}–${sp.scores[1]}`;
    if(prev&&sp.round==prev.round){ // what just happened, the same way the single-player game shows it
      for(let t=0;t<2;t++){const d=sp.scores[t]-prev.scores[t];if(d>0&&sp.phase=='play')domPop(t,d,`${domName(sp.lastP)} · ${domEndVals(sp).join(' + ')} = ${d}`)}
      for(let q=0;q<4;q++)if(sp.pass[q]&&!(prev.pass||[])[q])domPassPop(q);
      if(sp.phase=='done'&&prev.phase!='done'&&sp.last&&sp.last.pts)domPop(sp.last.tw,sp.last.pts,`${domTeamName(sp.last.tw)} · pips left over`)}
    if(sp.phase=='done')setTimeout(()=>{if(S===sp)domShowEnd()},prev&&prev.phase=='done'?0:1300)}
  const EN={hr:ruShowEnd,hq:ruShowEnd,hk:caShowEnd,hn:caShowEnd,hm:smShowEnd,hj:smShowEnd}[sp.mode]||gm().handEnd;
  if(EN&&sp.phase=='done')setTimeout(()=>{if(S===sp)EN()},prev&&prev.phase=='done'?0:gm().endWait||1300);
  const mine=sp.mine!=null?sp.mine:(sp.phase=='play'&&sp.turn==0)||(sp.phase=='bid'&&sp.turn==0)||sp.phase=='pass';
  if(mine&&!netCards.myTurn){try{navigator.vibrate&&navigator.vibrate([120,80,120])}catch(e){}if(sp.phase=='play'||sp.mine)toast('Your turn')}netCards.myTurn=mine}
function netCardsHide(){if(!netCards.on)return;netCards.on=false;S=netCards.prev;netCards.seat.forEach((n,k)=>SEAT[k]=n);window.netBlock=netCards.blk;document.body.classList.remove('netcards');
  const ph=document.getElementById('netPh');if(ph)ph.style.visibility='';netCards.mode='';netCards.myTurn=false;
  if(S){try{layout();render()}catch(e){}}}
const netCardsSend=m=>{const P=netCards.P;if(P)P.send(Object.assign({from:P.id},m))};
// the host's ⚙️: always on screen, for taking someone off the table, handing over the host, or ending the game
const netG={P:null,t:null};
function netGearSet(P,t){netG.P=P;netG.t=t;let b=document.getElementById('ngear');document.body.classList.toggle('nghost',!!t);
  if(!t){if(b)b.hidden=true;const sh=document.getElementById('ngsheet');if(sh)sh.remove();return}
  if(!b){b=document.createElement('button');b.id='ngear';b.setAttribute('aria-label','Host options');b.textContent='⚙️';b.onclick=netGearOpen;document.body.appendChild(b);
    setInterval(()=>{if(!document.getElementById('netPh')){b.hidden=true;document.body.classList.remove('nghost');const sh=document.getElementById('ngsheet');if(sh)sh.remove()}},1000)}
  b.hidden=false;const sh=document.getElementById('ngsheet');if(sh)netGearFill(sh)}
function netGearOpen(){if(!netG.t)return;let sh=document.getElementById('ngsheet');if(!sh){sh=document.createElement('div');sh.id='ngsheet';document.body.appendChild(sh);
    sh.addEventListener('click',e=>{if(e.target==sh)return sh.remove();const b=e.target.closest('button[data-g]');if(!b)return;const g=b.dataset.g,P=netG.P,n=b.dataset.n;
      if(g=='close')return sh.remove();
      if(g=='host'){if(confirm(`Make ${n} the host? They’ll pick the games from now on.`)){P.send({type:'sethost',from:P.id,id:b.dataset.id});sh.remove()}return}
      if(g=='kick'){if(confirm(`Take ${n} off the table?`))P.send({type:'kick',from:P.id,id:b.dataset.id});return}
      if(g=='end'){if(confirm('End this game for everyone and go back to the game list?')){P.send({type:'endgame',from:P.id});sh.remove()}return}})}
  netGearFill(sh)}
function netGearFill(sh){const t=netG.t,me=netG.P.id;if(!t)return sh.remove();
  sh.innerHTML=`<div class="ngbox"><div class="nghd"><b>⚙️ Host options</b><button data-g="close">Done</button></div><h4>At the table</h4>
    ${t.pl.map(([id,n,bot,kid,via])=>`<div class="ngrow"><span>${bot?'🤖 ':kid?'🧒 ':''}${escHtml(n)}${id==me?' <em>you · host</em>':''}</span>${id==me?'':`${bot||via?'':`<button data-g="host" data-id="${escHtml(id)}" data-n="${escHtml(n)}">Make host</button>`}<button class="ngx" data-g="kick" data-id="${escHtml(id)}" data-n="${escHtml(n)}">Remove</button>`}</div>`).join('')}
    ${t.game?`<button class="ngend" data-g="end">End ${escHtml(t.game)} · back to the game list</button>`:'<p class="ngn">Pick a game from the list to play.</p>'}</div>`}
/* the table has gone quiet: say so, instead of leaving somebody tapping a screen that isn't listening */
let netQuietT=0;function netQuiet(P){clearInterval(netQuietT);let shown=Date.now();netQuietT=setInterval(()=>{let e=document.getElementById('netOff');const q=Date.now()-P.heard;if(document.hidden){shown=Date.now();return}
  if(P.dead||!P.root.isConnected||q<7000||Date.now()-shown<4000){if(e)e.remove();if(!P.root.isConnected)clearInterval(netQuietT);return}
  if(!e){e=document.createElement('div');e.id='netOff';e.setAttribute('role','status');document.body.appendChild(e)}const t=q>40000?'Can’t reach the table. Your spot is saved, and this keeps trying.':'Reconnecting… your spot is saved.';if(e.textContent!=t)e.textContent=t},1000)}
function netPhoneBase(P,kind,onView){ // what every phone shares: talking to the TV, keeping time with it, changing games with it
  P.off=0;P.got={};P.heard=Date.now();if(P.id=='me')clearInterval(netQuietT);else netQuiet(P);P.send=m=>P.tr.send(Object.assign({from:P.as||P.id,to:'tv',name:P.asName||P.getName()},P.room?{room:P.room}:{},m));
  // the end of a game: count down on the button, and tell the table somebody's still reading
  let stir=0;const st=()=>{if(P.dead)return;if(P.v&&P.v.till&&Date.now()-stir>2500){stir=Date.now();P.send({type:'stir'})}};for(const e of ['pointerdown','scroll','touchmove'])P.root.addEventListener(e,st,{capture:true,passive:true});
  const cnt=setInterval(()=>{if(P.dead)return clearInterval(cnt);const t=P.v&&P.v.till;if(!t||P.v.ui&&!P.v.ui.fin)return;const b=P.root.querySelector('.nph [data-a="endgame"]'),n=Math.max(0,Math.ceil((t-Date.now()-P.off)/1000)),s=n>15?'All games':`All games (${n})`;if(b&&b.textContent!=s)b.textContent=s},300);
  P.seats=()=>[{id:P.id,name:P.getName(),kid:!!D.set.netKid},...(P.seatsOK?netSeats().map((n,k)=>({id:P.id+'~'+(k+1),name:n,kid:!!(D.set.netKids||{})[n]})):[])];
  P.tr.on=m=>{if(P.dead||m._server)return;if(m.type=='tv'){if(m.now&&(!P.room||m.room==P.room)){P.off=m.now-Date.now();P.heard=Date.now()}return}
    if(m.to!=P.id||P.room&&m.room&&m.room!=P.room)return;if(m.for&&m.for!=P.id&&!P.multi)return; // only game screens that can switch between people take the others' screens
    P.heard=Date.now();if(m.type=='view')P.got[m.for||P.id]=m.vn;
    if(m.type=='setdata'){if(Array.isArray(m.rows)&&m.rows.length){kaKeep({n:String(m.n||'Class questions').slice(0,40),rows:m.rows});gsOpt().set=String(m.n||'Class questions').slice(0,40);save(false);toast('Saved. To study, open Games → Know It All')}return}
    if(m.type=='moved')return netMoved(P,m);
    if(m.type=='say')return netSayShow(m);
    if(m.type=='view'&&(!m.for||m.for==P.id)){netGearSet(P,m.tbl||null);netSaySet(P,m.lk||null)}
    if(m.type=='kicked'){const sub=m.for&&m.for!=P.id?+String(m.for).split('~')[1]:0;
      if(!sub){toast('The host took you off the table');return P.onLeave&&P.onLeave()}
      const L=netSeats(),last=L.length,n=L[sub-1];if(n==null)return;L.splice(sub-1,1);D.set.netSeats=L;save(false);L.forEach((x,k)=>P.send({type:'ping',from:P.id+'~'+(k+1),name:x}));if(last>L.length)P.send({type:'leave',from:P.id+'~'+last});toast(`The host took ${n} off the table`);P.vk='';return}
    if((m.kind||'dom')!=kind){const g=NET_GAMES.find(x=>x.id==m.kind);if(g)netSwapPhone(P,g.phone(),m);return}
    const {vn,...v}=m;onView(v)};
  const beat=t=>P.seats().forEach(x=>P.send({type:t,from:x.id,name:x.name,kid:x.kid?1:0,h:netHouse,...(x.id==P.id||P.multi?{got:P.got[x.id]||0}:{})}));P.ping=setInterval(()=>beat('ping'),2000);beat('hello');
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!P.dead)beat('ping')});
}
const netChooser=cur=>`<button class="nback" data-game="menu">← All games</button>`;
const NSEAT=['South','West','North','East'],NTEAM=['North & South','East & West'],NCOL=['#5aa9ff','#ff9f43'];
const nTeam=p=>p%2; // South(0) and North(2) are partners
function nDom(a,b,o,sz,x,y,cls='',extra=''){ // a domino as html, positioned
  const w=o=='h'?2*sz:sz,h=o=='h'?sz:2*sz;
  return `<div class="dom ${o} ${cls}" style="--s:${sz}px;width:${w}px;height:${h}px;transform:translate(${x}px,${y}px)${extra}"><div class="hf">${domHalf(a,o)}</div><div class="hf">${domHalf(b,o)}</div></div>`;
}
function nXs(score,color){ // all fives X scoring: each line is 5; big X first, then little x's above, left, right, below
  const L_=[[10,10,90,90],[90,10,10,90],[42,2,58,18],[58,2,42,18],[2,42,18,58],[18,42,2,58],[82,42,98,58],[98,42,82,58],[42,82,58,98],[58,82,42,98]];
  let n=Math.floor(score/5),out='';
  do{const k=Math.min(10,n);n-=k;out+=`<svg viewBox="0 0 100 100" aria-hidden="true">${L_.map((p,i)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${p[2]}" y2="${p[3]}" stroke="${i<k?color:'rgba(255,255,255,.12)'}" stroke-width="${i<2?7:5}" stroke-linecap="round"/>`).join('')}</svg>`}while(n>0);
  return out;
}


let tvHere=0;const tvSoundHere=k=>{tvHere=1;try{tvSound(k)}finally{tvHere=0}}; // on this TV alone
function tvSound(kind,n=0){ // the table's sounds: a clack for every tile, chimes for points (more and higher for bigger scores), a cracker for a win
  if(kind!='tick'&&!tvHere)netTap(['snd',kind,n]);
  if(D.set.sfx===false)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state=='suspended')actx.resume()}catch(e){return}
  const t0=actx.currentTime,out=actx.createGain();out.gain.value=.8;out.connect(actx.destination);
  const noise=(t,dur,f,q,vol,type='bandpass')=>{const len=Math.ceil(actx.sampleRate*dur),b=actx.createBuffer(1,len,actx.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
    const s_=actx.createBufferSource(),fl=actx.createBiquadFilter(),g=actx.createGain();s_.buffer=b;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s_.connect(fl).connect(g).connect(out);s_.start(t)};
  const tone=(t,f,dur,vol,type='sine')=>{const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(out);o.start(t);o.stop(t+dur+.05)};
  if(kind=='play'){noise(t0,.07,2200+Math.random()*500,2.5,.9);noise(t0+.012,.05,900,1.5,.5);tone(t0,140,.08,.25,'triangle')}
  else if(kind=='tick'){tone(t0,880,.06,.12,'triangle')}
  else if(kind=='kaboomin'){noise(t0,1.2,120,.6,1.2,'lowpass');[0,.25,.5,.75].forEach(d=>tone(t0+d,1400,.05,.15,'square'))}
  else if(kind=='honk'){ // ah-oo-ga
    const o=actx.createOscillator(),o2=actx.createOscillator(),g=actx.createGain(),f=actx.createBiquadFilter();o.type='sawtooth';o2.type='square';f.type='bandpass';f.frequency.value=900;f.Q.value=.7;
    [o,o2].forEach((x,i)=>{const m=i?1.5:1,q=x.frequency;q.setValueAtTime(190*m,t0);q.linearRampToValueAtTime(260*m,t0+.2);q.setValueAtTime(260*m,t0+.26);q.exponentialRampToValueAtTime(560*m,t0+.72);q.setValueAtTime(330*m,t0+.78);q.exponentialRampToValueAtTime(170*m,t0+1.15);x.connect(f);x.start(t0);x.stop(t0+1.25)});
    [[0,.0001],[.03,.55],[.2,.5],[.24,.08],[.3,.6],[.72,.65],[.76,.08],[.82,.6],[1.05,.45],[1.2,.0001]].forEach(([d,v])=>g.gain.linearRampToValueAtTime(v,t0+d));f.connect(g).connect(out)}
  else if(kind=='meow'){ // a voice sliding up and down, with the mouth opening and closing
    const f0=560+Math.random()*160;[[1,.5],[2,.22],[3,.1]].forEach(([m,v])=>{const o=actx.createOscillator(),g=actx.createGain(),f=actx.createBiquadFilter();o.type=m==1?'triangle':'sawtooth';o.frequency.setValueAtTime(f0*m*.8,t0);o.frequency.linearRampToValueAtTime(f0*m*1.35,t0+.18);o.frequency.linearRampToValueAtTime(f0*m*.75,t0+.62);
      f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(700,t0);f.frequency.linearRampToValueAtTime(2300,t0+.2);f.frequency.linearRampToValueAtTime(750,t0+.6);g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.07);g.gain.linearRampToValueAtTime(v*.8,t0+.35);g.gain.linearRampToValueAtTime(.0001,t0+.66);o.connect(f).connect(g).connect(out);o.start(t0);o.stop(t0+.7)})}
  else if(kind=='gong'){[[98,1,4],[147,.5,3.4],[196.5,.45,3],[262,.3,2.4],[371,.22,1.8],[523,.12,1.2]].forEach(([f,v,d])=>tone(t0,f,d,v*.5));noise(t0,.5,420,.5,.7,'lowpass')}
  else if(kind=='knock'){[0,.17,.34].forEach(d=>{noise(t0+d,.09,260,1.4,1.6);tone(t0+d,150,.09,.5,'triangle')})}
  else if(kind=='disco'){[0,.45,.9,1.35].forEach(d=>{tone(t0+d,62,.16,.8);noise(t0+d+.225,.05,7000,1,.3,'highpass')});[[0,220],[.225,440],[.45,262],[.675,523],[.9,294],[1.125,587],[1.35,330],[1.575,659]].forEach(([d,f])=>tone(t0+d,f,.18,.16,'sawtooth'))}
  else if(kind=='conf'){noise(t0,.3,900,.6,1.6,'lowpass');noise(t0+.03,.5,5000,.8,.35,'highpass');[880,1175,1568,2093].forEach((f,i)=>tone(t0+.12+i*.06,f,.25,.12,'triangle'))}
  else if(kind=='pen'){tone(t0,294,.2,.22,'sawtooth');tone(t0+.2,208,.38,.22,'sawtooth')}
  else if(kind=='swoosh'){[0,.12,.24].forEach((d,i)=>noise(t0+d,.3,700+i*500,1.2,.6))}
  else if(kind=='boing'){[260,330,420,520].forEach((f,i)=>tone(t0+i*.035,f,.12,.14,'triangle'))}
  else if(kind=='splat'){noise(t0,.28,500,.7,1.5,'lowpass');noise(t0+.01,.12,2400,1.2,.5);tone(t0,75,.16,.4,'sine')}
  // the ones that go with a message. vox is a voice: a buzz through two filters shaped like a mouth
  else if(kind=='say-tick'){for(let i=0;i<8;i++){const t=t0+i*.42,hi=i%2==0;noise(t,.05,hi?2600:1700,6,2.2);tone(t,hi?1250:830,.07,.4,'triangle')}[0,.09,.18,.27,.36,.45].forEach(d=>{tone(t0+3.45+d,1976,.08,.22,'square');tone(t0+3.45+d,2637,.08,.12,'square')})}
  else if(kind=='say-laugh'||kind=='say-huh'){const vox=(t,d,f,F1,F2,v,air)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sawtooth';f.forEach(([x,q])=>x?o.frequency.linearRampToValueAtTime(q,t+x*d):o.frequency.setValueAtTime(q,t));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.04,d*.25));g.gain.setValueAtTime(v,t+d*.55);g.gain.linearRampToValueAtTime(.0001,t+d);
      [[F1,5,1],[F2,8,.6],[2600,8,.25]].forEach(([q,Q,w])=>{const b=actx.createBiquadFilter(),k=actx.createGain();b.type='bandpass';b.Q.value=Q;b.frequency.setValueAtTime(q[0]||q,t);b.frequency.linearRampToValueAtTime(q[1]||q,t+d);k.gain.value=w*3;o.connect(b).connect(k).connect(g)});g.connect(out);o.start(t);o.stop(t+d+.02);if(air)noise(t-.03<t0?t0:t-.03,.09,1500,.8,air)};
    if(kind=='say-laugh')[[0,250],[.2,300],[.39,285],[.57,265],[.75,245],[.93,225],[1.13,205],[1.36,185]].forEach(([d,f],i)=>vox(t0+.03+d,.15+(i==7?.12:0),[[0,f*1.1],[1,f*.86]],[820,700],[1250,1150],.6-i*.035,.35));
    else{vox(t0+.03,.42,[[0,150],[.4,138],[1,255]],[560,680],[1150,1250],.7,.4);[[.62,440],[.78,415],[.94,392],[1.1,370]].forEach(([d,f])=>tone(t0+d,f,.14,.2,'triangle'));tone(t0+1.36,587,.32,.26,'triangle');tone(t0+1.36,880,.28,.1,'triangle')}}
  else if(kind=='say-horn'){const br=(t,f,d,v)=>[1,1.004,.5].forEach((m,i)=>{const o=actx.createOscillator(),g=actx.createGain(),l=actx.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f*m*.97,t);o.frequency.linearRampToValueAtTime(f*m,t+.04);l.type='lowpass';l.Q.value=1;l.frequency.setValueAtTime(500,t);l.frequency.linearRampToValueAtTime(3600,t+.07);l.frequency.linearRampToValueAtTime(1700,t+d);
      const w=i==2?v*.7:v;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(w,t+.03);g.gain.setValueAtTime(w,t+d*.7);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(l).connect(g).connect(out);o.start(t);o.stop(t+d+.02)});
    [[0,392,.13],[.15,392,.13],[.3,392,.13],[.45,523,.42],[.9,392,.2],[1.12,523,1.25]].forEach(([d,f,l])=>br(t0+d,f,l,.15));[659,784].forEach(f=>br(t0+1.12,f,1.25,.12));noise(t0+1.12,.9,6000,.6,.25,'highpass')}
  else if(kind=='glass'){noise(t0+.03,.09,3200,.7,1.1);noise(t0+.03,.45,5200,.5,.4,'highpass');noise(t0+.09,.2,1900,3,.5);
    for(let i=0;i<26;i++){const d=.04+Math.pow(Math.random(),1.7)*.95;tone(t0+d,2300+Math.random()*4800,.05+Math.random()*.2,.16*(1.15-d),i%3?'sine':'triangle')}} // the crack, then the pieces landing
  else if(kind=='sad'){ // wah, wah, wah, waaaah: a trombone with a plunger, sagging at the end
    [[.12,233,.34],[.54,220,.34],[.96,208,.34],[1.38,196,1.35]].forEach(([d,f,l],i)=>{const t=t0+d,g=actx.createGain(),b=actx.createBiquadFilter();b.type='lowpass';b.Q.value=4;b.frequency.setValueAtTime(420,t);b.frequency.linearRampToValueAtTime(1500,t+Math.min(.16,l/2));b.frequency.linearRampToValueAtTime(i==3?500:600,t+l);
      if(i==3)for(let k=1;k<6;k++){b.frequency.linearRampToValueAtTime(k%2?1300:600,t+.16+k*.2)}
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.34,t+.04);g.gain.setValueAtTime(.34,t+l*.7);g.gain.linearRampToValueAtTime(.0001,t+l);b.connect(g).connect(out);
      [1,1.005].forEach(m=>{const o=actx.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*m*1.02,t);o.frequency.linearRampToValueAtTime(f*m,t+.08);if(i==3){for(let k=1;k<9;k++)o.frequency.linearRampToValueAtTime(f*m*(k%2?1.018:.982),t+.2+k*.09);o.frequency.linearRampToValueAtTime(f*m*.82,t+l)}o.connect(b);o.start(t);o.stop(t+l+.02)})})}
  else if(kind=='ding'){tone(t0,1320,.3,.1,'sine');tone(t0+.06,1760,.3,.06,'sine')}
  else if(kind=='pass'){tone(t0,330,.18,.18,'triangle');tone(t0+.16,247,.25,.16,'triangle')}
  else if(kind=='score'){const k=Math.min(6,Math.max(1,Math.round(n/5))),base=523*Math.pow(1.06,Math.min(12,k*2)),steps=[0,4,7,12,16,19];
    for(let i=0;i<k;i++)tone(t0+.02+i*.09,base*Math.pow(2,steps[i]/12),.35+i*.04,.28,'triangle');if(k>=4)tone(t0+.02+k*.09,base*4,.6,.2,'sine')}
  else if(kind=='win'||kind=='big'){noise(t0,.35,1200,.7,1.6,'lowpass');noise(t0+.02,.25,3500,1,.8);tone(t0,90,.3,.5,'sine');
    const notes=kind=='big'?[523,659,784,1047,784,1047]:[523,659,784,1047];notes.forEach((f,i)=>tone(t0+.35+i*.13,f,.45,.25,'triangle'))}
}
function tvConfetti(layer,count=110){ // paper bits bursting from the middle of the table and fluttering down
  netTap(['conf',count]);
  const C=['#ffd75e','#ff5a4e','#3d8bff','#6fd16a','#c86bff','#ff9f43','#fff'];
  for(let i=0;i<count;i++){const e=document.createElement('i');e.className='ncf';const a=Math.random()*Math.PI*2,sp=200+Math.random()*420,dx=Math.cos(a)*sp,dy=Math.sin(a)*sp*.6-200;
    e.style.cssText=`left:640px;top:330px;background:${C[i%C.length]};width:${6+Math.random()*8}px;height:${10+Math.random()*10}px;--dx:${dx}px;--dy:${dy}px;--r:${Math.random()*900-450}deg;animation-duration:${2.4+Math.random()*1.6}s;animation-delay:${Math.random()*.15}s`;
    layer.appendChild(e);setTimeout(()=>e.remove(),4500)}
}
