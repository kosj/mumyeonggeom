"""전장 배경의 옆 폭을 만든다: python3 tools/sideplate.py <옆 풍경 원본 폴더>  → b3d/side_<전장>.webp

왜: 예전에는 가운데 그림을 거울처럼 뒤집어 옆 폭에 이어 붙여서, 달이 셋 뜨고 나무가 좌우 대칭으로 섰다.
옆 폭은 따로 그린 그림이다. 색만 가운데 그림에 맞춘다(높이별 평균·대비). 이음매는 stage3d.js 의 셰이더가 안개처럼 녹인다.
왼쪽 끝 = 가운데 그림의 오른쪽에 이어지고, 오른쪽 끝 = 가운데 그림의 왼쪽에 이어진다."""
import sys, os
import numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1280, 720
# 지평선 높이(위에서 0~1): 가운데 그림(stage3d.js 의 yh)과 옆 그림. 세로로 밀고 늘려 맞춘다
YH = {'peak': (.42, .36), 'bamboo': (.55, .62), 'arena': (.46, .50), 'pavilion': (.45, .43), 'valley': (.55, .66), 'hall': (.56, .62)}
SAT = {'peak': .5}
STR = {'valley': .45, 'arena': .8}   # 색을 얼마나 따를까(가운데 그림의 앞쪽에 붉은 매화·분홍 꽃이 몰려 있는 곳은 덜)

def bands(a, n=24):   # 높이별 평균·표준편차(부드럽게)
    q = a.reshape(n, a.shape[0] // n, a.shape[1], 3); m, s = q.mean((1, 2)), q.std((1, 2)); k = np.array([1, 4, 6, 4, 1]) / 16
    f = lambda v: np.stack([np.convolve(np.pad(v[:, c], 2, 'edge'), k, 'valid') for c in range(3)], 1); m, s = f(f(m)), f(f(s))
    y = np.linspace(0, n - 1, a.shape[0]); up = lambda v: np.stack([np.interp(y, np.arange(n), v[:, c]) for c in range(3)], 1)[:, None]
    return up(m), up(s)

def main(src):
    for k, (yc, ys) in YH.items():
        C = np.asarray(Image.open(f'{R}/images/anim/bg_{k}.jpg').convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32)
        im = Image.open(f'{src}/{k}.png').convert('RGB').resize((W, H), Image.LANCZOS); A = np.asarray(im).astype(np.float32)
        y = (np.arange(H) + .5) / H; v = np.where(y < yc, y / yc * ys, ys + (y - yc) / (1 - yc) * (1 - ys)) * H - .5   # 지평선 맞추기
        i = np.clip(v, 0, H - 1.001); j = i.astype(int); f = (i - j)[:, None, None]; A = A[j] * (1 - f) + A[np.minimum(j + 1, H - 1)] * f
        if k in SAT: A = A.mean(2, keepdims=True) * (1 - SAT[k]) + A * SAT[k]
        # 색: 가운데 그림의 오른쪽·왼쪽 끝 넓이만큼을 본으로, 왼쪽 끝에서 오른쪽 끝으로 서서히 옮겨 간다
        e = int(W * .3); mr, sr = bands(C[:, -e:]); ml, sl = bands(C[:, :e]); ma, sa = bands(A); t = np.linspace(0, 1, W)[None, :, None]; t = t * t * (3 - 2 * t)
        # 달·해처럼 한 점만 밝은 곳에 끌려가지 않게 대비는 조금만 따른다
        M, D = mr * (1 - t) + ml * t, sr * (1 - t) + sl * t; g = np.clip(D.mean(2, keepdims=True) / np.maximum(sa.mean(2, keepdims=True), 4), .6, 1.25); q = STR.get(k, 1.0); M = ma * (1 - q) + M * q; g = 1 + (g - 1) * q; B = np.clip((A - ma) * g + M, 0, 255)
        o = Image.fromarray(B.clip(0, 255).astype(np.uint8)); p = f'{R}/b3d/side_{k}.webp'; o.save(p, quality=80, method=6); print(k, os.path.getsize(p))

main(sys.argv[1])
