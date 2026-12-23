/* Euchre at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.euchre={title:'Euchre',vars:[['hu','Standard'],['hv','Stick the dealer']],partners:true,make:m=>euNew(null,m),seats:()=>[0,1,2,3],kick:()=>euKick(),
    next:()=>{S.handNo++;euDeal(S)},sort:(h,st)=>euSort(h,st.trump),arr:['hands','won','tk','bids','voids'],one:['turn','dealer','maker'],team:['ts'],tm:(st,p)=>p%2,
    fix:(o,R,sw)=>{if(o.out>=0)o.out=R(o.out);if(o.maker<0)o.maker=-1;o.trick.forEach(x=>x.p=R(x.p));if(o.last){o.last.maker=R(o.last.maker);if(sw)o.last.add.reverse()}
      if(sw){o.hx=o.hx.map(v=>-v);if(o.winner!=null)o.winner=1-o.winner}o.fresh=o.phase=='toss'&&o.dealer==0?o.took:null;delete o.persona},
    acts:{euCall:(p,s,al)=>{if(s===null||[0,1,2,3].includes(+s))euCall(p,s===null?null:+s,!!al)},euToss:(p,c)=>{if(S.hands[p].includes(c))euToss(p,c)},euPlay:(p,c)=>{if(S.phase=='play'&&S.turn==p&&S.hands[p].includes(c)&&euLegal(S,p).includes(c))euPlay(p,c)}},
    mine:(st,p)=>st.turn==p&&['order','name','toss','play'].includes(st.phase),reveal:()=>false,
    info:(st,q)=>st.out==q?'sitting out':st.trump>=0?`${st.tk[q]} trick${st.tk[q]==1?'':'s'}`:st.bids[q]=='pass'?'passed':'5 cards',tag:(st,q)=>(q==st.dealer?'dealer ':'')+(st.maker==q?'named '+SU[st.trump]:''),
    mid:(st,card)=>st.trump>=0?netTrickMid(st,card):`<div class="ecat" style="left:640px;top:350px">${st.flip?card(st.flip):card({up:false})}</div>`,
    result:(st,tn)=>`<table><tr><th></th><th>Tricks</th><th>Hand</th><th>Total</th></tr>${[0,1].map(i=>`<tr><td>${tn(i)}</td><td>${st.tk[i]+st.tk[i+2]}</td><td>${st.last.add[i]?'+'+st.last.add[i]:0}</td><td>${st.ts[i]}</td></tr>`).join('')}</table>`,goal:()=>'First to 10',
    say2:(st,n)=>`${n(st.last.maker)} named trumps${st.last.alone?' and went alone':''}. ${st.last.tm<3?'Euchred!':st.last.tm==5?'All five tricks!':'They made it.'}`,
    blurb:'Partners sit across the table. Name trumps and take three of the five tricks. The jacks are the top trumps. First team to 10.',
    how:['Only the 9s through aces are used, and everyone gets five cards. One more is turned up.','Going around, order it up to make that suit trumps (the dealer picks the card up), or pass. If everyone passes, you can name another suit.','The jack of trumps is highest, and the other jack of that color is next. Follow suit if you can.','Three or four tricks score 1, all five score 2, and all five going alone score 4. Take fewer than three and the other team scores 2.']};
addPartyGame({id:'euchre',name:NET_ENG.euchre.title,icon:'🎺',min:1,players:'1 to 4 · partners · computers fill empty seats',blurb:NET_ENG.euchre.blurb,how:NET_ENG.euchre.how,tv:()=>NetEngTV('euchre'),phone:()=>netUIPhone('euchre'),
    wall:['Card games',8],phonesOnly:true,ownTable:true});
