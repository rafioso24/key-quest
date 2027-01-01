// recorded voice, sound effects and music
(function(){
const VO={es:{alex:'Alex',dora:'Dora'},en:{michael:'Michael',bella:'Bella',heart:'Hannah'}},NM={';':'semi','.':'dot',' ':'space'};
const A=window.KQA={VO,voice:'es-alex',music:true,quiet:false,said:[]};
A.key=c=>NM[c]||c.toLowerCase();A.word=w=>'w-'+w.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');A.theme=n=>'t-'+n.toLowerCase().replace(/[^a-z]+/g,'-');
const clips={};const clip=k=>{const d=window.KQV?.[A.voice]?.[k],u=A.voice+k;if(!d)return null;if(!clips[u]){const a=new Audio('data:audio/mpeg;base64,'+d);a.preload='auto';clips[u]=a}return clips[u]};
let now=null,turn=0;
A.say=(...ks)=>{ks=ks.filter(Boolean);A.said=ks.slice();const t=++turn;if(now){now.pause();now.onended=null}const next=()=>{if(t!==turn||!ks.length||A.quiet)return;now=clip(ks.shift());if(!now)return next();now.currentTime=0;now.onended=next;now.play().catch(()=>{})};next()};
A.load=()=>new Promise(r=>{const v=A.voice;if(window.KQV?.[v])return r();const e=document.createElement('script');e.src=`voice/${v}.js`;e.onload=()=>r();e.onerror=()=>r();document.head.append(e)});
let ac;const au=A.wake=()=>{try{ac=ac||new AudioContext;if(ac.state=='suspended')ac.resume();return ac}catch(e){}};
const tone=(f,o={})=>{if(A.quiet)return;const a=au();if(!a)return;const{t=0,d=.2,ty='triangle',g=.16,to}=o,n=a.currentTime+t,os=a.createOscillator(),v=a.createGain();os.type=ty;os.frequency.setValueAtTime(f,n);if(to)os.frequency.exponentialRampToValueAtTime(to,n+d);v.gain.setValueAtTime(.0001,n);v.gain.exponentialRampToValueAtTime(g,n+.012);v.gain.exponentialRampToValueAtTime(.0001,n+d);os.connect(v).connect(a.destination);os.start(n);os.stop(n+d+.02)};
const SC=[523,587,659,784,880,1047,1175,1319];
A.fx={hit:n=>{const f=SC[n%8];tone(f,{d:.14});tone(f*1.25,{t:.08,d:.24});tone(f*2,{t:.08,g:.05,ty:'sine'})},pop:()=>{tone(420,{to:1300,d:.09,ty:'sine',g:.26});tone(1500,{t:.07,d:.06,ty:'square',g:.04})},plop:()=>{tone(520,{to:130,d:.16,ty:'sine',g:.3});tone(200,{t:.13,to:320,d:.1,ty:'sine',g:.16})},whoosh:()=>tone(900,{to:220,d:.18,ty:'sawtooth',g:.05}),boing:()=>tone(220,{to:560,d:.18,ty:'sine',g:.16}),splat:()=>{tone(300,{to:70,d:.3,ty:'sawtooth',g:.09});tone(120,{t:.05,to:50,d:.25,ty:'sine',g:.3})},sad:()=>[392,370,349,294].forEach((f,i)=>tone(f,{t:i*.22,d:.4,g:.14})),no:()=>{tone(330,{d:.14,ty:'sine',g:.2});tone(262,{t:.13,d:.24,ty:'sine',g:.2})},miss:()=>{tone(294,{d:.16,ty:'sine',g:.18});tone(247,{t:.15,d:.16,ty:'sine',g:.18});tone(196,{t:.3,d:.3,ty:'sine',g:.18})},bell:()=>{tone(1568,{d:.6,ty:'sine',g:.12});tone(1245,{t:.18,d:.8,ty:'sine',g:.12})},win:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,{t:i*.11,d:.35})),star:i=>{tone(SC[i*2+1],{d:.5});tone(SC[i*2+1]*1.5,{t:.08,d:.5,g:.07})}};
// classical tunes, written out here as notes (the music is hundreds of years old and free to share). n = note and length
const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const line=(x,rep=1)=>{const o=[];for(let i=0;i<rep;i++)for(const w of x.trim().split(/\s+/)){const m=/^([A-G.])(#?)(\d?)(?:\/(\d+))?$/.exec(w);o.push(m[1]=='.'?0:440*2**((NN[m[1]]+(m[2]?1:0)+12*m[3]-57)/12));for(let k=1;k<(+m[4]||1);k++)o.push(0)}return o};
const arp=x=>x.trim().split('|').map(b=>{const n=b.trim().split(' ');return[...n,...n.slice(2)].join(' ')}).map(b=>b+' '+b).join(' ');
const TW='C5/2 C5/2 G5/2 G5/2 A5/2 A5/2 G5/4 F5/2 F5/2 E5/2 E5/2 D5/2 D5/2 C5/4',TB='C3/4 E3/4 F3/4 E3/4 D3/4 C3/4 G2/4 C3/4';
const TUNES=[
 {n:'Ah, vous dirai-je, maman',by:'W. A. Mozart',ms:230,m:`${TW} G5/2 G5/2 F5/2 F5/2 E5/2 E5/2 D5/4 G5/2 G5/2 F5/2 F5/2 E5/2 E5/2 D5/4 ${TW}`,b:`${TB} E3/4 D3/4 C3/4 G2/4 E3/4 D3/4 C3/4 G2/4 ${TB}`},
 {n:'Oda a la alegría',by:'L. van Beethoven',ms:230,m:'E5/2 E5/2 F5/2 G5/2 G5/2 F5/2 E5/2 D5/2 C5/2 C5/2 D5/2 E5/2 E5/3 D5 D5/4 E5/2 E5/2 F5/2 G5/2 G5/2 F5/2 E5/2 D5/2 C5/2 C5/2 D5/2 E5/2 D5/3 C5 C5/4',b:'C3/8 G2/8 A2/8 G2/8 C3/8 G2/8 A2/8 G2/4 C3/4'},
 {n:'La primavera',by:'A. Vivaldi',ms:150,m:'C5/2 E5/2 E5/2 E5/2 D5 C5 G5/6 G5 F5 E5/2 E5/2 E5/2 D5 C5 G5/6 G5 F5 E5/2 F5 G5 F5/2 E5/2 D5/4 ./2',b:'./2 C3/8 C3/8 C3/8 C3/8 C3/4 F3/4 G2/4 ./2'},
 {n:'Minueto en sol',by:'C. Petzold',ms:220,m:'D5/2 G4 A4 B4 C5 D5/2 G4/2 G4/2 E5/2 C5 D5 E5 F#5 G5/2 G4/2 G4/2 C5/2 D5 C5 B4 A4 B4/2 C5 B4 A4 G4 A4/2 B4 A4 G4 F#4 G4/6',b:'G2/6 B2/6 C3/6 B2/6 A2/6 G2/6 D3/6 G2/6'},
 {n:'Sinfonía de la sorpresa',by:'J. Haydn',ms:230,m:'C5 . C5 . E5 . E5 . G5 . G5 . E5/4 F5 . F5 . D5 . D5 . B4 . B4 . G4/4 C5 . C5 . E5 . E5 . G5 . G5 . E5/4 C6 . C6 . F#5 . F#5 . G5/8',b:'C3/8 C3/8 D3/8 G2/8 C3/8 C3/8 D3/8 G2/8'},
 {n:'Canon en re',by:'J. Pachelbel',ms:240,m:'F#5/4 E5/4 D5/4 C#5/4 B4/4 A4/4 B4/4 C#5/4 D5/4 C#5/4 B4/4 A4/4 G4/4 F#4/4 G4/4 E4/4',b:'D3/4 A2/4 B2/4 F#2/4 G2/4 D2/4 G2/4 A2/4 D3/4 A2/4 B2/4 F#2/4 G2/4 D2/4 G2/4 A2/4'},
 {n:'Preludio en do',by:'J. S. Bach',ms:210,m:arp('C4 E4 G4 C5 E5|C4 D4 A4 D5 F5|B3 D4 G4 D5 F5|C4 E4 G4 C5 E5|C4 E4 A4 E5 A5|C4 D4 F#4 A4 D5|B3 D4 G4 D5 G5|B3 C4 E4 G4 C5|A3 C4 E4 G4 C5|D3 A3 D4 F#4 C5|G3 B3 D4 G4 B4'),b:'.'},
 {n:'Yankee Doodle',by:'',ms:190,m:'C5/2 C5/2 D5/2 E5/2 C5/2 E5/2 D5/4 C5/2 C5/2 D5/2 E5/2 C5/4 B4/4 C5/2 C5/2 D5/2 E5/2 F5/2 E5/2 D5/2 C5/2 B4/2 G4/2 A4/2 B4/2 C5/4 C5/4',b:'C3/8 G2/8 C3/8 G2/8 C3/8 F3/8 G2/8 C3/8'}];
TUNES.forEach(t=>{t.M=line(t.m);t.B=line(t.b)});A.TUNES=TUNES;
const pickTune=level=>[0,3,4,2,6,5,1,7][Math.floor(level/5)%8];A.pickTune=pickTune;
let beat=0,solo=null;A.tune=0;A.playing=()=>false;const tick=()=>{let t=TUNES[A.tune%8],g=.026;if(solo){t=solo;g=.09;if(beat>=t.M.length){solo=null;beat=0}}else if(!A.music||document.hidden||!A.playing()){setTimeout(tick,225);return}
 const f=t.M[beat%t.M.length],b=t.B[beat%t.M.length%t.B.length];if(f)tone(f,{d:.34,ty:'triangle',g});if(b)tone(b,{d:.6,ty:'sine',g:g*1.5});beat++;setTimeout(tick,t.ms)};tick();
// play one tune on its own, in the museum
A.solo=i=>{A.wake();beat=0;solo=i==null?null:TUNES[i]};
})();
