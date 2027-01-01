// Records game lines with the Kokoro voice model (Apache 2.0). node say.js lines.json outDir voice
const fs=require('fs'),ort=require('onnxruntime-node'),{execFileSync}=require('child_process');
const vocab=JSON.parse(fs.readFileSync(process.env.VOCAB)).vocab;
(async()=>{const{phonemize}=await import('phonemizer');const[,,lf,out,voice]=process.argv;
const L=JSON.parse(fs.readFileSync(lf));fs.mkdirSync(out,{recursive:true});
const v=new Float32Array(new Uint8Array(fs.readFileSync(__dirname+'/../w/x_kokoro-js-1.2.1/package/voices/'+voice+'.bin')).buffer);
const s=await ort.InferenceSession.create(__dirname+'/../model.onnx',{intraOpNumThreads:1});
const ph=async t=>{let r='';for(const p of t.split(/(\/[^\/]+\/|\s*[;:,.!?]+\s*)/)){if(!p)continue;if(/^\s*[;:,.!?]/.test(p))r+=p.trim()+' ';else r+=(p.match(/^\/.*\/$/)?' '+p.slice(1,-1):(await phonemize(p,'en-us')).join(' '))}
 return r.replace(/ʲ/g,'j').replace(/r/g,'ɹ').replace(/x/g,'k').replace(/ɬ/g,'l').trim()};
for(const[k,t]of Object.entries(L)){const[text,sp=.88]=[].concat(t);const p=await ph(text);const ids=[...p].map(c=>vocab[c]).filter(x=>x!=null);const n=Math.min(ids.length,509);
 const r=await s.run({input_ids:new ort.Tensor('int64',BigInt64Array.from([0,...ids,0].map(BigInt)),[1,ids.length+2]),style:new ort.Tensor('float32',v.slice(n*256,n*256+256),[1,256]),speed:new ort.Tensor('float32',[sp],[1])});
 const a=Object.values(r)[0].data;const f=`${out}/${k}`;fs.writeFileSync(f+'.raw',Buffer.from(a.buffer,a.byteOffset,a.byteLength));
 execFileSync('ffmpeg',['-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i',f+'.raw','-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,loudnorm=I=-16:TP=-1.5','-ar','24000','-b:a','32k',f+'.mp3']);fs.unlinkSync(f+'.raw');console.log(voice,k,(a.length/24000).toFixed(2),p)}})();
