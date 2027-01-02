# records every note the game's band needs from a free soundfont (MuseScore General, MIT license).  python3 src/snd/make.py OUTDIR [names]
# needs: apt-get install fluidsynth musescore-general-soundfont, and ffmpeg
import sys,os,struct,subprocess,base64,json,wave,array,math
from concurrent.futures import ProcessPoolExecutor
SF='/usr/share/sounds/sf3/MuseScore_General_Full.sf3';OUT=sys.argv[1]
HERE=os.path.dirname(os.path.abspath(__file__));TMP='/tmp/kqsnd';os.makedirs(TMP,exist_ok=True);os.makedirs(OUT,exist_ok=True)
# name: bank, program, lowest, highest, step, seconds, loudness of the key press
I=dict(piano=(0,0,36,96,5,2.6,88),harpsi=(0,6,48,88,5,1.8,90),celesta=(0,8,60,100,5,1.6,90),glock=(0,9,72,103,5,1.6,80),musicbox=(0,10,60,96,5,1.8,90),
 organ=(0,19,48,86,5,2.6,80),accordion=(8,21,52,88,4,2.2,90),harmonica=(0,22,60,91,4,2.4,90),
 nylon=(0,24,43,86,4,2.2,92),steel=(0,25,43,86,4,2.2,92),mandolin=(16,25,55,88,4,1.5,95),banjo=(0,105,48,86,4,1.3,95),uke=(8,24,55,81,4,1.3,95),
 bass=(0,32,28,57,4,1.6,98),tuba=(0,58,28,58,4,1.3,98),contra=(50,49,28,55,5,2.2,90),
 violin=(0,40,55,98,4,2.6,90),fiddle=(0,110,55,93,4,2.0,95),cello=(0,42,40,72,4,2.6,90),strings=(0,49,43,91,5,2.8,86),pizz=(0,45,43,91,5,.9,98),harp=(0,46,43,96,5,2.0,92),
 trumpet=(0,56,54,89,4,2.2,98),horn=(0,60,45,77,4,2.4,96),trombone=(0,57,40,70,4,2.0,98),brass=(0,61,48,84,4,2.0,98),sax=(0,66,46,77,4,2.2,96),
 clarinet=(0,71,50,91,4,2.2,92),flute=(0,73,60,98,4,2.4,90),piccolo=(0,72,74,103,4,1.6,88),oboe=(0,68,58,89,4,2.2,90),bassoon=(0,70,36,67,4,1.8,92),whistle=(0,78,67,98,4,1.8,80),
 marimba=(0,12,48,88,5,1.0,95),choir=(0,52,48,84,4,2.8,92),timpani=(0,47,38,55,4,1.6,92))
# single hits: bank, program, key, seconds, loudness
D=dict(kick=(128,0,36,.5,105),snare=(128,0,38,.45,92),rim=(128,0,37,.3,95),brush=(128,40,38,.4,100),brushes=(128,40,40,.5,90),hat=(128,0,42,.25,80),ride=(128,32,51,1.2,80),crash=(128,0,49,1.8,90),
 tamb=(128,0,54,.4,90),shaker=(128,0,70,.25,95),cabasa=(128,0,69,.3,90),claves=(128,0,75,.35,90),bongoh=(128,0,60,.4,92),bongol=(128,0,61,.45,92),congah=(128,0,62,.4,92),congao=(128,0,63,.5,95),congal=(128,0,64,.5,95),
 guiro=(128,0,73,.3,90),guirol=(128,0,74,.6,90),cowbell=(128,0,56,.4,75),clap=(128,0,39,.35,90),wood=(128,0,76,.3,90),tri=(128,0,81,1.2,70),
 cast=(8,115,60,.35,100),mbass=(8,116,48,1.1,100),msnare=(128,56,60,.45,100),msoft=(128,56,60,.35,62),cymbal=(128,48,57,1.8,90))
def vl(n):
  b=[n&127];n>>=7
  while n:b.insert(0,n&127|128);n>>=7
  return bytes(b)
def render(name,bank,prog,hits,gap):
  # 480 ticks = half a second
  ch=9 if bank==128 else 0;ev=b''.join([b'\0'+bytes([0xB0|ch,0,0 if bank==128 else bank]),b'\0'+bytes([0xC0|ch,prog]),b'\0'+bytes([0xB0|ch,91,0]),b'\0'+bytes([0xB0|ch,93,0])])
  first=480
  for key,vel,sec in hits:
    on=int(sec*960);ev+=vl(first)+bytes([0x90|ch,key,vel])+vl(on)+bytes([0x80|ch,key,0]);first=int(gap*960)-on
  ev+=vl(960)+b'\xff\x2f\0';m=f'{TMP}/{name}.mid';w=f'{TMP}/{name}.wav'
  open(m,'wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(ev))+ev)
  subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','.7','-r','44100','-F',w,SF,m],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  with wave.open(w) as f:a=array.array('h',f.readframes(f.getnframes()));c=f.getnchannels()
  return array.array('h',[(a[i]+a[i+1])//2 for i in range(0,len(a),2)]) if c==2 else a
def cut(a,i,gap,sec,key):
  s=int((.5+i*gap)*44100);x=list(a[s:s+int(sec*44100)])
  # skip silence before the sound starts
  pk=max(map(abs,x)) or 1;b=next((j for j,v in enumerate(x) if abs(v)>pk*.02),0);x=x[max(0,b-40):]
  n=len(x);fd=int(min(.3,sec*.25)*44100)
  for j in range(fd):x[n-1-j]=int(x[n-1-j]*(j/fd))
  return x
def mp3(x,name,k,g):
  p=f'{TMP}/{name}-{k}.wav'
  with wave.open(p,'w') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(44100);f.writeframes(array.array('h',[max(-32767,min(32767,int(v*g))) for v in x]).tobytes())
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-b:a','56k',p[:-3]+'mp3'],check=True);return base64.b64encode(open(p[:-3]+'mp3','rb').read()).decode()
def rms(x):n=min(len(x),int(.5*44100));return math.sqrt(sum(v*v for v in x[:n])/n) or 1
def one(name):
  if name in I:
    b,p,lo,hi,st,sec,vel=I[name];keys=list(range(lo,hi+1,st));gap=sec+1.2;a=render(name,b,p,[(k,vel,sec) for k in keys],gap);xs=[cut(a,i,gap,sec,k) for i,k in enumerate(keys)]
    # the same loudness for every instrument and every note
    return name,{k:mp3(x,name,k,min(3600/rms(x),30000/max(map(abs,x)))) for k,x in zip(keys,xs)}
  b,p,k,sec,vel=D[name];a=render(name,b,p,[(k,vel,sec*.6)],sec+1.2);x=cut(a,0,sec+1.2,sec,k);m=max(map(abs,x))
  if not m:print('silent:',name);return name,{}
  return name,{0:mp3(x,name,0,min(6,20000/m))}
want=sys.argv[2:] or [*I,*D]
w=lambda f,o:open(f'{OUT}/{f}.js','w').write('(window.KQSND=window.KQSND||{},Object.assign(KQSND,'+json.dumps(o,separators=(',',':')).replace('","','",\n"').replace('},"','},\n"')+'));\n')
def go(n):
  r=one(n)[1]
  if n in I:w(n,{n:r})
  return n,r
if __name__=='__main__':
  with ProcessPoolExecutor(4) as ex:R=dict(ex.map(go,want))
  if all(n in want for n in D):w('drums',{n:R[n] for n in D})
