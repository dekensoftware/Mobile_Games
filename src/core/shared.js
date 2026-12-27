/* ---------- Small things that several games use. A game's own names start with its prefix (tools/names.py); these belong to everybody ---------- */
/* random numbers that come out the same every time for the same seed: numbered deals, and dailies that are alike for everybody */
function prng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* text that goes into html */
const escHtml=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* lists people choose from go in alphabetical order. azWords: plain words; azNames: [value, words] pairs, as the phones' lists take them */
const azCmp=(a,b)=>String(a).localeCompare(String(b),undefined,{sensitivity:'base',numeric:true}),azWords=l=>[...l].sort(azCmp),azNames=l=>[...l].sort((a,b)=>azCmp(a[1],b[1]));
/* playing cards: who sits where, how high a card is, and sorting a hand (clubs, diamonds, spades, hearts in every game) */
const SEAT=['You','West','North','East'],SORD=[2,3,1,0],hv=c=>c.r==1?14:c.r;
const hsort=h=>h.sort((a,b)=>SORD[a.s]-SORD[b.s]||hv(a)-hv(b));
/* what each computer player is like */
function pickPersonas(st,list){const R_=st.seed!=null?prng(st.seed+91):Math.random,a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R_()*(i+1));[a[i],a[j]]=[a[j],a[i]]}st.persona=[null,...a]}
/* netHL: set while a Game Night table runs these rules for several people (see NetEngTV): timers go to the table, and any seat can be a person */
let netHL=null;const netHum=p=>netHL?netHL.hum(p):p==0;
// a move made on a phone at a Game Night table goes to the table instead of being played here
function netAct(fn,args){const enc=v=>v&&typeof v=='object'?(Array.isArray(v)?v.map(enc):'id' in v&&'s' in v&&'r' in v?{cid:v.id}:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,enc(x)]))):v;
  if(S&&S.net){S.sel=[];netCardsSend({type:'act',fn,args:args.map(enc)})}}
/* pennies, and the last bet somebody liked */
const money=c=>c>=100?`$${(c/100).toFixed(2)}`:`${c}¢`;
const capTxt=c=>c===Infinity?'no limit':money(c);
const lastAmt=(k,d)=>{const v=D.lastAmt&&D.lastAmt[k];return v>0?v:d};const keepAmt=(k,v)=>{D.lastAmt=D.lastAmt||{};D.lastAmt[k]=v};
/* the page’s one sound maker, and coins clinking */
let actx=null;
function clink(n=1){if(netHL)return;
  if(D.set.sfx===false)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state=='suspended')actx.resume()}catch(e){return}
  for(let i=0;i<Math.min(n,8);i++){const t=actx.currentTime+i*.07+Math.random()*.03;
    [1550+Math.random()*600,3400+Math.random()*650].forEach((f,k)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(k?.05:.12,t);g.gain.exponentialRampToValueAtTime(.0005,t+(k?.08:.18));o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.2)})}
}
