// makes the list of every spoken line
const C=require('../docs/js/core.js'),T=require('../docs/js/themes.js');
const nm=c=>({';':'semi','.':'dot',' ':'space'}[c]||c),say=c=>({';':'semicolon','.':'dot',' ':'space bar',a:'/eɪ/'}[c]||(/\d/.test(c)?['zero','one','two','three','four','five','six','seven','eight','nine'][c]:c.toUpperCase()));
const F=['Left pinky','Left ring finger','Left tall finger','Left pointer finger','Thumb','Right pointer finger','Right tall finger','Right ring finger','Right pinky'];
const L={};for(const c of C.learned(33)){const w=say(c);L[nm(c)]=w+'!';L['find-'+nm(c)]='Find '+(c==' '?'the space bar':w)+'!';
 const row='asdfjkl; '.includes(c)?' on ':'gh'.includes(c)?', slide over to ':/\d/.test(c)?', way up to ':'qwertyuiop'.includes(c)?', reach up to ':', reach down to ';
 L['p-'+nm(c)]=c==' '?'Use your thumb. Press the long space bar!':`${F[C.FINGER[c]]}${row}${w}. Press ${w}!`}
const key=s=>'w-'+s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
C.LEVELS.forEach(l=>[...(l.w||[]),...(l.s||[])].forEach(w=>{L[key(w)]=/[.]$/.test(w)?w:w+'.'}));
for(const m in T)T[m].forEach(t=>L['t-'+t.name.toLowerCase().replace(/[^a-z]+/g,'-')]=t.name.replace('St. ','Saint ').replace('Therese','Terez').replace('Kateri','Kateree').replace('Guadalupe','Gwahdaloopay')+'!');
Object.assign(L,{'k-learn':'Meet your new keys! Press the glowing key.','k-row':'Press each key, one by one. Keep your hands at home.','k-rain':'Letter rain! Press each letter before it lands.','k-pop':'Pop each letter before it floats away!','k-slide':'Here they come! Press each letter to stop it.','k-peek':'Peekaboo! Press each letter before it hides.','k-cone':'Ice cream time! Press each letter before it falls.','k-race':'Race time! Type fast to win.','k-listen':'Listen close. Press the letter you hear!','k-word':'Type the word, one letter at a time.','k-sent':'Type the sentence. Tap the space bar between words.','k-tricky':'Let\'s practice your tricky keys!','k-shift':'Hold the shift key to make a big letter.',
 start:'Press any home key to start!',nextstep:'Ready for the next one?',leveldone:'You finished the level! A new one is open!',badge:'You won a new badge!',locked:'That one is locked. Finish the level before it first!',welcome:'Welcome to Key Quest! Pick a level to play.',who:'Who is playing?',fell:'Oh no, we missed one!',late:'Too slow! Try the next one.',lostrace:'The other one got there first!',wonrace:'You won the race!',
 great:'Great!',yes:'Yes!',cool:'Cool!',nice:'Nice one!',r0:'Not enough this time. Let\'s try again!',r1:'You did it! One star!',r2:'Great job! Two stars!',r3:'Amazing! Three stars!',freeopen:'Free play is open!'});
require('fs').writeFileSync(process.argv[2],JSON.stringify(L,null,0));console.log(Object.keys(L).length);
