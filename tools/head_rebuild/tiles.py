import os,sys; WORK=os.environ.get('HEAD_WORK','/tmp/head_work').rstrip('/')+'/'; R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'
from sr import *; from PIL import Image; import cv2, os
O=WORK+'up/t/'; os.makedirs(O,exist_ok=True); N=net()
for k in ('mj','bh','ng','mask'):
    im=np.asarray(Image.open(R+f'b3d/face_{k}.webp').convert('RGB'))
    for j in range(4):
        a=im[:,j*384:(j+1)*384]; c=cv2.resize(a,(224,224),interpolation=cv2.INTER_AREA); b=up(N,c); b=cv2.resize(b,(768,768),interpolation=cv2.INTER_AREA); Image.fromarray(b).save(O+f'{k}_{j}.png')
