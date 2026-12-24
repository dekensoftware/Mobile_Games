/* ---------- Little Monster's trading post. Give a trinket, take a trinket.
   Mole is always there with three. When there's internet, so is the shelf: trinkets other people's monsters left, on any phone anywhere.
   A thing on the shelf says what it is, what kind of monster left it, how old that was, and one of the ready-made greetings. No names, nothing typed by anybody.
   It borrows a mailbox at a room code Game Night never gives out (PETS), so the database rules needed no changes. ---------- */
const PT_SHELF='rooms/PETS/in/shelf',PT_KEEP=40;
function petParse(v){try{const o=JSON.parse(v.j),n=(x,m)=>Number.isInteger(x)&&x>=0&&x<m;return n(o.i,24)&&n(o.s,4)&&n(o.f,3)&&n(o.a,5)&&n(o.d,10000)&&n(o.g,PT_GREET.length)&&o.t>0?o:null}catch(e){return null}}
const petWait=(p,ms=9000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),ms))]);
async function petShelf(){if(navigator.onLine===false)throw new Error('offline');const F=await petWait(netFBLoad()),v=(await petWait(F.get(F.ref(F.db,PT_SHELF)))).val()||{},all=[];
  for(const k in v){const o=petParse(v[k]);if(o)all.push(Object.assign(o,{key:k}));else F.remove(F.ref(F.db,PT_SHELF+'/'+k)).catch(()=>{})}
  all.sort((a,b)=>b.t-a.t);all.splice(PT_KEEP).forEach(o=>F.remove(F.ref(F.db,PT_SHELF+'/'+o.key)).catch(()=>{}));return{F,all}}
/* leave one, take one. Looks again first, in case somebody else just took it */
async function petTake(P,give,it,greet){const F=await petWait(netFBLoad()),at=F.ref(F.db,PT_SHELF+'/'+it.key),still=petParse((await petWait(F.get(at))).val());if(!still||still.i!=it.i)return false;
  const w=F.push(F.ref(F.db,PT_SHELF),{j:JSON.stringify({i:give,s:P.sp,f:P.stage==4?P.form:0,a:P.stage,d:Math.floor(ptAge(P)/24),g:greet,t:Date.now()})});await petWait(Promise.resolve(w));await petWait(F.remove(at));P.mine=[...(P.mine||[]),w.key||(w.path||'').split('/').pop()].filter(Boolean).slice(-20);return petSwap(P,give,it.i)}
/* anything you left that's gone found a home */
function petThanks(P,all){const on=new Set(all.map(o=>o.key)),was=P.mine||[],n=was.filter(k=>!on.has(k)).length;P.mine=was.filter(k=>on.has(k));if(n)P.coins+=n*4;return n}
