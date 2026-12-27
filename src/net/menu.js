/* ===== The game list: everyone browses on their phone, the TV shows them all; the host picks one ===== */
function NetMenuTV(root,tr,carry){
  const T=netBase(root,tr,carry,'menu','Game Night','pty mn');netPartyKit(T,1,'');T.look={};
  T.handle=m=>{if(m.type=='look'){T.look[m.from]=NET_GAMES.some(g=>g.id==m.game&&!g.hidden)?m.game:null}if(m.type=='leave')delete T.look[m.from]};
  const hd1=T.handle;T.handle=m=>{hd1(m);const h=T.cl[m.from]&&T.cl[m.from].h||1,nm=()=>{D.set.netHouse=String(m.hn||'').trim().slice(0,16);save(false)};
    if(m.type=='linkto'&&m.from==T.host&&netWeb()&&!netPocketOn){nm();netLinkTo(T,netCode(m.code).room)}
    if(m.type=='hname'&&h==1&&(netLinked(T)||m.from==T.host)){nm();T.last=''}
    if(m.type=='hname'&&h>1)for(const i in T.tr.mir||{}){const x=T.tr.mir[i],v=String(m.hn||'').trim().slice(0,16);if(x.h==h&&v){x.name=v;T.tr.send({type:'mname',to:i,room:T.room,from:'tv',v});T.last=''}}
    if(m.type=='unlink'){const w=h>1?h:m.from==T.host?+m.house:0;for(const i in T.tr.mir||{})if(T.tr.mir[i].h==w)T.tr.send({type:'mbye',to:i,room:T.room,from:'tv'})}};
  const houses=id=>netPocketOn||netTV&&netTV!==T&&!netWeb()?null:{web:netWeb(),on:netLinked(T),me:T.cl[id]&&T.cl[id].h||1,room:T.room,nm:D.set.netHouse||'',busy:T.linking?1:0,msg:T.linkMsg||'',l:netHList(T).map(([h,n])=>[h,n,T.players().filter(x=>(T.cl[x].h||1)==h).length])};
  const hd2=T.handle;T.handle=m=>{hd2(m);if(m.type=='classroom'&&m.from==T.host){D.set.netClass=m.on?1:0;save(false);T.last='';T.look={}}};
  T.view=id=>({menu:1,cls:netClass()?1:0,hs:houses(id),pocket:netPocketOn?T.room:'',host:T.host==id,hostName:T.host&&T.cl[T.host]?T.cl[T.host].name:'',pl:T.players().map(x=>T.cl[x].name),pid:T.host==id?T.players():null});
  // The TV shows one game big above a wall of every game by kind. What's featured:
  // the host's pick while the host has a game open; otherwise the games people have open (newest first, taking turns); otherwise every game in turn.
  const SPMS=9000,LKMS=6000,LOOKMAX=45000,HOSTMAX=180000;T.spI=0;T.spAt=Date.now();T.lkI=0;T.lkAt=Date.now();T.lookT={};
  const hd0=T.handle;T.handle=m=>{hd0(m);if(m.type=='look')T.lookT[m.from]=Date.now()};
  const pick=()=>{const pl=T.players(),games=NET_GAMES.filter(g=>!g.hidden&&(!netPocketOn||g.phonesOnly)&&!(netClass()&&CLASS_NO.includes(g.id))),now=Date.now(),gm=id=>games.find(g=>g.id==T.look[id]);
    const act=pl.filter(id=>gm(id)&&now-(T.lookT[id]||0)<(id==T.host?HOSTMAX:LOOKMAX)).sort((a,b)=>T.lookT[b]-T.lookT[a]);
    const who=g=>act.filter(id=>T.look[id]==g.id);
    if(act.includes(T.host)){const g=gm(T.host);return{g,who:who(g),host:1}}
    if(act.length){const gs=[...new Set(act.map(id=>T.look[id]))].map(id=>games.find(g=>g.id==id)),g=gs[T.lkI%gs.length];return{g,who:who(g),n:gs.length}}
    return null};
  T.spT=setInterval(()=>{if(T.dead||!document.body.contains(root)){clearInterval(T.spT);return}const now=Date.now(),k=pick();
    if(k){if(k.n>1&&now-T.lkAt>=LKMS){T.lkI++;T.lkAt=now;return T.wrap(()=>T.draw())}if(!k.n||k.n<2)T.lkAt=now}
    else if(now-T.spAt>=SPMS&&T.spLast&&!T.spLook){T.spI++;T.spAt=now;return T.wrap(()=>T.draw())}
    const id=k?k.g.id:null;if((k?id!=T.spLast:T.spLook)||(k&&T.spWho!=k.who.join()))T.wrap(()=>T.draw())},1000);
  T.draw=()=>{const pl=T.players(),games=NET_GAMES.filter(g=>!g.hidden&&(!netPocketOn||g.phonesOnly)&&!(netClass()&&CLASS_NO.includes(g.id)));
    let h=`<div class="ntitle"><b>Game Night</b><span>Room ${T.room} · ${netClass()?'🏫 Classroom · ':''}${games.length} games</span></div>`+T.banner();
    h+=`<div class="mnL">${T.qrBlock()}<h2>Players · ${pl.length}</h2><div class="dtpl">${pl.map(id=>`<span>${escHtml(T.cl[id].name)}${id==T.host?' <em>host</em>':''}</span>`).join('')||'<i>Nobody yet</i>'}</div></div>`;
    const fits=g=>!pl.length||pl.length>=g.min,wall=netWall(),cats=wall.map(([n,ids])=>[n,ids.map(id=>games.find(g=>g.id==id)).filter(Boolean)]).filter(c=>c[1].length);
    const left=games.filter(g=>!wall.some(c=>c[1].includes(g.id)));if(left.length)cats.push(['More',left]);
    const order=cats.flatMap(c=>c[1]),ring=order.filter(fits).concat(order.filter(g=>!fits(g)));
    const k=pick();if(!k&&T.spLook){T.spAt=Date.now()}T.spLook=!!k;T.spWho=k?k.who.join():'';
    const sp=k?k.g:ring[T.spI%ring.length];
    if(sp){const shot=(NET_SHOT)[sp.id],fresh=T.spLast!=sp.id;T.spLast=sp.id;
      const nm=id=>escHtml(T.cl[id].name),lab=k?(k.host?`👑 ${nm(T.host)} (host) is looking at this`:`👀 ${k.who.slice(0,3).map(nm).join(', ')}${k.who.length>3?' +'+(k.who.length-3):''} ${k.who.length>1?'are':'is'} looking at this`):'';
      const bar=!k?[SPMS,T.spAt]:k.n>1?[LKMS,T.lkAt]:null;
      h+=`<div class="mnsp${fresh?' new':''}${shot?'':' noshot'}"><div class="mnspT"><div class="mnspH"><i class="mnic" data-g="${sp.id}">${netIcon(sp)}</i><div><b>${sp.name}</b><small>${sp.players}${fits(sp)?'':` · needs ${sp.min}+`}</small></div></div>
        <p class="mnspB">${sp.blurb}</p><ul>${sp.how.slice(0,shot?0:3).map(x=>`<li>${x}</li>`).join('')}</ul></div>${shot?`<img src="${shot}" alt="">`:''}
        ${lab?`<div class="mnspL${k.host?' host':''}">${lab}</div>`:''}${bar?`<div class="mnspP"><i style="animation-duration:${bar[0]}ms;animation-delay:-${Math.min(bar[0],Date.now()-bar[1])}ms"></i></div>`:''}</div>`}
    h+=`<div class="mnwall">${cats.map(([n,gs])=>`<div class="mnrow"><h4>${n}</h4><div>${gs.map(g=>{const who=pl.filter(id=>T.look[id]==g.id).length;
      return `<span class="mnt${g===sp?' on':''}${fits(g)?'':' few'}"><i class="mnic" data-g="${g.id}">${netIcon(g)}</i><b>${g.short||g.name}</b>${who?`<em>👀${who>1?who:''}</em>`:''}</span>`}).join('')}</div></div>`).join('')}</div>`;
    h+=`<p class="mnF">Tap a game on your phone to see how it’s played. ${T.host?`<b>${escHtml(T.cl[T.host].name)}</b> (the host) picks the game.`:'The first one to join is the host.'}</p>`;
    T.paint(h)};
  T.push(true);return T;
}
let netCat=''; // the kind of game this phone is looking through
const netCats=ok=>{const w=netWall().map(([n,ids])=>[n,ids.map(id=>NET_GAMES.find(g=>g.id==id)).filter(ok)]),left=NET_GAMES.filter(g=>ok(g)&&!w.some(c=>c[1].includes(g)));if(left.length)w.push(['More',left]);return w.filter(c=>c[1].length)};
function NetMenuPhone(root,tr,id,getName,room){
  const P={root,tr,id,getName,room:room||null,v:null,vk:'',sel:null,seatsOK:true};
  netPhoneBase(P,'menu',m=>{const k=JSON.stringify(m);if(k==P.vk)return;P.vk=k;P.v=m;render()});
  function render(){const v=P.v;if(!v||P.dead)return;const sc=root.querySelector('.nph'),top=sc?sc.scrollTop:0,inp=document.activeElement&&root.contains(document.activeElement)&&document.activeElement.tagName=='INPUT'?document.activeElement:null,typing=inp?{id:inp.id,v:inp.value,s:inp.selectionStart}:null;
    const g=P.sel&&NET_GAMES.find(x=>x.id==P.sel);let h=`<div class="nphT"><span>● ${escHtml(getName())}${v.host?' · host':''}</span><span>Game Night</span></div>`;
    if(g){const shot=(NET_SHOT)[g.id],few=v.pl.length<g.min;
      h+=`<button class="nback" data-a="back">← All games</button><div class="mnd"><div class="mndh"><i class="mnic">${netIcon(g)}</i><div><h2>${g.name}</h2><small>${g.players}</small></div></div>
        ${shot?`<img src="${shot}" alt="What ${g.name} looks like on the TV">`:''}<p class="mnbl">${v.pocket?pocketText(g.blurb):g.blurb}</p><h3>How to play</h3><ol>${g.how.map(x=>`<li>${v.pocket?pocketText(x):x}</li>`).join('')}</ol>${g.opts?`<p class="mnop"><b>Choices:</b> ${g.opts}</p>`:''}</div>
        ${v.host?`<button class="gold" data-a="play">Play ${g.name}</button>${few?`<p class="nnote">You need at least ${g.min} players to start it.</p>`:''}`:`<p class="nnote">${v.hostName?escHtml(v.hostName)+' (the host)':'The host'} picks the game.</p>`}
        <button class="ghost" data-a="back">Back to the list</button>`}
    else{const cats=netCats(x=>!x.hidden&&(!v.pocket||x.phonesOnly)&&!(v.cls&&CLASS_NO.includes(x.id))),cat=cats.find(c=>c[0]==netCat)||cats[0]||['',[]];if(v.pocket){let qr='';try{qr=qrSvg(location.origin+location.pathname+'?table='+v.pocket,4)}catch(e){}
        h+=`<div class="ncard npc"><b>No TV tonight: everyone plays on their phone</b><div class="npcq">${qr}<div><p>Others scan this, or open Games → Game Night and type</p><b class="npcc">${v.pocket}</b></div></div><p class="nnote">${v.host?'Keep this phone on the game: it runs the table.':'Everything you need shows up right here.'}</p></div>`}
      h+=`<div class="ncard"><label for="nmIn"><b>Your name${v.host?' · you’re the host':''}</b></label><div class="nname"><input id="nmIn" maxlength="16" value="${escHtml(getName())}" autocomplete="off"><button data-a="rename">Save</button></div><button class="nkid${D.set.netKid?' on':''}" data-a="kid">${D.set.netKid?'🧒 Kid mode is on: more time, easier spelling':'🧒 I’m a kid'}</button></div>
        <div class="ncard"><b>Also playing on this phone</b>${netSeats().length?`<div class="nalso">${netSeats().map((n,k)=>`<span>${escHtml(n)}<button class="nkidS${(D.set.netKids||{})[n]?' on':''}" data-a="seatkid" data-k="${k}" aria-label="${escHtml(n)} is a kid">🧒</button><button data-a="rmseat" data-k="${k}" aria-label="Remove ${escHtml(n)}">✕</button></span>`).join('')}</div><p class="nnote">Tap 🧒 for anyone who’s a kid.</p>`:'<p class="nnote">Sharing a phone? Add the other people here. When it’s their turn, the phone says who to pass it to.</p>'}
          ${netSeats().length<5?`<div class="nname"><input id="nmSeat" maxlength="16" placeholder="Their name" autocomplete="off"><button data-a="addseat">Add</button></div>`:''}</div>
        <div class="ncard"><small>At the table (${v.pl.length})</small><div class="dtlist">${v.pl.map((n,i)=>`<span>${escHtml(n)}${v.host&&v.pid&&v.pid[i]&&!String(v.pid[i]).startsWith(P.id)?`<button class="nkick" data-a="kick" data-id="${escHtml(v.pid[i])}" data-n="${escHtml(n)}" aria-label="Take ${escHtml(n)} off the table">✕</button>`:''}</span>`).join('')}</div>${v.host&&v.pl.length>1?'<p class="nnote">Tap ✕ to take someone off the table.</p>':''}</div>
        ${v.host?`<div class="ncard"><b>🏫 Classroom mode${v.cls?' is on':''}</b><p class="nnote">${v.cls?'Kind questions only, no adult cards, and rude words are blanked. In Who Said It? and Two Truths, you check the answers first. Drawings can’t be checked, so keep an eye on those.':'For playing with students: kinder questions, no adult cards or gambling games, and you see what people type before the class does.'}</p><button class="nhun" data-a="cls">${v.cls?'Turn it off':'Turn it on'}</button></div>`:''}${netHouseCard(v,P)}<h3 class="mnh">${v.host?'Pick a game to play':'Look through the games'}</h3>${cats.length>1?`<div class="mntabs">${cats.map(([n])=>`<button data-cat="${n}" class="${n==cat[0]?'on':''}">${n}</button>`).join('')}</div>`:''}<div class="mnlist">${cat[1].map(x=>`<button class="mnb" data-g="${x.id}"><i class="mnic">${netIcon(x)}</i><span><b>${x.name}</b><small>${x.players}</small><em>${x.blurb}</em></span></button>`).join('')}</div>
        <button class="nleave" data-a="leave">Leave the table</button>`}
    root.innerHTML=`<div class="nph mnph">${h}</div>`;const n=root.querySelector('.nph');if(n&&!P.jump)n.scrollTop=top;P.jump=0;
    if(typing&&typing.id){const x=root.querySelector('#'+typing.id);if(x){x.value=typing.v;x.focus();try{x.setSelectionRange(typing.s,typing.s)}catch(e){}}}}
  root.addEventListener('click',e=>{if(P.dead)return;const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
    if(b.dataset.cat){netCat=b.dataset.cat;return render()}
    if(b.dataset.g){P.sel=b.dataset.g;P.jump=1;P.send({type:'look',game:P.sel});return render()}
    if(a=='back'){P.sel=null;P.send({type:'look',game:null});return render()}
    if(a=='hopen'||a=='hclose'){if(a=='hclose'){const x=root.querySelector('#nmHn');if(x)P.send({type:'hname',hn:x.value})}P.hOpen=a=='hopen';return render()}
    if(a=='linkto'){const c=netCode(root.querySelector('#nmHc').value);if(!c.ok)return toast('Type the 4-letter code on their TV');return P.send({type:'linkto',code:c.room,hn:root.querySelector('#nmHn').value})}
    if(a=='hname'){const v=root.querySelector('#nmHn').value.trim();if(!v)return toast('Type a name first');P.send({type:'hname',hn:v});return toast('House name saved')}
    if(a=='cls'){const on=!P.v.cls;if(!on&&!confirm('Turn classroom mode off?'))return;P.send({type:'classroom',on:on?1:0});return toast(on?'Classroom mode is on':'Classroom mode is off')}
    if(a=='unlink'){if(confirm(b.dataset.h?'Stop playing with that house?':'Take your TV and phones back to your own table?'))P.send({type:'unlink',house:b.dataset.h});return}
    if(a=='play'&&P.sel)return P.send({type:'game',game:P.sel});
    if(a=='kick'){if(confirm(`Take ${b.dataset.n} off the table?`))P.send({type:'kick',id:b.dataset.id});return}
    if(a=='rename'){const n=(root.querySelector('#nmIn').value||'').trim().slice(0,16);if(!n)return toast('Type a name first');P.setName&&P.setName(n);P.vk='';P.send({type:'ping'});render();return toast('Name saved')}
    if(a=='kid'){D.set.netKid=!D.set.netKid;save(false);P.send({type:'ping',kid:D.set.netKid?1:0});P.vk='';render();return toast(D.set.netKid?'Kid mode on: more time, and close spelling counts':'Kid mode off')}
    if(a=='seatkid'){const n=netSeats()[+b.dataset.k];if(n==null)return;const K=D.set.netKids=D.set.netKids||{};if(K[n])delete K[n];else K[n]=1;save(false);P.send({type:'ping',from:P.id+'~'+(+b.dataset.k+1),name:n,kid:K[n]?1:0});P.vk='';render();return toast(K[n]?n+' is playing as a kid':n+' is playing as a grown-up')}
    if(a=='addseat'){const x=root.querySelector('#nmSeat'),n=(x&&x.value||'').trim().slice(0,16);if(!n)return toast('Type their name first');const L=netSeats().concat(n);D.set.netSeats=L;save(false);
      P.send({type:'hello',from:P.id+'~'+L.length,name:n});P.vk='';render();return toast(n+' is playing on this phone')}
    if(a=='rmseat'){const L=netSeats(),last=L.length;L.splice(+b.dataset.k,1);D.set.netSeats=L;save(false);P.send({type:'leave',from:P.id+'~'+last});L.forEach((n,k)=>P.send({type:'ping',from:P.id+'~'+(k+1),name:n}));P.vk='';return render()}
    if(a=='leave'){P.seats().forEach(x=>P.send({type:'leave',from:x.id}));return P.onLeave&&P.onLeave()}});
  P.halt=()=>{P.dead=true;clearInterval(P.ping)};P.stop=()=>{P.halt();P.tr.close&&P.tr.close()};
  root.innerHTML='<div class="nph"><p class="nwait">Finding the TV table…</p></div>';return P;
}
function netSwapPhone(P,ctor,m){ // the TV changed games: the phone changes with it
  netCardsHide();(P.halt||P.stop)();const n=ctor(P.root,P.tr,P.id,P.getName,P.room);n.setName=P.setName;n.onLeave=P.onLeave;n.tr.on(m);return n}
function netMakeTV(kind,root,tr,carry){const g=NET_GAMES.find(x=>x.id==kind)||NET_GAMES.find(x=>x.id=='menu'),t=g.tv()(root,tr,carry);
  t.switchTo=k=>{t.pause();const cl={};for(const id in t.cl)if(!t.cl[id].bot)cl[id]=t.cl[id];const n=netMakeTV(k,root,tr,{room:t.room,cl,host:t.host});if(netTV===t)netTV=n;return n};
  t.restore=state=>{t.pause();const cl={},bots=[];for(const id in t.cl)t.cl[id].bot?bots.push([id,t.cl[id].name]):cl[id]=t.cl[id];const n=netMakeTV(kind,root,tr,{room:t.room,cl,host:t.host,state,bots,imp:t.imp?{ty:t.imp.ty,on:t.imp.m.on,set:t.imp.m.set}:undefined});if(netTV===t)netTV=n;n.push(true);return n};return t}
addPartyGame({id:'menu',name:'All games',hidden:1,tv:()=>NetMenuTV,phone:()=>NetMenuPhone});
