// the adventure: a playful wind blew the letters all over the world. Each land is one big job to finish.
// every line is [Spanish, English]. Virtues are named once, at the very end of a land.
(function (root) {
const LANDS = [
{id: 'ant', n: ['Pueblo Hormiga', 'Ant Town'], scene: 'ants', who: 'ant0', badge: '🐜',
 hi: ['¡Hola! Soy la hormiga. Hoy va a llover. ¿Me ayudas con mis amigos?', 'Hi! I am Ant. Rain is coming today. Will you help me and my friends?'],
 job: {n: ['¡Ya viene la lluvia!', 'Here comes the rain!'], go: ['¡Ya viene la lluvia! Lleva a los animalitos a la casa antes de que se mojen.', 'Here comes the rain! Get the animals into the house before they get wet.'], fin: ['¡Todos están en casa, sequitos!', 'Everyone is home and dry!'], sad: ['¡Uy! La lluvia llegó primero y se mojaron.', 'Uh oh! The rain got here first, and they all got wet.'], scene: 'ants', heroes: ['ant0'], item: 'seed', goal: {k: 'build', p: 'g-house'}, e: '🌧️'},
 after: [['ants', 'ant0 pets0 bunny0', '¡Cuánta lluvia! Pero todos están en casa, calentitos.', 'So much rain! But everyone is warm at home.'], ['ants', 'hopper0', 'Toc, toc. ¡El saltamontes se quedó afuera y está mojado!', 'Knock, knock. Grasshopper stayed outside, and now he is wet!'], ['ants', 'ant0 hopper0', '«Pasa», dijo la hormiga. «¡Aquí cabemos todos!»', '"Come in," said Ant. "There is room for everyone!"'], ['ants', '', '¡Te preparaste a tiempo! Eso se llama prudencia.', 'You got ready in time! That is called prudence.']],
 bonus: {k: 'light', n: ['Las luciérnagas', 'Fireflies'], go: ['¡Está muy oscuro! Enciende las luciérnagas.', 'It is so dark! Light up the fireflies.'], scene: 'night', heroes: ['ant0'], item: 'firefly', e: '✨'},
 pic: ['m-parthenon', '¡Es el Partenón!', 'It is the Parthenon!']},
{id: 'royal', n: ['El Enredo Real', 'The Royal Mix-Up'], scene: 'queen', who: 'queen0', badge: '⚖️',
 hi: ['¡Qué enredo! El viento revolvió las cosas de todos en el castillo.', 'What a mix-up! The wind jumbled everyone\'s things in the castle.'],
 job: {n: ['¿De quién es?', 'Whose is it?'], go: ['Dale a cada quien lo suyo. Presiona la letra del dueño.', 'Give each thing back. Press the letter of its owner.'], fin: ['¡Todos tienen sus cosas!', 'Everyone has their things back!'], sad: ['¡Uy! Todavía hay cosas perdidas.', 'Uh oh! Some things are still lost.'], scene: 'queen', heroes: ['queen0'], item: 'queen', e: '👑'},
 after: [['queen', 'queen0 bunny0 knight0', 'La reina tiene su corona y el conejo tiene su zanahoria.', 'The queen has her crown, and the bunny has his carrot.'], ['queen', 'pirate0 cookies0', '«¡Gracias! Ya nadie está triste», dijeron todos.', '"Thank you! Nobody is sad now," they all said.'], ['queen', '', 'Cada quien tiene lo suyo. Eso se llama justicia.', 'Everyone has what is theirs. That is called justice.']],
 bonus: {k: 'stars', n: ['El cisne de estrellas', 'The swan in the stars'], go: ['Une las estrellas. ¿Qué pájaro es?', 'Join the stars. What bird is it?'], e: '🌟', fig: 'swan', after: [['night', '', '¡Es el Cisne! Lo puedes buscar en el cielo de verano.', 'It is Cygnus, the Swan! Look for it in the summer sky.']]},
 pic: ['m-jerusalem', '¡Es Jerusalén!', 'It is Jerusalem!']},
{id: 'giant', n: ['El Valle del Gigante', "The Giant's Valley"], scene: 'valley', who: 'giant0', badge: '🦁',
 hi: ['¡Bum, bum, bum! Viene un gigante. El pastorcito no se esconde.', 'Boom, boom, boom! A giant is coming. The little shepherd does not hide.'],
 job: {n: ['¡Ahí viene el gigante!', 'Here comes the giant!'], go: ['Escribe cada palabra para lanzar. ¡Que no llegue!', 'Type each word to throw. Do not let the giant reach you!'], fin: ['¡Pum! El gigante cayó sentado.', 'Boom! The giant fell on his bottom.'], sad: ['¡Uy! El gigante llegó y te hizo cosquillas.', 'Uh oh! The giant got here and tickled you.'], scene: 'valley', heroes: ['shepherd0'], item: 'stone', goal: {k: 'giant', p: 'giant0', done: 'giantsit0'}, e: '🪨', w: [['piedra', 'honda', 'oveja', 'valle', 'fuerte', 'grande', 'pastor', 'salto'], ['stone', 'sling', 'sheep', 'valley', 'brave', 'big', 'little', 'jump']]},
 after: [['valley', 'giantsit0', '«¡Ja, ja! ¡Qué buena puntería!», dijo el gigante.', '"Ha ha! What a good shot!" said the giant.'], ['valley', 'giantsit0 shepherd0', '«¿Jugamos?» Y ahora son amigos.', '"Want to play?" And now they are friends.'], ['valley', '', 'Te dio miedo y lo hiciste de todos modos. Eso se llama valentía.', 'You were scared, and you did it anyway. That is called courage.']],
 bonus: {k: 'build', n: ['El caballo de Troya', 'The Trojan Horse'], go: ['¡Arma un caballo gigante! Hay una sorpresa adentro.', 'Build a giant horse! There is a surprise inside.'], p: 'g-trojan', scene: 'valley', heroes: ['knight0'], item: 'lumber', e: '🐴', w: [['madera', 'rueda', 'puerta', 'torre', 'soldado', 'muro'], ['wood', 'wheel', 'gate', 'tower', 'soldier', 'wall']], after: [['valley', 'knight0', 'Los griegos se escondieron en un caballo de madera. ¡Qué truco!', 'The Greeks hid inside a wooden horse. What a trick!']]},
 pic: ['m-david', '¡Es el David, de Miguel Ángel!', 'It is David, by Michelangelo!']},
{id: 'goose', n: ['La Gansa de Oro', 'The Golden Goose'], scene: 'farm', who: 'goose0', badge: '🥚',
 hi: ['Esta gansa pone huevos de oro, ¡pero solo uno a la vez!', 'This goose lays golden eggs, but only one at a time!'],
 job: {n: ['Un huevo a la vez', 'One egg at a time'], go: ['Espera el huevo y luego presiona su letra. ¡Sin prisa!', 'Wait for the egg, then press its letter. No rushing!'], fin: ['¡El nido está lleno de oro!', 'The nest is full of gold!'], sad: ['¡Uy! La gansa se asustó. Más despacio.', 'Uh oh! The goose got scared. Go slower.'], scene: 'farm', heroes: ['goose0'], item: 'goldegg', goal: {k: 'fill', p: 'g-nest'}, e: '🥚'},
 after: [['farm', 'goose0', 'La gansa está feliz porque supiste esperar.', 'The goose is happy because you knew how to wait.'], ['farm', '', 'Poco a poco, sin prisa. Eso se llama templanza.', 'Little by little, with no rush. That is called self-control.']],
 bonus: {k: 'next', n: ['¿Qué sigue?', 'What comes next?'], go: ['Mira el orden. ¿Qué sigue? Presiona su letra.', 'Look at the pattern. What comes next? Press its letter.'], e: '🧩'},
 pic: ['m-pyramids', '¡Son las pirámides de Egipto!', 'They are the pyramids of Egypt!']},
{id: 'roses', n: ['Rosas en Invierno', 'Roses in Winter'], scene: 'snowhill', who: 'rose0', badge: '🌹',
 hi: ['¿Rosas en la nieve? Nadie lo cree. ¡Vamos a ver!', 'Roses in the snow? Nobody believes it. Let\'s go see!'],
 job: {n: ['Rosas en la nieve', 'Roses in the snow'], go: ['Cada palabra hace crecer una rosa. ¡Llena el cerro!', 'Each word grows a rose. Fill the hill!'], fin: ['¡El cerro está lleno de rosas!', 'The hill is full of roses!'], sad: ['Faltan rosas. ¡Otra vez!', 'We need more roses. Try again!'], scene: 'snowhill', heroes: ['juan0'], item: 'saints', goal: {k: 'slots', p: 'roses'}, e: '🌹', w: [['rosa', 'nieve', 'cielo', 'flor', 'manto', 'luz', 'rojo', 'amor'], ['rose', 'snow', 'hill', 'flower', 'cloak', 'light', 'red', 'love']]},
 after: [['snowhill', 'juan0', 'Juan Diego juntó las rosas en su manto.', 'Juan Diego gathered the roses in his cloak.'], ['guad', 'guad0', 'Abrió el manto, ¡y ahí estaba la Virgen de Guadalupe!', 'He opened it, and there was Our Lady of Guadalupe!'], ['snowhill', '', 'Creíste antes de verlo. Eso se llama fe.', 'You believed before you could see. That is called faith.']],
 bonus: {k: 'odd', n: ['¿Cuál no va?', 'Which one does not belong?'], go: ['Uno no va con los demás. Presiona su letra.', 'One does not belong. Press its letter.'], e: '🤔'},
 pic: ['m-guadalupe', '¡Es la Basílica de Guadalupe!', 'It is the Basilica of Guadalupe!']},
{id: 'boat', n: ['El Gran Barco', 'The Big Boat'], scene: 'harbor', who: 'g-ark', badge: '🌈',
 hi: ['¡Va a llover muchísimo! Hay que subir a los animales al barco.', 'It is going to rain and rain! Let\'s get the animals on the boat.'],
 job: {n: ['¡Todos a bordo!', 'All aboard!'], go: ['¡Sube a los animales de dos en dos, antes de que suba el agua!', 'Load the animals two by two, before the water rises!'], fin: ['¡Todos están a bordo!', 'Everyone is on board!'], sad: ['¡Uy! El agua subió muy rápido.', 'Uh oh! The water rose too fast.'], scene: 'harbor', heroes: ['noah0'], item: 'safari', goal: {k: 'slots', p: 'boat'}, over: 'rain', e: '🌧️', w: [['2 osos', '2 vacas', '2 monos', '2 patos', '2 leones', '2 ranas', '2 zorros', '2 perros'], ['2 bears', '2 cows', '2 monkeys', '2 ducks', '2 lions', '2 frogs', '2 foxes', '2 dogs']]},
 after: [['harbor', 'g-ark', 'Llovió y llovió. Todos esperaron juntos.', 'It rained and rained. They all waited together.'], ['harbor', 'bird0', 'Una paloma trajo una ramita verde.', 'A dove brought back a little green branch.'], ['unicorn', '', '¡Salió el arcoíris! Esperar algo bueno se llama esperanza.', 'A rainbow! Waiting for something good is called hope.']],
 bonus: {k: 'count', n: ['¿Cuántos hay?', 'How many?'], go: ['Cuenta y presiona el número.', 'Count them, then press the number.'], e: '🔢'},
 pic: ['m-notredame', '¡Es Notre-Dame, en París!', 'It is Notre-Dame, in Paris!']},
{id: 'road', n: ['El Camino Largo', 'The Long Road'], scene: 'horse', who: 'donkey0', badge: '❤️',
 hi: ['¡Vamos a una fiesta! Pero mira, alguien se lastimó en el camino.', 'We are going to a party! But look, someone got hurt on the road.'],
 job: {n: ['Un amigo en el camino', 'A friend on the road'], go: ['Ayuda al viajero, aunque lleguemos tarde a la fiesta.', 'Help the traveler, even if we are late for the party.'], fin: ['¡El viajero ya está mejor!', 'The traveler feels better!'], sad: ['El viajero aún necesita ayuda. ¡Otra vez!', 'The traveler still needs help. Try again!'], scene: 'horse', heroes: ['donkey0'], item: 'vet', goal: {k: 'heal', p: 'travsad0', done: 'travok0'}, over: 'dusk', e: '🩹', s: [['Hola, amigo.', 'Toma agua fresca.', 'Te ayudo a caminar.', 'Sube a mi burro.', 'Ya estamos en casa.'], ['Hello, friend.', 'Here is some water.', 'I will help you walk.', 'You can ride my donkey.', 'Now you are safe.']]},
 after: [['horse', 'travok0 donkey0', 'Llegamos tarde a la fiesta, ¡pero llegamos con un amigo nuevo!', 'We got to the party late, but we brought a new friend!'], ['horse', '', 'Te detuviste a ayudar. Eso se llama amor.', 'You stopped to help. That is called love.']],
 bonus: {k: 'stars', n: ['El caballo con alas', 'The horse with wings'], go: ['Une las estrellas para ver a Pegaso.', 'Join the stars to see Pegasus.'], e: '🌟', fig: 'pegasus', after: [['night', 'pegasus0', 'Los griegos contaban que Pegaso era un caballo que volaba.', 'The Greeks told stories of Pegasus, a horse that could fly.']]},
 pic: ['m-stpeters', '¡Es la Plaza de San Pedro, en Roma!', "It is St. Peter's Square, in Rome!"]},
{id: 'bell', n: ['Pueblo Campana', 'Bell Town'], scene: 'town', who: 'g-belltower', badge: '🔔',
 hi: ['Aquí no hay rey. ¡El pueblo lo hacemos entre todos!', 'There is no king here. We build this town together!'],
 job: {n: ['¡A construir el pueblo!', 'Build the town!'], go: ['Cada oración construye algo para todos.', 'Each sentence builds something for everyone.'], fin: ['¡Tan, tan! ¡Suena la campana!', 'Ding, dong! The bell is ringing!'], sad: ['Falta un poco. ¡Otra vez!', 'Almost there. Try again!'], scene: 'town', heroes: ['build0'], item: 'brick', goal: {k: 'slots', p: 'town'}, e: '🔔', s: [['Hacemos una casa.', 'Hacemos una escuela.', 'Hacemos una iglesia.', 'Hacemos una tienda.', 'Suena la campana.'], ['We build a home.', 'We build a school.', 'We build a church.', 'We build a shop.', 'Ring the big bell.']]},
 after: [['town', 'g-belltower', 'En este pueblo todos valen igual, y las reglas son para todos.', 'In this town everyone matters, and the rules are for everybody.'], ['town', '', 'Ser libres para hacer el bien: eso se llama libertad.', 'Being free to do good: that is called liberty.']],
 bonus: {k: 'stars', n: ['Trece estrellas', 'Thirteen stars'], go: ['Pon las trece estrellas de la primera bandera.', 'Put up the thirteen stars of the first flag.'], e: '🌟', fig: 'flag', after: [['town', 'g-flag', 'Trece estrellas por trece colonias. De muchos, uno.', 'Thirteen stars for thirteen colonies. Out of many, one.']]},
 pic: ['m-indhall', '¡Es el Salón de la Independencia!', 'It is Independence Hall!']}];
LANDS.forEach((l, i) => { l.from = i * 5; l.to = i * 5 + 5; });
const GUIDE = {girl: {hero: 'bird0', n: ['Pío', 'Pip']}, boy: {hero: 'babyboy', n: ['Chispa', 'Blaze']}};
const INTRO = {girl: ['¡Hola! Soy Pío, el pajarito azul.', "Hi! I'm Pip the bluebird."], boy: ['¡Hola! Soy Chispa, el dragoncito.', "Hi! I'm Blaze the baby dragon."], rest: [['¡Ay, no! Un viento travieso se llevó todas las letras.', 'Oh no! A silly wind blew all the letters away!'], ['¡Vamos a buscarlas! Pon tus dedos en las teclas.', "Let's go find them! Put your fingers on the keys."]]};
const END = [['¡Lo lograste! Todas las letras están en casa.', 'You did it! All the letters are home.'], ['Vinieron todos tus amigos. ¡Es hora de la fiesta!', 'All your friends are here. It is party time!']];
// the job in each level: how | picture | thing to carry (blank = the usual one) | Spanish | English | what pops out at the end
// build = put it together, fill = fill it up, feed = it eats and grows, clear = chase it off, free = take the net away, go = get there
const G = {
girl: `build|g-cone||¡Arma un helado para cada amigo!|Make an ice cream for each friend!
build|g-crown||¡Salta las piedras y junta las joyas!|Hop on the stones and get the jewels!
build|g-tutu||¡Baila en cada luz!|Dance in every light!
fill|g-chest||¡Dale una moneda a cada amigo!|Give a coin to each friend!
build|g-bouquet||¡Haz un ramo de flores!|Make a bouquet of flowers!
feed|g-bfly||¡La oruga come y se hace mariposa!|The caterpillar eats and turns into a butterfly!
build|g-sandcastle||¡Haz un castillo de arena!|Build a sand castle!
build|g-rainbow||¡Enciende las estrellas!|Light up the stars!
fill|g-basket||¡Junta rosas para regalar!|Gather roses to give away!
build|g-cross||¡Limpia los vitrales para ver a los santos!|Wipe the windows to see the saints!
build|g-bike||¡Ve en bicicleta hasta la meta!|Ride your bike to the finish!
fill|g-jar||¡Dale galletas a cada amigo!|Give cookies to each friend!
fill|g-chest||¡Busca tesoros en la arena!|Dig for treasure in the sand!
build|g-mush||¡Enciende el jardín de las hadas!|Light up the fairy garden!
build|g-icecastle||¡Patina hasta cada luz!|Skate to every light!
feed|horse1|farm|¡Dale manzanas al caballo!|Feed the horse apples!
feed|pets0|bone|¡Dale un hueso a cada animalito!|Give a bone to each pet!
fill|g-table||¡Sirve el té a tus amigos!|Serve tea to your friends!
build|g-dress||¡Pinta los vestidos!|Paint the dresses!
fill|g-jewelbox||¡Guarda las joyas en su caja!|Put the jewels in their box!
fill|g-post||¡Salta hasta el otro lado!|Jump to the other side!
build|g-hotair||¡Sube el globo hasta el sol!|Fly the balloon up to the sun!
fill|g-tree||¡Guarda bellotas en el árbol!|Hide acorns in the tree!
feed|pets1||¡Cura a cada animalito con cariño!|Help each pet feel better!
build|g-painting||¡Pinta los cuadros!|Paint the pictures!
build|g-guitar||¡Canta en cada luz!|Sing in every light!
build|snow0||¡Haz un muñeco de nieve!|Build a snowman!
feed|babygirl||¡Dale zanahorias al conejito!|Feed the bunny carrots!
fill|g-box||¡Dale un pastelito a cada amigo!|Give a cupcake to each friend!
fill|g-hive||¡Llena la colmena de miel!|Fill the hive with honey!
build|g-tilma||¡Llena el manto de rosas!|Fill the cloak with roses!
build|g-candles||¡Enciende las velas!|Light the candles!
build|g-carriage||¡Haz la carroza para el baile!|Make the carriage for the ball!
build|g-castle|unicorn|¡Construye el castillo arcoíris!|Build the rainbow castle!
fill|g-shelf||¡Pon los libros en su lugar!|Put the books on the shelf!
go|g-finish||¡Lleva a la tortuga a la meta!|Get Tortoise to the finish!
build|g-pitcher||¡Echa piedras para que suba el agua!|Drop stones to make the water rise!
fill|g-mailbox||¡Manda poemas a tus amigos!|Send poems to your friends!
build|g-flag||¡Haz la bandera!|Make the flag!
build|g-cake||¡Haz el pastel de la fiesta!|Make the party cake!`,
boy: `fill|g-nest||¡Lleva los huevos al nido!|Bring the eggs to the nest!|babyboy
build|g-house|brick|¡Construye la casa!|Build the house!
build|race2||¡Maneja hasta la meta!|Drive to the finish line!
fill|g-chest||¡Busca el tesoro en la arena!|Dig up the treasure!
clear|g-badship||¡Espanta a los barcos malos!|Chase away the bad ships!
clear|g-villain||¡Atrapa a los robots tramposos!|Stop the sneaky robots!
feed|sea1|fishing|¡Dale pescado a la ballena!|Feed the hungry whale!
feed|g-swimmer||¡Ve en barco y rescata a los perritos!|Sail out and save the puppies!
feed|g-giraffe||¡Dale hojas a cada animal!|Give leaves to each animal!
build|toys1||¡Arma el dron!|Build the drone!
fill|g-post||¡Mete las herraduras en el poste!|Toss horseshoes on the post!
feed|sea2|jeep|¡Dale algas a la tortuga!|Feed the sea turtle!
build|g-cabin||¡Construye la cabaña!|Build the log cabin!
clear|g-storm||¡Espanta la tormenta!|Chase the storm away!|g-sun
fill|g-cart|bone|¡Busca huesos de dinosaurio!|Dig up dinosaur bones!
build|space0||¡Sube el cohete hasta la luna!|Fly the rocket up to the moon!
clear|g-fire||¡Apaga el fuego!|Put out the fire!
build|train0||¡Arma el tren!|Hook up the train!
build|g-castle2||¡Salta hasta el castillo!|Hop across to the castle!
build|robot1||¡Arma el robot!|Build the robot!
clear|g-junk||¡Aplasta los carros viejos!|Crush the junk cars!
clear|g-robber||¡Detén a los ladrones!|Stop the robbers!
fill|g-goal||¡Mete goles!|Score goals!
fill|g-glove||¡Atrapa las pelotas!|Catch the balls!
fill|g-bucket||¡Saca los peces del agua!|Pull the fish out of the water!
build|g-smore||¡Haz un postre gigante!|Make a giant s'more!
build|sea1||¡Ilumina el fondo del mar!|Light up the deep sea!
clear|g-target||¡Tira al blanco!|Hit the target!
feed|trash0||¡Recoge la basura del parque!|Pick up the trash in the park!
fill|g-cart||¡Llena la carreta de manzanas!|Fill the cart with apples!
feed|safari1|farm|¡Dale manzanas al elefante!|Feed the elephant apples!
fill|g-minecart||¡Llena el carrito de gemas!|Fill the mine cart with gems!
clear|dragon1||¡Protege al pueblo del dragón!|Protect the town from the dragon!
free|c2||¡Ayuda a sus amigos a salir libres!|Help his friends go free!
fill|g-shelf||¡Pon los libros en su lugar!|Put the books on the shelf!
go|g-finish||¡Lleva a la tortuga a la meta!|Get Tortoise to the finish!
build|g-pitcher||¡Echa piedras para que suba el agua!|Drop stones to make the water rise!
fill|g-mailbox||¡Manda poemas a tus amigos!|Send poems to your friends!
build|g-flag||¡Haz la bandera!|Make the flag!
build|g-cake||¡Haz el pastel de la fiesta!|Make the party cake!`};
const GOALS = {}; for (const m in G) GOALS[m] = G[m].split('\n').map(x => { const [k, p, item, es, en, done] = x.split('|'); return {k, p, item, n: [es, en], done}; });
GOALS.boy[33].over = 'g-bars'; GOALS.boy[26].over = 'g-net';
// a rhyme for each new group of keys, by level
const RHYME = {
0: ['La F y la J tienen una rayita. ¡Ahí mis índices hacen su casita!', 'F and J have bumps, you know. That is where your pointers go!'],
1: ['La D y la K me quieren saludar. ¡Los dedos del medio las van a tocar!', 'D and K, hip hooray! Tall fingers come to play!'],
2: ['La S y la L, vamos a ver. ¡Los dedos anulares las van a mover!', 'S and L, ring the bell! Ring fingers do it well!'],
3: ['La A en una punta, el punto y coma al final. ¡Mis dedos meñiques lo hacen genial!', 'One at each end, far and wide. Pinkies reach on every side!'],
5: ['La G y la H en el centro están. ¡Los índices se estiran, vienen y van!', 'G and H are in between. Pointers slide, quick and clean!'],
7: ['La E y la I me dicen así: ¡dedos del medio, suban aquí!', 'E and I are in the sky. Tall fingers, reach up high!'],
8: ['La R y la U, ¿dónde estarán? ¡Un salto arriba y mis índices van!', 'R and U, up we go! Pointers hop from the row below!'],
9: ['La T y la Y, ¡qué gran lugar! Los índices se estiran para llegar.', 'T and Y, give it a try! Pointers stretch and reach up high!'],
10: ['La W y la O, allá en la altura. ¡Mis anulares van a la aventura!', 'W and O, up on a hill. Ring fingers climb, then sit still!'],
11: ['La Q y la P, en cada esquina. ¡Sube el meñique por la colina!', 'Q and P, up in a tree. Pinkies climb as high as can be!'],
13: ['La V y la M abajo están. ¡Los índices bajan, tocan y se van!', 'V and M, down below. Pointers dip down, nice and slow!'],
14: ['La B y la N, abajo también. ¡Los índices bajan y lo hacen bien!', 'B and N, down again! Pointers hop down to their den!'],
15: ['La C y la X, ¡vamos a bajar! La mano izquierda las sabe encontrar.', 'C and X, what comes next? Left hand fingers bend and flex!'],
16: ['Con la Z y el punto se acaba la fila. ¡Bajan mis dedos, la mano tranquila!', 'Z is low, and so is dot. Left and right, they hit the spot!'],
23: ['Pulgar, pulgar, ¡toca el tambor! Con un espacio se lee mejor.', 'Thumb, thumb, give a tap! Words need room, so leave a gap!'],
24: ['Uno, dos, tres, ¡arriba otra vez! La mano izquierda sube con rapidez.', 'One, two, three, way up high! Left hand reaches for the sky!'],
25: ['Cuatro, cinco, seis, ¡ya lo sé! Mis índices suben y yo teclearé.', 'Four, five, six, pick up sticks! Pointers know the number tricks!'],
26: ['Siete, ocho, nueve y cero, ¡la mano derecha llega primero!', 'Seven, eight, nine, and zero! Your right hand is a hero!']};
// how each letter sounds, and a picture word that starts with it
const SND = `a|A, a, a. ¡Árbol!|🌳|árbol|apple|🍎
b|Ba, be, bi, bo, bu. ¡Barco!|⛵|barco|bear|🐻
c|Ca, co, cu. ¡Casa!|🏠|casa|cat|🐱
d|Da, de, di, do, du. ¡Dedo!|☝️|dedo|dog|🐶
e|E, e, e. ¡Elefante!|🐘|elefante|egg|🥚
f|Fa, fe, fi, fo, fu. ¡Flor!|🌸|flor|fish|🐟
g|Ga, go, gu. ¡Gato!|🐱|gato|goat|🐐
h|La H no suena. ¡Huevo!|🥚|huevo|hat|👒
i|I, i, i. ¡Iglesia!|⛪|iglesia|igloo|🧊
j|Ja, je, ji, jo, ju. ¡Jirafa!|🦒|jirafa|juice|🧃
k|Ka, ke, ki, ko, ku. ¡Kiwi!|🥝|kiwi|kite|🪁
l|La, le, li, lo, lu. ¡Luna!|🌙|luna|lion|🦁
m|Ma, me, mi, mo, mu. ¡Mano!|✋|mano|moon|🌙
n|Na, ne, ni, no, nu. ¡Nube!|☁️|nube|nest|🪺
o|O, o, o. ¡Oso!|🐻|oso|octopus|🐙
p|Pa, pe, pi, po, pu. ¡Pato!|🦆|pato|pig|🐷
q|Que, qui. ¡Queso!|🧀|queso|queen|👑
r|Ra, re, ri, ro, ru. ¡Ratón!|🐭|ratón|rabbit|🐰
s|Sa, se, si, so, su. ¡Sol!|☀️|sol|sun|☀️
t|Ta, te, ti, to, tu. ¡Tortuga!|🐢|tortuga|turtle|🐢
u|U, u, u. ¡Uva!|🍇|uva|umbrella|☂️
v|Va, ve, vi, vo, vu. ¡Vaca!|🐮|vaca|violin|🎻
w|Con W, ¡waffle!|🧇|waffle|whale|🐳
x|Con X, ¡taxi!|🚕|taxi|fox|🦊
y|Ya, ye, yo, yu. ¡Yoyo!|🪀|yoyo|yarn|🧶
z|Za, zo, zu. ¡Zapato!|👞|zapato|zebra|🦓`.split('\n').map(x => x.split('|'));
const SOUND = Object.fromEntries(SND.map(([c, say, e, w, w2, e2]) => [c, {es: [w, e], en: [w2, e2], say}]));
// things to find: five from the levels, one from the big job, and the hidden photo. [id, picture, big text, name, what to know]
const F = [
[['owl', 'm-owl', '', ['un mochuelo', 'a little owl'], ['Este búho pequeñito vive en un hoyo, bajo la tierra.', 'This tiny owl lives in a hole under the ground.']], ['tune0', '', '🎼', ['una canción de Mozart', 'a Mozart tune'], ['Mozart tomó esta canción y la tocó de doce maneras.', 'Mozart took this song and played it twelve different ways.']], ['lux', '', 'lux', ['una palabra en latín', 'a Latin word'], ['Lux quiere decir luz.', 'Lux means light.']], ['school', 'm-school', '', ['una pintura de Rafael', 'a painting by Raphael'], ['Rafael pintó a los sabios de Grecia platicando juntos.', 'Raphael painted the thinkers of Greece talking together.']], ['say0', '', '💬', ['un dicho', 'a saying'], ['Más vale prevenir que lamentar.', 'Look before you leap.']], ['ants', 'm-ants', '', ['hormigas de verdad', 'real ants'], ['Hay hormigas que guardan semillas bajo la tierra, ¡de verdad!', 'Some ants really do store seeds under the ground!']], ['parth', 'm-parthenon', '', ['el Partenón', 'the Parthenon'], ['Está en Atenas, Grecia. ¡Tiene más de dos mil cuatrocientos años!', 'It is in Athens, Greece. It is more than two thousand four hundred years old!']]],
[['hoopoe', 'm-hoopoe', '', ['una abubilla', 'a hoopoe'], ['¡Mira su corona de plumas!', 'Look at its crown of feathers!']], ['tune3', '', '🎼', ['un baile de la corte', 'a royal dance'], ['Este minueto se bailaba en los palacios.', 'People danced this minuet in palaces.']], ['rex', '', 'rex', ['una palabra en latín', 'a Latin word'], ['Rex quiere decir rey.', 'Rex means king.']], ['meninas', 'm-whistler', '', ['una pintura de Whistler', 'a painting by Whistler'], ['Whistler pintó a una princesa. ¿Dónde está su abanico?', 'Whistler painted a princess. Can you find her fan?']], ['say1', '', '💬', ['un dicho', 'a saying'], ['Trata a los demás como quieres que te traten.', 'Treat others the way you want to be treated.']], ['scale', '', '⚖️', ['una balanza', 'a scale'], ['La balanza pesa igual para todos.', 'A scale weighs things the same for everyone.']], ['jeru', 'm-jerusalem', '', ['Jerusalén', 'Jerusalem'], ['Es una ciudad muy antigua, hecha de piedra clara.', 'It is a very old city, built of pale stone.']]],
[['eagle', 'm-goldeagle', '', ['un águila real', 'a golden eagle'], ['El águila vuela muy alto y ve muy, muy lejos.', 'The eagle flies very high and sees very, very far.']], ['tune4', '', '🎼', ['la sinfonía de la sorpresa', 'the Surprise Symphony'], ['Haydn escondió un susto en su música. ¡Pum!', 'Haydn hid a surprise in his music. Boom!']], ['leo', '', 'leo', ['una palabra en latín', 'a Latin word'], ['Leo quiere decir león.', 'Leo means lion.']], ['wander', 'm-sierra', '', ['una pintura de Bierstadt', 'a painting by Bierstadt'], ['¡Qué montañas tan grandes! ¿Ves los venados junto al agua?', 'What big mountains! Can you see the deer by the water?']], ['say2', '', '💬', ['un dicho', 'a saying'], ['Querer es poder.', 'Where there is a will, there is a way.']], ['sling', '', '🐑', ['una oveja', 'a sheep'], ['David cuidaba ovejas antes de ser rey.', 'David took care of sheep before he was a king.']], ['david', 'm-david', '', ['el David', 'the David'], ['Miguel Ángel lo hizo de mármol. Mide más de cinco metros.', 'Michelangelo carved him from marble. He is about seventeen feet tall.']]],
[['nile', 'm-egoose', '', ['un ganso del Nilo', 'an Egyptian goose'], ['Vive en África, junto a los ríos y los lagos.', 'It lives in Africa, near rivers and lakes.']], ['tune2', '', '🎼', ['La primavera, de Vivaldi', 'Spring, by Vivaldi'], ['En esta música cantan los pajaritos.', 'You can hear the birds sing in this music.']], ['ovum', '', 'ovum', ['una palabra en latín', 'a Latin word'], ['Ovum quiere decir huevo.', 'Ovum means egg.']], ['milk', 'm-flower', '', ['una flor de Mary Vaux Walcott', 'a flower by Mary Vaux Walcott'], ['Pintaba flores silvestres despacito, pétalo por pétalo.', 'She painted wild flowers slowly, petal by petal.']], ['say3', '', '💬', ['un dicho', 'a saying'], ['Poco a poco se va lejos.', 'Slow and steady wins the race.']], ['gold', '', '🥇', ['un huevo de oro', 'a golden egg'], ['El oro de verdad es blandito y nunca se oxida.', 'Real gold is soft, and it never rusts.']], ['pyr', 'm-pyramids', '', ['las pirámides', 'the pyramids'], ['Están en Egipto. Tienen unos cuatro mil quinientos años.', 'They are in Egypt. They are about four thousand five hundred years old.']]],
[['monarch', 'm-monarch', '', ['una mariposa monarca', 'a monarch butterfly'], ['Millones de monarcas vuelan hasta México cada invierno.', 'Millions of monarchs fly to Mexico every winter.']], ['tune6', '', '🎼', ['un preludio de Bach', 'a Bach prelude'], ['Bach escribía música para la iglesia.', 'Bach wrote music for church.']], ['rosa', '', 'rosa', ['una palabra en latín', 'a Latin word'], ['En latín, rosa también se dice rosa.', 'Rosa means rose.']], ['annun', 'm-annunciation', '', ['un grabado de Henry Wolf', 'a print by Henry Wolf'], ['María recibe una gran noticia. ¿Dónde está el ángel? ¡Es la luz!', 'Mary hears some big news. Where is the angel? It is the light!']], ['say4', '', '💬', ['un dicho', 'a saying'], ['La fe mueve montañas.', 'Faith can move mountains.']], ['rose', '', '🌹', ['una rosa', 'a rose'], ['Las rosas casi nunca florecen en invierno.', 'Roses almost never bloom in winter.']], ['guada', 'm-guadalupe', '', ['la Basílica de Guadalupe', 'the Basilica of Guadalupe'], ['Está en la Ciudad de México. Ahí guardan el manto de Juan Diego.', 'It is in Mexico City. Juan Diego\'s cloak is kept there.']]],
[['dove', 'm-dove', '', ['una paloma', 'a dove'], ['La paloma sabe volver a casa desde muy lejos.', 'A dove can find its way home from far away.']], ['tune5', '', '🎼', ['el canon de Pachelbel', "Pachelbel's Canon"], ['Un violín empieza y los otros lo siguen.', 'One violin starts, and the others follow.']], ['aqua', '', 'aqua', ['una palabra en latín', 'a Latin word'], ['Aqua quiere decir agua.', 'Aqua means water.']], ['hicks', 'm-dory', '', ['una pintura de Winslow Homer', 'a painting by Winslow Homer'], ['Unos niños salen al mar en su barquito. ¿Cuántos son?', 'Some boys go out to sea in a little boat. How many are there?']], ['say5', '', '💬', ['un dicho', 'a saying'], ['Después de la tormenta llega la calma.', 'After the storm comes the calm.']], ['bow', '', '🌈', ['un arcoíris', 'a rainbow'], ['El arcoíris sale cuando hay sol y lluvia.', 'You see a rainbow when there is sun and rain.']], ['notre', 'm-notredame', '', ['Notre-Dame', 'Notre-Dame'], ['Está en París. ¡Tardaron casi doscientos años en hacerla!', 'It is in Paris. It took almost two hundred years to build!']]],
[['donkey', 'm-donkey', '', ['un burro', 'a donkey'], ['El burro es fuerte y tiene muy buena memoria.', 'Donkeys are strong, and they have a great memory.']], ['tune1', '', '🎼', ['la Oda a la alegría', 'Ode to Joy'], ['Beethoven ya no podía oír cuando la escribió.', 'Beethoven could not hear when he wrote it.']], ['via', '', 'via', ['una palabra en latín', 'a Latin word'], ['Via quiere decir camino.', 'Via means road.']], ['samar', 'm-samaritan', '', ['una pintura de Lawrence Ladd', 'a painting by Lawrence Ladd'], ['Otros pasaron de largo. ¡Este hombre sí se detuvo a ayudar!', 'Other people walked by. This man stopped to help!']], ['say6', '', '💬', ['un dicho', 'a saying'], ['Haz el bien sin mirar a quién.', 'Love your neighbor as yourself.']], ['kit', '', '🩹', ['una venda', 'a bandage'], ['Una venda limpia ayuda a sanar.', 'A clean bandage helps a cut heal.']], ['peters', 'm-stpeters', '', ['la Plaza de San Pedro', "St. Peter's Square"], ['Sus columnas parecen dos brazos que te abrazan.', 'Its columns look like two arms giving you a hug.']]],
[['bald', 'm-baldeagle', '', ['un águila calva', 'a bald eagle'], ['Es el ave nacional de Estados Unidos.', 'It is the national bird of the United States.']], ['tune7', '', '🎼', ['Yankee Doodle', 'Yankee Doodle'], ['Los soldados cantaban esta canción hace mucho tiempo.', 'Soldiers sang this song a long time ago.']], ['unum', '', 'e pluribus unum', ['tres palabras en latín', 'three Latin words'], ['Quiere decir: de muchos, uno.', 'It means: out of many, one.']], ['delaware', 'm-washington', '', ['una pintura de Gilbert Stuart', 'a painting by Gilbert Stuart'], ['George Washington pudo quedarse en el poder, pero regresó a su granja.', 'George Washington could have stayed in charge, but he went home to his farm.']], ['say7', '', '💬', ['un dicho', 'a saying'], ['La unión hace la fuerza.', 'United we stand.']], ['doug', 'm-douglass', '', ['Frederick Douglass', 'Frederick Douglass'], ['Aprendió a leer y luchó para que todos fueran libres.', 'He learned to read, and he fought for everyone to be free.']], ['hall', 'm-indhall', '', ['el Salón de la Independencia', 'Independence Hall'], ['Está en Filadelfia. Ahí firmaron la Declaración de Independencia.', 'It is in Philadelphia. The Declaration of Independence was signed there.']]]];
const FIND = F.flatMap((l, k) => l.map(([id, pic, big, n, d], j) => ({id, land: k, at: j < 5 ? k * 5 + j : (j == 5 ? 'job' : 'pic') + k, pic, big, n, d, tune: /^tune/.test(id) ? +id.slice(4) : null})));
// stars to join, in percent of the sky, in the order they light up. fl = lines between them
const FIG = {
 swan: {s: [[50, 8], [50, 34], [49, 62], [48, 92], [18, 24], [82, 46]], l: [[0, 1], [1, 2], [2, 3], [4, 1], [1, 5]]},
 dipper: {s: [[6, 42], [24, 30], [40, 36], [56, 42], [61, 66], [86, 62], [90, 34]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]},
 pegasus: {s: [[8, 62], [26, 80], [42, 74], [58, 66], [58, 28], [92, 24], [92, 66], [38, 14]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3], [4, 7]]},
 flag: {s: Array.from({length: 13}, (_, i) => [50 + 30 * Math.sin(i / 13 * 6.283), 50 - 42 * Math.cos(i / 13 * 6.283)]), l: []}};
// pictures that show up one by one: [picture or emoji, left %, bottom %, size %]
const SLOTS = {
 roses: Array.from({length: 8}, (_, i) => ['rose0', [4, 27, 50, 74, 14, 40, 64, 84][i], [6, 0, 4, 2, 34, 30, 36, 30][i], 24]),
 boat: ['🐻', '🐮', '🐵', '🦆', '🦁', '🐸', '🦊', '🐶'].map((e, i) => [e + e, 12 + i % 4 * 20, i < 4 ? 40 : 62, 0]),
 town: [['g-house', 0, 0, 34], ['g-school', 30, 0, 36], ['g-church', 62, 0, 36], ['g-shop', 8, 44, 32], ['g-belltower', 42, 42, 40]]};
// whose is it: [owner, thing]
const OWN = [['queen0', 'g-crown'], ['knight0', 'i-knight'], ['bunny0', 'i-bunny'], ['pirate0', 'g-chest'], ['cookies0', 'i-cookies'], ['horse1', 'i-horse'], ['bird0', 'g-nest'], ['fishing0', 'i-fishing'], ['pets0', 'i-bone'], ['race0', 'i-race']];
const ODD = ['🍎🍌🍇🚗', '🐶🐱🐰🌳', '🚗🚌🚂🐟', '👟🧦👒🍕', '🌹🌻🌷⚽', '🐟🐙🦈🐔', '🥕🌽🥦🪁', '🎻🎺🥁🧀', '⭐🌙☀️🥾', '🔴🟥🍎🟦', '🦆🦅🦉🐄', '🍪🎂🍩🔨'];
const NEXT = ['🔴🔵🔴🔵|🔴', '⭐🌙⭐🌙|⭐', '🐶🐶🐱🐶🐶|🐱', '🍎🍌🍇🍎🍌|🍇', '🟨🟨🟦🟨🟨|🟦', '🌱🌿🌳🌱🌿|🌳', '👑💎👑💎|👑', '🔺🟦🟦🔺🟦|🟦', '☀️🌙☀️🌙|☀️', '🐭🐱🐮🐭🐱|🐮'];
const COUNT = ['🐻', '🐟', '🦆', '🐮', '🐸', '⭐', '🦁', '🐝'];
const landOf = i => LANDS.findIndex(l => i >= l.from && i < l.to);
const pg = ([s, w, es, en]) => ({s, w: w ? w.split(' ') : [], n: [es, en]});
const api = {LANDS, GUIDE, INTRO, END, GOALS, RHYME, SOUND, FIND, FIG, SLOTS, OWN, ODD, NEXT, COUNT, landOf, pg};
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KQS = api;
})(typeof window === 'undefined' ? globalThis : window);
