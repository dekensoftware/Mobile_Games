/* ===== House to house: a second TV, somewhere else, shows the same game =====
   One TV (the lead) runs the table just as it always does. The other house's TV is a copy: to the internet it's one more phone with an inbox of its own,
   and what it gets there is the lead's picture. Every phone, whichever house it's in, talks to the lead.
   The picture goes as named parts (the page, each layer, the clock, a drawing), and only what changed in each part is sent. One-time things
   (a sound, confetti, a pop-up) go along as a list. The game shows send what's happening instead of the page, so each TV puts on its own lights and sound.
   Kept on the lead's transport, so it lasts from game to game: tr.mir = {copy's id: {h: house number, name, last, n, cs: parts it has, im: pictures it has}} */
const NET_HM=['','🌞','🌙','🍀','⚓','🌵','🍄','🎈','🦉'],NET_HMAX=8,netHTag=/^(🌞|🌙|🍀|⚓|🌵|🍄|🎈|🦉) /u;let netHouse=1; // netHouse: which house this phone is in
const netMirs=T=>Object.values(T&&T.tr&&T.tr.mir||{}),netLinked=T=>netMirs(T).length>0;
const netHName=(T,h)=>{if(h==1)return D.set.netHouse||'House 1';const m=netMirs(T).find(x=>x.h==h);return m&&m.name||'House '+h};
const netCode=s=>{const c=String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return{room:c.slice(0,4),house:/^[2-8]$/.test(c[4]||'')?+c[4]:1,ok:c.length==4||c.length==5&&/[2-8]/.test(c[4])}}; // CV8P is the table; CV8P2 is the same table from house 2
const netTap=e=>{const T=netTV;if(T&&T.mq&&netLinked(T))T.mq.push(e)}; // something that happens once on the TV
const netHTagged=(T,c)=>{const n=c.nm||c.name;return netLinked(T)&&!c.bot?NET_HM[c.h||1]+' '+n:n};
const netHList=T=>[[1,netHName(T,1)],...netMirs(T).map(m=>[m.h,netHName(T,m.h)]).sort((a,b)=>a[0]-b[0])];
const netHLine=T=>netHList(T).map(([h,n])=>`${NET_HM[h]} ${escHtml(n)}`).join(' &amp; ');
function netRetag(T){for(const id in T.cl){const c=T.cl[id];if(!c.bot&&c.nm)c.name=netHTagged(T,c)}T.last='';T.push(true)}
/* ---- a message from a phone to every TV: it floats up across the table and away, with a sound if they picked one. The 💬 button is on every phone while two or more TVs are playing together ---- */
const NET_SND=[['say-tick','⏰','Tick tock'],['say-laugh','😂','Laugh'],['say-huh','🤔','Huh?'],['say-horn','🎺','Ta-da!']],NET_SAY=[['Good game!'],['Nice one!'],['Hurry up!','say-tick'],['Is everybody ready?'],['Be right back'],['One more game?'],['Snack break 🍿'],['Merry Christmas! 🎄']].filter(x=>!/Christmas/.test(x[0])||gsSeason().includes('xmas'));
function netMsgShow(T,h,snd){const now=Date.now(),at=Math.max(now,(T.msgAt||0)+2600);T.msgAt=at;setTimeout(()=>{if(T.dead)return;let w=T.lays._msg;if(!w||!w.isConnected){w=T.lays._msg=document.createElement('div');w.className='nmsgs';T.stage.appendChild(w)}const e=document.createElement('div');e.innerHTML=h;w.appendChild(e);setTimeout(()=>e.remove(),8000);tvSoundHere(snd||'ding')},at-now)} // two at once: the second waits, so they don't cover each other
function netMsgGot(T,m){const c=T.cl[m.from],s=NET_SND.find(x=>x[0]==m.snd),t=String(m.text||'').trim().slice(0,90),now=Date.now();if(!c||!t&&!s||now-(c.sayT||0)<1500)return;
  if(netPocketOn){if(netClass())return;c.sayT=now;for(const id in T.cl)if(!T.cl[id].bot&&!id.includes('~')&&T.alive(id))T.send({type:'say',to:id,by:c.nm||c.name,me:id==m.from?1:0,text:t,snd:s?s[0]:''});return} // no TV: it goes to everybody's phone
  if(!netLinked(T)||(T.msgAt||0)-now>12000)return;c.sayT=now;
  const h=`${s?`<i>${s[1]}</i>`:''}${t?`<p${t.length>34?' class="lg"':''}>${escHtml(t)}</p>`:''}<small>${escHtml(c.name)} · ${escHtml(netHName(T,c.h||1))}</small>`;T.mq.push(['msg',h,s?s[0]:'']);netMsgShow(T,h,s&&s[0])}
const netSay={P:null,snd:'',l:0};
function netSayShow(m){if(netSay.l!=2||D.set.netHush&&!m.me)return;const s=NET_SND.find(x=>x[0]==m.snd),t=String(m.text||'').slice(0,90);let w=document.getElementById('nsayf');if(!w){w=document.createElement('div');w.id='nsayf';w.setAttribute('role','status');document.body.appendChild(w)}
  const e=document.createElement('div');e.innerHTML=`${s?`<i>${s[1]}</i>`:''}<span><small>${m.me?'You':escHtml(m.by||'')}</small>${t?`<b>${escHtml(t)}</b>`:''}</span>`;w.appendChild(e);while(w.children.length>3)w.firstChild.remove();setTimeout(()=>e.remove(),5500);tvSoundHere(s?s[0]:'ding')}
function netSaySet(P,l){netSay.P=P;netSay.l=l||0;let b=document.getElementById('nsayb');document.body.classList.toggle('nsayon',!!l);if(!l){if(b)b.hidden=true;const s=document.getElementById('nsays');if(s)s.remove();return}
  if(!b){b=document.createElement('button');b.id='nsayb';b.textContent='💬';b.onclick=netSayOpen;document.body.appendChild(b);setInterval(()=>{if(!document.getElementById('netPh'))netSaySet(null,null)},1000)}b.setAttribute('aria-label',l==2?'Send everybody a message':'Send a message to the TVs');b.hidden=false}
function netSayOpen(){if(!netSay.P||document.getElementById('nsays'))return;netSay.snd='';const all=netSay.l==2;const s=document.createElement('div');s.id='nsays';document.body.appendChild(s);
  s.innerHTML=`<div class="ngbox"><div class="nghd"><b>💬 Message ${all?'everybody':'every TV'}</b><button data-s="close">Close</button></div><h4>Add a sound</h4><div class="nsaysnd">${NET_SND.map(([k,e,n])=>`<button data-snd="${k}" aria-pressed="false"><i>${e}</i>${n}</button>`).join('')}</div><div class="nname"><input id="nsayi" maxlength="90" placeholder="Type a message" autocomplete="off" enterkeyhint="send"><button data-s="send">Send</button></div><div class="nsayq">${NET_SAY.map(([t],i)=>`<button data-q="${i}">${escHtml(t)}</button>`).join('')}</div>${all?`<button class="nhush" data-s="hush">${D.set.netHush?'🔕 Messages are off on this phone. Turn them on':'🔔 Turn messages off on this phone'}</button>`:''}</div>`;
  const send=(t,snd)=>{t=String(t||'').trim();if(!t&&!snd)return s.querySelector('input').focus();if(netSay.P)netSay.P.send({type:'tmsg',from:netSay.P.id,name:netSay.P.getName(),text:t,snd});s.remove();if(!all)toast('Sent to every TV')};
  s.addEventListener('click',e=>{if(e.target==s)return s.remove();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.s=='close')return s.remove();if(d.s=='hush'){D.set.netHush=!D.set.netHush;save(false);s.remove();return toast(D.set.netHush?'Messages are off on this phone':'Messages are on')}if(d.s=='send')return send(s.querySelector('input').value,netSay.snd);if(d.q)return send(NET_SAY[d.q][0],netSay.snd||NET_SAY[d.q][1]||'');
    if(d.snd){netSay.snd=netSay.snd==d.snd?'':d.snd;s.querySelectorAll('[data-snd]').forEach(x=>{const on=x.dataset.snd==netSay.snd;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})}});
  s.querySelector('input').addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();send(e.target.value,netSay.snd)}})}
/* ---- the lead ---- */
function netHouseMsg(T,m){const M=T.tr.mir=T.tr.mir||{},id=m.from;
  if(m.mr=='bye'){if(M[id]){const h=M[id].h;delete M[id];for(const x in T.cl)if(T.cl[x].h==h){T.cl[x].last=0;T.onLeft&&T.onLeft(x)}T.flash(`<b>${NET_HM[h]} ${escHtml(m.name||'The other house')}</b> went back to their own table`);netRetag(T)}return}
  let c=M[id];if(!c){const used=netMirs(T).map(x=>x.h);let h=m.h>1&&m.h<=NET_HMAX&&!used.includes(m.h)?m.h:0;for(let k=2;k<=NET_HMAX&&!h;k++)if(!used.includes(k))h=k;
    if(!h||netPocketOn)return T.tr.send({type:'mno',to:id,room:T.room,from:'tv',why:netPocketOn?'pocket':'full'});c=M[id]={h,name:'',cs:{},im:{},n:0}}
  const isNew=!c.last,nm=String(m.name||'').trim().slice(0,16);c.last=Date.now();if(m.mr=='hi'){c.cs={};c.im={};c.n=0}
  if(nm&&nm!=c.name||isNew){c.name=nm;if(isNew){T.flash(`<b>${NET_HM[c.h]} ${escHtml(netHName(T,c.h))}</b> joined from another house!`);tvSound('win')}netRetag(T)}}
const NET_NOTE=/<div class="nsnd">.*?<\/div>/,NET_QR=/<!--qr-->[\s\S]*?<!--\/qr-->/g;
function netParts(T){const p={k:T.kind,c:T.box.className,o:T.morph?'1':'',w:JSON.stringify(netHList(T))};
  if(T.mgs)p.g=T.mgs;else{if(T.mlast!==T.last){T.mlast=T.last;T.mh=(T.last||'').replace(NET_NOTE,'').replace(NET_QR,'<!--qr--><!--/qr-->')}p.h=T.mh}
  for(const n in T.lays)if(n!='_flash'&&n!='_msg')p['L'+n]=T.lays[n]._h||'';
  const ck=T.mck?T.mck():T.ck;p.t=ck&&ck.end?JSON.stringify([ck.end,ck.dur]):'';if(T.mx)Object.assign(p,T.mx());return p}
function netCut(a,b){ // what turns text a into text b: how much of the start and the end to keep, and what goes between
  if(a==null||b.length<200)return b;const n=Math.min(a.length,b.length);let i=0,j=0;while(i<n&&a.charCodeAt(i)==b.charCodeAt(i))i++;while(j<n-i&&a.charCodeAt(a.length-1-j)==b.charCodeAt(b.length-1-j))j++;return[i,j,b.slice(i,b.length-j),b.length]}
const netJoinCut=(a,x)=>{if(typeof x=='string')return x;const[i,j,mid,len]=x;if(a==null||a.length<i+j)return null;const s=a.slice(0,i)+mid+a.slice(a.length-j);return s.length==len?s:null};
const netHash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return a.toString(36)+b.toString(36)};
function netSceneSend(T){const M=T.tr.mir;if(T.dead||!M)return;const now=Date.now();let gone=0;for(const id in M)if(now-M[id].last>25000){delete M[id];gone=1}if(gone)netRetag(T);
  const ids=Object.keys(M),ev=T.mq.splice(0);if(!ids.length)return;const ps=netParts(T),im={};
  for(const k in ps)if(ps[k].length>400&&ps[k].includes('data:image')){if(!T.mim||T.mim.src!==ps[k]){const f={};T.mim={src:ps[k],f,out:ps[k].replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]{200,}/g,d=>{const h=netHash(d);f[h]=d;return `~img:${h}~`})}}ps[k]=T.mim.out;Object.assign(im,T.mim.f)} // a drawing is sent once, and called by name after that
  for(const id of ids){const c=M[id],p={},P=Object.assign({q:JSON.stringify(Object.keys(T.cl).filter(x=>T.cl[x].h==c.h&&!T.cl[x].via&&!T.cl[x].bot&&T.alive(x)))},ps);
    for(const h in im)if(!c.im[h]){c.im[h]=1;T.tr.send({type:'mimg',to:id,room:T.room,from:'tv',h,d:im[h],tmp:1})}
    for(const k in P)if(c.cs[k]!==P[k]){p[k]=netCut(c.cs[k],P[k]);c.cs[k]=P[k]}for(const k in c.cs)if(!(k in P)){p[k]=null;delete c.cs[k]}
    if(Object.keys(p).length||ev.length)T.tr.send({type:'mir',to:id,room:T.room,from:'tv',n:++c.n,now,you:c.h,p,ev})}}
/* the game is done with a picture: the other houses' TVs let go of it too */
function netForget(T){T.mim=null;for(const i in T.tr.mir||{})T.tr.mir[i].im={};T.mq.push(['forget'])}
/* ---- the copy ---- */
function netMirrorTV(root,tr,o){ // o: {room, id, name, first: the message that let us in}
  const T=netBase(root,{send(){},close(){}},{room:o.room,cl:{}},'mirror','','pty');T.stage.classList.add('copy');clearInterval(T.beat);clearInterval(T.clk);T.push=()=>{};T.autosave=()=>{};T.busy=()=>!!T.lead&&T.lead!='menu'&&!T.lob;
  let P={},off=0,n=0,house=o.h||2,seen=Date.now(),im={},bd=null;const now=()=>Date.now()+off,say=m=>tr.send(Object.assign({from:o.id,room:o.room,name:D.set.netHouse||'',h:house},m));
  const save_=()=>{try{save(false)}catch(e){}};T.house=()=>house;T.where=()=>o.room;const pic=s=>s.replace(/~img:([a-z0-9]+)~/g,(x,h)=>im[h]||'');
  const reset=()=>{for(const k in T.lays)T.lays[k].remove();T.lays={};if(T.bgl){T.bgl.remove();T.bgl=null}if(bd){bd.box.remove();bd=null}T.inn.innerHTML='';T.last='';T.popL.innerHTML='';T.lead=P.k;delete T.inn.dataset.gsroot};
  const local=h=>pic(h).replace(NET_QR,()=>T.qrBlock()).split(`Room ${o.room}`).join(`Room ${o.room}${house}`);
  T.qrCode=()=>o.room+house;
  T.draw=()=>{if(T.dead||P.k==null)return;if(T.lead!=P.k)reset();if(T.box.className!=P.c)T.box.className=P.c;T.morph=!!P.o;T.lob=!P.g&&/class="nlob/.test(P.h||'');
    for(const k in P)if(k[0]=='L')T.layer(k.slice(1),pic(P[k]||''));for(const k in T.lays)if(k!='_flash'&&k!='_msg'&&P['L'+k]==null)T.layer(k,'');
    const gk=P.k=='study'?'quiz':P.k;if(GS[gk]&&!T.bgl)gsLights(T,gk);
    if(P.g){const v=JSON.parse(P.g);T.inn.dataset.gsroot='1';T.inn._now=now;T.paint(`<div class="gsroom">Room ${o.room}${house}</div>`+T.banner()+gsHtml(v,'tv'));gsAfter(T.inn);gsShow(v,'tv',T.inn,'tv',{bed:.75,lights:T.bgl,chk:()=>!T.dead&&!document.hidden&&!!P.g})}
    else{if(T.bgl)T.bgl.className='gsbg '+GS_LOOK[gk]+' open';T.paint(local(P.h||'')+T.banner());arTV(T.inn,now)}
    if(P.sk&&(!bd||!bd.sk)){bd=skCopy(T)}if(P.pk&&(!bd||!bd.pk)){bd=peekCopy(T)}if(bd)bd.draw(JSON.parse(P.sk||P.pk||'null'))};
  const once=([k,a,b])=>{if(k=='forget'){const all=Object.values(P).join(' ');for(const h in im)if(!all.includes(`~img:${h}~`))delete im[h];return}if(k=='snd')tvSound(a,b);else if(k=='conf')tvConfetti(T.popL,a);else if(k=='flash')T.flash(a);else if(k=='msg')netMsgShow(T,a,b);
    else if(k=='pop'){const w=document.createElement('div');w.innerHTML=a;const e=w.firstChild;if(e){T.popL.appendChild(e);setTimeout(()=>e.remove(),b||2300)}}
    else if(k=='cls'){T.inn.classList.remove(a);void T.inn.offsetWidth;T.inn.classList.add(a)}};
  const got=m=>{if(T.dead)return;if(m.type=='tv'){seen=Date.now();wait(0);return}if(m.to!=o.id)return;
    if(m.type=='mimg'){im[m.h]=m.d;return}if(m.type=='mbye')return T.home();if(m.type=='mname'){D.set.netHouse=m.v;save_();return}if(m.type=='mno')return;if(m.type!='mir')return;seen=Date.now();wait(0);if(house!=m.you){house=m.you;keep()}
    const o2=m.now-Date.now();off=n&&Math.abs(o2-off)<4000?Math.max(o2,off-5):o2; // the quickest message so far says best what time the lead thinks it is
    if(m.n==1)P={};else if(!n)return;else if(m.n!=n+1){n=0;return say({mr:'hi'})}n=m.n; // 1 is a fresh start; a gap means asking for one
    for(const k in m.p){if(m.p[k]===null){delete P[k];continue}const s=netJoinCut(P[k],m.p[k]);if(s==null){n=0;P={};return say({mr:'hi'})}P[k]=s}
    try{T.draw();(m.ev||[]).forEach(once)}catch(e){console.error(e)}};
  T.clk=setInterval(()=>{if(!P.t)return;const[end,dur]=JSON.parse(P.t),left=Math.max(0,Math.ceil((end-now())/1000));T.stage.querySelectorAll('.dtclk').forEach(e=>{if(e.textContent!=String(left))e.textContent=left;if(!e.closest('.pclkw'))e.classList.toggle('low',left<=5)});
    T.stage.querySelectorAll('.dttvf').forEach(f=>{f.style.width=Math.max(0,100*(end-now())/dur)+'%';f.classList.toggle('low',left<=5)});if(left<=5&&left>0&&left!=T.tick&&T.stage.querySelector('.dtclk')){T.tick=left;tvSound('tick')}},200);
  // the lead's TV went quiet: say so, and offer a way out
  const wait=on=>{let e=T.lays._wait;if(!on){if(e&&e._h)T.layer('_wait','');return}T.layer('_wait',`<div class="nhwait"><div><b>Waiting for ${escHtml((JSON.parse(P.w||'[]')[0]||[])[1]||'the other house')}’s TV…</b><p>It picks up by itself when they’re back. Press OK or click here to go back to your own table.</p></div></div>`)};
  const out=e=>{if(T.lays._wait&&T.lays._wait._h&&(e.type!='keydown'||e.key=='Enter'))T.home()};T.box.addEventListener('click',out);addEventListener('keydown',out);
  const keep=()=>netStore.put('tables/tv',{mirror:{room:o.room,id:o.id,h:house},at:Date.now()});keep();
  T.beat=setInterval(()=>{say({mr:n?'ping':'hi'});if(Date.now()-seen>12000)wait(1);if(Date.now()-(T.svA||0)>60000){T.svA=Date.now();keep()}},2000);
  T.home=()=>{if(T.dead)return;const room=netRoom();JSON.parse(P.q||'[]').forEach(id=>tr.send({type:'moved',to:id,room:o.room,from:o.id,go:room,house:1}));say({mr:'bye'}); // our phones come along
    T.pause();removeEventListener('keydown',out);setTimeout(()=>tr.close(),1500);root.innerHTML='';netTV=netMakeTV('menu',root,netFB({room,id:'tv',role:'tv'}),{room,cl:{},host:null})};
  const pause=T.pause;T.pause=()=>{pause();clearInterval(T.beat);clearInterval(T.clk)};T.stop=()=>{T.pause();tr.close()};
  tr.on=got;if(o.first)o.first.forEach(got);else say({mr:'hi'});return T}
/* A TV with its own table goes over to somebody else's. It knocks first, and only leaves its own table once it's been let in. */
function netLinkTo(T,room,who){const fail=t=>{T.linking=0;T.linkMsg=t;T.push(true)};if(T.linking)return;if(room==T.room)return fail('That’s the code for this TV. Type the one on the other house’s TV.');if(netLinked(T))return fail('Another house is already playing on this TV’s table.');
  T.linking=1;T.linkMsg='';T.push(true);const id='tv'+Math.random().toString(36).slice(2,9),tr=netFB({room,id,role:'phone'}),stop=t=>{clearTimeout(to);clearInterval(kn);tr.close();fail(t)},hi=()=>tr.send({from:id,room,mr:'hi',name:D.set.netHouse||''});
  const to=setTimeout(()=>stop(`Nobody answered at ${room}. Check the code on their TV, and that their TV is on.`),9000),kn=setInterval(hi,2500);hi();
  const got=[];tr.on=m=>{if(T.dead||m.to!=id)return;if(m.type=='mimg')got.push(m);if(m.type=='mno')return stop(m.why=='pocket'?'That table is being played without a TV. Your phones can join it directly with the code.':'That table already has as many houses as it can take.');
    if(m.type!='mir')return;got.push(m);clearTimeout(to);clearInterval(kn);Object.keys(T.cl).filter(x=>T.alive(x)&&!T.cl[x].bot&&!T.cl[x].via).forEach(x=>T.tr.send({type:'moved',to:x,room:T.room,from:'tv',go:room,house:m.you}));
    const root=T.root,old=T.tr;T.pause();setTimeout(()=>old.close&&old.close(),1500);root.innerHTML='';netTV=netMirrorTV(root,tr,{room,id,h:m.you,first:got})}}
/* a phone follows its TV to another table */
function netMoved(P,m){if(P.dead||!P.onLeave)return;netCardsHide();P.onLeave();netHouse=m.house||1;netSeenRoom=m.go;netSeenGame=null;netJoin()}
/* the card on the phone's game list */
function netHouseCard(v,ph){const s=v.hs;if(!s)return '';
  if(!s.web)return v.host?'<div class="ncard"><b>🏠 Playing with another house</b><p class="nnote">Both TVs need to open the games at the web address for that. This one is running from the home server.</p></div>':'';
  if(s.on)return `<div class="ncard"><b>🏠 Houses at this table</b><div class="dtlist">${s.l.map(([h,n,c])=>`<span>${NET_HM[h]} ${escHtml(n)} · ${c}</span>`).join('')}</div><p class="nnote">Tap 💬 at the top to send a message to every TV.</p><label for="nmHn"><small>${NET_HM[s.me]} What to call your house</small></label><div class="nname"><input id="nmHn" maxlength="16" value="${escHtml((s.l.find(x=>x[0]==s.me)||[])[1]||'')}" autocomplete="off"><button data-a="hname">Save</button></div>${s.me>1?'<button class="nhun" data-a="unlink">Take our TV back to its own table</button>':v.host?s.l.filter(x=>x[0]>1).map(([h,n])=>`<button class="nhun" data-a="unlink" data-h="${h}">Stop playing with ${escHtml(n)}</button>`).join(''):''}</div>`;
  if(!v.host)return '';const op=ph.hOpen;return `<div class="ncard"><b>🏠 Play with another house</b>${op?`<p class="nnote">Two TVs in two homes show the same game. One house joins the other. A video call on the side makes it better.</p>
      <label for="nmHn"><small>What to call your house</small></label><div class="nname"><input id="nmHn" maxlength="16" value="${escHtml(s.nm)}" placeholder="The Smiths" autocomplete="off"></div>
      <p class="nnote"><b>They join you:</b> give them your code, <b class="nhc">${s.room}</b>. They type it here, on their phone.</p>
      <label for="nmHc"><small><b>You join them:</b> type the code on their TV</small></label><div class="nname"><input id="nmHc" maxlength="4" placeholder="ABCD" autocomplete="off" autocapitalize="characters" spellcheck="false"><button data-a="linkto">${s.busy?'Joining…':'Join'}</button></div>${s.msg?`<p class="nnote nhbad">${escHtml(s.msg)}</p>`:''}<button class="nhun" data-a="hclose">Close</button>`:'<button class="nhun" data-a="hopen">Set it up</button>'}</div>`}
