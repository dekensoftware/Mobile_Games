/* ---------- The game shows: the band, the crowd and the buzzers. Everything is made on the spot from tones and noise, so there are no sound files.
   gsCue(v,vol,x) plays the sound for what just happened in v; gsBedFor(v) names the music that goes under a part of the show, and gsBedSet starts, keeps or stops it ---------- */
let gsA=null;
function gsAudio(){if(D.set.sfx===false)return null;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  if(!gsA||gsA.ctx!=actx){const c=actx,R=c.sampleRate,buf=(sec,f)=>{const b=c.createBuffer(1,Math.ceil(sec*R),R),d=b.getChannelData(0);f(d);return b};
    const out=c.createGain(),cmp=c.createDynamicsCompressor(),rev=c.createConvolver(),wet=c.createGain();cmp.threshold.value=-16;cmp.ratio.value=5;out.connect(cmp).connect(c.destination);
    rev.buffer=buf(1.3,d=>{for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)});wet.gain.value=.22;rev.connect(wet).connect(cmp);
    gsA={ctx:c,out,rev,buf,noise:buf(2,d=>{for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}),clap:null}}
  return gsA}
/* the crowd clapping: hundreds of little hand claps thrown together, thinning out toward the end. Made once */
function gsClapBuf(a){return a.clap=a.clap||a.buf(4.2,d=>{const R=a.ctx.sampleRate,n=d.length;for(let k=0;k<1150;k++){const u=Math.random(),at=(u<.12?u*1.6:Math.pow(Math.random(),1.25))*(n-R*.03)|0,len=R*(.006+Math.random()*.012)|0,vol=(.25+Math.random()*.75)*Math.min(1,at/R*5+.25)*Math.pow(1-at/n,.7),lp=.25+Math.random()*.4;let y=0,z=0;for(let i=0;i<len;i++){const x=Math.random()*2-1;y+=(x-y)*lp;z+=(y-z)*.08;d[at+i]+=(y-z)*vol*Math.exp(-i/len*4)}}})}
/* play f(tools,when): straight away, or if the browser is just waking its sound up, in a moment. If it stays asleep, never (so it doesn't all burst out later) */
function gsPlaySound(f,vol=1,dest){const a=gsAudio();if(!a)return;const t0=performance.now(),run=()=>{try{const g=dest||a.ctx.createGain();if(!dest){g.gain.value=vol;g.connect(a.out);g.connect(a.rev);setTimeout(()=>g.disconnect(),9000)}f(gsTools(a,g),a.ctx.currentTime+.02)}catch(e){}};if(a.ctx.state=='running')run();else a.ctx.resume().then(()=>{if(performance.now()-t0<700)run()}).catch(()=>{})}
const gsHz=m=>440*Math.pow(2,(m-69)/12);
function gsTools(a,out){const c=a.ctx,env=(t,d,v,at=.006)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,at+.02));g.connect(out);return g};
  const Z={
    tone(t,f,d,ty,v,f2,at){const o=c.createOscillator(),g=env(t,d,v,at);o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(g);o.start(t);o.stop(t+d+.05)},
    held(t,f,d,ty,v,f2){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+d-.03);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)},
    nz(t,d,f,v,o={}){const s=c.createBufferSource(),q=c.createBiquadFilter(),g=env(t,d,v,o.at);s.buffer=a.noise;s.loop=true;q.type=o.ty||'bandpass';q.Q.value=o.q||1;q.frequency.setValueAtTime(f,t);if(o.f2)q.frequency.exponentialRampToValueAtTime(o.f2,t+d);s.connect(q).connect(g);s.start(t,Math.random()*1.5);s.stop(t+d+.05)},
    bell(t,f,v=.2,d=.9){Z.tone(t,f,d,'sine',v);Z.tone(t,f*2.01,d*.6,'sine',v*.45);Z.tone(t,f*3.98,d*.25,'sine',v*.25)},
    brass(t,ms,d,v=.07){const q=c.createBiquadFilter(),g=c.createGain();q.type='lowpass';q.Q.value=1.2;q.frequency.setValueAtTime(500,t);q.frequency.linearRampToValueAtTime(3400,t+.05);q.frequency.exponentialRampToValueAtTime(1100,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.025);g.gain.setValueAtTime(v,t+Math.max(.03,d-.06));g.gain.linearRampToValueAtTime(.0001,t+d+.05);q.connect(g).connect(out);ms.forEach(m=>[-6,6].forEach(x=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=gsHz(m);o.detune.value=x;o.connect(q);o.start(t);o.stop(t+d+.08)}))},
    pluck(t,m,v=.16,d=.22){Z.tone(t,gsHz(m),d,'triangle',v);Z.tone(t,gsHz(m+12),d*.4,'square',v*.14)},
    kick(t,v=.5){Z.tone(t,130,.16,'sine',v,45)},snare(t,v=.22){Z.nz(t,.13,1900,v,{q:.6});Z.tone(t,210,.07,'triangle',v*.6,150)},hat(t,v=.07){Z.nz(t,.045,8500,v,{ty:'highpass'})},crash(t,v=.2){Z.nz(t,1.5,5200,v,{ty:'highpass',f2:3000})},
    roll(t,d,v=.15){for(let x=0;x<d;x+=.045)Z.nz(t+x,.055,1500+Math.random()*500,v*(.35+.65*x/d),{q:.7})},
    clap(t,d=2.5,v=.6){const s=c.createBufferSource(),g=c.createGain();s.buffer=gsClapBuf(a);s.playbackRate.value=.94+Math.random()*.12;g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+d*.55);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(g).connect(out);s.start(t,Math.random()*.15);s.stop(t+d+.05)},
    /* a few voices going "ooh", "aww" or "woo": buzzy tones through a filter shaped like a mouth */
    crowd(t,kind,v=.1){const [a1,b1,F1,F2,d]={aww:[1,.72,760,430,1.25],ooh:[.9,1.08,420,520,1],woo:[.8,1.35,480,1050,.9]}[kind],q=c.createBiquadFilter(),g=c.createGain();q.type='bandpass';q.Q.value=2.2;q.frequency.setValueAtTime(F1,t);q.frequency.linearRampToValueAtTime(F2,t+d*.7);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.14);g.gain.setValueAtTime(v,t+d*.5);g.gain.linearRampToValueAtTime(.0001,t+d);q.connect(g).connect(out);
      for(let i=0;i<8;i++){const o=c.createOscillator(),f=[130,165,196,220,262,294,330,392][i]*(.96+Math.random()*.08),s=t+Math.random()*.12;o.type='sawtooth';o.frequency.setValueAtTime(f*a1,s);o.frequency.exponentialRampToValueAtTime(f*b1,t+d);o.connect(q);o.start(s);o.stop(t+d+.05)}},
    whoosh(t,up=1,v=.16,d=.32){Z.nz(t,d,up?400:3200,v,{q:1.4,f2:up?3600:350,at:d*.5})},
    coins(t,n=8,v=.09){for(let i=0;i<n;i++){const x=t+i*.055+Math.random()*.03,f=2100+Math.random()*1500;Z.tone(x,f,.16,'sine',v);Z.tone(x,f*1.52,.1,'sine',v*.5)}}};return Z}

/* each show's opening tune: [beat, notes, beats long]. The band plays them, with drums underneath */
const GS_TUNE={
  quiz:{b:148,t:[[0,[60,64,67],.4],[.5,[60,64,67],.4],[1.5,[62,65,69],.4],[2,[64,67,72],.9],[3,[65,69,74],.4],[3.5,[64,67,72],.4],[4,[62,65,70],.9],[5,[64,68,71],.4],[5.5,[65,69,72],.4],[6,[67,71,74],.4],[6.5,[69,72,76],.4],[7,[71,74,79],.4],[8,[72,76,79,84],2.2]],w:[36,36,41,43,46,40,43,43]},
  wheel:{b:160,t:[[0,[67,71],.4],[.5,[69,72],.4],[1,[71,74],.4],[1.5,[74,79],.9],[2.5,[72,76],.4],[3,[71,74],.9],[4,[69,72],.4],[4.5,[71,74],.4],[5,[72,76],.4],[5.5,[76,81],.9],[6.5,[74,78],.4],[7,[74,78],.4],[7.5,[78,81],.4],[8,[67,71,74,79,83],2.4]],w:[43,43,48,43,45,48,50,50]},
  survey:{b:132,pl:1,t:[[0,[62,66],.5],[.5,[66,69],.25],[.75,[69,74],.25],[1,[71,74],.5],[1.5,[69,74],.5],[2,[66,69],.5],[2.5,[69,74],.25],[2.75,[71,74],.25],[3,[74,78],1],[4,[67,71],.5],[4.5,[71,74],.25],[4.75,[74,79],.25],[5,[73,76],.5],[5.5,[71,76],.5],[6,[69,73],.5],[6.5,[73,76],.5],[7,[74,78],.5],[8,[62,69,74,78],2]],w:[38,45,38,45,43,38,45,45]},
  charts:{b:126,t:[[0,[69,76],.3],[.5,[69,76],.3],[1,[72,79],.3],[1.75,[71,76],.6],[2.5,[67,74],.4],[3,[69,76],.9],[4,[65,72],.3],[4.5,[65,72],.3],[5,[69,76],.3],[5.75,[67,74],.6],[6.5,[71,79],.4],[7,[74,81],.4],[7.5,[76,83],.4],[8,[69,73,76,81],2]],w:[33,33,36,38,41,41,43,40]}};
function gsTheme(Z,t,k){const m=GS_TUNE[k],B=60/m.b;Z.crash(t,.12);m.t.forEach(([b,n,l])=>m.pl&&l<1.5?n.forEach(x=>{Z.pluck(t+b*B,x,.17,.25);Z.pluck(t+b*B,x+12,.06,.15)}):Z.brass(t+b*B,n,l*B,l>1.5?.085:.075));
  m.w.forEach((w,i)=>{Z.tone(t+i*B,gsHz(w),B*.8,'triangle',.3);Z.tone(t+(i+.5)*B,gsHz(w+7),B*.4,'triangle',.16);Z.kick(t+i*B,.35);Z.hat(t+(i+.5)*B,.06);if(i%2)Z.snare(t+i*B,.13)});Z.roll(t+7.5*B,.5*B,.14);Z.crash(t+8*B,.2);Z.kick(t+8*B,.5);Z.tone(t+8*B,gsHz(m.w[0]),1.2,'triangle',.3);Z.clap(t+6.5*B,3.4,.5);Z.crowd(t+8*B,'woo',.06)}
const gsFan=(Z,t,big)=>{const n=big?[[0,[60,64,67],.12],[.14,[60,64,67],.12],[.28,[60,64,67],.12],[.42,[65,69,72],.34],[.8,[67,71,74],.3],[1.12,[72,76,79,84],1.3]]:[[0,[60,64,67],.11],[.13,[64,67,72],.11],[.26,[67,72,76],.55]];n.forEach(([a,m,d])=>Z.brass(t+a,m,d,.085));Z.kick(t,.4);Z.crash(t+(big?1.12:.26),.17);if(big){Z.roll(t+.8,.32,.13);Z.kick(t+1.12,.5)}};
const gsBuzzer=(Z,t,v=.13,d=.6)=>{Z.held(t,118,d,'sawtooth',v*1.15,112);Z.held(t,125,d,'square',v*.7,119);Z.held(t,62,d,'square',v*.6)};
/* the clicks of the wheel, one for every peg that goes by the pointer, timed to match the way the picture slows down */
function gsClicks(Z,t,deg,sec){const bz=(a,b,s)=>3*a*s*(1-s)*(1-s)+3*b*s*s*(1-s)+s*s*s,n=Math.floor(deg/15);let s=0;for(let i=1;i<=n;i++){const y=i*15/deg;while(s<1&&bz(.6,1,s)<y)s+=.004;const x=bz(.12,.1,s)*sec;if(n-i>12&&i%3)continue;Z.nz(t+x,.02,2600,.32,{q:3});Z.tone(t+x,1500,.018,'square',.035,900)}}

function gsCue(v,vol,x={}){const e=v.ev[1],k=v.k,ph=v.ph,who=v.who>=0?v.who:v.cur>=0?v.cur:0;gsPlaySound((Z,t)=>{switch(e){
  case 'intro':if(x.first)return gsTheme(Z,t,k);gsFan(Z,t);Z.clap(t+.2,1.6,.3);return;
  case 'open':Z.whoosh(t,1);Z.bell(t+.22,k=='quiz'?880:740,.09,.5);if(k=='charts'){Z.pluck(t+.25,69);Z.pluck(t+.37,76)}return;
  case 'go':if(k=='survey'&&v.run||k=='wheel'){[0,.16,.32].forEach((d,i)=>Z.held(t+d,i<2?660:1320,i<2?.09:.28,'square',.08));return}Z.held(t,980,.09,'square',.08);Z.held(t+.12,980,.16,'square',.08);return;
  case 'buzz':{const f=[392,523,330,659,440,587,294,784,370,494][who%10];Z.held(t,f,.3,'square',.12);Z.held(t,f*1.5,.3,'sawtooth',.06);Z.kick(t,.3);return}
  case 'right':{if(k=='survey'){Z.bell(t,1568,.24,1.2);Z.bell(t+.02,2093,.12,.9);if(ph=='heard'||ph=='faced'||ph=='stolen')Z.clap(t+.1,1.3,.34);if(ph=='stolen')gsFan(Z,t+.3);return}
      if(k=='charts'){const n=v.at||0;for(let i=0;i<=n;i++)Z.pluck(t+i*.055,64+[0,2,4,7,9,12,14,16][i],.15,.2);Z.bell(t+(n+1)*.055,gsHz(76+n),.2,.9);if(n>4){gsFan(Z,t+.5);Z.crowd(t+.4,'woo',.07)}Z.clap(t+.3,1+n*.22,.2+n*.06);return}
      const big=v.bet||ph=='fshow'||(v.amt||v.val)>=1600;Z.bell(t,988,.2,.35);Z.bell(t+.11,1319,.22,1);Z.coins(t+.2,big?14:7,.05);if(big){gsFan(Z,t+.2);Z.crowd(t+.3,'woo',.08)}Z.clap(t+.15,big?3:1.5,big?.65:.36);return}
  case 'wrong':{if(k=='survey'||v.how=='bust'){gsBuzzer(Z,t,.17,.75);if(v.x>=3||v.how=='bust'||ph=='stolen')Z.crowd(t+.55,'aww',.13);return}gsBuzzer(Z,t,.12,.45);if(v.bet||ph=='fshow'||v.run)Z.crowd(t+.35,'aww',.1);return}
  case 'none':if(k=='charts'){Z.pluck(t,67);Z.pluck(t+.13,66);if(v.how=='near')Z.crowd(t+.15,'ooh',.09);return}if(k=='survey'){Z.roll(t,1.25,.5);return}if(k=='wheel'&&ph=='pass'){if(/^No /.test(v.msg||'')){gsBuzzer(Z,t,.09,.35);Z.crowd(t+.2,'aww',.07)}else{Z.tone(t,900,.75,'sine',.13,240);Z.crowd(t+.3,'aww',.09)}return}[62,59,55].forEach((m,i)=>Z.brass(t+i*.19,[m],i<2?.15:.5,.07));Z.crowd(t+.2,'aww',.1);return;
  case 'bet':for(let i=0;i<12;i++)Z.held(t+i*.055,520+i*95,.05,'square',.07);Z.whoosh(t,1,.2,.7);Z.crash(t+.66,.2);Z.kick(t+.66,.6);Z.brass(t+.66,k=='survey'?[62,66,69,74]:[63,67,70,75],.9,.09);Z.crowd(t+.75,'ooh',.12);Z.clap(t+1,1.6,.35);return;
  case 'cat':Z.tone(t,660,.09,'triangle',.13);Z.tone(t+.09,990,.16,'triangle',.13);return;
  case 'in':if(v.how=='bank'){Z.coins(t,16,.06);Z.bell(t+.5,1568,.14);return}Z.tone(t,1050,.07,'sine',.12);Z.tone(t+.05,1400,.07,'sine',.08);return;
  case 'letter':{const n=ph=='hit'?Math.max(1,(v.t||'').split(v.new).length-1):ph=='bshow'?5:1;for(let i=0;i<n;i++)Z.bell(t+i*(ph=='hit'?.3:.2),1175*(ph=='bshow'?1+i*.06:1),.2,.6);if(ph=='hit'){Z.coins(t+n*.3,4+n*2,.05);Z.clap(t+.2,.8+n*.45,.22+n*.07);if(n>2)Z.crowd(t+n*.3,'woo',.07)}return}
  case 'flip':Z.whoosh(t,0,.1,.14);Z.pluck(t+.06,60+(v.b||[]).filter(Boolean).length*2,.12);return;
  case 'land':Z.bell(t,1047,.18);if(LL_W[v.w]==2500){gsFan(Z,t+.1);Z.clap(t+.2,2.2,.5);Z.crowd(t+.2,'woo',.09)}return;
  case 'bust':if(k=='wheel'){Z.tone(t,520,1.15,'sawtooth',.12,60);Z.tone(t,390,1.15,'square',.05,45);Z.nz(t+1,.6,300,.35,{ty:'lowpass'});Z.kick(t+1,.7);Z.crowd(t+.5,'aww',.15);return}gsBuzzer(Z,t,.15,.8);Z.crowd(t+.5,'aww',.13);return;
  case 'spin':Z.crowd(t+.1,'ooh',.045);return gsClicks(Z,t,x.deg||1200,3.5);
  case 'solve':if(k=='charts'){Z.bell(t,1047,.14);Z.whoosh(t+.1,1,.12);return}if(ph=='won'&&v.who<0)return;{const big=v.bw||v.win>=5000||v.run;gsFan(Z,t,big);Z.coins(t+.3,big?20:9,.05);Z.clap(t+.2,big?4:2.6,.62);Z.crowd(t+(big?1.1:.3),'woo',.1)}return;
  case 'over':gsFan(Z,t,1);Z.coins(t+1.1,22,.05);Z.clap(t+.2,4.1,.75);Z.crowd(t+1.1,'woo',.12);Z.crowd(t+1.9,'woo',.08);[0,.18,.36,.54].forEach((d,i)=>Z.bell(t+1.7+d,gsHz(84+[0,4,7,12][i]),.1,.8))}},vol)}

/* the music underneath: think (something to answer), tense (something to decide), rush (the clock is running) */
const GS_BED={think:{b:104,n:32,s(Z,t,i,B){const p=[57,64,60,64,59,65,62,65,57,64,60,69,56,64,59,62,57,64,60,64,55,62,59,62,53,60,57,60,56,62,59,64][i];Z.pluck(t,p,.13,.2);if(i%4==0)Z.tone(t,gsHz([45,41,45,38,45,43,41,40][i/4]),B*1.6,'triangle',.17);Z.nz(t,.03,i%2?1500:2100,.1,{q:9});if(i%16==14)Z.bell(t,1319,.05,.5)}},
  tense:{b:76,n:8,s(Z,t,i,B){if(i%4==0){Z.kick(t,.42);Z.kick(t+.17,.24)}if(!i)[45,52,57].forEach(m=>Z.tone(t,gsHz(m),B*3.9,'sawtooth',.018,gsHz(m),B*1.6));if(i==4)[46,53,58].forEach(m=>Z.tone(t,gsHz(m),B*3.9,'sawtooth',.018,gsHz(m),B*1.6));Z.nz(t,.03,5200,.03,{q:4})}},
  rush:{b:144,n:32,s(Z,t,i,B,r){const u=Math.min(5,r);Z.tone(t,gsHz([33,33,45,33,33,45,33,45,36,36,48,36,36,48,36,48,31,31,43,31,31,43,31,43,38,38,50,38,40,40,52,52][i]+u),B*.42,'sawtooth',.075);if(i%4==0)Z.kick(t,.36);if(i%4==2)Z.snare(t,.09);Z.hat(t,i%2?.05:.03);if(i%8==0||i%8==3||i%8==6)Z.pluck(t,[69,72,67,74][i>>3]+u,.09,.14)}}};
let gsBed=null;
const gsBedFor=v=>v.k=='quiz'?v.ph=='bet'||v.ph=='fbet'?'tense':v.ph=='fans'||v.ph=='ans'&&v.bet?'think':'':v.k=='wheel'?v.ph=='bpick'||v.ph=='bfix'?'tense':v.ph=='bsolve'?'rush':'':v.k=='survey'?v.ph=='fm'||v.run&&(v.ph=='play'||v.ph=='heard'&&v.x<3)?'rush':v.ph=='steal'?'tense':'':v.ph=='play'&&v.cur>=0&&v.miss[v.cur]?'tense':'';
function gsBedStop(){const b=gsBed;if(!b)return;gsBed=null;clearInterval(b.iv);const c=gsA.ctx,g=b.g.gain;g.cancelScheduledValues(c.currentTime);g.setValueAtTime(g.value,c.currentTime);g.linearRampToValueAtTime(.0001,c.currentTime+.25);setTimeout(()=>b.g.disconnect(),600)}
function gsBedSet(name,vol,chk){if(gsBed&&gsBed.name==name){gsBed.chk=chk;return}gsBedStop();if(!name||!GS_BED[name])return;const a=gsAudio();if(!a||a.ctx.state!='running')return; // asleep: the next screen tries again
  const M=GS_BED[name],g=a.ctx.createGain(),Z=gsTools(a,g),B=60/M.b/(name=='tense'?1:2),b=gsBed={name,g,chk,i:0,r:0,at:a.ctx.currentTime+.35};g.gain.value=vol;g.connect(a.out);
  b.iv=setInterval(()=>{if(gsBed!=b)return;if(D.set.sfx===false||!b.chk())return gsBedStop();const now=a.ctx.currentTime;if(b.at<now)b.at=now+.05;while(b.at<now+.22){try{M.s(Z,b.at,b.i,B,b.r)}catch(e){}b.at+=B;if(++b.i>=M.n){b.i=0;b.r++}}},70)}
const gsTick5=n=>gsPlaySound((Z,t)=>{Z.nz(t,.035,n%2?1700:2300,.4,{q:8});Z.tone(t,n<=3?1100:800,.06,'square',.05)},.8);
