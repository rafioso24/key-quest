// Key Quest rules: lessons, scoring, saving and badges. No page code here, so Node can test it.
(function (root) {
'use strict';
const PASS = 70;
const FINGER = {}; // key -> finger 0..8 (4 = thumb)
[['qaz1', 0], ['wsx2', 1], ['edc3', 2], ['rfvtgb45', 3], [' ', 4], ['yhnujm67', 5], ['ik,8', 6], ['ol.9', 7], ['p;/0', 8]].forEach(([ks, f]) => [...ks].forEach(k => FINGER[k] = f));
const PIC = {dad:'👨',add:'➕',sad:'😢',flag:'🚩',hall:'🚪',gas:'⛽',fall:'🍂',glad:'😀',salad:'🥗',egg:'🥚',tree:'🌳',pig:'🐷',frog:'🐸',hat:'👒',pie:'🥧',apple:'🍎',star:'⭐',house:'🏠',kite:'🪁',
cat:'🐱',dog:'🐶',sun:'☀️',bus:'🚌',bed:'🛏️',cup:'🥤',box:'📦',map:'🗺️',fish:'🐟',duck:'🦆',cow:'🐮',lion:'🦁',bear:'🐻',bee:'🐝',fox:'🦊',hen:'🐔',bat:'🦇',rat:'🐀',log:'🪵',wig:'💇',can:'🥫',fan:'🪭',van:'🚐',hop:'🐇',mop:'🧹',top:'🔝',
red:'🔴',blue:'🔵',green:'🟢',pink:'🩷',black:'⚫',white:'⚪',brown:'🟤',orange:'🟠',purple:'🟣',yellow:'🟡'};
// one path of lessons. n = new keys, w = words, s = sentences
const LEVELS = [
 {t: 'F J', n: 'fj'}, {t: 'D K', n: 'dk'}, {t: 'S L', n: 'sl'}, {t: 'A ;', n: 'a;'}, {t: 'Home row mix', mix: 1}, {t: 'G H', n: 'gh'},
 {t: 'Home row words', w: 'dad sad add fall flag hall glad gas salad'.split(' ')},
 {t: 'E I', n: 'ei'}, {t: 'R U', n: 'ru'}, {t: 'T Y', n: 'ty'}, {t: 'W O', n: 'wo'}, {t: 'Q P', n: 'qp'},
 {t: 'Top row words', w: 'egg tree pig frog hat pie apple star house kite'.split(' ')},
 {t: 'V M', n: 'vm'}, {t: 'B N', n: 'bn'}, {t: 'C X', n: 'cx'}, {t: 'Z and dot', n: 'z.'}, {t: 'A to Z', mix: 1},
 {t: 'Short words', w: 'cat dog sun bus bed cup box map'.split(' ')}, {t: 'Animal words', w: 'fish duck cow lion bear bee fox hen'.split(' ')},
 {t: 'Rhyming words', w: 'cat hat bat rat can fan van hop mop top'.split(' '), pairs: 1}, {t: 'Color words', w: 'red blue green pink black white brown orange purple yellow'.split(' ')},
 {t: 'Sight words', w: 'the and you we can see like go my is'.split(' ')},
 {t: 'Space bar', n: ' ', w: ['a cat', 'my dog', 'red bus', 'we go', 'big bear', 'i see']},
 {t: '1 2 3', n: '123'}, {t: '4 5 6', n: '456'}, {t: '7 8 9 0', n: '7890'}, {t: 'Counting', w: ['3 cats', '2 dogs', '5 ducks', '4 pigs', '10 bees', '7 fish', '6 frogs']},
 {t: 'Big letters', caps: 1, w: ['Mom', 'Dad', 'Sam', 'Ana', 'Max', 'Lily', 'Ben', 'Zoe']},
 {t: 'Sentences', s: ['I see a cat.', 'We can go.', 'My dog is big.', 'I like red.', 'The sun is up.']},
 {t: 'More sentences', s: ['The river is cold.', 'The boats go at night.', 'We will not give up.', 'He got them warm coats.', 'The 13 stars shine.']},
 {t: 'Honest words', s: ['He reads by the fire.', 'He can split a log in two.', 'Be honest and be kind.', 'All people must be free.']},
 {t: 'A story', ord: 1, s: ['The track is very long.', 'Men come from far away.', 'Tap tap go the hammers.', 'The last spike is gold.', 'Now the trains can meet.']},
 {t: 'All keys speed', w: 'jump quick zebra vest wax yes 8 9 cozy big'.split(' '), s: ['The quick fox can jump over 2 logs.', 'We had pizza at 6 and cake at 7.']},
 {t: 'Short paragraphs', n: ',', s: ['John has a hammer, a very big one. He hits the rock all day.', 'The machine is fast, but John does not stop. John wins.']},
 {t: 'The Tortoise and the Hare', ord: 1, s: ['The hare can run fast. The tortoise is slow, but he does not stop. The hare takes a nap. The tortoise wins the race.']},
 {t: 'The Crow and the Pitcher', ord: 1, s: ['The crow is thirsty. The water is too low. The crow drops in stones, one by one. The water comes up, and he has a drink.']},
 {t: 'Great works', s: ['The Lord is my shepherd; I shall not want.', 'Twinkle, twinkle, little star, how I wonder what you are.', 'To thine own self be true.', 'In the beginning God created the heaven and the earth.']},
 {t: 'We the People', s: ['We the People of the United States, in Order to form a more perfect Union.', 'All men are created equal.', 'Proclaim liberty throughout all the land.', 'Out of many, one.']},
 {t: 'The big party', ord: 1, last: 1, s: ['All the letters are home. The whole town has a party. The friends sing, the bell rings, and we all dance.']}];
// Spanish words. No accents and no n with a tilde, so a US keyboard can type all of them
const ESW = {6: 'sal sala gas ala hada falda gafas salsa alas', 12: 'oso gato pato pera rosa queso flor perro jugo helado', 18: 'sol mar pan uva luz pez tren nube', 19: 'vaca mono zorro abeja cebra conejo caballo gallina', 20: 'gato pato luna cuna rana lana foca boca queso hueso', 21: 'rojo azul verde rosado negro blanco gris naranja morado amarillo', 22: 'el la yo mi un una es con los muy', 23: 'un gato|mi perro|la luna|el sol|yo veo|una flor', 27: '3 gatos|2 perros|5 patos|4 osos|10 abejas|7 peces|6 ranas', 28: 'Ana Luis Mateo Sara Leo Luz Diego Rosa', 33: 'kiwi taxi yate zapato queso jugo 8 9 web grande'};
const ESS = {29: 'Yo veo un gato.|Me gusta el pan.|Mi perro es grande.|El sol sale.|Vamos a jugar.', 30: 'Hace mucho viento.|Los barcos cruzan de noche.|Nadie se rinde.|Todos cuidan a todos.|Las 13 estrellas brillan.', 31: 'Lee junto al fuego.|Parte los troncos en dos.|Siempre dice la verdad.|Todos deben ser libres.', 32: 'El camino es muy largo.|Todos ponen los rieles.|Los martillos suenan.|Falta un clavo de oro.|Los trenes ya se ven.', 33: 'El zorro come 2 kiwis en el taxi.|Hay pizza a las 6 y pastel a las 7.',
 34: 'John tiene un martillo, muy grande. Golpea la roca sin parar.|El taladro es veloz, pero John no se rinde. John gana.', 35: 'La liebre corre mucho. La tortuga va despacio, pero no para. La liebre se duerme. La tortuga llega primero.', 36: 'El cuervo tiene sed. Hay poca agua en la jarra. El cuervo echa piedras, una por una. El agua sube y el cuervo bebe.', 37: 'Cultivo una rosa blanca.', 39: 'Todas las letras ya viven en casa. Hoy hay una gran fiesta. Cantan los amigos, suena la campana y todos bailan.'};
const ESPIC = {sal: '🧂', sala: '🛋️', ala: '🪽', hada: '🧚', falda: '👗', gafas: '👓', salsa: '🫙', alas: '🕊️', gas: '⛽', oso: '🐻', gato: '🐱', pato: '🦆', pera: '🍐', rosa: '🌹', queso: '🧀', flor: '🌸', perro: '🐶', jugo: '🧃', helado: '🍦', sol: '☀️', mar: '🌊', pan: '🍞', uva: '🍇', luz: '💡', pez: '🐠', tren: '🚂', nube: '☁️', vaca: '🐮', mono: '🐵', zorro: '🦊', abeja: '🐝', cebra: '🦓', conejo: '🐰', caballo: '🐴', gallina: '🐔', luna: '🌙', cuna: '🛏️', rana: '🐸', lana: '🧶', foca: '🦭', boca: '👄', hueso: '🦴', rojo: '🔴', azul: '🔵', verde: '🟢', rosado: '🩷', negro: '⚫', blanco: '⚪', gris: '🩶', naranja: '🟠', morado: '🟣', amarillo: '🟡', kiwi: '🥝', taxi: '🚕', yate: '🛥️', zapato: '👞', web: '🕸️',
 piedra: '🪨', honda: '🪃', oveja: '🐑', valle: '🏞️', fuerte: '💪', grande: '🐘', salto: '🤸', madera: '🪵', rueda: '🛞', puerta: '🚪', torre: '🗼', soldado: '💂', muro: '🧱', nieve: '❄️', cielo: '🌤️', manto: '🧥', amor: '❤️', stone: '🪨', sling: '🪃', sheep: '🐑', valley: '🏞️', brave: '💪', big: '🐘', little: '🐭', jump: '🤸', wood: '🪵', wheel: '🛞', gate: '🚪', tower: '🗼', soldier: '💂', wall: '🧱', rose: '🌹', snow: '❄️', hill: '⛰️', flower: '🌸', cloak: '🧥', light: '💡', love: '❤️'};
Object.assign(PIC, ESPIC);
// who wrote it
const BY = {'The Lord is my shepherd; I shall not want.': 'Psalm 23', 'Twinkle, twinkle, little star, how I wonder what you are.': 'Jane Taylor', 'To thine own self be true.': 'William Shakespeare', 'In the beginning God created the heaven and the earth.': 'Genesis 1:1', 'Cultivo una rosa blanca.': 'José Martí', 'We the People of the United States, in Order to form a more perfect Union.': 'The Constitution', 'All men are created equal.': 'The Declaration of Independence', 'Proclaim liberty throughout all the land.': 'Leviticus 25, and the Liberty Bell', 'Out of many, one.': 'E pluribus unum'};
const EN = LEVELS.map(l => ({w: l.w, s: l.s}));
function setLang(x) { LEVELS.forEach((l, i) => { Object.assign(l, EN[i]); if (x !== 'es') return; if (ESW[i]) l.w = ESW[i].split(/\|/.test(ESW[i]) ? '|' : ' '); if (ESS[i]) l.s = i === 37 ? [...EN[i].s, ESS[i]] : ESS[i].split('|'); }); }
const PARTS = [['Home row', 0, 7], ['Top row', 7, 13], ['Bottom row', 13, 18], ['Words', 18, 24], ['Numbers', 24, 28], ['Sentences', 28, 34], ['Paragraphs', 34, 40]];
const uniq = s => [...new Set(s)].join('');
const learned = i => uniq(LEVELS.slice(0, i + 1).map(l => l.n || '').join(''));
const isLetterish = c => c !== ' ';
const pick = (a, r) => a[Math.floor(r() * a.length) % a.length];
const shuffle = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// n keys: every new key comes up about equally, a share is review, and hard keys get extra turns
function keyList(n, fresh, old, hard, r, share) {
  fresh = [...fresh].filter(isLetterish); old = [...old].filter(c => isLetterish(c) && !fresh.includes(c)); hard = [...hard].filter(c => isLetterish(c) && (old.includes(c) || fresh.includes(c)));
  const nh = Math.min(hard.length * 2, Math.floor(n * .25)), nf = old.length ? Math.round((n - nh) * (share == null ? .6 : share)) : n - nh, out = [];
  const deal = (set, k) => { let bag = []; while (k-- > 0) { if (!bag.length) bag = shuffle(set, r); out.push(bag.pop()); } };
  deal(hard, nh); deal(fresh.length ? fresh : old, nf); deal(old.length ? old : fresh, n - nh - nf);
  // deal them out with no key three times in a row
  const cnt = {}; out.forEach(c => cnt[c] = (cnt[c] || 0) + 1); const a = [];
  for (let m = out.length; m > 0; m--) {
    const bar = a.length > 1 && a[a.length - 1] === a[a.length - 2] ? a[a.length - 1] : null, ok = Object.keys(cnt).filter(c => cnt[c] > 0 && c !== bar), can = ok.length ? ok : Object.keys(cnt).filter(c => cnt[c] > 0);
    let c = can.find(x => cnt[x] > 2 * (m - cnt[x])); // one key left in bulk has to go now
    if (!c) { let z = r() * can.reduce((t, x) => t + cnt[x], 0); c = can.find(x => (z -= cnt[x]) < 0) || can[0]; }
    a.push(c); cnt[c]--;
  }
  return a;
}
const chunk = (a, k) => { const o = []; for (let i = 0; i < a.length; i += k) o.push(a.slice(i, i + k).join('')); return o; };
// the steps in a level: learn, lots of repeats, then free play games
function steps(i) {
  const l = LEVELS[i];
  if (l.s && !l.w) return [...(l.n ? [{g: 'learn', d: 0, name: 'Learn'}] : []), {g: 'sent', d: 0, name: 'Practice'}, {g: 'sent', d: 1, name: 'Again'}, {g: 'race', d: 0, name: 'Play'}];
  if (l.s) return [{g: 'sent', d: 0, name: 'Practice'}, {g: 'sent', d: 1, name: 'Again'}, {g: 'race', d: 0, name: 'Play'}];
  if (l.w && !l.n) return [{g: 'word', d: 0, name: 'Practice'}, {g: 'word', d: 1, name: 'Again'}, {g: 'play', d: 0, name: 'Play'}, {g: 'race', d: 1, name: 'Race'}];
  if (l.n === ' ') return [{g: 'learn', d: 0, name: 'Learn'}, {g: 'word', d: 0, name: 'Practice'}, {g: 'word', d: 1, name: 'Again'}, {g: 'race', d: 1, name: 'Race'}];
  if (l.mix) return [{g: 'row', d: 1, name: 'Practice'}, {g: 'row', d: 2, name: 'Again'}, {g: 'listen', d: 0, name: 'Listen'}, {g: 'play', d: 0, name: 'Play'}, {g: 'play', d: 1, name: 'Big play'}];
  const reps = i < 4 ? 3 : i < 12 ? 2 : 2, a = [{g: 'learn', d: 0, name: 'Learn'}];
  for (let d = 0; d < reps; d++) a.push({g: 'row', d, name: ['Repeat', 'Again', 'One more'][d]});
  if (i > 0 && i < 12) a.push({g: 'listen', d: 0, name: 'Listen'});
  return a.concat([{g: 'play', d: 0, name: 'Play'}, {g: 'play', d: 1, name: 'Big play'}]);
}
// speed for falling / rising / sliding games. i = level, d = 0 first play or 1 big play, len = letters in one item
function speed(i, d, len) {
  const e = i / (LEVELS.length - 1), t = Math.round(((len > 1 ? 4200 + 1500 * len : 9600) * (1 - .36 * e)) * (d ? .84 : 1));
  const max = len > 1 ? 1 + (d && i > 20 ? 1 : 0) : i === 0 ? 1 + d : Math.min(4, 2 + Math.floor(i / 7) + d);
  return {t, max, gap: Math.round(t / max * (i < 4 ? 1 : .92)), glow: d ? 2200 : i < 4 ? 500 : 1300};
}
function buildStep(i, s, hard, r) {
  const l = LEVELS[i], st = steps(i)[s], known = learned(i); hard = hard || []; r = r || Math.random;
  const fresh = l.mix ? known : l.n || '', old = l.mix ? '' : known, b = {...st, level: i, step: s, pool: known, glow: 1200};
  if (st.g === 'learn') {
    const ks = [...l.n]; b.prompts = []; const rep = ks.length > 3 ? 2 : ks.length > 1 ? 5 : 3;
    ks.forEach(k => b.prompts.push(...Array(rep).fill(k))); b.prompts.push(...shuffle(ks, r), ...shuffle(ks, r), ...(ks.length < 3 ? shuffle(ks, r) : [])); b.pool = l.n; b.glow = 0;
  } else if (st.g === 'row') {
    if (st.d === 0) { const [a, c] = [l.n[0], l.n[1]], e = l.n[2] || a, f = l.n[3] || c; b.prompts = [a.repeat(4), c.repeat(4), ...(l.n.length > 2 ? [e.repeat(4)] : []), ...(l.n.length > 3 ? [f.repeat(4)] : []), a + a + c + c, a + c + a + c, c + a + e + f, c + c + a + a, e + f + e + f, a + c + c + a, f + e + c + a]; b.pool = l.n; b.glow = 0; }
    else { const n = 45; b.prompts = chunk(keyList(n, fresh, i === 0 ? '' : old, hard, r, st.d === 1 ? .7 : .45), 5); b.glow = st.d === 1 ? 400 : 1200; }
  } else if (st.g === 'word') { b.prompts = st.d ? again(l.w, Math.max(16, l.w.length), r) : [...l.w]; if (!st.d && !l.pairs) b.prompts = b.prompts.flatMap(w => w.length < 5 && l.w.length < 9 ? [w, w] : [w]); b.glow = st.d ? 2200 : 900; }
  else if (st.g === 'sent') { b.prompts = st.d ? shuffle(l.s, r) : [...l.s]; if (l.ord) b.prompts = [...l.s]; b.glow = st.d ? 2500 : 1200; }
  else if (st.g === 'listen') { b.rounds = listenRounds(18, fresh, known, hard, r); b.glow = 4000; b.t = Math.round(11000 - 120 * i); }
  else if (st.g === 'race') { b.prompts = l.s ? shuffle(l.s, r).slice(0, i > 33 ? 2 : 4) : again(l.w, 12, r); b.per = Math.round((i < 13 ? 3300 : 2900 - 35 * (i - 13)) * (st.d ? 1 : 1.1)); b.glow = 1800; }
  else if (l.w) { Object.assign(b, speed(i, st.d, Math.max(...l.w.map(w => w.length)))); b.tokens = again(l.w, 14, r); }
  else { Object.assign(b, speed(i, st.d, 1)); b.tokens = keyList(st.d ? 36 : 28, fresh, i === 0 ? '' : old, hard, r, .6); }
  return b;
}
// n words, going round the list again when it runs out
const again = (w, n, r) => { let a = []; while (a.length < n) { const q = shuffle(w, r); if (a.length && w.length > 1 && q[0] === a[a.length - 1]) q.push(q.shift()); a = a.concat(q); } return a.slice(0, n); };
function listenRounds(n, fresh, known, hard, r) {
  return keyList(n, fresh, known, hard, r, .6).map(c => { const o = shuffle([...known].filter(x => x !== c && isLetterish(x)), r).slice(0, 2); return {c, opts: shuffle([c, ...o], r)}; });
}
// free play uses every key learned so far
const FREE = ['rain', 'order', 'memo', 'path', 'race', 'listen'];
const ORDERS = [4, 4, 4, 5, 5, 5, 6, 6], MEMO = [1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4], split = (a, l) => l.map(k => a.splice(0, k).join('')), sum = l => l.reduce((x, y) => x + y, 0);
function buildFree(g, top, hard, r) {
  r = r || Math.random; const known = learned(top), b = {g, free: 1, level: -1, step: 0, pool: known, d: 1, name: 'Free play'}, sp = speed(Math.min(top, 24), 0, 1), ks = n => keyList(n, known, '', hard || [], r, 1);
  if (g === 'race') return {...b, prompts: chunk(ks(42), 6), per: Math.round(2900 - 30 * top), glow: 1800};
  if (g === 'listen') return {...b, rounds: listenRounds(18, known, known, hard || [], r), t: 9500 - 80 * top, glow: 4000};
  if (g === 'order') return {...b, play: 'cone', orders: split([...ks(sum(ORDERS))], ORDERS), wait: Math.round(3400 - 45 * top), who: ['c1', 'bunny0', 'c2', 'robot0', 'pets0', 'c0', 'unicorn0', 'dragon0'], glow: 1500};
  if (g === 'memo') { const m = top < 2 ? MEMO.map(k => Math.min(k, 3)) : MEMO; return {...b, sets: split([...ks(sum(m))], m)}; }
  if (g === 'path') { const w = [...known].filter(isLetterish), hot = (hard || []).filter(c => w.includes(c)); return {...b, maps: 3, pace: Math.max(2600, 5200 - 70 * top), glow: 5000, draw: used => { const a = [...w, ...hot, ...hot].filter(c => !used.includes(c)); return pick(a.length ? a : [...'asdfjkl'], r); }}; }
  return {...b, ...sp, play: g, g: 'play', glow: 1500, tokens: ks(36)};
}
// extra practice: mostly the hard keys, mixed with easy ones
function buildTricky(hard, top, r) { r = r || Math.random; const known = learned(top); const a = []; for (let i = 0; i < 5; i++) { const h = hard[i % hard.length]; a.push(h.repeat(3) + pick([...known].filter(isLetterish), r) + h); } return {g: 'row', level: -2, step: 0, d: 0, name: 'Tricky keys', pool: uniq(known), prompts: [...a, ...chunk(keyList(10, hard, known, [], r, .7), 5)], glow: 0}; }
// the stops that end a land: the big job, a bonus and the hidden photo. Y = the story, x = language
const STOPS = ['job', 'bonus', 'pic'];
// Time Doors: 14 history games between the levels and the big job. A door keeps its number for good, so its stars stay safe. DL = the land of each door
const DL = [0, 1, 2, 3, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7], doorsIn = k => DL.flatMap((l, n) => l === k ? ['door' + n] : []), stopsIn = k => [...doorsIn(k), ...STOPS];
// one door is a few short scenes in a row. scenes = [{w: [Spanish words, English words]}]; the early lands use letters
function buildDoor(n, scenes, x, r) { r = r || Math.random; const k = DL[n], known = learned(k * 5 + 4), sh = scenes.length, xi = x === 'es' ? 0 : 1;
  return scenes.map(c => { const b = {level: -3, step: 0, land: k, stop: 'door', pool: known, d: 1, glow: 1800, name: 'door'}; return c.w ? {...b, g: 'word', prompts: c.w[xi].split(' ')} : {...b, g: 'row', prompts: chunk(keyList(sh > 3 ? 20 : sh > 2 ? 25 : sh > 1 ? 30 : 50, known, '', [], r, 1), 5)}; }); }
// cut sentences into short rows, a few words each. of = the whole sentence of each row and where the row starts
function rowsOf(list, max) { const rows = [], of = [], words = list.flatMap((s, j) => { const out = []; let at = 0, cur = ''; const push = () => { if (cur) { out.push(cur); rows.push(cur); of.push({s, at, j}); at += cur.length; cur = ''; } };
    for (const w of s.split(/(?<= )/)) { if (cur && (cur + w).length > max + 1) push(); cur += w; while (cur.length > max + 2) { const rest = cur.slice(max); cur = cur.slice(0, max); push(); cur = rest; } } push(); return out; }); return {rows, of, n: words.length}; }
// share the rows of one game between a few scenes
function share(b, n) { const k = b.tokens ? 'tokens' : 'prompts'; if (!b[k]) return [b]; const a = b[k], m = Math.ceil(a.length / n); return Array.from({length: n}, (_, j) => ({...b, [k]: a.slice(j * m, j * m + m)})).filter(x => x[k].length); }
function buildStop(Y, k, kind, x, r) { r = r || Math.random; const L = Y.LANDS[k], J = L[kind], known = learned(L.to - 1), xi = x === 'es' ? 0 : 1, abc = known.replace(/[^a-z]/g, '');
  const b = {level: -3, step: 0, land: k, stop: kind, pool: known, d: 1, glow: 1800, name: kind, goal: J.goal}, text = J.w || J.s;
  const quiz = (n, f) => ({...b, g: 'listen', quiz: 1, t: 15000, glow: 7000, rounds: Array.from({length: n}, f)}), ltr = n => shuffle(abc, r).slice(0, n);
  if (kind === 'pic') return {...b, g: 'row', goal: {k: 'tiles', p: J[0]}, prompts: chunk(keyList(36, known, '', [], r, 1), 4)};
  if (kind === 'job') {
    if (k === 0) return {...b, g: 'row', way: 'home', letters: 1, prompts: chunk(keyList(50, known, '', [], r, 1), 5), per: 4000};
    if (k === 1) { const bag = shuffle(Y.OWN, r); return quiz(16, (_, i) => { const t = bag[i % bag.length], o = shuffle([t, ...shuffle(Y.OWN.filter(y => y !== t), r).slice(0, 2)], r), c = ltr(3); return {c: c[o.indexOf(t)], opts: c, show: o.map(y => y[0]), ask: t[1]}; }); }
    if (k === 3) return {...b, g: 'play', play: 'goose', max: 1, t: 7000, gap: 900, tokens: keyList(22, known, '', [], r, 1)};
    return {...b, g: L.job.s ? 'sent' : k === 4 ? 'word' : 'race', prompts: [...text[xi]], per: 2900};
  }
  if (J.k === 'light') return {...b, g: 'row', way: 'light', prompts: chunk(keyList(40, known, '', [], r, 1), 5)};
  if (J.k === 'build') return {...b, g: 'word', goal: {k: 'build', p: J.p}, prompts: [...J.w[xi]]};
  if (J.k === 'stars') { const n = Y.FIG[J.fig].s.length, m = n < 10 ? n * 3 : n * 2; return {...b, g: 'row', goal: {k: 'stars', fig: J.fig}, prompts: chunk(keyList(m, known, '', [], r, 1), 4)}; }
  if (J.k === 'odd') { const q = shuffle(Y.ODD, r); return quiz(12, (_, i) => { const e = [...new Intl.Segmenter('en', {granularity: 'grapheme'}).segment(q[i])].map(y => y.segment), o = shuffle(e, r), c = ltr(4); return {c: c[o.indexOf(e[3])], opts: c, show: o}; }); }
  if (J.k === 'next') { const q = shuffle(Y.NEXT, r), all = [...new Set(Y.NEXT.map(y => y.split('|')[1]))]; return quiz(12, (_, i) => { const [row, a] = q[i % q.length].split('|'), e = [...new Intl.Segmenter('en', {granularity: 'grapheme'}).segment(row)].map(y => y.segment), o = shuffle([...new Set([a, ...e, ...shuffle(all, r)])].slice(0, 3), r), c = ltr(3); return {c: c[o.indexOf(a)], opts: c, show: o, row: [...e, '❓']}; }); }
  let was = 0; return quiz(12, () => { let n; do n = 1 + Math.floor(r() * 9); while (n === was); was = n; const o = new Set([n]); while (o.size < 3) o.add(Math.max(1, Math.min(9, n + Math.floor(r() * 5) - 2)) === n ? 1 + Math.floor(r() * 9) : Math.max(1, Math.min(9, n + Math.floor(r() * 5) - 2))); return {c: String(n), opts: [...o].sort().map(String), row: Array(n).fill(pick(Y.COUNT, r))}; });
}
/* ---- scoring ---- */
// words a minute: five keys make a word
const wpm = (hit, sec) => sec > 0 ? Math.round(hit / 5 / (sec / 60)) : 0;
const accuracy = (hit, bad) => hit + bad ? Math.floor(hit / (hit + bad) * 100) : 0;
const percent = (hit, bad, lost) => hit + bad + lost ? Math.floor(hit / (hit + bad + lost) * 100) : 0;
const stars = p => p >= 95 ? 3 : p >= 85 ? 2 : p >= PASS ? 1 : 0;
const points = (run, missed) => missed ? 50 : 100 + Math.min(run, 10) * 10;
// a right key? small letters forgive caps lock, big letters do not
const same = (want, got) => /[A-Z]/.test(want) ? want === got : want === String(got).toLowerCase();
/* ---- saving ---- */
const num = (v, a, b) => Math.max(a, Math.min(b, Math.floor(+v) || 0));
const newPlayer = (id, name, av) => ({id, name: name || '', av: av || 'c0', mode: 'girl', best: {}, hist: [], keys: {}, badges: {}, pts: 0, hits: 0, days: [], free: {}, seen: [], stops: {}});
function cleanPlayer(o, i) {
  const p = newPlayer(String(o && o.id || 'p' + i).replace(/\W/g, '').slice(0, 20) || 'p' + i); if (!o || typeof o !== 'object') return p;
  p.name = String(o.name || '').replace(/[<>&"]/g, '').slice(0, 16); p.av = /^[a-z]+\d?$/.test(o.av) ? o.av : 'c0'; p.mode = o.mode === 'boy' ? 'boy' : 'girl'; p.pts = num(o.pts, 0, 1e9); p.hits = num(o.hits, 0, 1e9);
  for (const [k, v] of Object.entries(o.best || {})) { const m = /^(\d+)\.(\d+)$/.exec(k); if (m && LEVELS[m[1]] && steps(+m[1])[m[2]]) { const q = num(v, 0, 100); p.best[k] = q; } }
  for (const [k, v] of Object.entries(o.free || {})) if (FREE.includes(k)) p.free[k] = num(v, 0, 100);
  for (const [k, v] of Object.entries(o.keys || {})) if (k.length === 1 && FINGER[k] != null && Array.isArray(v)) p.keys[k] = [num(v[0], 0, 1e6), num(v[1], 0, 1e6)];
  for (const b of BADGES) if (o.badges && o.badges[b.id]) p.badges[b.id] = num(o.badges[b.id], 1, 1e14);
  p.hist = (Array.isArray(o.hist) ? o.hist : []).slice(0, 200).map(h => ({t: num(h.t, 0, 1e14), l: Math.max(-3, Math.min(LEVELS.length - 1, Math.floor(+h.l) || 0)), s: num(h.s, 0, 9), g: /^[a-z]+\d{0,2}$/.test(h.g) ? h.g : 'row', p: num(h.p, 0, 100), st: num(h.st, 0, 3), pts: num(h.pts, 0, 1e7), sec: num(h.sec, 0, 1e5), ...(h.w ? {w: num(h.w, 1, 400), a: num(h.a, 0, 100)} : {})}));
  p.days = (Array.isArray(o.days) ? o.days : []).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)).slice(-60); p.seen = (Array.isArray(o.seen) ? o.seen : []).filter(x => /^[a-z0-9]{2,12}$/.test(x)).slice(0, 60); for (const [k, v] of Object.entries(o.stops || {})) if (/^((job|bonus|pic)[0-7]|door(\d|1[0-3]))$/.test(k)) p.stops[k] = num(v, 0, 100);
  // a save from before the lands: lands already finished count as done
  if (!o.stops) for (let k = 0; k < 8; k++) if (part(p, k * 5, k * 5 + 5)) p.stops['job' + k] = PASS;
  return p;
}
function cleanSave(o) {
  const s = {v: 2, vv: 3, at: 0, cur: 0, lang: 'es', vo: {es: 'alex', en: 'en-alex'}, music: true, open: false, players: []}; if (!o || typeof o !== 'object') o = {};
  s.players = (Array.isArray(o.players) ? o.players : []).slice(0, 8).map(cleanPlayer); if (!s.players.length) s.players = [newPlayer('p0', 'Player 1', 'c0')];
  s.cur = num(o.cur, 0, s.players.length - 1); s.lang = o.lang === 'en' ? 'en' : 'es'; const v = o.vv >= 2 && o.vo || {}; /* brighter Spanish voices came with vv 2, Spanish accents in English with vv 3: start everyone on them */ if (['dora', 'alex'].includes(v.es)) s.vo.es = v.es; if (o.vv >= 3 && ['en-alex', 'en-dora', 'heart', 'bella', 'michael'].includes(v.en)) s.vo.en = v.en; s.music = o.music !== false; s.at = num(o.at, 0, 1e14); s.open = o.open === true; return s;
}
const played = s => !!s && s.players.some(p => p.hist.length || Object.keys(p.best).length);
function choose(here, file, last) { if (!file || !played(file)) return 'here'; if (!played(here)) return 'file'; if (here.at === file.at) return 'same'; const f = file.at > (last || 0), h = here.at > (last || 0); return last && f !== h ? (f ? 'file' : 'here') : 'ask'; }
function levelInfo(p, i) {
  const b = steps(i).map((_, s) => p.best[i + '.' + s]), passed = b.map(x => x >= PASS), done = passed.every(Boolean), tried = b.filter(x => x != null);
  const pct = tried.length ? Math.floor(tried.reduce((a, x) => a + x, 0) / tried.length) : 0; let next = passed.indexOf(false); if (next < 0) next = 0;
  return {best: b, passed, done, pct, stars: done ? stars(pct) : 0, next, count: passed.filter(Boolean).length, total: b.length};
}
// a new land opens when the last big job is done. Levels already played stay open
const landDone = (p, k) => p.stops['job' + k] >= PASS;
const levelOpen = (p, i, all) => all || i === 0 || levelInfo(p, i).count > 0 || levelInfo(p, i - 1).done && (i % 5 !== 0 || landDone(p, i / 5 - 1));
const stopOpen = (p, k, kind, all) => all || (kind === 'job' || /^door/.test(kind) ? part(p, k * 5, k * 5 + 5) || landDone(p, k) : landDone(p, k));
const stepOpen = (p, i, s, all) => all || s === 0 || levelInfo(p, i).passed.slice(0, s).every(Boolean);
const topDone = p => { let t = -1; for (let i = 0; i < LEVELS.length && levelInfo(p, i).done; i++) t = i; return t; };
const totalStars = p => LEVELS.reduce((a, _, i) => a + levelInfo(p, i).stars, 0);
// every star won anywhere: levels, stops and doors. This fills the star jar
const allStars = p => totalStars(p) + Object.values(p.stops).reduce((a, v) => a + stars(v), 0), MAXSTARS = 3 * (LEVELS.length + 24 + DL.length);
const doneLands = p => [0, 1, 2, 3, 4, 5, 6, 7].filter(k => landDone(p, k)).length;
// the next thing to do. It starts at the furthest land the child has played in, so new doors in old lands never pull anyone back
function nextUp(p) { let k = 7; while (k > 0 && !(LEVELS.slice(k * 5, k * 5 + 5).some((_, j) => levelInfo(p, k * 5 + j).count) || stopsIn(k).some(q => p.stops[/\d/.test(q) ? q : q + k] != null))) k--;
  for (; k < 8; k++) { for (let i = k * 5; i < k * 5 + 5; i++) if (!levelInfo(p, i).done) return {l: i}; for (const q of stopsIn(k)) if (!(p.stops[/\d/.test(q) ? q : q + k] >= PASS)) return {k, q}; } return {l: LEVELS.length - 1}; }
// keys missed most: at least 5 tries and 15% or more wrong
const tricky = (p, max) => Object.entries(p.keys).filter(([k, [h, m]]) => k !== ' ' && h + m >= 5 && m / (h + m) >= .15).sort((a, b) => b[1][1] / (b[1][0] + b[1][1]) - a[1][1] / (a[1][0] + a[1][1])).slice(0, max || 4).map(x => x[0]);
const dayOf = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const part = (p, a, b) => LEVELS.slice(a, b).every((_, i) => levelInfo(p, a + i).done);
const BADGES = [
 {id: 'first', e: '🎉', n: 'First game', d: 'Finish one game', f: p => p.hist.length > 0}, {id: 'level1', e: '🚀', n: 'Level 1 done', d: 'Pass every step in level 1', f: p => levelInfo(p, 0).done},
 {id: 'perfect', e: '💯', n: 'Perfect', d: 'Get 100%', f: (p, a) => a.p === 100}, {id: 'run10', e: '🔥', n: '10 in a row', d: 'Hit 10 right keys in a row', f: (p, a) => a.best >= 10},
 {id: 'run25', e: '⚡', n: '25 in a row', d: 'Hit 25 right keys in a row', f: (p, a) => a.best >= 25}, {id: 'grit', e: '💪', n: 'Never give up', d: 'Pass a game after missing it', f: (p, a) => a.p >= PASS && p.hist.slice(1).some(h => h.l === a.l && h.s === a.s && h.g === a.g && h.p < PASS)},
 {id: 'stars10', e: '🌟', n: '10 stars', d: 'Earn 10 stars', f: p => totalStars(p) >= 10}, {id: 'stars50', e: '🏆', n: '50 stars', d: 'Earn 50 stars', f: p => totalStars(p) >= 50},
 {id: 'home', e: '🏠', n: 'Home row hero', d: 'Finish the home row', f: p => part(p, 0, 7)}, {id: 'top', e: '⛰️', n: 'Top row hero', d: 'Finish the top row', f: p => part(p, 7, 13)}, {id: 'bottom', e: '🐠', n: 'Bottom row hero', d: 'Finish the bottom row', f: p => part(p, 13, 18)},
 {id: 'words', e: '📖', n: 'Word reader', d: 'Finish the words', f: p => part(p, 18, 24)}, {id: 'nums', e: '🔢', n: 'Number whiz', d: 'Finish the numbers', f: p => part(p, 24, 28)}, {id: 'sent', e: '✍️', n: 'Story writer', d: 'Finish sentences', f: p => part(p, 28, 32)},
 {id: 'para', e: '📜', n: 'Paragraph pro', d: 'Finish the paragraphs', f: p => part(p, 34, 40)}, {id: 'wpm10', e: '🚗', n: '10 words a minute', d: 'Type 10 words a minute', f: (p, a) => a.w >= 10 && a.p >= PASS}, {id: 'wpm20', e: '🚀', n: '20 words a minute', d: 'Type 20 words a minute', f: (p, a) => a.w >= 20 && a.p >= PASS},
 {id: 'keys1000', e: '🎹', n: '1,000 keys', d: 'Hit 1,000 right keys', f: p => p.hits >= 1000}, {id: 'days3', e: '📅', n: '3 days', d: 'Play on 3 days', f: p => p.days.length >= 3}, {id: 'days10', e: '🗓️', n: '10 days', d: 'Play on 10 days', f: p => p.days.length >= 10},
 {id: 'fixed', e: '🔧', n: 'Key fixer', d: 'Get 3 stars on tricky keys', f: (p, a) => a.l === -2 && a.p >= 95}];
['ant 🐜 Prudence', 'royal ⚖️ Justice', 'giant 🦁 Courage', 'goose 🥚 Self-control', 'roses 🌹 Faith', 'boat 🌈 Hope', 'road ❤️ Love', 'bell 🔔 Liberty'].forEach((x, k) => { const [id, e, n] = x.split(' '); BADGES.push({id, e, n, d: 'Finish the big job in land ' + (k + 1), v: 1, f: p => landDone(p, k)}); });
// add one finished game. a = {l, s, g, hit, bad, lost, pts, best, sec, keys:{k:[right, wrong]}, t}
function record(p, a) {
  const pc = percent(a.hit, a.bad, a.lost), st = stars(pc), t = a.t || Date.now(), was = a.l >= 0 && levelInfo(p, a.l).done, before = a.l >= 0 ? levelInfo(p, a.l).pct : 0;
  p.hist.unshift({t, l: a.l, s: a.s, g: a.g, p: pc, st, pts: a.pts || 0, sec: a.sec || 0, ...(a.w ? {w: a.w, a: a.a} : {})}); p.hist.length = Math.min(p.hist.length, 200);
  if (a.l >= 0) { const k = a.l + '.' + a.s; p.best[k] = Math.max(p.best[k] || 0, pc); } else if (a.l === -3) a.was = p.stops[a.g], p.stops[a.g] = Math.max(p.stops[a.g] || 0, pc); else if (a.l === -1) p.free[a.g] = Math.max(p.free[a.g] || 0, pc);
  for (const [k, [h, m]] of Object.entries(a.keys || {})) { const c = k.toLowerCase(); if (FINGER[c] == null) continue; const o = p.keys[c] || [0, 0]; let n = [o[0] + h, o[1] + m]; if (n[0] + n[1] > 40) n = n.map(x => Math.round(x / 2)); p.keys[c] = n; }
  p.pts += a.pts || 0; p.hits += a.hit; const d = dayOf(t); if (!p.days.includes(d)) p.days.push(d);
  const q = {...a, p: pc}, firstTime = a.l === -3 && pc >= PASS && !(a.was >= PASS), badges = BADGES.filter(b => !p.badges[b.id] && b.f(p, q)); badges.forEach(b => p.badges[b.id] = t);
  const now = a.l >= 0 && levelInfo(p, a.l);
  return {p: pc, stars: st, pass: st > 0, badges, levelDone: !!now && now.done && !was, level: now || null, stopDone: firstTime, better: !!now && now.pct > before};
}
setLang('es');
const api = {chunk, choose, played, ESW, ESS, BY, STOPS, DL, doorsIn, stopsIn, buildDoor, rowsOf, share, allStars, doneLands, MAXSTARS, nextUp, setLang, landDone, stopOpen, PASS, FINGER, PIC, LEVELS, PARTS, FREE, BADGES, learned, steps, speed, keyList, buildStep, buildFree, buildTricky, buildStop, wpm, accuracy, percent, stars, points, same, newPlayer, cleanPlayer, cleanSave, levelInfo, levelOpen, stepOpen, topDone, totalStars, tricky, record, dayOf};
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KQ = api;
})(typeof window === 'undefined' ? globalThis : window);
