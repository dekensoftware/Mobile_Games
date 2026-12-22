/* ---------- Spider: the shared solitaire table does the work ---------- */
addGame({
  id:'spider',name:'Spider',cat:'Solitaire',
  modes:{sp1:["Spider · 1 suit","1 suit"],sp2:["Spider · 2 suits","2 suits"],sp4:["Spider · 4 suits","4 suits"]},
  solitaire:true,undo:true,stockCol:9,
  svg:'<svg viewBox="0 0 44 44"><rect x="4" y="8" width="16" height="24" rx="3" fill="#f4f1ea"/><rect x="14" y="12" width="16" height="24" rx="3" fill="#f4f1ea"/><rect x="24" y="16" width="16" height="24" rx="3" fill="#fff"/><text x="32" y="33" font-size="13" text-anchor="middle" fill="#16181d">♠︎</text></svg>',
  deal(mode,num){return dealSpider(mode);},
  daily(mode,{seed,rnd,dn}){return dealSpider(mode,rnd);},
  autoHint(){showHints(false)},
  giveScore(){return Math.round(500*S.found.filter(p=>p.length).length/8);},
  giveDetail(){return `${S.found.filter(p=>p.length).length} of 8 runs`;},
  points({win,t,par}){return Math.max(0,Math.round(500-moves+100*S.found.filter(p=>p.length).length-t/6));},
  line({win,nm,p,t}){return `${nm}${p} · won in ${t}, ${moves} moves`;},
  pic({win,t}){const n=S.found.filter(p=>p.length).length;return win?`🕷️ all 8 runs · ⏱ ${t} · ${moves} moves`:`🕷️ ${'🟩'.repeat(n)}${'⬜'.repeat(8-n)} ${n}/8 runs`},
  help:m=>({t:'Spider',goal:'Clear all 104 cards (two decks) by building full runs from King down to Ace in one suit. A finished run leaves the table.',
 rules:['Build down in any suit (a 6 on any 7), but only cards of the same suit move together as a group.','Any card or same-suit run can go in an empty column.','Tap the deck to deal one more card onto every column.',m=='sp1'?'1 suit: every card is a spade, the easiest version.':m=='sp2'?'2 suits: spades and hearts.':'4 suits: the hardest version.'],
 ui:['Tap a card to move it (and the same-suit cards on it) to the best place; drag to choose.','Plain-suit runs are easier to finish later, so build on matching suits when you can.']})
});
