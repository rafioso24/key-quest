// what each level looks like and how it plays. Levels 2, 3, 5, 7... and the Time Doors are history, in order of time, the same in both modes.
(function (root) {
// a theme: name | scene | item | heroes | big play | things floating by | how the goal goes: kind picture | way to play
const line = (s, more) => { const [n, scene, item, h, big, amb, g, way] = s.split('|'), [k, p, git, done] = g.split(' '), [en, es] = n.split(' / '); return {name: en, n: es ? [es, en] : null, scene, item: git && git != '-' ? git : item, heroes: h.split(' '), games: ['rain', big], amb, goal: {k, p, ...(done ? {done} : {})}, way: way || null, glass: /^(saints|kateri|guad|lucy|george|seb)$/.test(scene), ...more}; };
// one scene of a history game. n = what to do, said when the scene starts. The first scene uses the story line of the stop
const sc = (s, more) => { const t = line('x|' + s, more); delete t.name; if (!more?.n) delete t.n; delete t.games; return t; };
const F12 = Array.from({length: 12}, (_, i) => 'g-f' + i), GEM = ['i-jewel', 'i-cave', 'g-crown', 'i-queen', 'g-necklace', 'i-princess'];
// history: scenes play one after another. by = which scene each game of the level uses (two in one game: [2, 3])
const H = {
1: line('Pyramids / Las pirámides|egypt|block|egypt0|rain|leaf|build g-pyramid|haul', {load: 'i-block'}),
2: line('The Trojan Horse / El caballo de Troya|greece|bolts|greek0 odys0|peek|leaf|build g-trojan|stack'),
4: line('Odysseus / Ulises|aegean|sea|odys0|slide|cloud|go g-island|drive', {sea: 1, stop: 'g-island', item: 'swim'}),
6: line('Marathon / Maratón|greece|scroll|run0|race|leaf|go g-temple|drive', {stop: 'g-temple', rival: 'g-sun'}),
7: line('The 300 Spartans / Los 300 espartanos|passs|knight|leon0|rain|cloud|clear g-army|home', {item: 'george', safe: 'g-pass', threat: 'g-army', who: ['greek0', 'odys0', 'run0', 'c0', 'pets0', 'aris0', 'c2', 'horse0']}),
9: line('Cincinnatus / Cincinato|farm|seed|cinc0|memo|leaf|build g-corn3|dig', {kinds: ['i-corn2', 'i-seed', 'i-farm', 'i-bunny'], by: [0, 0, 0, 1, 1, 1], scenes: [{}, sc('forum|george|cinc0|slide|cloud|go rom0|hop', {n: ['¡Roma lo llamó! Cruza el río y salva a los soldados.', 'Rome called him! Cross the river and save the soldiers.']})]}),
11: line("Hannibal's elephants / Los elefantes de Aníbal|alps4|farm|elew0|slide|snow|go g-alps|climb", {top: 'g-alps'}),
12: line('Archimedes / Arquímedes|bath|drop|archi0|pop|bubble|build g-crowntub|dig', {clod: 'suds', kinds: ['g-crown', 'i-queen', 'g-crown', 'i-star1'], by: [0, 0, 1, 1], scenes: [{}, sc('aegean|gear|archi0|pop|cloud|build g-ship3|haul', {load: 'g-ship3', n: ['Con una palanca, Arquímedes movió un barco él solito. ¡Jala!', 'With a lever, Archimedes moved a whole ship by himself. Pull!']})]}),
14: line('Julius Caesar / Julio César|forum|page|caes0|memo|leaf|build g-calendar|write', {by: [0, 0, 0, 1, 1], scenes: [{}, sc('tiber|george|caes0 rom0|rain|leaf|go g-temple|hop', {n: ['¡Ahora cruza el río Rubicón con sus soldados!', 'Now cross the Rubicon river with his soldiers!']})]}),
16: line('Charlemagne / Carlomagno|scriptor|book|charl0|peek|spark|build g-codex|write'),
17: line('El Cid / El Cid|castile|rope|cid0|race|leaf|go g-gate|drive', {stop: 'g-gate', rival: 'horse0'}),
19: line('Marco Polo / Marco Polo|desert|silk|camel0 marco0|rain|leaf|go g-pagoda|climb', {top: 'g-pagoda', dune: 1}),
21: line('Columbus / Cristóbal Colón|ocean4|map|g-ship3 colum0|slide|cloud|go g-island|drive', {sea: 1, stop: 'g-island'}),
22: line('Leonardo da Vinci / Leonardo da Vinci|studio|sketch|leo0|pop|spark|build g-flymach|write', {by: [0, 1, 2, 1], scenes: [{}, sc('studio|paintr|leo0|pop|spark|build g-mona|paint', {kinds: ['g-mona', 'g-supper'], bg: 'studio', n: ['Pinta con Leonardo: la Mona Lisa y La última cena.', 'Paint with Leonardo: the Mona Lisa and The Last Supper.']}), sc('rockies|sketch|leo0|pop|cloud|build g-flymach|climb', {mover: 'g-flymach', n: ['¡Dibujó una máquina con alas! Súbela hasta el sol.', 'He drew a machine with wings! Take it up to the sun.']})]}),
24: line('Galileo / Galileo|night|moonlet|gali0|pop|star|build g-jupiter|light'),
26: line('Paul Revere / Paul Revere|boston|lantern|rev0|race|star|build g-oldnorth|light', {rival: 'csol1', by: [0, 0, 0, 1, 1], scenes: [{}, sc('boston|lantern|rev0|race|star|go g-house|drive', {stop: 'g-house', rival: 'csol1', n: ['¡A caballo! Avisa en cada casa.', 'Ride! Tell every house along the road.']})]}),
27: line('Betsy Ross / Betsy Ross|betsyr|star1|betsy0|pop|star|build g-flag13|sew'),
29: line('George Washington / George Washington|delaware|flag|washb0|rain|snow|go g-tree|drive', {sea: 1, crush: 'g-icef', stop: 'g-house', by: [0, 1, [2, 3]], scenes: [{}, sc('forge|coatb|wash0 csol0|rain|snow|fill g-cabin|give', {who: ['csol0', 'csol1', 'csol0', 'csol1'], n: ['En Valley Forge hace muchísimo frío. Dale un abrigo a cada soldado.', 'It is so cold at Valley Forge. Give each soldier a coat.']}), sc('prairie|stone|csol0|rain|cloud|build g-flag13|haul', {load: 'g-cannon', n: ['¡La última batalla! Jala los cañones hasta Yorktown.', 'The last battle! Pull the cannons to Yorktown.']}), sc('capitol|scroll|washp0|rain|star|build g-whouse|write', {n: ['¡Es el primer presidente! Promete ser justo con todos.', 'He is the first president! He promises to be fair to all.']})]}),
31: line('Abraham Lincoln / Abraham Lincoln|logroom|book|linb0|rain|spark|build g-shelf|light', {by: [0, 1, [2, 3]], scenes: [{}, sc('northw|log|linr0|rain|leaf|build g-cabin|chop', {item: 'bolts', n: ['De joven partía troncos para hacer cercas. ¡Parte cada uno!', 'When he was young, he split logs to make fences. Split each one!']}), sc('capitol|scroll|linc0|rain|star|build g-lmem|write', {n: ['Ahora es presidente. Escribe: ¡todos deben ser libres!', 'Now he is president. Write it down: all people must be free!']}), sc('capitol|mail|linc0|rain|star|build g-lmem|give', {who: ['free0', 'free1', 'free0', 'free1'], n: ['Dale a cada persona su carta de libertad.', 'Give each person a freedom letter.']})]}),
32: line('The golden spike / El clavo de oro|railp|spike|rail0 rail1|rain|leaf|build g-loco|flow', {rail: 1, by: [0, 0, 1], scenes: [{}, sc('railp|spike|g-loco|rain|cloud|build g-loco|train', {n: ['¡La vía está lista! Engancha los vagones.', 'The track is done! Hook up the cars.']})]}),
34: line('John Henry / John Henry|tunnelb|lumber|henry0|rain|bit|build g-tunnel|drill', {rival: 'g-sdrill', item: 'stone'})};
// the Time Doors: 14 history games between the levels and the big job. The place in this list is the door's number for good. w = words to type [Spanish, English]
const dr = (n, scenes) => { const [en, es] = n.split(' / '), t = scenes[0]; return {...t, name: en, n: [es, en], amb: t.amb, games: ['rain', 'rain'], scenes: [{w: t.w}, ...scenes.slice(1)]}; };
const DOORS = [
dr('Romulus and Remus / Rómulo y Remo', [sc('tiber|heart|wolf0|rain|leaf|go g-twins|hop'), sc('tiber|block|cinc0 wolf0|rain|leaf|build g-temple|stack', {n: ['Rómulo creció. ¡Ayúdalo a construir Roma!', 'Romulus grew up. Help him build Rome!']})]),
dr('Alexander the Great / Alejandro Magno', [sc('greece|firefly|alexh0|rain|leaf|build g-sun|light', {dim: 1}), sc('greece|scroll|aris0 alex0|rain|leaf|build g-codex|write', {n: ['Su maestro, Aristóteles, le enseñó a leer y a pensar.', 'His teacher, Aristotle, taught him to read and to think.']}), sc('forum|rope|alex0|rain|leaf|clear g-knot|chop', {n: ['¡Nadie podía soltar este nudo! Alejandro lo cortó.', 'No one could untie this knot! Alexander cut it.']}), sc('aegean|block|alex0|rain|cloud|build g-pharos|stack', {n: ['Construye una ciudad nueva junto al mar: ¡Alejandría!', 'Build a new city by the sea: Alexandria!']})]),
dr('Roman builders / Los constructores romanos', [sc('aqueduct|block|rom0|rain|leaf|build g-fountain|flow')]),
dr('Joan of Arc / Juana de Arco', [sc('orleans|bread|joanh0|rain|leaf|fill g-gate|trip', {kinds: ['i-bread', 'i-flour', 'i-farm', 'i-bread', 'i-meat', 'i-corn2'], w: ['pan agua lana capa bota vaca queso', 'bread soup cake milk coat boots cheese']}), sc('orleans|lucy|joan0|rain|star|build g-castle2|light', {n: ['¡Llegó Juana! Enciende una luz en cada ventana.', 'Joan is here! Light a candle in every window.'], w: ['luz vela torre puerta muro libre', 'light tower gate wall free hope']})]),
dr('The Mayflower / El Mayflower', [sc('plymouth|bolts|pil0 pil1|rain|snow|build g-cabin|stack', {w: ['casa techo tronco nieve barco puerta', 'house roof logs snow ship door']}), sc('farm|corn2|wamp0 pil0|rain|leaf|build g-corn3|grow', {plant: 'g-corn3', n: ['Siembra maíz con sus amigos wampanoag.', 'Plant corn with their Wampanoag friends.'], w: ['sol agua tierra grano planta amigos', 'sun rain dirt seed corn plant friends']})]),
dr('John Paul Jones / John Paul Jones', [sc('deck|patch|jpj0|rain|cloud|clear g-badship|plug', {w: ['barco mar ola vela tabla clavo viento bandera rema fuerte', 'ship sea wave sail plank nail wind flag row brave']})]),
dr('Lewis and Clark / Lewis y Clark', [sc('rockies|map|lew0 clk0|rain|cloud|build g-alps|climb', {top: 'saca0', w: ['mapa cerro nube sube valle', 'map hill cloud climb river']}), sc('rockies|horse|saca0|rain|leaf|fill g-alps|trip', {kinds: ['horse0', 'horse1', 'horse0', 'horse1', 'horse0'], n: ['¡El jefe es su hermano! Junta los caballos.', 'The chief is her brother! Gather the horses.'], w: ['caballo hermano silla galope', 'horse brother saddle gallop']})]),
dr('The Oregon Trail / El camino a Oregón', [sc('prairie|wheel|wagon0|rain|cloud|go g-tree|drive', {item: 'bike', crush: 'i-stone', stop: 'g-tree', w: ['carreta rueda polvo pasto', 'wagon wheel dust grass']}), sc('rockies|flour|wagon0|rain|leaf|go g-alps|hop', {n: ['¡Un río! Cruza con cuidado.', 'A river! Cross with care.'], w: ['cruza piedra agua', 'cross stone water']}), sc('rockies|flour|pion0 pion1|rain|snow|go g-alps|climb', {top: 'g-alps', n: ['Ahora las montañas. ¡Ya casi!', 'Now the mountains. Almost there!'], w: ['sube arriba nieve', 'climb high snow']}), sc('northw|bolts|pion0 pion1|rain|leaf|build g-cabin|stack', {n: ['¡Llegaron! Construye la casa nueva.', 'They are here! Build the new house.'], w: ['casa techo fuego hogar', 'house roof fire home']})]),
dr('Paul Bunyan / Paul Bunyan', [sc('northw|bolts|bbox0|rain|leaf|build g-mill2|haul', {load: 'g-log2', w: ['buey azul jala rio tronco', 'blue ox pull river log']}), sc('northw|bolts|buny0|rain|leaf|build g-mill2|chop', {n: ['Ahora parte los troncos para hacer casas.', 'Now split the logs to make houses.'], w: ['hacha bosque madera gigante', 'axe woods lumber giant']})]),
dr('José Martí / José Martí', [sc('cuba|quill|marti0|rain|petal|build g-codex|write', {w: ['rosa blanca amigo mano verso', 'white rose friend hand poem']}), sc('cuba|mail|marti0|rain|bubble|build g-cubaf|trip', {kinds: ['i-mail', 'i-scroll', 'i-book', 'rose0'], n: ['Lleva sus cartas por el mar hasta Cuba.', 'Carry his letters over the sea to Cuba.'], w: ['carta mar isla palma libre', 'letter sea island palm free']})]),
dr('Theodore Roosevelt / Theodore Roosevelt', [sc('badland|rope|trh0|rain|leaf|go g-cabin|drive', {item: 'rodeo', stop: 'g-cabin', w: ['vaquero caballo lazo', 'cowboy horse rope']}), sc('cuba|flag|trh0|rain|cloud|go g-hill|climb', {top: 'g-hill', n: ['Con los Rough Riders, ¡sube el cerro!', 'With the Rough Riders, charge up the hill!'], w: ['sube cerro valiente', 'up hill brave']}), sc('capitol|scroll|trp0|rain|star|build g-whouse|write', {n: ['Ya es presidente. Escribe leyes para cuidar los bosques.', 'Now he is president. Write laws to save the forests.'], w: ['parque bosque oso', 'park forest bear']}), sc('park|sapling|trc0|rain|leaf|build g-forest|grow', {plant: 'pine', n: ['¡Que crezcan los árboles otra vez!', 'Let the trees grow back!'], w: ['hoja rama pino flor', 'leaf branch pine tree']})]),
dr('The Wright brothers / Los hermanos Wright', [sc('kitty|gear|wri0 wri1|rain|cloud|build flyer0|haul', {load: 'flyer0', w: ['alas motor arena viento', 'wings motor sand wind']}), sc('kitty|gear|wri1|rain|cloud|build g-sun|climb', {mover: 'flyer0', n: ['¡Ahora sí! Vuela hasta arriba.', 'This is it! Fly all the way up.'], w: ['vuela sube cielo hermano', 'fly up sky brother']})]),
dr('Jackie Robinson / Jackie Robinson', [sc('base|base|jack0|rain|cloud|build g-glove|shoot', {w: ['bate pelota golpe fuerte', 'bat ball hit strong']}), sc('base|base|jack0|rain|cloud|go g-homep|hop', {mat: 2, n: ['¡Róbate las bases! Corre de una a otra.', 'Steal the bases! Run from one to the next.'], w: ['corre base salta veloz', 'run base jump fast']}), sc('base|base|jack0|rain|cloud|go g-homep|drive', {stop: 'g-homep', n: ['¡Ahí viene la pelota! Deslízate hasta home.', 'Here comes the ball! Slide into home.'], w: ['barre llega equipo gana', 'slide team win home']})]),
dr('Moon landing / La llegada a la Luna', [sc('moonb|star1|lander0|rain|star|go g-moonflag|climb', {down: 1, top: 'g-moonflag', w: ['baja despacio luna nave', 'down slow moon ship']}), sc('moonb|star1|space1|rain|star|build g-moonflag|hop', {n: ['¡Un pequeño paso! Salta en la Luna.', 'One small step! Hop on the Moon.'], w: ['salta tierra bandera estrella', 'hop earth flag star']})])];
const END = {
35: line('The Tortoise and the Hare|farm|flag|tort0 hare0|pop|leaf|go g-finish|'),
36: line('The Crow and the Pitcher|horse|stone|crow0|pop|leaf|build g-pitcher|trip', {kinds: ['i-stone']}),
37: line('Poets|library|mail|c0 c1|pop|star|fill g-mailbox|write'),
38: line('The big promise / La gran promesa|town|quill|bird0|pop|star|build g-codex|')};
const G = {
0: line('Ice cream shop|icecream|icecream|c0 c1 c2|cone|bit|build g-cone|order', {games: ['cone', 'cone'], who: ['c1', 'bunny0', 'c2', 'pets0', 'c0', 'pets1', 'unicorn0', 'camp0']}),
3: line('Flowers|flowers|flowers|meadow0 flowers0|path|petal|build g-bouquet|trip', {bouquet: 1, kinds: F12}),
5: line('Butterflies|butterfly|flowers|flowers0 meadow0|memo|petal|feed g-bfly|munch', {eater: 'g-cater', into: 'g-bfly', item: 'jeep'}),
8: line('St. Therese|saints|saints|saints0|rain|petal|fill g-basket|trip', {kinds: ['i-saints', 'i-kateri', 'i-guad']}),
10: line('Baking cookies|cookies|cookies|cookies0 cupcake0|memo|bit|fill g-jar|serve'),
13: line('Ice skating|skate|skate|skate0 snow0|rain|snow|build g-icecastle|stage'),
15: line('Horse riding|horse|horse|horse0 horse1|race|leaf|feed horse1 farm|munch'),
18: line('Puppies and kittens|pets|pets|pets0 pets1|path|bit|feed pets0 bone|give', {me: 'c2', who: ['pets0', 'pets1', 'treehouse1', 'bunny0', 'camp0']}),
20: line('Gymnastics|gym|gym|gym0 ballet0|slide|bit|fill g-post|hop', {mat: 1}),
23: line('Our Lady of Guadalupe|guad|guad|guad0|pop|petal|build g-tilma|trip', {kinds: ['i-guad', 'i-saints', 'rose0']}),
25: line('Princesses|princess|princess|princess0 c1|rain|petal|build g-crown|hop'),
28: line('St. Kateri|kateri|kateri|saints1|peek|petal|build g-cross|grow', {plant: 'g-cross'}),
30: line('Ballerinas|ballet|ballet|ballet0|race|star|build g-tutu|stage'),
33: line('St. Lucy|lucy|lucy|lucy0|rain|spark|build g-candles|give', {who: ['free0', 'c2', 'pil1', 'c1', 'free1', 'c0']})};
G[39] = line('The big party|unicorn|cupcake|bird0 unicorn0|rain|bit|build g-cake|stack');
const B = {
0: line('Dragons|dragon|dragon|dragon0 dragon1 dragon2|rain|spark|fill g-nest - babyboy|trip', {kinds: ['i-dragon', 'i-goldegg', 'i-dino', 'i-seed'], low: 66}),
3: line('Pirates|pirate|pirate|pirate0 pirate1|peek|cloud|fill g-chest|dig', {kinds: GEM}),
5: line('Captain Zip|city|city|city0 toys2|race|bit|clear g-villain|zap'),
8: line('Sea creatures|sea|fishing|sea0 sea1 sea2|memo|bubble|feed sea1|munch', {eater: 'sea1'}),
10: line('Racecars|race|race|race0 race1 race2|race|bit|build race2|drive'),
13: line('Construction trucks|build|brick|build0 build1 build2|path|bit|build g-house|stack'),
15: line('Dinosaurs|dino|bone|dino0 dino1 dino2|race|leaf|fill g-cart|dig', {kinds: ['i-bone', 'dino1', 'i-dino', 'dino2', 'i-stone', 'dino0']}),
18: line('Knights|knight|knight|knight0 dragon1|rain|spark|build g-castle2|hop'),
20: line('Fire trucks|fire|fire|fire0|race|bit|clear g-fire|zap'),
23: line('Soccer|soccer|soccer|soccer0 base0|pop|bit|fill g-goal|shoot'),
25: line('Trains|train|train|train0|memo|cloud|build train0|train'),
28: line('Robots|robot|robot|robot0 robot1|peek|bit|build robot1|stack'),
30: line('St. George|george|george|george0|pop|spark|clear dragon1|'),
33: line('St. Sebastian|seb|seb|seb0|pop|leaf|free c2|give', {who: ['rom0', 'free1', 'c2', 'cinc0', 'c1', 'free0']})};
B[39] = line('The big party|balloon|cupcake|babyboy dragon0|rain|bit|build g-cake|stack');
B[33].goal.over = 'g-bars';
const Y = typeof module !== 'undefined' && module.exports ? require('./tale.js') : root.KQY, TH = {};
for (const [m, own] of [['girl', G], ['boy', B]]) TH[m] = Array.from({length: 40}, (_, i) => { const t = own[i] || H[i] || END[i]; if (!t) throw new Error('no theme ' + m + i); const id = Y.of(m, i); return {...t, id, hist: !!H[i], goal: {...t.goal, n: Y.ST[id].h}, gv: 'hk-' + id, me: t.me}; });
TH.doors = DOORS.map((t, n) => ({...t, id: 'door' + n, hist: true, goal: {...t.goal, n: Y.ST['door' + n].h}, gv: 'hk-door' + n}));
// the look of one scene: the theme with that scene's own things on top
TH.scene = (t, j) => { const s = t.scenes?.[j]; if (!s || !j) return t; return {...t, mover: null, top: null, load: null, kinds: null, who: null, stop: null, sea: 0, crush: null, clod: null, rival: null, plant: null, rail: 0, dim: 0, down: 0, low: 0, mat: 0, ...s, goal: {...s.goal, n: s.n}, gv: 'sn-' + t.id + '-' + j, sub: j}; };
// which scenes one game of a level shows
TH.at = (t, step, steps) => { if (!t.scenes) return [0]; const x = t.by ? t.by[Math.min(step, t.by.length - 1)] : Math.floor(step * t.scenes.length / steps); return [].concat(x); };
if (typeof module !== 'undefined' && module.exports) module.exports = TH; else root.KQT = TH;
})(typeof window === 'undefined' ? globalThis : window);
