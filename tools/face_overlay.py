"""표정 덧그림: 원래 얼굴(앞에서 본 그림)과 편집본을 맞추고(자리·색) 얼굴 가운데만 남겨 b3d/face_<인물>.webp (화남|놀람|눈감음 가로 세 칸, 알파=덮을 자리)"""
import numpy as np, cv2, sys, os
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; F=sys.argv[1].rstrip('/')+'/'   # 앞에서 본 얼굴과 편집본이 든 폴더
Q={'mj':(0,0),'bh':(1,0),'ng':(0,1),'mask':(1,1)}; N=384
# 덮을 자리: (가운데 x, 가운데 y, 반너비, 반높이) 0~1. 눈썹 위에서 입 아래까지
OV={'mj':(.46,.50,.385,.36),'bh':(.475,.44,.37,.38),'ng':(.49,.345,.415,.415),'mask':(.45,.45,.40,.21)}
out={}
for m,(qx,qy) in Q.items():
    base=np.asarray(Image.open(F+m+'.png').convert('RGB').resize((512,512),Image.LANCZOS)).astype(np.float32); tiles=[]
    yy,xx=np.mgrid[0:512,0:512]/512.; cx,cy,rx,ry=OV[m]; e=((xx-cx)/rx)**4+((yy-cy)/ry)**4; al=np.clip((1-e)/.55,0,1); al=al*al*(3-2*al)
    for n in ('fury','shock','closed'):
        im=np.asarray(Image.open(F+n+'.png').convert('RGB')); h=im.shape[0]//2; im=cv2.resize(im[qy*h:(qy+1)*h,qx*h:(qx+1)*h],(512,512),interpolation=cv2.INTER_AREA).astype(np.float32)
        # 자리 맞추기: 표정이 바뀌지 않는 곳(코·볼 가장자리·머리)으로 아핀 변환을 찾는다
        g0,g1=[cv2.GaussianBlur(cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_RGB2GRAY),(0,0),1.5) for a in (base,im)]; M=np.eye(2,3,dtype=np.float32); mk=np.full((512,512),255,np.uint8)
        cv2.ellipse(mk,(int(cx*512),int((cy+.17)*512)),(130,70),0,0,360,0,-1)
        try: cc,M=cv2.findTransformECC(g0,g1,M,cv2.MOTION_AFFINE,(3,200,1e-6),mk,5)
        except cv2.error as x: cc=0; print('못 맞춤',m,n)
        d=np.abs(M-np.eye(2,3)).max(0)
        if abs(M[0,2])>30 or abs(M[1,2])>30 or abs(M[0,0]-1)>.08: print('변환이 커서 버림',m,n,M.round(3).tolist()); M=np.eye(2,3,dtype=np.float32)
        im=cv2.warpAffine(im,M,(512,512),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
        lo=lambda a:cv2.GaussianBlur(a,(0,0),46); im=np.clip(im*np.clip((lo(base)+4)/(lo(im)+4),.75,1.35),0,255)
        dif=np.abs(im-base).mean(2); print(m,n,'일치도 %.3f'%cc,'이동 %.1f,%.1f'%(M[0,2],M[1,2]),'차이 %.1f'%dif[al>.5].mean())
        a=al.copy()
        if n=='closed': b=((xx-cx)/rx)**4+((yy-(cy-(.0 if m=='mask' else .15)))/(.15))**4; b=np.clip((1-b)/.55,0,1); a=np.minimum(a,b*b*(3-2*b))   # 눈감음은 눈 둘레만(깜빡일 때 입이 움직이지 않게)
        tiles.append(cv2.resize(np.dstack([im,a*255]).clip(0,255).astype(np.uint8),(N,N),interpolation=cv2.INTER_AREA))
    A=np.hstack(tiles); Image.fromarray(A,'RGBA').save(R+f'b3d/face_{m}.webp',quality=84,method=6,exact=True); print(m,os.path.getsize(R+f'b3d/face_{m}.webp'))
    comp=[cv2.resize(base,(N,N))]+[cv2.resize(base,(N,N))*(1-t[...,3:]/255.)+t[...,:3]*(t[...,3:]/255.) for t in tiles]; out[m]=np.hstack(comp)
Image.fromarray(np.vstack(list(out.values())).astype(np.uint8)).save(F+'faces.jpg',quality=88)
