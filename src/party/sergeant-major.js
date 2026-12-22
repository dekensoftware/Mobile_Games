/* Sergeant Major at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
const smSwapped=(x,name)=>`${name(x.from)} swapped ${x.gave.length} card${x.gave.length>1?'s':''} with ${name(x.to)}`;
NET_ENG.sarge={title:'Sergeant Major',vars:[['hm','12 tricks'],['hj','to +10']],make:m=>smNew(null,m),seats:()=>SM_P,kick:()=>smKick(),max:3,
    next:()=>{S.handNo++;S.dealer=smNext(S.dealer);smDeal(S)},sort:hsort,arr:['hands','scores','won','tk','prev'],one:['turn','dealer','winner'],
    fix:(o,R)=>{(o.trick||[]).forEach(x=>x.p=R(x.p));(o.ex||[]).forEach(x=>{x.from=R(x.from);x.to=R(x.to)});(o.swaps||[]).forEach(x=>{x.from=R(x.from);x.to=R(x.to)});o.recv=[];o.hx=[]},
    // a swap is private: the two players in it see which cards moved, everyone else only hears that it happened
    say:(o,st,p,name)=>{const mine=st.swaps.filter(x=>x.from==p||x.to==p),last=st.swaps[st.swaps.length-1],now=st.phase=='give'||st.phase=='trump';o.swaps=[];
      o.swapMsg=mine.map(x=>x.from==p?`You gave ${x.gave.join(' ')} and got back ${x.got.join(' ')}`:`${name(x.from)} gave you ${x.gave.join(' ')} and took your ${x.got.join(' ')}`).join('. ');
      if(now&&last){const me=mine.includes(last);o.msg=me?'':smSwapped(last,name);if(me)o.recv=last.from==p?last.bid:last.gid}},
    acts:{smGive:(p,cs)=>smGive(p,cs),smTrump:(p,s)=>smTrump(p,+s),smDiscard:(p,cs)=>smDiscard(p,cs),
      smPlay:(p,c)=>{if(S.phase=='play'&&S.turn==p&&smLegal(p).includes(c))smPlay(p,c)}},
    mine:(st,p)=>st.phase=='give'?!!(st.ex[0]&&st.ex[0].from==p):st.phase=='trump'||st.phase=='discard'?st.dealer==p:st.phase=='play'&&st.turn==p,
    reveal:()=>false,
    blurb:'Three players, 16 cards each. The dealer needs 8 tricks, the next 5, the last 3. Go over and you swap cards with whoever came up short.',
    how:['The dealer names trumps, throws out 4 cards and picks up the 4-card kitty.','Follow suit if you can. Highest trump wins, otherwise highest card of the suit led.','Targets: dealer 8, next player 5, last 3. Every trick over or under counts.','Next hand, players who were up swap their junk for the down players’ best cards.']};
/* how it shows up in the Game Night list */
addPartyGame({id:'sarge',name:NET_ENG.sarge.title,icon:'🎖️',min:1,players:'3 players · computers fill empty seats',blurb:NET_ENG.sarge.blurb,how:NET_ENG.sarge.how,tv:()=>NetEngTV('sarge'),phone:()=>netUIPhone('sarge'),
    wall:['Card games',6],phonesOnly:true,ownTable:true});
