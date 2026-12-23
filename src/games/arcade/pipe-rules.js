/* ---------- Pipe Panic: the rules, with no drawing (tests/arcade.js plays it). Pipe sides are bits: 1 up, 2 right, 4 down, 8 left ---------- */
const PP_W=7,PP_H=9,PP_T={v1:4.4,v2:3.3,v3:2.4},PP_HEAD={v1:22,v2:16,v3:11},PP_OPP={1:4,2:8,4:1,8:2},PP_KIND=[5,10,3,6,12,9,15];
const ppNb=(k,b)=>{const x=k%PP_W,y=k/PP_W|0;return b==1?(y?k-PP_W:-1):b==4?(y<PP_H-1?k+PP_W:-1):b==2?(x<PP_W-1?k+1:-1):x?k-1:-1},ppOut=(m,i)=>m==15?PP_OPP[i]:m&~i;
function ppDeal(G,rnd=Math.random){if(!G.bag.length)G.bag=shuffle([...PP_KIND,...PP_KIND],rnd);return G.bag.pop()}
const ppNeed=lv=>lv<5?7+lv*2:Math.min(22,5+lv),ppSlow=G=>Math.max(.8,PP_T[G.mode]*Math.pow(.92,G.lv-1));
function ppLevel(G,lv,rnd=Math.random){const pick=n=>Math.floor(rnd()*n);
  for(let t=0;;t++){const c=[...Array(PP_W*PP_H)].map(()=>({m:0,t:'',w:0}));const sx=1+pick(PP_W-2),sy=1+pick(PP_H-2),s=sy*PP_W+sx,dirs=[1,2,4,8].filter(b=>{const n=ppNb(s,b);return n>=0&&ppNb(n,b)>=0}),d=dirs[pick(dirs.length)];if(!d)continue;c[s]={m:d,t:'start',w:0};const first=ppNb(s,d);let end=-1,ein=0;
    if(lv>=5){for(let q=0;q<60;q++){const k=pick(PP_W*PP_H),b=[1,2,4,8][pick(4)],n=ppNb(k,b);if(k==s||k==first||n<0||n==s||n==first||Math.abs(k%PP_W-sx)+Math.abs((k/PP_W|0)-sy)<5)continue;end=k;ein=b;break}if(end<0)continue;c[end]={m:ein,t:'end',w:0}}
    const keep=new Set([s,first,end,end>=0?ppNb(end,ein):-1]);let n=lv<2?0:Math.min(8,lv-1);while(n){const k=pick(PP_W*PP_H);if(keep.has(k)||c[k].t)continue;c[k].t='block';n--}
    if(lv>=3){let n=Math.min(2,1+(lv>6?1:0)),q=0;while(n&&q++<80){const k=pick(PP_W*PP_H),m=pick(2)?5:10;if(keep.has(k)||c[k].t||[1,2,4,8].some(b=>m&b&&(ppNb(k,b)<0||c[ppNb(k,b)].t)))continue;c[k]={m,t:'tank',w:0};n--}}
    // is there room to get where it has to go?
    const see=new Set([first]),q=[first];while(q.length){const k=q.pop();for(const b of [1,2,4,8]){const j=ppNb(k,b);if(j>=0&&!see.has(j)&&!c[j].t){see.add(j);q.push(j)}}}
    if(t<60&&(see.size<ppNeed(lv)+12||end>=0&&!see.has(ppNb(end,ein))))continue;
    return Object.assign(G,{lv,c,s,end,need:ppNeed(lv),wait:Math.max(5,PP_HEAD[G.mode]-(lv-1)*.6),at:s,inn:0,p:0,n:0,x2:0,pts:0,lock:0,fast:false,bag:[],next:[],ev:[],out:'',t:0,duck:0,rs:0}),G.next=[0,0,0,0,0].map(()=>ppDeal(G,rnd)),G}}
const ppFree=(G,k)=>{const c=G.c[k];return !G.out&&!c.t&&!c.w&&!(G.at==k)};
function ppPut(G,k,rnd=Math.random){if(!ppFree(G,k)||G.lock>0)return false;const c=G.c[k],old=c.m;c.m=G.next.shift();G.next.push(ppDeal(G,rnd));if(old){G.pts-=25;G.lock=.45}G.ev.push(['put',k,!!old]);return true}
function ppEnd(G,why){G.out=G.n>=G.need&&(G.end<0||G.end==G.at)?'clear':why;G.ev.push([G.out=='clear'?'clear':'spill',G.at])}
function ppStep(G,dt){if(G.out)return;G.t+=dt;if(G.lock>0)G.lock-=dt;if(G.fast)dt*=9;if(G.wait>0){G.wait-=dt;if(G.wait>0)return;G.wait=0;G.ev.push(['go'])}
  while(dt>0&&!G.out){const c=G.c[G.at],T=ppSlow(G)*(c.t=='tank'?2.6:c.t=='start'?.6:1),r=(1-G.p)*T;if(dt<r){G.p+=dt/T;return}dt-=r;
    if(c.t=='end'){G.p=1;return ppEnd(G,'short')}
    const o=G.inn?ppOut(c.m,G.inn):c.m;c.w|=G.inn|o;if(c.t!='start'){G.n++;const v=(c.t=='tank'?150:G.n>G.need?100:50)*(G.fast?2:1);G.pts+=v;if(c.m==15&&c.w==15){G.x2++;G.pts+=300;G.ev.push(['cross',G.at])}else G.ev.push(['wet',G.at,G.n])}
    const j=ppNb(G.at,o),i=PP_OPP[o],d=j>=0?G.c[j]:null;G.leak=o;if(!d||d.t=='block'||!(d.m&i)||d.w&i||d.t=='start'){G.p=1;return ppEnd(G,'spill')}
    G.at=j;G.inn=i;G.p=0;if(d.t=='end')G.ev.push(['drain',j])}}
/* where the pipe laid so far ends: the next square water would reach that has nothing useful in it */
function ppTip(G){let k=G.at,i=G.inn;const see=new Set();for(let n=0;n<200;n++){const c=G.c[k];if(c.t=='end')return{k,i,done:1};const o=i?ppOut(c.m,i):c.m;const j=ppNb(k,o);see.add(k+'/'+(i||o));if(j<0)return null;const e=PP_OPP[o],d=G.c[j];if(d.t=='block'||d.t=='start')return null;if(!(d.m&e)||d.w&e)return d.t||d.w?null:{k:j,i:e,left:n};if(see.has(j+'/'+e))return null;k=j;i=e}return null}
