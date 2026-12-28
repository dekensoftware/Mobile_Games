// What nearly every test needs: a copy of the page it can look inside, a place to serve it from, and a phone that's already past the welcome screens.
const fs=require('fs'),os=require('os'),path=require('path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'games-'));process.on('exit',()=>fs.rmSync(dir,{recursive:true,force:true})); // a folder for each run, so tests can run side by side
const HOOK='let netHL=null;';
/* a file name of this run's own */
const tmp=name=>path.join(dir,name);
/* a copy of the page where __e('any code') runs inside it. look:0 skips the pause at the end of a game; more is extra code to put in */
function hook(file,{look,more=''}={}){const s=fs.readFileSync(file,'utf8');if(!s.includes(HOOK))throw Error('no place for the test hook in '+file);const f=tmp('page.html');fs.writeFileSync(f,s.replace(HOOK,()=>HOOK+'window.__e=c=>eval(c);'+(look===0?'window.__netLook=0;':'')+more));return f}
/* serve it; srv.url is where */
async function serve(f){const srv=require('http').createServer((q,r)=>{r.setHeader('Content-Type','text/html; charset=utf-8');r.end(fs.readFileSync(f))}).listen(0,'127.0.0.1');await new Promise(r=>srv.once('listening',r));srv.url=`http://127.0.0.1:${srv.address().port}/`;return srv}
/* for addInitScript: what's saved on a phone that has been here before, unless there's something saved already. o: more settings, and `top` for things outside them */
function firstSave(o={}){if(localStorage.solitaire2)return;const {top,...set}=o;localStorage.setItem('solitaire2',window.name&&window.name[0]=='{'?window.name:JSON.stringify({set:{mode:'k1',sfx:false,hkTut:1,...set},saves:{},wins:{},done:'',at:0,once:{pl:1,pl2:1,wb:1,wr:1,wel:1,gcp:1},daily:{date:'2099-01-01',res:{},shown:{}},...top}))}
module.exports={tmp,hook,serve,firstSave,HOOK};
