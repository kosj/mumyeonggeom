# headfix.py <id…>: 얼굴·목의 피부를 매끈한 새 면으로 바꾼다 → $S/mesh/hf/{id}.json,{id}.webp,face_{id}.webp
import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys,os,base64,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from surf import *; from PIL import ImageDraw; import cv2
SS=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1)); O=WORK+'mesh/hf/'; TL=WORK+'up/c/'; os.makedirs(O,exist_ok=True)
FW=.036; FLO={'mj':-.018,'bh':-.0115,'ng':.019,'mask':.006}
# 확실한 얼굴 범위: (머리뼈에서 높이, 왼쪽 각, 오른쪽 각)
CORE={'mj':[(-.038,-6,6),(-.035,-30,30),(-.03,-44,44),(-.02,-58,58),(-.010,-64,64),(-.004,-60,60),(.002,-54,54),(.012,-48,48),(.024,-40,40),(.0335,-34,34),(.037,-10,11),(.058,-8,9),(.0605,-1,1)],
 'bh':[(-.040,-1,2),(-.032,-9,10),(-.022,-21,23),(-.013,-31,34),(-.006,-46,46),(.0,-54,54),(.005,-56,58),(.02,-50,50),(.032,-42,42),(.042,-32,32),(.047,-16,15),(.064,-13,12),(.067,-1,1)],
 'ng':[(.0275,-8,8),(.030,-24,24),(.036,-35,35),(.045,-42,42),(.06,-44,44),(.078,-42,42),(.090,-38,38),(.101,-29,29),(.1045,-20,20),(.106,-2,2)],
 'mask':[(-.0235,-14,14),(-.021,-26,26),(-.015,-40,40),(-.005,-44,44),(.01,-40,40),(.022,-34,34),(.034,-27,27),(.046,-20,20),(.056,-12,12),(.064,-5,5),(.066,-1,1)]}
SKIRT={'mj':(-.046,.085),'bh':(-.042,.085),'ng':(.0215,.112),'mask':(-.0275,.074)}   # 새 면의 아래·위 끝
def coremask(k,y,grow=0):
    a=np.array(CORE[k]); th=np.degrees(T0+np.arange(NT)*DT); l,r=np.interp(y,a[:,0],a[:,1]),np.interp(y,a[:,0],a[:,2]); ok=(y>=a[0,0]-grow*.0005)&(y<=a[-1,0]+grow*.0005); return ok[:,None]&(th[None]>=l[:,None]-grow*.5)&(th[None]<=r[:,None]+grow*.5)
def build(k):
    d,m,T,h,c=maps(k)[:5]; sk,sf,hr,ot=maps(k)[5:]; y=np.arange(NY)*DY-.05; th=np.degrees(T0+np.arange(NT)*DT); C=coremask(k,y)
    allr=np.maximum(np.maximum(sk,ot),hr); src=np.where(sk>0,sk,allr) if k!='mask' else allr
    med=nd.median_filter(np.where(src>0,src,0),(25,25)); ok=C&(src>0)&((np.abs(src-med)<.007)|(np.abs(th)[None]<22)); ok=nd.binary_erosion(ok|~C,np.ones((3,3)))&C
    ub=np.where(hr>0,hr,9.); ub=np.where(C,9.,ub); ub=nd.minimum_filter(ub,(9,9)); q=4; g=lambda a,s:nd.gaussian_filter(a,s)
    s0=lambda s:g(np.where(ok,src,0),s)/np.maximum(g(ok.astype(float),s),1e-9)
    # 넓은 볼·이마는 면이 각지지 않게 많이, 눈·코·입은 조금만 고른다
    Yg,Tg=np.meshgrid(y,th,indexing='ij'); fy=FLO[k]; vq=(Yg-fy)/(2*FW); feat=SS(26,17,np.abs(Tg+1))*SS(.05,.14,vq)*SS(.78,.68,vq); feat=np.maximum(feat,SS(42,34,np.abs(Tg))*SS(.52,.60,vq)*SS(.86,.78,vq)*.6)
    z0=s0(1.8)*feat+s0(5.5)*(1-feat)
    zp=z0.copy()
    if k in NOSE:   # 코·입술이 튀어나온 만큼을 줄인다: 옆에서 보면 코가 두 배로 길었다
        f,yn,yt=NOSE[k]; big=s0(26); wz=SS(24,12,np.abs(Tg+1))*SS(yn-.008,yn+.002,Yg)*SS(yt+.010,yt-.004,Yg); z0=z0-(z0-big).clip(0)*(1-f)*wz
    K=ok[::q,::q]; z=z0[::q,::q]; u=ub[::q,::q]; near=nd.distance_transform_edt(~K,return_indices=True); base=z[near[1][0],near[1][1]]; pr=np.minimum(base*(1-.0022*near[0]).clip(.72,1),u-.0045); lam=np.where(K,0,4e-5*np.clip(near[0]/5,0,4)); r=fill(np.where(K,z,0),K,pr,lam)
    r=np.where(K,r,r); R=cv2.resize(r.astype(np.float32),(NT,NY),interpolation=cv2.INTER_LINEAR).astype(float); w=g(nd.binary_erosion(ok,iterations=4).astype(float),2.); R=z0*w+g(R,3)*(1-w)
    over=np.where(~C,(R-(ub-.002)).clip(0,.02),0); over=g(nd.maximum_filter(over,(9,9)),7)*(1-g(C.astype(float),3)); R=R-over   # 머리카락 밖으로 나오려는 살은 넓게 눌러 넣는다
    return dict(zp=zp,ub=ub,d=d,m=m,T=T,h=h,c=c,sf=sf,hr=hr,ot=ot,sk=sk,src=src,C=C,ok=ok,R=R,y=y,th=th,k=k)
NOSE={'ng':(.52,.028,.066),'bh':(.70,.004,.036)}

@njit
def cylb(TH,Y,R,F,use,nth,ny,th0,dth,y0,dy):
    o=np.full((ny,nth),-1.); fc=np.full((ny,nth),-1); bc=np.zeros((ny,nth,2))
    for t in range(len(F)):
        if not use[t]: continue
        a,b,c=F[t]; xa,xb,xc=(TH[a]-th0)/dth,(TH[b]-th0)/dth,(TH[c]-th0)/dth
        if max(xa,xb,xc)-min(xa,xb,xc)>150: continue
        ya,yb,yc=(Y[a]-y0)/dy,(Y[b]-y0)/dy,(Y[c]-y0)/dy; ar=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya)
        if ar==0: continue
        for y in range(max(0,int(min(ya,yb,yc))),min(ny-1,int(max(ya,yb,yc))+1)+1):
            for x in range(max(0,int(min(xa,xb,xc))),min(nth-1,int(max(xa,xb,xc))+1)+1):
                p=((xb-x)*(yc-y)-(xc-x)*(yb-y))/ar; q=((xc-x)*(ya-y)-(xa-x)*(yc-y))/ar; r=1-p-q
                if p<-1e-6 or q<-1e-6 or r<-1e-6: continue
                v=p*R[a]+q*R[b]+r*R[c]
                if v>o[y,x]: o[y,x]=v; fc[y,x]=t; bc[y,x]=(p,q)
    return o,fc,bc
b64=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
HAIRC={'mj':(37,33,31),'bh':(41,39,36),'ng':(52,50,51),'mask':(30,30,34)}
STR=512; CW,CH=760,496
SX,SW,SH=800,512,496   # 가닥 그림 자리(덧붙인 띠 안)
def tex_strand(T2,th0,k):   # 세로로 흐르는 머리결
    g=np.random.default_rng(5); n=np.zeros((SH,SW),np.float32)
    for s_,a in ((1.1,.5),(2.6,.8),(7,.9),(20,.7)): x=nd.gaussian_filter1d(g.normal(0,1,SW+80),s_)[40:-40]; n+=a*(x/x.std())[None]
    n=n/3+.35*nd.gaussian_filter(g.normal(0,1,(SH,SW)),(60,2))*18; b=np.array(HAIRC[k],np.float32); im=b*np.clip(1+.20*n,.55,1.7)[...,None]; T2[th0+8:th0+8+SH,SX:SX+SW]=im.clip(0,255).astype(np.uint8)
def lock(k,h,R,H,H2,th0,path,w,t=.34,lift=.0035,bow=.003,root=-.002,seed=0,sway=.02,n=11,rad=None):
    """path: (각, 높이) 점들. 살과 머리카락 겉면 위를 따라가는 끝이 뾰족한 가닥"""
    g=np.random.default_rng(seed); p=np.array(path,float); u=np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0])*.0009,np.diff(p[:,1])))]; u/=u[-1]; s=np.linspace(0,1,n); from_=lambda c:np.interp(s,u,c)
    from scipy.interpolate import CubicSpline
    cs=(CubicSpline(u,p,axis=0,bc_type='natural')(s) if len(p)>2 else np.stack([from_(p[:,0]),from_(p[:,1])],1)); A,Yy=cs[:,0],cs[:,1]; smp=lambda a:nd.map_coordinates(a,[(Yy+.05)/DY,(np.radians(A)-T0)/DT],order=1,mode='nearest')
    rr=np.maximum(smp(H)+.0013,smp(R)+lift*(.55+.45*np.sin(np.pi*np.clip(s*1.1,0,1)))+bow*np.sin(np.pi*s)); rr=nd.gaussian_filter1d(rr,1.,mode='nearest'); rr[0]=smp(H)[0]+root; rr[1]=max(rr[1],(rr[0]+rr[2])/2); rr=rr if rad is None else smp(R)[0]+np.interp(s,np.linspace(0,1,len(rad)),rad); a=np.radians(A); C_=np.stack([rr*np.sin(a),Yy,rr*np.cos(a)],1); Tn=np.gradient(C_,axis=0); Tn/=np.linalg.norm(Tn,axis=1,keepdims=True); O_=np.stack([np.sin(a),0*a,np.cos(a)],1); O_-=Tn*(O_*Tn).sum(1,keepdims=True); O_/=np.linalg.norm(O_,axis=1,keepdims=True); B_=np.cross(Tn,O_)
    wd=w*np.minimum(1,(s/.16+.25))**.6*(1-s**1.7)**.95+.00012; m_=8; ph=np.arange(m_)/m_*2*np.pi; V=[];N=[];U=[]; ou=g.uniform(0,SW-70)
    for i in range(n):
        for q in ph: V.append(C_[i]+B_[i]*np.cos(q)*wd[i]/2+O_[i]*np.sin(q)*wd[i]*t); nn=B_[i]*np.cos(q)*t*1.4+O_[i]*np.sin(q); N.append(nn/np.linalg.norm(nn)); U.append(((SX+3+ou+ (.5-.5*np.cos(q))*60)/th0,(th0+8+3+s[i]*(SH-6))/H2))
    F=[]
    for i in range(n-1):
        for q in range(m_): a0,b0=i*m_+q,i*m_+(q+1)%m_; F+=[(a0,a0+m_,b0),(b0,a0+m_,b0+m_)]
    V=np.array(V); N=np.array(N); F=np.array(F); fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); 
    if (fn*N[F[:,0]]).sum(1).mean()<0: F=F[:,[0,2,1]]
    V=V+np.array([h[0],h[1],CZ[k]]); cl=np.zeros((len(V),3),np.uint8); cl[:,1]=np.round(np.repeat(np.clip((s-.25)/.75,0,1)**1.6*sway,m_)*510); return dict(P=V,N=N,UV=np.array(U),F=F,CL=cl)
FILLC={'bh':(226,221,214)}
def cloth_fill(k,h,q,rP,aP,F,m,c,d,H2,th0,T2):
    """옷깃 사이로 등판 안쪽이 들여다보이던 구멍: 겉옷 바로 밑에 흰 속옷 한 겹을 댄다"""
    y0,y1=-.056,-.006; ny,nt=40,49; TH=np.radians(aP); ce=q[F].mean(1); lum_ok=(c!=2)&(ce[:,1]>y0-.01)&(ce[:,1]<y1+.012)&(np.hypot(ce[:,0],ce[:,2])<.085)&(ce[:,2]>-.03); ro,fc,bc=cylb(TH,q[:,1],rP,F,lum_ok,NT,NY,T0,DT,-.0775,DY); K=ro>0; K=nd.binary_erosion(K,iterations=2); s_=4; z=nd.gaussian_filter(np.where(K,ro,0),2)/np.maximum(nd.gaussian_filter(K.astype(float),2),1e-6); K4=K[::s_,::s_]; near=nd.distance_transform_edt(~K4,return_indices=True)[1]; zz=z[::s_,::s_]; f=fill(np.where(K4,zz,0),K4,zz[near[0],near[1]],np.where(K4,0,1e-4)); f=nd.gaussian_filter(f,1.2)-.0022; ys=np.linspace(y0,y1,ny); A=np.linspace(4,62,nt); Yg,Ag=np.meshgrid(ys,A,indexing='ij'); rg=nd.map_coordinates(f,[(Yg+.0775)/DY/s_,(np.radians(Ag)-T0)/DT/s_],order=1,mode='nearest'); V=np.stack([rg*np.sin(np.radians(Ag)),Yg,rg*np.cos(np.radians(Ag))],-1); N=np.cross(np.gradient(V,axis=1),np.gradient(V,axis=0)); N/=np.linalg.norm(N,axis=-1,keepdims=True); I=np.arange(ny*nt).reshape(ny,nt); Fc=np.concatenate([np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:]],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,1:],I[1:,:-1]],-1).reshape(-1,3)])
    T2[th0+8:th0+72,1330:1394]=FILLC[k] if T2.shape[0]-th0<600 else T2[th0+8:th0+72,1330:1394]; P_=V.reshape(-1,3)+np.array([h[0],h[1],CZ[k]]); kd=cKDTree(m['P']); ds,ix=kd.query(P_,4); nb=len(d['names']); W_=np.zeros((len(P_),nb))
    for j in range(4):
        for z_ in range(4): np.add.at(W_,(np.arange(len(P_)),m['JO'][ix[:,j],z_]),m['WE'][ix[:,j],z_]/255./(ds[:,j]+.002))
    W_=nd.gaussian_filter(W_.reshape(ny,nt,nb),(2,2,0)).reshape(-1,nb); W_[:,d['names'].index('Head')]=0; W_/=W_.sum(1,keepdims=True); jo=np.argsort(-W_,1)[:,:4]; we=np.take_along_axis(W_,jo,1); we/=we.sum(1,keepdims=True); wi=np.floor(we*255+.5).astype(int); wi[:,0]+=255-wi.sum(1); return dict(P=P_,N=N.reshape(-1,3),UV=np.tile([[1362/th0,(th0+40)/H2]],(len(P_),1)),F=Fc,CL=np.zeros((len(P_),3),np.uint8),jo=jo,we=wi)
LOCKS={}
def L_(k,**a): LOCKS.setdefault(k,[]).append(dict(a,seed=len(LOCKS[k])+11 if k in LOCKS else 11))
# 무진: 이마로 흩어진 앞머리와 귀 앞 옆머리
for p,w in (([(-26,.066),(-33,.048),(-37,.024)],.0115),([(-22,.067),(-27,.05),(-29,.027)],.0105),([(-17,.068),(-20,.052),(-20,.031)],.0095),([(-12,.069),(-13,.053),(-10,.034)],.0085),([(-8,.069),(-6,.052),(0,.027)],.0062),([(-5,.068),(-3,.056),(1,.041)],.0045),([(9,.069),(12,.056),(13,.040)],.0055),([(13,.068),(18,.052),(20,.032)],.0085),([(18,.067),(25,.05),(28,.029)],.0100),([(24,.066),(32,.048),(36,.024)],.0110),
  ([(-34,.056),(-42,.035),(-46,.008)],.0120),([(-40,.05),(-49,.028),(-54,-.002)],.0115),([(-48,.046),(-57,.024),(-63,-.010)],.0120),([(32,.056),(41,.035),(45,.007)],.0120),([(40,.05),(48,.028),(53,-.003)],.0115),([(48,.046),(57,.024),(62,-.011)],.0120),([(-58,.040),(-68,.018),(-74,-.012)],.0130),([(58,.040),(68,.018),(74,-.013)],.0130)): L_('mj',path=p,w=w)
# 백리현: 가르마에서 양옆으로 쓸어내린 머리와 귀를 덮는 옆머리
for sg in (-1,1):
    for p,w in (([(3,.071),(12,.066),(22,.052),(31,.034)],.0095),([(4,.073),(17,.066),(30,.050),(40,.026)],.0110),([(8,.074),(24,.063),(38,.044),(47,.016)],.0120),([(26,.064),(40,.046),(50,.022),(55,-.006)],.0125),([(36,.056),(50,.036),(59,.010),(63,-.022)],.0130),([(48,.048),(60,.026),(68,-.002),(72,-.030)],.0135),([(58,.040),(70,.016),(77,-.010),(80,-.036)],.0135),([(9,.068),(15,.055),(17,.036)],.0045)): L_('bh',path=[(a*sg-1,b) for a,b in p],w=w,n=13,sway=0)
# 남궁: 턱수염
_g=np.random.default_rng(3)
for row,(y_,dr_,sc_,ln_) in enumerate(((.0345,-.0006,1.,.021),(.0325,-.0004,.86,.024),(.0300,-.0006,.66,.026),(.0275,-.0012,.45,.026))):
    for a in np.linspace(-1,1,13-row*2): f_=_g.uniform(.8,1.12)*ln_*(1-.34*abs(a)); L_('ng',path=[(a*17*sc_,y_+_g.uniform(-.0012,.0012)),(a*14*sc_,y_-.33*f_),(a*8*sc_,y_-.72*f_),(a*3.2*sc_+_g.uniform(-.8,.8),y_-f_)],w=_g.uniform(.0030,.0044),t=.42,rad=(dr_-.0012,dr_+.0013,dr_+.0009,dr_-.0022),sway=.003)
def sidemask(k):   # 남궁의 얼굴 그림 가장자리에 그려진 머리·구레나룻은 쓰지 않는다
    if k!='ng': return np.ones((768,768),np.float32)
    im=np.asarray(Image.open(TL+k+'_3.png').convert('RGB')).astype(np.float32); sk=((im@np.float32([.3,.59,.11])>122)&(im[...,0]-im[...,2]>26)).astype(np.float32); sk=cv2.GaussianBlur(cv2.erode(sk,np.ones((15,15))),(0,0),5); x=np.mgrid[0:768,0:768][1]/768.; y=np.mgrid[0:768,0:768][0]/768.; out=np.maximum(SS(.17,.10,x),SS(.80,.87,x)); out=np.maximum(out,SS(.40,.46,y)*np.maximum(SS(.24,.17,x),SS(.76,.83,x))); return (1-out*(1-sk)).astype(np.float32)
def make(k,V=1):
    b=build(k); d,m,T,h,c,R,y,th,C=[b[q] for q in ('d','m','T','h','c','R','y','th','C')]; P=m['P']; F=m['I']; UV=m['UV'].copy(); th0=T.shape[0]; f32=lambda a:a.astype(np.float32)
    lx=lambda a,t:nd.map_coordinates(a,[(t[...,1]+.05)/DY,(np.arctan2(t[...,0],t[...,2])-T0)/DT],order=1,mode='nearest')   # (x,y,z)→격자 값
    Rq=np.where(C,b['zp'],R); L=lambda q:np.stack([q[...,0]-h[0],q[...,1]-h[1],q[...,2]-CZ[k]],-1); q=L(P); rP=np.hypot(q[:,0],q[:,2]); aP=np.degrees(np.arctan2(q[:,0],q[:,2])); RP=lx(R,q); dl=rP-RP
    ce=q[F].mean(1); dc=np.hypot(ce[:,0],ce[:,2])-np.maximum(lx(R,ce),lx(Rq,ce)); ac=np.degrees(np.arctan2(ce[:,0],ce[:,2])); lo,hi=SKIRT[k]; foot=lx(coremask(k,y,4).astype(float),ce)>.5; hs=c>0; yr=(ce[:,1]>lo+.004)&(ce[:,1]<hi-.004)&(np.abs(ac)<112)
    if k in ('mj','bh'): kill=hs&((foot&(dc<.0020))|(yr&(c==1)&(dc<.0045)&(ce[:,1]>-.008))|(yr&(dc<-.0012)&(ce[:,1]>-.012)&(c!=3))|(foot&(c==1)&(dc<.012)&(np.abs(ac)<42)&(ce[:,1]>-.034))|((k=='mj')&(c>=2)&(dc<.0055)&(np.abs(ac)>12)&(np.abs(ac)<37)&(ce[:,1]>.024)&(ce[:,1]<.046)))
    elif k=='ng': kill=hs&foot&(dc<.0020)&(ce[:,1]>.0265)&((c!=2)|((np.abs(ac)<30)&(ce[:,1]>.034)&(ce[:,1]<.084)))
    else: oa=nd.minimum_filter(np.where(b['hr']>0,np.maximum(b['hr'],b['ot']),0),5); kill=hs&((foot&(dc<.0030))|((ce[:,1]>-.030)&(ce[:,1]<.072)&(np.abs(ac)<95)&(lx(oa,ce)-np.hypot(ce[:,0],ce[:,2])>.007)&(dc<.022)))
    w0=np.unique(np.round(P,6),axis=0,return_inverse=True)[1].ravel(); near_=hs&yr&(dc<.012)
    for _ in range(4):
        f_=w0[F]; al_=~kill; E=np.sort(np.concatenate([f_[:,[0,1]],f_[:,[1,2]],f_[:,[2,0]]]),1); key=E[:,0]*(w0.max()+1)+E[:,1]; al3=np.tile(al_,3); uq,inv=np.unique(key,return_inverse=True); cnt=np.bincount(inv.ravel(),weights=al3); op=(cnt[inv.ravel()]==1).reshape(3,-1).sum(0); kill|=al_&near_&(op>=2)
    al_=np.where(~kill&hs)[0]; f_=w0[F[al_]]; G_=sp.coo_matrix((np.ones(len(f_)*2),(np.r_[f_[:,0],f_[:,1]],np.r_[f_[:,1],f_[:,2]])),shape=(w0.max()+1,)*2); lbl=cg.connected_components(G_,False)[1][f_[:,0]]; kill[al_[np.isin(lbl,np.where(np.bincount(lbl)<14)[0])&near_[al_]]]=True
    keepF=F[~kill]; cK=c[~kill]; hv=np.zeros(len(P),bool); hv[F[hs]]=True; bd=np.zeros(len(P),bool); bd[F[kill]]=True; bd&=np.isin(np.arange(len(P)),keepF)
    # 같은 자리 정점(이음매)까지 묶어 경계를 찾는다
    _,wid=np.unique(np.round(P,6),axis=0,return_inverse=True); wid=wid.ravel(); wb=np.zeros(wid.max()+1,bool); wb[wid[bd]]=True; bd=wb[wid]&hv
    infoot=(q[:,1]>lo+.002)&(q[:,1]<hi-.002)&(np.abs(aP)<110); tgt=np.where(bd&(dl<.004),RP-.0024,np.where(hv&infoot&(dl<.0014)&(dl>-.006)&(q[:,1]>-.012 if k!='ng' else q[:,1]>.03),RP+.0014,rP)); 
    if k=='mask': tgt=np.where(bd&(dl<.004),RP-.0024,rP)
    sc=np.where(rP>1e-6,tgt/np.maximum(rP,1e-6),1); P2=P.copy(); mv=np.abs(tgt-rP)>1e-7; P2[mv,0]=h[0]+q[mv,0]*sc[mv]; P2[mv,2]=CZ[k]+q[mv,2]*sc[mv]
    e_=np.sort(np.concatenate([w0[keepF][:,[0,1]],w0[keepF][:,[1,2]],w0[keepF][:,[2,0]]]),1); uq,ct=np.unique(e_,axis=0,return_counts=True); be=uq[ct==1]; nw=w0.max()+1; PW=np.zeros((nw,3)); PW[w0]=P2; act=np.zeros(nw,bool); act[w0[bd]]=True; be=be[act[be].all(1)]; Pw0=PW.copy()
    for _ in range(6): sm=np.zeros((nw,3)); cn=np.zeros(nw); np.add.at(sm,be[:,0],PW[be[:,1]]); np.add.at(sm,be[:,1],PW[be[:,0]]); np.add.at(cn,be[:,0],1); np.add.at(cn,be[:,1],1); mvv=act&(cn>=2); PW[mvv]+=.5*(sm[mvv]/cn[mvv,None]-PW[mvv])
    P2=P2+(PW-Pw0)[w0]
    # ── 새 피부 면 ──
    ny=int(round((hi-lo)/.0018))+1; ys=np.linspace(lo,hi,ny); amax=112 if k in('mj','bh') else (60 if k=='ng' else 86); u=np.linspace(-1,1,73 if k!='ng' else 57); A=amax*(.52*u+.48*u**3); Yg,Ag=np.meshgrid(ys,A,indexing='ij'); smp=lambda a:nd.map_coordinates(a,[(Yg+.05)/DY,(np.radians(Ag)-T0)/DT],order=1,mode='nearest')
    out=nd.distance_transform_edt(~C)*.0005; Rm=R-np.interp(out,[0,.0012,.004,.012],[0,.0003,.0022,.004])*(1 if k in('ng','mask') else SS(-.002,-.012,y)[:,None])   # 옛 살과 만나는 곳은 살짝 밑으로
    Rg=smp(Rm); X=Rg*np.sin(np.radians(Ag)); Z=Rg*np.cos(np.radians(Ag)); Vn=np.stack([X,Yg,Z],-1); nr=np.cross(np.gradient(Vn,axis=1),np.gradient(Vn,axis=0)); nr/=np.linalg.norm(nr,axis=-1,keepdims=True); a,e=Yg.shape; I=np.arange(a*e).reshape(a,e); Fn=np.concatenate([np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:]],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,1:],I[1:,:-1]],-1).reshape(-1,3)]); W=np.stack([X+h[0],Yg+h[1],Z+CZ[k]],-1).reshape(-1,3)
    if k in('mj','bh'): inn=(nd.distance_transform_edt(~C)<16)[np.clip(((Yg+.05)/DY).round().astype(int),0,NY-1),np.clip(((np.radians(Ag)-T0)/DT).round().astype(int),0,NT-1)]|(Yg>-.016); fk=inn.reshape(-1)[Fn].all(1); Fn=Fn[fk]   # 옷깃 앞으로 나오는 자락은 뺀다
    # ── 바탕 그림: (각, 높이)로 편 살 ──
    TH=np.arctan2(q[:,0],q[:,2]); use=(c==1) if k!='mask' else hs; ro,fc,bc=cylb(TH,q[:,1],rP,F,use,NT,NY,T0,DT,-.05,DY); g=fc>=0; col=np.zeros((NY,NT,3),np.float32); t=F[fc[g]]; p=bc[g]; uv=UV[t[:,0]]*p[:,:1]+UV[t[:,1]]*p[:,1:]+UV[t[:,2]]*(1-p.sum(1,keepdims=True)); xy=uv*th0-.5; T_=T.astype(np.float32); col[g]=np.stack([nd.map_coordinates(T_[...,i],[xy[:,1],xy[:,0]],order=1,mode='nearest') for i in range(3)],-1)
    lum=col@np.float32([.3,.59,.11]); g&=np.abs(ro-R)<.0035
    if k in('mj','bh'): g&=(lum>120)&(col[...,0]-col[...,2]>10)
    if k=='ng': g&=(Yc_:=np.repeat(y[:,None],NT,1))<9; g&=(lum>128)&(col[...,0]-col[...,2]>24)
    g=nd.binary_erosion(g,iterations=2)
    f=np.zeros_like(col); w=np.zeros((NY,NT),np.float32)
    for s_ in ((3,8,20,60,160) if k in('mj','bh') else (1,4,12,40,160)):
        gg=nd.gaussian_filter(g.astype(np.float32),s_); qn=np.stack([nd.gaussian_filter(col[...,i]*g,s_) for i in range(3)],-1)/np.maximum(gg,1e-6)[...,None]; tt=np.clip(gg*3,0,1)*(1-w); f+=qn*tt[...,None]; w+=tt
    f/=np.maximum(w,1e-6)[...,None]
    tl=np.asarray(Image.open(TL+k+'_3.png').convert('RGB')).astype(np.float32); Yc,Ac=np.meshgrid(y,np.radians(th),indexing='ij'); xc=R*np.sin(Ac); zc=R*np.cos(Ac); uu=(xc+FW)/(2*FW); vv=(Yc-FLO[k])/(2*FW); pl=np.stack([nd.map_coordinates(tl[...,i],[(1-vv)*768-.5,uu*768-.5],order=1,mode='nearest') for i in range(3)],-1); Vc=np.stack([xc,Yc,zc],-1); nn=np.cross(np.gradient(Vc,axis=1),np.gradient(Vc,axis=0)); nz=(nn/np.maximum(np.linalg.norm(nn,axis=-1,keepdims=True),1e-9))[...,2]
    wp=SS(.02,.12,uu)*SS(.98,.88,uu)*SS(.0,.08,vv)*SS(1.0,.93,vv)*SS(.15,.42,nz); wp=wp*nd.map_coordinates(sidemask(k),[(1-vv)*768-.5,uu*768-.5],order=1,mode='nearest'); wp=nd.gaussian_filter(wp,2)*(1 if k!='ng' else SS(14,2,nd.distance_transform_edt(~nd.binary_erosion(C,iterations=8))))
    if k in('mj','bh'):   # 옆얼굴과 목의 살빛을 앞얼굴에 맞춘다
        z=(wp>.3)&(wp<.95)&g; ratio=(np.median(pl[z],0)/np.median(f[z],0)) if z.sum()>50 else 1; f=f*(1+(ratio-1)*SS(-.03,-.005,Yc)[...,None])
    base=f*(1-wp[...,None])+pl*wp[...,None]
    cu=np.linspace(-1,1,CW)*np.radians(amax+1); cy_=np.linspace(hi+.001,lo-.001,CH); gy,gx=np.meshgrid((cy_+.05)/DY,(cu-T0)/DT,indexing='ij'); cell=np.stack([nd.map_coordinates(base[...,i],[gy,gx],order=1,mode='nearest') for i in range(3)],-1).clip(0,255)
    H2=th0+STR; T2=np.zeros((H2,th0,3),np.uint8); T2[:th0]=T; T2[th0:]=HAIRC[k]; pad=np.pad(cell,((8,8),(8,8),(0,0)),'edge'); T2[th0:th0+CH+16,0:CW+16]=pad.round().astype(np.uint8)
    un=np.stack([(8+(np.radians(Ag)/np.radians(amax+1)*.5+.5)*(CW-1)+.5)/th0,(th0+8+(hi+.001-Yg)/(hi-lo+.002)*(CH-1)+.5)/H2],-1).reshape(-1,2); UV[:,1]*=th0/H2
    # ── 머리카락에 묻은 살색·흰색을 먹빛으로 ──
    top={'mj':9,'bh':.093,'ng':.112,'mask':-9}[k]; low={'mj':-.012,'bh':-.05,'ng':.03,'mask':9}[k]; hf=(cK>0)&(L(P2)[keepF][:,:,1].max(1)<top)&(L(P2)[keepF][:,:,1].min(1)>low)
    if k=='bh': hf&=~((cK!=2)&(L(P2)[keepF][:,:,1].min(1)<.006))
    if k=='ng': hf&=(cK==2)
    ma=Image.new('L',(th0,th0)); dr=ImageDraw.Draw(ma)
    for t in keepF[hf]: dr.polygon([tuple(z) for z in m['UV'][t]*th0],fill=255,outline=255)
    ma=np.asarray(ma)>0; X_=T2[:th0].astype(np.float32); lu=X_@np.float32([.3,.59,.11]); wa=X_[...,0]-X_[...,2]; hc=np.array(HAIRC[k],np.float32); al=(SS(58,92,lu) if k!='ng' else SS(10,26,wa)*SS(60,90,lu)); al=cv2.GaussianBlur((al*ma).astype(np.float32),(0,0),1.2)*ma; tone=np.clip(.85+.35*(lu-cv2.GaussianBlur(lu,(0,0),6))/40,.6,1.5)[...,None]*hc; T2[:th0]=(X_*(1-al[...,None])+tone*al[...,None]).clip(0,255).round().astype(np.uint8)
    # ── 가닥과 속옷깃 ──
    XT=[]; tex_strand(T2,th0,k); hrm=np.where((b['hr']>0),b['hr'],0); hs_=nd.gaussian_filter(np.maximum(hrm,R+.0015),3)
    for lk in LOCKS.get(k,[]): XT.append(lock(k,h,R,hs_,H2,th0,**lk))
    if k in FILLC: XT.append(cloth_fill(k,h,q,rP,aP,F,m,c,d,H2,th0,T2))
    # ── 합치기 ──
    sv=np.unique(F[(c==1)]); kd=cKDTree(P[sv]); ds,ix=kd.query(W,8); wt=1/(ds+.002); nb=len(d['names']); full=np.zeros((len(W),nb))
    for j in range(8):
        for z in range(4): np.add.at(full,(np.arange(len(W)),m['JO'][sv[ix[:,j]],z]),wt[:,j]*m['WE'][sv[ix[:,j]],z]/255.)
    G=full.reshape(a,e,nb); G=nd.gaussian_filter(G,(2,2,0)); full=G.reshape(-1,nb); full/=full.sum(1,keepdims=True); jo=np.argsort(-full,1)[:,:4]; we=np.take_along_axis(full,jo,1); we=we/we.sum(1,keepdims=True); wi=np.floor(we*255+.5).astype(int); wi[:,0]+=255-wi.sum(1)
    used_=np.zeros(len(P),bool); used_[keepF]=True; mp=np.cumsum(used_)-1; n0=used_.sum(); us=np.unique(Fn); rm=np.full(len(W),-1); rm[us]=np.arange(len(us)); W,nr_,un,jo,wi,Fn=W[us],nr.reshape(-1,3)[us],un[us],jo[us],wi[us],rm[Fn]
    hd=d['names'].index('Head'); at=n0+len(W); XF=[]
    for x in XT: XF.append(x['F']+at); at+=len(x['P'])
    def jw(x):
        if 'jo' in x: return x['jo'],x['we']
        J=np.zeros((len(x['P']),4),int); J[:]=hd; w_=np.zeros((len(x['P']),4),int); w_[:,0]=255; return J,w_
    Pa=np.concatenate([P2[used_],W]+[x['P'] for x in XT]); Na=np.concatenate([m['N'][used_],nr_]+[x['N'] for x in XT]); Ua=np.concatenate([UV[used_],un]+[x['UV'] for x in XT]); Ja=np.concatenate([m['JO'][used_],jo]+[jw(x)[0] for x in XT]).astype(np.uint8); We=np.concatenate([m['WE'][used_],wi]+[jw(x)[1] for x in XT]).astype(np.uint8); Cl=np.concatenate([m['CL'][used_],np.zeros((len(W),3),np.uint8)]+[x['CL'] for x in XT]).astype(np.uint8); Ia=np.concatenate([mp[keepF],Fn+n0]+XF)
    e2=dict(d); mn,mx=Pa.min(0),Pa.max(0); n=len(Pa); big=n>65535; e2.update(n=int(n),tris=int(len(Ia)),min=mn.tolist(),max=mx.tolist(),pos=b64(np.round((Pa-mn)/(mx-mn)*65535).astype('<u2')),nor=b64(np.round(Na/np.linalg.norm(Na,axis=1,keepdims=True).clip(1e-6)*127).astype('i1')),uv=b64(np.round(Ua.clip(0,1)*65535).astype('<u2')),jo=b64(Ja),we=b64(We),cloth=b64(Cl),idx=b64(Ia.astype('<u4' if big else '<u2')),idx32=bool(big),skinUV=[0,(th0+2)/H2,(CW+16)/th0,(th0+CH+16)/H2])
    if d.get('handUV'): hu=d['handUV']; e2['handUV']=[hu[0],hu[1]*th0/H2,hu[2],hu[3]*th0/H2]
    json.dump(e2,open(O+k+'.json','w'),separators=(',',':'),ensure_ascii=False); Image.fromarray(T2).save(O+k+'.webp',quality=90,method=4)
    # ── 표정 그림 ──
    yy,xx=np.mgrid[0:768,0:768]/768.; al=SS(.0,.09,xx)*SS(1.,.91,xx)*SS(.0,.06,yy)*SS(1.,.93,yy)*sidemask(k); fa=np.dstack([np.concatenate([np.asarray(Image.open(TL+f'{k}_{j}.png').convert('RGB')) for j in range(4)],1),np.concatenate([(al*255).astype(np.uint8)]*4,1)]); Image.fromarray(fa).save(O+f'face_{k}.webp',quality=90,method=4,exact=True)
    print(k,'지운 면',kill.sum(),'경계 정점',bd.sum(),'새 정점',len(W),'→',n,'면',len(Ia),'32비트' if big else '',[os.path.getsize(O+x)//1024 for x in (k+'.webp',f'face_{k}.webp')])
if __name__=='__main__':
    for k in sys.argv[1:]: make(k)
