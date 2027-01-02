// the ways to play a level. Each theme has its own one, and no two levels in a land share one.
// Every way shows the letters in a different place and does a different thing with them: serve, hop, stage, shoot, give,
// trip, stack, drive, dig, zap, munch, light, climb, paint, train and home. For history: haul, sew, plug, write, flow, chop, drill and grow. KQX.way runs the rows, the scoring and the clock
(function(){
const X=window.KQX,mix=(a,b,f)=>a+(b-a)*f,rnd=n=>Math.floor(Math.random()*n);
const PAL=['#ef6a6a','#ffb84d','#ffe06a','#7fd08a','#6ab8f0','#a98bf0','#ff9cc6'];
const PEOPLE=['c1','bunny0','c2','pets0','robot0','c0','pets1','build2','treehouse1','camp0'],_=0;
// x of letter i when n letters share the space from a to b, never more than m apart
const span=(i,n,a,b,m=13)=>{const g=n>1?Math.min(m,(b-a)/(n-1)):0;return(a+b)/2+(i-(n-1)/2)*g},from=(i,n,a,b,m=13)=>a+i*(n>1?Math.min(m,(b-a)/(n-1)):0);
const W={
/* make something for a friend, who walks away with it */
serve:{set(w){w.tray=w.add('tray','',46,86,14);w.hero(11,66,48)},
 row(w){w.toks.forEach((t,i)=>w.to(t,span(i,w.n,8,92,12),17));w.who=w.add('','',116,62,58,w.pick(w.T.th.who||PEOPLE));w.to(w.who,82,62,450)},face:w=>w.item(),
 hit(w,t,i){w.hop(w.h);w.to(t,span(i,w.n,34,58,6),78-(i%2)*5,380,.62);t.classList.add('bare')},
 end(w){w.say(2);w.hop(w.who);w.later(380,()=>w.toks.forEach((t,i)=>w.to(t,74+i%3*5,58-(i/3|0)*6,330,.4)));w.later(900,()=>{w.to(w.who,122,62,600);w.toks.forEach(t=>w.to(t,124,56,600,.4))});return 1500}},
/* hop over the water, stone by stone, to get the prize */
hop:{set(w){w.scene('<div class="wtr '+(w.T.th.mat?'mat'+(w.T.th.mat>1?' bag':''):'')+'"></div><div class="bnk l"></div><div class="bnk r"></div>');w.hero(6,52,40);w.goal(90,17,30)},
 row(w){w.to(w.h,6,52,350);w.toks.forEach((t,i)=>w.to(t,span(i,w.n,20,80,13),i%2?84:72));w.prize=w.add('',w.item(),94,62,20)},face:w=>`<div class="stn ${w.T.th.mat?'mat'+(w.T.th.mat>1?' bag':''):''}"></div>`,
 hit(w,t){w.leap(w.h,t.x,t.y-25);w.later(200,()=>w.hop(t,6))},
 end(w){w.later(260,()=>w.leap(w.h,93,50));w.later(560,()=>{w.say(1);w.to(w.prize,90,17,420,.5)});w.later(980,()=>w.prize.remove());return 1150}},
/* leap to the light that is on */
stage:{spots:1,set(w){w.hero(50,46,56);w.goal(90,18,32)},row(w){w.toks.forEach(t=>t.classList.add('lmp'))},at:(i,n)=>[span(i,n,13,87,20),i%2?91:82],face:()=>'<div class="spt"></div>',
 hit(w,t){const d=Math.abs(w.h.x-t.x);d<2?w.spin(w.h):w.leap(w.h,t.x,t.y-38,d>30)},
 end(w){w.say(1);w.spin(w.h);for(let i=0;i<8;i++){const f=w.add('','<span class="em">'+(i%2?'🌹':'🌸')+'</span>',10+i*11,-8,9);w.to(f,10+i*11+rnd(6),92,700+i*60);w.later(1150,()=>f.remove())}return 1250}},
/* kick or throw at the right one */
shoot:{spots:1,set(w){w.hero(50,76,50)},at:(i,n)=>[span(i,n,15,85,24),30+(i%2)*9],face:w=>w.pic(w.T.th.goal.p),row(w){w.toks.forEach(t=>t.classList.add('tgt'))},
 hit(w,t){w.hop(w.h);const b=w.add('',w.item(),w.h.x+4,w.h.y,13);w.to(b,t.x,t.y+2,230,.8);w.later(240,()=>{w.T.bits(t);w.hop(t,8);w.to(b,t.x,t.y+13,200,.6)});w.later(620,()=>b.remove())},
 end(w){w.say(2);w.spin(w.h);return 950}},
/* one for each friend */
give:{set(w){w.hero(8,68,46)},row(w){const l=w.T.th.who||PEOPLE,k=w.o*3;w.ps=w.toks.map((t,i)=>{const x=span(i,w.n,24,94,16);w.to(t,x,24);const p=w.add('','',x+90,68,Math.min(42,190/w.n),l[(k+i)%l.length]);w.to(p,x,68,500);return p})},face:()=>'<div class="tile"></div>',
 hit(w,t,i){w.hop(w.h);const p=w.ps[i],b=w.add('',w.item(),w.h.x+5,58,13);w.to(b,p.x,60,300);t.classList.add('out');w.later(310,()=>{w.hop(p,20);w.to(b,p.x,88,150)});p.gift=b},
 end(w){w.say(2);w.ps.forEach(p=>w.hop(p,24));w.later(560,()=>w.ps.forEach(p=>{w.to(p,p.x+100,68,650);w.to(p.gift,p.x+100,88,650)}));w.later(1250,()=>w.ps.forEach(p=>p.gift.remove()));return 1250}},
/* a new thing each row rides over the letters, then joins the others */
trip:{set(w){w.hero(7,76,42);const f=w.T.th.bouquet;w.box=w.add('front',w.pic(f?'g-glassvase':w.T.th.goal.p),f?83:86,f?78:74,f?48:54);w.kept=[]},
 row(w){const k=w.T.th.kinds;w.it=w.add('mv',k?w.pic(k[w.o%k.length]):w.item(),9,w.T.th.bouquet?28:44,w.T.th.bouquet?52:26);w.toks.forEach((t,i)=>w.to(t,from(i,w.n,20,w.n>7?71:67,12),i%2?78:86))},face:()=>'<div class="tile"></div>',
 hit(w,t){w.leap(w.it,t.x,w.T.th.bouquet?t.y-38:t.y-25);t.classList.add('out')},
 end(w){const j=w.o,it=w.it,N=w.rows;if(w.T.th.bouquet){const a=(j%2?1:-1)*Math.ceil(j/2)*(N>8?10:13),x=83,y=47+(j%3)*4;it.classList.add('flw');w.leap(it,x,y-16);w.later(330,()=>{w.to(it,x,y,260);it.style.rotate=a+'deg'})}
  else{const c=j%4,r=(j/4|0);w.leap(it,86+(c-1.5)*3.4,(w.T.th.low||52)-r*8);it.style.scale=.62}w.later(600,()=>{w.say(j%3);w.hop(w.box,5)});return 1000},
 fin(w){w.hop(w.box,8);return 700}},
/* every key lays one block, every row is one floor */
stack:{set(w){w.hero(9,71,40);w.scene('<div class="gnd"></div>')},row(w){const c=PAL[w.o%7];w.toks.forEach((t,i)=>{t.style.setProperty('--k2',c);w.to(t,from(i,w.n,w.n>7?20:24,62,11),84)})},face:()=>'<div class="blk"></div>',
 hit(w,t,i){w.hop(w.h);const h=76/w.rows,b=w.add('brk','',t.x,84,8);b.style.cssText+=`width:${24/w.n}cqw;height:${h}cqh;background:${PAL[w.o%7]};`;t.classList.add('out');w.leap(b,72+24/w.n*(i+.5),93-h*(w.o+.5));(w.all=w.all||[]).push(b)},
 end(w){w.say(0);w.all.slice(-w.n).forEach(b=>w.hop(b,4));return 750},
 fin(w){const g=w.add('',w.pic(w.T.th.goal.p),84,50,78);g.style.scale=.2;w.later(30,()=>{g.style.scale=1;w.all.forEach(b=>b.style.opacity=0)});w.T.bits(g);return 1100}},
/* the road comes to you */
drive:{set(w){w.scene(`<div class="road ${w.T.th.sea?'sea':w.T.th.hist?'dirt':''}"></div>`);w.hero(15,71,42);w.h.classList.add('car')},row(w){w.gap=Math.max(15,Math.min(19,120/w.n));w.toks.forEach((t,i)=>{t.x0=36+i*w.gap;w.to(t,t.x0+70,76);w.later(20,()=>w.to(t,t.x0,76,420))});w.flag=w.add('behind',w.pic(w.T.th.stop||'g-finish'),200,62,50);w.flag.x0=38+w.n*w.gap;w.to(w.flag,w.flag.x0,62,420)},face:w=>w.T.th.crush?w.pic(w.T.th.crush):'<div class="sgn"></div>',
 roll(w,d,ms){w.road=(w.road||0)+d;w.e.querySelector('.road').style.setProperty('--r',-w.road+'cqw');[...w.toks,w.flag].forEach(t=>w.to(t,t.x0-=d,t.y,ms))},
 hit(w,t,i){t.classList.add(w.T.th.crush?'flat':'by');w.hop(w.h,w.T.th.crush?14:4);W.drive.roll(w,w.gap,240)},
 end(w){W.drive.roll(w,Math.max(0,w.flag.x0-24),420);w.later(450,()=>{w.say(2);w.hop(w.flag,10);w.hop(w.h,10)});w.later(850,()=>W.drive.roll(w,70,400));return 1300}},
/* clear the sand to see what is under it */
dig:{set(w){w.scene(`<div class="snd2 ${w.T.th.clod?'wat':''}"></div>`);w.hero(8,62,46);w.box=w.add('front',w.pic(w.T.th.goal.p),90,76,36)},
 row(w){const k=w.T.th.kinds;w.tr=w.add('low',k?w.pic(k[w.o%k.length]):w.item(),49,58,42);w.toks.forEach((t,i)=>{w.to(t,span(i,w.n,20,78,w.n>6?9:10.5),62+(i%2?9:-9))})},face:w=>`<div class="clod ${w.T.th.clod||''}"></div>`,
 hit(w,t){w.hop(w.h,10);w.T.fx.pop();w.to(t,t.x+(t.x-49)*1.1,112,380,.5);t.classList.add('bare')},
 end(w){w.leap(w.tr,49,30);w.T.bits(w.tr);w.say(1);w.later(520,()=>{w.to(w.tr,90,66,350,.3)});w.later(900,()=>{w.hop(w.box,8);w.tr.remove()});return 1100}},
/* knock out every spark, then it runs away */
zap:{set(w){w.hero(9,68,48)},row(w){const g=w.T.th.goal.p;w.bad=w.add('','',118,56,64,g);w.to(w.bad,84,56,450);w.toks.forEach((t,i)=>w.to(t,from(i,w.n,24,66,12),i%2?74:44))},face:()=>'<div class="brst"></div>',
 hit(w,t,i){w.hop(w.h);const b=w.add('',w.item(),w.h.x+5,60,13);w.to(b,t.x,t.y,170);w.later(180,()=>{b.remove();t.classList.add('out');w.T.bits(t)});w.shake(w.bad);w.bad.style.scale=1-.35*(i+1)/w.n},
 end(w){w.later(200,()=>{w.spin(w.bad);w.to(w.bad,125,40,650)});w.later(250,()=>w.say(2));return 1000}},
/* run along and eat it all */
munch:{set(w){w.cr=w.add('eat',w.pic(w.T.th.eater||w.T.hero),-14,66,44)},row(w){w.cr.style.opacity=1;w.cr.innerHTML=w.pic(w.T.th.eater||w.T.hero);w.cr.style.transition='none';w.cr.x=-14;w.cr.style.left='-14%';w.cr.style.top='66%';w.later(30,()=>w.to(w.cr,9,66,400));w.size(w.cr,38+14*w.o/w.rows);w.toks.forEach((t,i)=>w.to(t,from(i,w.n,24,92,15),70))},face:w=>w.item(),
 hit(w,t,i){w.to(w.cr,t.x-4,66,190);w.later(150,()=>{t.classList.add('out');w.T.fx.pop();w.cr.firstElementChild.animate([{transform:'scale(1.16,.88)'},{transform:'scale(.95,1.08)'},{transform:'none'}],{duration:240})})},
 end(w){const c=w.cr,d=w.T.th.into;if(d){w.later(330,()=>{c.innerHTML=w.pic(d);w.T.bits(c);w.say(1)});w.later(700,()=>w.to(c,c.x-30,-30,750));return 1450}w.later(250,()=>{w.say(1);w.hop(c,14)});w.later(620,()=>w.to(c,122,66,520));return 1150}},
/* it is dark: every key turns on a light */
light:{set(w){w.scene('<div class="drk"></div>');w.hero(50,82,36);w.sky=[]},row(w){w.toks.forEach((t,i)=>{const f=w.n>1?i/(w.n-1):.5;w.to(t,span(i,w.n,10,90,18),62-26*Math.sin(f*Math.PI))})},face:w=>`<div class="lit">${w.item()}</div>`,
 hit(w,t){t.classList.add('on2');w.to(w.h,mix(50,t.x,.55),82,200);w.hop(w.h,8);w.e.querySelector('.drk').style.opacity=.72-.55*w.f},
 end(w){w.say(w.o%3);w.later(330,()=>w.toks.forEach((t,i)=>{const s=w.add('low glo',w.item(),t.x,t.y,8);w.to(s,(w.o*23+i*37)%92+4,(w.o*17+i*11)%30+2,600)}));w.later(330,()=>w.toks.forEach(t=>t.classList.add('out')));return 1000}},
/* up and up to the top, or down and down to the ground */
climb:{set(w){const d=w.dn=w.T.th.down;w.h=w.add('hr',w.T.th.mover?w.pic(w.T.th.mover):w.pic(w.T.hero),7,d?16:88,34);w.top=w.add('low',w.pic(w.T.th.top||'g-sun'),90,d?76:17,42)},row(w){w.to(w.h,7,w.dn?16:84,400);w.toks.forEach((t,i)=>{const f=w.n>1?i/(w.n-1):.5;w.to(t,mix(20,76,f),w.dn?mix(38,88,f):mix(84,30,f))})},face:w=>w.T.th.dune?'<div class="stn grs"></div>':`<div class="cld ${w.T.th.mover||w.dn?'bub2':''}"></div>`,
 hit(w,t){w.leap(w.h,t.x,t.y-15);w.later(200,()=>w.hop(t,5))},
 end(w){w.later(250,()=>w.to(w.h,86,w.dn?74:16,350,.8));w.later(620,()=>{w.say(2);w.T.bits(w.top);w.hop(w.top,8)});w.later(850,()=>{w.h.style.scale=1});return 1150}},
/* wipe the grey away and see the picture */
paint:{set(w){w.hero(9,66,46);w.wall=0},row(w){const k=w.T.th.kinds;w.cv=w.add('cnv','',54,55,84);w.cv.innerHTML=`<img class="bgp" src="${KQI('s-'+(w.T.th.bg||['flowers','sea','princess','farm','space','fairy','horse','snow','harbor','town','unicorn','dino'][w.o%12]))}" alt="">`+w.pic(k[w.o%k.length]);if(w.T.th.glass)w.cv.firstElementChild.src=KQI('s-'+['saints','kateri','lucy','guad','george','seb'][w.o%6]);w.toks.forEach((t,i)=>{t.style.setProperty('--sw',66/w.n+'cqw');t.style.setProperty('--k2',PAL[(w.o+i)%7]);t.classList.add('str');w.to(t,21+66/w.n*(i+.5),55)})},face:()=>'<div class="dab"></div>',
 hit(w,t){w.to(w.h,9,t.y+8-rnd(16),150);w.hop(w.h,8);t.classList.add('wipe')},
 end(w){const c=w.cv,j=w.wall++;w.T.bits(c);w.say(1);w.later(650,()=>{c.style.zIndex=1;w.to(c,8+(j%12)*7.6,7,420,.14)});return 1200}},
/* hook up the cars, then off it goes */
train:{set(w){w.scene('<div class="rls"></div>')},row(w){const e=w.en=w.add('car',w.pic(w.T.hero),-20,69,46);e.style.scale='-1 1';w.to(e,11,69,500);w.toks.forEach((t,i)=>{t.style.setProperty('--k2',PAL[(w.o+i)%7]);w.to(t,from(i,w.n,31,92,13)+5,78)})},face:()=>'<div class="wgn"></div>',
 hit(w,t,i){t.classList.add('on2');w.to(t,from(i,w.n,26,84,11),78,200);w.hop(w.en,4)},
 end(w){w.T.fx.bell();w.later(300,()=>{w.to(w.en,w.en.x-130,69,1000);w.toks.forEach(t=>w.to(t,t.x-130,78,1000))});return 1350}},
/* get every friend into the house before the rain, or through the pass before the army */
home:{set(w){const q=w.T.th.threat;w.scene('<div class="gnd"></div>');w.hs=w.add('low',w.pic(w.T.th.safe||'g-house'),87,50,74);w.st=w.add('strm'+(q?' army':''),q?w.pic(q):w.pic('g-raincloud')+'<div class="rain"></div>',2,50,100);w.inn=0;if(q)w.hero(74,40,34);
  const ms=w.T.ms((w.T.B.per||(w.T.B.wait?3600:8000))*w.total+6000),a=w.clock=w.st.animate([{left:q?'-16%':'2%'},{left:q?'60%':'70%'}],{duration:ms,fill:'forwards'});w.T.hold(a);a.onfinish=()=>w.lose()},
 row(w){const l=w.T.th.threat?w.T.th.who:['pets0','bunny0','pets1','bugs0','bird0','treehouse1','sea2','bugs1','camp0','hopper0'];w.fr=w.add('mv','',2,68,32,l[w.o%l.length]);w.toks.forEach((t,i)=>w.to(t,from(i,w.n,18,66,13),84))},face:()=>'<div class="stn grs"></div>',
 hit(w,t){w.leap(w.fr,t.x,t.y-22);if(w.T.th.threat)w.hop(w.h,8)},
 end(w){const f=w.fr,j=w.inn++;w.leap(f,86,72);w.later(330,()=>{w.say(j%3);if(w.T.th.threat)w.to(f,92,60,500,.1);else w.to(f,77+(j%5)*4.8,j<5?92:83,260,.42);w.hop(w.hs,4)});return 620}},
/* pull something heavy, one step for each key */
haul:{set(w){w.scene('<div class="gnd"></div>');w.goal(90,44,50);w.hero(18,68,44)},row(w){w.load=w.add('mv pull',w.pic(w.T.th.load),-12,72,34);w.to(w.h,20,68,420);w.to(w.load,8,72,420);w.toks.forEach((t,i)=>w.to(t,from(i,w.n,31,w.n>6?78:74,12),84))},face:()=>'<div class="tile"></div>',
 hit(w,t){w.to(w.h,t.x+1,68,230);w.hop(w.h,7);w.to(w.load,t.x-12,72,260);w.shake(w.load);t.classList.add('out')},
 end(w){w.later(250,()=>{w.load.classList.remove('pull');w.leap(w.load,90,34,1);w.load.style.scale=.35});w.later(560,()=>{w.say(w.o%3);w.hop(w.gl,6);w.load.style.opacity=0});return 950}},
/* every key is one stitch, and the stars fill the flag */
sew:{set(w){w.fl=w.add('front',w.pic('g-flag0'),52,38,74);w.hero(10,68,46);w.k=0},row(w){w.toks.forEach((t,i)=>w.to(t,span(i,w.n,24,88,12),90))},face:w=>w.item(),
 spot(w,k){const q=w.fl.offsetWidth,W0=w.e.clientWidth,H0=w.e.clientHeight,a=k/13*6.283;return[52+(-.1875+.116*Math.sin(a))*q/W0*100,38+(-.232-.116*Math.cos(a))*q/H0*100]},
 hit(w,t){w.hop(w.h,8);const k=Math.min(12,Math.ceil(w.f*13)-1),[x,y]=W.sew.spot(w,k),b=w.add('front',w.item(),t.x,t.y,16);w.to(b,x,y,330,.2);t.classList.add('out');w.later(340,()=>{b.remove();while(w.k<=k){const[p,q]=W.sew.spot(w,w.k++);w.pop(w.add('front st13','<i>★</i>',p,q,9))}})},
 end(w){w.later(360,()=>{w.say(w.o%3);w.shake(w.fl)});return 750},fin(w){w.hop(w.fl,8);w.T.bits(w.fl);return 700}},
/* water comes in: cover every hole */
plug:{set(w){w.scene('<div class="hull"></div><div class="blg"></div>');w.hero(9,64,48)},row(w){w.toks.forEach((t,i)=>w.to(t,span(i,w.n,25,90,13),i%2?66:38))},face:()=>'<div class="hole"></div>',
 hit(w,t){w.leap(w.h,mix(9,t.x-8,.75),t.y+4);t.classList.add('out');w.T.fx.pop();w.pop(w.add('',w.pic('i-patch'),t.x,t.y,26));w.e.querySelector('.blg').style.height=26-22*w.f+'%'},
 end(w){w.to(w.h,9,64,300);w.say(w.o%3);return 800}},
/* write on old paper. Every key puts ink on a letter */
write:{set(w){w.scene('<div class="pgm"></div>');w.hero(9,68,46);w.q=w.add('hr',QUILL,30,50,26)},row(w){w.toks.forEach((t,i)=>{t.classList.add('ik');w.to(t,from(i,w.n,27,90,11),74)})},face:()=>'<div class="rul"></div>',
 hit(w,t){t.classList.add('inkd');w.to(w.q,t.x+3,t.y-12,130);w.shake(w.q)},
 end(w){const j=w.o%5;if(!j)w.e.querySelectorAll('.wl2').forEach(x=>x.remove());w.later(250,()=>{const l=w.add('low wl2',`<span>${w.toks.map(t=>t.querySelector('b').textContent.replace('␣','&nbsp;')).join('')}</span>`,58,74,40);w.to(l,58,17+j*9,420);w.toks.forEach(t=>t.classList.add('out'));w.say(w.o%3)});return 850}},
/* put in the missing pieces, then the water or the train goes across */
flow:{set(w){w.r=w.T.th.rail;w.scene(w.r?'<div class="gnd"></div>':'');w.hero(8,58,42)},row(w){w.toks.forEach((t,i)=>{t.classList.add(w.r?'rl':'aq');w.to(t,from(i,w.n,24,88,11),w.r?84:70)})},face:w=>`<div class="${w.r?'tie':'arc'}"></div>`,
 hit(w,t){t.classList.add('on2');w.in(t).animate([{translate:'0 -90%'},{translate:'0 6%'},{translate:'0 0'}],{duration:w.T.ms(240)+1});w.to(w.h,mix(8,t.x-7,.9),w.r?60:44,220);w.hop(w.h,8)},
 end(w){if(w.r){const g=w.add('mv',w.pic('g-loco'),-14,68,36);g.style.transitionTimingFunction='linear';w.later(200,()=>w.to(g,118,68,1000));w.later(400,()=>w.T.fx.bell());w.to(w.h,8,58,300)}else{const g=w.add('mv run','',23,54,10);w.later(100,()=>{g.style.width='72cqw'});w.to(w.h,8,58,300);w.later(700,()=>w.say(2))}return 1350}},
/* one key, one cut: it falls in two */
chop:{set(w){w.hero(9,62,46);w.goal(91,26,40)},row(w){w.toks.forEach((t,i)=>w.to(t,from(i,w.n,24,86,13),82))},face:w=>w.item(),
 hit(w,t){w.leap(w.h,t.x-6,56);t.classList.add('out');w.T.fx.pop();for(const k of[-1,1]){const b=w.add('hlf',w.item(),t.x,t.y,Math.min(25,150/w.n));b.firstElementChild.style.clipPath=k<0?'inset(0 50% 0 0)':'inset(0 0 0 50%)';w.to(b,t.x+k*2.6,t.y+3,260);b.style.rotate=k*26+'deg';(w.hv=w.hv||[]).push(b)}},
 end(w){const l=w.hv;w.hv=[];w.to(w.h,9,62,300);w.later(260,()=>{l.forEach(b=>w.to(b,91,30,380,.3));w.say(w.o%3)});w.later(600,()=>{w.hop(w.gl,6);l.forEach(b=>b.remove())});return 800}},
/* through the mountain with a hammer, next to the steam machine */
drill:{set(w){w.scene('<div class="tun"></div><div class="rc3"></div>');w.a=w.add('front',w.pic(w.T.hero),8,11,19);w.b=w.add('front',w.pic('g-sdrill'),8,29,19);w.hero(10,70,44)},row(w){w.to(w.h,10,70,350);w.toks.forEach((t,i)=>w.to(t,from(i,w.n,24,90,13),76))},face:w=>w.item(),
 hit(w,t){w.to(w.h,t.x-7,70,160);w.T.fx.pop();w.later(120,()=>{t.classList.add('out');w.T.bits(t)});w.to(w.a,8+82*w.f,11,250);w.hop(w.a,10);w.to(w.b,8+74*w.f,29,500);w.shake(w.b)},
 end(w){w.say(w.o%3);return 700}},
/* plant it, and up it comes */
grow:{set(w){w.scene('<div class="gnd"></div>');w.hero(8,64,44);w.old=[]},row(w){w.to(w.h,8,64,300);w.toks.forEach((t,i)=>w.to(t,span(i,w.n,20,90,12),92))},face:()=>'<div class="stn grs"></div>',
 hit(w,t){w.to(w.h,Math.max(8,t.x-9),62,180);w.hop(w.h,8);const p=w.add('low pl3',w.pic(w.T.th.plant),t.x,t.y-26,40);p.style.scale=.05;void p.offsetWidth;w.later(20,()=>{p.style.scale=1});w.old.push(p);w.T.fx.pop()},
 end(w){w.say(w.o%3);const l=w.old.slice(-w.n);l.forEach(p=>w.hop(p,8));w.later(520,()=>{l.forEach((p,i)=>{w.to(p,(w.o*29+i*17)%84+12,50+(w.o*7+i*3)%9,420,.42)});while(w.old.length>26)w.old.shift().remove()});return 950}}};
const QUILL='<svg viewBox="0 0 100 100"><path d="M96 2C56 8 30 34 22 66L10 96 30 76C66 70 92 46 96 2z" fill="#7ab8e8" stroke="#3f6f9f" stroke-width="3"/><path d="M90 8Q48 40 12 94" fill="none" stroke="#3f6f9f" stroke-width="4" stroke-linecap="round"/></svg>';
X.WAYS=W;
X.way=T=>{const{B,$,show,fx}=T,D=W[B.way],P=B.prompts,total=P.join('').length,rows=P.length,words=B.g=='word'||P.some(p=>/[a-z]{2}/i.test(p))&&B.words,KB='1234567890qwertyuiopasdfghjkl;zxcvbnm,. ';
 let i=0,slip=false,ok=false,done=0,an=null,over=false,tI=0;const e=document.createElement('div');e.id='xg';e.className='xw w-'+B.way+(words?' wrd':'');e.innerHTML='<div class="sc2"></div><div class="wtop"></div>'+(B.wait?'<div class="wbar"><i></i></div>':'');T.st.append(e);
 const col=c=>{const k=KB.indexOf(c.toLowerCase());return k<10?k:k<20?k-10:k<30?k-20:k-30};
 const w={T,e,o:-1,rows,total,f:0,toks:[],pic:T.pic,item:()=>T.pic('i-'+T.th.item),
  to(el,x,y,ms,z){el.x=x;el.y=y;el.style.transitionDuration=(T.ms(ms||0))+'ms';el.style.left=x+'%';el.style.top=y+'%';if(z)el.style.scale=z},
  size(el,s){el.style.setProperty('--z',`min(${s}cqh,${s*.62}cqw)`)},
  add(c,h,x,y,s,p){const d=document.createElement('div');d.className='wo '+c;d.innerHTML=p?T.pic(p):h;w.size(d,s);w.to(d,x,y);e.append(d);void d.offsetWidth;if(!/front|hr|eat|behind|brk|flw|glo|strm|low|mv/.test(c)||/behind|mv/.test(c)||c=='low')w.tmp.push(d);return d},tmp:[],
  hero(x,y,s){w.h=w.add('hr',T.pic(T.hero),x,y,s)},scene(h){e.querySelector('.sc2').innerHTML=h},pick:l=>l[w.o%l.length],
  goal(x,y,s){const g=T.th.goal;w.gl=w.add('hr gl',T.pic(g.p,'gh')+T.pic(g.p,'fu'),x,y,s);w.grow()},grow(){if(w.gl)w.gl.querySelector('.fu').style.clipPath=`inset(${100-w.f*100}% 0 0 0)`;e.dataset.f=w.f.toFixed(3)},
  in(el){return el.firstElementChild||el},
  pop(el){w.in(el).animate([{scale:'.2'},{scale:'1.25',offset:.6},{scale:'1'}],{duration:T.ms(260)+1})},
  hop(el,h=14){w.in(el).animate([{translate:'0 0'},{translate:`0 ${-h}%`},{translate:'0 0'}],{duration:T.ms(260)+1})},
  shake(el){w.in(el).animate([{translate:'-6% 0'},{translate:'6% 0'},{translate:'0 0'}],{duration:T.ms(220)+1})},
  spin(el){w.in(el).animate([{rotate:'0deg',translate:'0 0'},{rotate:'180deg',translate:'0 -14%'},{rotate:'360deg',translate:'0 0'}],{duration:T.ms(420)+1})},
  leap(el,x,y,big){w.to(el,x,y,260);w.in(el).animate([{translate:'0 0'},{translate:`0 ${big?-34:-22}%`},{translate:'0 0'}],{duration:T.ms(270)+1,easing:'ease-in-out'})},
  later(ms,f){const my=T.token();setTimeout(()=>{if(T.token()===my&&!over)f()},T.ms(ms))},say:k=>fx.star(k),
  lose(){if(over)return;over=true;ok=false;const left=total-done;if(left)T.lost(left,P[w.o]?.[i]);T.mark();w.st?.classList.add('big');setTimeout(()=>T.finish(),0)}};
 const top=()=>{if(!words)return;const q=B.of?.[w.o];let s=q?q.s:P[w.o],n=i+(q?q.at:0);if(s.length>46)for(const x of s.match(/[^.!?]+[.!?]*\s*/g)||[s]){if(n<x.length){s=x;break}n-=x.length}e.querySelector('.wtop').innerHTML=(T.PIC[s]?`<span class="pp">${T.PIC[s]}</span>`:'')+`<span class="tx ${s.length>46?'xl':s.length>24?'lg':''}">${[...s].map((c,j)=>`<i class="${j<n?'ok':j==n?'nx':''}">${c==' '?(j==n?'␣':q?' ':'&nbsp;'):show(c)}</i>`).join('')}</span>`};
 const lit=()=>{w.toks.forEach(t=>t.classList.remove('nx'));if(ok)w.toks[i]?.classList.add('nx');T.mark()};
 const wipe=()=>{w.toks.forEach(t=>t.remove());w.toks=[];w.tmp=w.tmp.filter(d=>{if(/\b(hr|tray)\b/.test(d.className)||w.stay?.includes(d))return true;if(B.way=='trip'||B.way=='home'||B.way=='paint'){if(d.classList.contains('mv')||d.classList.contains('cnv')||d==w.hs)return true}if(d==w.top||d==w.tray)return true;d.remove();return false})};
 const tok=(c,x,y)=>{const d=document.createElement('div');d.className='wo tk2';d.innerHTML=`<div class="fc">${D.face(w)}</div><b>${c==' '?'␣':show(c)}</b>`;w.size(d,D.spots?(B.way=='shoot'?34:26):Math.min(B.way=='dig'?34:25,(B.way=='dig'?210:150)/w.n));w.to(d,x,y);e.append(d);return d};
 const next=()=>{wipe();w.o++;if(w.o>=rows){over=true;w.clock?.pause();over=false;const ms=D.fin?.(w)||0;ok=false;return ms?w.later(ms,()=>T.finish()):T.finish()}
  const s=P[w.o];i=0;slip=false;w.n=s.length;
  if(D.spots){let u=[...new Set(s)];for(const c of[...B.pool].sort(()=>Math.random()-.5)){if(u.length>=3)break;if(!u.includes(c)&&c!=' ')u.push(c)}u.sort((a,b)=>col(a)-col(b));const m={};u.forEach((c,j)=>{const[x,y]=D.at(j,u.length);m[c]=tok(c,x,y)});w.toks=[...s].map(c=>m[c]);D.row(w)}
  else{w.toks=[...s].map(c=>tok(c,50,-20));D.row(w)}
  new Set(w.toks).forEach(t=>t.animate([{opacity:0},{opacity:1}],{duration:T.ms(260)+1}));top();
  w.later(w.o?300:450,()=>{ok=true;lit();if(tI)T.idle(performance.now()-tI);tI=0;if(B.wait){an?.cancel();an=e.querySelector('.wbar i').animate([{width:'100%',background:'#58b866'},{background:'#ffc94a',offset:.55},{width:0,background:'#ef5a4c'}],{duration:T.ms(B.wait*s.length+2500),fill:'forwards'});T.hold(an);an.onfinish=()=>{if(!ok||over)return;ok=false;tI=performance.now();T.lost(s.length-i,s[i]);done+=s.length-i;T.bar(done/total);lit();w.toks.slice(i).forEach(t=>t.classList.add('gray'));w.shake(w.h||w.cr||w.en||w.toks[0]);w.later(900,next)}}})};
 D.set?.(w);next();
 return{want:()=>ok?P[w.o][i]:'',end(){over=true;if(w.clock){w.clock.onfinish=null;w.clock.cancel()}if(an){an.onfinish=null;an.cancel()}},press(k){if(!ok)return;const s=P[w.o],c=s[i],t=w.toks[i];
  if(!T.same(c,k)){slip=true;T.wrong(c);t.querySelector('b').parentNode.animate([{translate:'-9px 0'},{translate:'9px 0'},{translate:'0 0'}],{duration:220,composite:'add'});return}
  T.good(c,slip);slip=false;i++;done++;w.f=done/total;T.bar(w.f);w.grow();if(!D.spots)t.classList.add('dn2');D.hit(w,t,i-1);top();if(i<s.length)return lit();
  ok=false;tI=performance.now();lit();if(an){an.onfinish=null;an.pause()}w.later(D.end(w)+(words?250:0),next)}}};
})();
