"""Turns a one-voice ABC tune in this folder into the game's note list.   python3 -I src/tunes/abc.py file.abc
The file carries %% lines of our own: %song name | by | ms a step | steps a bar | steps an eighth note | chord length | band
Repeats are played out, dots (> <), ties, key signatures and accidentals are read. Chords come from a %chords line, or are
picked from the key (I, IV, V, ii, vi) to fit the notes of each part."""
import re,sys
from fractions import Fraction as F
NN='C C# D D# E F F# G G# A A# B'.split()
SHARP={'C':0,'G':1,'D':2,'A':3,'E':4,'F':-1,'Am':0,'Em':1,'Dm':-1,'Bb':-2}
def parse(txt):
    h={};body=[]
    for l in txt.splitlines():
        m=re.match(r'([A-Za-z]):(.*)',l)
        if m and m[1] in 'XTSZBMLKRNCOGP':h.setdefault(m[1],m[2].strip())
        elif l.startswith('%'):
            m=re.match(r'%(\w+)\s+(.*)',l)
            if m:h['%'+m[1]]=m[2].strip()
        else:body.append(re.sub(r'%.*','',l).replace('\\',''))
    return h,' '.join(body)
def notes(h,b):
    L=F(h.get('L','1/8'));n=SHARP[h['K']];sig={c:1 for c in 'FCGDAEB'[:max(0,n)]};sig.update({c:-1 for c in 'BEADGCF'[:max(0,-n)]})
    b=re.sub(r'"[^"]*"','',b);b=re.sub(r'\{[^}]*\}','',b);b=re.sub(r'\.(?=[A-Ga-gz^_=])','',b);b=re.sub(r'[uvkT~](?=[\^_=]?[A-Ga-g(])','',b)
    R=re.finditer(r'(\|\]|\|\||\|:|:\||::|\||\[[12])|\((\d)|([\^_=]*[A-Ga-gz][,\']*)(\d*/*\d*)|([<>])|(-)',b)
    out=[];start=0;acc={};brk=None;tie=False;trip=0;skip=False;first=None
    for m in R:
        bar,tr,p,l,br,ti=m.groups()
        if bar:
            acc={}
            if bar in(':|','::') and not skip:
                part=out[start:] ;out+= part if first is None else out[start:first];
                if first is not None:first=None
                start=len(out)
            elif bar in(':|','::'):start=len(out)
            if bar in('|:','||','|]'):start=len(out);first=None
            if bar=='[1':first=len(out)
            skip=False
        elif tr:trip=int(tr)
        elif br:
            a=out[-1];k=F(3,2) if br=='>' else F(1,2);out[-1]=(a[0],a[1]*k);brk=2-k
        elif ti:tie=True
        elif p:
            k=re.match(r'(\d*)(/*)(\d*)',l);d=F(int(k[1] or 1));
            if k[2]:d/=int(k[3]) if k[3] else 2**len(k[2])
            d*=L*8
            if brk:d*=brk;brk=None
            if trip:d*=F(2,3);trip-=1
            a,c,o=re.match(r'([\^_=]*)([A-Ga-gz])([,\']*)',p).groups()
            if c=='z':x=None
            else:
                u=c.upper();oc=5 if c.islower() else 4;oc+=o.count("'")-o.count(',')
                if a:acc[(u,oc)]={'^':1,'_':-1,'=':0}[a[0]]
                s=acc.get((u,oc),sig.get(u,0));x=12*(oc+1)+NN.index(u)+s
            if tie and out and out[-1][0]==x:out[-1]=(x,out[-1][1]+d)
            else:out.append((x,d))
            tie=False
    return out
def convert(txt):
    h,b=parse(txt);name,by,ms,bar,g,slot,band=[x.strip() for x in h['%song'].split('|')];bar=int(bar);g=F(g);slot=int(slot)or bar
    N=[(x,d*g) for x,d in notes(h,b)];assert all(d.denominator==1 for x,d in N),[str(d) for x,d in N if d.denominator>1]
    pick=int(h.get('%pick',0));sh=int(h.get('%shift',0))
    # lengths after repeats: close the last bar so it loops
    tot=sum(d for x,d in N);r=(-tot)%bar
    if r:N.append((None,r))
    bars=[];cur=[];left=pick or bar;st=[]
    for x,d in N:
        d=int(d);f=True
        while d:
            t=min(d,left);st+=[x if f else 'h']+['h']*(t-1);nm='.' if x is None else NN[(x+sh)%12]+str((x+sh)//12-1)
            if not f:nm='.' # still ringing from the bar before
            cur.append((nm,t));f=False;d-=t;left-=t
            if not left:bars.append(cur);cur=[];left=bar
    assert not cur or sum(t for _,t in cur)+pick==bar,(name,cur)
    if cur:bars.append(cur)
    m=' | '.join(' '.join(n+(f'/{t}' if t>1 else '') for n,t in q) for q in bars)
    if '%chords' in h:c=h['%chords']
    else:
        k=h['K'];mi=k.endswith('m');r=(NN.index({'Bb':'A#'}.get(k,k.rstrip('m')))+sh)%12;S=[]
        C=[(0,3.2),(7,2.6),(5,2.2),(2,1.2),(9,1.2)] if not mi else [(0,3.2),(7,2.6),(5,2),(10,1.6),(3,1.4)]
        TR={(0,4,7):0}
        seq=[];x=None
        for s in st:
            if s!='h':x=s
            seq.append(x)
        M=seq[pick:]
        for i in range(0,len(seq),slot):
            w=[0]*12
            for j in range(slot):
                y=(M[i+j] if i+j<len(M) else None)
                if y is not None:w[(y+sh-r)%12]+=2.2 if j==0 else 1.4 if j%2==0 else 1
            best=None
            for c,bias in C:
                third=(3 if (c in(2,9)) != mi and not(mi and c==7) else 4) if not mi else {0:3,7:4,5:3,10:4,3:4}[c]
                v=sum(w[(c+q)%12] for q in(0,third,7))+ (.6*w[(c+10)%12] if c==7 else 0)+bias
                if best is None or v>best[0]:best=(v,c)
            if i==0 and w[0]+w[4]+w[3]+w[7]>=sum(w)*.5:best=(0,0)
            S.append(best[1])
        n=-(-(len(seq)-pick)//slot);S=S[:n]
        c=' '.join(NN[(r+x)%12] for x in S)
    return name,by,int(ms),bar,pick,m,c,0 if slot==bar else slot,band
if __name__=='__main__':
    for f in sys.argv[1:]:
        q=convert(open(f,encoding='utf8').read());print("song(%s,%s,%d,%d,%d,%s,%s,%d,%s);"%(repr(q[0]),repr(q[1]),*q[2:5],repr(q[5]),repr(q[6]),q[7],repr(q[8])))
