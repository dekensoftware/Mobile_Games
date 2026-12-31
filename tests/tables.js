// Every Game Night game, played fast by random people: nothing should crash, get stuck, lose a penny,
// or show anyone a card they shouldn't see.   node tests/tables.js page.html [game ...]
const {tmp}=require('./page');const {chromium}=require('./browser');const path=require('path'),fs=require('fs'),os=require('os');
const [,,file,...only]=process.argv;
(async()=>{const s=fs.readFileSync(file,'utf8');const h=s.replace('let netHL=null;','let netHL=null;window.__netLook=0;window.__t={S:()=>S,setS:x=>{S=x},games:()=>NET_GAMES,eng:()=>NET_ENG};');
 if(h==s)throw new Error('could not hook the page');const f=tmp('tables_page.html');fs.writeFileSync(f,h);
 const b=await chromium.launch();let bad=0;
 const p0=await b.newPage();await p0.goto('file://'+f);await p0.waitForTimeout(500);
 const list=await p0.evaluate(()=>{const e=__t.eng();return __t.games().filter(g=>!g.hidden).flatMap(g=>e[g.id]&&g.id!='tri'?e[g.id].vars.map(v=>[g.id,v[0]]):[[g.id,'']]).concat([['tri','pr']])});await p0.close();
 for(const [game,v] of list){if(only.length&&!only.includes(game)||['quiz','wheel','survey','charts','pairs','study','mao','meow','mahjong','mineflinger','notme','price','golf','bowl','invade'].includes(game))continue; // golf, bowling and the aliens have partyarcade.js and spaceparty.js, Mao and Meow have cards.js, the game shows have showsnet.js, and Class Quiz has study.js
  const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error'&&!/ERR_|Failed to load/.test(m.text()))errs.push(m.text().slice(0,160))});
  await p.goto('file://'+f);await p.waitForTimeout(500);
  const r=await p.evaluate(async([game,v])=>{
   const X=window.__t,eng=X.eng()[game],useEng=!!eng&&!!v,rt=setTimeout.bind(window);window.setTimeout=(f,ms,...a)=>rt(f,(ms||0)/60,...a);
   const root=document.createElement('div');document.body.appendChild(root);const views={};
   const tr={reliable:true,on:null,close(){},send(m){if(m.type=='view')views[m.to]=JSON.parse(JSON.stringify(m))}};
   const T=(useEng?NetEngTV(game):X.games().find(g=>g.id==game).tv())(root,tr,null),ids=['aa','bb','cc','dd'],send=m=>tr.on(Object.assign({to:'tv',room:T.room},m));
   if(useEng&&game!='sarge')ids.length=game=='gin'?2:3; // leave a chair for the computer
   ids.forEach((x,i)=>send({from:x,type:'hello',name:['Ann','Ben','Cat','Dan'][i]}));if(useEng)send({from:'aa',type:'opt_'+v});
   const R=n=>Math.floor(Math.random()*n),N=c=>c.s+'/'+c.r+(c.hi==null?'':'h'+c.hi),enc=c=>({cid:c.id}),words=['dog','pizza','red','moon','cat'],bad={},phases=new Set();let acts=0,ends=0,last='',since=performance.now(),stuck='';
   const pokeEng=()=>{const G=T.G,st=G.st;G.ids.forEach((id,q)=>{if(!id||T.phase!='play')return;let a=null;const o=X.S();X.setS(st);try{
      if(game=='rummy'&&st.turn==q){if(st.phase=='draw')a=['ruDraw',[ruWantsDisc(q)]];else if(st.phase=='play'){const m=ruBest(st.hands[q]),ok=x=>ruIsSet(x)||!!ruRun(x);let lo=null;st.hands[q].forEach(c=>{const i=st.melds.findIndex(z=>ok([...z.cs,c]));if(i>=0&&!lo)lo=['ruLayOff',[[enc(c)],i]]});const w=st.must!=null&&ruWays(st.hands[q].find(c=>c.id==st.must),st.hands[q])[0];a=w?w.mi<0?['ruMeld',[w.cs.map(enc)]]:['ruLayOff',[w.cs.map(enc),w.mi]]:m.length?['ruMeld',[m[0].map(enc)]]:lo||['ruDiscard',[enc(ruPickDiscard(q))]]}}
      if(game=='canasta'&&st.turn==q){if(st.phase=='draw'){const tk=caTakeWith(st,q);a=tk.groups?['caTake',[tk.groups.map(g=>({r:g.r,cs:g.cs.map(enc)}))]]:['caDraw',[]]}else if(st.phase=='play'){const g=caPlan(st,q,false);if(st._m!=st.trickNo+'/'+q&&g.length&&!caCheck(st,q,g)&&st.hands[q].length-g.reduce((n,x)=>n+x.cs.length,0)>1){st._m=st.trickNo+'/'+q;a=['caPut',[g.map(g=>({r:g.r,cs:g.cs.map(enc)}))]]}else a=['caDiscard',[enc(caPickDiscard(q))]]}}
      if(game=='sarge'){if(st.phase=='give'&&st.ex[0].from==q)a=['smGive',[smPickGive(q,st.ex[0].n).map(enc)]];else if(st.phase=='trump'&&st.dealer==q)a=['smTrump',[smPickTrump(q)]];else if(st.phase=='discard'&&st.dealer==q)a=['smDiscard',[smPickDiscard(q).map(enc)]];else if(st.phase=='play'&&st.turn==q)a=['smPlay',[enc(smPick(q))]]}
      if(game=='poker'&&st.turn==q){if(st.phase=='draw')a=['pkDraw',[pkDrawPick(q)]];else if(st.phase=='bet'&&st.need.includes(q)){const c=st.cur-st.rb[q],x=Math.random();a=['pkAct',x<.12&&c?['fold']:x<.35?['raise',5]:[c?'call':'check']]}}
      if(game=='euchre'&&st.turn==q){if(st.phase=='order'||st.phase=='name'){const d=euDecide(q,4);a=['euCall',d?[d.s,d.alone]:[null,false]]}else if(st.phase=='toss')a=['euToss',[enc(euPickToss(q))]];else if(st.phase=='play')a=['euPlay',[enc(euPick(q,3))]]}
      if(game=='pitch'&&st.turn==q){if(st.phase=='bid')a=['pnBid',[pnBidPick(q,4)]];else if(st.phase=='trump')a=['pnTrump',[pnPlan(q,3).s]];else if(st.phase=='play')a=['pnPlay',[enc(pnPick(q,3))]]}
      if(game=='gin'&&st.turn==q){if(st.phase=='first')a=giWants(q)?['giDraw',[true]]:['giPass',[]];else if(st.phase=='draw')a=['giDraw',[!st.only&&giWants(q)]];else if(st.phase=='play'){const x=giPickToss(q);a=['giToss',[enc(x.c),giShouldKnock(q,x.d)]]}}
      if(game=='tri'&&st.turn==q){if(st.phase=='dead')a=['trDeadChoice',[Math.random()<.5]];else if(st.phase=='sell')a=['trBid',[Math.random()<.3?st.bid.hi+1:0]];else if(st.phase=='pbet')a=['trPbAct',[Math.random()<.2?'raise':'call',3]];else if(st.phase=='play'){if(st.waitId!=null){const c=st.hands[q].find(c=>c.id==st.waitId);if(c)a=['trPlay',[enc(c)]]}else if(!st.cont&&trLegal(q).length)a=['trLead',[trPickSuit(q)]]}}
     }finally{X.setS(o)}if(a){acts++;send({from:id,type:'act',fn:a[0],args:a[1]})}})};
   const checkEng=()=>{const st=T.G.st;if(T.phase!='play')return;
     if(game=='poker'){const t=st.stacks.reduce((a,b)=>a+b,0)+(st.phase=='done'||st.phase=='over'?0:st.tot.reduce((a,b)=>a+b,0));if(t!=2000)bad['pennies: '+t]=1}
     if(game=='tri'){const t=st.stacks.reduce((a,b)=>a+b,0)+Object.values(st.pots).reduce((a,b)=>a+b,0);if(t!=400)bad['pennies: '+t]=1}
     T.G.ids.forEach((id,q)=>{if(!id)return;const sp=T.view(id).sp;if(!sp)return;const hid={},add=c=>{hid[N(c)]=(hid[N(c)]||0)+1};
       st.hands.forEach((h,k)=>{if(k!=q)h.forEach(c=>{if(game=='poker'?(!(st.show&&st.in[k])&&!(c.up&&!c.mine)):!c.shown)add(c)})});['deck','kitty','stock','dead',...(game=='pitch'?['disc']:[])].forEach(f=>(st[f]||[]).forEach(add));
       // Canasta has two decks, so count: a face may only show as often as it is really out in the open
       const seen={},walk=x=>{if(!x||typeof x!='object')return;if('s' in x&&'r' in x&&'id' in x){if(x.up)(seen[N(x)]=seen[N(x)]||new Set()).add(x.id);return}for(const k in x)walk(x[k])};walk(sp);
       const copies=c=>game=='canasta'?(c[0]=='4'?4:2):1;for(const c in hid)if(seen[c]&&seen[c].size+hid[c]>copies(c))bad['saw a hidden card']=1;
       if(st.swaps){const txt=((sp.swapMsg||'')+' '+(sp.msg||'')).split(/[ .,]+/),mine=x=>x.from==q||x.to==q,cs=x=>[...x.gave,...x.got];
         if(sp.swaps&&sp.swaps.length)bad['swaps sent to everyone']=1;if(st.swaps.some(mine)&&!sp.swapMsg)bad['swap not explained']=1;
         st.swaps.filter(x=>!mine(x)).forEach(x=>{if(cs(x).some(c=>txt.includes(c)&&!st.swaps.some(y=>mine(y)&&cs(y).includes(c))))bad['saw someone else’s swap']=1})}})};
   // a random person: does whatever their phone's screen offers
   const own={ // games whose phones have their own screens
     dom(id,i){const g=T.g;if(!T.seats[i])send({from:id,type:'sit',seat:i});if(!g)return;
       if(g.phase=='draw'){acts++;send({from:id,type:'pick',id:R(28)})}else if(g.phase=='play'&&g.turn==i){const o=X.S();X.setS(g);const l=domLegal(i);X.setS(o);acts++;if(!l.length)send({from:id,type:'pass'});else{const x=l[R(l.length)],t=typeof x=='object'?(x.id??x[0]):x,o2=X.S();X.setS(g);const f=domFits(t);X.setS(o2);send({from:id,type:'play',id:t,dir:f[R(f.length)]})}}
       else if(g.phase!='play'){acts++;send({from:id,type:'next'})}},
     draw(id,i){const v=views[id];if(!v)return;acts++;if(v.task&&!v.done){const k=v.task.kind;send(k=='draw'?{from:id,type:'dsub',k:v.k,img:'data:image/png;base64,iVBORw0KGgo='}:k=='guess'?{from:id,type:'gsub',k:v.k,text:words[R(5)],who:R(4)}:{from:id,type:'wsub',k:v.k,pick:v.task.words[0]})}
       else if(T.phase!='play')send({from:id,type:'next'});if(T.phase=='vote')send({from:id,type:'vsub',yes:[]})},
     flush(id,i){const G=T.G;if(!G)return;acts++;const c=G.card;for(const t of ['roll','draw','rot','next'])if(Math.random()<.5)send({from:id,type:t});for(let n=0;n<4;n++)send({from:id,type:'tap',val:G.roll&&G.roll.k!=null?G.roll.k:R(36)});if(c&&Math.random()<.05)send({from:id,type:'toss'})}};
   const pokeUI=()=>{for(const id of ids){const u=views[id]&&views[id].ui;
     if(own[game]){own[game](id,ids.indexOf(id));continue}
     if(!u)continue;
     const bl=u.blocks||[],vals={},btns=bl.filter(x=>x.t=='btn'&&!['endgame','shuffle','addbot','rmbot'].includes(x.a)&&!/^opt/.test(x.a));let has=bl.some(x=>x.t=='submit');
     for(const x of bl){if(x.t=='pick'&&x.opts&&x.opts.length){vals[x.id]=String(x.opts[R(x.opts.length)][0]);if(x.one!==undefined)has=true}
       if(x.t=='text')vals[x.id]=words[R(5)];if(x.t=='hand'&&!x.view&&x.cards){const ok=x.cards.filter(c=>!(x.dim||[]).includes(c[0]));const n=Math.min(ok.length,[1,1,1,3,2][R(5)]);vals[x.id||'sel']=ok.sort(()=>Math.random()-.5).slice(0,n).map(c=>c[0])}}
     if(Object.keys(vals).length){acts++;send({from:id,type:'answer',k:u.k,vals})}
     if(btns.length&&Math.random()<.5){acts++;send({from:id,type:btns[R(btns.length)].a,k:u.k})}}};
   const t0=performance.now(),limit=useEng?7000:4500;if(game=='dom')ids.forEach((x,i)=>send({from:x,type:'sit',seat:i}));send({from:'aa',type:'start'});
   while(performance.now()-t0<limit){ids.forEach(x=>send({from:x,type:'beat'}));phases.add(game=='dom'&&T.g?T.g.phase:game=='draw'&&T.G&&T.phase=='play'?'step'+T.G.k:T.phase);
     if(useEng){if(T.phase=='over'){ends++;send({from:'aa',type:'again'});send({from:'aa',type:'start'})}else if(T.phase=='done'){ends++;send({from:ids[1],type:'next'})}else if(T.G){checkEng();pokeEng()}
       const st=T.G&&T.G.st,sig=st&&JSON.stringify([T.phase,st.phase,st.turn,st.trickNo,st.handNo,st.hands.map(h=>h.length),st.need,st.bid&&st.bid.i,st.pb&&st.pb.act]);if(sig!=last){last=sig;since=performance.now()}else if(performance.now()-since>2500){stuck=sig;break}}
     else{pokeUI();if(/lobby|final|over/.test(T.phase))send({from:'aa',type:T.phase=='lobby'?'start':'again'})}
     await new Promise(r=>rt(r,useEng?1:8))}
   return{acts,ends,phases:[...phases],bad:Object.keys(bad),stuck}},[game,v]);
  const ok=!errs.length&&!r.bad.length&&!r.stuck&&(r.phases.length>1);if(!ok)bad++;
  console.log((ok?'ok   ':'FAIL ')+game+(v?' '+v:'')+`  ${r.acts} moves${v?`, ${r.ends} hands`:''}, saw: ${r.phases.join(' ')}`+(ok?'':'\n     '+JSON.stringify([...new Set(errs)].slice(0,3))+' '+r.bad.join('; ')+' '+r.stuck));await p.close()}
 await b.close();process.exitCode=bad?1:0})();
