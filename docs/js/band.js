// the band: real recorded instruments (snd/*.js) play the songs of songs.js. Until they have loaded, audio.js plays simple tones
(function(){
const BD=window.KQB2={};
// how each instrument sounds best: kind (p = plucked or struck, rings out; s = blown, bowed or sung, holds), the middle of its range, its loudness
const I=BD.I={piano:['p',72,1],harpsi:['p',72,.8],celesta:['p',81,1],glock:['p',86,.7],musicbox:['p',79,1],organ:['s',69,.75],accordion:['s',72,.8],harmonica:['s',69,.65],nylon:['p',67,1.1],steel:['p',67,1.05],mandolin:['p',74,1],banjo:['p',67,.95],uke:['p',69,1],
 bass:['p',40,1.25],tuba:['s',41,1],contra:['s',41,1],violin:['s',76,.85],fiddle:['s',74,1.05],cello:['s',57,1],strings:['s',69,.8],pizz:['p',69,1.1],harp:['p',72,1],trumpet:['s',71,.85],horn:['s',62,1.05],trombone:['s',57,.9],brass:['s',67,.8],sax:['s',62,.9],
 clarinet:['s',70,.9],flute:['s',77,.95],piccolo:['s',86,.5],oboe:['s',74,.8],bassoon:['s',52,1],whistle:['s',81,.6],marimba:['p',69,1.1],choir:['s',67,.9],timpani:['p',45,1]};
// a band = lead: who sings the tune in each of the six verses (a list plays together), two = second voice, ch + pat = who plays the chords and how, ba = bass, kit = drums
const S=BD.S={
 folk:{lead:['fiddle','harmonica','steel','banjo','mandolin',['fiddle','banjo']],two:'fiddle',ch:'steel',pat:'strum',ba:'bass',kit:'train'},
 cowboy:{lead:['harmonica','fiddle','steel','steel','harmonica',['harmonica','fiddle']],two:'fiddle',ch:'steel',pat:'strum',ba:'bass',kit:'brush'},
 // easy on the ears: no harmonica or fiddle on top
 prairie:{lead:['clarinet','steel','cello','nylon','horn',['strings','clarinet']],two:'clarinet',ch:'steel',pat:'strum',ba:'bass',kit:'brush'},
 hoedown:{lead:['fiddle','banjo','mandolin','fiddle','harmonica',['fiddle','banjo']],two:'fiddle',ch:'steel',pat:'strum',ba:'bass',kit:'train'},
 sea:{lead:['accordion','fiddle','whistle','accordion','mandolin',['accordion','fiddle']],two:'accordion',ch:'steel',pat:'strum',ba:'bass',kit:'stomp'},
 march:{lead:['trumpet','piccolo','horn','clarinet','trombone',['brass','piccolo']],two:'trombone',ch:'horn',pat:'pah',ba:'tuba',kit:'march'},
 fife:{lead:['piccolo','flute','whistle','piccolo','trumpet',['piccolo','brass']],two:'flute',ch:'horn',pat:'pah',ba:'tuba',kit:'march'},
 hymn:{lead:['organ','choir','cello','violin','horn',['choir','organ']],two:'choir',ch:'organ',pat:'pad',ba:'contra',kit:''},
 spirit:{lead:['choir','piano','cello','sax','organ',['choir','piano']],two:'choir',ch:'piano',pat:'pah',ba:'bass',kit:'brush'},
 dixie:{lead:['trumpet','clarinet','trombone','sax','banjo',['trumpet','clarinet']],two:'trombone',ch:'banjo',pat:'pah',ba:'tuba',kit:'jazz'},
 rag:{lead:['piano','clarinet','piano','banjo','piano',['piano','trumpet']],two:'clarinet',ch:'piano',pat:'pah',ba:'tuba',kit:'brush'},
 nursery:{lead:['celesta','flute','clarinet','pizz','glock',['flute','glock']],two:'clarinet',ch:'harp',pat:'arp',ba:'bass',kit:'toy'},
 kids:{lead:['marimba','whistle','uke','clarinet','accordion',['marimba','whistle']],two:'clarinet',ch:'uke',pat:'strum',ba:'bass',kit:'toy'},
 lull:{lead:['musicbox','flute','cello','celesta','violin',['violin','musicbox']],two:'strings',ch:'harp',pat:'arp',ba:'contra',kit:''},
 orch:{lead:['violin','flute','cello','oboe','trumpet',['strings','flute']],two:'strings',ch:'strings',pat:'pad',ba:'contra',kit:'orch'},
 pluck:{lead:['pizz','flute','bassoon','clarinet','pizz',['strings','piccolo']],two:'oboe',ch:'pizz',pat:'pah',ba:'contra',kit:'orch'},
 chamber:{lead:['harpsi','violin','cello','flute','harpsi',['violin','harpsi']],two:'oboe',ch:'harpsi',pat:'arp',ba:'contra',kit:''},
 classic:{lead:['piano','violin','cello','harp','flute',['piano','strings']],two:'strings',ch:'strings',pat:'pad',ba:'contra',kit:''},
 waltz:{lead:['strings','flute','cello','clarinet','oboe',['strings','flute']],two:'strings',ch:'horn',pat:'pah',ba:'contra',kit:'waltz'},
 polka:{lead:['clarinet','accordion','trumpet','clarinet','accordion',['clarinet','accordion']],two:'trumpet',ch:'accordion',pat:'pah',ba:'tuba',kit:'polka'},
 tuna:{lead:['mandolin','nylon','flute','nylon','violin',['mandolin','flute']],two:'mandolin',ch:'nylon',pat:'strum',ba:'bass',kit:'spain'},
 spain:{lead:['nylon','violin','nylon','mandolin','trumpet',['violin','nylon']],two:'nylon',ch:'nylon',pat:'strum',ba:'bass',kit:'spain'},
 son:{lead:['trumpet','nylon','flute','piano','trombone',['trumpet','sax']],two:'trumpet',ch:'piano',pat:'mont',ba:'bass',kit:'son'},
 hab:{lead:['violin','nylon','cello','flute','trumpet',['violin','flute']],two:'violin',ch:'nylon',pat:'arp',ba:'bass',kit:'hab'},
 bolero:{lead:['nylon','violin','sax','flute','trumpet',['violin','nylon']],two:'strings',ch:'nylon',pat:'arp',ba:'bass',kit:'hab'},
 // big songs start small and add players each verse, up to the whole orchestra
 epic:{lead:['horn',['violin','flute'],'choir',['trumpet','strings'],['strings','choir'],['brass','strings','piccolo']],two:'horn',ch:'strings',pat:'pad',ba:'contra',kit:'epic',pad:[[],[],[],['horn'],['horn'],['choir','trombone']],timp:1},
 galop:{lead:['strings','piccolo','horn','clarinet','trumpet',['strings','trumpet']],two:'trumpet',ch:'horn',pat:'pah',ba:'tuba',kit:'polka',pad:[[],[],[],[],[],['trombone']]},
 cave:{lead:['bassoon','pizz','cello','oboe','trombone',['strings','brass']],two:'clarinet',ch:'pizz',pat:'pah',ba:'contra',kit:'orch',timp:1},
 quartet:{lead:['strings','violin','cello','flute','oboe',['strings','violin']],two:'violin',ch:'strings',pat:'pad',ba:'contra',kit:''},
 fairy:{lead:['celesta','celesta','clarinet','glock','flute',['celesta','strings']],two:'clarinet',ch:'pizz',pat:'pah',ba:'contra',kit:''},
 // one organ alone. reg = which octave it plays in, for each verse
 ave:{lead:['organ','organ','organ',['organ','organ'],'organ',['organ','organ']],reg:[[0],[0],[-12],[0,-12],[-12],[0,-12]],two:'organ',ch:'organ',pat:'six',ba:'organ',kit:''},
 canon:{lead:['violin','violin','cello','flute','violin',['strings','violin']],two:'violin',ch:'harpsi',pat:'arp',ba:'contra',kit:''},
 jaro:{lead:['nylon','violin','harp','mandolin','trumpet',['violin','nylon']],two:'violin',ch:'nylon',pat:'strum',ba:'bass',kit:'mexico'},
 mari:{lead:['trumpet','violin','nylon','violin','accordion',['trumpet','violin']],two:'trumpet',ch:'nylon',pat:'strum',ba:'bass',kit:'mexico'}};
// drums. each gives the hits at one step of a bar: [drum, loudness, later by this part of a step]. y = step, B = steps in the bar, n = bar number, v = verse
const at=(y,...l)=>l.includes(y),K=BD.K={
 brush:(y,B,n)=>{const q=B%3?B/4:B/3,o=[];if(y==0||B%3==0?y==0:y==B/2)o.push(['kick',.55]);if(y&&y%q==0&&(B%3==0||y!=B/2))o.push(['brush',.6]);if(q>1&&y%q==q/2)o.push(['hat',.16]);return o},
 train:(y,B,n)=>{const q=B%3?B/4:B/3,o=[];if(y==0||B%3&&y==B/2)o.push(['kick',.75]);const back=y%q==0&&(B%3?y%(2*q)==q:y>0);o.push(['brush',back?.85:.2]);if(q>=2)o.push(['brush',.16,.5]);return o},
 stomp:(y,B,n)=>{const o=[],h=B%3?B/2:B/3;if(y==0||B%3&&y==h)o.push(['mbass',.5]);if(B%3?y==B/4||y==3*B/4:y%h==0&&y)o.push(['clap',.35],['tamb',.3]);return o},
 march:(y,B,n,v)=>{const q=B/4,o=[];if(y==0||y==B/2)o.push(['mbass',.55]);if(y%q==0)o.push(['msnare',y%(B/2)==q?.55:.3]);if(q>1&&y%q==q/2)o.push(['msoft',.35]);if(q<=2&&n%2==1&&y>=B/2)o.push(['msoft',.3,.5]);if(y==0&&n%8==0&&v)o.push(['cymbal',.45]);return o},
 jazz:(y,B,n,v)=>{const q=B%3?B/4:B/3,o=[];if(y==0||B%3&&y==B/2)o.push(['kick',.7]);if(y&&y%q==0&&(B%3==0||y%(2*q)==q))o.push(['snare',.5],['hat',.3]);if(y%q==0)o.push(['ride',.28]);if(q>1&&y%q==q/2)o.push(['ride',.16,.3]);if(y==0&&n%8==0&&v>2)o.push(['crash',.3]);return o},
 toy:(y,B,n)=>{const q=B%3?B/4:B/3,o=[];if(y==0)o.push(['kick',.45]);if(B%3&&y==B/2)o.push(['kick',.35]);if(y&&y%q==0&&(B%3==0||y%(2*q)==q))o.push(['snare',.3],['wood',.18]);if(q>1&&y%q==q/2)o.push(['shaker',.25]);if(y==0&&n%4==0)o.push(['tri',.15]);return o},
 waltz:(y,B)=>{const q=B/3;return y==0?[['mbass',.35]]:y%q==0?[['msoft',.35],['tri',.08]]:[]},
 orch:(y,B,n,v)=>{const o=[];if(y==0&&v>=3)o.push(['mbass',.35]);if(v==5){if(y==0&&n%4==0)o.push(['cymbal',.4]);if(B%3&&(y==B/4||y==3*B/4))o.push(['msoft',.4])}else if(y==0&&n%2==0)o.push(['tri',.1]);return o},
 polka:(y,B,n)=>{const q=B%3?B/4:B/3,o=[];if(y==0||B%3&&y==B/2)o.push(['kick',.7]);if(y&&y%q==0&&(B%3==0||y%(2*q)==q))o.push(['snare',.55],['hat',.3]);if(q>1&&y%q==q/2)o.push(['hat',.18]);return o},
 spain:(y,B,n)=>{const o=[];if(B%3==0){const q=B/3;if(y==0)o.push(['tamb',.5],['kick',.35]);if(y%q==0)o.push(['cast',y?.35:.5]);if(y==q||y==0&&n%2)o.push(['cast',.28,.33],['cast',.28,.66]);if(y==2*q)o.push(['cast',.28,.5]);return o}
  const q=B/4;if(y==0||y==B/2)o.push(['kick',.4],['cast',.45]);if(y%(2*q)==q)o.push(['tamb',.45],['clap',.3]);if(q>1?y%q==q/2:y%2)o.push(['cast',.26],['cast',.22,.5]);return o},
 epic:(y,B,n,v)=>{const q=B%3?B/4:B/3,o=[],end=n%8==7;if(v==0)return n%8==0&&y==0?[['cymbal',.14]]:o;if(y==0)o.push(['mbass',v>2?.6:.3]);if(y==0&&n%(v>3?4:8)==0)o.push([v>3?'crash':'cymbal',v>3?.45:.3]);if(v>2){if(y%q==0)o.push(['msnare',(B%3?y%(2*q)==q:y==0)?.5:.28]);if(q>1&&y%q==q/2)o.push(['msoft',.3]);if(end&&y>=B/2)o.push(['msoft',.34,.5])}return o},
 mexico:(y,B,n)=>{const q=B%3?B/4:B/3,o=[];if(y==0||B%3&&y==B/2)o.push(['kick',.55]);if(y&&y%q==0&&(B%3==0||y%(2*q)==q))o.push(['snare',.35],['guiro',.25]);if(y%Math.max(1,q/2)==0)o.push(['shaker',.25]);return o},
 son:(y,B,n)=>{const s=B==8?y+8*(n%2):B==4?(y+4*(n%2))*2:Math.round(y*8/B)+8*(n%2),o=[];if(at(s,0,3,6,10,12))o.push(['claves',.4]);o.push([s%2?'shaker':'cabasa',.3]);if(s%8==4)o.push(['congah',.5]);if(at(s%8,6,7))o.push(['congao',.55]);if(s%8==0)o.push(['bongol',.4],['kick',.35]);if(at(s%8,2,3,5))o.push(['bongoh',.25]);if(s%4==0)o.push(['guirol',.22]);return o},
 hab:(y,B,n)=>{const s=y*8/B,o=[];if(B%3==0)return K.brush(y,B,n);if(s==0)o.push(['congal',.6],['kick',.3]);if(s==3)o.push(['congah',.4]);if(s==4)o.push(['congao',.45]);if(s==6)o.push(['congah',.5]);if(s%2==0)o.push(['shaker',.26]);else o.push(['shaker',.14]);if(at(s,2,6))o.push(['rim',.28]);return o}};
// tunes with two big beats of three (Row your boat, jigs): boom on one, tap on two, and light skips between
const jig=(k,y,B,n,v)=>{const o=[],m=k=='march',t=k=='train'||k=='brush';if(y==0)o.push([m?'mbass':'kick',.5],...(n%8==0&&m&&v>2?[['cymbal',.25]]:[]));if(y==B/2)o.push([m?'msnare':t?'brushes':'snare',.38]);if(y%(B/2)==B/3)o.push([m?'msoft':k=='toy'?'wood':'hat',.18]);if(k=='toy'&&y%(B/2)==0)o.push(['shaker',.22]);return o};
// ---- playing ----
let ac=null,bus=null;const buf={},asked={};
const bytes=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
const room=a=>{const n=a.sampleRate*1.5|0,b=a.createBuffer(2,n,a.sampleRate);let z=7;const r=()=>(z=z*16807%2147483647)/2147483647*2-1;for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<n;i++){p+=.35*(r()-p);d[i]=p*Math.pow(1-i/n,3.2)}}return b};
BD.bus=a=>{const inp=a.createGain(),wet=a.createGain(),cv=a.createConvolver(),cp=a.createDynamicsCompressor(),out=a.createGain();cv.buffer=room(a);wet.gain.value=.3;cp.threshold.value=-14;cp.ratio.value=3;inp.connect(cp);inp.connect(wet).connect(cv).connect(cp);cp.connect(out).connect(a.destination);return{inp,out}};
BD.decode=async(a,names)=>{for(const n of names){const s=window.KQSND?.[n];if(!s||buf[n])continue;const o={};await Promise.all(Object.entries(s).map(async([k,b])=>{o[k]=await a.decodeAudioData(bytes(b))}));buf[n]=o;delete window.KQSND[n]}};
// every instrument a song needs
BD.needs=t=>{const s=S[t.a],o=new Set(s.lead.flat());[s.two,s.ch,s.ba,...(s.pad||[]).flat(),s.timp&&'timpani'].forEach(x=>x&&o.add(x));return[...o]};
BD.DR='kick snare rim brush brushes hat ride crash tamb shaker cabasa claves bongoh bongol congah congao congal guiro guirol cowbell clap wood tri cast mbass msnare msoft cymbal'.split(' ');
const files=t=>[...BD.needs(t),...(S[t.a].kit?['drums']:[])];
const get=f=>asked[f]??=new Promise(r=>{const e=document.createElement('script');e.src=`snd/${f}.js?v=${window.KQR||1}`;e.onload=()=>r(true);e.onerror=()=>{delete asked[f];r(false)};document.head.append(e)});
BD.fetch=async(a,t)=>{if(!S[t.a])return false;const fs=files(t);if(!(await Promise.all(fs.map(get))).every(Boolean))return false;try{await BD.decode(a,fs.flatMap(f=>f=='drums'?BD.DR:[f]))}catch(e){return false}return BD.ready(t)};
BD.ready=t=>!!S[t.a]&&BD.needs(t).every(n=>buf[n])&&(!S[t.a].kit||!!buf.kick);
// one sound: n = {i: instrument, m: note, d: seconds, g: loudness}, at time x
const hit=(a,to,n,x)=>{const b=buf[n.i];if(!b)return;let k=0,rate=1;if(n.m!=null){k=Object.keys(b).reduce((p,c)=>Math.abs(c-n.m)<Math.abs(p-n.m)?c:p);rate=2**((n.m-k)/12)}const s=a.createBufferSource(),v=a.createGain(),inf=I[n.i],g=n.g*(inf?inf[2]:1);s.buffer=b[k];s.playbackRate.value=rate;s.start(x);
 v.gain.setValueAtTime(g,x);if(inf){const hold=inf[0]=='p'?n.d+.25:Math.max(.08,n.d-.03),rel=inf[0]=='p'?.3:.11;v.gain.setValueAtTime(g,x+hold);v.gain.linearRampToValueAtTime(0,x+hold+rel);s.stop(x+hold+rel+.02)}
 const p=a.createStereoPanner?.();if(p){p.pan.value=n.p||0;s.connect(v).connect(p).connect(to)}else s.connect(v).connect(to)};
BD.play=(a,to,l,x)=>l.forEach(n=>hit(a,to,n,Math.max(a.currentTime,x+(n.o||0))));
// ---- the arrangement: everything that starts at one step of a song. six verses, then the same six one tone higher ----
const P=f=>Math.round(69+12*Math.log2(f/440)),near=(pc,lo)=>lo+((pc-lo)%12+12)%12;
// move a whole verse by octaves until it sits in the middle of the instrument
const fit=(t,i)=>{const c=t.fit??={};return c[i]??=(()=>{const l=t.M.filter(Boolean).map(P).sort((a,b)=>a-b),mid=l[l.length>>1];return 12*Math.round((I[i][1]-mid)/12)})()};
BD.V=6;
BD.notes=(t,beat)=>{const s=S[t.a],N=t.M.length,x=beat%N,c=Math.floor(beat/N),v=c%6,up=Math.floor(c/6)%2?2:0,o=[],st=t.ms/1000,B=t.bar,y=((x-t.pick)%B+B)%B,n=Math.floor((x-t.pick)/B),h=t.at(x),calm=v==2||!s.kit,f=t.M[x],lead=[].concat(s.lead[v]),
  add=(i,m,d,g,p,l)=>{let z=m+up+(t.low||0);const[lo,hi]=[24,105];while(z<lo)z+=12;while(z>hi)z-=12;o.push({i,m:z,d,g,p,o:l||0})},acc=y==0?1.08:B%3&&y==B/2?1:.93;
 if(f){const m=P(f),R=t.R[x]||1,len=R*st,j=v==3&&!calm&&R>=2&&R<=6&&len>.26&&!t.solo;
  lead.forEach((i,q)=>{const z=m+fit(t,i),g=(q?.72:1.12)*acc,pan=q?.3:-.12;
   if(j){/* the playful verse: a long note becomes a little turn around the chord */const k=Math.min(4,R),ch=[0,3,4,5,7,8,9].filter(a=>{const e=((m+a)%12+12)%12;return e==h.r||e==(h.r+7)%12||h.t&&e==(h.r+h.t)%12}),a=(ch.find(e=>e>0)||12),sh=[0,a,0,a>4?a-12:a],u=len/k;for(let e=0;e<k;e++)add(i,z+sh[e],u*.9,g*(e?.72:1),pan,e*u)}
   else add(i,z+(s.reg?.[v][q]||0),len*(I[i][0]=='p'?1.1:.98),g,pan)});
  if((v==1||v==4||v==5)&&!t.round&&len>.24&&!t.solo&&(s.two!=lead[0]||s.reg)){const c=[h.r,(h.r+7)%12,...(h.t?[(h.r+h.t)%12]:[])];for(let k=3;k<10;k++)if(c.includes((m-k+120)%12)){add(s.two,m-k+fit(t,s.two),len*.95,.42*acc,.25);break}}}
 if(t.round&&(v==1||v==5||v==4)){const q=(x-t.round+N)%N,z=t.M[q];if(z&&(x>=t.round||v==5))add(s.two,P(z)+fit(t,s.two),t.R[q]*st*.95,.55,.35)}
 if(x<t.pick)return o;
 const tri=B%3==0&&!t.six,half=t.hab?[0,3,4,6]:tri?[0]:B==3?[0]:[0,B/2],pah=tri?[B/3,B*2/3]:t.six?[B/3,B*5/6]:t.hab?[2,6]:[B/4,B*3/4],bl=s.ba=='bass'?33:31,root=near(h.r,bl),five=near((h.r+7)%12,bl-3),sl=t.slot*st;
 if(t.solo){if(y==0)add(s.ba,root,t.slot*st,.5,0);return o}
 if(!(v==0&&n<0)){
  if(s.pat=='mont'&&B%3){/* tumbao: the bass comes in early */const u=y*8/B;if(u==0)add(s.ba,root,st*B*.3,.68,0);if(u==3)add(s.ba,five,st*B*.3,.6,0);if(u==6)add(s.ba,near(t.at(x+B/4).r,bl),st*B*.3,.66,0)}
  else if(half.includes(y))add(s.ba,y&&!t.hab&&t.slot==B||t.hab&&y==4?five:root,st*(tri?B*.8:B*.42),y?.56:.66,0);
  // a small walk into the next chord
  if(v%2&&!tri&&!t.hab&&B>=4&&y==B-(B>=8?2:1)){const z=near(t.at(x+(B>=8?2:1)).r,bl);if(z!=root)add(s.ba,z+(z>root?-2:2),st*(B>=8?1.6:.9),.5,0)}}
 const cs=[h.r,...(h.t?[(h.r+h.t)%12]:[]),(h.r+7)%12].map(z=>near(z,s.ch=='horn'||s.ch=='organ'?53:55)).sort((a,b)=>a-b),big=[...cs,cs[0]+12],q=B%3?B/4:B/3;
 if(s.pat=='pad'){const e=t.slot;if((x-t.pick)%e==0)cs.forEach((m,k)=>add(s.ch,m,Math.min(2.5,e*st),.15,-.25+.25*k))}
 else if(s.pat=='six'){/* six soft notes to a beat, as Schubert wrote */if(y%16==0)for(let e=0;e<6;e++)add(s.ch,big[[0,1,2,3,2,1][e]%big.length],st*3.2,.15,.2,e*st*16/6)}
 else if(s.pat=='arp'||calm){const e=Math.max(1,B%3?B/8:B/6);if(y%e==0){const k=Math.round(y/e);add(s.ch,big[[0,1,2,3,2,1,2,1][k%8]%big.length],e*st*1.6,.26,.25)}}
 else if(s.pat=='mont'){const u=y*8/B;if([0,2,3,5,6].includes(u)||u==7&&n%2)[cs[0],cs[cs.length-1],cs[0]+12].forEach(m=>add(s.ch,m+(u%4==2?0:0),st*.8,.2,.25))}
 else if(s.pat=='strum'){const e=(l,g,d,r)=>(r?[...big].reverse():big).forEach((m,k)=>add(s.ch,m,d,g*(1-k*.06),.28,l+k*.013));if(pah.includes(y))e(0,.21,st*q*.9);else if(half.includes(y)&&v>2)e(0,.13,st*q*.8);if(q>1&&!t.six&&y%q==q/2&&v!=0&&y>q)e(0,.11,st*q*.4,1)}
 else if(pah.includes(y))cs.forEach(m=>add(s.ch,m,Math.min(.28,st*q*.8),.21,.25));
 if(s.pad)for(const i of s.pad[v]){if((x-t.pick)%t.slot==0)cs.forEach((m,k)=>add(i,m+(i=='trombone'?-12:0),Math.min(2.4,t.slot*st),.13,-.3+.3*k))}
 if(s.timp&&(v==0?0:v>=3)){const tm=m=>near(m%12,38);if(y==0)add('timpani',tm(h.r),.9,v==5?.75:.5,0);if(n%8==7&&y>=B/2)for(let e=0;e<2;e++)add('timpani',tm(h.r),.3,.25+.3*(y-B/2)/(B/2),0,e*st/2)}
 // drums: soft in the first verse, none in the calm one, a fill at the end of each verse
 if(s.kit&&v!=2&&!t.solo){const last=x>=N-B-(t.pick?B-t.pick:0)&&y>=B/2&&!['son','hab','waltz','orch','spain'].includes(s.kit),L=v==0?.72:1;for(const[d,g,l]of(t.six?jig(s.kit,y,B,n,v):K[s.kit](y,B,n,v))||[])o.push({i:d,g:g*L,p:/shaker|cabasa|hat|ride/.test(d)?.35:/bongo|cast|guiro/.test(d)?-.35:0,o:(l||0)*st});
  if(last){const d=s.kit=='march'||s.kit=='train'&&0?'msnare':s.kit=='train'||s.kit=='brush'?'brush':'snare';const g=.25+.35*(y-B/2)/(B/2);o.push({i:d,g,p:0,o:0});if(st>.2)o.push({i:d,g:g*.8,p:0,o:st/2})}}
 if(v==2&&!s.kit)return o;
 return o};
})();
