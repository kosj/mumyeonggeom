import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
import sys; sys.path.insert(0,WORK+'up/lib'); import ncnn, numpy as np, time
B=WORK+'up/models/'
def net(name='realesrgan-x4plus-anime'):
    n=ncnn.Net(); n.opt.use_vulkan_compute=False; n.opt.num_threads=4; n.load_param(B+name+'.param'); n.load_model(B+name+'.bin'); return n
def up(n,im,pad=12,tile=192,s=4):   # im: HxWx3 uint8 → 4배
    H,W=im.shape[:2]; o=np.zeros((H*s,W*s,3),np.float32); q=np.pad(im,((pad,pad),(pad,pad),(0,0)),'reflect').astype(np.float32)/255
    for y in range(0,H,tile):
        for x in range(0,W,tile):
            h,w=min(tile,H-y),min(tile,W-x); c=np.ascontiguousarray(q[y:y+h+2*pad,x:x+w+2*pad].transpose(2,0,1)); ex=n.create_extractor(); ex.input('data',ncnn.Mat(c).clone()); r,out=ex.extract('output'); a=np.array(out).transpose(1,2,0); o[y*s:(y+h)*s,x*s:(x+w)*s]=a[pad*s:(pad+h)*s,pad*s:(pad+w)*s]
    return (o.clip(0,1)*255).round().astype(np.uint8)
if __name__=='__main__':
    from PIL import Image
    im=np.asarray(Image.open(R+'b3d/face_mj.webp').convert('RGB')); a=im[:,1152:]; t=time.time(); N=net(); b=up(N,a); print(b.shape,time.time()-t)
    c=np.asarray(Image.fromarray(a).resize((192,192),Image.LANCZOS)); d=up(N,c); 
    S=WORK+''; o=Image.new('RGB',(2700,900)); 
    for i,q in enumerate((a,b,d)): h=q.shape[0]; k=h/384; o.paste(Image.fromarray(q[int(60*k):int(330*k),int(40*k):int(310*k)]).resize((896,896),3),(i*900,0))
    o.save(S+'cc.jpg',quality=92)
