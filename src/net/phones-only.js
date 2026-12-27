/* ===== No TV: whatever the TV would be showing goes right on everybody's phone, under their own part of the screen.
   A game sets T.mid(i) to the html for player i (-1 is somebody who joined late and is watching). Return {top:html} for something that belongs above their cards, or {end:html,after:'submit'} to put it right after that part.
   Games that draw their whole table on the phone (the card games, dominoes, the game shows, Mao and Meow) don't need one. ===== */
const pocketReady=(T,G,ok,skip=[])=>`<div class="pkr"><small>${G.players.filter((p,j)=>ok(j)&&!skip.includes(j)).length} of ${G.players.filter((p,j)=>!skip.includes(j)&&(ok(j)||T.alive(p))).length} ready</small>${G.players.map((p,j)=>skip.includes(j)?'':`<span class="${ok(j)?'ok':T.alive(p)?'':'gone'}">${ok(j)?'✓ ':''}${escHtml(G.names[j])}</span>`).join('')}</div>`;
const pocketQ=(q,small='')=>`<div class="pkq">${small?`<small>${small}</small>`:''}<b>${q}</b></div>`;
// rows: [what it says, the line under it, 'win' or 'no' or '', a number or letter]. The first two are html
const pocketRows=rows=>`<div class="pkl">${rows.map(([t,s,c,n])=>`<div class="${c||''}">${n!=null?`<i>${n}</i>`:''}<p>${t}${s?`<small>${s}</small>`:''}</p></div>`).join('')}</div>`;
const pocketScores=(names,score,gain,me=-1)=>{const o=names.map((n,j)=>j).sort((a,b)=>score[b]-score[a]);return `<div class="pks"><small>Scores</small>${o.map(j=>`<div class="${j==me?'me':''}"><span>${1+score.filter(x=>x>score[j]).length}</span><b>${escHtml(names[j])}</b>${gain&&gain[j]?`<u>+${gain[j]}</u>`:''}<em>${score[j]}</em></div>`).join('')}</div>`};
const pocketWho=(G,l)=>l.map(j=>escHtml(G.names[j])).join(', ');
// words written for a room with a TV in it
const pocketText=s=>s==null?s:String(s).replace(/Watch the TV to see who said what/,'Here’s who said what').replace(/Watch the TV to see who survives/,'See who survives').replace(/Only the TV sees this for now/,'Nobody sees this yet').replace(/^Watch the TV[!.]?$/,'').replace(/\s*Watch the TV[!.]?/g,'')
  .replace(/show(s)? on the TV/g,'show$1 on every phone').replace(/ on the TV/g,'');
function pocketView(T,id,v){const u=v.ui;if(!u||T.phase=='lobby'||v.sp||u.blocks.some(b=>b.t=='gs'||b.t=='ar'))return v;const G=T.G,l=G&&(G.players||G.ids),i=l?l.indexOf(id):-1;
  const bs=u.blocks.map(b=>b.t=='msg'||b.t=='prompt'||b.t=='note'?Object.assign({},b,b.t=='note'?{p:pocketText(b.p)}:{h:pocketText(b.h)||(b.t=='prompt'?'Waiting…':''),p:pocketText(b.p)},b.small?{small:pocketText(b.small)}:{}):b).filter(b=>b.t!='note'||b.p);
  const add=(h,at)=>h&&bs.splice(at,0,{t:'html',h:`<div class="pkm">${h}</div>`});
  let m=T.mid&&G&&T.mid(i);if(typeof m=='string')m={end:m};if(!m)m={};
  if(T.phase=='final'&&G&&G.score&&G.players)m.end=pocketScores(G.names,G.score,null,i)+(m.end||'');
  const k=bs.findIndex(b=>b.t=='leave'||b.t=='btn'&&['next','again'].includes(b.a)||b.t=='note'&&/^The host can/.test(b.p));const q=m.after?bs.findIndex(b=>b.t==m.after)+1:0;add(m.end,q||(k<0?bs.length:k));add(m.top,0);
  return Object.assign({},v,{ui:Object.assign({},u,{blocks:bs})})}
