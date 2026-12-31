/* Rummy at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.rummy={title:'Rummy',vars:[['hr','2 players'],['hq','4 players'],['h5','500 Rum, 2 players'],['h6','500 Rum, 4 players']],make:m=>ruNew(null,m),seats:st=>ruSeats(st),kick:()=>ruKick(),
    next:()=>{S.handNo++;ruDeal(S)},sort:hsort,arr:['hands','scores','won','down','left'],one:['turn','winner'],
    fix:(o,R)=>{(o.melds||[]).forEach(m=>m.by=R(m.by));if(o.last)o.last.p=R(o.last.p);(o.hx||[]).forEach(h=>h.w=R(h.w))},
    acts:{ruDraw:(p,d)=>ruDraw(p,Math.max(0,Math.floor(+d)||0)),ruMeld:(p,cs)=>{if(S.turn==p&&S.phase=='play'&&ruValid(cs)&&ruMustOk(cs)){ruMeld(p,cs);if(!S.hands[p].length)ruOut(p)}},
      ruLayOff:(p,cs,mi)=>{const m=S.melds[mi];if(S.turn==p&&S.phase=='play'&&m&&ruValid([...m.cs,...cs])&&ruMustOk(cs)){ruLayOff(p,cs,mi);if(!S.hands[p].length)ruOut(p)}},
      ruDiscard:(p,c)=>{if(S.turn==p&&S.phase=='play'&&S.must==null&&!(S.took==c.id&&S.hands[p].length>1))ruDiscard(p,c)}},
    mine:(st,p)=>st.turn==p&&['draw','play'].includes(st.phase),reveal:st=>st.phase=='done'||st.phase=='over',
    blurb:'Draw, make sets and runs, lay off on anyone’s melds, then throw one away. Go out first to score everyone else’s cards. First to 100 wins. Or play 500 Rum, where you can dig into the discards.',
    how:['Take the top card of the pile or the discard.','Put down sets (3 or 4 of a rank) and runs (3+ in a suit). Add cards to any meld on the table.','End your turn by throwing a card away. Get rid of every card to go out.','Going out scores the cards left in everyone else’s hands. First to 100 wins.','500 Rum: take any discard along with everything on top of it, as long as you use that card right away. Cards you put down count for you, cards in your hand count against you, and the first to 500 wins.']};
/* how it shows up in the Game Night list */
addPartyGame({id:'rummy',name:NET_ENG.rummy.title,icon:'♦️',min:1,players:'2 or 4 players · computers fill empty seats',blurb:NET_ENG.rummy.blurb,how:NET_ENG.rummy.how,tv:()=>NetEngTV('rummy'),phone:()=>netUIPhone('rummy'),
    wall:'Cards & tiles',phonesOnly:true});
