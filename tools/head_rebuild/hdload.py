import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys,struct,json,io; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from seg import *; Image.MAX_IMAGE_PIXELS=None
def glb(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); off=20+n+8; A=j['accessors']; V=j['bufferViews']; DT={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
    def acc(i):
        a=A[i]; v=V[a['bufferView']]; o=off+v.get('byteOffset',0)+a.get('byteOffset',0); c=NC[a['type']]; dt=np.dtype(DT[a['componentType']]); st=v.get('byteStride') or dt.itemsize*c
        if st==dt.itemsize*c: return np.frombuffer(b,dt,a['count']*c,o).reshape(-1,c)
        r=np.frombuffer(b,'u1',st*a['count'],o).reshape(-1,st)[:,:dt.itemsize*c]; return np.frombuffer(r.tobytes(),dt).reshape(-1,c)
    P=[];N=[];U=[];F=[];at=0
    for m in j['meshes']:
        for p in m['primitives']:
            q=p['attributes']; x=acc(q['POSITION']).astype(float); P.append(x); N.append(acc(q['NORMAL']).astype(float) if 'NORMAL' in q else np.zeros_like(x)); U.append(acc(q['TEXCOORD_0']).astype(float)); F.append(acc(p['indices']).reshape(-1,3).astype(np.int64)+at); at+=len(x)
    im=j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]; v=V[im['bufferView']]; T=np.asarray(Image.open(io.BytesIO(b[off+v.get('byteOffset',0):off+v.get('byteOffset',0)+v['byteLength']])).convert('RGB'))
    P=np.concatenate(P); F=np.concatenate(F); N=np.concatenate(N)
    if np.abs(N).sum()==0:
        fn=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); N=np.zeros_like(P); [np.add.at(N,F[:,i],fn) for i in range(3)]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12
    return dict(P=P,N=N,UV=np.concatenate(U),I=F),T
if __name__=='__main__':
    m,T=glb(sys.argv[1]); print(len(m['P']),len(m['I']),m['P'].min(0).round(3),m['P'].max(0).round(3),T.shape); c=(m['P'].min(0)+m['P'].max(0))/2; h=np.abs(m['P']-c).max()*1.05
    Image.fromarray(np.vstack([np.hstack([shot(m,T,c,h,y,W=800) for y in (0,.8,1.57,3.14)]),np.hstack([shot(m,T,c,h,y,W=800,clay=True) for y in (0,.8,1.57,3.14)])])).save(WORK+'cc.jpg',quality=90)
