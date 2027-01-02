// three free play games that do not work like letter rain: order (build it in order, before the customer leaves),
// memo (remember the letters) and path (find your own way, run from the robber). game.js gives each one the tools in T
(function(){
const X=window.KQX={},rnd=n=>Math.floor(Math.random()*n),box=(T,c,h='')=>{const e=document.createElement('div');e.id='xg';e.className=c;e.innerHTML=h;T.st.append(e);return e};
/* ---- ice cream orders ---- */
X.order=T=>{const{B,$,show,fx}=T;let o=-1,i=0,slip=false,ps=[],an=null,ok=false,done=0;const all=B.orders.join('').length,H=()=>$('#hero');
 const e=box(T,'xo','<div class="tk"><div class="ln"></div><div class="pt"><i></i></div></div>');
 const draw=()=>{e.querySelector('.ln').innerHTML=[...B.orders[o]].map((c,j)=>`<span class="${j<i?'ok':j==i?'nx':''}">${T.sweet(ps[j])}<b>${show(c)}</b></span>`).join('')};
 const leave=(sad)=>{const my=T.token(),h=H();ok=false;an?.pause();T.mark();if(sad)T.hop(h,'shake');h.animate([{translate:'0 0'},{translate:'150% 0'}],{duration:T.ms(sad?600:800),delay:T.ms(sad?250:500),fill:'forwards',easing:'ease-in'});
  if(!sad)$('#cone').animate([{translate:'0 0'},{translate:'55vw -6%',opacity:1,offset:.9},{translate:'60vw 0',opacity:0}],{duration:T.ms(800),delay:T.ms(350),fill:'forwards',easing:'ease-in'});
  setTimeout(()=>{if(T.token()===my)next()},T.ms(1450))};
 const next=()=>{o++;if(o>=B.orders.length)return T.finish();i=0;slip=false;const s=B.orders[o];T.newCone(s.length);ps=[...s].map((_,j)=>T.piece(j));$('#cone').getAnimations().forEach(a=>a.cancel());const h=H();h.getAnimations().forEach(a=>a.cancel());h.innerHTML=T.pic(B.who[o%B.who.length]);h.animate([{translate:'150% 0'},{translate:'0 0'}],{duration:T.ms(500),easing:'ease-out'});fx.bell();
  draw();e.firstElementChild.animate([{transform:'scale(.3)',opacity:0},{transform:'none',opacity:1}],{duration:T.ms(300)});ok=true;T.mark();
  if(!B.wait){e.querySelector('.pt').classList.add('no');return}an=e.querySelector('.pt i').animate([{width:'100%',background:'#58b866'},{background:'#ffc94a',offset:.55},{width:0,background:'#ef5a4c'}],{duration:T.ms(B.wait*s.length+2500),fill:'forwards'});T.hold(an);
  an.onfinish=()=>{if(!ok)return;T.lost(s.length-i,s[i]);done+=s.length-i;T.bar(done/all);leave(true)}};
 next();
 return{want:()=>ok?B.orders[o][i]:'',press(k){if(!ok)return;const s=B.orders[o],c=s[i];if(!T.same(c,k)){slip=true;T.wrong(c);e.querySelector('.nx')?.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:220});return}
  T.good(c,slip);slip=false;T.top(i,ps[i]);i++;done++;T.bar(done/all);draw();if(i<s.length)return T.mark();fx.star(2);T.hop(H());leave(false)}}};
/* ---- memory ---- */
X.memo=T=>{const{B,show,fx}=T;let o=-1,i=0,slip=false,ok=false,done=0;const all=B.sets.join('').length,e=box(T,'xm','<div class="cds"></div>');
 const cs=()=>[...e.querySelectorAll('.cd')],flip=(c,on)=>c.classList.toggle('up',on);
 const next=()=>{const my=T.token();o++;if(o>=B.sets.length)return T.finish();i=0;slip=false;const s=B.sets[o];e.firstElementChild.style.setProperty('--n',s.length);e.firstElementChild.innerHTML=[...s].map(c=>`<div class="cd"><div class="in"><i class="bk2">?</i><b>${show(c)}</b></div></div>`).join('');peek(my,cs(),700+750*s.length,350)};
 // show the letters for a moment, then hide them
 const peek=(my,l,ms,d=0)=>{ok=false;T.mark();setTimeout(()=>{if(T.token()!==my)return;l.forEach(c=>flip(c,true));setTimeout(()=>{if(T.token()!==my)return;l.forEach(c=>flip(c,false));setTimeout(()=>{if(T.token()!==my)return;ok=true;cs()[i]?.classList.add('nx');T.mark()},T.ms(260))},T.ms(ms))},T.ms(d))};
 next();
 return{secret:true,want:()=>ok?B.sets[o][i]:'',press(k){if(!ok)return;const s=B.sets[o],c=s[i],l=cs();if(!T.same(c,k)){slip=true;T.wrong(c);l[i].animate([{translate:'-9px 0'},{translate:'9px 0'},{translate:'0 0'}],{duration:220});return peek(T.token(),[l[i]],900,150)}
  T.good(c,slip);slip=false;flip(l[i],true);l[i].classList.remove('nx');l[i].classList.add('ok');T.bits(l[i]);T.hop();i++;done++;T.bar(done/all);if(i<s.length){l[i].classList.add('nx');return T.mark()}
  ok=false;T.mark();fx.star(1);const my=T.token();setTimeout(()=>{if(T.token()===my)next()},T.ms(750))}}};
/* ---- treasure hunt ---- */
const W=6,HH=4,at=(x,y)=>y*W+x,near=p=>{const x=p%W,y=p/W|0;return[x>0&&p-1,x<W-1&&p+1,y>0&&p-W,y<HH-1&&p+W].filter(q=>q!==false)};
// first step and length of the shortest way from a to any goal
const way=(a,goal,wall)=>{const from={[a]:a},q=[a];while(q.length){const p=q.shift();if(p!=a&&goal(p)){let s=p,n=1;while(from[s]!=a){s=from[s];n++}return{s,n}}for(const r of near(p))if(from[r]==null&&!wall(r)){from[r]=p;q.push(r)}}return null};
X.way=way;X.near=near;
X.map=()=>{for(;;){const all=Array.from({length:W*HH},(_,i)=>i).filter(i=>i!=at(0,HH-1)&&i!=at(W-1,0)),pull=()=>all.splice(rnd(all.length),1)[0],rock=[pull(),pull(),pull(),pull()],star=[pull(),pull(),pull()],chest=at(W-1,0),bad=w=>rock.includes(w);/* the chest is shut until the last star, so every star needs a way around it */if(way(at(0,HH-1),p=>p==chest,bad)&&star.every(g=>way(at(0,HH-1),p=>p==g,p=>bad(p)||p==chest)))return{rock,star,chest,me:at(0,HH-1),foe:[at(W-1,HH-1),at(W-2,HH-1),at(W-1,HH-2),at(W-2,HH-2),at(0,0)].find(p=>!bad(p)&&!star.includes(p))}}};
X.path=T=>{const{B,show,fx}=T;let m,mi=-1,ok=false,L={},hits=0,caught=0,tick;const e=box(T,'xp','<div class="bd2"></div>'),bd=e.firstElementChild;
 const size=()=>{const r=T.st.getBoundingClientRect(),t=Math.floor(Math.min((r.width-24)/W,(r.height-84)/HH));bd.style.setProperty('--t',t+'px')};
 const wall=p=>m.rock.includes(p),open=()=>!m.star.length,goal=p=>open()?p==m.chest:m.star.includes(p);
 const put=(q,p)=>{const a=e.querySelector(q);a.style.translate=`calc(var(--t)*${p%W}) calc(var(--t)*${p/W|0})`};
 // only the tiles next to you carry letters, so there is always a choice and never a wall of letters
 const letters=()=>{const used=[];L={};near(m.me).filter(p=>!wall(p)&&(p!=m.chest||open())).forEach(p=>{const c=B.draw(used);used.push(c);L[p]=c});bd.querySelectorAll('.tl2').forEach((t,p)=>{t.classList.toggle('on',!!L[p]);t.querySelector('b').textContent=L[p]?show(L[p]):'';t.classList.toggle('st2',m.star.includes(p))});bd.querySelector('.chest').classList.toggle('op',open())};
 const next=()=>{mi++;if(mi>=B.maps)return T.finish();m=X.map();size();bd.innerHTML=Array.from({length:W*HH},(_,p)=>`<div class="tl2"><em>★</em>${wall(p)?T.pic('g-tree'):p==m.chest?`<span class="chest">${T.pic('g-chest')}</span>`:''}<b></b></div>`).join('')+`<div class="wk foe">${T.pic('g-robber')}</div><div class="wk me">${T.pic(T.hero)}</div>`;put('.me',m.me);put('.foe',m.foe);letters();ok=true;T.mark();clock()};
 const clock=()=>{clearTimeout(tick);const my=T.token();tick=setTimeout(()=>{if(T.token()!==my||!ok)return;if(!document.hidden){const w=way(m.foe,p=>p==m.me,p=>wall(p)||p==m.chest);if(w){m.foe=w.s;put('.foe',m.foe);if(m.foe==m.me)return grab()}}clock()},T.ms(Math.max(1600,B.pace-300*mi)))};
 const grab=()=>{const my=T.token();ok=false;caught++;clearTimeout(tick);T.lost(3);T.mark();e.querySelector('.me').firstElementChild.animate([{rotate:'-14deg'},{rotate:'14deg'},{rotate:'-14deg'},{rotate:'0deg'}],{duration:420});
  setTimeout(()=>{if(T.token()!==my)return;if(caught>=5){T.lost(10*(B.maps-mi));return T.finish()}m.foe=[at(W-1,HH-1),at(0,0),at(W-1,0)+W,at(0,HH-1)].filter(p=>!wall(p)&&p!=m.chest).map(p=>[p,way(p,q=>q==m.me,wall)?.n||0]).sort((a,b)=>b[1]-a[1])[0][0];put('.foe',m.foe);letters();ok=true;T.mark();clock()},T.ms(900))};
 next();
 const best=()=>{const risky=p=>p==m.foe||near(m.foe).includes(p),w=way(m.me,goal,p=>wall(p)||p==m.chest&&!open()||risky(p))||way(m.me,goal,p=>wall(p)||p==m.chest&&!open()||p==m.foe);return w?w.s:+Object.keys(L).find(p=>p!=m.foe)};
 return{want:()=>ok?L[best()]||'':'',resize:size,end:()=>clearTimeout(tick),press(k){if(!ok)return;const p=Object.keys(L).find(p=>T.same(L[p],k));if(p==null){T.wrong(L[best()]);return}
  T.good(L[p],false);hits++;m.me=+p;put('.me',m.me);if(m.me==m.foe)return grab();const s=m.star.indexOf(m.me);if(s>=0){m.star.splice(s,1);fx.star(2-m.star.length);T.bits(e.querySelector('.me'));T.bar((mi+(3-m.star.length)/4)/B.maps)}
  if(m.me==m.chest){ok=false;clearTimeout(tick);T.mark();T.bar((mi+1)/B.maps);fx.bell();T.bits(e.querySelector('.me'));const my=T.token();setTimeout(()=>{if(T.token()===my)next()},T.ms(1000));return}
  letters();T.mark()}}};
})();
