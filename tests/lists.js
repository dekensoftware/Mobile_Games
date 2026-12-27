// Doodle Telephone's phone with groups of all sizes: the names of who drew it fit without overlapping, and the names and the word wall are in alphabetical order.   node tests/lists.js page.html [folder for pictures]
const {hook,firstSave}=require('./page');const {chromium}=require('./browser');const [,,file,out]=process.argv;
const N=['Me','Renée','Christopher','Audrey','Aaron','Grandma Jo','Uncle Steve','Sabrina','amanda','Gina','Vivianna','Landon','Isaac','McCord','Madeline','Carisa','Mike','zoe'];
(async()=>{const b=await chromium.launch(),f=hook(file);let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log((v?'ok   ':'FAIL ')+n+(v?'':' '+x))};
 for(const [w,h] of [[360,600],[390,844]]){const p=await(await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true})).newPage();p.on('pageerror',e=>ok('no errors',0,e.message));await p.addInitScript(firstSave);await p.goto('file://'+f);await p.waitForTimeout(400);const e=c=>p.evaluate(c=>__e(c),c);
  for(const n of [3,6,9,10,18]){ // a real table deals the views; one phone shows them
   await e(`(()=>{document.getElementById('tt')?.remove();const R=document.createElement('div');R.id='tt';R.style.cssText='position:fixed;inset:0;z-index:9999;background:#234';document.body.appendChild(R);
     const S=document.createElement('div'),T=window.TV=NetDrawTV(S,{send(){},close(){}},{room:'ABCD',host:'p0',cl:{}}),N=${JSON.stringify(N)};for(let j=0;j<${n};j++)T.cl['p'+j]={name:N[j],last:Date.now()+1e6};T.host='p0';T.handle({from:'p0',type:'start'});
     window.PH=NetDrawPhone(R,{send(){},close(){}},'p0',()=>'Me','ABCD');T.G.k=1;PH0=0;return 0})()`.replace('PH0=0;',''));
   await e(`(()=>{const v=TV.view('p0');v.k=1;PH.tr.on(v);return 0})()`);await p.waitForTimeout(120);
   const r=await p.evaluate(()=>{const o=document.querySelector('#tt .nph'),B=[...o.querySelectorAll('[data-who]')],q=B.map(x=>x.getBoundingClientRect()),s=o.querySelector('select'),l=s?[...s.options].slice(1).map(x=>x.textContent):B.map(x=>x.textContent);let hit=0;q.forEach((a,i)=>q.forEach((c,k)=>{if(k>i&&a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)hit++}));
     const c=(a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'});return{n:l.length,az:l.join()==[...l].sort(c).join(),hit,cut:B.filter(x=>x.scrollWidth>x.clientWidth+1).length,end:o.querySelector('[data-a=gsend]').getBoundingClientRect().bottom,h:innerHeight}});
   ok(`${w} wide, ${n} people`,r.n==n-1&&r.az&&!r.hit&&!r.cut&&r.end<=r.h,JSON.stringify(r));if(out)await p.screenshot({path:`${out}/who-${w}-${n}.png`});
   if(n==18){const s=p.locator('#tt select');await s.selectOption({label:'Gina'});ok('choosing from the list',await s.evaluate(x=>x.selectedOptions[0].textContent)=='Gina')}}
  await e(`(()=>{const v=TV.view('p0');v.k=6;const w=azWords(DTW.slice(0,36));v.task={kind:'wall',img:'',words:w};PH.tr.on(v);return 0})()`);await p.waitForTimeout(120);
  const l=await p.locator('#tt .dtwall button').allTextContents();ok('the word wall',l.length==36&&l.join()==[...l].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})).join(),l.join());if(out)await p.screenshot({path:`${out}/wall-${w}.png`})}
 await b.close();process.exitCode=bad?1:0})();
