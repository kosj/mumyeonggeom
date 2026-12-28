import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from seg import *
CZ={'mj':.0,'bh':.012,'ng':.0,'mask':.0}
@njit
def cyl(TH,Y,R,F,CL,nth,ny,th0,dth,y0,dy,k,wrap):
    out=np.full((ny,nth),-1.); fc=np.full((ny,nth),-1)
    for t in range(len(F)):
        if CL[t]!=k and k>0: continue
        a,b,c=F[t]; xa,xb,xc=(TH[a]-th0)/dth,(TH[b]-th0)/dth,(TH[c]-th0)/dth
        if max(xa,xb,xc)-min(xa,xb,xc)>180/ (dth*57.29578): continue
        ya,yb,yc=(Y[a]-y0)/dy,(Y[b]-y0)/dy,(Y[c]-y0)/dy; ar=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya)
        if ar==0: continue
        for y in range(max(0,int(min(ya,yb,yc))),min(ny-1,int(max(ya,yb,yc))+1)+1):
            for x in range(max(0,int(min(xa,xb,xc))),min(nth-1,int(max(xa,xb,xc))+1)+1):
                p=((xb-x)*(yc-y)-(xc-x)*(yb-y))/ar; q=((xc-x)*(ya-y)-(xa-x)*(yc-y))/ar; r=1-p-q
                if p<-1e-6 or q<-1e-6 or r<-1e-6: continue
                v=p*R[a]+q*R[b]+r*R[c]
                if v>out[y,x]: out[y,x]=v; fc[y,x]=t
    return out,fc
def maps(k):
    d,m,T,h,f,col=prep(k); c=np.zeros(len(m['I']),int); c[f]=cls(col,k); P=m['P']; x,z=P[:,0]-h[0],P[:,2]-CZ[k]; TH=np.arctan2(x,z); R_=np.hypot(x,z); y0=h[1]-.05; ny,nth=340,480; dy=.0005; dth=np.radians(.5); th0=-np.radians(120)
    sk,sf=cyl(TH,P[:,1],R_,m['I'],c,nth,ny,th0,dth,y0,dy,1,0); hr,hf=cyl(TH,P[:,1],R_,m['I'],c,nth,ny,th0,dth,y0,dy,2,0); ot,_=cyl(TH,P[:,1],R_,m['I'],c,nth,ny,th0,dth,y0,dy,3,0); return d,m,T,h,c,sk,sf,hr,ot
if __name__=='__main__':
    o=[]
    for k in ('mj','bh','ng','mask'):
        d,m,T,h,c,sk,sf,hr,ot=maps(k); print(k,'살 z',m['P'][m['I'][c==1]][...,2].min().round(3),m['P'][m['I'][c==1]][...,2].max().round(3),'r',sk[sk>0].min().round(3),sk.max().round(3))
        g=lambda a:np.where(a>0,((a-.02)/.07*220+35).clip(30,255),0).astype(np.uint8)[::-1]
        o.append(np.hstack([np.repeat(g(q)[...,None],3,2) for q in (sk,ot,hr)]))
    Image.fromarray(np.vstack(o)).save(WORK+'cc.png')
