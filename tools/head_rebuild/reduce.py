# reduce.py <id> <살 면수> <머리 면수>: 고해상도 머리를 살/나머지로 나눠 Blender 로 줄인다. 법선은 원래 면에서 옮긴다 → hd/<id>_lo.npz
import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys; sys.path.insert(0,WORK+'blender'); sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, time; from hdload import glb; import scipy.sparse as sp, scipy.sparse.csgraph as cg; from scipy.spatial import cKDTree
S=WORK+'hd/'; k,ns,nh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); t0=time.time(); m,T=glb(S+k+'_hd.glb'); P,F,UV,N=m['P'],m['I'],m['UV'],m['N']; th=T.shape[0]
uq,wid=np.unique(np.round(P,6),axis=0,return_inverse=True); wid=wid.ravel(); W=wid[F]; nw=len(uq)
c=T[(UV[:,1]*th).astype(int).clip(0,th-1),(UV[:,0]*th).astype(int).clip(0,th-1)].astype(float); L=c@[.3,.59,.11]; warm=c[:,0]-c[:,2]; s=((L>112)&(warm>12)&(c[:,1]-c[:,2]>-6)).astype(float)
if k=='ng': s=((L>88)&(warm>38)&(c[:,1]-c[:,2]>4)).astype(float)
# 색을 이웃과 고르게 해 눈·입술·점은 살로, 가닥에 비친 살빛은 머리로
q=np.zeros(nw); n=np.zeros(nw); np.add.at(q,wid,s); np.add.at(n,wid,1); q/=n; E=np.concatenate([W[:,[0,1]],W[:,[1,2]],W[:,[2,0]]]); A=sp.coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(nw,nw)).tocsr(); A=A+A.T; D=sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A; z=q.copy()
for _ in range(6): z=.5*z+.5*(D@z)
fs=z[W].mean(1)>.5
def comps(mask):
    f=W[mask]; G=sp.coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(nw,nw)); lb=cg.connected_components(G,False)[1][f[:,0]]; return lb,np.bincount(lb)
i=np.where(fs)[0]; lb,ct=comps(fs); fs[i[ct[lb]<2500]]=False; i=np.where(~fs)[0]; lb,ct=comps(~fs); small=ct[lb]<900; ce=P[F[i]].mean(1); front=(np.abs(ce[:,0]+.018)<.17)&(ce[:,1]<.085)&(ce[:,1]>-.24); fs[i[small|(front&(ct[lb]<30000)&(k=='mj'))]]=True
# 눈썹·눈처럼 살 위에 그려진 것: 둘레 살에서 짐작한 얼굴 면에 붙어 있으면 살로 돌린다
from scipy import ndimage as nd
CX,FY0,FY1,FWX={'mj':(-.018,-.21,.165,.135)}.get(k,tuple(float(v) for v in sys.argv[4].split(',')) if len(sys.argv)>4 else (0,-.2,.16,.13))
ce=P[F].mean(1); fn_=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); fz=fn_[:,2]/(np.linalg.norm(fn_,axis=1)+1e-15); g_=.002; X_=((ce[:,0]-CX)/g_+100).astype(int); Y_=((ce[:,1]-FY0)/g_).astype(int); inb=(np.abs(ce[:,0]-CX)<FWX)&(ce[:,1]>FY0)&(ce[:,1]<FY1)&(fz>.15); a_=np.zeros((230,201)); b_=np.zeros((230,201)); sk_=fs&inb; zmx=np.full((230,201),-9.); np.maximum.at(zmx,(Y_[sk_],X_[sk_]),ce[sk_,2]); ok_=zmx>-5; z0_=np.where(ok_,zmx,0); fil=np.zeros_like(z0_); wt_=np.zeros_like(z0_)
for s__ in (1.5,4,9): gg=nd.gaussian_filter(ok_.astype(float),s__); v_=nd.gaussian_filter(z0_,s__)/np.maximum(gg,1e-6); t_=np.clip(gg*4,0,1)*(1-wt_); fil+=v_*t_; wt_+=t_
fil/=np.maximum(wt_,1e-6); dz=np.full(len(F),9.); dz[inb]=ce[inb,2]-fil[Y_[inb],X_[inb]]; add=(~fs)&inb&(dz<.0065)&(dz>-.05); print('얼굴에 붙은 면',add.sum()); fs|=add; i=np.where(~fs)[0]; lb,ct=comps(~fs); fs[i[(ct[lb]<400)&(np.abs(dz[i])<.012)]]=True
i=np.where(fs)[0]; lb,ct=comps(fs); fs[i[ct[lb]<1500]]=False
if k=='ng': fs|=ce[:,1]>.292   # 관은 텍스처를 그대로 쓴다(금테 무늬)
from numba import njit
@njit
def vis(X,Y,Z,F,W,seen):
    zb=np.full((W,W),-1e9); I=np.full((W,W),-1)
    for t in range(len(F)):
        a,b,c=F[t]; ar=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
        if ar==0: continue
        for y in range(max(0,int(min(Y[a],Y[b],Y[c]))),min(W-1,int(max(Y[a],Y[b],Y[c]))+1)+1):
            for x in range(max(0,int(min(X[a],X[b],X[c]))),min(W-1,int(max(X[a],X[b],X[c]))+1)+1):
                p=((X[b]-x)*(Y[c]-y)-(X[c]-x)*(Y[b]-y))/ar; q=((X[c]-x)*(Y[a]-y)-(X[a]-x)*(Y[c]-y))/ar; r=1-p-q
                if p<0 or q<0 or r<0: continue
                z=p*Z[a]+q*Z[b]+r*Z[c]
                if z>zb[y,x]: zb[y,x]=z; I[y,x]=t
    for v in I.ravel():
        if v>=0: seen[v]=1
seen=np.zeros(len(F),np.uint8); ctr=(P.min(0)+P.max(0))/2; G_=(1+5**.5)/2; nd_=46
for j in range(nd_):
    zz=1-2*(j+.5)/nd_; a_=2*np.pi*j/G_; d_=np.array([np.sqrt(1-zz*zz)*np.cos(a_),zz,np.sqrt(1-zz*zz)*np.sin(a_)]); x_=np.cross([0,1,.01],d_); x_/=np.linalg.norm(x_); y_=np.cross(d_,x_); q_=P-ctr; vis((q_@x_/.72*.5+.5)*1500,(.5-q_@y_/.72*.5)*1500,q_@d_,F,1500,seen)
sv=np.zeros(nw); np.add.at(sv,W[seen>0].ravel(),1); keep=(seen>0)|((sv[W]>0).sum(1)>=2); hh=~fs; ch=c[F].mean(1); red_=(ch[:,0]>ch[:,1]*1.9)&(ch[:,0]>60); print('보이는 머리 면',(keep&hh).sum(),'/',hh.sum(),'붉은 면',(red_&hh).sum())
i=np.where(keep&hh)[0]; lb,ct=comps(keep&hh); kk=np.zeros(len(F),bool); kk[i[ct[lb]>=60]]=True; hmask=kk; print('덩이',len(ct),(ct>=60).sum(),'남긴 면',hmask.sum())
np.savez(S+k+'_seg.npz',fs=fs,hm=hmask); print('살',fs.sum(),'머리',(~fs).sum(),round(time.time()-t0,1),'초')
import bpy
def red(mask,target,tex=True):
    bpy.ops.wm.read_factory_settings(use_empty=True); f=F[mask]; w=W[mask]; us,inv=np.unique(w,return_inverse=True); f2=inv.reshape(-1,3); me=bpy.data.meshes.new('m'); me.vertices.add(len(us)); me.vertices.foreach_set('co',uq[us].astype(np.float32).ravel()); me.loops.add(len(f2)*3); me.loops.foreach_set('vertex_index',f2.ravel().astype(np.int32)); me.polygons.add(len(f2)); me.polygons.foreach_set('loop_start',np.arange(0,len(f2)*3,3,dtype=np.int32)); me.update(); lay=me.uv_layers.new(name='u'); lay.data.foreach_set('uv',(UV[f] if tex else UV[f]*0).astype(np.float32).ravel()); me.validate(); ob=bpy.data.objects.new('o',me); bpy.context.collection.objects.link(ob); md=ob.modifiers.new('d','DECIMATE'); md.ratio=target/len(f2); md.use_collapse_triangulate=True; dg=bpy.context.evaluated_depsgraph_get(); r=ob.evaluated_get(dg).to_mesh(); r.calc_loop_triangles(); nl=len(r.loops); co=np.zeros(len(r.vertices)*3,np.float32); r.vertices.foreach_get('co',co); lt=np.zeros(len(r.loop_triangles)*3,np.int32); r.loop_triangles.foreach_get('loops',lt); vi=np.zeros(nl,np.int32); r.loops.foreach_get('vertex_index',vi); uv=np.zeros(nl*2,np.float32); r.uv_layers[0].data.foreach_get('uv',uv); co=co.reshape(-1,3); uv=uv.reshape(-1,2)
    key=np.concatenate([vi[:,None].astype(float),np.round(uv,5)],1); k2,first,iv=np.unique(key,axis=0,return_index=True,return_inverse=True); iv=iv.ravel(); p2=co[vi[first]].astype(float); u2=uv[first].astype(float); f3=iv[lt].reshape(-1,3); f3=f3[(f3[:,0]!=f3[:,1])&(f3[:,1]!=f3[:,2])&(f3[:,0]!=f3[:,2])]
    return p2,u2,f3
o={}
for nm,mask,t in (('s',fs,ns),('h',hmask,nh)):
    p,u,f=red(mask,t,nm!='h'); src=np.unique(F[mask]); fn=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]); vn=np.zeros_like(p); [np.add.at(vn,f[:,a],fn) for a in range(3)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12
    ds,ix=cKDTree(P[src]).query(p,24); nn=N[src[ix]]; ok=(nn*vn[:,None]).sum(-1)>.15; w=np.exp(-(ds/(ds[:,[8]]+1e-9))**2)*ok; hi=(nn*w[...,None]).sum(1); ln=np.linalg.norm(hi,axis=1); hi=np.where(ln[:,None]>1e-6,hi/np.maximum(ln,1e-9)[:,None],vn); cc=(c[src[ix[:,:10]]]).mean(1); o[nm+'C']=cc; o[nm+'P'],o[nm+'U'],o[nm+'F'],o[nm+'N']=p,u,f,hi; print(nm,len(p),len(f),round(time.time()-t0,1),'초')
np.savez(S+k+'_lo.npz',**o)
