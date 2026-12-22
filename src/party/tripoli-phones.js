/* Tripoli at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.tri={title:'Tripoli',vars:[['pr','4 seats']],make:()=>trNew(null),seats:()=>[0,1,2,3],kick:()=>trKick(),
    next:()=>{if(S.phase=='done')trDeal(S)},sort:hsort,arr:['hands','stacks','out','say','gain','start','persona'],one:['turn','dealer','last','outP','swapped'],
    fix:(o,R)=>{if(o.pb)['bet','fold','act'].forEach(k=>{const a=o.pb[k];if(Array.isArray(a)){const b=a.slice();[0,1,2,3].forEach(q=>b[R(q)]=a[q]);o.pb[k]=b}});
      if(o.by)Object.keys(o.by).forEach(k=>o.by[k]=R(o.by[k]));if(o.bid){o.bid.who=o.bid.who==null?null:R(o.bid.who);if(o.bid.ord)o.bid.ord=o.bid.ord.map(R)}
      if(o.pokerWin)o.pokerWin.ws=o.pokerWin.ws.map(R);if(o.broke)o.broke=o.broke.map(R);o.hx=[];o.anted=true},
    msgs:['news'],keep:['amt','want','wantBid'],
    acts:{trDeadChoice:(p,t)=>trDeadChoice(p,!!t),trBid:(p,x)=>trBid(p,+x||0),trPbAct:(p,a,x)=>{if(['fold','call','raise'].includes(a))trPbAct(p,a,+x||0)},
      trLead:(p,s)=>trLead(p,+s),trPlay:(p,c)=>{if(S.phase=='play'&&S.waitId==c.id&&S.turn==p||S.phase=='play'&&!S.cont&&S.turn==p)trPlay(p,c)},trStartPlay:()=>trStartPlay()},
    mine:(st,p)=>st.turn==p&&['dead','sell','pbet','play'].includes(st.phase),pub:(c,st)=>!!c.shown,reveal:st=>st.phase=='done'||st.phase=='over',autoNext:12000,autoPoker:9000,
    blurb:'Pennies in nine jars. Win the Pot jar with the best poker hand, then play runs to collect the heart jars and go out first.',
    how:['Everyone antes a penny into each jar. The dealer can swap for the dead hand or sell it.','Poker round: bet for the Pot jar with your best five cards.','Runs: play cards up in a suit. Playing the A, K, Q, J or 10 of hearts collects that jar.','Go out first to collect a penny for every card the others hold, plus the kitty.']};
