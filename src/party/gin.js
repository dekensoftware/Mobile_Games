/* Gin Rummy at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.gin={title:'Gin Rummy',vars:[['hg','To 100']],make:m=>giNew(null,m),seats:()=>GI_P,kick:()=>giKick(),max:2,
    next:()=>{S.handNo++;giDeal(S)},sort:h=>giSort(h),arr:['hands','scores','know'],one:['turn','dealer','winner'],
    fix:(o,R)=>{if(o.last&&o.last.p>=0)o.last.p=R(o.last.p);if(o.show)o.show.p=R(o.show.p);o.fresh=o.fr&&R(o.fr[0])==0?o.fr[1]:null;delete o.fr;o.hx=[];delete o.persona},
    say:o=>{if(o.msg)o.msg=o.msg.replace(/, but You /,', but you ')},
    acts:{giPass:p=>giPass(p),giDraw:(p,d)=>giDraw(p,!!d),giToss:(p,c,k)=>giToss(p,c,!!k)},
    mine:(st,p)=>st.turn==p&&['first','draw','play'].includes(st.phase),reveal:st=>st.phase=='done'||st.phase=='over',
    info:(st,q)=>`${st.hands[q].length} cards · ${st.scores[q]} pts`,tag:(st,q)=>q==st.dealer?'dealer':'',
    mid:(st,card)=>{const t=st.disc[st.disc.length-1];return `<div class="ecpile gin">${st.stock.length?'<span class="ec bk"></span>':'<i></i>'}<small>${st.stock.length} left</small>${t?card(t):'<i></i>'}<small>discard</small></div>`},goal:()=>'First to 100',
    blurb:'For two. Sort your ten cards into sets and runs, and knock when what’s left over adds up to 10 or less. First to 100 wins.',
    how:['Take the top card of the pile or the discard, then throw one away. Your sets and runs stay in your hand.','A set is 3 or 4 of a rank. A run is 3 or more in a row in a suit, with the ace always low.','With 10 or less left over you can knock. You score the difference, but if the other player has the same or less, they score it plus 25.','Nothing left over is gin: score what they have left over, plus 25.']};
addPartyGame({id:'gin',name:NET_ENG.gin.title,icon:'🍸',min:1,players:'2 players · or play the computer',blurb:NET_ENG.gin.blurb,how:NET_ENG.gin.how,tv:()=>NetEngTV('gin'),phone:()=>netUIPhone('gin'),
    wall:['Card games',10],phonesOnly:true,ownTable:true});
