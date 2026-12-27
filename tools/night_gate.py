#!/usr/bin/env python3
"""서장의 그림을 글에 맞춘다: '달도 없는 밤'의 달을 지우고, 습격 전 그림에서는 불길까지 지운다.

쓰는 법: python3 tools/night_gate.py <원본 폴더> <결과 폴더>
원본 폴더에는 gate.jpg gate_father.jpg gate_masked.jpg 가 있어야 한다(달이 떠 있던 처음 그림).
만드는 것: gate(불 없는 문), gate_burn(달만 지운 불타는 문), gate_father(불 없는 배경), gate_masked(달만)
필요: opencv-python-headless, numpy"""
import sys, os
import cv2, numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
G = lambda a, s: cv2.GaussianBlur(a.astype(np.float32), (0, 0), s)

def grid(im):
    H, W = im.shape[:2]; Y, X = np.mgrid[0:H, 0:W].astype(np.float32); return H, W, X / W, Y / H

def zone(im, polys):
    H, W = im.shape[:2]; m = np.zeros((H, W), np.uint8)
    for p in polys: cv2.fillPoly(m, [np.array([[p[i] * W / 100, p[i + 1] * H / 100] for i in range(0, len(p), 2)], np.int32)], 1)
    return m.astype(np.float32)

def clone(dst, cx, cy, sx, sy, rx, ry):
    """옆 하늘을 옮겨 심어 달과 달무리를 지운다"""
    H, W = dst.shape[:2]; cx, cy, sx, sy = int(cx * W), int(cy * H), int(sx * W), int(sy * H)
    p = dst[sy - ry:sy + ry, sx - rx:sx + rx].copy(); m = np.zeros(p.shape[:2], np.uint8); cv2.ellipse(m, (rx, ry), (rx - 3, ry - 3), 0, 0, 360, 255, -1)
    return cv2.seamlessClone(p, dst, m, (cx, cy), cv2.NORMAL_CLONE)

def nomoon(im, cx, cy, r, sx, sy, k=.32):
    H, W, X, Y = grid(im); m = np.zeros((H, W), np.float32); cv2.circle(m, (int(cx * W), int(cy * H)), int(r * W), 1, -1)
    o = im.astype(np.float32) * (1 - np.clip(G(m, 34) * 2.2, 0, 1) * k)[..., None]
    o = clone(o.clip(0, 255).astype(np.uint8), cx, cy, sx, sy, int(r * W * 2.15), int(r * W * 1.8)); return o, m

def nofire(im, z, seed=3):
    """z 안의 불빛을 지우고 밤빛으로 가라앉힌다"""
    H, W, X, Y = grid(im); f = im.astype(np.float32); b, g, r = f[..., 0], f[..., 1], f[..., 2]
    hot = np.clip((r - b - 14) / 36, 0, 1) * np.clip((r - 58) / 45, 0, 1)
    m = (hot * z > .18).astype(np.uint8) * 255; m = cv2.dilate(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
    m[z < .5] = 0
    q = cv2.inpaint(cv2.resize(im, (W // 2, H // 2), interpolation=cv2.INTER_AREA), cv2.resize(m, (W // 2, H // 2), interpolation=cv2.INTER_NEAREST), 7, cv2.INPAINT_TELEA)
    q = cv2.resize(q, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32); rng = np.random.default_rng(seed)
    q += (G(rng.normal(0, 1, (H, W)), 1.2) * 9 + G(rng.normal(0, 1, (H, W)), 4) * 22)[..., None]
    q = q.mean(2, keepdims=True) * np.array([1.18, 1., .86], np.float32) * .92
    zs = np.clip(G(z, 2.5) * 1.6 - .6, 0, 1); M = (m / 255).astype(np.float32); a = (G(M, 3) * zs)[..., None]; o = f * (1 - a) + q * a
    h = (np.clip(G(np.clip(G(M, 26) * 1.7, 0, 1), 6), 0, 1) * zs)[..., None]; o = o * (1 - h) + o.mean(2, keepdims=True) * np.array([1.22, 1., .84], np.float32) * .86 * h
    blob = np.clip(G(M, 9) * 1.25, 0, 1) * zs                                    # 메운 자리의 뿌연 덩어리를 어둡고 결 있게
    cl = sum(cv2.resize(rng.random((max(2, H // k), max(2, W // k))).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC) * w for k, w in ((90, .5), (40, .3), (16, .2)))
    o *= (1 - blob * (.30 + .42 * cl))[..., None]
    lay = np.zeros((H, W), np.float32)
    for _ in range(520):                                                          # 지운 자리에 눈송이를 다시 흩는다
        x, y = int(rng.integers(0, W)), int(rng.integers(0, int(H * .6)))
        if blob[y, x] > .25: cv2.circle(lay, (x, y), int(rng.integers(1, 3)), float(rng.uniform(.35, .9)), -1, cv2.LINE_AA)
    lay = (G(lay, .7) * zs)[..., None]; return (o * (1 - lay) + np.array([205, 196, 190], np.float32) * lay).clip(0, 255).astype(np.uint8)

def shut(o, im, x0, x1, y0, y1, sx):
    """문틈에 옆 문짝을 옮겨 심어 닫는다"""
    H, W = im.shape[:2]; x0, x1, y0, y1, sx = int(x0 * W), int(x1 * W), int(y0 * H), int(y1 * H), int(sx * W); w = x1 - x0
    s = im[y0:y1, sx:sx + w].astype(np.float32).mean(2, keepdims=True) * np.array([1.12, 1., .93], np.float32) * .8
    seam = np.ones((y1 - y0, w), np.float32); seam[:, w // 2 - 2:w // 2 + 2] = .28; s *= G(seam, 1.1)[..., None]
    e = np.zeros((y1 - y0, w), np.float32); e[3:-2, 3:-3] = 1; e = G(e, 2)[..., None]; f = o.astype(np.float32); f[y0:y1, x0:x1] = f[y0:y1, x0:x1] * (1 - e) + s * e; return f.clip(0, 255).astype(np.uint8)

def save(n, o): cv2.imwrite(os.path.join(OUT, 'bg_%s.png' % n), o)
rd = lambda n: cv2.imread(os.path.join(SRC, n + '.jpg'))

im = rd('gate'); H, W, X, Y = grid(im); nm, _ = nomoon(im, .881, .118, .027, .70, .10); save('gate_burn', nm)
z = (Y < .56).astype(np.float32); z[(X > .36) & (X < .44) & (Y > .38) & (Y < .7)] = 1
for cx, cy in ((.285, .545), (.565, .58)): z[(X - cx) ** 2 + ((Y - cy) * H / W) ** 2 < .0015] = 0
save('gate', shut(nofire(nm, z), im, .379, .421, .415, .69, .4335))

im = rd('gate_father'); nm, _ = nomoon(im, .892, .072, .021, .70, .075)
z = zone(nm, [[0, 0, 38.5, 0, 37, 4, 35.5, 9, 34, 9, 32, 22, 0, 9], [44.6, 6, 58, 9, 60, 25, 57.5, 29, 53, 27, 48, 20, 47, 12], [72, 32, 100, 30, 100, 62, 72, 55], [76, 12, 90, 12, 90, 26, 76, 26]])
save('gate_father', nofire(nm, z, 5))
im = rd('gate_masked'); nm, _ = nomoon(im, .876, .118, .028, .66, .10); save('gate_masked', nm)
