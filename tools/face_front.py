"""앞에서 본 얼굴(묶인 자세, 직교 투영, 빛 없음)을 펴 그린다 → 표정 덧그림의 밑판. 상자 = 머리뼈 기준 x±W, y -D..+U"""
import json,base64,sys,numpy as np
from PIL import Image
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; S=sys.argv[1].rstrip('/')+'/'
W=.036; LO={'mj':-.018,'bh':-.0115,'ng':.019,'mask':.006}   # 아래 끝(머리뼈에서)
N=768
def load(m):
    d=json.load(open(R+f'battle-src/b3d_src/{m}.json')); a=lambda k,t:np.frombuffer(base64.b64decode(d[k]),t)
    P=a('pos',np.uint16).reshape(-1,3)/65535; mn,mx=np.array(d['min']),np.array(d['max']); P=mn+P*(mx-mn)
    uv=a('uv',np.uint16).reshape(-1,2)/65535; I=a('idx',np.uint32 if d.get('idx32') else np.uint16).reshape(-1,3)
    ib=np.array(d['ibm']).reshape(-1,4,4).transpose(0,2,1); h=np.linalg.inv(ib[d['names'].index('Head')])[:3,3]
    return P,uv,I,h
def front(m,n=N):
    P,uv,I,h=load(m); x0,y0=h[0]-W,h[1]+LO[m]; T=np.asarray(Image.open(R+f'b3d/{m}.webp').convert('RGB')).astype(np.float32); th,tw=T.shape[:2]
    X=(P[:,0]-x0)/(2*W)*n; Y=(1-(P[:,1]-y0)/(2*W))*n; Z=P[:,2]
    Zb=np.full((n,n),-9.); U=np.zeros((n,n,2)); 
    t=I; bx0=X[t].min(1);bx1=X[t].max(1);by0=Y[t].min(1);by1=Y[t].max(1); ok=(bx1>0)&(bx0<n)&(by1>0)&(by0<n)&(Z[t].max(1)>h[2]-.02)
    for a,b,c in t[ok]:
        xa,ya,xb,yb,xc,yc=X[a],Y[a],X[b],Y[b],X[c],Y[c]; ar=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya)
        if ar>=-1e-9: continue    # 화면 y 뒤집힘: 앞면은 음수
        i0,i1=max(0,int(min(xa,xb,xc))),min(n-1,int(max(xa,xb,xc))+1); j0,j1=max(0,int(min(ya,yb,yc))),min(n-1,int(max(ya,yb,yc))+1)
        if i1<i0 or j1<j0: continue
        gx,gy=np.meshgrid(np.arange(i0,i1+1)+.5,np.arange(j0,j1+1)+.5); w1=((gx-xa)*(yc-ya)-(xc-xa)*(gy-ya))/ar; w2=((xb-xa)*(gy-ya)-(gx-xa)*(yb-ya))/ar; w0=1-w1-w2
        q=(w0>=-1e-4)&(w1>=-1e-4)&(w2>=-1e-4); z=w0*Z[a]+w1*Z[b]+w2*Z[c]; zb=Zb[j0:j1+1,i0:i1+1]; q&=z>zb
        zb[q]=z[q]; u=w0[...,None]*uv[a]+w1[...,None]*uv[b]+w2[...,None]*uv[c]; U[j0:j1+1,i0:i1+1][q]=u[q]
    x=np.clip(U[...,0]*tw-.5,0,tw-1.001); y=np.clip(U[...,1]*th-.5,0,th-1.001); xi,yi=x.astype(int),y.astype(int); fx,fy=(x-xi)[...,None],(y-yi)[...,None]
    C=(T[yi,xi]*(1-fx)+T[yi,xi+1]*fx)*(1-fy)+(T[yi+1,xi]*(1-fx)+T[yi+1,xi+1]*fx)*fy; C[Zb<-5]=(139,144,150)
    return C.astype(np.uint8),Zb,U,(x0,y0,h)
if __name__=='__main__':
    ims=[]
    for m in ['mj','bh','ng','mask']:
        C,Z,U,b=front(m); Image.fromarray(C).save(S+m+'.png'); np.savez(S+m+'.npz',z=Z,uv=U); print(m,b); ims.append(C)
    A=np.vstack([np.hstack(ims[:2]),np.hstack(ims[2:])]); Image.fromarray(A).save(S+'sheet0.png'); Image.fromarray(A).resize((1280,1280)).save(S+'sheet0.jpg',quality=88)
