// pictures drawn in code: hands, keyboard, ice cream
(function(){const K='#4a2b1f';const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,S=w=>`stroke="#6b3a24" stroke-opacity=".22" stroke-width="${w*.4}" stroke-linejoin="round" stroke-linecap="round"`;
const FC=['#ff9fb0','#ffc96b','#9fe09a','#8fcbff','#fff','#8fcbff','#9fe09a','#ffc96b','#ff9fb0'];
// the hands are pictures made by src/hands.js, in a box 1000 wide with ten home keys 100 apart.
// each finger: key, its picture's [left, width], and a soft line under it that glows when it is that finger's turn
const HF={a:[13,146,'M52 112L60 168L76 232'],s:[106,131,'M150 106L153 160L161 232'],d:[201,112,'M250 104L250 160L253 232'],f:[273,124,'M351 106L346 160L338 232'],j:[603,124,'M649 106L654 160L662 232'],k:[687,112,'M750 104L750 160L747 232'],l:[763,131,'M850 106L847 160L839 232'],';':[841,146,'M948 112L940 168L924 232']},HK=Object.keys(HF),KX=c=>'asdfghjkl;'.indexOf(c)*100+50;
const KC=c=>FC[KQ.FINGER[c]],img=(n,x,y,w,h)=>`<image href="${KQI(n)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const hands=(act=[])=>img('hands',0,70,1000,480)+HK.map((c,i)=>`<g class="fg ${act.includes(c)?'on':''}" data-f="${c}"><path class="gl" d="${HF[c][2]}"/>${img('hand'+i,HF[c][0],70,HF[c][1],270)}</g>`).join('');
const keyB=(x,y,w,f,t,tc,o='')=>`<rect x="${x+4}" y="${y+6}" width="${w-8}" height="92" rx="20" fill="#a8653f"/><rect x="${x+4}" y="${y}" width="${w-8}" height="90" rx="20" fill="${f}" stroke="#a8653f" stroke-opacity=".25" stroke-width="3"/>`+(t?`<text x="${x+w/2}" y="${y+51}" text-anchor="middle" font-size="48" font-weight="700" font-family="Andika,Comic Sans MS,sans-serif" fill="${tc}">${t}</text>`:'')+o;
const big=(act,done)=>`<svg viewBox="-12 -14 1024 560" role="img" aria-label="${KQL.t('Two hands resting on the home keys')}">${[...'asdfghjkl;'].map((c,i)=>{const on=act.includes(c),h=HF[c];return`<g data-k="${c}" class="bk ${on?'on':''}">${keyB(i*100,0,100,on?'#ffc94a':h?(!done||done.includes(c)?KC(c):'#fff'):'#e7cdb9',c.toUpperCase(),h?K:'#6b4a38',c=='f'||c=='j'?`<rect x="${i*100+34}" y="61" width="32" height="6" rx="3" fill="${K}"/>`:'')}</g>`}).join('')}<g pointer-events="none">${[...'zxcvbnm,.'].map((c,i)=>keyB(i*100+50,102,100,'#f0dfd0',c.toUpperCase(),'#b79c8a')).join('')}${keyB(254,278,492,'#fff')}${hands(act)}</g>${(done||[]).map(c=>{const x=KX(c);return`<g pointer-events="none"><circle cx="${x+32}" cy="6" r="17" fill="#2fa66a" stroke="${K}" stroke-width="5"/><path d="M${x+24} 6l6 7 10 -12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`}).join('')}</svg>`;
const scoop=(x,y,r,c,w=7)=>P(`M${x-r} ${y+r*.17}C${x-r*1.05} ${y-r} ${x+r*1.05} ${y-r} ${x+r} ${y+r*.17}C${x+r*1.12} ${y+r*.34} ${x+r*.83} ${y+r*.5} ${x+r*.6} ${y+r*.33}C${x+r*.4} ${y+r*.55} ${x+r*.05} ${y+r*.52} ${x} ${y+r*.34}C${x-r*.2} ${y+r*.54} ${x-r*.5} ${y+r*.54} ${x-r*.6} ${y+r*.33}C${x-r*.9} ${y+r*.5} ${x-r*1.12} ${y+r*.34} ${x-r} ${y+r*.17}Z`,c,S(w))+P(`M${x-r*.62} ${y-r*.28}Q${x-r*.4} ${y-r*.56} ${x-r*.1} ${y-r*.62}`,'none',`stroke="#fff" stroke-width="${w}" stroke-linecap="round"`);
const TOP={ // drawn in a 100 x 100 box
 cherry:P('M54 20Q62 2 84 4','none','stroke="#6b3a24" stroke-width="5" stroke-linecap="round"')+P('M78 6Q100 -4 99 18Q84 22 78 6Z','#4fc76a',S(5))+E(50,58,40,38,'#f0284f',S(6)),
 straw:P('M50 98C10 76 2 40 20 32Q50 20 80 32C98 40 90 76 50 98Z','#ff4f6d',S(6))+P('M50 34L24 22L42 20L50 4L58 20L76 22Z','#4fc76a',S(5)),
 cookie:E(50,52,43,42,'#e8a64f',S(6))+[[18,44],[82,42],[80,70],[20,72],[38,16],[64,17]].map(([x,y])=>E(x,y,5,5,'#7a3b1d')).join(''),
 star:P('M50 4L64 34L97 38L73 61L79 94L50 78L21 94L27 61L3 38L36 34Z','#ffc94a',S(6)),
 berry:E(50,54,42,41,'#5b7be0',S(6))+P('M34 20L44 26L50 16L57 26L67 20L62 34H39Z','#3d57b5',S(4)),
 candy:P('M14 30L2 16V82L14 68ZM86 30L98 16V82L86 68Z','#4fb3a9',S(5))+E(50,50,39,38,'#ff7fab',S(6))};
const FL=['#ff7fab','#8ff0d8','#fff1c9','#b9a2f0','#ffb15c'],plate=E(50,56,27,27,'#fffaf3');
const SP=[[150,262,84],[150,176,72],[150,102,58]],PL=[[90,234],[210,234],[150,300],[108,176],[196,170],[150,212],[122,98],[180,98],[150,150]];
const coneBase=()=>P('M78 296L150 472L222 296Z','#f2b35c',S(8))+P('M98 312L176 408M146 306L204 352M202 312L124 408M154 306L96 352','none','stroke="#c77a2a" stroke-width="5" stroke-linecap="round"');
const face=E(-22,0,7,9,K)+E(22,0,7,9,K)+E(-20,-3,2.500,2.500,'#fff')+E(24,-3,2.500,2.500,'#fff')+P('M-10 8Q0 23 10 8Z','#e0265e',S(3.500))+E(-40,11,10,6,'#ff8fb5')+E(40,11,10,6,'#ff8fb5');
const starI=f=>`<svg viewBox="0 0 100 100" class="${f?'in':''}">${P('M50 4L64 34L97 38L73 61L79 94L50 78L21 94L27 61L3 38L36 34Z',f?'#ffc94a':'#f1dce6',S(6))}</svg>`;
window.KQD={K,FC,HF,HK,hands,big,scoop,TOP,FL,plate,SP,PL,coneBase,face,starI}})();
// where a picture lives: a file, or a bundle when the page is packed into few files
window.KQI=n=>window.KQP?.[n]||`art/${n}.webp`;
