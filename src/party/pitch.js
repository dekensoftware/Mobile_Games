/* Pitch at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.pitch={title:'Pitch',vars:[['hp','10 points'],['hi','High, Low, Jack, Game'],['h9','High Nine']],partners:true,make:m=>pnNew(null,m),seats:()=>[0,1,2,3],kick:()=>pnKick(),
    next:()=>{S.handNo++;pnDeal(S)},sort:(h,st)=>pnSort(h,st.trump,pnTen(st)),arr:['hands','won','bids','voids','played'],one:['turn','dealer'],team:['ts','cap'],tm:(st,p)=>p%2,
    fix:(o,R,sw)=>{if(o.maker>=0)o.maker=R(o.maker);o.trick.forEach(x=>x.p=R(x.p));if(o.last){o.last.maker=R(o.last.maker);if(sw){o.last.add.reverse();o.last.cap.reverse();(o.last.list||[]).forEach(x=>{x[1]=1-x[1];if(x[2])x[2].reverse()})}}
      if(sw){if(o.winner!=null)o.winner=1-o.winner}o.hx=[];o.fresh=null;delete o.persona},
    acts:{pnBid:(p,n)=>pnBid(p,Math.floor(+n)||0),pnTrump:(p,s)=>pnTrump(p,+s),pnPlay:(p,c)=>{if(S.phase=='play'&&S.turn==p&&S.hands[p].includes(c)&&pnLegal(S,p).includes(c))pnPlay(p,c)}},
    mine:(st,p)=>st.turn==p&&['bid','trump','play'].includes(st.phase),reveal:()=>false,
    info:(st,q)=>st.phase=='bid'?st.bids[q]==null?`${st.hands[q].length} cards`:st.bids[q]?`bid ${pnSay(st.bids[q])}`:'passed':st.maker==q?`bid ${pnSay(st.high)}${st.trump>=0?' '+SU[st.trump]:''}`:`${st.hands[q].length} card${st.hands[q].length==1?'':'s'}`,tag:(st,q)=>q==st.dealer?'dealer':'',
    mid:(st,card)=>netTrickMid(st,card),
    result:(st,tn)=>`<table><tr><th></th><th>Took</th><th>Hand</th><th>Total</th></tr>${[0,1].map(i=>`<tr><td>${tn(i)}</td><td>${st.last.cap[i]}</td><td>${st.last.add[i]>0?'+':''}${String(st.last.add[i]).replace('-','−')}</td><td>${String(st.ts[i]).replace('-','−')}</td></tr>`).join('')}</table>`,goal:st=>`First to ${pnGoal(st)}`,
    say2:(st,n)=>`${n(st.last.maker)} bid ${pnSay(st.last.bid)} and ${st.last.add[st.last.maker%2]>0?'made it':'got set'}.`,
    blurb:'Partners sit across the table. Bid how many points your team will take, name trumps, then win the cards that score.',
    how:['10 points: nine cards each, bid 5 to 10. The winner names trumps, then everyone trades the rest of their cards for new ones.','The ace, jack, off-jack, both jokers, 10 and 2 of trumps are worth a point each, and the 3 is worth three. First team to 52.','High, Low, Jack, Game: six cards each, bid 2 to 4. The first card led sets trumps. First team to 11.','High Nine: nine cards each, bid 10 to 25 until three have passed. The bidder names trumps and gets the leftover cards. Both 9s of the trump color are worth nine points. First team to 52.','Follow suit or play a trump (in High Nine, you have to follow suit). Miss your bid and lose that many points.']};
addPartyGame({id:'pitch',name:'Pitch & High Nine',icon:'🎯',min:1,players:'1 to 4 · partners · computers fill empty seats',blurb:NET_ENG.pitch.blurb,how:NET_ENG.pitch.how,tv:()=>NetEngTV('pitch'),phone:()=>netUIPhone('pitch'),
    wall:'Cards & tiles',phonesOnly:true});
