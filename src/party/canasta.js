/* Canasta at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.canasta={title:'Canasta',vars:[['hk','4 players'],['hn','2 players']],make:m=>caNew(null,m),seats:st=>caSeats(st),kick:()=>caKick(),
    next:()=>{S.handNo++;caDeal(S)},sort:caSort,arr:['hands','melded'],one:['turn','out'],team:['scores','melds','red3'],tm:(st,p)=>caTeam(p,st),
    fix:(o,R,sw)=>{if(o.last){o.last.p=R(o.last.p);if(sw)o.last.tl.reverse()}if(sw){(o.hx||[]).forEach(h=>h.reverse());if(o.winner!=null)o.winner=1-o.winner}},
    acts:{caDraw:p=>caDraw(p),caTake:(p,g)=>{if(S.turn==p&&S.phase=='draw')caTake(p,g)},
      caPut:(p,g)=>{if(S.turn==p&&S.phase=='play'&&!caCheck(S,p,g)){caPut(S,p,g);if(!S.hands[p].length)caEnd(p)}},
      caDiscard:(p,c)=>{if(S.turn==p&&S.phase=='play')caDiscard(p,c)}},
    mine:(st,p)=>st.turn==p&&['draw','play'].includes(st.phase),reveal:st=>st.phase=='done'||st.phase=='over',
    blurb:'Partners build melds of one rank together. Seven cards make a canasta. Take the discard pile when you can. First team to 5,000.',
    how:['Draw (or take the whole discard pile if you can meld its top card), meld, then throw one away.','Melds are 3+ cards of one rank; 2s and jokers are wild (no more than 3 in a meld).','A meld of 7 is a canasta: 500 natural, 300 with wilds. You need one to go out.','Red 3s are bonus cards. First team to 5,000 wins.']};
/* how it shows up in the Game Night list */
addPartyGame({id:'canasta',name:NET_ENG.canasta.title,icon:CAN_ICON,min:1,players:'2 or 4 players · partners · computers fill empty seats',blurb:NET_ENG.canasta.blurb,how:NET_ENG.canasta.how,tv:()=>NetEngTV('canasta'),phone:()=>netUIPhone('canasta'),
    wall:['Card games',5],phonesOnly:true,ownTable:true});
