/* Poker at a Game Night table: the rules are the single-player ones (src/games); this says who may do what, and how to turn the table for each phone */
NET_ENG.poker={title:'Poker',vars:[['pt','Texas Hold’em'],['pd','Five-Card Draw'],['ps','Seven-Card Stud']],make:m=>pkNew(m,null),seats:()=>[0,1,2,3],kick:()=>pkKick(),
    next:()=>{if(S.phase=='done')pkDeal(S)},sort:null,arr:['hands','stacks','in','allin','tot','rb','start','drew','win','say','persona'],one:['turn','dealer'],
    fix:(o,R)=>{o.need=(o.need||[]).map(R);o.hx=[]},keep:['amt','want'],
    acts:{pkAct:(p,a,x)=>{if(['fold','check','call','raise'].includes(a))pkAct(p,a,+x||0)},pkDraw:(p,ids)=>pkDraw(p,(ids||[]).map(Number))},
    mine:(st,p)=>st.phase=='bet'&&st.turn==p&&st.need.includes(p)||st.phase=='draw'&&st.turn==p,
    pub:(c,st,q)=>st.show&&st.in[q]||c.up&&!c.mine,reveal:()=>false,autoNext:9000,
    blurb:'Everyone starts with $5.00 in pennies. Bet, call, raise or fold; the last one with pennies wins.',
    how:['Everyone pays the ante, then gets their cards.','On your turn: check or call, raise, or fold. Raises are limited, and the limit grows as the game goes on.','Texas Hold’em: 2 cards each plus 5 shared. Five-Card Draw: swap up to 3. Seven-Card Stud: some cards face up.','Best five-card hand takes the pot. Run out of pennies and you’re out.']};
/* how it shows up in the Game Night list */
addPartyGame({id:'poker',name:NET_ENG.poker.title,icon:'🪙',min:1,players:'1 to 4 players · computers fill empty seats',blurb:NET_ENG.poker.blurb,how:NET_ENG.poker.how,tv:()=>NetEngTV('poker'),phone:()=>netUIPhone('poker'),
    wall:['Card games',7],phonesOnly:true,ownTable:true});
