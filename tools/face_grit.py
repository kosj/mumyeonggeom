"""이 악문 입을 또렷하게 다시 그린다: b3d/face_<인물>.webp 첫 칸(화남)의 입 자리에 입술 선·윗니와 아랫니·다문 선을 덧칠한다. face_overlay.py 다음에 한 번 돌린다"""
import os, numpy as np, cv2
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; K = 6
# 왼 입꼬리 x, 오른 입꼬리 x, 입꼬리 y, 윗입술 선 y, 인중 아래 y, 아랫입술 선 y, 이 빛깔, 입술 빛깔
P = {'mj': (121, 234, 276, 262.5, 266, 289, (222, 209, 197), (192, 116, 104)), 'bh': (124, 236, 258, 244, 248, 272, (232, 222, 217), (210, 142, 134)), 'ng': (116, 251, 240, 225.5, 229.5, 253.5, (208, 190, 176), (160, 86, 76))}
def spline(p, n=400):   # 점들을 지나는 매끈한 선
    p = np.array(p, float); t = np.linspace(0, 1, len(p)); q = np.linspace(0, 1, n); out = []
    for c in p.T: out.append(np.interp(q, t, c))
    o = np.stack(out, 1); k = n // len(p) | 1; w = np.hanning(k + 2)[1:-1]; w /= w.sum(); e = np.pad(o, ((k // 2, k // 2), (0, 0)), 'edge'); return np.stack([np.convolve(e[:, i], w, 'valid') for i in (0, 1)], 1)
for m, (xl, xr, yc, yt, yq, yb, tooth, lip) in P.items():
    im = Image.open(R + 'b3d/face_%s.webp' % m).convert('RGBA'); A = np.asarray(im).astype(np.float32); x0, y0, x1, y1 = xl - 12, int(yt) - 14, xr + 12, int(yb) + 16; c = cv2.resize(A[y0:y1, x0:x1, :3], None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC); h, w = c.shape[:2]; cx = (xl + xr) / 2 - 1; W = (xr - xl) / 2
    T = lambda q: ((np.asarray(q) - [x0, y0]) * K); up = spline([(xl, yc), (cx - W * .80, yt + 4), (cx - W * .50, yt), (cx - W * .20, yt + .6), (cx, yq), (cx + W * .20, yt + .6), (cx + W * .50, yt), (cx + W * .80, yt + 4), (xr, yc)]); lo = spline([(xr, yc), (cx + W * .78, yb - 5), (cx + W * .42, yb - .6), (cx, yb), (cx - W * .42, yb - .6), (cx - W * .78, yb - 5), (xl, yc)])
    X = np.arange(w) / K + x0; Y = np.arange(h)[:, None] / K + y0; yu = np.interp(X, up[:, 0], up[:, 1]); yl = np.interp(X, lo[::-1, 0], lo[::-1, 1]); u = np.abs(X - cx) / W; G = lambda z, s: cv2.GaussianBlur(z.astype(np.float32), (0, 0), s * K)
    op = np.zeros((h, w), np.float32); cv2.fillPoly(op, [np.round(T(np.vstack([up, lo]))).astype(np.int32)], 1, cv2.LINE_AA); op = G(op, .18)[..., None]
    # 입술 살: 선의 위아래로 엷게
    band = lambda d, r: np.exp(-(d / r) ** 2); ok = ((X > xl) & (X < xr)) * np.clip((1 - u) * 5, 0, 1); lu = np.where(Y < yu, band(yu - Y - 2.4, 2.8), 0) * ok; ll = np.where(Y > yl, band(Y - yl - 4.0, 3.6), 0) * ok * np.clip((1 - u) * 2.2, 0, 1)
    L = np.array(lip, np.float32); c = c * (1 - (lu * .80)[..., None]) + L * (lu * .80)[..., None]; c = c * (1 - (ll * .78)[..., None]) + (L * 1.04) * (ll * .78)[..., None]; hi = band(Y - yl - 3.4, 1.0) * ok * np.clip(1 - u * 2.4, 0, 1); c = c + (hi * 26)[..., None]
    # 입안과 이
    dark = np.array([58, 24, 26], np.float32); ym = yu + (yl - yu) * .60 + .5 * np.cos((X - cx) / W * 9); fade = np.clip((.92 - u) / .42, 0, 1) ** .9
    t = np.array(tooth, np.float32) * (1 - .42 * np.exp(-(Y - yu) / 2.6).clip(0, 1) - .13 * np.exp(-(yl - Y) / 1.6).clip(0, 1))[..., None]; t = t * (1 - .20 * (Y > ym))[..., None]
    edges = []; e = 0
    for z in (.19, .15, .15, .12, .10, .09): e += z; edges += [e, -e]
    sep = sum(band((X - cx) / W - e, .012) for e in [0] + edges) * np.where(Y < ym, .15, 0) + sum(band((X - cx) / W - e * .86 - .02, .0085) for e in [0] + edges) * np.where(Y > ym, .07, 0); sep = sep * np.clip((Y - yu) / 4, .25, 1); t = t * (1 - np.clip(sep, 0, .6))[..., None]; t = t * fade[None, :, None] + dark * (1 - fade[None, :, None])
    cl = band(Y - ym, .55 + .9 * u ** 2) * np.clip((1 - u) * 4, 0, 1) * (.55 + .45 * u); t = t * (1 - .74 * cl[..., None]) + dark * .74 * cl[..., None]; c = c * (1 - op) + t * op
    # 입술 선: 가운데는 굵고 입꼬리로 갈수록 가늘다가 꼬리에서 맺힌다
    def line(p, w0, w1):
        z = np.zeros((h, w), np.float32); q = T(p); n = len(q)
        for i in range(n - 1): f = i / (n - 1); r = w1 + (w0 - w1) * np.sin(np.pi * f) ** .7; cv2.line(z, tuple(np.round(q[i]).astype(int).tolist()), tuple(np.round(q[i + 1]).astype(int).tolist()), 1, max(1, int(r * K)), cv2.LINE_AA)
        return G(z, .22)[..., None]
    ink = np.array([62, 26, 26], np.float32)
    for z, a in ((line(up, 2.0, 1.1), .92), (line(lo, 1.2, .7), .80)): c = c * (1 - z * a) + ink * z * a
    for x in (xl + 1.5, xr - 1.5): z = np.exp(-(((X - x) / 3.0) ** 2 + ((Y - yc) / 2.0) ** 2))[..., None]; c = c * (1 - .6 * z) + ink * .6 * z
    A[y0:y1, x0:x1, :3] = cv2.resize(c, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA).clip(0, 255); Image.fromarray(A.round().astype(np.uint8), 'RGBA').save(R + 'b3d/face_%s.webp' % m, quality=90, method=6, exact=True); print(m, os.path.getsize(R + 'b3d/face_%s.webp' % m))
