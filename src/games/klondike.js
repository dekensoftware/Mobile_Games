/* ---------- Solitaire: the shared solitaire table does the work ---------- */
addGame({
  id:'klondike',name:'Solitaire',cat:'Solitaire',
  modes:{k1:["Solitaire · Draw 1","Draw 1"],k3:["Solitaire · Draw 3","Draw 3"]},
  solitaire:true,undo:true,
  svg:'<svg viewBox="0 0 44 44"><rect x="6" y="9" width="20" height="28" rx="3" fill="#f4f1ea" transform="rotate(-12 16 23)"/><rect x="18" y="7" width="20" height="28" rx="3" fill="#fff" transform="rotate(8 28 21)"/><text x="29" y="27" font-size="15" text-anchor="middle" fill="#c8102e" transform="rotate(8 28 21)">♥︎</text><text x="13" y="27" font-size="13" text-anchor="middle" fill="#16181d" transform="rotate(-12 16 23)">♠︎</text></svg>',
  deal(mode,num){return dealKlondike(mode);},
  daily(mode,{seed,rnd,dn}){return dealKlondike(mode,rnd);},
  autoHint(){showHints(false)},
  giveScore(){return Math.round(500*S.found.reduce((a,p)=>a+p.length,0)/52);},
  giveDetail(){return `${S.found.reduce((a,p)=>a+p.length,0)} of 52 cards home`;},
  points({win,t,par}){return Math.max(0,Math.round(1250-t-2*moves));},
  line({win,nm,p,t}){return `${nm}${p} · won in ${t}, ${moves} moves`;},
  pic({win,t}){const s=['♠️','♥️','♦️','♣️'];if(win)return `${s.join('')} all home · ⏱ ${t} · ${moves} moves`;
    return S.found.map(p=>`${p.length?s[p[0].s]:'▫️'}${p.length}`).join(' ')+` of 13`},
  help:m=>({t:'Solitaire (Klondike)',goal:'Move all 52 cards up to the four piles at the top, one pile per suit, from Ace up to King.',
 rules:['Build the seven columns down in alternating colors (red 7 on a black 8).','Only a King (or a run starting with a King) can go in an empty column.','Turn face-down cards over by moving the cards on top of them.',m=='k3'?'Draw 3: tapping the deck turns over three cards; only the top one can be played.':'Draw 1: tapping the deck turns over one card at a time.','When the deck runs out, tap its empty spot to turn the pile back over.'],
 ui:['Tap a card to send it to the best place it can go. Drag it to choose the spot yourself.','Tap any face-up card in a column to move it with the cards on top of it.','Finish appears once every card is face up and plays the rest for you.']})
});
