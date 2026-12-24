/* ---------- Little Monster: the rules, with no screens in here (tests/pet.js raises a few hundred).
   It lives in real time. Nothing runs while the app is closed; petCatch works out what happened since last time, five minutes at a stretch.
   Four needs from 0 to 100: food, fun, rest and clean. It sleeps at night by the clock on the phone. It never dies: leave it hungry long enough and it goes to stay with Grandma until you say sorry.
   What it grows into depends on its egg (4 kinds) and on what you fed it and played with it (strong, smart or silly). Good care on top of that earns a gold star. ---------- */
const PT_H=3600e3,PT_STEP=300e3,PT_AGE=[0,0,2,24,72,240]; // hours old for: egg, baby, kid, teen, grown, ready to see the world
const PT_SP=['Fuzz','Scale','Goo','Feather'],PT_LEAN=['strong','smart','silly'],PT_FORM=[['Grizzlump','Owlbeard','Boogaloof'],['Stompadon','Professaur','Jesterdile'],['Boulderblob','Thinkblot','Gigglegoo'],['Thunderchick','Hootsworth','Flamingle']],PT_STAGE=['Egg','Baby','Kid','Teenager','Grown-up'];
const PT_FOOD={porridge:['🥣','Porridge',0,22,0,-1],drum:['🍗','Drumstick',3,30,3,0],carrot:['🥕','Carrots',3,26,2,1],cake:['🍰','Cake',5,20,14,2]}; // picture, name, price, food, fun, which way it leans
const PT_SETS=[['Beach',[['🐚','Seashell'],['🦀','Wind-up crab'],['⚓','Tiny anchor'],['🐡','Grumpy puffer'],['🕶️','Lost sunglasses'],['🍾','Message in a bottle']]],['Woods',[['🌰','Lucky acorn'],['🍄','Spotted mushroom'],['🦉','Carved owl'],['🍁','Red leaf'],['🐌','Racing snail'],['🗝️','Rusty key']]],['Attic',[['📻','Old radio'],['🧸','Teddy bear'],['🕰️','Stopped clock'],['📼','Mystery tape'],['🧦','Odd sock'],['🔔','Brass bell']]],['Space',[['🌙','Slice of moon'],['☄️','Warm comet'],['🚀','Toy rocket'],['🛸','Dented saucer'],['👾','Arcade alien'],['🔭','Telescope']]]];
const PT_TR=PT_SETS.flatMap((s,k)=>s[1].map(x=>[x[0],x[1],k])),PT_HAT=[['','None',0],['🎀','Bow',25],['🧢','Ball cap',25],['🎩','Top hat',40],['🎓','Graduation cap',40],['🎧','Headphones',50],['👒','Sun hat',50],['👑','Crown',90]],PT_ROOM=[['Meadow',0],['Beach',40],['Woods',40],['Attic',40],['Space',60],['Dance floor',80]];
const PT_GREET=['Take good care of it!','This one’s lucky.','Mine kept trying to eat it.','I had two.','Found it under the porch.','Happy hunting!','It makes a noise. Sorry.','From my monster to yours.'];
const ptC=x=>Math.max(0,Math.min(100,x)),ptNight=t=>{const h=new Date(t).getHours();return h>=21||h<7},ptAge=P=>P.stage?(P.t-P.born)/PT_H:0,ptLean=P=>P.lean.indexOf(Math.max(...P.lean)),ptForm=P=>PT_FORM[P.sp][ptLean(P)];
const ptKind=P=>P.stage==4?PT_FORM[P.sp][P.form]:P.stage?`${PT_SP[P.sp]} ${PT_STAGE[P.stage].toLowerCase()}`:'Egg';
function petEgg(sp,nm,now,old,R=Math.random){const o=old||{};return{v:1,seed:Math.floor(R()*1e9),home:o.home!=null?o.home:Math.floor(R()*4),gen:(o.gen||0)+1,sp,nm,stage:0,laid:now,born:now,t:now,rub:0,food:70,fun:60,rest:100,clean:100,poo:[],gut:0,sick:0,lean:[0,0,0],care:0,careN:0,form:0,star:0,asleep:0,up:0,hungry:0,gone:0,walk:null,hat:0,room:o.room||0,
  coins:o.coins!=null?o.coins:15,bag:o.bag||{},hats:o.hats||[0],rooms:o.rooms||[0],sets:o.sets||[],book:o.book||{},left:o.left||[],swaps:o.swaps||0,ped:o.ped||null}}
/* time goes by. Gives back what's worth telling: hatch, grow, sick, gone, home (from a walk), poo */
function petCatch(P,now,R=Math.random){const ev=[];if(now<P.t){P.t=now;return ev}if(now-P.t>5*24*PT_H&&P.stage)P.born+=now-P.t-5*24*PT_H,P.t=now-5*24*PT_H; // past five days away, time stands still
  if(!P.stage){P.t=now;if(now-P.laid+P.rub*4000>=180e3){P.stage=1;P.born=now;ev.push(['hatch'])}return ev}
  while(now-P.t>=1000){const dt=Math.min(PT_STEP,now-P.t),h=dt/PT_H;P.t+=dt;if(P.gone)continue;const night=ptNight(P.t),poked=P.t<P.up;
    if(P.walk&&P.t>=P.walk){P.walk=null;ev.push(['home',petFind(P,R)])}
    if(P.asleep){P.rest=ptC(P.rest+h*11);if(P.rest>=100&&!night||!night&&P.rest>55&&P.asleep==2){P.asleep=0}}else{P.rest=ptC(P.rest-h*5);if(!P.walk&&!poked&&(night||P.rest<3))P.asleep=night?2:1}
    const k=P.asleep?.25:1;P.food=ptC(P.food-h*5.2*k);P.fun=ptC(P.fun-h*(P.sick?10:5.5)*k);P.clean=ptC(P.clean-h*k*(2.2+P.poo.length*2));
    if(P.gut>0&&!P.asleep){P.gut-=h;if(P.gut<=0){P.gut=0;if(P.poo.length<5){P.poo.push(Math.round(R()*100)/100);ev.push(['poo'])}}}
    if(!P.sick&&P.stage&&R()<h*k*((P.clean<15?.12:0)+(P.poo.length>2?.08:0)+(P.food<=0?.06:0))){P.sick=2;ev.push(['sick'])}
    P.hungry=P.food<=0?P.hungry+h:Math.max(0,P.hungry-h*3);if(P.hungry>30){P.gone=1;P.asleep=0;P.walk=null;ev.push(['gone']);continue}
    if(!P.asleep){P.care+=(P.food+P.fun+P.rest+P.clean)/4*h*(P.sick?.6:1);P.careN+=h}
    const a=ptAge(P);while(P.stage<4&&a>=PT_AGE[P.stage+1]){P.stage++;if(P.stage==4){P.form=ptLean(P);P.star=petCare(P)>=68?1:0;const b=P.book[P.sp+''+P.form]=P.book[P.sp+''+P.form]||{n:0,s:0};b.n++;b.s|=P.star}ev.push(['grow',P.stage])}}
  return ev}
const petCare=P=>P.careN?P.care/P.careN:70;
function petFind(P,R=Math.random){const s=R()<.7?P.home:(P.home+1+Math.floor(R()*3))%4,i=s*6+Math.floor(R()*6);P.bag[i]=(P.bag[i]||0)+1;P.fun=ptC(P.fun+12);P.lean[Math.floor(R()*3)]+=.5;return i}
/* why it won't, or '' when it will */
function petNo(P,a){if(!P.stage)return 'It’s still an egg';if(P.gone)return `${P.nm} is at Grandma’s`;if(P.walk&&a!='shop')return `${P.nm} is out for a walk`;if(P.asleep&&!['bed','clean','med'].includes(a))return `Shh. ${P.nm} is asleep`;
  if(a=='feed'&&P.food>92)return `${P.nm} is stuffed`;if(a=='med'&&!P.sick)return `${P.nm} feels fine`;if((a=='play'||a=='walk')&&P.sick)return `${P.nm} is too sick for that`;if((a=='play'||a=='walk')&&P.rest<10)return `${P.nm} is too tired`;if((a=='play'||a=='walk')&&P.food<6)return `${P.nm} is too hungry`;if(a=='walk'&&P.stage<2)return 'Babies are too little to go out alone';return ''}
function petDo(P,a,v,now){if(a=='rub'){if(!P.stage)P.rub++;return true}if(a=='sorry'){if(!P.gone)return false;Object.assign(P,{gone:0,hungry:0,food:50,fun:45,rest:80,clean:90,poo:[],sick:0,care:P.care*.85,t:now});return true}if(petNo(P,a))return false;
  if(a=='feed'){const f=PT_FOOD[v];if(!f||P.coins<f[2])return false;P.coins-=f[2];P.food=ptC(P.food+f[3]);P.fun=ptC(P.fun+f[4]);if(f[5]>=0)P.lean[f[5]]+=1;if(!P.gut)P.gut=1.5;if(v=='cake')P.clean=ptC(P.clean-6);return true}
  if(a=='clean'){const n=P.poo.length;P.poo=[];P.clean=100;return n||true}if(a=='med'){P.sick--;P.fun=ptC(P.fun-5);return true}
  if(a=='bed'){if(P.asleep){P.asleep=0;P.up=now+10*60e3;P.fun=ptC(P.fun-(P.rest<50?8:0))}else P.asleep=1;return true}
  if(a=='pet'){if(now-(P.pat||0)<4000)return false;P.pat=now;P.fun=ptC(P.fun+2);return true}
  if(a=='walk'){P.rest=ptC(P.rest-14);P.food=ptC(P.food-5);P.walk=now+(v||15)*60e3;return true}return false}
/* a game is over: which one (0 catch, 1 echo, 2 bubbles) and how well it went, 0 to 1 */
function petPlayed(P,g,q){const c=2+Math.round(q*8);P.coins+=c;P.fun=ptC(P.fun+16+q*16);P.rest=ptC(P.rest-7);P.food=ptC(P.food-3);P.lean[g]+=.7+q*.8;return c}
function petBuy(P,k,i){const L=k=='hat'?PT_HAT:PT_ROOM,own=k=='hat'?P.hats:P.rooms,pr=L[i]&&L[i][k=='hat'?2:1];if(!L[i])return false;if(!own.includes(i)){if(P.coins<pr)return false;P.coins-=pr;own.push(i)}P[k]=i;return true}
/* finished a set of six? 60 coins, once for each set */
function petSets(P){const w=[];PT_SETS.forEach((s,k)=>{if(!P.sets.includes(k)&&s[1].every((_,i)=>P.bag[k*6+i]>0)){P.sets.push(k);P.coins+=60;w.push(k)}});return w}
const petReady=P=>P.stage==4&&ptAge(P)>=PT_AGE[5]&&!P.gone;
/* Mole, who has a few things to swap every day, with or without the internet */
function petMole(P,day){let h=P.seed;for(const c of day)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=()=>(h=(Math.imul(h,1664525)+1013904223)>>>0)/4294967296,o=[];if(!P.ped||P.ped.d!=day)P.ped={d:day,got:[]};while(o.length<3){const i=Math.floor(r()*24);if(!o.includes(i))o.push(i)}return o.map((i,k)=>({i,k})).filter(x=>!P.ped.got.includes(x.k))}
const petSpare=P=>Object.keys(P.bag).filter(i=>P.bag[i]>0).map(Number).sort((a,b)=>a-b);
/* give one, get one */
function petSwap(P,give,get){if(!(P.bag[give]>0)||!PT_TR[get])return false;P.bag[give]--;if(!P.bag[give])delete P.bag[give];P.bag[get]=(P.bag[get]||0)+1;P.swaps++;return true}
