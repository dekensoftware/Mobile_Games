{
const SU=['♠','♥','♦','♣'].map(s=>s+'︎'),RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const red=s=>s==1||s==2,top=p=>p[p.length-1],$=id=>document.getElementById(id);
const board=$('board'),els=[],P=[],KEY='solitaire2';
/* Every single-player game adds itself here with addGame({...}) at the bottom of its own file; nothing else has to know about it.
   id, name, cat, svg, help   how it looks in the Games list and what Help says
   modes:{key:[full name, short label]}   the ways to play it (the key is also what saves are filed under, so never change one)
   base:'hearts'              start from another game's answers (Rummy uses the Hearts card table) and change only what differs
   deal(mode,num) daily(mode,{seed,rnd,dn})   make a new game, and today's
   layout() render() head(B) piles(a)   put it on the screen, the title line, where every card is
   tap(e) msgClick(b) hint() alt() again() kick()   touches, buttons, and getting the computer players going
   points() line() pic() mini() close()   how a finished daily scores and what gets shared
   noDaily   there is no daily of this game
   keeps(st)   a finished game worth coming back to (it can be carried on), so opening it doesn't deal a new one
   under:[id, heading, heading]   no place of its own in the Games list: it's in with that game, and these are the headings over that game's modes and this one's
   netHead, endWait           online: it writes its own title line; how long to look at the table before the hand's result (ms)
   undo, solitaire, view, settings, words   what the shared screen should offer
   Anything left out gets the ordinary behavior. */
const GAMES=[],NAMES={},MODES=[],FAM=[],SVGI={},VIEWS=['ms','ng','wd','wg','fr','em','ag','sd','cg','fg','mj','lw','jz','pp','gf','bw','si','pt','ct','gs'],BY_MODE={};
function addGame(g){
  if(g.base)Object.setPrototypeOf(g,GAMES.find(x=>x.id==g.base));
  GAMES.push(g);SVGI[g.id]=g.svg;const ms=Object.entries(g.modes).map(([m,x])=>[m,x[1]]),under=g.under&&FAM.find(f=>f.icon==g.under[0]);
  if(under){under.more=[ms[0][0],...g.under.slice(1)];under.modes.push(...ms)}else FAM.push({cat:g.cat,name:g.name,icon:g.id,modes:ms,fc:!!g.numberedDeals});
  for(const m in g.modes){if(BY_MODE[m])console.error('Two games use the mode '+m);NAMES[m]=g.modes[m][0];MODES.push(m);BY_MODE[m]=g}
}
const dailyModes=()=>MODES.filter(m=>!BY_MODE[m].noDaily);
const gameOf=m=>BY_MODE[m],gm=()=>BY_MODE[S.mode]; // the game a mode belongs to, and the one on screen
const LV={m1:{w:9,h:9,n:10},m2:{w:16,h:16,n:40},m3:{w:16,h:30,n:99}};
const EARLIER='@@EARLIER@@'; // FreeCell deals finished somewhere else before this app; the build fills it in for a private copy
let D={set:{mode:'k1',hints:false,delay:5},saves:{},wins:{},done:'',at:0};
let done=new Set(),slots=[],S,S0,hist=[],moves=0,secs=0,won=false,timer=null,fin=null,drag=null,L={},hintT=null,touched=false;
const isFC=()=>S.mode=='fc',isSP=()=>S.mode[0]=='s',isK=()=>S.mode[0]=='k',isMS=()=>S.mode[0]=='m',isNG=()=>S.mode[0]=='n',isHH=()=>S.mode[0]=='h',isSPD=()=>S.mode=='hs',isOH=()=>S.mode=='ho',isBS=()=>S.mode=='hb',isRU=()=>['hr','hq','h5','h6'].includes(S.mode),isCA=()=>S.mode=='hk'||S.mode=='hn',isSM=()=>S.mode=='hm'||S.mode=='hj',isPK=()=>S.mode[0]=='p',isDO=()=>S.mode[0]=='d',isWD=()=>S.mode[0]=='w',isWG=()=>S.mode[0]=='g',isSol=()=>isK()||isFC()||isSP();
/* compact saved positions: one character per card, so the whole undo history fits in the save */
const encC=c=>String.fromCharCode(256+((c.id*2+(c.up?1:0))*4+c.s)),decC=ch=>{const v=ch.charCodeAt(0)-256,id=v>>3;return{id,s:v&3,r:id%13+1,up:!!(v>>2&1)}};
const encS=st=>JSON.stringify(st,(k,v)=>Array.isArray(v)&&(!v.length||(v[0]&&v[0].id!==undefined))?'~'+v.map(encC).join(''):v);
const decS=str=>JSON.parse(str,(k,v)=>typeof v=='string'&&v[0]=='~'?[...v.slice(1)].map(decC):v);

function ranges(set){
  const a=[...set].sort((x,y)=>x-y),out=[];
  for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]==a[j]+1)j++;out.push(i==j?''+a[i]:a[i]+'-'+a[j]);i=j+1}
  return out.join(', ');
}
function parseRanges(str){
  const s=new Set();
  String(str||'').split(',').forEach(x=>{const m=x.trim().match(/^(\d+)(?:-(\d+))?$/);if(m)for(let i=+m[1];i<=+(m[2]||m[1])&&i<=32000;i++)s.add(i)});
  return s;
}
function shuffle(d,rnd=Math.random){for(let i=d.length-1;i>0;i--){const j=rnd()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}return d}

