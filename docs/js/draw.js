// pictures drawn in code: hands, keyboard, ice cream
(function(){const K='#4a1236';const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,S=w=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const FC=['#ff9fb0','#ffc96b','#9fe09a','#8fcbff','#fff','#8fcbff','#9fe09a','#ffc96b','#ff9fb0'];
// a 1000-wide box: ten home-row keys, 100 apart. tip [x], knuckle [x]
const HF={a:[50,128,96],s:[150,190,52],d:[250,252,30],f:[350,314,48],j:[650,686,48],k:[750,748,30],l:[850,810,52],';':[950,872,96]},HK=Object.keys(HF);
const KC=c=>FC[KQ.FINGER[c]],SKIN='#ffe2c9';
const hands=(y,act=[],done=null)=>{const thick=(d,c,w,cls='')=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+12}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const f=c=>{const[x,k,dy]=HF[c],on=act.includes(c),col=on?'#ffe14d':!done||done.includes(c)?KC(c):SKIN,t=y+14;return`<g class="fg ${on?'on':''}">${thick(`M${k} ${y+250}Q${(x+k)/2+(x-k)*.25} ${y+110+dy*.5} ${x} ${t}`,col,50)}<ellipse cx="${x}" cy="${t-6}" rx="15" ry="12" fill="#fff" opacity=".75"/></g>`};
 const palm=m=>`<g ${m?'transform="translate(1000 0) scale(-1 1)"':''}>${thick(`M330 ${y+330}Q390 ${y+290} 432 ${y+222}`,SKIN,48)}<path d="M96 ${y+240}Q220 ${y+190} 346 ${y+240}Q372 ${y+330} 330 ${y+430}L320 ${y+560}H130L118 ${y+430}Q82 ${y+330} 96 ${y+240}Z" fill="${SKIN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`;
 return palm(0)+palm(1)+HK.map(f).join('')};
const big=(act,done)=>`<svg viewBox="-12 -14 1024 470" role="img" aria-label="Two hands resting on the home keys">${[...'asdfghjkl;'].map((c,i)=>{const on=act.includes(c),h=HF[c];return`<g data-k="${c}" class="bk ${on?'on':''}"><rect x="${i*100+4}" y="4" width="92" height="130" rx="22" fill="${K}"/><rect x="${i*100+4}" y="0" width="92" height="122" rx="22" fill="${on?'#ffe14d':h?(!done||done.includes(c)?KC(c):'#fff'):'#d5efee'}" stroke="${K}" stroke-width="6"/><text x="${i*100+50}" y="62" text-anchor="middle" font-size="58" font-weight="700" font-family="Andika,Comic Sans MS,sans-serif" fill="${h?K:'#47777a'}">${c.toUpperCase()}</text>${c=='f'||c=='j'?`<rect x="${i*100+34}" y="72" width="32" height="7" rx="3" fill="${K}"/>`:''}</g>`}).join('')}<rect x="385" y="318" width="230" height="62" rx="20" fill="#fff" stroke="${K}" stroke-width="6"/>${`<g pointer-events="none">${hands(100,act,done)}</g>`}${(done||[]).map(c=>{const x=HF[c][0];return`<g pointer-events="none"><circle cx="${x+32}" cy="4" r="17" fill="#2fa66a" stroke="${K}" stroke-width="5"/><path d="M${x+24} 4l6 7 10 -12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`}).join('')}</svg>`;
const scoop=(x,y,r,c,w=7)=>P(`M${x-r} ${y+r*.17}C${x-r*1.05} ${y-r} ${x+r*1.05} ${y-r} ${x+r} ${y+r*.17}C${x+r*1.12} ${y+r*.34} ${x+r*.83} ${y+r*.5} ${x+r*.6} ${y+r*.33}C${x+r*.4} ${y+r*.55} ${x+r*.05} ${y+r*.52} ${x} ${y+r*.34}C${x-r*.2} ${y+r*.54} ${x-r*.5} ${y+r*.54} ${x-r*.6} ${y+r*.33}C${x-r*.9} ${y+r*.5} ${x-r*1.12} ${y+r*.34} ${x-r} ${y+r*.17}Z`,c,S(w))+P(`M${x-r*.62} ${y-r*.28}Q${x-r*.4} ${y-r*.56} ${x-r*.1} ${y-r*.62}`,'none',`stroke="#fff" stroke-width="${w}" stroke-linecap="round"`);
const TOP={ // drawn in a 100 x 100 box
 cherry:P('M54 20Q62 2 84 4','none',S(6))+P('M78 6Q100 -4 99 18Q84 22 78 6Z','#4fc76a',S(5))+E(50,58,40,38,'#f0284f',S(6)),
 straw:P('M50 98C10 76 2 40 20 32Q50 20 80 32C98 40 90 76 50 98Z','#ff4f6d',S(6))+P('M50 34L24 22L42 20L50 4L58 20L76 22Z','#4fc76a',S(5)),
 cookie:E(50,52,43,42,'#e8a64f',S(6))+[[18,44],[82,42],[80,70],[20,72],[38,16],[64,17]].map(([x,y])=>E(x,y,5,5,'#7a3b1d')).join(''),
 star:P('M50 4L64 34L97 38L73 61L79 94L50 78L21 94L27 61L3 38L36 34Z','#ffe14d',S(6)),
 berry:E(50,54,42,41,'#5b7be0',S(6))+P('M34 20L44 26L50 16L57 26L67 20L62 34H39Z','#3d57b5',S(4)),
 candy:P('M14 30L2 16V82L14 68ZM86 30L98 16V82L86 68Z','#31c3c0',S(5))+E(50,50,39,38,'#ff7fab',S(6))};
const FL=['#ff7fab','#8ff0d8','#fff1c9','#b9a2f0','#ffb15c'],plate=E(50,56,27,27,'#fffaf3');
const SP=[[150,262,84],[150,176,72],[150,102,58]],PL=[[90,234],[210,234],[150,300],[108,176],[196,170],[150,212],[122,98],[180,98],[150,150]];
const coneBase=()=>P('M78 296L150 472L222 296Z','#f2b35c',S(8))+P('M98 312L176 408M146 306L204 352M202 312L124 408M154 306L96 352','none','stroke="#c77a2a" stroke-width="5" stroke-linecap="round"');
const face=E(-22,0,7,9,K)+E(22,0,7,9,K)+E(-20,-3,2.500,2.500,'#fff')+E(24,-3,2.500,2.500,'#fff')+P('M-10 8Q0 23 10 8Z','#e0265e',S(3.500))+E(-40,11,10,6,'#ff8fb5')+E(40,11,10,6,'#ff8fb5');
const starI=f=>`<svg viewBox="0 0 100 100" class="${f?'in':''}">${P('M50 4L64 34L97 38L73 61L79 94L50 78L21 94L27 61L3 38L36 34Z',f?'#ffe14d':'#f1dce6',S(6))}</svg>`;
window.KQD={K,FC,HF,HK,hands,big,scoop,TOP,FL,plate,SP,PL,coneBase,face,starI}})();
// where a picture lives: a file, or a bundle when the page is packed into few files
window.KQI=n=>window.KQP?.[n]||`art/${n}.webp`;
