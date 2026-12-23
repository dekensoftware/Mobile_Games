// a stand-in for Firebase shared by every page in the test, through the test runner
const data={};let n=0;const ctxs=[];
module.exports=async(ctx)=>{ctxs.push(ctx);
 await ctx.exposeBinding('__fbw',async({page},op,pth,v)=>{const ks=pth.split('/');let o=data;for(let i=0;i<ks.length-1;i++)o=o[ks[i]]=o[ks[i]]||{};if(op=='update'){o=o[ks[ks.length-1]]=o[ks[ks.length-1]]||{};for(const k in v)o[k]=v[k]&&v[k].__inc!=null?(o[k]||0)+v[k].__inc:v[k];return}if(op=='get'){return o[ks[ks.length-1]]??null}if(op=='push'){const k='k'+String(n++).padStart(8,'0');o=o[ks[ks.length-1]]=o[ks[ks.length-1]]||{};o[k]=v;for(const c of ctxs)for(const p of c.pages())p.evaluate(()=>window.__fbn&&window.__fbn()).catch(()=>{});return k}else if(v==null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=v;
   for(const c of ctxs)for(const p of c.pages())p.evaluate(()=>window.__fbn&&window.__fbn()).catch(()=>{})});
 await ctx.exposeBinding('__fbr',async(_,pth)=>{const o=pth.split('/').reduce((o,k)=>o&&o[k],data);return o===undefined?null:o});
 await ctx.addInitScript(()=>{window.__netForceWeb=1;const subs=[];
  const poll=async()=>{for(const l of subs.slice()){if(l.dead)continue;const o=await window.__fbr(l.path);
    if(l.t=='c'){if(o)for(const k of Object.keys(o).sort())if(!l.seen.has(k)){l.seen.add(k);const v=o[k];l.cb({val:()=>v,ref:{path:l.path+'/'+k}})}}
    else{const s=JSON.stringify(o);if(s!==l.last){l.last=s;l.cb({val:()=>o})}}}};
  window.__fbn=()=>setTimeout(poll,5);setInterval(poll,500);
  const add=(t,r,cb)=>{const l={t,path:r.path,cb,seen:new Set()};subs.push(l);setTimeout(poll,0);return()=>{l.dead=1}};
  window.__netFBStub={db:{},ref:(db,p)=>({path:p}),push:(r,v)=>{const p=window.__fbw('push',r.path,v);p.then(k=>{p.path=r.path+'/'+k});return p},set:(r,v)=>window.__fbw('set',r.path,v),remove:r=>window.__fbw('set',r.path,null),
   onChildAdded:(r,cb)=>add('c',r,cb),update:(r,v)=>window.__fbw('update',r.path,v),increment:n=>({__inc:n}),get:r=>window.__fbw('get',r.path).then(v=>({val:()=>v})),onValue:(r,cb)=>add('v',r,cb),onDisconnect:()=>({remove:()=>Promise.resolve()})}});
 return data};
