"""전장 배경의 옆 폭을 만든다: python3 tools/sideplate.py <옆 풍경 원본 폴더>  → b3d/side_<전장>.webp

왜: 예전에는 가운데 그림을 거울처럼 뒤집어 옆 폭에 이어 붙여서, 달이 셋 뜨고 나무가 좌우 대칭으로 섰다.
옆 폭은 따로 그린 그림이다. 색을 가운데 그림에 맞추고(높이별 평균·대비), 두 그림이 O 만큼 겹치는 자리에서 가장 비슷한 선을 찾아
굵은 결은 넓게, 잔결은 좁게 섞는다(다중 대역 합성). 거울상도, 흐릿하게 번진 띠도 없다.
만들어지는 그림의 가로 = [가운데 그림의 오른쪽 끝 O | 옆 폭 K | 가운데 그림의 왼쪽 끝 O]. 셰이더(stage3d.js)가 같은 O·K 로 읽는다."""
import sys, os
import numpy as np
import cv2
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1280, 720
O, K = .15, .9623   # 겹치는 폭, 옆 폭이 덮는 넓이(가운데 그림의 가로 = 1). K = tan(36°) / stage3d.js 의 HALF
E0, WT, WO = (1 - K) / 2, round(W * (K + 2 * O)), round(W * O)
# 지평선 높이(위에서 0~1): 가운데 그림(stage3d.js 의 yh)과 옆 그림. 세로로 밀고 늘려 맞춘다
YH = {'peak': (.42, .36), 'bamboo': (.55, .62), 'arena': (.46, .50), 'pavilion': (.45, .43), 'valley': (.55, .66), 'hall': (.56, .62)}
SAT = {'peak': .5}
STR = {'valley': .45, 'arena': .8}   # 색을 얼마나 따를까(가운데 그림의 앞쪽에 붉은 매화·분홍 꽃이 몰려 있는 곳은 덜)

def bands(a, n=24):   # 높이별 평균·표준편차(부드럽게)
    q = a.reshape(n, a.shape[0] // n, a.shape[1], 3); m, s = q.mean((1, 2)), q.std((1, 2)); k = np.array([1, 4, 6, 4, 1]) / 16
    f = lambda v: np.stack([np.convolve(np.pad(v[:, c], 2, 'edge'), k, 'valid') for c in range(3)], 1); m, s = f(f(m)), f(f(s))
    y = np.linspace(0, n - 1, a.shape[0]); up = lambda v: np.stack([np.interp(y, np.arange(n), v[:, c]) for c in range(3)], 1)[:, None]
    return up(m), up(s)

def seam(A, B, lo, hi):   # 두 그림이 가장 비슷한 세로 선(위에서 아래로 이어지는 가장 싼 길): 각 줄의 x
    a, b = cv2.GaussianBlur(A, (0, 0), 2), cv2.GaussianBlur(B, (0, 0), 2); gx = lambda q: cv2.Sobel(q.mean(2), cv2.CV_32F, 1, 0) ; e = np.abs(a - b).mean(2) + .5 * np.abs(gx(a)) + .5 * np.abs(gx(b)); e = e[:, lo:hi] + np.linspace(14, 0, hi - lo)[None]   # 되도록 가운데 그림을 덜 건드리는 쪽으로
    D = e.copy(); w = hi - lo
    for y in range(1, len(D)): p = D[y - 1]; D[y] += np.minimum(p, np.minimum(np.r_[1e9, p[:-1]], np.r_[p[1:], 1e9]))
    x = int(D[-1].argmin()); out = [x]
    for y in range(len(D) - 2, -1, -1): l, r = max(0, x - 1), min(w, x + 2); x = l + int(D[y, l:r].argmin()); out.append(x)
    return np.array(out[::-1]) + lo

def blend(A, B, m, n=6):   # 라플라시안 피라미드로 섞는다. m = A 의 몫
    m = np.repeat(m[..., None], 3, 2).astype(np.float32); ga, gb, gm = [A], [B], [m]
    for _ in range(n): ga.append(cv2.pyrDown(ga[-1])); gb.append(cv2.pyrDown(gb[-1])); gm.append(cv2.pyrDown(gm[-1]))
    o = ga[n] * gm[n] + gb[n] * (1 - gm[n])
    for i in range(n - 1, -1, -1): z = ga[i].shape[1::-1]; la, lb = ga[i] - cv2.pyrUp(ga[i + 1], dstsize=z), gb[i] - cv2.pyrUp(gb[i + 1], dstsize=z); o = cv2.pyrUp(o, dstsize=z) + la * gm[i] + lb * (1 - gm[i])
    return o

def main(src):
    for k, (yc, ys) in YH.items():
        C = np.asarray(Image.open(f'{R}/images/anim/bg_{k}.jpg').convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32)
        im = Image.open(f'{src}/{k}.png').convert('RGB').resize((WT, H), Image.LANCZOS); A = np.asarray(im).astype(np.float32)
        y = (np.arange(H) + .5) / H; v = np.where(y < yc, y / yc * ys, ys + (y - yc) / (1 - yc) * (1 - ys)) * H - .5   # 지평선 맞추기
        i = np.clip(v, 0, H - 1.001); j = i.astype(int); f = (i - j)[:, None, None]; A = A[j] * (1 - f) + A[np.minimum(j + 1, H - 1)] * f
        if k in SAT: A = A.mean(2, keepdims=True) * (1 - SAT[k]) + A * SAT[k]
        # 색: 가운데 그림의 오른쪽·왼쪽 끝 넓이만큼을 본으로, 왼쪽 끝에서 오른쪽 끝으로 서서히 옮겨 간다
        e = int(W * .3); mr, sr = bands(C[:, -e:]); ml, sl = bands(C[:, :e]); ma, sa = bands(A); t = np.linspace(0, 1, WT)[None, :, None]; t = t * t * (3 - 2 * t)
        # 달·해처럼 한 점만 밝은 곳에 끌려가지 않게 대비는 조금만 따른다
        M, D = mr * (1 - t) + ml * t, sr * (1 - t) + sl * t; g = np.clip(D.mean(2, keepdims=True) / np.maximum(sa.mean(2, keepdims=True), 4), .6, 1.25); q = STR.get(k, 1.0); M = ma * (1 - q) + M * q; g = 1 + (g - 1) * q; B = np.clip((A - ma) * g + M, 0, 255)
        # 겹치는 자리: 양 끝은 가운데 그림 그대로, 안쪽으로 갈수록 옆 그림
        X = np.arange(WT, dtype=np.float32); u = np.where(X < WT / 2, (1 - E0 - O) * W + X, E0 * W + X - (WT - WO)); F = cv2.remap(C, np.repeat(u[None], H, 0).astype(np.float32), np.repeat(np.arange(H, dtype=np.float32)[:, None], WT, 1), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        B = B.astype(np.float32); a, b = int(WO * .22), int(WO * .98); x0, x1 = seam(F, B, a, b), WT - 1 - seam(F[:, ::-1], B[:, ::-1], a, b); X = X[None]
        m = ((X < x0[:, None]) | (X > x1[:, None])).astype(np.float32); G = blend(F.astype(np.float32), B, m); e = np.clip((np.minimum(X, WT - 1 - X) - 3) / (WO * .2), 0, 1)[..., None]; B = F * (1 - e) + G * e
        o = Image.fromarray(B.clip(0, 255).astype(np.uint8)); p = f'{R}/b3d/side_{k}.webp'; o.save(p, quality=80, method=6); print(k, os.path.getsize(p))

main(sys.argv[1])
