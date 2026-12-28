import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from skinmap import *
from scipy import ndimage as nd
import scipy.sparse.linalg as sl
NY,NT,DY,DT,T0=340,480,.0005,np.radians(.5),-np.radians(120)
def fill(z,known,prior,lam):   # |Δz|² + λ|z-prior|² 를 줄여 모르는 칸을 매끈하게 채운다(4칸 간격)
    H,W=z.shape; n=H*W; I=np.arange(n).reshape(H,W); e=np.ones(n)
    D=lambda m:sp.diags([1,-2,1],[-1,0,1],shape=(m,m)).tolil()
    Dy,Dx=D(H),D(W); Dy[0,:]=0; Dy[-1,:]=0; Dx[0,:]=0; Dx[-1,:]=0; L=sp.kron(Dy.tocsr(),sp.eye(W))*1.0+sp.kron(sp.eye(H),Dx.tocsr()); Dxy=None
    A=L.T@L+sp.diags(lam.ravel())+sp.diags(np.where(known.ravel(),1e4,1e-7)); b=lam.ravel()*prior.ravel()+np.where(known.ravel(),1e4*z.ravel(),0); return sl.spsolve(A.tocsc(),b).reshape(H,W)
def surface(k,verbose=1):
    d,m,T,h,c,sk,sf,hr,ot=maps(k); y=np.arange(NY)*DY-.05   # 머리뼈에서 높이
    v=sk>0
    if k=='mask':   # 두건 속 얼굴: 살과 복면을 함께. 두건 안쪽(반지름이 확 커지는 곳)은 뺀다
        a=np.maximum(np.maximum(sk,ot),hr); th=np.degrees(T0+np.arange(NT)*DT); op=np.zeros_like(v)
        for i in range(NY):
            yy=y[i]; w=np.interp(yy,[-.062,-.045,-.025,.0,.02,.045,.075],[40,62,62,52,44,30,6]) ; op[i]=(np.abs(th)<w)
        v=op&(a>0)&(y[:,None]>-.03)&(y[:,None]<.062); sk=np.where(v,a,sk)
        med=nd.median_filter(np.where(v,sk,0),41); v&=np.abs(sk-med)<.006
    lb,n=nd.label(nd.binary_opening(v,np.ones((3,3)))); s=nd.sum(np.ones_like(lb),lb,range(1,n+1)); v=lb==1+np.argmax(s); v=nd.binary_erosion(v,np.ones((3,3)),iterations=2)
    ub=np.where(hr>0,hr,9.); ub=nd.minimum_filter(ub,(7,7)); q=4; K=nd.minimum_filter(v.astype(np.uint8),3)[::q,::q]>0; Z=nd.gaussian_filter(np.where(v,sk,0),1.2)/np.maximum(nd.gaussian_filter(v.astype(float),1.2),1e-6); z=Z[::q,::q]; u=ub[::q,::q]
    # 머리카락 밑의 짐작: 머리카락 안쪽. 아래로는 목을 그대로 내린다
    near=nd.distance_transform_edt(~K,return_indices=True); base=z[near[1][0],near[1][1]]; pr=np.minimum(base,u-.0045); lam=np.where(K,0,2e-5*np.clip(near[0]/6,0,3)); r=fill(np.where(K,z,0),K,pr,lam)
    for _ in range(3): bad=(~K)&(r>u-.0016); r=fill(np.where(K,z,np.where(bad,u-.0028,0)),K|bad,pr,lam)
    r=np.where(K,r,np.minimum(r,u-.0016)); R0=nd.zoom(r,(NY/r.shape[0],NT/r.shape[1]),order=1); R0=cv2.resize(r.astype(np.float32),(NT,NY),interpolation=cv2.INTER_CUBIC) if 0 else R0
    w=nd.gaussian_filter(nd.binary_erosion(v,iterations=3).astype(float),2.5); return d,m,T,h,c,v,(Z*w+R0*(1-w)),ub,y
if __name__=='__main__':
    import cv2; o=[]
    for k in sys.argv[1:]:
        d,m,T,h,c,v,R_,ub,y=surface(k); print(k,R_.min().round(3),R_.max().round(3)); g=((R_-.015)/.08*255).clip(0,255); gx=np.gradient(R_,axis=1)/.0009; gy=np.gradient(R_,axis=0)/.0005; sh=(150+75*(-gx*.5-gy*.8)).clip(0,255); o.append(np.hstack([g[::-1],sh[::-1],(v*200.)[::-1]]))
    Image.fromarray(np.vstack(o).astype(np.uint8)).save(WORK+'cc.png')
