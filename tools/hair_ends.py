"""남궁현의 머리 끝을 뿌리와 같은 먹빛으로 맞춘다(b3d/bh.webp 를 고쳐 쓴다. 원본에 한 번만 돌린다).
  python3 tools/hair_ends.py

왜: 생성된 텍스처는 머리 끝으로 갈수록 희어진다. 멀리서는 윤기처럼 보이지만, 가까이서는 옷깃에 떨어진 회보라색 헝겊 조각처럼 보였다.
방법: 천 무게(cloth.py 의 '매달림')가 있는 삼각형 = 늘어진 머리카락이 쓰는 텍스처 칸만 골라, 밝은 쪽을 눌러 어둡게 한다. 결(밝고 어두운 차이)은 조금 남긴다."""
import os, json, base64
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); P = os.path.join(R, 'b3d', 'bh.webp')
d = json.load(open(os.path.join(R, 'battle-src', 'b3d_src', 'bh.json'))); g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t)
uv = g('u2', 'uv').reshape(-1, 2) / 65535; I = g('u4' if d['idx32'] else 'u2', 'idx').reshape(-1, 3).astype(int); hang = g('u1', 'cloth').reshape(-1, 3)[:, 1].astype(float)
im = Image.open(P).convert('RGB'); W, H = im.size; q = uv * [W, H]; h = hang[I].mean(1) > 24
hair, rest = Image.new('L', (W, H)), Image.new('L', (W, H)); a, b = ImageDraw.Draw(hair), ImageDraw.Draw(rest)
for t, on in zip(I, h): (a if on else b).polygon([tuple(q[i]) for i in t], fill=255)
M = np.asarray(hair.filter(ImageFilter.MaxFilter(7))).astype(float) / 255; M *= (np.asarray(rest) == 0) | (np.asarray(hair) > 0)   # 이음매가 새지 않게 넓히되 옷이 쓰는 칸은 건드리지 않는다
T = np.asarray(im).astype(float); L = T @ [.299, .587, .114]; N = np.where(L > 58, 58 + (L - 58) * .16, L)[..., None]
new = N * np.array([.985, .995, 1.07]); M = np.asarray(Image.fromarray((M * 255).astype('u1')).filter(ImageFilter.GaussianBlur(1))).astype(float)[..., None] / 255
Image.fromarray(np.clip(T * (1 - M) + new * M, 0, 255).astype('u1')).save(P, quality=90, method=6)
print('머리 삼각형', int(h.sum()), '고친 칸', round(float(M.mean()) * 100, 2), '%')
