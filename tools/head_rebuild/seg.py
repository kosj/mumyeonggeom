import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from mv import *
from scipy.spatial import cKDTree
import scipy.sparse as sp, scipy.sparse.csgraph as cg
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
def headpos(d): return np.linalg.inv(np.array(d['ibm']).reshape(-1,4,4).transpose(0,2,1)[d['names'].index('Head')])[:3,3]
def prep(k):
    d,m=load(WORK+f'mesh/orig_{k}.json'); T=np.asarray(Image.open(WORK+f'mesh/orig_{k}.webp').convert('RGB')); h=headpos(d); nm=d['names']
    P,F,UV=m['P'],m['I'],m['UV']; Wh=sum(np.where(m['JO']==nm.index(n),m['WE'],0).sum(1) for n in ('Head','Neck'))/255.
    hs=(Wh>.5)&(P[:,1]>h[1]-.05); f=np.where(hs[F].all(1))[0]
    # 면마다 텍스처 색: 가운데와 여러 점의 중앙값
    B=np.array([[1,1,1],[4,1,1],[1,4,1],[1,1,4],[2,2,1],[1,2,2],[2,1,2]],float); B/=B.sum(1,keepdims=True); q=np.einsum('bk,fkc->fbc',B,UV[F[f]]); th=T.shape[0]; c=T[(q[...,1]*th).astype(int).clip(0,th-1),(q[...,0]*th).astype(int).clip(0,th-1)].astype(float); col=np.median(c,1)
    return d,m,T,h,f,col
def cls(col,k):
    L=col@[.3,.59,.11]; w=col[:,0]-col[:,2]; return np.where((L>(92 if k!='ng' else 80))&(w>12),1,np.where(L<78,2,3))   # 1 살, 2 머리, 3 그 밖
if __name__=='__main__':
    out=[]
    for k in sys.argv[1:]:
        d,m,T,h,f,col=prep(k); c=cls(col,k); print(k,len(f),np.bincount(c)); F=m['I']; PAL=np.array([[60,60,60],[240,190,150],[40,60,200],[60,220,90]],np.uint8)
        # 면마다 한 색으로 칠해 본다
        nf=len(F); P2=m['P'][F].reshape(-1,3); N2=m['N'][F].reshape(-1,3); cc=np.zeros(nf,int); cc[f]=c; UV2=np.repeat((cc+.5)/4,3)[:,None]*[1,0]+[0,.5]; T2=PAL[None,:,:].repeat(4,0); m2=dict(P=P2,N=N2,UV=UV2,I=np.arange(nf*3).reshape(-1,3))
        out.append(np.hstack([shot(m2,T2,(0,h[1]+.035,0),.10,y,W=800) for y in (0,.8,-.8)]))
    Image.fromarray(np.vstack(out)).save(WORK+'cc.jpg',quality=88)
