// plays one step of a level. KQG.run(build, theme, title, done)
(function(){
const{K,FC,HF,HK,hands,big,scoop,TOP,FL,plate,SP,PL,coneBase,face}=KQD,A=KQA,C=KQ,{say,fx,key:ck}=A;
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
const G=window.KQG={ms:1};let st,B,TM,R,live=[],left=[],playing=false,over=null,setup=null,done,pi=0,ci=0,rd=0,spawnT,nagT,hintT,lateT,rival=null,fly=0,slots=0,n=0,lane=-1,t0=0,sticky=false;
// where the middle of the letter sits on each picture, in percent of its box
const MID={princess:45,cave:45,dragon:55,dino:55,knight:47,flamingo:48,mermaid:48,unicorn:53,icecream:56,fight:54,ring:58,jewel:58,balloon:47.5,treehouse:54,vet:48,pop:55,bunny:47,fire:62,trash:55,farm:55,camp:47,safari:60,saints:53.5,guad:53.5,lucy:57,george:47},MIX={tea:47.5,pop:46.5};
const img=(c,cls)=>`<div class="${cls}" style="--y:${MID[TM.item]||51}%;--x:${MIX[TM.item]||50}%">`;
const H=()=>$('#hero'),show=c=>c===' '?'␣':c.toUpperCase()==c||B.level>=18?c:c.toUpperCase();
/* ---- keyboard and hands ---- */
const HOME={0:'a',1:'s',2:'d',3:'f',5:'j',6:'k',7:'l',8:';'};
const under=act=>{$('#hd').innerHTML=`<svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${hands(26,act)}</svg>`};
function keys(){const p=B.pool,has=s=>[...s].some(c=>p.includes(c)),caps=/[A-Z]/.test((B.prompts||B.tokens||[]).join('')),r=has('1234567890')?4:has('zxcvbnm.,')||p.includes(' ')?3:has('qwertyuiop')?2:1;sticky=false;
 const k=c=>`<button tabindex="-1" class="key ${c=='f'||c=='j'?'bump':''} ${p.includes(c)?'':'dim'}" data-k="${c}" style="--c:${FC[C.FINGER[c]]||'#fff'}">${c.toUpperCase()}</button>`,row=(s,c)=>`<div class="kr ${c}">${[...s].map(k).join('')}</div>`,sh=x=>`<button tabindex="-1" class="key wide ${caps?'':'dim'}" data-k="Shift" data-s="${x}" style="--c:#ffb7c3">shift</button>`;
 const e=$('#kb');e.className='r'+r;e.innerHTML=`<div class="kw">${r>3?row('1234567890','n'):''}${r>1?row('qwertyuiop','u'):''}${row('asdfghjkl;','')}${r>2?(caps?`<div class="kr sh">${sh('l')}${[...'zxcvbnm,.'].map(k).join('')}${sh('r')}</div>`:row('zxcvbnm,.','b')):''}${p.includes(' ')?`<button tabindex="-1" class="key spc" data-k=" " style="--c:#fff">space</button>`:''}</div><div id="hd"></div>`;under([])}
const want=()=>{if(!playing)return'';if(B.g=='play'){const t=live[0];return t?t.s[t.i]:''}if(B.g=='listen')return B.rounds[pi]?.c||'';return B.prompts[pi]?.[ci]||''};
function mark(now){clearTimeout(hintT);document.querySelectorAll('.key.on').forEach(e=>e.classList.remove('on'));under([]);const c=want();st.dataset.next=c;live.forEach((d,j)=>d.el.classList.toggle('t',j==0));if(!c)return;
 const go=()=>{const l=c.toLowerCase(),f=C.FINGER[l],act=[];$(`.key[data-k="${CSS.escape(l)}"]`)?.classList.add('on');if(HOME[f])act.push(HOME[f]);if(c!=l){const r=f<4;$(`.key[data-s="${r?'r':'l'}"]`)?.classList.add('on');act.push(r?';':'a')}under(act)};
 G.glow=go;if(!B.glow||now)go();else hintT=setTimeout(go,B.glow)}
function call(pre,find){const c=want();clearTimeout(nagT);if(!c)return;const k=ck(c);say(...[].concat(pre||[]),(find||B.g=='listen'?'find-':'')+k);nag()}
const nag=()=>{clearTimeout(nagT);nagT=setTimeout(()=>{if(playing&&want()){G.glow?.();say(/[A-Z]/.test(want())?'k-shift':'','find-'+ck(want()));nag()}},5200)};
/* ---- score ---- */
const pct=()=>R.hit+R.bad+R.lost?C.percent(R.hit,R.bad,R.lost):100;
const score=()=>{$('#pt').textContent=R.pts;const p=pct(),e=$('#pc');e.textContent=p+'%';e.style.background=p<C.PASS?'#ffb3a6':'#fff'};
const tally=(c,ok)=>{const o=R.keys[c]=R.keys[c]||[0,0];o[ok?0:1]++};
const bar=f=>$('#lf i').style.width=Math.min(100,f*100)+'%';
function good(c,miss){R.hit++;R.run++;R.best=Math.max(R.best,R.run);R.pts+=C.points(R.run,miss);tally(c,1);score();fx.hit(R.run);if(R.run%10==0){const w=['wow','super','great','cool'][R.run/10%4];yay({wow:'Wow!',super:'Super!',great:'Great!',cool:'Cool!'}[w]);return w}return''}
function wrong(c){R.bad++;R.run=0;tally(c,0);score();fx.no();mark(true);hop(H(),'shake')}
/* ---- little animations ---- */
const COL=['#ffe14d','#31c3c0','#fff','#ff4f8b'];
function bits(x,y,m=12){if(calm)return;for(let i=0;i<m;i++){const b=document.createElement('i');b.className='bit';b.style.cssText=`left:${x}px;top:${y}px;background:${COL[i%4]}`;st.append(b);const a=i/m*6.28,d=50+Math.random()*90;b.animate([{transform:'scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+30}px) scale(.3)`,opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>b.remove()}}
function yay(s){const b=document.createElement('div');b.className='yay';b.textContent=s;st.append(b);b.animate([{transform:'translate(-50%,20px) scale(.3)',opacity:0},{transform:'translate(-50%,0) scale(1.15)',opacity:1,offset:.25},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.7},{transform:'translate(-50%,-50px)',opacity:0}],{duration:1300}).onfinish=()=>b.remove()}
function hop(e,k){if(calm||!e)return;const i=e.querySelector('img');if(!i)return;const m=TM.glass?.25:1;e.animate(k=='shake'?[{transform:`translateX(${-10*m}px)`},{transform:`translateX(${10*m}px)`},{transform:`translateX(${-6*m}px)`},{transform:'none'}]:[{transform:'none'},{transform:`translateY(${-14*m}%) rotate(${-3*m}deg)`},{transform:'none'}],{duration:k=='shake'?260:300})}
const rel=e=>{const s=st.getBoundingClientRect(),r=e.getBoundingClientRect();return{x:r.x-s.x,y:r.y-s.y,w:r.width,h:r.height}};
const mid=e=>{const r=rel(e);return[r.x+r.w/2,r.y+r.h/2]};
/* ---- letters that move: rain, pop, slide, peek, cone ---- */
const piece=i=>i<3?{k:'s',c:FL[(i+n)%5]}:i>=n-1?{k:'cherry'}:{k:['straw','cookie','star','berry','candy'][(i+n)%5]};
const sweet=p=>`<svg viewBox="-4 -4 108 108">${p.k=='s'?scoop(50,56,48,p.c,6):TOP[p.k]}${plate}</svg>`;
const spotOf=o=>o>=n-1?[150,42]:o<3?SP[o]:(([x,y])=>[x+(o>11?16:0),y+(o>11?10:0)])(PL[(o-3)%PL.length]);
const addPiece=(o,p)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','pc');if(o<3){const[x,y,r]=SP[o];g.innerHTML=scoop(x,y,r,p.c,8);$('#sc').append(g);if(o==0)$('#fa').innerHTML=`<g transform="translate(150 262) scale(1.1)">${face}</g>`}else{const q=spotOf(o),z=o>=n-1?.62:.4;g.innerHTML=`<g transform="translate(${q[0]-50*z} ${q[1]-50*z}) scale(${z})">${TOP[p.k]}</g>`;$('#to').append(g)}};
const skin=()=>{if(B.play!='cone')return;live.forEach((d,j)=>{const p=piece(slots+j);if(p.k!=d.p.k||p.c!=d.p.c){d.p=p;d.el.querySelector('.sh').innerHTML=sweet(p)}})};
const wtxt=d=>[...d.s].map((c,i)=>`<span class="${i<d.i?'ok':i==d.i?'nx':''}">${c==' '?(i==d.i?'␣':' '):show(c)}</span>`).join('');
function spawn(){clearTimeout(spawnT);if(!playing)return;if(left.length&&live.length<B.max){const s=left.shift(),el=document.createElement('div'),cone=B.play=='cone',d={s,i:0,el,miss:false};
  if(s.length>1){el.className='dr wd';el.innerHTML=`<div class="wp sh">${C.PIC[s]?`<span>${C.PIC[s]}</span>`:''}<div>${wtxt(d)}</div></div>`}
  else{el.className='dr'+(cone?' cn2':'');el.style.setProperty('--y',(MID[TM.item]||51)+'%');el.style.setProperty('--x',(MIX[TM.item]||50)+'%');if(cone)d.p=piece(slots+live.length);el.innerHTML=`<div class="sh">${cone?sweet(d.p):`<img src="${KQI('i-'+TM.item)}" alt="">`}</div><b>${show(s)}</b>`}
  st.append(el);const W=st.clientWidth,Hh=st.clientHeight,w=el.offsetWidth,h=el.offsetHeight,L=cone?[.5,.66,.58]:B.play=='slide'?[.24,.5,.68]:[.42,.72,.56,.88];let q;do q=Math.floor(Math.random()*L.length);while(q==lane);lane=q;let fr,o={duration:B.t*G.ms,fill:'forwards',easing:'linear'};
  const X=f=>Math.min(W-w-6,Math.max(W*.3,W*f-w/2)),T=(x,y,z='')=>({transform:`translate(${x}px,${y}px) ${z}`});
  if(B.play=='pop'){const x=X(L[q]);fr=[T(x,Hh),T(x+18,Hh*.66),T(x-14,Hh*.33),T(x,-h)]}
  else if(B.play=='slide'){const y=Math.min(Hh*L[q],Hh-h-8);fr=[T(W,y),T(W*.24,y)]}
  else if(B.play=='peek'){const all=[.4,.62,.84].flatMap(x=>[.2,.58].map(y=>[x,y])).filter(p=>!live.some(z=>z.sp==p[0]+'/'+p[1])),p=all[Math.floor(Math.random()*all.length)];d.sp=p[0]+'/'+p[1];const x=X(p[0]),y=Math.min(Hh*p[1],Hh-h-6);fr=[{...T(x,y+h*.5,'scale(0)'),offset:0},{...T(x,y,'scale(1.1)'),offset:.05},{...T(x,y,'scale(1)'),offset:.08},{...T(x,y,'scale(1)'),offset:.92},{...T(x,y+h*.5,'scale(0)'),offset:1}]}
  else{const x=X(L[q]);fr=[T(x,-h*.6),T(x,Hh*(cone?.86:.95)-h)]}
  d.an=el.animate(fr,o);d.an.onfinish=()=>drop(d);live.push(d);if(live.length==1){mark();s.length>1?word(s):call()}}
 if(left.length)spawnT=setTimeout(spawn,B.gap*G.ms)}
const word=s=>{say(A.word(s));nag()};
function drop(d){const j=live.indexOf(d);if(j<0||!playing)return;const[x,y]=mid(d.el);live.splice(j,1);R.lost+=d.s.length-d.i;tally(d.s[d.i],0);R.run=0;score();fx.splat();d.el.remove();
 if(B.play!='pop'){const w=Math.min(170,st.clientHeight*.2),b=document.createElement('i');b.className='splat';b.style.cssText=`left:${x-w*.6}px;top:${y+w*.3}px;width:${w*1.2}px;height:${w*.28}px;background:${d.p?.c||'#ffb15c'}`;st.append(b);b.animate([{transform:'scale(.3,2)'},{transform:'scale(1.15,.8)',offset:.15},{transform:'none',opacity:1,offset:.7},{opacity:0}],{duration:1700}).onfinish=()=>b.remove()}
 bits(x,Math.max(20,y),8);hop(H(),'shake');skin();mark();prog();if(live.length)live[0].s.length>1?word(live[0].s):call('fell');else if(left.length){say('fell');clearTimeout(spawnT);spawnT=setTimeout(spawn,1100*G.ms)}check()}
const prog=()=>bar(1-(left.length+live.length)/n),check=()=>{if(playing&&!left.length&&!live.length&&!fly)finish()};
function pressPlay(k){if(!live.length)return;const words=live[0].s.length>1;let j=words?(C.same(live[0].s[live[0].i],k)?0:-1):live.findIndex(d=>C.same(d.s[0],k));if(j<0){live[0].miss=true;live[0].el.querySelector('.sh').animate([{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'none'}],{duration:220});wrong(want());call();return}
 const d=live[j],pre=good(d.s[d.i],d.miss);d.miss=false;d.i++;if(d.i<d.s.length){d.el.querySelector('.wp div').innerHTML=wtxt(d);mark();nag();if(d.s[d.i]==' ')say('space');return}
 live.splice(j,1);const r=rel(d.el),x0=r.x,y0=r.y;d.an.onfinish=null;d.an.cancel();d.el.classList.remove('t');
 if(B.play=='cone'){const o=slots++;fly++;skin();const u=rel($('#cone')),z=u.w/300,q=spotOf(o),x1=u.x+q[0]*z-r.w/2,y1=u.y+q[1]*z-r.h/2;d.el.querySelector('b').remove();
  d.el.animate([{transform:`translate(${x0}px,${y0}px)`},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-60}px) rotate(-160deg)`},{transform:`translate(${x1}px,${y1}px) rotate(-360deg) scale(.8)`}],{duration:calm?1:380,easing:'ease-in'}).onfinish=()=>{d.el.remove();addPiece(o,d.p);fx.plop();bits(x1+r.w/2,y1+r.h/2);$('#cone').animate([{transform:'translateX(-50%) scale(1.06,.94)'},{transform:'translateX(-50%)'}],{duration:220});fly--;check()}}
 else if(B.play=='slide'){fly++;hop(H());fx.whoosh();const[hx,hy]=mid(H()),b=document.createElement('img');b.src=KQI('i-'+TM.item);b.alt='';b.style.cssText='position:absolute;left:-25px;top:-25px;width:50px;z-index:6';st.append(b);d.el.style.transform=`translate(${x0}px,${y0}px)`;b.animate([{transform:`translate(${hx}px,${hy}px)`},{transform:`translate(${x0+r.w/2}px,${y0+r.h/2}px) rotate(400deg)`}],{duration:calm?1:170}).onfinish=()=>{b.remove();d.el.remove();fx.pop();bits(x0+r.w/2,y0+r.h/2);fly--;check()}}
 else if(B.play=='rain'){hop(H());const[hx,hy]=mid(H());fly++;d.el.animate([{transform:`translate(${x0}px,${y0}px)`},{transform:`translate(${(hx+x0)/2}px,${Math.min(hy,y0)-50}px) rotate(-180deg) scale(.8)`},{transform:`translate(${hx-r.w/2}px,${hy-r.h/2}px) rotate(-360deg) scale(.2)`}],{duration:calm?1:360,easing:'ease-in'}).onfinish=()=>{d.el.remove();fx.pop();bits(hx,hy);fly--;check()}}
 else{d.el.remove();fx.pop();hop(H());bits(x0+r.w/2,y0+r.h/2,14)}
 mark();prog();if(live.length)live[0].s.length>1?word(live[0].s):call(pre);else{clearTimeout(nagT);if(pre)say(pre);clearTimeout(spawnT);spawnT=setTimeout(spawn,350*G.ms)}check()}
/* ---- letters in a line: learn, row, word, sentence, race ---- */
const total=()=>B.prompts.reduce((a,p)=>a+p.length,0);let typed=0;
function drawLine(){const p=B.prompts[pi],ln=$('#ln'),cl=i=>i<ci?'ok':i==ci?'nx':'';
 if(B.g=='learn')ln.innerHTML=`<div class="tls">${img(p,'lt one nx')}<img src="${KQI('i-'+TM.item)}" alt=""><b>${show(p)}</b></div></div><div class="cap">${finger(p)}</div>`;
 else if(B.g=='row')ln.innerHTML=`<div class="tls">${[...p].map((c,i)=>`${img(c,'lt '+cl(i))}<img src="${KQI('i-'+TM.item)}" alt=""><b>${show(c)}</b></div>`).join('')}</div>`;
 else{let i=0;const se=B.g=='sent'||p.length>12;ln.innerHTML=(C.PIC[p]?`<div class="pc2">${C.PIC[p]}</div>`:'')+`<div class="wl ${se?'se':''}">${p.split(/(?<= )/).map(w=>`<span class="q">${[...w].map(c=>`<i class="${c==' '?'sp ':''}${cl(i++)}">${c==' '?'&nbsp;':show(c)}</i>`).join('')}</span>`).join('')}</div>`}
 if(B.g=='row')stand()}
const stand=()=>{const t=$('#ln .lt.nx');if(!t)return;const r=rel(t),h=H();h.style.left=Math.max(0,r.x+r.w/2-h.offsetWidth/2)+'px';h.style.bottom=st.clientHeight-r.y+2+'px'};
const NM=['Left pinky','Left ring finger','Left tall finger','Left pointer finger','Thumb','Right pointer finger','Right tall finger','Right ring finger','Right pinky'],finger=c=>`${NM[C.FINGER[c]]}: ${c==' '?'space bar':c.toUpperCase()}`;
function newPrompt(pre){const p=B.prompts[pi];drawLine();mark();if(B.g=='learn'){say(pre,p!=B.prompts[pi-1]?'p-'+ck(p):ck(p));nag()}else if(B.g=='row')call(pre);else if(B.g=='race'&&B.free)call(pre);else{say(pre,A.word(p));nag()}}
function pressLine(k){const p=B.prompts[pi],c=p[ci];if(!C.same(c,k)){G.slip=true;wrong(c);say('find-'+ck(c));nag();$('#ln .nx')?.animate([{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'none'}],{duration:220});return}
 const pre=good(c,G.slip);G.slip=false;const e=$('#ln .nx');if(e){const[x,y]=mid(e);bits(x,y,B.g=='sent'||B.g=='race'?4:9)}ci++;typed++;bar(typed/total());if(B.g!='row')hop(H());if(B.g=='race')move();
 if(ci>=p.length){ci=0;pi++;if(pi>=B.prompts.length){drawLineEnd();return finish()}const me=over;playing=false;drawLineEnd();fx.boing();hop(H());setTimeout(()=>{if(over===me){playing=true;newPrompt(pre)}},B.g=='learn'?380*G.ms:B.g=='race'?60:420*G.ms);return}
 drawLine();mark();if(B.g=='row')call(pre);else nag()}
const drawLineEnd=()=>document.querySelectorAll('#ln .nx').forEach(e=>{e.classList.remove('nx');e.classList.add('ok')});
/* ---- race ---- */
function move(){const f=typed/total();if(TM.glass)$('.trk .me i').style.width=f*100+'%';else{const h=H();h.style.left=f*(st.clientWidth-h.offsetWidth-44)+'px';$('#bgd').style.backgroundPosition=`${f*100}% bottom`}}
function startRace(){const ms=B.per*total()*G.ms;if(TM.glass){rival=$('.trk .tm i').animate([{width:'100%'},{width:0}],{duration:ms,fill:'forwards'})}else{const r=$('#rival');rival=r.animate([{left:0},{left:st.clientWidth-r.offsetWidth-44+'px'}],{duration:ms,fill:'forwards'})}
 const me=over;rival.onfinish=()=>{if(over!==me||!R.on)return;R.lost+=total()-typed;if(B.prompts[pi]?.[ci])tally(B.prompts[pi][ci],0);R.beat=true;score();finish()}}
/* ---- listen ---- */
function newRound(pre){const r=B.rounds[pi];$('#ln').innerHTML=`<div class="ops">${r.opts.map(c=>`<button tabindex="-1" class="lt" data-k="${c}" style="--y:${MID[TM.item]||51}%;--x:${MIX[TM.item]||50}%"><img src="${KQI('i-'+TM.item)}" alt=""><b>${show(c)}</b></button>`).join('')}</div>`;st.dataset.next=r.c;mark();say(pre,'find-'+ck(r.c));nag();clearTimeout(lateT);lateT=setTimeout(()=>{if(!playing)return;R.lost++;R.run=0;tally(r.c,0);score();fx.splat();hop(H(),'shake');step('late')},B.t*G.ms);
 const step=p=>{const me=over;playing=false;clearTimeout(lateT);pi++;bar(pi/B.rounds.length);if(pi>=B.rounds.length)return finish();setTimeout(()=>{if(over===me){playing=true;newRound(p)}},500*G.ms)};G.step=step}
function pressListen(k){const r=B.rounds[pi];if(!C.same(r.c,k)){G.slip=true;wrong(r.c);say('find-'+ck(r.c));nag();return}const pre=good(r.c,G.slip);G.slip=false;const e=$(`#ln .lt[data-k="${CSS.escape(r.c)}"]`);if(e){const[x,y]=mid(e);bits(x,y,14);e.classList.add('ok')}fx.pop();hop(H());G.step(pre)}
/* ---- keys in ---- */
function press(k){if(k.length>1)return;const e=$(`.key[data-k="${CSS.escape(k.toLowerCase())}"]`);if(e){e.classList.add('dn');setTimeout(()=>e.classList.remove('dn'),130)}
 if(setup){setup(k.toLowerCase());return}if(!playing)return;if(!/^[a-z0-9;:,.<> !]$/i.test(k))return;
 const b=R.bad;B.g=='play'?pressPlay(k):B.g=='listen'?pressListen(k):pressLine(k);if(R.bad>b&&e){e.classList.add('bad');setTimeout(()=>e.classList.remove('bad'),300)}}
/* ---- start and stop ---- */
function stop(){const was=over;over={};setup=null;was?.end?.();say();playing=false;[spawnT,nagT,hintT,lateT].forEach(clearTimeout);live.forEach(d=>{d.an.onfinish=null;d.el.remove()});live=[];fly=0;if(rival){rival.onfinish=null;rival.cancel();rival=null}if(R)R.on=false;
 st?.querySelectorAll('.bub,.splat,.dr,.yay,.trk').forEach(e=>e.remove());$('#cone')?.getAnimations().forEach(a=>a.cancel());document.querySelectorAll('.ov.tmp').forEach(e=>e.remove())}
const AMB={bit:'bit2',petal:'petal',leaf:'leaf',snow:'snow',bubble:'bubble',cloud:'cloud',spark:'spark',star:'star'};
function stage(){st=$('#st');const kind=AMB[TM.amb],num=kind=='cloud'?4:14;st.className=(B.play=='cone'?'cone ':'')+(B.g=='race'?TM.glass?'grace ':'race ':'')+(B.g=='row'?'rowm':'');st.style.setProperty('--w',`min(25vh,22vw,190px)`);$('#bgd').style.cssText=`background-image:url(${KQI('s-'+TM.scene)})`;
 $('#amb').innerHTML=Array.from({length:num},(_,i)=>`<i class="am ${kind}" style="${kind=='cloud'?`top:${8+i*13}%`:kind=='spark'||kind=='star'?`left:${(i*67)%100}%;top:${(i*37)%70}%`:`left:${(i*61)%100}%`};${kind=='bit2'?`background:${COL[i%4]};`:''}animation-duration:${kind=='cloud'?50+i*14:kind=='spark'||kind=='star'?2.4+i%5*.7:11+i%5*2}s;animation-delay:${-i*(kind=='cloud'?17:1.7)}s"></i>`).join('');
 const h=H(),hs=TM.heroes;rd=(rd+1)%hs.length;const a=hs[(B.step+(B.free?rd:0))%hs.length],b2=hs[(B.step+1+(B.free?rd:0))%hs.length];h.removeAttribute('style');h.className=(B.play=='cone'?'cu':B.g=='row'&&!TM.glass?'small':'')+(TM.glass?(B.g=='row'?' small':' glass'):'');h.innerHTML=`<img src="${KQI(a)}" alt="">`;$('#rival').removeAttribute('style');$('#rival').innerHTML=`<img src="${KQI(b2==a?(/^(c\d|princess|queen|ballet)/.test(a)?'c1':'babyboy'):b2)}" alt="">`;
 $('#ln').hidden=B.g=='play';$('#ln').innerHTML='';$('#cone').innerHTML=B.play=='cone'?`<svg viewBox="0 0 300 480">${coneBase()}<g id="sc"></g><g id="fa"></g><g id="to"></g></svg>`:'';
 if(B.g=='race'&&TM.glass){const t=document.createElement('div');t.className='trk';t.innerHTML='<div class="me"><i></i></div><div class="tm"><i></i></div>';st.append(t)}}
const KIND={learn:'k-learn',row:'k-row',word:'k-word',sent:'k-sent',race:'k-race',listen:'k-listen'};
const TELL={learn:'Press the glowing key.',row:'Press the keys in order.',word:'Type the word.',sent:'Type the sentence.',race:'Type fast to win the race!',listen:'Press the letter you hear.',rain:'Press each letter before it lands.',pop:'Pop each letter before it floats away.',slide:'Press each letter to stop it.',peek:'Press each letter before it hides.',cone:'Press each letter before it falls.'};
G.TELL=TELL;
G.run=async(b,theme,title,cb,opt={})=>{stop();const my=over={};if(window.KQPR){await KQPR;if(over!==my)return}B={...b};TM=theme;done=cb;if(B.g=='play'&&!B.play)B.play=TM.games[B.d]||'rain';if(B.play=='cone'&&B.tokens[0].length>1)B.play='rain';
 R={on:true,hit:0,bad:0,lost:0,pts:0,run:0,best:0,keys:{}};pi=ci=typed=slots=0;G.slip=false;lane=-1;left=B.tokens?[...B.tokens]:[];n=left.length;A.wake();A.tune=Math.max(0,B.level)+B.step;stage();keys();score();bar(0);mark();$('#lv').textContent=title;
 const im=[...st.querySelectorAll('img')].map(i=>i.decode?.().catch(()=>{}));
 if(opt.teach){await place(opt.taught);if(over!==my)return}
 await ready(title,opt);if(over!==my)return;await Promise.race([Promise.all(im),wait(1500)]);if(over!==my)return;
 if(B.play=='cone'){fx.bell();await H().animate([{transform:'translateX(140%)'},{transform:'none'}],{duration:calm?1:700,easing:'ease-out'}).finished;if(over!==my)return;const q=document.createElement('div');q.className='bub';q.textContent='Ice cream, please!';st.append(q);say('please');await wait(1500*G.ms);q.remove();if(over!==my)return}
 playing=true;t0=performance.now();if(B.g=='play')spawn();else if(B.g=='listen')newRound();else{newPrompt();if(B.g=='race'){move();startRace()}}};
async function finish(){playing=false;[spawnT,nagT,hintT,lateT].forEach(clearTimeout);if(rival){rival.onfinish=null;rival.pause()}const my=over;R.on=false;const p=C.percent(R.hit,R.bad,R.lost),s=C.stars(p);mark();R.sec=Math.round((performance.now()-t0)/1000);
 if(s){fx.win();yay(B.g=='race'?'You win!':B.play=='cone'?'Yum!':'Yay!');say(B.play=='cone'?'ty'+B.step%3:B.g=='race'?'wonrace':'yes');const[x,y]=mid(H());bits(x,y,26);const m=TM.glass?.2:1;H().animate([{transform:'none'},{transform:`translateY(${-20*m}%) rotate(${-6*m}deg)`},{transform:'none'},{transform:`translateY(${-20*m}%) rotate(${6*m}deg)`},{transform:'none'}],{duration:1000})}else{fx.sad();if(R.beat)say('lostrace')}
 await wait((s?1200:R.beat?1500:700)*G.ms);if(over===my)done({hit:R.hit,bad:R.bad,lost:R.lost,pts:R.pts,best:R.best,keys:R.keys,sec:R.sec})}
/* ---- hands on the home keys ---- */
const ORDER=['f','j','d','k','s','l','a',';'],FW={f:'Left pointer finger on F',j:'Right pointer finger on J',d:'Left tall finger on D',k:'Right tall finger on K',s:'Left ring finger on S',l:'Right ring finger on L',a:'Left pinky on A',';':'Right pinky on the ; key'};
function sheet(){const o=document.createElement('div');o.className='ov su tmp';o.innerHTML='<div class="pop"><h1></h1><div class="vis" style="width:100%"></div><p></p><div class="row"></div></div>';document.body.append(o);o.querySelector('.vis').addEventListener('pointerdown',e=>{const k=e.target.closest('[data-k]');if(k){e.preventDefault();press(k.dataset.k)}});
 return{o,set(h,act,dn,p=''){o.querySelector('h1').textContent=h;o.querySelector('.vis').innerHTML=big(act,dn);o.querySelector('p').textContent=p},btn(t,f){const b=document.createElement('button');b.className='btn b2';b.textContent=t;b.onclick=()=>{b.blur();f()};o.querySelector('.row').append(b)}}}
const remind=(ks,ms)=>{let t;const go=()=>{say(...ks);t=setTimeout(go,ms)};go();return()=>clearTimeout(t)};
async function place(){const my=over,u=sheet(),dn=[];u.set('Hands on the home keys',[],null,'Put your fingers just like this.');u.btn('Back',()=>G.back());say('set0');
 await wait(5200*G.ms);if(over!==my)return;u.set('Feel the bumps on F and J',['f','j'],null,'Your pointer fingers live there.');say('set1');await wait(5000*G.ms);if(over!==my)return;
 for(const c of ORDER){u.set(FW[c],[c],dn,'Press the glowing key. Keep your other fingers resting.');const quiet=remind(['p-'+ck(c)],8000);
  await new Promise(r=>{setup=k=>{if(k==c)r();else if(/^[a-z;]$/.test(k)){fx.no();say('look')}};my.end=()=>{quiet();r()}});quiet();setup=null;if(over!==my)return;fx.hit(dn.length);dn.push(c);u.set(FW[c],[],dn,'Yes!');await wait(450*G.ms);if(over!==my)return}
 u.set('All your fingers are home!',[],dn,'Keep them right there.');fx.win();say('setok');G.taught?.();await wait(2600*G.ms);if(over===my)u.o.remove()}
// every game waits for a home key
async function ready(title,opt){const my=over,u=sheet(),k=B.play||B.g,act=[...new Set(B.pool)].filter(c=>HK.includes(c));u.set('Press a home key to start!',B.level>=0&&B.level<5?act:['f','j'],null,TELL[k]);if(B.level==0)u.btn('Show me the fingers again',()=>G.again(true));u.btn('Back',()=>G.back());
 let m=0,t;const go=()=>{say(...(m++?['start']:[opt.hello,B.level==-2?'k-tricky':KIND[k]||'k-'+k,'start']));t=setTimeout(go,m==1?13000:11000)};go();
 await new Promise(r=>{setup=x=>{if(HK.includes(x)){fx.hit(3);r()}else if(x.length==1)say('start')};my.end=r});clearTimeout(t);setup=null;u.o.remove()}
Object.assign(G,{stop,press,repeat:()=>{if(playing){if(B.prompts&&B.g!='row'&&B.g!='learn'&&!B.free)say(A.word(B.prompts[pi]));else call('',1)}else if(setup)say('start')},busy:()=>!!setup,isPlaying:()=>playing,want,state:()=>({B,R,TM,live:live.length,left:left.length,pi,ci}),
 shift:()=>{sticky=!sticky;document.querySelectorAll('.key.wide').forEach(e=>e.classList.toggle('dn',sticky))},tap:k=>{if(k=='Shift')return G.shift();const c=sticky?k.toUpperCase():k;if(sticky)G.shift();press(c)}});
A.playing=()=>playing;
document.addEventListener('visibilitychange',()=>{if(!playing)return;const f=document.hidden?'pause':'play';live.forEach(d=>d.an[f]());rival?.[f]()});
addEventListener('resize',()=>{if(playing&&B.g=='row')stand()});
})();
