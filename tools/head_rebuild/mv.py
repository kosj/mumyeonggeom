# mv.py <id> <out> <cx,cy,cz> <half> <yaw,…> [json] [webp] [clay]: 묶인 자세를 텍스처/찰흙으로 그린다
import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys,json,base64,numpy as np
from numba import njit
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
def load(p):
    d=json.load(open(p)); g=lambda t,k:np.frombuffer(base64.b64decode(d[k]),t).copy(); mn,mx=np.array(d['min']),np.array(d['max'])
    return d,dict(P=g('<u2','pos').reshape(-1,3)/65535*(mx-mn)+mn,UV=g('<u2','uv').reshape(-1,2)/65535,JO=g('u1','jo').reshape(-1,4),WE=g('u1','we').reshape(-1,4),N=g('i1','nor').reshape(-1,3)/127.,CL=g('u1','cloth').reshape(-1,3),I=g('<u4' if d['idx32'] else '<u2','idx').reshape(-1,3).astype(np.int64))
@njit
def rast(X,Y,Z,F,UV,Nn,T,im,zb,W,clay):
    th,tw=T.shape[0],T.shape[1]
    for t in range(len(F)):
        a,b,c=F[t]; ar=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
        if ar==0: continue
        back=ar>0
        x0=max(0,int(min(X[a],X[b],X[c]))); x1=min(W-1,int(max(X[a],X[b],X[c]))+1); y0=max(0,int(min(Y[a],Y[b],Y[c]))); y1=min(W-1,int(max(Y[a],Y[b],Y[c]))+1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                p=((X[b]-x)*(Y[c]-y)-(X[c]-x)*(Y[b]-y))/ar; q=((X[c]-x)*(Y[a]-y)-(X[a]-x)*(Y[c]-y))/ar; r=1-p-q
                if p<0 or q<0 or r<0: continue
                z=p*Z[a]+q*Z[b]+r*Z[c]
                if z<=zb[y,x]: continue
                zb[y,x]=z
                n=p*Nn[a]+q*Nn[b]+r*Nn[c]; n=n/(np.sqrt((n*n).sum())+1e-9); l=max(0.,n[0]*-.4+n[1]*.6+n[2]*.7)
                if back: im[y,x]=np.array([255.,60.,200.])*.6; continue
                if clay: 
                    for k in range(3): im[y,x,k]=60+170*l
                    continue
                u=p*UV[a,0]+q*UV[b,0]+r*UV[c,0]; v=p*UV[a,1]+q*UV[b,1]+r*UV[c,1]; g=T[min(th-1,int(v*th)),min(tw-1,int(u*tw))]; l=.55+.55*l
                for k in range(3): im[y,x,k]=min(255.,g[k]*l)
def shot(m,T,c,half,yaw,W=900,clay=False,pit=0.):
    cy,sy,cp,sp=np.cos(yaw),np.sin(yaw),np.cos(pit),np.sin(pit); M=np.array([[1,0,0],[0,cp,-sp],[0,sp,cp]])@np.array([[cy,0,-sy],[0,1,0],[sy,0,cy]]); q=(m['P']-np.array(c))@M.T; n=m['N']@M.T; im=np.full((W,W,3),110.); zb=np.full((W,W),-1e9)
    F=m['I']; s=np.abs(q[F].mean(1)[:,:2]).max(1)<half*1.15; rast((q[:,0]/half*.5+.5)*W,(.5-q[:,1]/half*.5)*W,q[:,2],F[s],m['UV'],n,T,im,zb,W,clay); return im.astype(np.uint8)
if __name__=='__main__':
    a=sys.argv; i=a[1]; d,m=load(a[6] if len(a)>6 and a[6]!='-' else R+f'battle-src/b3d_src/{i}.json'); T=np.asarray(Image.open(a[7] if len(a)>7 and a[7]!='-' else R+f'b3d/{i}.webp').convert('RGB')); c=list(map(float,a[3].split(','))); r=[shot(m,T,c,float(a[4]),float(y),clay='clay' in a) for y in a[5].split(',')]
    Image.fromarray(np.hstack(r)).save(a[2],quality=90)
