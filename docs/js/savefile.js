// a save file the game keeps up to date by itself. Works in Chrome and Edge on a computer; other browsers use the save and load buttons
(function(){
const DB='keyquest.file',F=window.KQF={ok:()=>'showSaveFilePicker'in window&&window.self===window.top,h:null,on:false,name:''};
const db=()=>new Promise((r,j)=>{const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
const store=async(mode,f)=>{const d=await db();return new Promise((r,j)=>{const t=d.transaction('f',mode),q=f(t.objectStore('f'));t.oncomplete=()=>{d.close();r(q?.result)};t.onerror=()=>{d.close();j(t.error)}})};
const use=async h=>{F.h=h;F.name=h.name;F.on=true;await store('readwrite',s=>s.put(h,'h')).catch(()=>{})};
const types=[{description:'JSON',accept:{'application/json':['.json']}}];
// was a file picked before? 'ready' = can use it now, 'ask' = needs one click first
F.find=async()=>{if(!F.ok())return'no';try{const h=await store('readonly',s=>s.get('h'));if(!h)return'none';F.h=h;F.name=h.name;const p=await h.queryPermission({mode:'readwrite'});F.on=p=='granted';return F.on?'ready':'ask'}catch(e){return'none'}};
F.allow=async()=>{const p=await F.h.requestPermission({mode:'readwrite'});return F.on=p=='granted'};
F.make=async()=>{const h=await showSaveFilePicker({suggestedName:'letras-viajeras.json',types});await use(h)};
F.open=async()=>{const[h]=await showOpenFilePicker({types});if(await h.requestPermission({mode:'readwrite'})!='granted')throw new Error('no');await use(h)};
F.forget=async()=>{F.h=null;F.on=false;F.name='';await store('readwrite',s=>s.delete('h')).catch(()=>{})};
F.read=async()=>{const t=await(await F.h.getFile()).text();if(!t.trim())return null;const o=JSON.parse(t);if(!o||!Array.isArray(o.players))throw new Error('not a save file');return o};
// one write at a time, and only the newest waiting
let busy=null,wait=null;F.write=t=>{if(!F.on)return Promise.resolve(false);wait=t;return busy=busy||(async()=>{try{while(wait!=null){const x=wait;wait=null;const w=await F.h.createWritable();await w.write(x);await w.close();F.at=Date.now()}return true}catch(e){F.on=false;return false}finally{busy=null}})()};
})();
