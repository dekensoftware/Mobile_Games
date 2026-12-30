// a stand-in for Firebase shared by every page in the test, through the test runner
const data={};let n=0;const ctxs=[];
module.exports=async(ctx)=>{ctxs.push(ctx);
 await ctx.exposeBinding('__fbw',async({page},op,pth,v)=>{const ks=pth.split('/');let o=data;for(let i=0;i<ks.length-1;i++)o=o[ks[i]]=o[ks[i]]||{};if(op=='update'){o=o[ks[ks.length-1]]=o[ks[ks.length-1]]||{};for(const k in v)o[k]=v[k]&&v[k].__inc!=null?(o[k]||0)+v[k].__inc:v[k];return}if(op=='get'){return o[ks[ks.length-1]]??null}if(op=='push'){const k='k'+String(n++).padStart(8,'0');o=o[ks[ks.length-1]]=o[ks[ks.length-1]]||{};o[k]=v;for(const c of ctxs)for(const p of c.pages())p.evaluate(()=>window.__fbn&&window.__fbn()).catch(()=>{});return k}else if(v==null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=v;
   for(const c of ctxs)for(const p of c.pages())p.evaluate(()=>window.__fbn&&window.__fbn()).catch(()=>{})});
 await ctx.exposeBinding('__fbr',async(_,pth)=>{const o=pth.split('/').reduce((o,k)=>o&&o[k],data);return o===undefined?null:o});
 await ctx.addInitScript(()=>{window.__netForceWeb=1;const subs=[];let off=0,gone=[],wait=[];const live=()=>off?new Promise(r=>wait.push(r)):Promise.resolve(),W=(...a)=>live().then(()=>window.__fbw(...a));
  // the connection drops: nothing goes out or comes in, and whatever onDisconnect was asked for happens, once. back() brings it back
  window.__fbDrop={drop(){off=1;const g=gone;gone=[];g.forEach(p=>window.__fbw('set',p,null));subs.forEach(l=>l.path=='.info/connected'&&l.cb({val:()=>false}))},back(){off=0;wait.splice(0).forEach(r=>r());subs.forEach(l=>l.path=='.info/connected'&&!l.dead&&l.cb({val:()=>true}));setTimeout(poll,5)},redo:0};
  const poll=async()=>{if(off)return;for(const l of subs.slice()){if(l.dead||l.t=='i')continue;const o=await window.__fbr(l.path);
    if(l.t=='c'){if(o)for(const k of Object.keys(o).sort())if(!l.seen.has(k)){l.seen.add(k);const v=o[k];l.cb({val:()=>v,ref:{path:l.path+'/'+k}})}}
    else{const s=JSON.stringify(o);if(s!==l.last){l.last=s;l.cb({val:()=>o})}}}};
  window.__fbn=()=>setTimeout(poll,5);setInterval(poll,500);
  const add=(t,r,cb)=>{const l={t,path:r.path,cb,seen:new Set()};subs.push(l);setTimeout(poll,0);return()=>{l.dead=1}};
  window.__netFBStub={db:{},ref:(db,p)=>({path:p}),push:(r,v)=>{const p=W('push',r.path,v);p.then(k=>{p.path=r.path+'/'+k});return p},set:(r,v)=>W('set',r.path,v),remove:r=>W('set',r.path,null),
   onChildAdded:(r,cb)=>add('c',r,cb),update:(r,v)=>W('update',r.path,v),increment:n=>({__inc:n}),get:r=>W('get',r.path).then(v=>({val:()=>v})),onValue:(r,cb)=>{if(r.path!='.info/connected')return add('v',r,cb);const l={t:'i',path:r.path,cb,seen:new Set()};subs.push(l);setTimeout(()=>cb({val:()=>!off}),0);return()=>{l.dead=1}},goOffline(){window.__fbDrop.redo++},goOnline(){},onDisconnect:r=>({remove:()=>{if(!gone.includes(r.path))gone.push(r.path);return Promise.resolve()}})}});
 return data};
