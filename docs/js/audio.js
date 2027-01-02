// recorded voice, sound effects and music
(function(){
const VO={es:{alex:'Alex',dora:'Dora'},en:{'en-alex':'Alex','en-dora':'Dora',michael:'Michael',bella:'Bella',heart:'Hannah'}},NM={';':'semi','.':'dot',' ':'space'};
const A=window.KQA={VO,voice:'es-alex',music:true,quiet:false,said:[]};
A.key=c=>NM[c]||c.toLowerCase();A.word=w=>'w-'+w.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');A.theme=n=>'t-'+n.toLowerCase().replace(/[^a-z]+/g,'-');
const clips={};const clip=k=>{const d=window.KQV?.[A.voice]?.[k],u=A.voice+k;if(!d)return null;if(!clips[u]){const a=new Audio('data:audio/mpeg;base64,'+d);a.preload='auto';clips[u]=a}return clips[u]};
let now=null,turn=0;
A.say=(...ks)=>{ks=ks.filter(Boolean);A.said=ks.slice();const t=++turn;if(now){now.pause();now.onended=null}const next=()=>{if(t!==turn||!ks.length||A.quiet)return;now=clip(ks.shift());if(!now)return next();now.currentTime=0;now.playbackRate=.86;/* a little slower, same pitch */now.onended=next;now.play().catch(()=>{})};next()};
A.load=()=>new Promise(r=>{const v=A.voice;if(window.KQV?.[v])return r();const e=document.createElement('script');e.src=`voice/${v}.js?v=${window.KQR||1}`;e.onload=()=>r();e.onerror=()=>r();document.head.append(e)});
let ac;const au=A.wake=()=>{try{ac=ac||new AudioContext;if(ac.state=='suspended')ac.resume();return ac}catch(e){}};
const tone=(f,o={})=>{if(A.quiet)return;const a=au();if(!a)return;const{t=0,d=.2,ty='triangle',g=.16,to}=o,n=a.currentTime+t,os=a.createOscillator(),v=a.createGain();os.type=ty;os.frequency.setValueAtTime(f,n);if(to)os.frequency.exponentialRampToValueAtTime(to,n+d);v.gain.setValueAtTime(.0001,n);v.gain.exponentialRampToValueAtTime(g,n+.012);v.gain.exponentialRampToValueAtTime(.0001,n+d);os.connect(v).connect(a.destination);os.start(n);os.stop(n+d+.02)};
const SC=[523,587,659,784,880,1047,1175,1319];
A.fx={hit:n=>{const f=SC[n%8];tone(f,{d:.14});tone(f*1.25,{t:.08,d:.24});tone(f*2,{t:.08,g:.05,ty:'sine'})},pop:()=>{tone(420,{to:1300,d:.09,ty:'sine',g:.26});tone(1500,{t:.07,d:.06,ty:'square',g:.04})},plop:()=>{tone(520,{to:130,d:.16,ty:'sine',g:.3});tone(200,{t:.13,to:320,d:.1,ty:'sine',g:.16})},whoosh:()=>tone(900,{to:220,d:.18,ty:'sawtooth',g:.05}),boing:()=>tone(220,{to:560,d:.18,ty:'sine',g:.16}),splat:()=>{tone(300,{to:70,d:.3,ty:'sawtooth',g:.09});tone(120,{t:.05,to:50,d:.25,ty:'sine',g:.3})},sad:()=>[392,370,349,294].forEach((f,i)=>tone(f,{t:i*.22,d:.4,g:.14})),no:()=>{tone(330,{d:.14,ty:'sine',g:.2});tone(262,{t:.13,d:.24,ty:'sine',g:.2})},miss:()=>{tone(294,{d:.16,ty:'sine',g:.18});tone(247,{t:.15,d:.16,ty:'sine',g:.18});tone(196,{t:.3,d:.3,ty:'sine',g:.18})},bell:()=>{tone(1568,{d:.6,ty:'sine',g:.12});tone(1245,{t:.18,d:.8,ty:'sine',g:.12})},win:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,{t:i*.11,d:.35})),star:i=>{tone(SC[i*2+1],{d:.5});tone(SC[i*2+1]*1.5,{t:.08,d:.5,g:.07})}};
const TUNES=A.TUNES=window.KQSONGS,BD=window.KQB2,Hz=m=>440*2**((m-69)/12);
A.notes=BD.notes;
// the song of each level: one that fits its picture. Then the songs for each land's big job, bonus and photo
// every level, stop, Time Door and free game has its own song, so no song repeats in a mode. 99 = the theme is not the same in the two modes
const _=99,SH=[_,22,56,_,70,_,21,63,_,16,_,4,14,_,62,_,0,68,_,34,_,66,2,_,6,_,61,27,_,59,_,8,43,_,52,50,25,33,12,28],OWN={girl:[32,36,75,35,48,3,79,15,20,29,74,11,5,26],boy:[39,84,20,85,54,72,32,74,53,38,77,3,83,11]},BY={door:[24,57,17,1,45,64,41,40,42,37,51,60,18,23]};
for(const m in OWN){let k=0;const l=BY[m]=SH.map(x=>x==_?OWN[m][k++]:x),used=new Set([...l,...BY.door]),rest=TUNES.map((t,i)=>i).filter(i=>!used.has(i));BY[m+'X']={job:rest.slice(0,8),bonus:rest.slice(8,16),pic:rest.slice(16,24),free:rest.slice(24)}}
A.BY=BY;A.pickTune=(level,mode,stop,at)=>{const m=mode=='boy'?'boy':'girl',X=BY[m+'X'];return stop=='door'?BY.door[at]:stop?X[stop][at]:level<0?X.free[(at||0)%X.free.length]:BY[m][level%40]};
// the drum: a soft thump and a shaker
let hiss;const drum=(k,g,t=0)=>{if(A.quiet)return;const a=au();if(!a)return;if(k==1)return tone(110,{t,to:48,d:.13,ty:'sine',g});if(!hiss){hiss=a.createBuffer(1,a.sampleRate*.06,a.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2}
 const s=a.createBufferSource(),v=a.createGain(),q=a.createBiquadFilter();s.buffer=hiss;q.type='highpass';q.frequency.value=5000;v.gain.value=g;s.connect(q).connect(v).connect(a.destination);s.start(a.currentTime+t)};
let beat=0,solo=null,was=-1,next=0,to=null;A.tune=0;A.playing=()=>false;
// until the real instruments are here, the same notes as simple tones
const TY={tune:'triangle'},plain=(l,at)=>{for(const n of l){if(n.m==null){if(/kick|mbass|conga|bongol/.test(n.i))drum(1,n.g*.02,at);else if(/snare|brush|msoft|tamb|clap|hat|shaker/.test(n.i))drum(2,n.g*.016,at);continue}tone(Hz(n.m),{t:at+(n.o||0),d:Math.max(.16,Math.min(1.5,n.d)),ty:/bass|tuba|contra/.test(n.i)?'sine':'triangle',g:.034*n.g})}};
const Q=()=>TUNES[solo==null?A.tune%TUNES.length:solo],LOUD={game:.2,solo:.5};
// notes are handed to the sound card a little early, so the beat stays steady even when the page is busy
const tick=()=>{setTimeout(tick,60);const a=ac,t=Q();if(!a||A.quiet||solo==null&&(!A.music||document.hidden||!A.playing())){next=0;return}
 if(!to)to=BD.bus(a);to.out.gain.value=solo!=null?LOUD.solo:LOUD.game;if(!next||next<a.currentTime-.3)next=a.currentTime+.06;const real=BD.ready(t);if(!real&&!t.asked&&a.state=='running'){t.asked=1;BD.fetch(a,t).then(ok=>{if(!ok)setTimeout(()=>t.asked=0,15000)})}
 while(next<a.currentTime+.22){const l=BD.notes(t,beat);real?BD.play(a,to.inp,l,next):plain(l,Math.max(0,next-a.currentTime));beat++;next+=t.ms/1000;if(solo!=null&&beat>=t.M.length*BD.V){A.solo(null);break}}};tick();
// a new game with the same song goes on to its next part, so the start isn't heard again and again
A.restart=()=>{if(solo!=null)return;const N=TUNES[A.tune%TUNES.length].M.length;beat=was==A.tune&&beat?Math.ceil(beat/N)*N:0;was=A.tune};
// play one tune on its own, in the museum
A.solo=i=>{A.wake();beat=0;solo=i??null;next=0};
})();
