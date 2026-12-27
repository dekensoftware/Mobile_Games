/* ===== Caveman Clues: get your side to say the word using only one-syllable words; slip up and get bonked ===== */
const CV_T={turn:60,ready:20,cool:3000,late:25}; // after a bonk, nobody can bonk for 3 seconds: everybody hears the same slip and slaps at once
// cartoon caveman art for the TV
const CV_MAN='<svg viewBox="0 0 120 140"><g stroke="#2b1a0e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="56" r="7" fill="#f2c08f"/><circle cx="90" cy="56" r="7" fill="#f2c08f"/><path d="M28 52Q20 14 61 12Q102 14 94 52Q90 34 78 30Q70 22 61 24Q50 22 42 30Q30 34 28 52z" fill="#5a3a1e"/><circle cx="61" cy="54" r="29" fill="#f2c08f"/><path d="M34 42Q34 20 52 24Q56 12 70 20Q86 16 88 38Q80 32 72 36Q66 26 58 34Q48 28 42 40z" fill="#6b4423"/><path d="M42 46Q61 36 80 46" fill="none" stroke="#3b2414" stroke-width="7"/><circle cx="52" cy="54" r="4.5" fill="#2b1a0e"/><circle cx="70" cy="54" r="4.5" fill="#2b1a0e"/><circle cx="53.5" cy="52.5" r="1.5" fill="#fff" stroke="none"/><circle cx="71.5" cy="52.5" r="1.5" fill="#fff" stroke="none"/><path d="M34 62Q36 96 61 98Q86 96 88 62Q82 76 73 74Q67 81 61 77Q55 81 49 74Q40 76 34 62z" fill="#6b4423"/><ellipse cx="61" cy="63" rx="8" ry="6" fill="#e3a676"/><path d="M52 77Q61 87 70 77z" fill="#8a2e1e"/><path d="M28 140L33 108Q61 94 89 108L94 140z" fill="#f0a030"/><path d="M42 106L76 98" fill="none" stroke-width="6"/><g fill="#7a4a1a" stroke="none"><ellipse cx="45" cy="122" rx="5" ry="4"/><ellipse cx="66" cy="114" rx="5" ry="3.5"/><ellipse cx="78" cy="128" rx="4.5" ry="4"/><ellipse cx="57" cy="134" rx="4" ry="3"/></g><path d="M89 112Q106 104 106 86" fill="none" stroke-width="14"/><path d="M89 112Q106 104 106 86" fill="none" stroke="#f2c08f" stroke-width="7"/><g transform="rotate(-20 106 74)"><rect x="101" y="58" width="10" height="28" rx="4" fill="#fffaf0"/><circle cx="101" cy="58" r="6" fill="#fffaf0"/><circle cx="111" cy="58" r="6" fill="#fffaf0"/><circle cx="101" cy="86" r="6" fill="#fffaf0"/><circle cx="111" cy="86" r="6" fill="#fffaf0"/></g></g></svg>';
const CV_CLUB='<svg viewBox="0 0 100 170"><g stroke="#2b1a0e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M42 160Q38 110 35 76Q20 56 26 30Q38 4 62 8Q86 16 80 46Q74 70 60 76Q58 116 58 160Q50 168 42 160z" fill="#b5803f"/><path d="M40 30Q50 22 64 26M36 50Q44 44 52 48M60 54Q68 52 72 44M46 100Q48 120 47 150" fill="none" stroke="#7a4a1a" stroke-width="3"/><circle cx="48" cy="40" r="4" fill="#7a4a1a" stroke="none"/><circle cx="66" cy="38" r="3" fill="#7a4a1a" stroke="none"/><path d="M28 34Q30 18 42 12" fill="none" stroke="#e2b47a" stroke-width="5"/></g></svg>';
const CV_ART='<svg viewBox="0 0 1280 720" preserveAspectRatio="none"><g fill="none" stroke="#c9692b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".28"><path d="M930 600Q930 548 990 545Q1060 542 1072 590Q1080 615 1072 640M955 645V612M980 645V614M1032 645V614M1055 645V614M1072 590Q1100 600 1094 640Q1090 650 1083 640M1072 606Q1094 622 1110 612M960 560Q975 548 990 556"/><path d="M1150 650L1180 600L1210 650M1180 600V560M1180 572L1160 590M1180 572L1210 560M1235 545L1150 650"/><path d="M120 610Q140 580 170 595Q200 585 210 610Q190 640 160 630Q130 640 120 610zM205 605L225 580"/></g><g fill="#c9692b" opacity=".2"><path d="M70 520c-6-30 2-60 10-60s8 30 8 30l4-46c2-10 14-10 14 0l-2 46 8-52c2-10 14-8 13 2l-6 54 10-40c3-10 14-6 12 4l-8 50c10-18 24-14 20-4-8 24-26 46-44 52-20 4-36-14-39-36z"/><path d="M1180 140c-5-24 2-48 8-48s7 24 7 24l3-37c2-8 11-8 11 0l-2 37 6-42c2-8 11-6 10 2l-5 43 8-32c2-8 11-5 10 3l-6 40c8-14 19-11 16-3-6 19-21 37-35 42-16 3-29-11-31-29z"/></g></svg>';
// imported words: a word and its harder phrase, or, with one column, a short word paired with a long one
const cvImpPairs=l=>{const p=l.filter(x=>x.h).map(x=>[x.w,x.h]),r=dtShuf(l.filter(x=>!x.h).map(x=>x.w)).sort((a,b)=>a.length-b.length),h=r.length>>1;for(let i=0;i<h;i++)p.push([r[i],r[r.length-1-i]]);return p.length?p:CV_W};
function NetCaveTV(root,tr,carry){
  const T=netBase(root,tr,carry,'cave','Caveman Clues','pty cv cvz');Object.assign(T,{G:null});T.opts={mode:'teams'};
  netPartyKit(T,3,'Get your side to say the word using only words of ONE syllable. No acting it out! Say a longer word and anyone else can BONK you.');
  netImport(T,'words');
  const alive=T.alive,MODES=[['teams','Two teams'],['all','Everyone']],TN=['Blue team','Orange team'],TC=['#5aa9ff','#ff9f43'];
  const cool=()=>!!(T.G&&T.G.bonk&&Date.now()-T.G.bonk.t<CV_T.cool);
  const minFor=()=>T.opts.mode=='teams'?4:3;
  T.isBreak=()=>['ready','end','final'].includes(T.phase);
  const team=(G,j)=>G.teams?(G.teams[0].includes(j)?0:1):-1;
  T.handle=m=>{const host=m.from==T.host,G=T.G;
    if(m.type=='opt'&&host&&T.phase=='lobby'&&m.id=='mode'&&MODES.some(x=>x[0]==m.val)){T.opts.mode=m.val;return}
    if(m.type=='start'&&host&&T.phase=='lobby')return start();
    
    if(!G)return;const i=G.players.indexOf(m.from);if(i<0)return;
    if(m.type=='go'&&T.phase=='ready'&&i==G.giver)return play();
    if(T.phase=='end'&&G.late&&i==G.giver&&!G.who&&(m.type=='late0'||m.val==G.ci)){ // time’s up, but the last word may have been in time
      if(m.type=='late0'){G.late=0;return}if(m.type=='got1'&&!G.cs.got1)return got(1);if(m.type=='got3'&&(!G.cs.got1||G.cs.go3))return got(G.cs.got1?2:3);return}
    if(T.phase=='play'&&i==G.giver&&!G.who&&m.val==G.ci){const cs=G.cs;
      if(m.type=='got1'&&!cs.got1)return got(1);
      if(m.type=='got3'&&(!cs.got1||cs.go3))return got(cs.got1?2:3);
      if(m.type=='go3'&&cs.got1&&!cs.go3){cs.go3=true;tvSound('ding');return}
      if(m.type=='bank'&&cs.got1)return nextCard();
      if(m.type=='skip'&&!cs.got1){mark('skip',-1);return nextCard()}}
    if((T.phase=='play'||G.late)&&G.who&&i==G.giver&&m.type=='answer'){const j=parseInt(m.vals&&m.vals.who);if(!(j>=0&&j<G.players.length&&j!=G.giver))return;
      award(G.who.p,j);const w=G.who;G.who=null;if(G.late){G.late=0;return}if(w.p==1){G.cs.got1=true;return}return nextCard()}
    if(m.type=='bonk'&&T.phase=='play'&&i!=G.giver&&!G.who&&+m.val==G.ci&&!cool()&&(G.mode=='all'||team(G,i)!=team(G,G.giver))){
      G.bonk={by:i,t:Date.now()};T.later(()=>{},CV_T.cool+60);tvSound('kaboomin');G.cs.led.forEach(([k,p])=>k<0?(G.tscore[-k-1]-=p):(G.score[k]-=p)); // a bonk takes back what this card had earned
      const lost=G.cs.got1;if(G.cs.li!=null)G.log.splice(G.cs.li,1);mark('bonk',-1,`BONK! by ${G.names[i]}${lost?' (point lost)':''}`);return nextCard()}
    if(m.type=='next'&&T.phase=='end'&&!G.late)nextTurn()};
  function start(){const ids=T.players();if(ids.length<minFor())return;const mode=T.opts.mode,o=dtShuf(ids.map((x,j)=>j));
    const own=T.got(),G=T.G={mode,W:own&&cvImpPairs(own),players:ids,names:ids.map(x=>T.cl[x].name),score:ids.map(()=>0),t:-1};G.deck=dtShuf((G.W||CV_W).map((w,k)=>k));
    if(mode=='teams'){G.teams=netTeams(T,ids);G.tscore=[0,0];const n=Math.max(G.teams[0].length,G.teams[1].length);G.order=[];for(let k=0;k<n;k++)for(const t of [0,1])G.order.push(G.teams[t][k%G.teams[t].length])}
    else G.order=o;
    tvSound('play');nextTurn()}
  function nextTurn(){const G=T.G;G.t++;if(G.t>=G.order.length){T.phase='final';T.clockSet(0);tvSound('big');setTimeout(()=>tvConfetti(T.popL,200),250);return}
    G.giver=G.order[G.t];G.log=[];G.who=null;G.late=0;G.bonk=null;T.phase='ready';T.clockSet(CV_T.ready);const t=G.t;
    T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='ready')play()},CV_T.ready*1000+800)}
  function play(){const G=T.G;T.phase='play';G.end=Date.now()+CV_T.turn*1000;T.clockSet(CV_T.turn);tvSound('play');G.ci=-1;nextCard();const t=G.t;
    T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='play')endTurn()},CV_T.turn*1000+300)}
  function nextCard(){const G=T.G;if(!G.deck.length)G.deck=dtShuf((G.W||CV_W).map((w,k)=>k));G.card=G.deck.pop();G.ci++;G.cs={got1:false,go3:false,led:[],li:null}}
  function pts(p){const G=T.G;if(G.mode=='teams')G.tscore[team(G,G.giver)]+=p;else if(p<0)G.score[G.giver]+=p}
  function mark(k,p,txt){const G=T.G,w=(G.W||CV_W)[G.card];G.log.push({k,p,w:w[0],txt});pts(p);if(k=='skip')tvSound('pass')}
  // points for this card, remembered so a bonk can take them back. Teams: k is -(team+1); everyone mode: the giver and the guesser
  function award(p,by){const G=T.G,cs=G.cs,w=(G.W||CV_W)[G.card];
    if(G.mode=='teams'){const t=team(G,G.giver);G.tscore[t]+=p;cs.led.push([-t-1,p])}else{G.score[G.giver]+=p;G.score[by]+=p;cs.led.push([G.giver,p],[by,p])}
    if(cs.li==null){cs.li=G.log.length;G.log.push({k:'got',p,w:p>1?w[1]:w[0],by})}else{const e=G.log[cs.li];e.p+=p;e.w=w[1];e.by=by}}
  function got(p){const G=T.G;tvSound('score',p*5);
    if(G.mode=='all'){G.who={p};return} // everyone mode: the giver says who got it, and both score
    award(p);if(G.late){G.late=0;return}if(p==1){G.cs.got1=true;return}nextCard()}
  function endTurn(){const G=T.G;if(T.phase!='play')return;T.phase='end';T.clockSet(0);tvSound('ding');G.late=G.who||!G.cs.got1||G.cs.go3?1:0;lateOff()}
  const lateOff=()=>{const t=T.G.t;if(T.G.late)T.later(()=>{if(T.G&&T.G.t==t&&T.phase=='end'&&T.G.late){T.G.late=0;T.G.who=null}},CV_T.late*1000)}; // nobody waits forever for it
  // ---- phones ----
  T.view=id=>{const G=T.G,i=G?G.players.indexOf(id):-1,host=T.host==id;
    if(T.phase=='lobby'){const u=T.lobbyUI(id,[{t:'opt',id:'mode',label:'Play',opts:MODES,val:T.opts.mode}]);const n=T.players().length,mn=minFor();
      u.key='lobby'+T.opts.mode;u.blocks=u.blocks.map(b=>b.a=='start'?{...b,off:n<mn,label:n<mn?`Need ${mn} players to start`:'Start the game'}:b);return{ui:u}}
    if(i<0)return{ui:T.watchUI()};
    if(T.phase=='final'){if(G.mode=='teams'){const my=team(G,i),w=G.tscore[0]==G.tscore[1]?-1:G.tscore[0]>G.tscore[1]?0:1;
        return{ui:{key:'final',head:'Caveman Clues',blocks:[{t:'msg',h:w<0?'It’s a tie!':w==my?'🏆 Your team won!':'The '+TN[w]+' won',p:`${TN[0]} ${G.tscore[0]} · ${TN[1]} ${G.tscore[1]}`}]}}}
      return{ui:T.finalUI(i,G.score)}}
    const hd=`Turn ${G.t+1} of ${G.order.length}`,gn=G.names[G.giver],me=i==G.giver,my=team(G,i),gt=team(G,G.giver);
    if(T.phase=='ready')return{ui:me?{key:'rd'+G.t,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:G.mode=='teams'?`Clues for the ${TN[gt]}`:'Your turn to give clues',h:'Ready?',p:'Only words of ONE syllable. No acting it out!'},{t:'btn',a:'go',label:'Start my turn',gold:1}]}
      :{key:'rdw'+G.t,head:hd,blocks:[{t:'msg',h:`${gn} gives the clues`,p:G.mode=='teams'?(my==gt?'Your team guesses. Shout it out!':'Listen close. Bonk them if they slip!'):'Guess out loud, and bonk any long words!'}]}};
    const w=(G.W||CV_W)[G.card],whoUI=()=>({ui:{key:'who'+G.t+'-'+G.ci,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`+${G.who.p} for you and…`,h:'Who got it?'},{t:'pick',id:'who',go:1,opts:azNames(G.players.map((p,j)=>[j,G.names[j]]).filter(([j])=>j!=G.giver))}]}});
    if(T.phase=='play'){
      if(me&&G.who)return whoUI();
      const cs=G.cs,ck=`${G.t}-${G.ci}-${+cs.got1}${+cs.go3}`;
      if(me&&cs.go3)return{ui:{key:'cv'+ck,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'Going for 3! A bonk now loses your point',h:w[1]},{t:'btn',a:'got3',val:G.ci,label:`✓✓ Got “${w[1]}” (+2 more)`,gold:1},{t:'btn',a:'bank',val:G.ci,label:'Stop here · keep 1 point'}]}};
      if(me&&cs.got1)return{ui:{key:'cv'+ck,buzz:1,head:hd,timer:T.ck,blocks:[{t:'prompt',small:`Yes! “${w[0]}” · +1 point`,h:'Keep it, or go for 3?',p:`The 3-point word is “${w[1]}”. Get it for 2 more points, but a bonk loses your 1`},{t:'btn',a:'go3',val:G.ci,label:`🔥 Go for “${w[1]}”`,gold:1},{t:'btn',a:'bank',val:G.ci,label:'Keep 1 point · next card'}]}};
      if(me)return{ui:{key:'cv'+ck,head:hd,timer:T.ck,blocks:[{t:'prompt',small:'1 point',h:w[0]},{t:'prompt',small:'3 points',h:w[1]},{t:'btn',a:'got1',val:G.ci,label:`✓ Got “${w[0]}” (+1)`,gold:1},{t:'btn',a:'got3',val:G.ci,label:`✓✓ Got “${w[1]}” (+3)`,gold:1},{t:'btn',a:'skip',val:G.ci,label:'Skip (−1)'}]}};
      const see=G.mode=='teams'&&my!=gt,canBonk=G.mode=='all'||my!=gt;
      return{ui:{key:'cvo'+ck+(G.who?'w':''),head:hd,timer:T.ck,blocks:[...(see?[{t:'prompt',small:cs.go3?`${gn} is going for 3 points!`:cs.got1?`${gn} got the 1-point word`:`${gn} is trying to get`,h:cs.go3?w[1]:w[0],p:cs.go3?'Bonk them now and they lose their point':`or for 3 points: ${w[1]}`}]:[{t:'msg',h:G.who?'Got it!':cs.go3?'Keep going! 3 points!':'Guess out loud!',p:`${gn} is giving clues`}]),...(canBonk&&!G.who?[{t:'btn',a:'bonk',val:G.ci,label:cool()?`💥 ${G.bonk.by==i?'You':G.names[G.bonk.by]} got the bonk!`:'🦴 BONK! (a long word)',gold:1,off:cool()}]:[])]}}}
    if(G.late){if(me&&G.who)return whoUI();const cs=G.cs;return{ui:me?{key:'late'+G.t,buzz:1,head:hd,blocks:[{t:'prompt',small:'Time’s up!',h:'Did they get the last one in time?'},...(cs.got1?[]:[{t:'btn',a:'got1',val:G.ci,label:`✓ Got “${w[0]}” (+1)`,gold:1}]),{t:'btn',a:'got3',val:G.ci,label:`✓✓ Got “${w[1]}” (+${cs.got1?2:3})`,gold:1},{t:'btn',a:'late0',label:'No, time ran out'}]}
      :{key:'latew'+G.t,head:hd,blocks:[{t:'msg',h:'Time’s up!',p:`Did somebody get the last word in time? ${gn} is marking it.`}]}}}
    const got=G.log.filter(x=>x.k=='got'),sum=G.log.reduce((a,x)=>a+x.p,0);
    return{ui:{key:'end'+G.t,head:hd,blocks:[{t:'msg',h:'Time’s up!',p:`${gn}’s turn: ${got.length} got, ${sum>=0?'+':''}${sum} point${Math.abs(sum)==1?'':'s'}`},{t:'btn',a:'next',label:G.t<G.order.length-1?'Next turn':'Final scores',gold:1}]}}};
  // ---- the TV ----
  T.draw=()=>{const G=T.G;let h=`<div class="ntitle"><b>Caveman Clues</b><span>${G&&T.phase!='final'?`Turn ${G.t+1} of ${G.order.length} · `:''}Room ${T.room}</span></div>`+T.banner();
    T.layer('bonk',G&&G.bonk&&Date.now()-G.bonk.t<2200?`<div class="cvbonk" data-t="${G.bonk.t}"><span>${CV_CLUB}</span><h1>BONK!</h1><p>${escHtml(G.names[G.bonk.by])} heard a long word</p></div>`:'');
    if(G&&G.bonk&&Date.now()-G.bonk.t<2200)T.later(()=>{},2300);
    if(T.phase=='lobby'){T.paint(h+T.lobbyHtml(`<p class="skm">Playing: <b>${MODES.find(x=>x[0]==T.opts.mode)[1]}</b>${T.opts.mode=='teams'?' (4 or more players)':''}</p>`));return}
    if(T.phase=='final'){if(G.mode=='teams'){const w=G.tscore[0]==G.tscore[1]?-1:G.tscore[0]>G.tscore[1]?0:1;
        h+=`<div class="dtfin"><h1>${w<0?'It’s a tie!':'🏆 The '+TN[w]+' wins!'}</h1>${[0,1].map(t=>`<div class="${t==w?'w':''}"><span style="color:${TC[t]}">●</span><b>${TN[t]}: ${G.teams[t].map(j=>escHtml(G.names[j])).join(', ')}</b><em>${G.tscore[t]}</em></div>`).join('')}<p class="nsmall">${netAgain()}</p></div>`}
      else h+=T.finalHtml(G.names,G.score);T.paint(h);return}
    const gt=team(G,G.giver),col=gt>=0?TC[gt]:'#ffd75e';
    h+=`<div class="cvtop" style="--tc:${col}"><span class="cvman">${CV_MAN}</span><div><small>${T.phase=='ready'?'Up next':'Giving clues'}${gt>=0?' for the '+TN[gt]:''}</small><b>${escHtml(G.names[G.giver])}</b></div>${T.clockHtml()}</div>`;
    h+=`<div class="cvart">${CV_ART}</div>`;
    if(T.phase=='play'&&G.cs&&G.cs.got1)h+=`<div class="cvgo${G.cs.go3?' hot':''}">${G.cs.go3?'🔥 Going for 3 points!':'Got the 1-point word! Keep it, or go for 3?'}</div>`;
    if(T.phase=='ready')h+=`<div class="cvbig">${CV_MAN}</div>`;
    if(T.phase=='ready')h+=`<div class="cvrule"><h1>One-syllable words only!</h1><p>No acting, no “sounds like”, no pointing. Say a longer word and get <b>BONKED</b>.</p><p class="nsmall">${escHtml(G.names[G.giver])} taps Start on their phone.</p></div>`;
    else{h+=`<div class="cvlog">${G.log.map(x=>`<span class="${x.k}">${x.k=='got'?`✓ ${escHtml(x.w)} <em>+${x.p}</em>${x.by!=null?` · ${escHtml(G.names[x.by])}`:''}`:x.k=='bonk'?`💥 ${escHtml(x.txt)} <em>−1</em>`:`⏭ Skipped <em>−1</em>`}</span>`).join('')||`<i>${T.phase=='play'?'Shout out your guesses!':'Nothing this turn'}</i>`}</div>`;
      if(T.phase=='end')h+=`<p class="cvend">Time’s up! ${G.late?`<b>${escHtml(G.names[G.giver])}</b>, was the last word in time?`:'Anyone can tap <b>Next turn</b>.'}</p>`}
    h+=G.mode=='teams'?`<div class="dtsb">${[0,1].map(t=>`<span style="box-shadow:inset 0 -4px 0 ${TC[t]}"><b>${TN[t]}</b> ${G.tscore[t]}</span>`).join('')}</div>`:T.board(G.names,G.score);
    T.paint(h)};
  T.snap=()=>({phase:T.phase,G:T.G,opts:T.opts});
  const st=carry&&carry.state;if(st&&st.G){T.phase=st.phase;T.G=st.G;T.opts=st.opts||T.opts;if(T.phase=='play')endTurn();else if(T.phase=='ready'){T.G.t--;nextTurn()}else if(T.phase=='end')lateOff()}
  T.push(true);return T;
}
/* how it shows up in the Game Night list */
addPartyGame({id:'cave',name:'Caveman Clues',icon:'🦴',min:3,players:'3 or more · teams need 4+',
    blurb:'Give clues using only one-syllable words. Slip up and get bonked!',opts:'Two teams or everyone',
    how:['The clue giver sees a word on their phone (1 point) and a harder one (3 points). Got the 1? Keep it, or go for the 3 for 2 more.','Get people to say it using only words of ONE syllable. No acting it out!','Anyone else who hears a longer word slaps BONK! on their phone: you lose a point and the card.','Teams take turns. With everyone mode, the giver taps who guessed it and you both score.','When time runs out, the giver can still mark a word that was guessed just in time.'],tv:()=>NetCaveTV,phone:()=>netUIPhone('cave'),
    wall:['Draw & guess',3]});
