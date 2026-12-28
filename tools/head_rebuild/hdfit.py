# hdfit.py <id…>: 고해상도 머리(reduce.py 결과)를 몸에 끼운다 → mesh/hf/{id}.json,{id}.webp,face_{id}.webp
import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from headfix import *; from hdload import glb
HD=WORK+'hd/'; BAND=1024; SKW,SKH=2400,1008
# s 배율, c 얼굴 가운데 x, e 눈높이(원본 좌표) / eg 몸에서의 눈높이(머리뼈 기준), L 기준점(원본): 눈 반간격·코밑·입·턱 y
CFG={'mj':dict(s=.213,c=-.018,e=.044,eg=.031,eye=.068,nose=-.052,mouth=-.100,chin=-.185,mw=.046,cut=-.046,tie=.950,pony=1,face0=-.018,gx=-.003),
     'bh':dict(s=.180,c=.0015,e=.018,eg=.0408,eye=.0755,nose=-.101,mouth=-.154,chin=-.250,mw=.049,cut=-.039,neck=(-.012,-.033),lim=(-.010,-.016),up=(-.026,-.010),crown=.088,face0=-.0115,gx=-.0009),
     'ng':dict(s=.195,c=0.,e=-.005,eg=.0769,eye=.072,nose=-.116,mouth=-.170,chin=-.245,mw=.057,cut=-.001,neck=(.020,.004),lim=(.022,.014),up=(.012,.028),crown=.128,face0=.019,gx=-.0011),
     }
OLD={'mj':dict(eye=(177,521,243),nose=(362,464),mouth=(354,544),mw=114,chin=753),'bh':dict(eye=(210,519,207),nose=(362,444),mouth=(368,503),mw=117,chin=701),'ng':dict(eye=(207,538,153),nose=(368,380),mouth=(368,476),mw=96,chin=640)}
@njit
def front(X,Y,Z,F,UV,T,W):   # 빛 없이 앞에서 본 그림
    im=np.zeros((W,W,3)); zb=np.full((W,W),-1e9); th,tw=T.shape[0],T.shape[1]
    for t in range(len(F)):
        a,b,c=F[t]; ar=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
        if ar>=0: continue
        for y in range(max(0,int(min(Y[a],Y[b],Y[c]))),min(W-1,int(max(Y[a],Y[b],Y[c]))+1)+1):
            for x in range(max(0,int(min(X[a],X[b],X[c]))),min(W-1,int(max(X[a],X[b],X[c]))+1)+1):
                p=((X[b]-x)*(Y[c]-y)-(X[c]-x)*(Y[b]-y))/ar; q=((X[c]-x)*(Y[a]-y)-(X[a]-x)*(Y[c]-y))/ar; r=1-p-q
                if p<0 or q<0 or r<0: continue
                z=p*Z[a]+q*Z[b]+r*Z[c]
                if z<=zb[y,x]: continue
                zb[y,x]=z; u=(p*UV[a,0]+q*UV[b,0]+r*UV[c,0])*tw-.5; v=(p*UV[a,1]+q*UV[b,1]+r*UV[c,1])*th-.5; i=min(tw-2,max(0,int(u))); j=min(th-2,max(0,int(v))); fu=min(1.,max(0.,u-i)); fv=min(1.,max(0.,v-j))
                for k in range(3): im[y,x,k]=(T[j,i,k]*(1-fu)+T[j,i+1,k]*fu)*(1-fv)+(T[j+1,i,k]*(1-fu)+T[j+1,i+1,k]*fu)*fv
    return im,zb
def tiles(k,C,to_g,hm,HT,fs,gain,h):
    """앞에서 본 새 얼굴(평상시)과, 새 이목구비 자리로 옮긴 표정 셋"""
    N_=768; G=to_g(hm['P']); X=((G[:,0]-h[0])/(2*FW)+.5)*N_-.5; Y=(1-(G[:,1]-h[1]-C['face0'])/(2*FW))*N_-.5; im,zb=front(X,Y,G[:,2],hm['I'][fs],hm['UV'],HT.astype(np.float64),N_); ok=zb>-5; base=im.astype(np.float32)
    if (~ok).any(): i=nd.distance_transform_edt(~ok,return_indices=True)[1]; base=base[i[0],i[1]]
    px=lambda x,y:(((x-C['c'])*C['s']+C.get('gx',0))/(2*FW)*N_+N_/2, (1-((y-C['e'])*C['s']+C['eg']-C['face0'])/(2*FW))*N_)
    ex,ey=px(C['c']+C['eye'],C['e']); cx=px(C['c'],0)[0]; ny=px(0,C['nose'])[1]; my=px(0,C['mouth'])[1]; cy=px(0,C['chin'])[1]; mw=C['mw']*C['s']/(2*FW)*N_
    # 이마에 그려진 앞머리 선
    yy,xx=np.mgrid[0:N_,0:N_].astype(np.float32); fh=(yy<ey-52)&ok; L=base@np.float32([.3,.59,.11]); cl=cv2.morphologyEx(L,cv2.MORPH_CLOSE,np.ones((17,17))); brow=(np.abs(yy-(ey-66))<34)&(np.abs(np.abs(xx-cx)-(ex-cx))<105); d=((cl-L>5)&fh&~brow).astype(np.uint8); base=cv2.inpaint(base.clip(0,255).astype(np.uint8),cv2.dilate(d,np.ones((5,5)))*255,5,cv2.INPAINT_TELEA).astype(np.float32)
    lo=nd.gaussian_filter(base,(10,10,0)); w=(fh&~brow).astype(np.float32); w=cv2.GaussianBlur(cv2.erode(w,np.ones((9,9))),(0,0),6)[...,None]; base=base*(1-w)+lo*w; base=base*gain
    O=OLD[k]; oex=(O['eye'][1]-O['eye'][0])/2; ocx=(O['eye'][1]+O['eye'][0])/2; ys=[0,ey,ny,my,cy,N_+60]; yo=[O['eye'][2]-(ey)*oex/(ex-cx),O['eye'][2],O['nose'][1],O['mouth'][1],O['chin'],O['chin']+(N_+60-cy)]; my_=np.interp(yy[:,0],ys,yo); my_=nd.gaussian_filter1d(my_,14); xs=np.interp(yy[:,0],[ey,ny,my,cy],[oex/(ex-cx),(oex/(ex-cx)+O['mw']/mw)/2,O['mw']/mw,O['mw']/mw]); xs=nd.gaussian_filter1d(xs,14); ox=np.interp(yy[:,0],[ey,ny,my],[ocx,O['nose'][0],O['mouth'][0]]); MX=(ox[:,None]+(xx-cx)*xs[:,None]).astype(np.float32); MY=np.repeat(my_[:,None],N_,1).astype(np.float32); out=[]
    e=lambda x0,y0,rx,ry,p=2.4:np.clip((1-(np.abs((xx-x0)/rx)**p+np.abs((yy-y0)/ry)**p))/.45,0,1)
    al=np.maximum.reduce([e(2*cx-ex,ey-22,(ex-cx)*.86,78),e(ex,ey-22,(ex-cx)*.86,78),e(cx,ey-10,46,70),e(cx,my+4,mw*1.75,62),e(cx,(ny+my)/2,mw*1.2,60)]); al=cv2.GaussianBlur(al,(0,0),5)
    for j in range(3):
        a=np.asarray(Image.open(TL+f'{k}_{j}.png').convert('RGB')).astype(np.float32); a=cv2.remap(a,MX,MY,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).clip(0,255); sk1=lambda v_:(v_@np.float32([.3,.59,.11])>np.percentile(v_[al>.05]@np.float32([.3,.59,.11]),55)); rim=(al>.05)&sk1(a)&sk1(base); g=(np.median(base[rim],0)/np.maximum(np.median(a[rim],0),1)).clip(.82,1.16); out.append((a*g).clip(0,255))
    ed=SS(.0,.09,xx/N_)*SS(1.,.91,xx/N_)*SS(.0,.06,yy/N_)*SS(1.,.93,yy/N_); A=[al*ed]*3+[ed*nd.gaussian_filter(nd.binary_erosion(ok,iterations=6).astype(np.float32),4)]; rgb=np.concatenate(out+[base.clip(0,255)],1); return np.dstack([rgb,np.concatenate(A,1)*255]).round().astype(np.uint8)
def fit(k):
    C=CFG[k]; b=build(k); d,m,T,h,c,R,y=[b[q] for q in('d','m','T','h','c','R','y')]; P,F=m['P'],m['I']; th0=T.shape[0]; z=np.load(HD+k+'_lo.npz'); hm,HT=glb(HD+k+'_hd.glb'); fs=np.load(HD+k+'_seg.npz')['fs']; lx=lambda a,t:nd.map_coordinates(a,[(t[...,1]+.05)/DY,(np.arctan2(t[...,0],t[...,2])-T0)/DT],order=1,mode='nearest'); gx=C.get('gx',0); L=lambda q:np.stack([q[...,0]-h[0],q[...,1]-h[1],q[...,2]-CZ[k]],-1)
    # 앞뒤 자리: 볼(코 옆) 평균 깊이를 맞춘다
    q=L(P); ch=(np.unique(F[c==1])); ch=ch[(np.abs(q[ch,0])>.009)&(np.abs(q[ch,0])<.020)&(q[ch,1]>C['eg']-.022)&(q[ch,1]<C['eg']-.008)&(q[ch,2]>.01)]; zo=np.median(P[ch,2]); s=C['s']; sp=np.unique(hm['I'][fs]); SP=hm['P'][sp]; xg=(SP[:,0]-C['c'])*s; yg=(SP[:,1]-C['e'])*s+C['eg']; w=(np.abs(xg)>.009)&(np.abs(xg)<.020)&(yg>C['eg']-.022)&(yg<C['eg']-.008); zc=SP[w,2]; zc=np.median(zc[zc>np.median(zc)-.05]); print(k,'볼 깊이',zo.round(4),zc.round(3))
    to_g=lambda p:np.stack([(p[:,0]-C['c'])*s+h[0]+gx,(p[:,1]-C['e'])*s+h[1]+C['eg'],(p[:,2]-zc)*s+zo+C.get('dz',0)],-1)
    # ── 옛 머리를 걷어 낸다 ──
    ce=q[F].mean(1); hs=c>0; dc=np.hypot(ce[:,0],ce[:,2])-lx(R,ce); kill=C_KILL[k](c,ce,dc,hs,m['CL'][F][:,:,1].min(1)); w0=np.unique(np.round(P,6),axis=0,return_inverse=True)[1].ravel()
    al_=np.where(~kill)[0]; f0=w0[F[al_]]; G_=sp_.coo_matrix((np.ones(len(f0)*2),(np.r_[f0[:,0],f0[:,1]],np.r_[f0[:,1],f0[:,2]])),shape=(w0.max()+1,)*2); lb=sp_.csgraph.connected_components(G_,False)[1][f0[:,0]]; ct=np.bincount(lb); nr_=(ce[al_][:,1]>C['cut']-.030)&(np.hypot(ce[al_][:,0],ce[al_][:,2])<.085); kill[al_[(ct[lb]<90)&nr_]]=True   # 목둘레에 뜬 옛 조각
    keepF=F[~kill]
    # ── 새 살 ──
    sP=to_g(z['sP']); sN=z['sN'].copy(); sU=z['sU'].copy(); sF=z['sF']; g=L(sP); r=np.hypot(g[:,0],g[:,2]); ang=np.degrees(np.arctan2(g[:,0],g[:,2])); Ro=lx(R,g); n0y,n1y=C.get('neck',(-.0215,-.041)); t=SS(n0y,n1y,g[:,1])*(np.abs(ang)<118); rt=Ro-.0012*SS(n1y+.004,C['cut'],g[:,1]); rn=r*(1-t)+rt*t; lim=SS(*C.get('lim',(-.0205,-.027)),g[:,1]); rn=np.where((rn>rt+.0004)&(np.abs(ang)<118),rn*(1-lim)+np.minimum(rn,rt+.0004)*lim,rn); f_=rn/np.maximum(r,1e-6); sP[:,0]=h[0]+g[:,0]*f_; sP[:,2]=CZ[k]+g[:,2]*f_; sF=sF[(g[sF][:,:,1].max(1)>C['cut'])&~((g[sF][:,:,1].mean(1)<-.02)&(np.abs(ang[sF]).min(1)>118))]
    w1=np.unique(np.round(z['sP'],5),axis=0,return_inverse=True)[1].ravel(); c1=np.bincount(w1); sP=np.stack([(np.bincount(w1,weights=sP[:,j])/c1)[w1] for j in range(3)],1); sN=np.stack([np.bincount(w1,weights=sN[:,j])[w1] for j in range(3)],1); sN/=np.linalg.norm(sN,axis=1,keepdims=True)+1e-9   # 텍스처 경계에서 갈라진 정점은 한자리·한 방향으로
    # 표정 그림은 매끈한 면을 전제로 그렸다: 입술과 눈꺼풀의 굴곡이 남으면 이가 두 겹으로 보인다. 그 둘레만 완만하게 누른다
    n1=len(c1); fi=np.zeros(n1,int); fi[w1]=np.arange(len(w1)); O1=z['sP'][fi]; Pw=sP[fi].copy(); el=lambda x0,y0,rx,ry:SS(1.,.62,np.sqrt(((O1[:,0]-x0)/rx)**2+((O1[:,1]-y0)/ry)**2)); fr_=O1[:,2]>np.median(O1[:,2]); wm=el(C['c'],C['mouth']-.004,C['mw']*1.7,.046)*fr_; we_=np.maximum(el(C['c']-C['eye'],C['e']+.004,.062,.034),el(C['c']+C['eye'],C['e']+.004,.062,.034))*fr_; ee=w1[np.concatenate([sF[:,[0,1]],sF[:,[1,2]],sF[:,[2,0]]])]; A1=sp_.coo_matrix((np.ones(len(ee)),(ee[:,0],ee[:,1])),shape=(n1,n1)).tocsr(); A1=((A1+A1.T)>0).astype(float); D1=sp_.diags(1/np.maximum(np.asarray(A1.sum(1)).ravel(),1))@A1
    for i_ in range(60): w_=(wm+(we_*.7 if i_<14 else 0)).clip(0,1)[:,None]*.6; Pw=Pw*(1-w_)+(D1@Pw)*w_
    f1=w1[sF]; fn1=np.cross(Pw[f1[:,1]]-Pw[f1[:,0]],Pw[f1[:,2]]-Pw[f1[:,0]]); vn1=np.zeros_like(Pw); [np.add.at(vn1,f1[:,a_],fn1) for a_ in range(3)]
    for _ in range(6): vn1=.5*vn1+.5*(D1@vn1)
    vn1/=np.linalg.norm(vn1,axis=1,keepdims=True)+1e-12; bw=np.maximum(wm,we_*.75).clip(0,1)[:,None]; N1=sN[fi]*(1-bw)+vn1*bw; N1/=np.linalg.norm(N1,axis=1,keepdims=True)+1e-9; sP=Pw[w1]; sN=N1[w1]
    # ── 새 머리카락 ──
    hP0=z['hP'].copy(); hC=z['hC'].copy(); hN=z['hN'].copy()
    if C.get('pony'):   # 그림 끝에서 잘린 묶은 머리: 한데 모아 끝을 뾰족하게 뺀다
        Y=hP0[:,1]; bk=hP0[:,2]<-.12; lowb=bk&(Y<-.30); ax=np.median(hP0[lowb&(Y<-.42)][:,[0,2]],0); near=SS(.20,.09,np.hypot(hP0[:,0]-ax[0],hP0[:,2]-ax[1])); w_=lowb&(near>0); f_=1-.93*SS(-.33,-.492,Y)**1.25*near; hP0[w_,0]=ax[0]+(hP0[w_,0]-ax[0])*f_[w_]; hP0[w_,2]=ax[1]+(hP0[w_,2]-ax[1])*f_[w_]; hP0[w_,1]-=.085*SS(-.38,-.492,Y[w_])**1.5*near[w_]; hC[w_&(Y<-.40)]=np.median(hC[lowb&(Y>-.40)],0)
    hP=to_g(hP0); hF=z['hF']; gh=L(hP); lf=(hC@[.3,.59,.11])[hF].mean(1); yf=z['hP'][hF][:,:,1].mean(1); warm_=(hC[:,0]-hC[:,2])[hF].mean(1)
    hF=hF[~((yf<-.30)&((lf>88)|((warm_>26)&(lf>60))))]   # 흉상 받침(흰 옷·살)은 뺀다
    if k=='bh':   # 옛 등 머리는 뜯긴 조각투성이라 걷어 내고, 새 가닥을 그 길이·자리까지 늘여 등에 늘어뜨린다
        ov=np.unique(F[(m['CL'][F][:,:,1].min(1)>3)&(ce[:,2]<.0)]); oy,oz,ox=q[ov,1],q[ov,2],np.abs(q[ov,0]); yb=np.linspace(-.30,-.01,16); zz_=[]; xx_=[]
        for a_ in yb: w_=np.abs(oy-a_)<.014; zz_.append(np.median(oz[w_]) if w_.sum()>20 else np.nan); xx_.append(np.percentile(ox[w_],92) if w_.sum()>20 else np.nan)
        zz_,xx_=[np.interp(yb,yb[~np.isnan(v_)],np.array(v_)[~np.isnan(v_)]) for v_ in(np.array(zz_),np.array(xx_))]; print('옛 등 머리 z',zz_.round(3),'폭',xx_.round(3))
        Y0=.002; E0=.0506; LN=.292; hang=(gh[:,1]<Y0); hw_=SS(.036,.018,gh[:,2])*hang; t_=np.clip((Y0-gh[:,1])/(E0+Y0),0,1.05); f1=(E0+Y0)/LN; ny=np.where(hang,Y0-LN*(f1*t_+(1-f1)*t_**1.7),gh[:,1]); ny=gh[:,1]+(ny-gh[:,1])*hw_; bl=np.where(hang,SS(0,.24,t_),0)*hw_; zc_=np.interp(ny,yb,zz_); xw=np.interp(ny,yb,xx_); mid=-.020; nz=gh[:,2]*(1-bl)+(zc_+(gh[:,2]-mid)*.26)*bl; nx=gh[:,0]*(1+bl*(xw/.056-1)*.92); hP=np.stack([nx+h[0],ny+h[1],nz+CZ[k]],-1)
        # 길어진 면을 잘게 나눈다(뼈를 따라 휠 수 있게)
        for _ in range(4):
            e_=np.stack([hF[:,[0,1]],hF[:,[1,2]],hF[:,[2,0]]],1); ln_=np.linalg.norm(hP[e_[...,0]]-hP[e_[...,1]],axis=-1); mx_=ln_.argmax(1); lg=ln_.max(1)>.020
            if not lg.any(): break
            pe=e_[np.arange(len(hF)),mx_]; ke=np.sort(pe,1); ke=ke[:,0]*len(hP)+ke[:,1]; ue,iv=np.unique(ke[lg],return_inverse=True); a_,b_=ue//len(hP),ue%len(hP); n0_=len(hP); mdp=lambda v_:np.concatenate([v_,(v_[a_]+v_[b_])/2]); hP,hN,hC=mdp(hP),mdp(hN),mdp(hC); f_=hF[lg]; mv_=n0_+iv.ravel(); o_=mx_[lg]; r_=np.arange(len(f_)); A_,B_,C_=f_[r_,o_],f_[r_,(o_+1)%3],f_[r_,(o_+2)%3]; hF=np.concatenate([hF[~lg],np.stack([A_,mv_,C_],1),np.stack([mv_,B_,C_],1)])
        gh=L(hP); fn_=np.cross(hP[hF[:,1]]-hP[hF[:,0]],hP[hF[:,2]]-hP[hF[:,0]]); vn=np.zeros_like(hP); [np.add.at(vn,hF[:,a_],fn_) for a_ in range(3)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12; dn=gh[:,1]<-.004; hN=hN.copy(); hN[dn]=.35*hN[dn]+.65*vn[dn]; hN/=np.linalg.norm(hN,axis=1,keepdims=True)+1e-12; print('늘인 뒤 머리 면',len(hF))
    # 색띠: 0 머리 1 붉은 끈/금 2 살 3 은
    lu=hC@[.3,.59,.11]; wa=hC[:,0]-hC[:,2]; cls_=np.zeros(len(hC),int); cls_[(hC[:,0]>hC[:,1]*1.75)&(hC[:,0]>52)&(gh[:,2]<.030)]=1; cls_[(cls_==0)&(lu>74)&(wa>16)]=2
    if k=='bh': cls_[(gh[:,1]>C['crown'])&(lu>88)]=3; cls_[(cls_==1)|((cls_==2)&(gh[:,1]>.075))]=0
    if k=='ng': cls_[(cls_!=1)&(gh[:,1]>C['crown'])&(wa>18)]=1; cls_[(cls_==2)&(gh[:,1]<C['crown'])&(wa<30)]=0
    fc=np.median(cls_[hF],1).astype(int); LW=512; band=np.zeros((4,LW,3),np.float32)
    for i in range(4):
        v=cls_==i; bins=np.linspace(0,255,33); md=[]
        for a_,b_ in zip(bins[:-1],bins[1:]): w_=v&(lu>=a_)&(lu<b_); md.append(np.median(hC[w_],0) if w_.sum()>12 else None)
        x_=[(bins[j]+4) for j in range(32) if md[j] is not None]; band[i]=np.stack([np.interp(np.linspace(0,255,LW),x_,[md[j][n_] for j in range(32) if md[j] is not None]) for n_ in range(3)],-1) if x_ else 40; xl=np.linspace(0,255,LW); l_=band[i]@np.float32([.3,.59,.11]); band[i]*=(xl/np.maximum(l_,1))[:,None].clip(.3,3)
    if k!='ng': g_=band[0]; band[0]=(g_-g_.mean(1,keepdims=True))*.35+g_.mean(1,keepdims=True)*C.get('hd',1.12)
    key=np.concatenate([hF.ravel()[:,None],np.repeat(fc,3)[:,None]],1); uq,inv=np.unique(key,axis=0,return_inverse=True); hF2=inv.ravel().reshape(-1,3); hv,hk=uq[:,0],uq[:,1]; H2=th0+BAND; LX=2440; hU=np.stack([(LX+4+lu[hv]/255*(LW-8))/th0,(th0+40+hk*48)/H2],-1); hP,hN,gh=hP[hv],hN[hv],gh[hv]
    cl=np.zeros((len(hP),3),np.uint8)
    if C.get('pony'): cl[:,1]=np.round(np.clip(C['tie']-hP[:,1],0,.27)*1.15*SS(-.030,-.058,gh[:,2]-0)*510)
    if k in HAIRCL: cl[:,1]=HAIRCL[k](gh)
    # ── 텍스처 ──
    old=np.median(prep(k)[5][(cls(prep(k)[5],k)==1)],0); HTs=cv2.resize(HT,(SKW,SKH),interpolation=cv2.INTER_AREA).astype(np.float32); u_=hm['UV'][sp]; smp=HT[(u_[:,1]*HT.shape[0]).astype(int).clip(0,HT.shape[0]-1),(u_[:,0]*HT.shape[1]).astype(int).clip(0,HT.shape[1]-1)].astype(float); nw=np.median(smp,0); gain=(old/nw)**C.get('gk',.6); print('살빛 옛',old.round(),'새',nw.round(),'배율',gain.round(3)); wsk=((HTs@np.float32([.3,.59,.11])>90)[...,None]).astype(np.float32); HTs=HTs*(1+(gain-1)*wsk)
    T2=np.zeros((H2,th0,3),np.uint8); T2[:th0]=T; skin_keep=None; T2[th0:]=HAIRC[k]; T2[th0+8:th0+8+SKH,:SKW]=HTs.clip(0,255).round().astype(np.uint8)
    for i in range(4): T2[th0+20+i*48:th0+62+i*48,LX:LX+LW]=band[i][None].clip(0,255).round().astype(np.uint8)
    sU2=np.stack([sU[:,0]*SKW/th0,(th0+8+sU[:,1]*SKH)/H2],-1); UV=m['UV'].copy(); UV[:,1]*=th0/H2
    # ── 무게 ──
    nb=len(d['names']); hd=d['names'].index('Head'); kd0=np.unique(F[(c==1)]); kd=cKDTree(P[kd0]); ds,ix=kd.query(sP,8); wt=1/(ds+.003); full=np.zeros((len(sP),nb))
    for j in range(8):
        for q_ in range(4): np.add.at(full,(np.arange(len(sP)),m['JO'][kd0[ix[:,j]],q_]),wt[:,j]*m['WE'][kd0[ix[:,j]],q_]/255.)
    full/=full.sum(1,keepdims=True); gy=L(sP)[:,1]; up=SS(*C.get('up',(-.034,-.0165)),gy)[:,None]; full*=(1-up); full[:,hd]+=up[:,0]
    ws=np.unique(np.round(z['sP'],5),axis=0,return_inverse=True)[1].ravel(); nws=ws.max()+1; cn=np.bincount(ws,minlength=nws); fw=np.stack([np.bincount(ws,weights=full[:,j],minlength=nws)/np.maximum(cn,1) for j in range(nb)],1)
    e_=ws[np.concatenate([sF[:,[0,1]],sF[:,[1,2]],sF[:,[2,0]]])]; A=sp_.coo_matrix((np.ones(len(e_)),(e_[:,0],e_[:,1])),shape=(nws,)*2).tocsr(); A=A+A.T; D=sp_.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
    for _ in range(10): fw=.5*fw+.5*(D@fw)
    full=fw[ws]
    full/=np.maximum(full.sum(1,keepdims=True),1e-9); jo=np.argsort(-full,1)[:,:4]; we=np.take_along_axis(full,jo,1); we/=we.sum(1,keepdims=True); wi=np.floor(we*255+.5).astype(int); wi[:,0]+=255-wi.sum(1); hj=np.zeros((len(hP),4),int); hj[:]=hd; hw=np.zeros((len(hP),4),int); hw[:,0]=255
    # ── 합치기 ──
    extra=[]
    if k in FILLC: x_=cloth_fill(k,h,q,np.hypot(q[:,0],q[:,2]),np.degrees(np.arctan2(q[:,0],q[:,2])),F,m,c,d,H2,th0,T2); T2[th0+240:th0+300,LX+8:LX+68]=FILLC[k]; x_['UV'][:]=[(LX+38)/th0,(th0+270)/H2]; extra=[(x_['P'],x_['N'],x_['UV'],x_['jo'],x_['we'],x_['CL'],x_['F'])]
    parts=[(P,m['N'],UV,m['JO'],m['WE'],m['CL'],keepF),(sP,sN,sU2,jo,wi,np.zeros((len(sP),3),np.uint8),sF),(hP,hN,hU,hj,hw,cl,hF2)]+extra; O_=[[] for _ in range(7)]; at=0
    for p_ in parts: us=np.unique(p_[6]); rm=np.full(len(p_[0]),-1); rm[us]=np.arange(len(us)); [O_[i].append(np.asarray(p_[i])[us]) for i in range(6)]; O_[6].append(rm[p_[6]]+at); at+=len(us)
    Pa,Na,Ua,Ja,We,Cl,Ia=[np.concatenate(a_) for a_ in O_]; n=len(Pa); big=n>65535; mn,mx=Pa.min(0),Pa.max(0); e2=dict(d); [e2.pop(a_,None) for a_ in('finished',)]
    e2.update(n=int(n),tris=int(len(Ia)),min=mn.tolist(),max=mx.tolist(),pos=b64(np.round((Pa-mn)/(mx-mn)*65535).astype('<u2')),nor=b64(np.round(Na/np.linalg.norm(Na,axis=1,keepdims=True).clip(1e-6)*127).astype('i1')),uv=b64(np.round(Ua.clip(0,1)*65535).astype('<u2')),jo=b64(Ja.astype(np.uint8)),we=b64(We.astype(np.uint8)),cloth=b64(Cl.astype(np.uint8)),idx=b64(Ia.astype('<u4' if big else '<u2')),idx32=bool(big),skinUV=[0,(th0+4)/H2,(SKW+4)/th0,1],ownV=(th0+4)/H2,hd=1)
    if d.get('handUV'): hu=d['handUV']; e2['handUV']=[hu[0],hu[1]*th0/H2,hu[2],hu[3]*th0/H2]
    json.dump(e2,open(O+k+'.json','w'),separators=(',',':'),ensure_ascii=False); Image.fromarray(T2).save(O+k+'.webp',quality=88,method=4); Image.fromarray(tiles(k,C,to_g,hm,HT,fs,gain,h)).save(O+f'face_{k}.webp',quality=90,method=4,exact=True); print(k,'지운 옛 면',kill.sum(),'정점',n,'면',len(Ia),[os.path.getsize(O+x)//1024 for x in (k+'.webp',f'face_{k}.webp')])
import scipy.sparse as sp_, scipy.sparse.csgraph
C_KILL={'mj':lambda c,ce,dc,hs,cl:hs&((c==2)&(ce[:,1]>-.03)|(c==1)&((ce[:,1]>-.006)|((dc<.0060)&(ce[:,1]>-.041)))|(c==3)&((ce[:,1]>-.004))),
 'bh':lambda c,ce,dc,hs,cl:(hs&((c==2)&((ce[:,1]>.016)|((ce[:,2]>-.012)&(ce[:,1]>-.03)))|(c==1)&((ce[:,1]>-.004)|((dc<.0045)&(ce[:,1]>-.034)))|(c==3)&(ce[:,1]>-.012)))|(cl>3)|((c==2)&(ce[:,1]>-.09)),
 'ng':lambda c,ce,dc,hs,cl:hs&((c==2)&((ce[:,1]>.045)|((ce[:,2]>.030)&(np.abs(ce[:,0])<.026)&(ce[:,1]>.004)))|(c==1)&((ce[:,1]>.036)|((dc<.0050)&(ce[:,1]>.004)))|(c==3)&(ce[:,1]>.052))}
HAIRCL={'bh':lambda g:np.where(g[:,2]<.03,np.round(np.clip(-.006-g[:,1],0,.32)*510).clip(0,255),0)}
if __name__=='__main__':
    for k in sys.argv[1:]: fit(k)
