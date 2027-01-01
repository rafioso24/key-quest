# brighter voices: pitch up, more swing.  python lift.py inDir outDir semitones range part parts
import parselmouth,sys,os,glob,subprocess,numpy as np
from parselmouth.praat import call
i,o,st,rg,pt,pn=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
os.makedirs(o,exist_ok=True);bad=0
for f in sorted(glob.glob(i+'/*.mp3'))[pt::pn]:
    k=os.path.basename(f);d=f'{o}/{k}'
    if os.path.exists(d):continue
    w=f'/tmp/lv-{os.getpid()}.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',f,w],check=True)
    try:
        s=parselmouth.Sound(w);m=call(s,'To Manipulation',.01,75,600);t=call(m,'Extract pitch tier');n=call(t,'Get number of points')
        if n>1:
            p=[(call(t,'Get time from index',j),call(t,'Get value at index',j)) for j in range(1,n+1)];md=np.median([v for _,v in p]);q=call('Create PitchTier','p',0,s.duration)
            for a,v in p:
                x=max(-9,min(9,12*np.log2(v/md)))*rg+st;call(q,'Add point',a,md*2**(x/12))
            call([m,q],'Replace pitch tier');call(m,'Get resynthesis (overlap-add)').save(w,'WAV')
    except Exception as e:bad+=1;print('plain',k,e)
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ar','24000','-b:a','32k',d+'.t.mp3'],check=True);os.rename(d+'.t.mp3',d)
print('END',i,pt,'bad',bad)
