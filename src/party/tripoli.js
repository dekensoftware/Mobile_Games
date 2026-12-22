/* ===== Tripoli at the TV table: 2 to 8 players. Ante a penny in every jar, buy or sell the dead hand,
   bet on poker for the Pot, then play runs up in suit to collect the heart jars. First one out takes the kitty ===== */
const TRN_J=['A','K','Q','J','T','KQ','R','kitty','poker'],TRN_L={A:'A♥',K:'K♥',Q:'Q♥',J:'J♥',T:'10♥',KQ:'K♥ Q♥',R:'8 9 10',kitty:'Kitty',poker:'Pot'};
const TRN_SU=['♠','♥','♦','♣'],TRN_RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
function NetTriTV(root,tr,carry){
  const T=netBase(root,tr,carry,'tri','Tripoli','pty trt');Object.assign(T,{G:null});T.opts={len:'8'};
  netPartyKit(T,2,'Ante a penny in every jar. Buy the dead hand if yours is bad, bet on poker for the Pot, then play runs up in suit to win the heart jars. First one out takes the kitty.');
  const alive=T.alive,LENS=[['5','5 hands'],['8','8 hands'],['12','12 hands'],['0','Until someone’s broke']],START=100,UNIT=10,MAXR=3,WAIT=9,LEAD=20,DEC=30,BID=25,BET=30;
  T.isBreak=()=>['done','final'].includes(T.phase);
  const cn=c=>TRN_RK[c.r]+TRN_SU[c.s],isRed=s=>s==1||s==2,hvn=c=>c.r==1?14:c.r,mc=x=>x+'¢';
  const inn=(G,p)=>!G.out[p],nx=(G,p)=>{for(let k=1;k<=G.n;k++){const q=(p+k)%G.n;if(inn(G,q))return q}return p};
  const sortH=h=>h.sort((a,b)=>a.s-b.s||hvn(a)-hvn(b));
  const pcard=c=>[c.id,'',cn(c),'',isRed(c.s)?'pcr':'pcb'];
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='len'&&LENS.some(x=>x[0]==m.val)){T.opts.len=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    if(m.type=='again'&&host&&T.phase=='final'){T.tok++;T.phase='lobby';T.G=null;return}
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;const v=m.val;
    if(T.phase=='dead'&&i==G.dealer&&(m.type=='take'||m.type=='sell'))return deadChoice(m.type=='take');
    if(T.phase=='sell'&&i==G.turn&&m.type=='answer')return bid(i,parseInt(m.vals&&m.vals.x)||0);
    if(T.phase=='pbet'&&i==G.turn&&['fold','call','raise'].includes(m.type))return betAct(i,m.type);
    if(T.phase=='pshow'&&m.type=='next')return startPlay();
    if(T.phase=='play'&&i==G.turn){if(m.type=='playc'&&G.waitId!=null&&+v==G.waitId)return playCard(i,G.waitId);
      if(m.type=='lead'&&G.waitId==null&&!G.cont)return lead(i,+v)}
    if(T.phase=='done'&&m.type=='next')return nextHand()};
  function start(){const ids=T.players();if(ids.length<2)return;
    T.G={players:ids,names:ids.map(x=>T.cl[x].name),n:ids.length,stacks:ids.map(()=>START),out:ids.map(()=>false),pots:Object.fromEntries(TRN_J.map(k=>[k,0])),dealer:Math.floor(Math.random()*ids.length)-1,hand:0,max:+T.opts.len||0};
    tvSound('play');deal()}
  function deal(){const G=T.G;if(G.dealer<0)G.dealer=0;else G.dealer=nx(G,G.dealer);G.start=G.stacks.slice();
    G.players.forEach((p,i)=>{if(inn(G,i))TRN_J.forEach(k=>{if(G.stacks[i]>0){G.stacks[i]--;G.pots[k]++}})});
    let d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r});d=dtShuf(d);
    const order=['d'];for(let q=nx(G,G.dealer);;q=nx(G,q)){order.push(q);if(q==G.dealer)break}
    G.hands=G.players.map(()=>[]);G.dead=[];d.forEach((c,k)=>{const w=order[k%order.length];(w=='d'?G.dead:G.hands[w]).push(c)});G.hands.forEach(sortH);
    Object.assign(G,{played:[],run:[],by:{},cont:false,need:null,last:null,passes:0,waitId:null,rDone:false,say:G.players.map(()=>''),gain:G.players.map(()=>0),news:[],msg:'',pokerWin:null,outP:null,turn:G.dealer,bidS:null,pb:null});
    T.phase='dead';T.clockSet(DEC);tvSound('flip');const h=++G.hand;T.later(()=>{if(T.G&&T.G.hand==h&&T.phase=='dead')deadChoice(false)},DEC*1000+800)}
  function news(t){const G=T.G;G.news.push(t);if(G.news.length>4)G.news.shift()}
  function collect(p,k){const G=T.G,a=G.pots[k];if(!a)return;G.pots[k]=0;G.stacks[p]+=a;G.gain[p]+=a;news(`${G.names[p]} collects the ${TRN_L[k]} jar (${mc(a)})`);tvSound('score',8)}
  function swap(p){const G=T.G,h=G.hands[p];G.hands[p]=sortH(G.dead);G.dead=h}
  function deadChoice(take){const G=T.G,p=G.dealer;if(T.phase!='dead')return;
    if(take){swap(p);G.say[p]='took the dead hand';G.msg=`${G.names[p]} takes the dead hand.`;return poker()}
    G.say[p]='selling';const ord=[];for(let q=nx(G,p);q!=p;q=nx(G,q))ord.push(q);G.bidS={hi:0,who:null,i:0,np:0,ord};T.phase='sell';G.turn=ord[0];bidClock()}
  function bidClock(){const G=T.G;T.clockSet(BID);const t=G.turn,k=G.bidS.i;T.later(()=>{if(T.G&&T.phase=='sell'&&G.turn==t&&G.bidS.i==k)bid(t,0)},BID*1000+800)}
  function bid(p,x){const G=T.G,b=G.bidS;if(T.phase!='sell'||G.turn!=p)return;
    if(x>b.hi&&x<=G.stacks[p]){b.hi=x;b.who=p;G.say[p]=`bid ${mc(x)}`;b.np=0}else{G.say[p]='pass';b.np++}
    b.i++;const nxt=b.ord[b.i%b.ord.length];
    if(b.who!=null?nxt==b.who:b.np>=b.ord.length){const w=b.who,dl=G.dealer;
      if(w!=null){G.stacks[w]-=b.hi;G.stacks[dl]+=b.hi;swap(w);G.say[dl]=`sold for ${mc(b.hi)}`;G.say[w]='bought it';G.msg=`${G.names[w]} buys the dead hand from ${G.names[dl]} for ${mc(b.hi)}.`;tvSound('score',5)}
      else G.msg='Nobody wanted the dead hand.';return poker()}
    G.turn=nxt;bidClock()}
  // ---- poker for the Pot ----
  function poker(){const G=T.G;T.phase='pbet';G.pb={bet:G.players.map(()=>0),fold:G.players.map((p,i)=>!inn(G,i)),hi:0,raises:0,act:G.players.map((p,i)=>!inn(G,i))};
    G.turn=nx(G,G.dealer);G.say=G.players.map(()=>'');skip();if(done())return pbEnd();betClock()}
  const live=()=>T.G.players.map((p,i)=>i).filter(i=>!T.G.pb.fold[i]);
  function skip(){const G=T.G,b=G.pb;for(let k=0;k<G.n;k++){const p=G.turn;if(!b.fold[p]&&G.stacks[p]>0&&!(b.act[p]&&b.bet[p]==b.hi))return;if(!b.fold[p]&&G.stacks[p]==0)b.act[p]=true;G.turn=(p+1)%G.n}}
  function done(){const G=T.G,b=G.pb,l=live();return l.length<2||l.every(p=>b.act[p]&&(b.bet[p]==b.hi||G.stacks[p]==0))}
  function pay(p,x){const G=T.G;x=Math.min(x,G.stacks[p]);if(x<=0)return 0;G.stacks[p]-=x;G.pb.bet[p]+=x;G.pots.poker+=x;return x}
  function betClock(){const G=T.G;T.clockSet(BET);const t=G.turn,k=G.pb.bet.join()+G.pb.act.join();T.later(()=>{if(T.G&&T.phase=='pbet'&&G.turn==t&&G.pb.bet.join()+G.pb.act.join()==k)betAct(t,G.pb.hi>G.pb.bet[t]?'fold':'call')},BET*1000+800)}
  function betAct(p,a){const G=T.G,b=G.pb;if(T.phase!='pbet'||G.turn!=p)return;const owe=b.hi-b.bet[p];
    if(a=='fold'&&owe>0){b.fold[p]=true;G.say[p]='folds'}
    else if(a=='raise'&&G.stacks[p]>owe&&b.raises<MAXR){const r=Math.min(UNIT,G.stacks[p]-owe);pay(p,owe+r);b.hi=b.bet[p];b.raises++;b.act=b.act.map((v,q)=>q==p||b.fold[q]);G.say[p]=`${b.hi==r?'bets':'raises'} ${mc(r)}`;tvSound('ding')}
    else{const x=pay(p,owe);G.say[p]=owe>0?(x<owe?`all in ${mc(x)}`:`calls ${mc(x)}`):'checks'}
    b.act[p]=true;if(done())return pbEnd();G.turn=nx(G,p);skip();if(done())return pbEnd();betClock()}
  function pbEnd(){const G=T.G,b=G.pb,l=live(),v=G.players.map((p,i)=>b.fold[i]?-1:trBest(G.hands[i])),tp=Math.max(...v),ws=l.filter(p=>v[p]==tp);
    const base=G.pots.poker-b.bet.reduce((a,x)=>a+x,0),mx=Math.max(...ws.map(p=>b.bet[p]));let won=base;
    G.players.forEach((p,q)=>{const take=Math.min(b.bet[q],mx);won+=take;const back=b.bet[q]-take;if(back)G.stacks[q]+=back});
    const each=Math.floor(won/ws.length);G.pots.poker=won-each*ws.length;ws.forEach(p=>{G.stacks[p]+=each;G.gain[p]+=each});
    const cat=l.length>1?pkCat(tp).toLowerCase():'';G.pokerWin={ws,cat,amt:each,show:l.length>1?ws.map(p=>trBest5(G.hands[p]).map(c=>c.id)):[]};
    G.msg=`${ws.map(p=>G.names[p]).join(' and ')} ${ws.length>1?'split':'wins'} the Pot (${mc(each)}${ws.length>1?' each':''})${cat?' with '+cat:', everyone else folded'}.`;
    G.say=G.players.map(()=>'');T.phase='pshow';G.turn=-1;T.clockSet(8);tvSound('score',15);const h=G.hand;T.later(()=>{if(T.G&&T.G.hand==h&&T.phase=='pshow')startPlay()},8800)}
  // ---- the runs ----
  function holder(s,v){const G=T.G;for(let p=0;p<G.n;p++){const c=G.hands[p].find(x=>x.s==s&&hvn(x)==v);if(c)return [p,c]}return null}
  function startPlay(){const G=T.G;if(T.phase!='pshow')return;T.phase='play';G.need=null;G.cont=false;G.passes=0;G.run=[];G.news=[];G.say=G.players.map(()=>'');const miss=[];
    for(let v=2;v<=14;v++)for(const su of [3,2,0,1]){const f=holder(su,v);if(!f){miss.push(TRN_RK[v==14?1:v]+TRN_SU[su]);continue}
      G.msg=`${miss.length?`Nobody has the ${miss.join(', ')} (in the dead hand), so `:''}${G.names[f[0]]} starts with the ${cn(f[1])}.`;return waitFor(f[0],f[1])}}
  function waitFor(p,c){const G=T.G;G.waitId=c.id;G.turn=p;T.clockSet(WAIT);const id=c.id,k=G.played.length;T.later(()=>{if(T.G&&T.phase=='play'&&G.waitId==id&&G.played.length==k)playCard(p,id)},WAIT*1000+500)}
  function playCard(p,id){const G=T.G,h=G.hands[p],i=h.findIndex(x=>x.id==id);if(i<0)return;const c=h.splice(i,1)[0];G.waitId=null;
    G.played.push(c);G.run.push(c);G.by[c.id]=p;G.last=p;G.cont=true;tvSound('flip');
    if(c.s==1&&({1:'A',13:'K',12:'Q',11:'J',10:'T'})[c.r])collect(p,({1:'A',13:'K',12:'Q',11:'J',10:'T'})[c.r]);
    if(c.s==1&&c.r==13&&G.by[1*13+12-1]==p)collect(p,'KQ');
    if(c.r==10&&!G.rDone&&G.by[c.s*13+8-1]==p&&G.by[c.s*13+9-1]==p){G.rDone=true;collect(p,'R')}
    if(!h.length)return goOut(p);step()}
  function step(){const G=T.G;const c=G.run[G.run.length-1],nxc=hvn(c)<14?holder(c.s,hvn(c)+1):null;
    if(nxc)return waitFor(nxc[0],nxc[1]);
    G.cont=false;G.need=isRed(c.s)?0:1;G.turn=G.last;G.passes=0;G.msg=hvn(c)==14?`${cn(c)} ends the run. ${G.names[G.last]} starts a ${G.need?'red':'black'} run.`:`Nobody has the ${TRN_RK[hvn(c)==13?1:c.r+1]}${TRN_SU[c.s]}. ${G.names[G.last]} starts a ${G.need?'red':'black'} run.`;leadTurn()}
  const legal=p=>{const G=T.G;return [...new Set(G.hands[p].filter(c=>G.need==null||+isRed(c.s)==G.need).map(c=>c.s))]};
  const low=(p,s)=>T.G.hands[p].filter(c=>c.s==s).sort((a,b)=>hvn(a)-hvn(b))[0];
  function leadTurn(){const G=T.G,p=G.turn;
    if(!legal(p).length){T.clockSet(0);return T.later(()=>{if(T.G&&T.phase=='play'&&!G.cont&&G.turn==p&&G.waitId==null)pass(p)},1600)}
    T.clockSet(LEAD);const k=G.played.length;T.later(()=>{if(T.G&&T.phase=='play'&&!G.cont&&G.turn==p&&G.played.length==k){const s=legal(p).sort((a,b)=>hvn(low(p,a))-hvn(low(p,b)))[0];lead(p,s)}},LEAD*1000+800)}
  function lead(p,s){const G=T.G;if(!legal(p).includes(s))return;G.run=[];G.passes=0;G.say=G.players.map(()=>'');playCard(p,low(p,s).id)}
  function pass(p){const G=T.G,col=G.need?'red':'black';if(G.stacks[p]>0){G.stacks[p]--;G.pots.kitty++}G.say[p]=`no ${col}`;G.passes++;
    if(G.passes>=G.players.filter((x,i)=>inn(G,i)).length){G.msg=`Nobody has a ${col} card, so the hand is dead. No going-out bonus.`;return endHand()}
    G.turn=nx(G,p);G.msg=`${G.names[p]} has no ${col} card (1¢ to the kitty).`;leadTurn()}
  function goOut(p){const G=T.G;let t=0;G.players.forEach((x,q)=>{if(q!=p&&inn(G,q)){const a=Math.min(G.stacks[q],G.hands[q].length);G.stacks[q]-=a;t+=a}});
    G.stacks[p]+=t;G.gain[p]+=t;G.outP=p;const k=G.pots.kitty;if(k){G.pots.kitty=0;G.stacks[p]+=k;G.gain[p]+=k}
    G.msg=`${G.names[p]} goes out and collects ${mc(t)} for cards left${k?` plus the kitty (${mc(k)})`:''}!`;tvSound('big');endHand()}
  function endHand(){const G=T.G;G.cont=false;G.turn=-1;G.waitId=null;T.phase='done';T.clockSet(0);
    G.broke=G.players.map((p,i)=>i).filter(i=>inn(G,i)&&G.stacks[i]<TRN_J.length);
    G.over=(G.max&&G.hand>=G.max)||G.players.filter((p,i)=>inn(G,i)&&!G.broke.includes(i)).length<2||(!G.max&&G.broke.length>0)}
  function nextHand(){const G=T.G;if(T.phase!='done')return;if(G.over){T.phase='final';tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    G.broke.forEach(i=>G.out[i]=true);deal()}
  // ---- phones ----
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'len',label:'Game length',opts:LENS,val:T.opts.len}]);u.key='lobby'+T.opts.len;return{ui:u}}
    if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final')return{ui:T.finalUI(i,G.stacks,host)};
    const me=G.turn==i,hd=`Hand ${G.hand}${G.max?' of '+G.max:''} · You have ${mc(G.stacks[i])}`,hand={t:'hand',id:'h',view:1,cards:G.hands[i].map(pcard)};
    if(G.out[i])return{ui:{key:'out',head:hd,blocks:[{t:'msg',h:'You’re out of pennies',p:'Watch the rest on the TV'}]}};
    const best=G.hands[i].length>=5?pkCat(trBest(G.hands[i])):'';
    if(T.phase=='dead'){if(i==G.dealer)return{ui:{key:'dd'+G.hand,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`You’re the dealer · your best poker hand: ${best}`,h:'Take the dead hand?',p:'Take it sight unseen, or keep yours and sell the dead hand to the highest bidder'},hand,{t:'btn',a:'take',label:'Take the dead hand'},{t:'btn',a:'sell',label:'Keep mine and sell it',gold:1}]}};
      return{ui:{key:'dw'+G.hand,head:hd,blocks:[{t:'msg',h:`${G.names[G.dealer]} is the dealer`,p:'They take the dead hand or sell it'},{t:'note',p:'Best poker hand: '+best},hand]}}}
    if(T.phase=='sell'){const b=G.bidS;if(me){const opts=[1,2,5,10,20].map(x=>b.hi+x).filter(x=>x<=G.stacks[i]);
        return{ui:{key:'bd'+G.hand+'-'+b.i,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:b.who!=null?`High bid: ${mc(b.hi)} by ${G.names[b.who]}`:'No bids yet',h:'Buy the dead hand?',p:'You can’t see it. If you win, you swap your hand for it'},{t:'pick',id:'x',go:1,opts:[...opts.map(x=>[x,'Bid '+mc(x)]),[0,'Pass']]},{t:'note',p:'Best poker hand now: '+best},hand]}}}
      return{ui:{key:'bw'+G.hand+'-'+b.i,head:hd,blocks:[{t:'msg',h:`${G.names[G.turn]} is bidding`,p:b.who!=null?`High bid: ${mc(b.hi)} by ${G.names[b.who]}`:'No bids yet'},hand]}}}
    if(T.phase=='pbet'){const b=G.pb,owe=b.hi-b.bet[i];
      if(me)return{ui:{key:'pb'+G.hand+'-'+b.bet.join()+b.raises,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`Pot: ${mc(G.pots.poker)} · you’ve put in ${mc(b.bet[i])}`,h:best,p:owe>0?`It costs ${mc(owe)} to stay in`:'Nobody has bet yet'},
        {t:'btn',a:'call',label:owe>0?`Call ${mc(Math.min(owe,G.stacks[i]))}`:'Check',gold:1},...(G.stacks[i]>owe&&b.raises<MAXR?[{t:'btn',a:'raise',label:`${b.hi?'Raise':'Bet'} ${mc(Math.min(UNIT,G.stacks[i]-owe))}`}]:[]),...(owe>0?[{t:'btn',a:'fold',label:'Fold'}]:[]),hand]}};
      return{ui:{key:'pbw'+G.hand+'-'+b.bet.join()+(b.fold[i]?'f':''),head:hd,blocks:[{t:'msg',h:b.fold[i]?'You folded':`${G.names[G.turn]}’s turn to bet`,p:`Pot: ${mc(G.pots.poker)} · your hand: ${best}`},hand]}}}
    if(T.phase=='pshow')return{ui:{key:'ps'+G.hand,head:hd,timer:T.ck,blocks:[{t:'msg',h:G.pokerWin.ws.includes(i)?`🏆 You win the Pot! +${mc(G.pokerWin.amt)}`:'Poker’s over',p:G.msg},{t:'btn',a:'next',label:'Start the runs'},hand]}};
    if(T.phase=='play'){
      if(me&&G.waitId!=null){const c=G.hands[i].find(x=>x.id==G.waitId);return{ui:{key:'pc'+G.waitId,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:G.run.length?'You have the next card':'You have the lowest card',h:'Play your '+cn(c)},{t:'btn',a:'playc',val:c.id,label:'Play '+cn(c),gold:1},hand]}}}
      if(me&&!G.cont){const ls=legal(i);
        return{ui:{key:'ld'+G.played.length+'-'+G.passes,buzz:ls.length?1:0,head:hd,timer:T.ck,blocks:[{t:'prompt',small:G.msg,h:ls.length?`Start a ${G.need==null?'':G.need?'red ':'black '}run`:`No ${G.need?'red':'black'} cards`,p:ls.length?'You play the lowest card you have in that suit':'1¢ goes to the kitty'},
          ...ls.map(s=>({t:'btn',a:'lead',val:s,label:`${TRN_SU[s]} start with ${cn(low(i,s))}`,gold:1})),hand]}}}
      return{ui:{key:'pw'+G.played.length+'-'+G.turn+'-'+G.passes,head:hd,blocks:[{t:'msg',h:G.turn>=0?`${G.names[G.turn]}’s ${G.waitId!=null?'card':'turn'}`:'…',p:G.msg},hand]}}}
    return{ui:{key:'dn'+G.hand,head:hd,blocks:[{t:'msg',h:G.gain[i]?`You won ${mc(G.gain[i])} this hand`:'Hand over',p:G.msg},...(G.broke.includes(i)?[{t:'note',p:'You can’t ante every jar, so you’re out after this hand.'}]:[]),{t:'btn',a:'next',label:G.over?'Final standings':'Next hand',gold:1},hand]}}};
  // ---- the TV ----
  const tvc=(c,cl='')=>`<span class="trc ${isRed(c.s)?'r':''} ${cl}"><b>${TRN_RK[c.r]}</b><i>${TRN_SU[c.s]}</i></span>`;
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Tripoli</b><span>${G&&T.phase!='final'?`Hand ${G.hand}${G.max?' of '+G.max:''} · `:''}Room ${T.room}</span></div>`+T.banner();
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml(`<p class="skm">Everyone starts with ${mc(START)}. Game length: <b>${LENS.find(x=>x[0]==T.opts.len)[1]}</b></p>`));return}
    if(T.phase=='final'){T.paint(h+T.finalHtml(G.names,G.stacks));return}
    h+=`<div class="trjars">${TRN_J.map(k=>`<div class="trj ${k}"><small>${TRN_L[k]}</small><b>${mc(G.pots[k])}</b></div>`).join('')}</div>`;
    const seat=i=>`<div class="trs${G.turn==i?' on':''}${G.out[i]?' out':''}"><b>${dtEsc(G.names[i])}${i==G.dealer?' <em>D</em>':''}</b><span>${mc(G.stacks[i])} · ${G.hands[i].length} cards</span>${G.say[i]?`<small>${dtEsc(G.say[i])}</small>`:''}${T.phase=='pshow'&&G.pokerWin.ws.includes(i)&&G.pokerWin.show.length?`<div class="trshow">${G.pokerWin.show[G.pokerWin.ws.indexOf(i)].map(id=>tvc({id,s:Math.floor(id/13),r:id%13+1})).join('')}</div>`:''}</div>`;
    const half=Math.ceil(G.n/2);h+=`<div class="trseats l">${G.players.slice(0,half).map((p,i)=>seat(i)).join('')}</div><div class="trseats r">${G.players.slice(half).map((p,i)=>seat(i+half)).join('')}</div>`;
    let mid='';
    if(T.phase=='dead')mid=`<h2>${dtEsc(G.names[G.dealer])} is the dealer</h2><p>Take the dead hand, or keep yours and sell the dead hand?</p>`;
    else if(T.phase=='sell')mid=`<h2>The dead hand is for sale</h2><p>${G.bidS.who!=null?`High bid: <b>${mc(G.bidS.hi)}</b> by ${dtEsc(G.names[G.bidS.who])}`:'No bids yet'} · ${dtEsc(G.names[G.turn])} is up</p>`;
    else if(T.phase=='pbet')mid=`<h2>Poker for the Pot: ${mc(G.pots.poker)}</h2><p>${dtEsc(G.names[G.turn])} to ${G.pb.hi>G.pb.bet[G.turn]?'call, raise or fold':'check or bet'}</p>`;
    else if(T.phase=='pshow')mid=`<h2>🏆 ${dtEsc(G.msg)}</h2>`;
    else{const run=G.run.slice(-12);mid=`<div class="trrun">${run.map((c,k)=>tvc(c,k==run.length-1?'last':'')).join('')||'<i>Waiting for the first card…</i>'}</div><p>${dtEsc(G.msg)}</p>${G.news.length?`<p class="trnews">${G.news.map(dtEsc).join('<br>')}</p>`:''}${T.phase=='done'?`<p class="trnx">${G.over?'That’s the game!':'Anyone can tap Next hand'}</p>`:''}`}
    h+=`<div class="trmid">${mid}${['dead','sell','pbet','play','pshow'].includes(T.phase)?T.clockHtml():''}</div>`;
    T.paint(h)};
  T.bot=id=>{const G=T.G;if(!G)return null;const i=G.players.indexOf(id);if(i<0||G.out[i])return null;const W=(m,ms)=>Object.assign(m,{wait:ms||900+Math.random()*1300});
    const str=()=>G.hands[i].length>=5?Math.floor(trBest(G.hands[i])/759375):0;
    if(T.phase=='dead'&&i==G.dealer)return W({type:str()>=1?'sell':'take'},2000);
    if(T.phase=='sell'&&G.turn==i){const b=G.bidS,s=str(),want=s==0?12:s==1?4:0,x=b.hi+(Math.random()<.5?1:2);return W({type:'answer',vals:{x:String(x<=want&&x<=G.stacks[i]?x:0)}},1800)}
    if(T.phase=='pbet'&&G.turn==i){const b=G.pb,owe=b.hi-b.bet[i],s=str();
      if(owe>0)return W({type:s>=3&&b.raises<MAXR&&Math.random()<.5?'raise':(s>=2||(s==1&&owe<=10)||owe<=2)?'call':'fold'},1800);
      return W({type:s>=2&&b.raises<MAXR&&Math.random()<.7?'raise':'call'},1600)}
    if(T.phase=='play'&&G.turn==i){if(G.waitId!=null&&G.hands[i].some(c=>c.id==G.waitId))return W({type:'playc',val:String(G.waitId)},1100);
      if(G.waitId==null&&!G.cont){const ls=legal(i);if(ls.length)return W({type:'lead',val:String(ls.sort((a,b)=>hvn(low(i,a))-hvn(low(i,b)))[0])},1500)}}
    return null};
  T.maxP=8;
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;const G=T.G; // after a TV reload, pick up where things were
    if(T.phase=='dead')T.clockSet(DEC);else if(T.phase=='sell')bidClock();else if(T.phase=='pbet')betClock();else if(T.phase=='pshow'){T.phase='pshow';T.later(startPlay,4000)}
    else if(T.phase=='play'){if(G.waitId!=null){const f=G.hands[G.turn].find(c=>c.id==G.waitId);if(f)waitFor(G.turn,f)}else leadTurn()}}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'tri',name:'Tripoli',icon:'💰',min:2,players:'2 to 8 · computers can join',
    blurb:'Pennies in the jars, a dead hand for sale, poker for the Pot, then runs for the hearts.',opts:'5, 8 or 12 hands, or until someone’s broke',
    how:['Everyone puts a penny in each jar. The dealer takes the dead hand or sells it to the highest bidder.','Poker: bet, call or fold. The best five-card hand wins the Pot.','Runs: the lowest card starts. Play up in suit; whoever has the next card plays it. A dead end means the last player starts a run of the other color.','Play A♥ K♥ Q♥ J♥ 10♥ to win their jars, K♥ Q♥ together, or 8-9-10 of a suit. Go out first to win the kitty plus a penny per card left in everyone’s hand.'],tv:()=>netPocketOn?NetEngTV('tri'):NetTriTV,phone:()=>netUIPhone('tri'),
    wall:['Tiles & more',1],phonesOnly:true,ownTable:true});
