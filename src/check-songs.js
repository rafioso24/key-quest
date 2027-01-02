// Checks the notes of every song in docs/js/songs.js against its sheet music in src/tunes/*.abc.
// Run: node src/check-songs.js            all songs
//      node src/check-songs.js cucaracha  only songs whose file or name matches
// How to write a sheet file is in src/tunes/README.md
const fs=require('fs'),path=require('path'),DIR=path.join(__dirname,'tunes');
const gcd=(a,b)=>b?gcd(b,a%b):a,F=(n,d=1)=>{const g=gcd(Math.abs(n),d)||1;return[n/g,d/g]},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),num=a=>a[0]/a[1];
const frac=s=>{const[n,d]=s.trim().split('/');return F(+n,+(d||1))};
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11},NAMES='C C# D D# E F F# G G# A A# B'.split(' '),name=m=>NAMES[(m%12+12)%12]+(Math.floor(m/12)-1);
// sharps (+) or flats (-) of a key such as G, Bb, Am, Ddor
const SH={C:0,G:1,D:2,A:3,E:4,B:5,'F#':6,'C#':7,F:-1,Bb:-2,Eb:-3,Ab:-4,Db:-5,Gb:-6};
const keySig=k=>{const m=/^([A-G][#b]?)\s*(m(?!aj|ix)|min|dor|mix)?/i.exec(k.trim());if(!m)return{};let n=SH[m[1][0].toUpperCase()+m[1].slice(1)]-({m:3,min:3,dor:2,mix:1}[(m[2]||'').toLowerCase()]||0),o={};for(const c of n>0?'FCGDAEB'.slice(0,n):n<0?'BEADGCF'.slice(0,-n):'')o[c]=n>0?1:-1;return o};
// the tune as bars of {m: pitch or null for a rest, d: length as part of a whole note, tie}
function readAbc(src){
 const h={allow:[]},body=[];let voice=null,first=null;
 for(const raw of src.split(/\r?\n/)){const l=raw.trim();let m;
  if(m=/^%%(song|play|step|allow|round|nospeed)\s+(.*)$/.exec(l)){if(m[1]=='allow')h.allow.push(m[2]);else h[m[1]]=m[2].trim();continue}
  // a short tag, the name alone: one step is an eighth note unless %%step says more
  if(m=/^%song:\s*(.*)$/.exec(l)){h.song=m[1].trim();h.step=h.step||'1/8';continue}
  // the other kind of file, made for abc.py: %song name | by | ms | steps a bar | steps an eighth | ...  Its repeats are played out
  if(m=/^%song\s+(.*)$/.exec(l)){const p=m[1].split('|').map(x=>x.trim());h.song=h.song||p[0];h.step=h.step||`1/${8*p[4]}`;h.repeats=1;continue}
  if(!l||l[0]=='%'||/^w:/i.test(l))continue;
  if(m=/^V:\s*(\S+)/.exec(l)){voice=m[1];first=first||voice;continue}
  if(m=/^([A-Za-z]):(.*)$/.exec(l)){if(/[LKM]/.test(m[1])&&body.length)body.push(`[${l}]`);else h[m[1]]=(h[m[1]]?h[m[1]]+'; ':'')+m[2].trim();continue}
  if(!voice||voice==first)body.push(l.replace(/%.*/,'').replace(/\\$/,''))}
 let L=frac(h.L||'1/8'),key=keySig(h.K||'C'),acc={},bars=[[]],marks=[],tup=null,brk=null;const t=body.join(' ');
 const re=/\[([LKM]):([^\]]*)\]|"[^"]*"|![^!]*!|\{[^}]*\}|(:\|:|:\||\|:|::|\|\]|\[\||\|)(?:\s*\[?([12])(?=[\s"]))?|\[([12])(?=[\s"])|\((\d)(?::(\d*))?(?::(\d*))?|\[([^\]]+)\]([\d/]*)|([_^=]*)([A-Ga-gzxZ])([,']*)([\d/]*)|(>+|<+)|(-)|./g;let m;
 const len=s=>{if(!s)return F(1);const k=/^(\d*)(\/*)(\d*)$/.exec(s);return k[2]?F(+k[1]||1,k[3]?+k[3]:2**k[2].length):F(+k[1])};
 const pitch=(a,c,o)=>{const C=c.toUpperCase(),oct=(c==C?5:6)+(o.split("'").length-1)-(o.split(',').length-1);if(a)acc[C+oct]=a=='='?0:[...a].reduce((s,x)=>s+(x=='^'?1:-1),0);return 12*oct+PC[C]+(acc[C+oct]??key[C]??0)};
 const put=(p,d)=>{d=mul(d,L);if(tup){d=mul(d,tup.f);if(!--tup.n)tup=null}if(brk){d=mul(d,brk);brk=null}bars.at(-1).push({m:p,d})};
 while(m=re.exec(t)){
  if(m[1]){if(m[1]=='L')L=frac(m[2]);if(m[1]=='K')key=keySig(m[2])}
  else if(m[3]||m[5]){if(bars.at(-1).length)bars.push([]);acc={};const i=bars.length-1,b=m[3]||'',k=marks[i]=marks[i]||{};if(/^:/.test(b)){(marks[i-1]=marks[i-1]||{}).back=1;k.start=1}if(/:$/.test(b)&&b!=':|')k.start=1;if(m[4]||m[5])k.end=+(m[4]||m[5]);else if(b=='||'||b=='|]')k.stop=1}
  else if(m[6]){const n=+m[6],q=+m[7]||{2:3,3:2,4:3,6:2}[n]||2;tup={f:F(q,n),n:+m[8]||n}}
  else if(m[9]){const ns=[...m[9].matchAll(/([_^=]*)([A-Ga-g])([,']*)([\d/]*)/g)];put(Math.max(...ns.map(n=>pitch(n[1],n[2],n[3]))),mul(len(ns[0][4]),len(m[10])))}
  else if(m[12])put(/[zxZ]/.test(m[12])?null:pitch(m[11],m[12],m[13]),len(m[14]));
  else if(m[15]){const k=2**m[15].length;/* > is 3/2 and 1/2, >> is 7/4 and 1/4 */const a=F(2*k-1,k),b=F(1,k),w=m[15][0]=='>';const e=bars.at(-1).at(-1);e.d=mul(e.d,w?a:b);brk=w?b:a}
  else if(m[16]){const e=bars.at(-1).at(-1);if(e)e.tie=1}
 }
 if(!bars.at(-1).length)bars.pop();if(h.repeats&&!h.play)h.play=playOut(bars.length,marks);return{h,bars}}
// plays the repeats: |: A :|  and first and second endings
function playOut(n,K){const o=[];let from=0,pass=1,e=0;for(let i=0;i<n;i++){const k=K[i]||{};if(k.start&&pass==1)from=i;if(k.end)e=k.end;else if(k.start||k.stop)e=0;if(!e||e==pass)o.push(i+1);if(k.back){if(pass==1){pass=2;i=from-1;e=0}else if(!e||e==2){pass=1;from=i+1}}else if(e==2&&pass==2&&!(K[i+1]||{}).end&&((K[i+1]||{}).stop||i==n-1)){pass=1;from=i+1;e=0}}return o.join(' ')}
// which bars, in which order: "1-8 1-7 9". Bars count from 1, a short bar before the first full one counts too
const order=(s,n)=>s?s.split(/\s+/).flatMap(r=>{const[a,b]=r.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,i)=>a+i)}):Array.from({length:n},(_,i)=>i+1);
// every note as {at: when it starts, in steps of the game, m: pitch, bar}
function sheetNotes(s){const step=frac(s.h.step),o=[];let at=F(0),tie=null;for(const b of order(s.h.play,s.bars.length)){if(!s.bars[b-1])throw Error('the sheet has no bar '+b);for(const n of s.bars[b-1]){if(n.m!=null&&!(tie!=null&&tie==n.m))o.push({at:num(at)/num(step),m:n.m,bar:b});tie=n.tie?n.m:null;at=add(at,n.d)}}const z=o[0]?.at||0;/* where the first bar line comes after the first note */let bl=0,x=F(0);for(const b of order(s.h.play,s.bars.length)){x=s.bars[b-1].reduce((a,n)=>add(a,n.d),x);if(num(x)/num(step)>z+.01){bl=num(x)/num(step)-z;break}}for(const n of o)n.at-=z;return{notes:o,len:num(at)/num(step)-z,line:bl}}
const gameNotes=t=>{const o=[];let at=0;t.m.split('|').forEach((b,i)=>{for(const w of b.trim().split(/\s+/)){if(!w)continue;const m=/^([A-G.])(#?)(\d?)(?:\/(\d+))?$/.exec(w);if(m[1]!='.')o.push({at,m:12*(+m[3]+1)+PC[m[1]]+(m[2]?1:0),bar:i+1});at+=+m[4]||1}});const z=o[0]?.at||0;for(const n of o)n.at-=z;return{notes:o,len:at-z,z}};
// the game may play in another key: find the shift that fits most notes, then list what differs
function compare(t,s){const a=gameNotes(t),b=sheetNotes(s),tol=s.h.round?.51:.01,near=(x,y)=>Math.abs(x-y)<tol,out=[];let shift=0,best=-1;
 for(let k=-30;k<=30;k++){let n=0,i=0;for(const x of b.notes){while(i<a.notes.length&&a.notes[i].at<x.at-tol)i++;if(a.notes[i]&&near(a.notes[i].at,x.at)&&a.notes[i].m==x.m+k)n++}if(n>best){best=n;shift=k}}
 let i=0,j=0;while(i<a.notes.length||j<b.notes.length){const x=a.notes[i],y=b.notes[j];
  if(x&&y&&near(x.at,y.at)){if(x.m!=y.m+shift)out.push({bar:x.bar,at:x.at,sheet:y.bar,why:`plays ${name(x.m)}, sheet says ${name(y.m+shift)}`});i++;j++}
  else if(!y||x&&x.at<y.at){out.push({bar:x.bar,at:x.at,why:`extra note ${name(x.m)}`});i++}
  else{out.push({bar:(a.notes.filter(n=>n.at<=y.at).at(-1)||{bar:1}).bar,at:y.at,sheet:y.bar,why:`missing note ${name(y.m+shift)}`});j++}}
 const step=num(frac(s.h.step)),M=s.h.M=='C'?1:s.h.M=='C|'?1:s.h.M?num(frac(s.h.M)):0,gb=t.bar*step;
 if(!M)out.push({bar:0,at:0,why:'the sheet has no time signature (M:)'});
 else{const k=gb/M;if(!near(k,Math.round(k))&&!near(1/k,Math.round(1/k))||/^(3|6|9|12)\//.test(s.h.M)!=(t.bar%3==0))out.push({bar:0,at:0,why:`a bar is ${t.bar} steps, which does not fit the sheet's ${s.h.M} time`});
  // both must have their strong beats in the same place
  const w=Math.min(gb,M)/step,d=((t.pick-a.z-b.line)%w+w)%w;if(!near(d,0)&&!near(d,w))out.push({bar:0,at:0,why:`the bars start in the wrong place: ${t.pick-a.z} steps before bar 1, the sheet has ${b.line}`})}
 // speed: within a fifth of the sheet's
 const q=/^(?:"[^"]*"\s*)?(\d+\/\d+)\s*=\s*(\d+)(?:-(\d+))?/.exec(s.h.Q||'');let bpm=Math.round(60000/t.ms*step*4),want=null;
 if(!q&&!s.h.nospeed)out.push({bar:0,at:0,why:'the sheet has no speed (Q:)'});
 else if(q){const k=num(frac(q[1]))*4,lo=q[2]*k,hi=(q[3]||q[2])*k;want=lo==hi?lo:lo+'-'+hi;if(bpm<lo*.8||bpm>hi*1.2)out.push({bar:0,at:0,why:`speed is ${bpm} quarter notes a minute, the sheet says ${want}`})}
 return{out,same:best,total:b.notes.length,shift,bpm,want}}
function songs(){const w={};new Function('window',fs.readFileSync(path.join(__dirname,'../docs/js/songs.js'),'utf8'))(w);return w.KQSONGS}
// one result for each song: ok, or the list of what differs, or "no sheet music"
// Some sites let us read their sheets but not post them again, and this repository is public. Those sheets live in PRIVATE, and
// checked.json keeps a mark of each song that passed: change one note, the beat or the speed, and the mark no longer fits
const PRIVATE=process.env.SONG_SHEETS||'/mnt/project-files/song-sheets/',MARKS=path.join(DIR,'checked.json');
const mark=t=>require('crypto').createHash('sha1').update([t.m,t.ms,t.bar,t.pick].join('~')).digest('hex').slice(0,12);
const marks=()=>fs.existsSync(MARKS)?JSON.parse(fs.readFileSync(MARKS,'utf8')):{};
function check(filter,pub){const sheets=new Map(),done=marks();for(const d of pub||!fs.existsSync(PRIVATE)?[DIR]:[DIR,PRIVATE])for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.abc'))){const s=readAbc(fs.readFileSync(path.join(d,f),'utf8'));s.file=f;s.private=d!=DIR;if(!s.h.song)continue; /* sheet music kept for a song that isn't written yet */if(!s.h.step)throw Error(f+' needs %%step');if(sheets.has(s.h.song))throw Error(f+': there are two sheets for '+s.h.song);sheets.set(s.h.song,s)}
 const T=songs(),res=T.map(t=>{const s=sheets.get(t.n);sheets.delete(t.n);if(!s)return done[t.n]?{name:t.n,file:done[t.n].sheet,source:done[t.n].source,marked:done[t.n].mark==mark(t),changed:done[t.n].mark!=mark(t),bad:[],allowed:[]}:{name:t.n,missing:1};
  const r=compare(t,s),ok=s.h.allow.map(a=>{const m=/^bars?\s+([\d, -]+):\s*(.{8,})$/.exec(a);if(!m)throw Error(s.file+': write "%%allow bar 4: the reason"');return order(m[1].replace(/,/g,' ').trim())}).flat();
  return{name:t.n,file:s.file,source:s.h.S||s.h.F,allowed:r.out.filter(d=>ok.includes(d.bar)),bad:r.out.filter(d=>!ok.includes(d.bar)),same:r.same,total:r.total,bpm:r.bpm,want:r.want,nospeed:s.h.nospeed,private:s.private,mark:mark(t)}});
 for(const s of sheets.values())res.push({name:s.h.song,file:s.file,orphan:1});
 return filter?res.filter(r=>(r.name+' '+(r.file||'')).toLowerCase().includes(filter.toLowerCase())):res}
module.exports={check,readAbc,compare,songs,sheetNotes,gameNotes};
if(require.main===module){let bad=0;const all=check(process.argv.slice(2).find(a=>a[0]!='-'));
 if(process.argv.includes('--mark')){const d=marks();for(const r of all)if(r.private&&r.bad&&!r.bad.length)d[r.name]={sheet:r.file,source:r.source,mark:r.mark};fs.writeFileSync(MARKS,JSON.stringify(d,null,1)+'\n')}
 for(const r of all){
  if(r.missing){bad++;console.log(`✗ ${r.name}: NO SHEET MUSIC in src/tunes`);continue}
  if(r.changed){bad++;console.log(`✗ ${r.name}: changed since it was checked. Its sheet (${r.file}) is not in this repository: ${r.source}. Put it in ${PRIVATE}, then run with --mark`);continue}
  if(r.marked){console.log(`✓ ${r.name}: not changed since it was checked (${r.source})`);continue}
  if(r.orphan){console.log(`- ${r.name} (${r.file}): sheet with no song, the name must match exactly`);continue}
  if(r.bad.length)bad++;console.log(`${r.bad.length?'✗':'✓'} ${r.name}: ${r.same}/${r.total} notes match, speed ${r.bpm} (${r.nospeed?'NOT CHECKED, '+r.nospeed:'sheet '+r.want})${r.allowed.length?`, ${r.allowed.length} allowed`:''}`);
  for(const d of r.bad.slice(0,process.argv.includes('-v')?999:12))console.log(d.bar==0?`    ${d.why}`:`    bar ${d.bar} step ${d.at}: ${d.why}${d.sheet?` (sheet bar ${d.sheet})`:''}`)}
 console.log(bad?bad+' to fix':'All songs match their sheet music.');process.exitCode=bad?1:0}
