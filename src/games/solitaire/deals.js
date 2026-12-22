/* deals */
const piles8=n=>Array.from({length:n},()=>[]);
function blank(mode){
  if(mode=='fc')return{mode,num:0,cells:piles8(4),found:piles8(4),tab:piles8(8)};
  if(mode[0]=='s')return{mode,stock:[],found:piles8(8),tab:piles8(10)};
  return{mode,stock:[],waste:[],found:piles8(4),tab:piles8(7)};
}
function dealKlondike(mode,rnd){
  const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:s*13+r-1,s,r,up:false});
  shuffle(d,rnd);const s=blank(mode);
  for(let i=0;i<7;i++)for(let j=i;j<7;j++){const c=d.pop();c.up=j==i;s.tab[j].push(c)}
  s.stock=d;return s;
}
function dealFreeCell(n){ // the original Microsoft FreeCell deal for game n
  let st=n;const rnd=()=>{st=(st*214013+2531011)%2147483648;return Math.floor(st/65536)};
  const d=[];for(let i=0;i<52;i++)d.push(51-i);
  for(let i=0;i<51;i++){const j=51-rnd()%(52-i);[d[i],d[j]]=[d[j],d[i]]}
  const s=blank('fc');s.num=n;
  d.forEach((c,k)=>{const suit=3-(c&3),r=(c>>2)+1;s.tab[k%8].push({id:suit*13+r-1,s:suit,r,up:true})});
  return s;
}
function dealSpider(mode,rnd){
  const n=+mode.slice(2),ss=[0,1,2,3].slice(0,n),d=[];
  for(let i=0;i<104;i++)d.push({id:i,s:ss[Math.floor(i/13)%n],r:i%13+1,up:false});
  shuffle(d,rnd);const s=blank(mode);
  for(let i=0;i<54;i++)s.tab[i%10].push(d.pop());
  s.tab.forEach(p=>top(p).up=true);s.stock=d;return s;
}
function pickFC(){
  if(done.size>=32000)return 1+Math.random()*32000|0;
  if(done.size<31000){let n;do n=1+Math.random()*32000|0;while(done.has(n));return n}
  const left=[];for(let i=1;i<=32000;i++)if(!done.has(i))left.push(i);return left[Math.random()*left.length|0];
}

