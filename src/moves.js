/* ---- real moves: each character gets its own poses, shown one after the other for each right key. Loaded after dolls.js ---- */
// A(side, elbow x y, hand x y) and K(hip x, knee x y, foot x y, foot turn) draw arms and legs; a pose is a list of them
const T=require('../docs/js/themes.js'),MV={},MVB=[-90,-70,380,370];
const lk=o=>o.f==doll?{c:o.o.body=='tutu'||o.o.body=='leo'?o.o.tights||o.o.skin||'#f5d0b2':o.o.col||o.o.top||'#e8527f',w:o.o.body=='tutu'||o.o.body=='leo'?10:14,shoe:o.o.shoe||'#5b3a5c',skin:o.o.skin||'#f5d0b2',sl:o.o.sl||o.o.skin||'#f5d0b2',aw:11,h:7}:{c:o.o.col||o.o.top,w:14,shoe:o.o.shoe||o.o.m,skin:o.o.m,sl:o.o.sl||o.o.m,aw:13,h:8};
// p: l,r = arms [ex,ey,hx,hy]; a,b = legs [kx,ky,fx,fy,turn]; rot = whole turn; y = up or down; air = in the air; pr = turn of the thing in the right hand; o = other changes
function mv(n,id,p,to=n){const g=REG[n];if(!g)throw Error('no figure '+n);const k=lk(g),o={...g.o},long=['gown','robe','tail'].includes(o.body);
 const am=(s,[ex,ey,hx,hy])=>L(`M${s} 126Q${ex} ${ey} ${hx} ${hy}`,k.sl,k.aw)+E(hx,hy,k.h,k.h,k.skin),l=p.l||[64,146,62,182],r=p.r||[142,132,153,97];
 o.AR=am(85,l)+am(115,r);
 const ft=p.foot||((x,y,t=0,d=1)=>E(x+4*d,y+2,14,8,k.shoe,`transform="rotate(${t} ${x} ${y})"`));
 if(!long){const lg=(h,q,d)=>q?L(`M${h} 186L${q[0]} ${q[1]}L${q[2]} ${q[3]}`,k.c,k.w)+ft(q[2],q[3],q[4]||0,d):'';o.LG=lg(92,p.a||[91,236,90,284],-1)+lg(108,p.b||[109,236,110,284],1)}
 if(p.prop!=null)o.prop=p.prop;else if(o.prop)o.prop=`<g transform="translate(${r[2]-153} ${r[3]-97}) rotate(${p.pr||0} 153 97)">${o.prop}</g>`;
 o.noShadow=1;o.T=`translate(${p.x||0} ${p.y||0}) rotate(${p.rot||0} 100 ${p.piv||160})`;if(p.front)o.front=p.front;if(p.sad)o.sad=1;Object.assign(o,p.o||{});
 const sh0=p.noS?'':E(100+(p.sx||0),294,p.air?38:p.sw||54,p.air?4:6,`rgba(0,0,0,${p.air?.11:.18})`);
 const b=(p.behind||'')+sh0+g.f(o)+(p.over||'');lastFig=null;put(`m-${to}-${id}`,b,MVB);(MV[to]??=[]).push(id)}
const many=(n,list)=>Object.entries(list).forEach(([id,p])=>mv(n,id,p));
// a small copy of another character, for hugs and help
const mini=(n,x,y,s,f=1)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">${REG[n].f({...REG[n].o,noShadow:1})}</g>`;
const whoosh=(...d)=>L(d.join(''),'#fff',5,'opacity=".75"');
const UP={l:[44,86,52,34],r:[156,86,148,34]},OUT={l:[50,122,12,122],r:[150,122,188,122]};
/* gymnastics */
many('gym0',{
 hand:{...{l:[62,80,76,28],r:[138,80,124,28]},a:[92,236,94,282,70],b:[108,236,106,282,-70],rot:175,prop:'',sw:60},
 cart:{l:[44,84,40,34],r:[156,84,160,34],a:[60,230,26,262,60],b:[140,230,174,262,-60],rot:148,y:-6,prop:''},
 split:{...UP,a:[40,192,-14,196,80],b:[160,192,214,196,-80],y:90,prop:'',sw:110},
 scale:{...OUT,a:[40,176,-16,160,90],b:[104,236,102,282],rot:0,prop:''},
 land:{l:[56,84,40,38],r:[144,84,160,38],a:[92,236,92,284],b:[108,236,108,284],prop:''}});
/* ice skating */
const iceT={a:[92,232,88,276],foot:(x,y,t)=>skF(x,y+2,t)};
many('skate0',{
 glide:{...iceT,l:[50,130,10,140],r:[150,116,190,104],b:[104,232,112,276],a:[62,228,14,232,62],rot:7},
 spin:{...iceT,l:[46,84,92,12],r:[154,84,108,12],a:[97,232,98,276],b:[152,212,112,234,30],over:L('M30 244Q100 272 170 244M44 262Q100 284 156 262','#fff',5,'opacity=".8"')},
 lift:{...iceT,l:[50,112,10,100],r:[152,110,192,92],a:[46,166,-10,128,118],b:[104,232,104,276],rot:10},
 jump:{...iceT,l:[66,150,102,148],r:[134,150,98,156],a:[88,232,104,270,14],b:[112,232,94,272,-8],y:-34,air:1,over:L('M40 276Q100 290 160 276','#fff',4,'opacity=".7"')},
 bow:{...iceT,l:[46,140,16,164],r:[154,140,184,164],b:[104,232,108,276],a:[70,226,52,262,24],y:8}});
/* the baker: everything happens in front of the apron */
const bowl=(x,y)=>P(`M${x-38} ${y}H${x+38}Q${x+34} ${y+40} ${x} ${y+42}Q${x-34} ${y+40} ${x-38} ${y}Z`,'#6fb7e8')+E(x,y,38,8,'#fff3d6')+L(`M${x-28} ${y+18}Q${x} ${y+28} ${x+28} ${y+18}`,'#fff',4),
 tabl=R(18,226,164,14,5,'#c98a50')+R(30,238,12,54,3,'#a8683a')+R(158,238,12,54,3,'#a8683a');
many('cookies0',{
 pour:{l:[60,160,76,190],r:[150,140,142,138],prop:'',front:P('M118 118L150 112L158 148L126 154Z','#fff')+P('M118 118L108 124L122 134Z','#fff')+L('M112 130Q98 156 100 184','#fff7e0',7)+bowl(100,186)},
 stir:{l:[56,160,66,196],r:[146,142,124,152],prop:'',front:L('M124 146L104 186','#c98a50',7)+bowl(100,186)+L('M74 176Q100 164 126 176','#ffe9a8',4)},
 roll:{l:[56,160,52,206],r:[144,160,148,206],prop:'',front:tabl+E(100,222,52,8,'#ffe2b0')+R(62,200,76,17,8,'#d99a5a')+R(42,205,22,8,4,'#a8683a')+R(136,205,22,8,4,'#a8683a')},
 deco:{l:[60,160,70,196],r:[146,140,128,150],prop:'',front:tabl+P('M56 226V196Q100 184 144 196V226Z','#f3c58c')+P('M52 198Q52 184 100 184Q148 184 148 198Q142 210 134 200Q124 212 114 201Q104 213 94 201Q84 212 74 200Q62 211 52 198Z','#ff9cc2')+P('M118 138L142 150L112 178Z','#fff')+E(112,180,5,5,'#ef4a6a')+E(78,188,5,5,'#ef4a6a')+E(95,185,5,5,'#ffd34d')},
 done:{l:[54,140,62,120],r:[146,140,138,120],prop:'',front:E(100,122,54,7,'#cfd9e2')+[[66,108],[88,104],[112,104],[134,108],[100,92]].map(([x,y])=>E(x,y,14,11,'#d99a50')+E(x-4,y-2,2.4,2.4,'#5b3320')+E(x+4,y+2,2.4,2.4,'#5b3320')+E(x+2,y-5,2.2,2.2,'#5b3320')).join('')}});
/* the vet, with a patient */
const tb=R(112,232,126,12,5,'#9fd0d6')+R(124,242,10,52,3,'#6fa9b2')+R(216,242,10,52,3,'#6fa9b2');
many('vet0',{
 heart:{l:[62,150,64,186],r:[146,140,158,178],prop:'',sx:30,sw:90,behind:tb+mini('pets0',126,98,.46),front:L('M104 154Q132 196 158 180','#4a3a55',3.6)+E(160,180,8,8,'#aab4c2')},
 wrap:{l:[104,160,146,196],r:[140,150,160,196],prop:'',sx:30,sw:90,behind:tb+mini('pets1',128,98,.46),front:R(146,196,17,24,5,'#fff')+L('M148 203h13M148 211h13','#ef4a5c',2.6)},
 hug:{l:[70,166,112,178],r:[136,168,86,186],prop:'',o:{extra:REG.vet0.o.extra},front:`<g transform="translate(58 104) scale(.42)">${REG.pets0.f({...REG.pets0.o,noShadow:1})}</g>`+L('M85 126Q52 164 96 196',SK[0]&&'#fff',11)+E(99,196,7,7,SK[0])+L('M115 126Q150 164 108 186','#fff',11)+E(104,186,7,7,SK[0])},
 treat:{l:[62,150,64,186],r:[150,140,170,150],prop:'',sx:30,sw:90,behind:tb+mini('bunny0',140,92,.47),front:P('M164 142Q170 134 178 138L182 166Q168 160 164 142Z','#ff8a3c')+L('M170 138L164 126M174 136L176 124','#4fb56a',4)},
 yes:{...UP,a:[80,236,70,284],b:[120,236,130,284],y:-16,air:1,prop:''}});
/* horses: one slender body, legs in real steps */
function horseD(o,p={}){const{c='#b9773a',d=sh(c,-.22),mane='#4a2818',muz=sh(c,.45),hoof='#3b2a2a',horn,wing}=o,q=p.legs||[[84,214,72,246,64,270,66,312,0],[206,206,214,244,208,270,212,312,0],[92,214,104,250,88,272,96,312,0],[196,212,204,246,200,272,204,312,0]];
 const lg=([hx,hy,kx,ky,fx,fy,x,y,t],c)=>L(`M${hx} ${hy}Q${kx} ${ky} ${fx} ${fy}L${x} ${y}`,c,14)+`<g transform="translate(${x} ${y+5}) rotate(${t})">${P('M-9 -7H9L12 9H-12Z',hoof)}</g>`,m=Array.isArray(mane)?mane:[mane,sh(mane,.14),sh(mane,-.1)],ty=p.tail||0;
 const neck=p.neck||0;
 return(p.noS?'':E(150,332,p.air?70:94,p.air?5:8,`rgba(0,0,0,${p.air?.1:.16})`))+`<g transform="translate(0 ${p.y||0}) rotate(${p.rot||0} 146 200)">`+yn(lg(q[2],d)+lg(q[3],d))+yn([0,1,2].map(i=>L(`M76 ${186+i*5}C${30-i*6} ${180+i*8-ty} ${42-i*6-ty*.4} ${232+i*6-ty*1.4} ${16+i*9-ty*.5} ${270+i*6-ty*2}`,m[i%m.length],13)).join(''))
 +yn(P('M72 200C72 174 104 168 138 172C162 174 176 166 190 142C200 124 208 106 220 92L250 108C246 138 236 170 222 196C208 222 176 226 150 222C124 220 104 232 88 226C76 222 72 212 72 200Z',c))+yn(lg(q[0],c)+lg(q[1],c))
 +`<g transform="rotate(${neck} 226 120)">`+yn((horn?P('M240 46L262 4L250 52Z','#ffc53d')+L('M247 34L256 36M251 24L259 25','#fff3c0',3):'')+P('M218 50L226 24L238 48Z',c)+P('M214 84C210 58 232 44 250 54C262 62 272 84 286 98C294 110 284 122 270 118C254 114 240 120 228 116C218 110 214 98 214 84Z',c)+P('M268 86C276 90 292 102 288 113C282 123 264 120 258 112C254 102 258 88 268 86Z',muz)+P('M224 48L228 34L234 47Z',sh(c,.35)))+yn([0,1,2,3,4].map(i=>L(`M${228-i*8} ${50+i*21}C${200-i*6} ${56+i*21} ${206-i*9} ${84+i*20} ${184-i*6} ${92+i*20}`,m[i%m.length],12)).join('')+L('M232 50Q250 52 248 70',m[0],9))+dotE(250,82,5)+E(279,106,2.4,3,'#6b3c20')+L(p.sad?'M264 117Q272 111 280 116':'M264 114Q274 119 282 113','#6b3c20',2.6)+(o.blush?E(256,100,7,5,'#ff7f8a','opacity=".4"'):'')+'</g>'
 +(o.saddle?yn(P('M118 170Q142 184 168 166L172 196Q142 210 114 198Z',o.saddle)+E(143,172,24,7,sh(o.saddle,.25))):'')+'</g>'}
const HVB=[0,0,300,340],HVW=[-40,-44,384,384],HMV={
 walk:{legs:[[84,214,60,244,46,268,34,308,10],[206,206,222,240,228,266,240,306,-8],[92,214,108,246,104,272,118,312,0],[196,212,190,246,182,268,172,308,12]]},
 trot:{legs:[[84,214,64,240,40,252,26,286,40],[206,206,236,226,246,246,238,278,20],[92,214,110,248,106,276,112,312,0],[196,212,196,250,190,276,188,312,0]],y:-8,tail:10},
 gallop:{legs:[[84,210,50,226,26,238,-6,256,70],[210,204,244,214,262,226,290,246,-50],[92,212,62,236,44,254,16,280,60],[200,208,232,226,246,244,272,268,-44]],y:-26,air:1,tail:34,rot:-2},
 jump:{legs:[[84,212,56,238,32,246,8,266,66],[208,204,240,206,250,224,228,240,60],[94,214,68,246,46,258,24,282,60],[200,208,230,216,236,236,214,248,64]],y:-30,rot:-20,air:1,tail:24},
 rear:{legs:[[84,214,72,246,64,270,66,312,0],[206,200,246,186,262,204,244,228,50],[92,214,104,250,94,272,98,312,0],[200,204,240,204,250,226,228,244,50]],rot:-34,y:-14,tail:-8}};
const HZ={horse0:{c:'#b9773a'},horse1:{c:'#f0e2cc',mane:'#a8683a',hoof:'#6b4a35'},rodeo1:{c:'#9c5b2c',mane:'#2f1c14',saddle:'#ef4a3c'},unicorn0:{c:'#ffffff',d:'#dfe3ee',mane:['#ff8fb8','#ffc86a','#8fd0f0'],muz:'#ffd9e4',hoof:'#4fc0ba',horn:1,blush:1}};
for(const n in HZ){put(n,horseD(HZ[n]),HVB);for(const id in HMV){const p={...HMV[id]};if(id=='rear')p.legs=p.legs.map((l,i)=>i%2?l:null).map((l,i)=>l||HMV.rear.legs[i]);put(`m-${n}-${id}`,horseD(HZ[n],p),HVW);(MV[n]??=[]).push(id)}put(`m-${n}-sad`,horseD(HZ[n],{neck:38,sad:1}),HVW)}
/* flamingo */
function flam(p={}){const pk='#ff7fb0',lt='#ff9fc4',dk='#ef6a9c',leg=p.legs||['M92 190V246L92 300','M112 190V246L112 300'],nk=p.neck||'M150 152C200 130 138 92 156 58C168 36 192 40 194 60',hd=p.head||[190,58,0],ft=d=>{const m=/(-?[\d.]+)[ ,](-?[\d.]+)$/.exec(d);return p.nofeet?'':L(`M${m[1]} ${m[2]}h16M${m[1]} ${m[2]}l12 5`,dk,5)};
 return E(104,304,p.air?40:56,p.air?4:6,`rgba(0,0,0,${p.air?.1:.16})`)+`<g transform="translate(0 ${p.y||0}) rotate(${p.rot||0} 104 160)">`+yn(leg.map(d=>L(d,dk,7)+ft(d)).join(''))+yn(p.back||'')+yn(P('M30 158C10 150 2 166 6 176C16 172 24 178 34 178Z',pk)+P('M28 170C24 138 56 120 96 124C130 122 166 132 164 160C160 190 122 200 92 196C62 194 34 190 28 170Z',pk))+yn(L(nk,pk,19))+`<g transform="translate(${hd[0]} ${hd[1]}) rotate(${hd[2]})">`+yn(E(0,0,21,18,pk)+P('M14 -8C36 -12 46 6 36 26C28 14 20 10 10 12Z','#ffe0b0')+P('M37 4Q46 12 34 30Q26 20 30 12Z','#2a2140'))+dotE(2,-4,4.6)+E(-6,7,6,4,'#ff4f7f','opacity=".4"')+'</g>'+yn(p.wing||P('M48 152Q92 134 132 162Q100 190 60 172Z',lt)+L('M66 164Q92 160 112 168',pk,3.5))+'</g>'}
const FVB=[-40,-30,300,344],wg=(x,y,f)=>feath(x,y,8,f<0?-170:-10,f<0?-100:-80,86,128,15,['#ff9fc4','#ffb3d1','#ff8ab8']),FMV={
 one:{legs:['M98 190V246L98 300','M112 190L140 226L108 236']},
 dip:{neck:'M150 156C196 150 214 176 206 214C204 236 206 250 210 262',head:[212,266,58],legs:['M92 190V246L92 300','M112 190V246L112 300']},
 wings:{back:wg(70,150,-1)+wg(104,150,-1)},
 fly:{back:wg(84,150,-1),wing:wg(112,148,-1),legs:['M70 184L20 204L-24 208','M76 190L26 214L-18 222'],nofeet:1,neck:'M150 150C182 148 200 136 214 118',head:[222,106,0],y:-26,air:1,rot:-6},
 step:{legs:['M90 190L70 240L52 296','M114 190L150 226L146 268']}};
put('flamingo0',flam(),FVB);for(const id in FMV){put(`m-flamingo0-${id}`,flam(FMV[id]),FVB);(MV.flamingo0??=[]).push(id)}put('m-flamingo0-sad',flam({neck:'M150 156C190 140 196 160 200 190',head:[204,204,40]}),FVB);
/* ---- everyone else: real moves from each one's job, sport or story ---- */
const ball=(x,y,s=.46)=>G(x-50*s,y-50*s,s,ITEM.soccer+P('M50 32L68 45L61 66H39L32 45Z','#2a2f45')),bball=(x,y)=>E(x,y,10,10,'#fff')+L(`M${x-5} ${y-7}q4 7 0 14M${x+5} ${y-7}q-4 7 0 14`,'#e0383f',2),
 shirt9={extra:REG.soccer0.o.extra.replace(/<rect[^>]*\/>/g,'')},sock=(x,y,t=0,d=1)=>E(x+4*d,y+2,14,8,'#3b3550',`transform="rotate(${t} ${x} ${y})"`);
many('soccer0',{
 drib:{l:[60,150,40,156],r:[146,140,166,128],a:[96,236,88,284],b:[134,228,140,272,-12],prop:ball(176,278),o:shirt9},
 kick:{l:[52,124,22,112],r:[148,136,170,154],a:[88,236,92,284],b:[150,214,190,196,-40],rot:-10,prop:ball(226,158)+whoosh('M196 176L210 168M190 164L204 156'),o:shirt9},
 head:{l:[60,150,44,146],r:[140,150,156,146],a:[84,232,70,272,20],b:[116,232,130,272,-20],y:-24,air:1,prop:ball(112,8),o:shirt9},
 goal:{...UP,a:[62,226,84,262,40],b:[138,226,116,262,-40],y:-22,air:1,prop:'',o:shirt9}});
const bat=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(${t})">${P('M-4 4L-7 -74Q0 -86 7 -74L4 4Z','#d99a4f')}</g>`;
for(const bb of['base0','jack0'])many(bb,{
 ready:{l:[110,150,136,112],r:[146,136,142,102],a:[84,232,72,284],b:[118,232,128,284],prop:bat(140,106,28)},
 swing:{l:[120,140,166,134],r:[146,132,172,140],a:[74,230,58,284],b:[122,232,140,284],prop:bat(170,138,92)+whoosh('M176 168Q226 168 244 150')+bball(244,134)},
 run:{l:[58,140,62,106],r:[146,146,166,172],a:[62,214,30,236,50],b:[142,214,136,262,-20],rot:12,y:-8,prop:''},
 slide:{l:[60,104,38,84],r:[150,150,176,170],a:[60,232,104,246,-50],b:[150,214,214,232,-70],y:42,rot:-22,sw:96,prop:''}});
/* in the water: bodies lie flat */
const wv=y=>L(`M-50 ${y}q16 -12 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0`,'#dff6ff',6)+L(`M-34 ${y+16}q16 -12 32 0t32 0t32 0t32 0t32 0t32 0t32 0`,'#9fdcf5',6),fin=(x,y,t=0,d=1)=>`<g transform="translate(${x} ${y}) rotate(${t})">${P(`M0 -6L${30*d} -12L${34*d} 10L0 8Z`,'#ffd34d')}</g>`;
many('swim0',{
 crawl:{l:[60,90,70,20],r:[146,150,140,190],a:[88,238,82,286,90],b:[112,238,120,284,70],foot:fin,rot:78,y:36,noS:1,over:wv(238)},
 back:{l:[60,90,64,26],r:[140,150,132,190],a:[90,238,92,286,90],b:[110,238,112,286,70],foot:fin,rot:-82,y:36,noS:1,over:wv(238)},
 dive:{l:[76,80,94,14],r:[124,80,106,14],a:[94,238,96,286,80],b:[106,238,104,286,80],foot:fin,rot:142,y:-16,noS:1,over:wv(272)},
 float:{...OUT,a:[74,236,60,280,50],b:[126,236,140,280,10],foot:fin,y:-20,noS:1,over:wv(246)+[[150,40],[166,20],[158,2]].map(([x,y])=>E(x,y,7,7,'#cfeefa','opacity=".8"')).join('')}});
/* pirates */
const chest=(x,y,op)=>R(x,y,76,42,6,'#8a5a34')+R(x+30,y+8,16,18,3,'#ffc53d')+(op?E(x+38,y-2,34,12,'#ffc53d')+[[-18,-6],[0,-12],[18,-6]].map(([a,b])=>E(x+38+a,y+b,8,8,'#ffe27a')).join('')+P(`M${x} ${y-16}Q${x+38} ${y-52} ${x+76} ${y-16}L${x+76} ${y-10}Q${x+38} ${y-42} ${x} ${y-10}Z`,'#a8683a'):P(`M${x} ${y}Q${x+38} ${y-34} ${x+76} ${y}Z`,'#a8683a')),
 spy=`<g transform="rotate(-8 130 78)">${R(116,70,30,15,4,'#8a5a34')+R(142,68,28,19,4,'#ffc53d')+R(166,65,10,25,4,'#8a5a34')}</g>`;
for(const n of['pirate0','fight0','fight1'])many(n,{
 spy:{l:[66,150,70,180],r:[150,120,142,84],prop:spy},
 lunge:{l:[56,140,34,118],r:[150,122,190,120],a:[70,232,40,280],b:[146,222,152,284],prop:`<g transform="translate(38 24) rotate(62 153 97)">${sword2}</g>`,rot:6},
 dig:{l:[104,160,136,172],r:[140,146,150,150],prop:L('M126 130L164 236','#a8683a',7)+P('M152 232L178 224Q186 252 172 266Q156 254 152 232Z','#aab4c2')+E(190,288,34,12,'#c98a50'),rot:6},
 loot:{...UP,prop:'',sx:20,sw:90,behind:chest(142,250,1)}});
const logb=(x,y)=>R(x,y,84,30,12,'#a8683a')+E(x+80,y+15,9,15,'#f0c58f')+E(x+80,y+15,4,7,'#c98a50');
const axe=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(${t})">${L('M0 20L0 -70','#c98a50',7)+P('M2 -72L30 -80Q38 -60 30 -44L2 -52Z','#aab4c2')}</g>`;
many('lumber0',{
 up:{l:[66,80,98,26],r:[140,80,112,22],prop:axe(106,26,-30),sx:30,sw:90,behind:logb(142,262)},
 chop:{l:[110,150,150,170],r:[146,140,160,164],a:[78,236,70,284],b:[120,234,122,284],rot:8,prop:axe(160,180,118),sx:30,sw:90,behind:logb(150,262)+whoosh('M150 90Q206 110 214 170')},
 carry:{l:[60,150,62,182],r:[146,110,140,92],prop:'',front:`<g transform="rotate(-8 140 110)">${logb(104,92)}</g>`,a:[78,234,66,282],b:[122,232,132,282]},
 saw:{l:[110,164,138,196],r:[146,150,160,196],prop:P('M146 184H236L232 206H146Z','#cfd9e2')+L('M150 206l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6','#aab4c2',4)+E(150,194,10,12,'#ef4a3c'),sx:30,sw:90,behind:logb(160,214)+R(176,240,10,54,3,'#8a5a34')+R(214,240,10,54,3,'#8a5a34')}});
const shd=(x,y)=>G(x-64,y-194,1,REG.knight0.o.over);
many('knight0',{
 guard:{l:[96,150,124,160],r:[150,140,168,150],pr:20,o:{over:shd(128,170)},b:[126,230,132,284],a:[76,234,62,284]},
 swing:{l:[60,150,56,186],r:[156,130,188,128],pr:52,a:[74,232,56,284],b:[138,226,146,284],rot:6,over:whoosh('M150 10Q232 40 240 130')},
 high:{l:[60,150,56,186],r:[142,90,132,34],pr:-22,a:[86,236,82,284],b:[114,236,120,284]},
 bow:{l:[90,150,112,160],r:[150,150,170,168],pr:110,a:[66,240,40,278,20],b:[140,232,140,284],rot:16,y:18,o:{over:''}}});
for(const n of['ninja0','ninja1'])many(n,{
 kick:{l:[56,140,62,110],r:[140,140,146,112],a:[90,236,88,284],b:[156,190,210,172,-60],rot:-14},
 punch:{l:[66,146,92,140],r:[150,124,192,124],a:[66,232,38,282],b:[142,226,148,284],over:whoosh('M204 112L220 108M206 124H224M204 136L220 140')},
 leap:{l:[50,104,18,92],r:[150,104,182,92],a:[52,214,70,258,50],b:[150,206,196,214,-50],y:-34,air:1},
 crouch:{l:[46,150,30,188],r:[146,130,160,96],a:[40,234,56,252],b:[160,234,146,252],y:32}});
/* cowboy, astronaut, explorer, hero */
const loop=(x,y,r=40)=>E(x,y,r,r*.38,'none','stroke="#c98a50" stroke-width="6"');
many('rodeo0',{
 twirl:{l:[62,150,60,182],r:[146,90,132,36],o:{back:''},behind:loop(122,-4,62)+L('M132 36L128 14','#c98a50',5)},
 toss:{l:[54,136,26,128],r:[150,116,190,104],a:[76,234,62,284],b:[130,230,140,284],rot:6,o:{back:''},over:L('M196 102Q214 92 222 108','#c98a50',5)+loop(232,124,34)},
 ride:{l:[90,150,128,166],r:[146,90,150,40],a:[122,214,112,244,10],b:[126,216,118,248,10],y:-22,sw:80,o:{back:''},behind:`<g transform="translate(-3 58) scale(.72)">${horseD(HZ.rodeo1,{noS:1})}</g>`},
 hat:{l:[62,150,60,182],r:[150,90,142,48],rot:-5,o:{back:''}}});
const flagU=(x,y)=>L(`M${x} ${y}V${y-150}`,'#b9c3d0',6)+P(`M${x+3} ${y-150}H${x+62}L${x+48} ${y-130}L${x+62} ${y-110}H${x+3}Z`,'#ef4a6a')+starP(x+24,y-130,11,'#ffd34d');
many('space1',{
 float:{...OUT,l:[48,110,16,92],a:[62,222,56,266,30],b:[136,222,160,252,-30],y:-30,air:1,rot:-16},
 hop:{l:[54,110,34,82],r:[146,110,166,82],a:[74,222,92,262,20],b:[126,222,108,262,-20],y:-42,air:1},
 flag:{l:[66,150,60,182],r:[150,140,176,150],prop:flagU(178,292),sx:24,sw:86},
 rock:{l:[74,160,84,172],r:[126,160,116,172],front:P('M72 172L86 146L112 142L130 164L122 186L84 190Z','#aab4c2')+E(94,164,6,5,'#8d99a8')+E(112,172,5,4,'#8d99a8')}});
const pick=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(${t})">${L('M0 20V-60','#8a5a34',7)+P('M-34 -50Q0 -80 34 -50Q0 -62 -34 -50Z','#8d99a8')}</g>`,gemy=(x,y,s=1)=>G(x,y,s,P('M-14 -8L-7 -18H7L14 -8L0 14Z','#7fe0f2')+P('M-14 -8H14L0 14Z','#4fb8e0'));
many('cave0',{
 up:{l:[70,80,98,30],r:[140,80,112,26],prop:pick(106,30,-24),sx:30,sw:90,behind:P('M150 294L168 236L206 226L232 260V294Z','#7b6a8a')+gemy(192,262)},
 hit:{l:[110,150,148,160],r:[148,138,158,152],prop:pick(156,160,96),rot:8,sx:30,sw:90,behind:P('M168 294L184 236L216 228L240 262V294Z','#7b6a8a')+gemy(214,264)+whoosh('M196 222L188 206M212 218L214 200M228 224L238 210')},
 gem:{...UP,prop:gemy(150,18,1.7)+whoosh('M176 4L190 -6M180 22H196M124 4L112 -6')},
 peek:{l:[60,150,58,182],r:[146,140,170,128],prop:L('M170 128V144','#5a3a28',4)+R(158,144,26,32,7,'#ffc53d')+R(163,150,16,20,4,'#fff6b0'),a:[74,234,62,284],b:[130,232,142,284]}});
many('city0',{
 fly:{l:[60,150,58,184],r:[146,80,142,6],a:[92,236,96,282,60],b:[112,222,110,256,50],rot:56,y:-10,air:1,noS:0},
 web:{l:[56,140,58,112],r:[150,118,192,110],a:[70,232,46,282],b:[136,228,144,284],over:L('M200 108L246 84M202 110L250 104M200 114L248 126','#fff',3.5)},
 land:{l:[46,146,28,190],r:[150,110,172,88],a:[40,230,70,258],b:[150,206,150,258],y:30},
 proud:{l:[46,150,78,178],r:[154,150,122,178],a:[78,236,68,284],b:[122,236,132,284]}});
/* artists, singers and grown-up jobs */
const ease=L('M176 120L150 294M210 120L236 294','#a8683a',7)+R(150,110,86,92,4,'#fff')+R(150,198,86,8,2,'#8a5a34');
const pnt=(t)=>({sx:30,sw:90,behind:ease+t});
many('paintr0',{
 high:{l:[64,150,70,178],r:[150,116,172,128],pr:10,...pnt(P('M158 120H228V134H158Z','#6ab8f0'))},
 low:{l:[64,150,70,178],r:[150,150,170,184],pr:60,...pnt(R(158,118,70,40,2,'#a9e2f2')+P('M158 194L180 160L200 180L214 164L228 194Z','#4fb56a'))},
 dab:{l:[64,150,70,178],r:[150,130,178,150],pr:30,...pnt(R(158,118,70,40,2,'#a9e2f2')+P('M158 194L180 160L200 180L214 164L228 194Z','#4fb56a')+E(212,132,10,10,'#ffc53d'))},
 show:{...UP,l:[50,110,30,84],...pnt(R(158,118,70,40,2,'#a9e2f2')+P('M158 194L180 160L200 180L214 164L228 194Z','#4fb56a')+E(212,132,10,10,'#ffc53d')+E(174,186,6,6,'#ff7fab')+E(194,188,6,6,'#fff'))}});
many('pop0',{
 sing:{l:[50,120,18,106],r:[150,140,128,108],pr:-30},
 point:{l:[60,150,64,182],r:[146,90,164,34],rot:-8,prop:L('M74 182L62 166','#4a3a55',8)+E(60,163,10,10,'#aab4c2')},
 guitar:{l:[40,140,64,170],r:[140,166,112,178],prop:'',front:`<g transform="rotate(-24 100 176)">${E(118,178,30,24,'#ef4a6a')+E(92,178,22,18,'#ef4a6a')+E(112,178,9,9,'#4a2b3f')+R(18,172,76,11,4,'#8a5a34')+R(4,168,20,19,4,'#4a2b3f')}</g>`},
 spin:{l:[46,110,20,84],r:[150,110,180,84],rot:9,over:L('M30 250Q100 284 176 246','#fff',5,'opacity=".8"')}});
many('jewel0',{
 thread:{l:[74,160,84,158],r:[132,150,122,150],prop:'',front:L('M84 158Q104 184 122 150','#ffc53d',3)+[[92,168],[103,171],[114,165]].map(([x,y],i)=>E(x,y,5,5,['#ef4a6a','#4f9be8','#4fb56a'][i])).join('')},
 look:{l:[62,150,64,182],r:[150,110,136,72]},
 ring:{...UP,pr:0},
 crown:{l:[70,150,76,150],r:[130,150,124,150],prop:'',front:tiara(100,158,.9)}});
many('dress0',{
 twirl:{...OUT,rot:-8,over:L('M26 252Q100 290 176 248','#fff',5,'opacity=".8"')},
 curtsy:{l:[40,160,42,206],r:[160,160,158,206],y:10},
 hat:{l:[62,150,64,182],r:[150,90,140,48],rot:6},
 show:{l:[70,160,80,160],r:[130,160,120,160],front:P('M84 156L100 146L116 156L112 168L124 214H76L88 168Z','#ffd34d')}});
/* people of the kingdom */
many('princess0',{
 curtsy:{l:[40,160,42,206],r:[160,160,158,206],prop:'',y:10},
 twirl:{...UP,rot:-7,prop:'',over:L('M26 252Q100 290 176 248','#fff',5,'opacity=".8"')},
 magic:{l:[56,140,34,128],r:[150,110,180,92],pr:40,over:[[226,54,10],[240,84,7],[214,26,7]].map(([x,y,r])=>starP(x,y,r,'#ffd34d')).join('')},
 wave:{l:[46,150,78,178],r:[150,100,166,60],prop:'',rot:4}});
many('queen0',{
 wave:{l:[46,150,78,178],r:[150,100,164,62],prop:'',rot:3},
 order:{l:[46,150,78,178],r:[150,120,186,108],pr:38},
 curtsy:{l:[40,160,42,206],r:[160,160,158,206],prop:'',y:10},
 cheer:{...UP}});
many('fairy0',{
 fly:{l:[50,120,18,110],r:[150,104,178,76],pr:20,y:-36,air:1,rot:10},
 dust:{l:[56,140,34,128],r:[150,130,180,124],pr:70,over:[[214,150,9],[196,172,7],[226,178,7],[208,200,8],[190,212,5]].map(([x,y,r])=>starP(x,y,r,'#ffd34d')).join('')},
 up:{...UP,y:-20,air:1},spin:{...OUT,rot:-10,y:-26,air:1}});
many('flowers0',{
 fly:{l:[50,110,18,92],r:[150,110,182,92],y:-40,air:1},glide:{...OUT,rot:16,y:-26,air:1},
 smell:{l:[60,150,64,182],r:[146,140,126,108],front:G(108,70,.34,ITEM.flower||'')+E(124,98,10,10,'#ff9cc2')+E(124,98,4,4,'#ffd34d')+L('M124 108L126 140','#4fb56a',4)},
 cheer:{...UP,rot:-6,y:-14,air:1}});
many('mermaid0',{
 swim:{l:[74,80,92,14],r:[126,80,108,14],rot:62,y:0,noS:1,over:wv(284)},
 leap:{l:[60,86,52,26],r:[140,86,148,26],rot:28,y:-34,noS:1,over:wv(284)},
 wave:{l:[60,150,64,184],r:[150,100,170,58],rot:-8,noS:1,over:wv(286)},
 shell:{l:[72,156,84,154],r:[128,156,116,154],noS:1,over:wv(286),front:P('M100 176Q70 164 74 142Q86 128 100 132Q114 128 126 142Q130 164 100 176Z','#ffb3cd')+L('M100 174V136M100 174L84 142M100 174L116 142','#ff7fab',3)}});
many('treehouse0',{
 climb:{l:[60,90,70,36],r:[146,130,132,96],a:[70,216,84,250,0],b:[126,236,122,284],behind:L('M62 -20V294M140 -20V294','#a8683a',8)+[20,66,112,158,204,250].map(y=>L(`M62 ${y}H140`,'#c98a50',8)).join('')},
 look:{l:[62,150,64,182],r:[152,112,132,66],rot:5,b:[126,232,134,284]},
 rope:{l:[70,80,92,26],r:[130,80,106,18],a:[80,226,60,258,20],b:[120,226,102,262,20],rot:18,y:-26,air:1,behind:L('M100 -28L96 120','#c98a50',7)},
 cheer:{...UP,a:[76,232,66,278],b:[124,232,134,278],y:-16,air:1}});
/* animal friends */
many('bunny0',{
 hop:{l:[58,146,44,130],r:[142,146,156,130],prop:'',a:[74,226,88,262,20],b:[126,226,112,262,-20],y:-40,air:1},
 pull:{l:[104,160,140,196],r:[146,160,154,196],prop:'',rot:12,sx:30,sw:84,front:P('M140 222Q154 212 168 222L156 288Q150 286 140 222Z','#ff8a3c')+L('M152 218L146 192M156 218L160 190','#4fb56a',6)+E(156,290,40,10,'#8a5a34')},
 munch:{l:[72,154,86,124],r:[128,154,114,124],prop:'',front:P('M92 104Q100 98 108 104L104 148Q96 148 92 104Z','#ff8a3c')+L('M98 150L92 164M102 150L108 164','#4fb56a',4)},
 cheer:{...UP,prop:''}});
for(const[n,t]of[['pets0',0],['pets1',1]])many(n,{
 jump:{...UP,a:[72,226,88,262,20],b:[128,226,112,262,-20],y:-38,air:1},
 play:{l:[60,150,56,186],r:[150,150,180,176],rot:8,sx:30,sw:90,over:E(198,272,t?19:15,t?19:15,t?'#ef5f8c':'#4fb56a')+L(t?'M182 266Q198 276 214 264M184 280Q200 270 214 280':'M184 268Q198 276 212 266',t?'#ffb3cd':'#fff',3)},
 hug:{l:[66,160,92,164],r:[134,160,108,164],front:P('M100 190C64 166 80 136 100 156C120 136 136 166 100 190Z','#ef4a6a')},
 dance:{l:[54,110,34,84],r:[146,150,164,172],a:[92,236,90,284],b:[136,222,154,262,-30],rot:-8}});
many('camp0',{
 roast:{l:[62,150,64,182],r:[150,140,172,148],pr:62,sx:34,sw:96,over:L('M198 286L238 274M200 274L238 288','#8a5a34',9)+P('M200 272Q196 244 218 226Q216 244 228 246Q244 256 236 274Z','#ff8a3c')+P('M210 272Q210 256 220 248Q230 260 226 272Z','#ffd34d')},
 eat:{l:[62,150,64,182],r:[146,146,124,112],prop:'',front:R(104,98,24,22,8,'#fff')},
 hike:{l:[56,144,50,116],r:[146,146,164,172],prop:L('M164 110V290','#8a5a34',7),a:[72,232,56,282],b:[130,228,140,282]},
 cheer:{...UP,prop:'',y:-14,air:1,a:[78,232,68,278],b:[122,232,132,278]}});
many('treehouse1',{
 throw:{l:[56,140,34,120],r:[146,90,150,40],rot:-6},
 climb:{l:[60,90,70,36],r:[146,130,132,96],prop:'',a:[70,216,84,250,0],b:[126,236,122,284],behind:L('M62 -20V294M140 -20V294','#a8683a',8)+[20,66,112,158,204,250].map(y=>L(`M62 ${y}H140`,'#c98a50',8)).join('')},
 eat:{l:[72,154,88,136],r:[128,154,112,136],prop:G(82,104,.36,ITEM.acorn.replace(/<ellipse[^>]*\/>$/,'')),},
 leap:{l:[50,104,24,84],r:[150,104,176,84],prop:'',a:[60,216,44,250,40],b:[140,216,166,246,-40],y:-34,air:1}});
many('safari0',{
 roar:{l:[50,120,24,96],r:[150,120,176,96],front:E(100,104,11,9,'#a8434a')+whoosh('M150 62L170 52M152 78H174M50 62L30 52M48 78H26')},
 run:{l:[58,140,62,106],r:[146,146,166,172],a:[62,214,30,236,50],b:[142,214,136,262,-20],rot:12,y:-8},
 pounce:{l:[60,90,60,40],r:[150,90,170,46],a:[64,222,34,246,50],b:[90,232,60,270,40],rot:30,y:-26,air:1},
 cheer:{...UP}});
many('safari1',{
 spray:{l:[62,150,64,182],r:[138,150,140,182],rot:-6,over:[[150,60],[168,44],[186,60],[176,80],[196,84],[206,56]].map(([x,y])=>P(`M${x} ${y-10}Q${x+9} ${y+2} ${x} ${y+8}Q${x-9} ${y+2} ${x} ${y-10}Z`,'#6ab8f0')).join('')},
 stomp:{l:[54,140,34,120],r:[146,140,166,120],a:[90,236,86,284],b:[140,214,148,250,-10],over:whoosh('M40 286L20 276M44 294H18M164 290L186 280')},
 dance:{l:[54,110,34,84],r:[146,150,164,172],a:[92,236,90,284],b:[136,222,154,262,-30],rot:-8},
 cheer:{...UP}});
many('hare0',{
 run:{l:[58,140,62,106],r:[146,146,166,172],a:[62,214,26,232,50],b:[146,210,150,258,-20],rot:16,y:-10},
 leap:{l:[50,104,24,84],r:[150,104,180,96],a:[50,206,10,220,50],b:[150,206,194,218,-50],y:-34,air:1,rot:6},
 stretch:{l:[58,86,92,24],r:[146,150,128,178],rot:10},
 nap:{l:[72,156,90,170],r:[130,156,112,170],a:[40,206,-12,212,80],b:[44,222,-8,228,80],rot:0,y:66,sw:100,over:`<text x="150" y="70" font-size="34" font-family="Fredoka,sans-serif" font-weight="700" fill="#5d8fd0">Z z</text>`}});
many('c0',{
 lick:{l:[62,150,64,182],r:[146,150,132,122],rot:0},wave:{l:[50,110,34,70],r:[150,130,164,118],rot:-4},
 twirl:{l:[50,120,16,114],r:[150,110,178,92],rot:8,over:L('M26 252Q100 290 176 248','#fff',5,'opacity=".8"')},cheer:{...UP}});
for(const n of['c1','c2','babygirl'])many(n,{wave:{l:[62,150,64,182],r:[150,100,166,58],rot:4},twirl:{...OUT,rot:-8,over:L('M26 252Q100 290 176 248','#fff',5,'opacity=".8"')},curtsy:{l:[40,160,42,206],r:[160,160,158,206],y:10},clap:{l:[70,140,94,128],r:[130,140,106,128],over:whoosh('M100 112V98M84 116L76 104M116 116L124 104')}});

/* ---- machines and big animals: the same drawing with one part moved, or something added ---- */
const addTo=(n,id,extra,gx=0,top=0)=>{const[w,h,svg]=out[n],m=/viewBox="([^"]+)"/.exec(svg),[x,y,vw,vh]=m[1].split(' ').map(Number),k=w/vw,v=[x-gx,y-top,vw+2*gx,vh+top];out[`m-${n}-${id}`]=[Math.round(v[2]*k),Math.round(v[3]*k),svg.replace(m[0],`viewBox="${v.join(' ')}"`).replace(/width="\d+" height="\d+"/,`width="${Math.round(v[2]*k)}" height="${Math.round(v[3]*k)}"`).replace('</svg>',extra+'</svg>')];(MV[n]??=[]).push(id)};
const rig=(n,id,b,w,h)=>{out[n+(id?'-'+id:'')]=[w+124,h+110,S((w+124)*1,(h+110)*1,b,`-62 -68 ${w+124} ${h+80}`)]};
const turn=(a,x,y,b)=>`<g transform="rotate(${a} ${x} ${y})">${b}</g>`,box2=[-52,-62,344,290],mach=(n,id,b)=>{out[`m-${n}-${id}`]=[688,580,S(688,580,b,box2.join(' '))];(MV[n]??=[]).push(id)};
const exA=(a,b,c,ex='')=>ink(turn(a,146,122,P('M132 118L186 30L210 44L160 134Z','#f5a800')+turn(b,196,34,P('M184 32L206 26L246 104L226 112Z','#ffc21a')+turn(c,234,102,P('M214 104L252 98Q260 132 236 148Q214 146 208 128Z','#8d99a8')+ex)))+exc().replace(/^(<path[^>]*>){3}/,''));
mach('build0','dig',exA(16,26,20)+E(262,212,34,10,'#a8683a'));mach('build0','scoop',exA(-4,10,-40,E(230,104,22,12,'#a8683a')));mach('build0','lift',exA(-34,-24,-50,E(230,104,22,12,'#a8683a')));mach('build0','dump',exA(-16,-44,60)+[[262,120],[274,146],[258,168],[270,192]].map(([x,y])=>E(x,y,7,7,'#a8683a')).join('')+E(266,212,28,9,'#a8683a'));
const dzA=(y,x)=>ink(`<g transform="translate(${x} ${y})">${(/^(<[^>]*>){2}/.exec(doz())||[''])[0]}</g>`+doz().replace(/^(<[^>]*>){2}/,''));
mach('build1','push',dzA(0,8)+P('M244 210Q250 168 276 176Q292 186 292 210Z','#a8683a'));mach('build1','up',dzA(-46,0));mach('build1','shove',turn(-7,60,206,dzA(-18,4)));mach('build1','drop',dzA(4,0)+P('M240 210L250 190L262 210ZM262 210L274 186L288 210Z','#a8683a'));
const dmA=(a,ex='')=>{const q=/^(<[^>]*>){2}/.exec(dump())[0],soil=/<path[^>]*>/.exec(dump().slice(q.length))[0];return ink(turn(a,30,148,q+(ex?'':soil))+ex+dump().slice(q.length+soil.length))};
mach('build2','tip',dmA(-24));mach('build2','pour',dmA(-42,[[-14,120],[-24,150],[-8,172],[-30,186]].map(([x,y])=>E(x,y,9,9,'#a8683a')).join('')+P('M-50 212Q-24 168 8 212Z','#a8683a')));mach('build2','full',dmA(-8));
const flame=(x,y,k=1)=>G(x,y,k,P('M0 0C18 -22 44 -18 60 -30C58 -14 74 -10 88 -8C74 0 76 12 60 18C44 24 18 18 0 0Z','#ff7a2e')+P('M4 0C18 -12 34 -10 46 -16C46 -6 56 -4 62 -2C50 4 50 10 38 12C24 14 12 10 4 0Z','#ffd34d'));
for(const n of['dragon0','dragon1','dragon2','babyboy'])addTo(n,'fire',flame(176,92,1),70);
const drops=l=>l.map(([x,y])=>P(`M${x} ${y-11}Q${x+10} ${y+2} ${x} ${y+9}Q${x-10} ${y+2} ${x} ${y-11}Z`,'#4fb8f0')).join('');
addTo('fire0','hose',L('M206 22Q262 -24 312 34','#8fd6f7',11)+L('M206 22Q262 -24 312 34','#dff5ff',4)+drops([[318,56],[304,72],[326,84]]),80,40);

HISTMV.forEach(f=>f());
// a low moment for everyone who can be redrawn
for(const n in REG)if(!/^m-/.test(n))mv(n,'sad',{l:[72,152,78,186],r:[128,152,122,186],y:3,sad:1,pr:60,...(REG[n].o.prop?{prop:''}:{}),...(n=='skate0'?{foot:iceT.foot}:{}),...(n=='rodeo0'?{o:{back:''}}:{})}),MV[n]=MV[n].filter(x=>x!='sad');
// standing still, everyone blinks and looks around: the same drawing with other eyes
const IDLE=[];for(const n in REG)if(!/^m-/.test(n)){const g=REG[n],a=g.f(g.o);if(!out[n][2].includes(a))continue;const l=['blink','look'].map((id,i)=>{EYE=i+1;const b=g.f(g.o);EYE=0;return[id,b]});lastFig=null;if(l[0][1]==a)continue;IDLE.push(n);for(const[id,b]of l)out[`m-${n}-${id}`]=[out[n][0],out[n][1],out[n][2].replace(a,()=>b)]}
// what the game needs: g = height, bottom and middle of a move picture next to the standing one (1 = the standing height), m = moves, s = the same for the sad one, i = can blink
{const vb=n=>/viewBox="([^"]+)"/.exec(out[n][2])[1].split(' ').map(Number),q=(b,n)=>{const[x,y,w,h]=vb(b),[X,Y,W,H]=vb(n);return[H/h,(Y+H-y-h)/h,(X+W/2-x-w/2)/h].map(v=>+v.toFixed(3))},KM={};
MV.ballet0=['plie','passe','arab','fifth','att','second','jete'].map(x=>'bal-'+x);
for(const n in MV){const f=m=>/^bal-/.test(m)?m:`m-${n}-${m}`,e=KM[n]={};if(MV[n].length){e.g=q(n,f(MV[n][0]));e.m=MV[n]}if(out[`m-${n}-sad`])e.s=q(n,`m-${n}-sad`);if(IDLE.includes(n))e.i=1}
const allT=[...T.girl,...T.boy,...T.doors].flatMap(t=>[t,...(t.scenes||[])]),HE=new Set(allT.flatMap(t=>[...(t.heroes||[]),t.me,t.eater,t.mover,...(t.who||[])]));HE.add('c1').add('babyboy');
fs.writeFileSync(path.join(__dirname,'../docs/js/moves.js'),"// made by src/moves.js: every character's own moves\nwindow.KQM={\n"+Object.entries(KM).filter(([n])=>HE.has(n)).map(([n,e])=>JSON.stringify(n)+':'+JSON.stringify(e)).join(',\n')+'\n};\n')}
