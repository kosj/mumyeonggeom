#!/usr/bin/env python3
"""살아 있는 배경용 지도를 만든다: tools/live.json → images/anim/d_<그림>.webp (320×180, 무손실)

R: 깊이(0 멀다 ~ 255 가깝다)  G: 불빛(깜빡임·아지랑이)  B: 128 위는 물결, 128 아래는 바람에 흔들리는 정도
인물의 윤곽은 GrabCut 으로 그림에 맞춰 다듬고, 앞의 것을 조금 부풀려 카메라가 움직일 때 테두리가 찢기지 않게 한다.
쓰는 법: python3 tools/make_depth.py [그림 …]     (--sheet 파일: 결과를 한 장에 모아 본다)
필요: opencv-python-headless, numpy"""
import json, os, sys
import cv2, numpy as np
from multiprocessing import Pool
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 640, 360

def poly(p):
    m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.array([[p[i] * W / 100, p[i + 1] * H / 100] for i in range(0, len(p), 2)], np.int32)], 255)
    return m

def cut(img, m):
    """손으로 짚은 윤곽 m 을 그림에 맞춘다"""
    k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
    g = np.full((H, W), cv2.GC_BGD, np.uint8)
    g[cv2.dilate(m, k(25)) > 0] = cv2.GC_PR_BGD; g[m > 0] = cv2.GC_PR_FGD
    d = cv2.distanceTransform(m, cv2.DIST_L2, 3); g[d > max(6, d.max() * .45)] = cv2.GC_FGD
    try: cv2.grabCut(img, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
    except cv2.error: return m
    r = np.where((g == cv2.GC_FGD) | (g == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    r = cv2.morphologyEx(cv2.morphologyEx(r, cv2.MORPH_CLOSE, k(9)), cv2.MORPH_OPEN, k(5))
    a, b = (r > 0).sum(), (m > 0).sum()
    return r if .45 * b < a < 1.6 * b else m      # 너무 어긋나면 손으로 짚은 것을 쓴다

def make(job):
    key, c = job
    img = cv2.imread(os.path.join(ROOT, 'images/anim/bg_%s.jpg' % key)); img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA)
    y = np.linspace(0, 100, H)[:, None]; h, g = c.get('h', 60), c.get('g', .8)
    dep = np.repeat(np.where(y > h, .12 + (g - .12) * np.clip((y - h) / max(1e-3, 100 - h), 0, 1) ** .8, 0), W, 1).astype(np.float32)
    lay = lambda d, m, s: (cv2.GaussianBlur((m / 255).astype(np.float32), (0, 0), s), d)
    solid = np.zeros((H, W), np.uint8)
    for kind, soft in (('box', 5), ('fig', 2.5), ('near', 9)):
        for p in c.get(kind, []):
            m = poly(p[1:])
            if kind == 'fig': m = cut(img, m); solid |= m; m = cv2.dilate(m, np.ones((9, 9), np.uint8))
            if kind == 'near': solid |= m
            a, d = lay(p[0], m, soft); dep = dep * (1 - a) + d * a
    dep = cv2.GaussianBlur(dep, (0, 0), 3)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32); hh, ss, vv = hsv[..., 0], hsv[..., 1] / 255, hsv[..., 2] / 255
    fire = ((hh < 28) * np.clip((vv - .5) / .35, 0, 1) * np.clip((ss - .38) / .25, 0, 1)).astype(np.float32) * c.get('fire', 0)
    fire[solid > 0] *= .25
    fire = np.clip(cv2.GaussianBlur(fire, (0, 0), 2) * .8 + cv2.GaussianBlur(fire, (0, 0), 14) * .9 + cv2.GaussianBlur(fire, (0, 0), 40) * .7, 0, 1)
    body = cv2.GaussianBlur((cv2.dilate(solid, np.ones((7, 7), np.uint8)) / 255).astype(np.float32), (0, 0), 2)
    mv = np.zeros((H, W), np.float32)
    for p in c.get('water', []): mv = np.maximum(mv, cv2.GaussianBlur((poly(p[1:]) / 255).astype(np.float32), (0, 0), 5) * p[0] * (1 - body))
    sw = np.zeros((H, W), np.float32)
    for p in c.get('sway', []):
        m = poly(p[1:]); q = (np.where(m.any(1))[0]); t = np.zeros((H, 1), np.float32); t[q[0]:q[-1] + 1, 0] = np.linspace(.15, 1, len(q))   # 매단 위쪽은 덜, 아래쪽은 더 흔들린다
        sw = np.maximum(sw, cv2.GaussianBlur((m / 255).astype(np.float32) * t, (0, 0), 7) * p[0])
    b = np.where(mv > sw, 128 + mv * 127, 128 - sw * 127)
    out = np.dstack([b, fire * 255, dep * 255]).clip(0, 255).astype(np.uint8); out = cv2.resize(out, (320, 180), interpolation=cv2.INTER_AREA)
    f = os.path.join(ROOT, 'images/anim/d_%s.webp' % key)
    from PIL import Image
    Image.fromarray(out[..., ::-1]).save(f, lossless=True, quality=100, method=6)
    return key, img, out, os.path.getsize(f)

if __name__ == '__main__':
    A = sys.argv[1:]; sheet = None
    if '--sheet' in A: i = A.index('--sheet'); sheet = A[i + 1]; del A[i:i + 2]
    C = {k: v for k, v in json.load(open(os.path.join(ROOT, 'tools/live.json'), encoding='utf-8')).items() if k != '_' and (not A or k in A)}
    with Pool(min(4, os.cpu_count() or 1)) as p: R = p.map(make, C.items())
    print('%d장 %d KB' % (len(R), sum(r[3] for r in R) // 1024))
    if sheet:
        T = []
        for k, img, o, _ in R:
            a = cv2.resize(img, (320, 180)); d = cv2.applyColorMap(o[..., 2], cv2.COLORMAP_TURBO); a = cv2.addWeighted(a, .45, d, .55, 0)
            m = cv2.resize(img, (320, 180)) // 3; m[..., 2] = np.maximum(m[..., 2], o[..., 1]); b = o[..., 0].astype(int); m[..., 0] = np.maximum(m[..., 0], np.clip((b - 128) * 2, 0, 255)); m[..., 1] = np.maximum(m[..., 1], np.clip((128 - b) * 2, 0, 255))
            t = np.hstack([a, m]); cv2.putText(t, k, (4, 14), 0, .45, (255, 255, 255), 1); T.append(t)
        while len(T) % 3: T.append(np.zeros_like(T[0]))
        cv2.imwrite(sheet, np.vstack([np.hstack(T[i:i + 3]) for i in range(0, len(T), 3)]))
