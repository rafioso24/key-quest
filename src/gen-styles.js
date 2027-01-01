const fs=require('fs');
const src=fs.readFileSync('/mnt/project-files/typing-game/index.html','utf8');
const art=src.slice(src.indexOf('/* ---------- art'),src.indexOf('/* ---------- icons'));
const A=new Function(art+';return{E,P,L,R,G,girl,uni,castle,tree,bloom,cloud,hill,IT,W}')();
const{E,P,L,R,G,girl,uni,castle,tree,bloom,cloud,hill}=A;
const inner=(s,x,y,k,o='')=>`<g transform="translate(${x} ${y}) scale(${k})" ${o}>${s.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g>`;
const star=(x,y,r,f,o='')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return P(d+'Z',f,o)};
const T=1024,H=680;
// html text on a letter carrier
const let_=(x,y,s,t,c,f,o='')=>`<div style="position: absolute; left: ${x-s/2}px; top: ${y-s/2}px; width: ${s}px; height: ${s}px; display: flex; align-items: center; justify-content: center; font-family: ${f}; font-weight: 700; font-size: ${Math.round(s*.78)}px; line-height: 1; color: ${c}; ${o}">${t}</div>`;
const page=(file,o)=>{const keys=[...'ASDFGHJKL'].map(k=>{const on=k=='F'||k=='J';return`<button style="width: 72px; height: 72px; padding: 0; font-family: ${o.abc}; font-weight: 700; font-size: 38px; line-height: 1; color: ${on?o.onInk:o.keyInk}; background: ${on?o.onBg:o.keyBg}; ${o.keyCss} ${on?o.onCss||'':''}">${k}</button>`}).join('\n');
 const stars=[1,1,0].map((f,i)=>star(22+i*44,24,20,f?o.st[0]:o.st[1],`stroke="${o.st[2]}" stroke-width="3" stroke-linejoin="round"`)).join('');
 const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${o.title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@700&family=${o.font}&display=swap">
<style>
body{margin:0}
a{color:#333}a:hover{color:#000}
</style>
</helmet>
<div style="position: relative; width: ${T}px; height: ${H}px; overflow: hidden; background: ${o.bg}; font-family: ${o.ui}">
<svg viewBox="0 0 ${T} ${H}" width="${T}" height="${H}" aria-hidden="true" style="position: absolute; left: 0; top: 0">${o.svg}</svg>
${o.letters}
<div style="position: absolute; left: 24px; top: 20px; right: 24px; display: flex; justify-content: space-between; align-items: center">
<h1 style="margin: 0; font-size: ${o.hs||34}px; line-height: 1.1; font-weight: 700; color: ${o.hudInk}; ${o.tagCss}">${o.h1}</h1>
<div style="display: flex; align-items: center; gap: 14px; font-size: 30px; font-weight: 700; color: ${o.hudInk}; ${o.tagCss}"><svg width="134" height="48" viewBox="0 0 134 48" role="img" aria-label="2 of 3 stars">${stars}</svg><span>92%</span></div>
</div>
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 112px; display: flex; gap: 10px; justify-content: center; align-items: center; ${o.trayCss}">
${keys}
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${T},"height":${H}}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>`;fs.writeFileSync('project/'+file,html)};
const AND="Andika, 'Comic Sans MS', sans-serif";
const fly=(x,y,k,a,b,ink='#2a2140')=>G(x,y,k,P('M0 0C-20 -46 -66 -44 -60 -12C-58 6 -30 10 0 4Z',a)+P('M0 0C20 -46 66 -44 60 -12C58 6 30 10 0 4Z',a)+P('M0 4C-26 8 -48 20 -38 38C-26 52 -6 28 0 8Z',b)+P('M0 4C26 8 48 20 38 38C26 52 6 28 0 8Z',b)+E(0,6,5,20,ink)+L('M-2 -12Q-8 -28 -16 -30M2 -12Q8 -28 16 -30',ink,3));

/* 1 paper cutout */
{const sh='filter="url(#p)"',g=b=>`<g ${sh}>${b}</g>`;
const scal=(y,c,n,r)=>P(`M0 ${y}`+Array.from({length:n},()=>`a${T/n/2} ${r} 0 0 1 ${T/n} 0`).join('')+`V${H}H0Z`,c);
const pet=(x,y,s,c,c2)=>G(x,y,s,g([0,60,120,180,240,300].map(a=>E(0,-34,23,26,c,`transform="rotate(${a})"`)).join(''))+g(E(0,0,34,34,c2)));
page('Main.dc.html',{title:'1 Paper cutout',h1:'Royal garden',font:'Grandstander:wght@700',ui:"Grandstander, 'Trebuchet MS', sans-serif",abc:AND,bg:'#9fdcd8',
svg:`<defs><filter id="p" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="3" dy="6" stdDeviation="4" flood-color="#173a44" flood-opacity=".38"/></filter></defs>`+g(E(512,330,470,330,'#b9e9e2'))+g(E(512,370,370,290,'#d6f3e6'))+g(E(512,410,270,240,'#fff6d6'))+g(cloud(170,170,1.3,'#fff',1))+g(cloud(870,150,1.1,'#fff',1))+g(scal(430,'#a5d48d',7,46))+g(castle(700,500,1.05,'#ffe3ea','#f8c3d1','#e8447a'))+g(scal(486,'#6fbb6d',9,34))+g(tree(930,540,1,'#ff9dbd','#ee7ba1'))+inner(girl({}),80,205,1.55,sh)+g(scal(548,'#3f9a5c',11,26))+[[60,560,1,'#fff'],[420,566,1.1,'#ffb02e'],[540,560,.9,'#ff7fa8'],[975,566,1.1,'#fff']].map(a=>g(bloom(...a))).join('')+g(fly(420,420,.8,'#ffb02e','#ff7f50'))+g(fly(900,300,.7,'#4f8fe0','#9cc6ff'))+pet(500,170,1.15,'#e8447a','#fffaf0')+pet(650,290,1.15,'#ffb02e','#fffaf0')+pet(800,190,.9,'#4f8fe0','#fffaf0'),
letters:let_(500,170,70,'F','#2a2140',AND)+let_(650,290,70,'J','#2a2140',AND)+let_(800,190,56,'F','#2a2140',AND),
hudInk:'#2a2140',tagCss:'background: #fffaf0; padding: 8px 20px; border-radius: 12px; box-shadow: 3px 6px 8px rgba(23,58,68,.35)',st:['#ffc21a','#e6dccb','#c98500'],
keyBg:'#fffaf0',keyInk:'#2a2140',onBg:'#ffc21a',onInk:'#2a2140',keyCss:'border: 0; border-radius: 14px; box-shadow: 2px 5px 6px rgba(20,40,30,.4);',onCss:'transform: translateY(-8px);',trayCss:'background: #2c7a4b'})}

/* 2 watercolor */
{const w=(b,o=.9)=>`<g filter="url(#w)" opacity="${o}">${b}</g>`;
const drop=(x,y,s,c)=>w(G(x,y,s,P('M0 -74C26 -40 46 -16 46 12C46 40 26 56 0 56C-26 56 -46 40 -46 12C-46 -16 -26 -40 0 -74Z',c)),.85);
const baller=G(250,172,.88,
 w(P('M-14 236C-18 300 -12 350 -6 424L10 424C14 350 16 300 14 236Z','#eebfa0')+P('M6 236C40 280 78 300 60 340C48 364 20 356 6 330L10 318C26 336 40 338 42 326C48 306 10 286 -8 244Z','#eebfa0'))+w(P('M-9 380L-6 430L10 430L13 380Z','#e8799b'))+
 w(P('M-22 176C-120 180 -176 220 -168 246C-110 236 -100 268 -56 254C-20 274 20 274 56 254C100 268 110 236 168 246C176 220 120 180 22 176Z','#f6a8bf'),.75)+w(P('M-22 176C-90 190 -130 214 -126 230C-60 224 60 224 126 230C130 214 90 190 22 176Z','#e8799b'),.6)+
 w(P('M-28 108C-10 120 10 120 28 108L24 180Q0 190 -24 180Z','#d9557f'))+w(L('M-26 112C-70 80 -74 10 -14 -42M26 112C70 80 74 10 14 -42','#eebfa0',15))+w(R(-9,84,18,28,5,'#e3ac8b'))+
 w(E(0,54,37,40,'#f4cdb0'),1)+w(P('M-38 50C-42 4 42 4 38 50C26 26 -20 22 -38 50Z','#6a3b2a')+E(0,2,19,17,'#6a3b2a'))+w(E(-20,8,8,8,'#d9557f')+E(20,8,8,8,'#d9557f')))+G(250,172,.88,L('M-20 58q6 6 12 0M8 58q6 6 12 0M-8 74q8 7 16 0','#4a2c2a',3)+E(-24,68,7,5,'#e8799b','opacity=".5"')+E(24,68,7,5,'#e8799b','opacity=".5"'));
page('Watercolor.dc.html',{title:'2 Watercolor storybook',h1:'Ballet by the lake',font:'Delius&family=Andika:wght@700',hs:36,ui:"Delius, 'Trebuchet MS', sans-serif",abc:AND,bg:'#fffdf7',
svg:`<defs><filter id="w" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="16" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.1 0 0 0 -.5" result="m"/><feComposite in="m" in2="d" operator="in" result="lite"/><feMerge><feMergeNode in="d"/><feMergeNode in="lite"/></feMerge></filter></defs>`+
 w(P('M0 60C200 20 420 90 620 40S940 30 1024 70V330C840 300 700 350 500 320S120 360 0 320Z','#a9d8e6'),.75)+w(E(820,150,70,70,'#ffd98a'),.9)+w(P('M0 330C140 250 260 270 400 320S700 260 1024 300V420H0Z','#9ccf9c'),.8)+w(P('M0 400C200 380 400 410 600 395S900 380 1024 400V580H0Z','#7cc0d4'),.85)+w(P('M0 520C240 490 480 540 700 510S940 520 1024 500V680H0Z','#86bd7c'),.9)+
 [[60,520],[110,540],[460,545],[930,520],[980,540],[860,548]].map(([x,y],i)=>w(L(`M${x} ${y+30}V${y-40}`,'#4f9463',6)+[0,72,144,216,288].map(a=>E(x,y-58,12,17,['#e8799b','#f4a24f','#b98ad6'][i%3],`transform="rotate(${a} ${x} ${y-44})"`)).join(''))).join('')+baller+
 w(fly(430,250,.9,'#f4a24f','#e8799b'))+w(fly(900,360,.8,'#7f8fd6','#b9a7ea'))+drop(540,190,1.15,'#4aa3c9')+drop(690,330,1.15,'#d9557f')+drop(820,220,.9,'#4f9463'),
letters:let_(540,194,74,'F','#fff',AND)+let_(690,334,74,'J','#fff',AND)+let_(820,224,58,'F','#fff',AND),
hudInk:'#3a3350',tagCss:'background: rgba(255,253,247,.88); padding: 6px 18px; border-radius: 26px 20px 28px 18px',st:['#f4b93f','#efe7da','#b98520'],
keyBg:'#fffdf7',keyInk:'#3a3350',onBg:'#f7c45a',onInk:'#3a3350',keyCss:'border: 3px solid #b9cfc0; border-radius: 22px 18px 24px 19px;',onCss:'border-color: #d9557f;',trayCss:'background: #e3efe0'})}

/* 3 candy pop */
{const K='#4a1236',o=`stroke="${K}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`,o5=`stroke="${K}" stroke-width="6" stroke-linejoin="round"`;
const face=(x,y,k)=>G(x,y,k,E(-26,0,8,10,K)+E(26,0,8,10,K)+E(-23,-4,3,3,'#fff')+E(29,-4,3,3,'#fff')+P('M-12 8Q0 26 12 8Z','#e0265e',`stroke="${K}" stroke-width="4" stroke-linejoin="round"`)+E(-46,12,11,7,'#ff8fb5')+E(46,12,11,7,'#ff8fb5'));
const scoop=(x,y,r,c)=>P(`M${x-r} ${y+20}C${x-r-6} ${y-r} ${x+r+6} ${y-r} ${x+r} ${y+20}C${x+r+14} ${y+40} ${x+r-20} ${y+58} ${x+r*.6} ${y+38}C${x+r*.4} ${y+64} ${x+r*.05} ${y+60} ${x} ${y+40}C${x-r*.2} ${y+62} ${x-r*.5} ${y+62} ${x-r*.6} ${y+38}C${x-r+10} ${y+58} ${x-r-14} ${y+40} ${x-r} ${y+20}Z`,c,o)+L(`M${x-r*.62} ${y-r*.3}Q${x-r*.4} ${y-r*.6} ${x-r*.1} ${y-r*.66}`,'#fff',10);
const spr=(pts)=>pts.map(([x,y,a],i)=>R(x,y,22,9,4,['#ffe14d','#31c3c0','#fff','#ff4f8b'][i%4],`transform="rotate(${a} ${x} ${y})"`)).join('');
const cherry=(x,y,s)=>G(x,y,s,L('M6 -44Q20 -84 52 -92',K,8)+P('M50 -94Q86 -110 92 -74Q66 -66 50 -94Z','#4fc76a',o5)+E(0,0,56,54,'#f0284f',o)+E(-26,-28,10,7,'#ffb3c5'));
const cookie=(x,y,s)=>G(x,y,s,E(0,0,62,60,'#e8a64f',o)+E(0,0,45,43,'#fbd08a')+[[-46,-22],[44,-26],[50,20],[-44,28],[0,52],[4,-51]].map(([a,b])=>E(a,b,7,7,'#7a3b1d')).join(''));
const straw=(x,y,s)=>G(x,y,s,P('M0 66C-60 34 -70 -30 -40 -42Q0 -58 40 -42C70 -30 60 34 0 66Z','#ff4f6d',o)+P('M0 -38L-38 -56L-14 -60L0 -80L14 -60L38 -56Z','#4fc76a',o5));
page('Candy.dc.html',{title:'3 Candy pop',h1:'Ice cream shop',font:'Chango',hs:30,ui:"Chango, 'Arial Rounded MT Bold', sans-serif",abc:"'Arial Rounded MT Bold', 'Baloo 2', Andika, sans-serif",bg:'#ff9cc2',
svg:Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,b=a+Math.PI/16;return P(`M260 330L${(260+1100*Math.cos(a)).toFixed()} ${(330+1100*Math.sin(a)).toFixed()}L${(260+1100*Math.cos(b)).toFixed()} ${(330+1100*Math.sin(b)).toFixed()}Z`,'#ffb5d2')}).join('')+P('M0 500H1024V680H0Z','#31c3c0',o)+Array.from({length:9},(_,i)=>P(`M${i*128-64} 500h64v26a32 32 0 0 1 -64 0Z`,'#fff',o5)).join('')+
 `<g transform="translate(40 92) scale(.84)">`+P('M150 392L256 640L362 392Z','#f2b35c',o)+L('M186 412L296 540M240 404L324 490M326 412L216 540M272 404L190 490','#c77a2a',6)+scoop(256,350,118,'#ff7fab')+scoop(256,238,102,'#8ff0d8')+scoop(256,140,82,'#fff1c9')+spr([[180,300,20],[330,310,-40],[196,190,-30],[320,200,40],[214,110,30],[300,120,-20]])+face(256,262,1.15)+cherry(256,64,.62)+'</g>'+
 cherry(510,200,1.1)+cookie(680,330,1.1)+straw(840,210,.95)+star(420,360,22,'#ffe14d',o5)+star(930,380,26,'#ffe14d',o5)+star(620,210,18,'#ffe14d',o5),
letters:let_(508,200,80,'F','#fff',"Andika, sans-serif")+let_(680,330,80,'J','#4a1236',"Andika, sans-serif")+let_(840,206,68,'F','#fff',"Andika, sans-serif"),
hudInk:'#4a1236',tagCss:'background: #fff; padding: 8px 20px; border-radius: 30px; border: 6px solid #4a1236',st:['#ffe14d','#f4dce7','#4a1236'],
keyBg:'#fff',keyInk:'#4a1236',onBg:'#ffe14d',onInk:'#4a1236',keyCss:'border: 6px solid #4a1236; border-radius: 24px; box-shadow: 0 6px 0 #4a1236;',onCss:'transform: translateY(-6px);',trayCss:'background: #31c3c0'})}

/* 4 stained glass */
{const K='#17131f',k=(w=7)=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`;
const arch=(x,w,y,b)=>`M${x} ${b}V${y+w*.55}C${x} ${y+w*.2} ${x+w*.3} ${y+w*.05} ${x+w/2} ${y}C${x+w*.7} ${y+w*.05} ${x+w} ${y+w*.2} ${x+w} ${y+w*.55}V${b}Z`;
const panes=(cx,cy,cols,n,r)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283,b=(i+1)/n*6.283;return P(`M${cx} ${cy}L${cx+r*Math.cos(a)|0} ${cy+r*Math.sin(a)|0}L${cx+r*Math.cos(b)|0} ${cy+r*Math.sin(b)|0}Z`,cols[i%cols.length],k(5))}).join('')+[150,260,370].map(q=>E(cx,cy,q,q,'none',k(5))).join('');
const rose=(x,y,s,c,d)=>G(x,y,s,P('M-64 30C-86 54 -60 74 -36 56ZM64 30C86 54 60 74 36 56Z','#2f9e57',k(6))+[0,72,144,216,288].map(a=>E(0,-36,34,32,a%144?c:d,`transform="rotate(${a})" ${k(6)}`)).join('')+E(0,0,37,37,'#fff3d6',k(6)));
const fc=(x,y,skin)=>E(x,y,34,40,skin,k(5))+L(`M${x-20} ${y-2}q7 6 14 0M${x+6} ${y-2}q7 6 14 0M${x-9} ${y+17}q9 7 18 0M${x} ${y+2}v8`,K,3)+E(x-20,y+11,6,4,'#e2705f','opacity=".5"')+E(x+20,y+11,6,4,'#e2705f','opacity=".5"');
const halo=(x,y)=>E(x,y,74,74,'#ffc53d',k(6))+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return L(`M${x+50*Math.cos(a)|0} ${y+50*Math.sin(a)|0}L${x+72*Math.cos(a)|0} ${y+72*Math.sin(a)|0}`,K,4)}).join('');
const sr=(x,y,s)=>G(x,y,s,[0,90,180,270].map(a=>E(0,-12,13,12,'#f0487f',`transform="rotate(${a})" ${k(5)}`)).join('')+E(0,0,7,7,'#ffd3df',k(4)));
const lily=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${P('M0 0C-16 -14 -20 -34 -14 -48L0 -36L14 -48C20 -34 16 -14 0 0Z','#fff',k(4))+E(0,-34,4,6,'#ffc53d')}</g>`;
const cross=(x,y)=>P(`M${x-6} ${y-30}h12v18h16v12h-16v40h-12v-40h-16v-12h16Z`,'#8a5a34',k(4));
// St. Therese: brown habit, cream cloak, black veil, roses. St. Kateri: braids, buckskin dress, red shawl, lilies, cross
const ther=halo(165,205)+P('M165 150C112 150 104 210 100 300L230 300C226 210 218 150 165 150Z','#33303f',k())+P('M110 262C70 330 58 440 54 568H276C272 440 260 330 220 262Q165 300 110 262Z','#f6ead0',k())+P('M140 284C126 380 122 480 120 568H210C208 480 204 380 190 284Z','#8a5638',k())+P('M165 166C128 166 124 220 130 256Q165 286 200 256C206 220 202 166 165 166Z','#fff',k(5))+fc(165,212,'#f6cfae')+cross(165,350)+E(140,366,15,12,'#f6cfae',k(4))+E(190,366,15,12,'#f6cfae',k(4))+[[126,392],[160,402],[196,394],[144,420],[180,424],[162,446]].map(a=>sr(a[0],a[1],1)).join('');
const kat=halo(859,205)+P('M859 158C812 158 808 210 812 262H906C910 210 906 158 859 158Z','#2a1e22',k())+P('M816 276C790 360 776 470 772 568H946C942 470 928 360 902 276Q859 298 816 276Z','#d79a5b',k())+P('M812 268C770 330 752 440 750 540L806 548C810 450 826 360 859 306C892 360 908 450 912 548L968 540C966 440 948 330 906 268Q859 296 812 268Z','#c9322f',k())+L('M764 500L808 508M954 500L910 508','#ffc53d',8)+R(848,238,22,40,6,'#b9774b',k(4))+fc(859,210,'#c98a5c')+P('M824 204C826 168 850 166 859 170C868 166 892 168 894 204C886 186 872 180 859 178C846 180 832 186 824 204Z','#2a1e22',k(4))+P('M822 236C808 270 808 320 816 356L832 352C828 310 830 270 838 246ZM896 236C910 270 910 320 902 356L886 352C890 310 888 270 880 246Z','#2a1e22',k(4))+L('M811 290l20 4M811 320l18 3M907 290l-20 4M907 320l-18 3','#31a8b8',6)+cross(859,350)+E(836,372,14,12,'#c98a5c',k(4))+E(882,372,14,12,'#c98a5c',k(4))+L('M836 384L822 470M882 384L896 470','#2f9e57',7)+lily(842,420,-18)+lily(822,452,-34)+lily(880,420,18)+lily(898,452,34)+`<g>${[790,820,850,880,910].map(x=>L(`M${x} 548v18`,'#fff3d6',5)).join('')}</g>`;
page('StainedGlass.dc.html',{title:'4 Stained glass',h1:'Saints and roses',font:'Almendra:wght@700',hs:36,ui:"Almendra, Georgia, serif",abc:AND,bg:'#17131f',
svg:`<defs><clipPath id="c"><path d="${arch(322,380,20,568)}"/></clipPath><clipPath id="a"><path d="${arch(34,262,88,568)}"/></clipPath><clipPath id="b"><path d="${arch(728,262,88,568)}"/></clipPath><radialGradient id="l" cx=".5" cy=".35" r=".7"><stop stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`+
 `<g clip-path="url(#a)">${panes(165,205,['#1f6fb5','#2f8fc9','#16538f'],18,520)}<g transform="translate(13 48) scale(.92)">${ther}</g></g><g clip-path="url(#b)">${panes(859,205,['#1c8a86','#2fa89a','#146a6c'],18,520)}<g transform="translate(69 48) scale(.92)">${kat}</g></g><g clip-path="url(#c)">${panes(512,300,['#1f4fa8','#3b7fd0','#173a80','#5aa3e0'],24,560)}${E(512,300,58,58,'#ffc53d',k())}</g>`+[arch(322,380,20,568),arch(34,262,88,568),arch(728,262,88,568)].map(d=>P(d,'url(#l)',`stroke="#c9973a" stroke-width="12"`)).join('')+
 rose(440,210,1.05,'#f0487f','#d42a66')+rose(590,340,1.05,'#ff8a3c','#ef6a1f')+rose(440,460,.85,'#f0487f','#d42a66'),
letters:let_(440,210,70,'F','#17131f',AND)+let_(590,340,70,'J','#17131f',AND)+let_(440,460,58,'F','#17131f',AND),
hudInk:'#17131f',tagCss:'background: #ffdf8f; padding: 4px 18px; border: 5px solid #17131f; outline: 3px solid #c9973a',st:['#f0487f','#fff3d6','#17131f'],
keyBg:'#8cc4ea',keyInk:'#17131f',onBg:'#ffc53d',onInk:'#17131f',keyCss:'border: 5px solid #000; outline: 2px solid #c9973a; border-radius: 6px;',onCss:'box-shadow: 0 0 26px #ffc53d;',trayCss:'background: #17131f'})}

/* 5 crayon */
{let n=0,defs='';const scr=(d,c,a=35)=>{const id='s'+n++;defs+=`<pattern id="${id}" width="26" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(${-a})"><path d="M0 4Q6 1 13 4T26 4" stroke="${c}" stroke-width="6.5" fill="none"/></pattern>`;return P(d,c,'opacity=".35"')+P(d,`url(#${id})`)+P(d,'none',`stroke="${c}" stroke-width="5"`)};
const circ=(x,y,r,ry=r)=>`M${x-r} ${y}a${r} ${ry} 0 1 0 ${2*r} 0a${r} ${ry} 0 1 0 ${-2*r} 0Z`;
const K='#3b3355',ln=(d,c,w=7)=>L(d,c,w);
const wheel=(x,y)=>P(circ(x,y,72),'none',`stroke="${K}" stroke-width="9"`)+P(circ(x,y,62),'none','stroke="#e4572e" stroke-width="5"')+[0,45,90,135].map(a=>{const c=60*Math.cos(a*.01745),s=60*Math.sin(a*.01745);return ln(`M${x-c} ${y-s}L${x+c} ${y+s}`,'#8d86a3',3)}).join('');
const art=scr(circ(905,150,46),'#f7b500')+Array.from({length:10},(_,i)=>{const a=i*.628;return ln(`M${905+60*Math.cos(a)|0} ${150+60*Math.sin(a)|0}L${905+84*Math.cos(a)|0} ${150+84*Math.sin(a)|0}`,'#f7b500',8)}).join('')+scr('M0 500Q260 470 520 498T1024 484V690H0Z','#5fb548',20)+scr('M610 130q10 -40 50 -30q30 -34 66 0q44 -6 40 34q-10 24 -60 18q-70 12 -96 -22Z','#8cc9ee')+
 '<g transform="translate(18 92) scale(.84)">'+wheel(140,452)+wheel(374,452)+ln('M140 452L212 340H326L374 452M212 340L256 452H140M256 452L326 340M374 452L318 300H356','#1f8fd1',11)+ln('M196 338H236','#3b3355',14)+scr('M352 312h70l-10 52h-52Z','#c8823a',0)+[[366,300,'#e4572e'],[388,292,'#f7b500'],[408,302,'#a24fc0']].map(([x,y,c])=>scr(circ(x,y,13),c)).join('')+
 ln('M222 304Q262 360 258 450M246 300Q280 340 290 400','#f0689a',8)+scr('M150 268C160 210 250 200 280 250C290 300 220 326 180 306L122 300Z','#ff7fb0')+ln('M268 246C318 220 262 160 292 120C304 102 330 100 340 116','#ff7fb0',24)+scr(circ(330,112,30,26),'#ff7fb0')+scr('M356 106C392 108 394 136 376 150C372 130 362 124 350 124Z','#f7b500',0)+P('M374 126Q394 124 376 152Q368 136 374 126Z',K)+E(336,104,6,7,K)+ln('M262 266Q300 290 340 302','#ff7fb0',13)+scr('M296 88L310 52L328 70L342 42L352 74L372 62L364 94Z','#f7b500',10)+ln('M170 262Q200 284 240 270M176 244Q206 262 246 248','#d83f7f',5)+'</g>'+
 [[48,560,'#e4572e'],[470,560,'#a24fc0'],[960,560,'#f0689a'],[30,420,'#f7b500']].map(([x,y,c])=>ln(`M${x} ${y}V${y-50}`,'#2f8a3a',6)+[0,72,144,216,288].map(a=>{const r=a*.01745;return scr(circ(x+16*Math.cos(r),y-58+16*Math.sin(r),10),c)}).join('')+E(x,y-58,8,8,'#f7b500')).join('')+
 [[540,200,'#f7b500'],[700,320,'#8fd16a'],[840,290,'#ffa3c4']].map(([x,y,c],i)=>scr(circ(x,y,i==2?48:62),c,60)+ln(`M${x} ${y+(i==2?50:64)}q-14 24 4 44t0 34`,K,4)).join('');
page('Crayon.dc.html',{title:'5 Crayon drawing',h1:'Flamingo bike ride',font:'Schoolbell',hs:38,ui:"Schoolbell, 'Comic Sans MS', cursive",abc:AND,bg:'#fdfbf4',
svg:`<defs><filter id="k" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="8"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 -4 0 0 2.75" result="g"/><feComposite in="d" in2="g" operator="in"/></filter>${defs}</defs><g filter="url(#k)">${art}</g>`,
letters:let_(540,200,84,'F','#2b2440',AND)+let_(700,320,84,'J','#2b2440',AND)+let_(840,290,66,'F','#2b2440',AND),
hudInk:'#2b2440',tagCss:'background: #fdfbf4; padding: 4px 16px; border: 4px solid #e4572e; border-radius: 18px 26px 16px 28px',st:['#f7b500','#fdfbf4','#3b3355'],
keyBg:'#fdfbf4',keyInk:'#2b2440',onBg:'#ffd84d',onInk:'#2b2440',keyCss:'border: 4px solid #1f8fd1; border-radius: 16px 22px 14px 24px;',onCss:'border-color: #e4572e; transform: rotate(-3deg);',trayCss:'background: #cfe9c3'})}

/* 6 clay toy */
{const cl=s=>s.replace(/<(ellipse|path|rect) /g,(m,t)=>`<${t} filter="url(#y)" `);
const big=s=>s.replace(/<(ellipse|path|rect) /g,(m,t)=>`<${t} filter="url(#z)" `);
const ball=(x,y,s,c)=>G(x,y,s,big(E(0,0,64,62,c))+cl(E(0,0,42,40,'#fffaf3')));
const cl0=(x,y,s,c='#fff')=>big(G(x,y,s,P('M-96 30C-120 30 -124 -10 -92 -14C-92 -50 -46 -60 -28 -38C-10 -70 50 -64 52 -26C90 -40 116 0 92 24C84 34 60 30 50 30Z',c)));
const spark=(x,y,r,c)=>cl(star(x,y,r,c,`stroke="${c}" stroke-width="10" stroke-linejoin="round"`));
page('Clay.dc.html',{title:'6 Clay toys',h1:'Unicorn sky',font:'Fredoka:wght@700',hs:36,ui:"Fredoka, 'Arial Rounded MT Bold', sans-serif",abc:AND,bg:'#8ed3ea',
svg:`<defs>${[['y',3.5,3,4],['z',9,6,10]].map(([i,b,s,o])=>`<filter id="${i}" x="-25%" y="-25%" width="150%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="b"/><feSpecularLighting in="b" surfaceScale="${s}" specularConstant=".55" specularExponent="14" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="hi"/><feOffset in="b" dx="${-o}" dy="${-o}" result="of"/><feComposite in="SourceAlpha" in2="of" operator="out" result="in"/><feFlood flood-color="#5a2a5e" flood-opacity=".3"/><feComposite in2="in" operator="in" result="sh"/><feGaussianBlur in="sh" stdDeviation="${b/2}"/><feComposite in2="SourceAlpha" operator="in" result="shade"/><feDropShadow in="SourceGraphic" dx="0" dy="${o*.8}" stdDeviation="${o*.7}" flood-color="#2b4f6e" flood-opacity=".3" result="ds"/><feMerge><feMergeNode in="ds"/><feMergeNode in="shade"/><feMergeNode in="hi"/></feMerge></filter>`).join('')}<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#62bfe6"/><stop offset="1" stop-color="#ffe3ec"/></linearGradient></defs>`+R(0,0,T,H,0,'url(#k)')+
 ['#ff7a7a','#ffb15c','#ffe070','#7fd89a','#6fb6f2'].map((c,i)=>`<path d="M${330+i*38} 600A${330-i*38} ${400-i*38} 0 0 1 ${990-i*38} 600" fill="none" stroke="${c}" stroke-width="40" filter="url(#z)"/>`).join('')+cl0(120,130,.8)+cl0(930,140,.65)+cl0(900,540,1.6)+cl0(430,565,1.5,'#ffe9f1')+inner(cl(uni()),50,160,1.75)+cl0(150,580,1.9)+cl0(690,600,1.7,'#fff')+ball(520,190,1.1,'#ff6f9c')+ball(670,330,1.1,'#ffb02e')+ball(815,230,.9,'#27b3a8')+spark(430,300,18,'#ffd34d')+spark(900,330,20,'#ffd34d')+spark(610,120,15,'#fff')+spark(560,440,16,'#fff'),
letters:let_(520,190,70,'F','#3a2452',AND)+let_(670,330,70,'J','#3a2452',AND)+let_(815,230,58,'F','#3a2452',AND),
hudInk:'#3a2452',tagCss:'background: #fff; padding: 8px 22px; border-radius: 30px; box-shadow: inset -4px -6px 10px rgba(90,42,94,.16), 0 8px 14px rgba(43,79,110,.3)',st:['#ffc53d','#eadff0','#e09b12'],
keyBg:'#fff',keyInk:'#3a2452',onBg:'#ffd04a',onInk:'#3a2452',keyCss:'border: 0; border-radius: 24px; box-shadow: inset -5px -7px 10px rgba(90,42,94,.2), inset 4px 4px 6px #fff, 0 6px 8px rgba(90,42,94,.3);',onCss:'transform: translateY(-6px);',trayCss:'background: #ff9dbf; box-shadow: inset 0 8px 12px rgba(255,255,255,.5)'})}

const f=['Main','Watercolor','Candy','StainedGlass','Crayon','Clay'],t=['1 Paper cutout','2 Watercolor storybook','3 Candy pop','4 Stained glass','5 Crayon drawing','6 Clay toys'],boards={};
f.forEach((n,i)=>boards[n+'.dc.html']={x:i%3*(T+80),y:(i/3|0)*(H+120),w:T,h:H,title:t[i]});
fs.writeFileSync('project/canvas.json',JSON.stringify({v:3,createdOnFiles:{v:1,at:'2027-01-01T01:20:00Z'},title:'Girl mode style options',launch:{view:'canvas'},pages:[],boards,order:f.map(n=>n+'.dc.html'),notes:{h:{x:0,y:-260,text:'Girl mode: pick a style, 1 to 6',kind:'title1',maxW:3232}},designSystems:[]}));
