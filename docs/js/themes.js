// [name, scene, item, heroes, games for the two plays, things floating by, tune]. Same order as the lessons.
(function (root) {
const T = {
girl: `Ice cream shop|icecream|icecream|c0 c1 c2|cone cone|bit
Princesses|princess|princess|princess0 c1|rain slide|petal
Ballerinas|ballet|ballet|ballet0 c0|pop rain|star
Queens|queen|queen|queen0 princess0|peek rain|spark
Flowers|flowers|flowers|meadow0 flowers0|peek pop|petal
Butterflies|butterfly|flowers|flowers0 meadow0|pop slide|petal
Flamingos|flamingo|flamingo|flamingo0|rain pop|bubble
Unicorns|unicorn|unicorn|unicorn0 horse1|rain pop|star
St. Therese|saints|saints|saints0|rain pop|petal
St. Kateri|kateri|kateri|saints1|pop peek|petal
Bicycles|bike|bike|bike0 dress0|slide rain|leaf
Baking cookies|cookies|cookies|cookies0 cupcake0|peek rain|bit
Mermaids|mermaid|mermaid|mermaid0 sea2|pop rain|bubble
Fairy garden|fairy|fairy|fairy0 bugs1|pop peek|spark
Ice skating|skate|skate|skate0 snow0|slide rain|snow
Horse riding|horse|horse|horse0 horse1|slide rain|leaf
Puppies and kittens|pets|pets|pets0 pets1|slide peek|bit
Tea party|tea|tea|tea0 bunny0|rain pop|petal
Dress-up shop|dress|dress|dress0 c1|rain peek|star
Jewelry making|jewel|jewel|jewel0 queen0|rain pop|spark
Gymnastics|gym|gym|gym0 ballet0|pop slide|bit
Hot air balloons|balloon|balloon|balloon0|pop rain|cloud
Treehouse|treehouse|treehouse|treehouse0 treehouse1|rain peek|leaf
Vet clinic|vet|vet|vet0 pets0|slide pop|bit
Painting|paintr|paintr|paintr0 c2|rain pop|bit
Pop star|pop|pop|pop0 c1|slide rain|star
Snow day|snow|snow|snow0 skate0|rain slide|snow
Bunny farm|bunny|bunny|bunny0 horse1|peek rain|leaf
Cupcake shop|cupcake|cupcake|cupcake0 cookies0|peek rain|bit
Ladybugs and bees|bugs|bugs|bugs0 bugs1|pop slide|petal
Our Lady of Guadalupe|guad|guad|guad0|rain pop|petal
St. Lucy|lucy|lucy|lucy0|pop rain|spark
Princess ball|ballet|princess|queen0 princess0|rain slide|spark
Rainbow party|unicorn|cupcake|unicorn0 fairy0|pop rain|star
Library|library|book|c1 c2|rain peek|star
The Tortoise and the Hare|farm|flag|tort0 hare0|rain pop|leaf
The Crow and the Pitcher|horse|stone|crow0|rain pop|leaf
Poets|library|mail|c0 c1|rain pop|star
The first flag|town|unicorn|bird0|rain pop|star
The big party|unicorn|cupcake|bird0 unicorn0|pop rain|bit`,
boy: `Dragons|dragon|dragon|dragon0 dragon1 dragon2|rain slide|spark
Construction trucks|build|build|build0 build1 build2|slide rain|bit
Racecars|race|race|race0 race1 race2|slide rain|bit
Pirates|pirate|pirate|pirate0 pirate1|rain pop|cloud
Pirate battle|fight|fight|fight0 fight1|slide rain|spark
Captain Zip|city|city|city0 toys2|slide peek|bit
Sea creatures|sea|sea|sea0 sea1 sea2|pop slide|bubble
Boats|harbor|harbor|harbor0 harbor1|slide rain|cloud
Jeeps|jeep|jeep|jeep0 jeep1|rain slide|leaf
Remote control toys|toys|toys|toys0 toys1|slide pop|bit
Rodeo|rodeo|rodeo|rodeo0 rodeo1|slide rain|leaf
Swimming and snorkeling|swim|swim|swim0 sea2|pop peek|bubble
Lumberjack|lumber|lumber|lumber0 camp0|slide rain|leaf
Flying a plane|fly|fly|fly0 fly1|slide pop|cloud
Dinosaurs|dino|dino|dino0 dino1 dino2|peek rain|leaf
Rockets|space|space|space0 space1|rain pop|star
Fire trucks|fire|fire|fire0|slide rain|bit
Trains|train|train|train0|slide rain|cloud
Knights|knight|knight|knight0 dragon1|slide rain|spark
Robots|robot|robot|robot0 robot1|rain peek|bit
Monster trucks|monster|monster|monster0 monster1|slide rain|spark
Police helpers|police|police|police0|slide peek|bit
Soccer|soccer|soccer|soccer0 base0|slide pop|bit
Baseball|base|base|base0 soccer0|slide rain|bit
Fishing|fishing|fishing|fishing0 camp0|pop peek|bubble
Camping|camp|camp|camp0 treehouse1|rain pop|star
Submarine|deep|deep|deep0 sea0|pop slide|bubble
Ninjas|ninja|ninja|ninja0 ninja1|slide rain|leaf
Garbage trucks|trash|trash|trash0|rain slide|leaf
Farm tractors|farm|farm|farm0 horse0|rain peek|leaf
Safari|safari|safari|safari0 safari1|peek slide|leaf
Treasure cave|cave|cave|cave0 pirate1|rain pop|spark
St. George|george|george|george0|rain pop|spark
St. Sebastian|seb|seb|seb0|rain pop|leaf
Library|library|book|robot0 c2|rain peek|star
The Tortoise and the Hare|farm|flag|tort0 hare0|rain pop|leaf
The Crow and the Pitcher|horse|stone|crow0|rain pop|leaf
Poets|library|mail|robot1 knight0|rain pop|star
The first flag|town|unicorn|babyboy|rain pop|star
The big party|balloon|cupcake|babyboy dragon0|pop rain|bit`};
const TH = {}; for (const m in T) TH[m] = T[m].split('\n').map(x => { const [name, scene, item, h, g, amb] = x.split('|'); return {name, scene, item, heroes: h.split(' '), games: g.split(' '), amb, glass: /^(saints|kateri|guad|lucy|george|seb)$/.test(scene)}; });
const S = typeof module !== 'undefined' && module.exports ? require('./story.js') : root.KQS;
for (const m in S.GOALS) S.GOALS[m].forEach((g, i) => { TH[m][i].goal = g; TH[m][i].gv = 'g-' + m + '-' + i; if (g.item) TH[m][i].item = g.item; });
if (typeof module !== 'undefined' && module.exports) module.exports = TH; else root.KQT = TH;
})(typeof window === 'undefined' ? globalThis : window);
