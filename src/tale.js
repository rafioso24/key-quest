// makes docs/js/tale.js, the story pages of every stop, from src/story-lines.json.  node src/tale.js
const fs=require('fs'),d=require('./story-lines.json'),D={door1:0,door2:1,door3:2,door4:3,door5:4,door6a:5,door6b:6,door6c:7,door7a:8,door7b:9,door7c:10,door8a:11,door8c:12,door8b:13},st={};
for(const s of d.stops){const m=/^level(\d+)/.exec(s.at),id=m?(s.mode=='both'?'l':s.mode[0]+'l')+m[1]:'door'+D[s.at];if(/undefined/.test(id))throw id;st[id]={h:s.hook,w:s.win}}
fs.writeFileSync(__dirname+'/../docs/js/tale.js',`// made by src/tale.js: why each stop matters (h) and how it ends (w), in Spanish and English. Plus the pages around them
(function (root) {
const PAGES = ${JSON.stringify(d.pages)};
const ST = {
${Object.entries(st).map(([k,v])=>`${k}: ${JSON.stringify(v)}`).join(',\n')}};
const of = (mode, i) => ST['l' + (i + 1)] ? 'l' + (i + 1) : mode[0] + 'l' + (i + 1);
const api = {PAGES, ST, of};
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KQY = api;
})(typeof window === 'undefined' ? globalThis : window);
`);console.log(Object.keys(st).length);
