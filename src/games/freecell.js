/* ---------- FreeCell: the shared solitaire table does the work ---------- */
addGame({
  id:'freecell',name:'FreeCell',cat:'Solitaire',numberedDeals:true,
  modes:{fc:["FreeCell","Play"]},
  solitaire:true,undo:true,numbered:true,settings:'freecell',
  svg:'<svg viewBox="0 0 44 44"><g fill="none" stroke="#f4f1ea" stroke-width="1.6" opacity=".7"><rect x="3" y="4" width="8" height="11" rx="2"/><rect x="13" y="4" width="8" height="11" rx="2"/><rect x="23" y="4" width="8" height="11" rx="2"/><rect x="33" y="4" width="8" height="11" rx="2"/></g><rect x="12" y="18" width="20" height="23" rx="3" fill="#fff"/><text x="22" y="35" font-size="13" text-anchor="middle" fill="#c8102e">♦︎</text></svg>',
  deal(mode,num){return dealFreeCell(num||pickFC());},
  daily(mode,{seed,rnd,dn}){return dealFreeCell(1+seed%32000);},
  autoHint(){showHints(false)},
  alt(){return showList();},
  giveScore(){return Math.round(500*S.found.reduce((a,p)=>a+p.length,0)/52);},
  giveDetail(){return `${S.found.reduce((a,p)=>a+p.length,0)} of 52 cards home`;},
  points({win,t,par}){return Math.max(0,Math.round(1250-t-3*moves));},
  line({win,nm,p,t}){return `FreeCell #${S.num}${p} · won in ${t}, ${moves} moves`;},
  dailyLabel(){return 'FreeCell #'+S.num;},
  pic({win,t}){const s=['♠️','♥️','♦️','♣️'];if(win)return `${s.join('')} all home · ⏱ ${t} · ${moves} moves`;
    return S.found.map(p=>`${p.length?s[p[0].s]:'▫️'}${p.length}`).join(' ')+` of 13`},
  dailyName(){return 'FreeCell #'+S.num;},
  help:()=>({t:'FreeCell',goal:'Move all 52 cards up to the four piles at the top, one pile per suit, from Ace up to King.',
 rules:['Every card is face up from the start. Almost every deal can be won.','Build the eight columns down in alternating colors.','The four free cells at the top left each hold one card.','Any card can go in an empty column.','You can move a run of cards at once when there are enough free cells and empty columns to do it one card at a time.'],
 ui:['Tap a card to send it to the best place; drag it to choose.','Deals are numbered 1 to 32,000, the same deals as the classic Windows game. In Games you can type a number to play that deal.','History shows the deal numbers you’ve won and lets you add ones you won in another app.','After a win, Next plays the lowest deal number you haven’t won yet.']})
});
