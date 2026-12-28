#!/usr/bin/env python3
"""네 인물의 두 손을 새로 조각해 모델에 끼운다(한 번 쓰는 도구): python3 tools/hand_sculpt.py mj|bh|ng|mask [--try 폴더]
원본 모델에는 손가락 뼈가 없어, 펴진 손을 게임이 억지로 접어 칼을 쥐었다(엄지가 뻗고 손가락이 자루를 뚫었다).
오른손은 자루를 감아쥔 손, 왼손은 가볍게 쥔 빈손을 거리 함수로 빚어 삼각형으로 바꾸고, 손목 아래의 옛 손과 너덜거리던 붉은 끈을 떼어 낸 자리에 붙인다.
오른손목은 새끼 쪽으로 32도 꺾고 자루는 손바닥을 25도 가로지른다. 둘을 더하면 예전 각도(57도)라 칼끝이 향하는 곳은 그대로다.
색은 텍스처의 빈칸에 살색 눈금판을 칠하고, 정점마다 그늘(손가락 사이·자루에 닿는 곳)과 붉은 기(마디)에 맞는 자리를 가리키게 한다.
단위: 모델 키 = 1. 아래 숫자는 그 1/1000(실제 사람으로 치면 1.75mm)."""
import base64, functools, json, os, sys
import numpy as np
from PIL import Image
from scipy.optimize import least_squares
from skimage.measure import marching_cubes
import fast_simplification as fs
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); WHO = next((a for a in sys.argv[1:] if a in ('mj', 'bh', 'ng', 'mask')), 'mj'); SRC = os.environ.get('HS_SRC', f'{R}/battle-src/b3d_src/{WHO}.json'); TEX = os.environ.get('HS_TEX', f'{R}/b3d/{WHO}.webp')
# 손 크기, 살색, 소매를 자르는 자리(|x|), 손목 무게가 넘어가는 구간, 칼막이 안쪽 면까지(자루 좌표, 1/1000), 끈·옷단의 색
K, SKIN, CUT, HW, SEAT, TRIM = {'mj': (1., (214, 190, 175), .3722, None, 38, (164, 26, 24)), 'bh': (.95, (226, 207, 193), .3915, (.355, .385), 38, (204, 160, 82)), 'ng': (.98, (192, 151, 131), .3965, (.372, .405), 45, (132, 100, 56)), 'mask': (1.02, (198, 173, 160), .3960, (.377, .415), 38, (38, 36, 42))}[WHO]
TILT, DEV = 1.0, np.radians(32); TAU = TILT - DEV            # 예전 자루 각, 손목을 꺾는 각, 손바닥을 가로지르는 각
HE = np.array([9.0, 7.8]) / K                                     # 자루 단면의 반지름(손끝 쪽, 손등 쪽)
V = lambda *a: np.array(a, float); unit = lambda v: v / np.linalg.norm(v)


# ── 거리 함수 ──
def cone(p, a, b, r1, r2):
    ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); return np.linalg.norm(p - a - t[..., None] * ab, axis=-1) - (r1 + (r2 - r1) * t)


def ell(p, c, r, ax=None):
    q = p - c; q = q @ ax.T if ax is not None else q; k = np.linalg.norm(q / r, axis=-1); return (k - 1) * min(r) if np.isscalar(k) else k * (k - 1) / np.maximum(np.linalg.norm(q / r ** 2, axis=-1), 1e-6)


def smin(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25


def smax(a, b, k): return -smin(-a, -b, k)


# ── 손 뼈대(손끝 x, 손등 y, 엄지 z) ──
BASE = [V(10, 1.2, 6.5), V(10, 1.8, 2.2), V(10, 1.4, -2.4), V(10, .4, -6.8)]
MCP = [V(48.0, 1.8, 15.0), V(50.5, 3.0, 5.0), V(47.2, 2.0, -5.0), V(42.0, -.4, -14.3)]
LEN = [(25, 14.5, 12.5), (28, 16.5, 13), (26, 15.5, 13), (20, 11.5, 11.5)]
RAD = [(5.3, 4.8, 4.5, 3.7), (5.4, 4.9, 4.6, 3.8), (5.2, 4.7, 4.3, 3.6), (4.6, 4.1, 3.8, 3.1)]
HY = -4.4 - HE[1]; HX = 45.0                                  # 자루의 가운데(z = 0 에서)
axis = lambda z: V(HX + z * np.tan(TAU), HY, z); HB = V(np.sin(TAU), 0, np.cos(TAU)); HN = V(np.cos(TAU), 0, -np.sin(TAU))


def handle(p, grow=0.):
    q = p - axis(0.); u = (q @ HN) / (HE[0] + grow); w = q[..., 1] / (HE[1] + grow); k = np.hypot(u, w); return k * (k - 1) / np.maximum(np.hypot(u / (HE[0] + grow), w / (HE[1] + grow)), 1e-6)


@functools.lru_cache(None)
def curl(i):   # 마디 세 개가 자루 겉에 닿도록 굽히는 각을 찾는다
    L, r, m = LEN[i], RAD[i], MCP[i]

    def pts(a):
        p, th, out = m.copy(), 0., [m.copy()]
        for k in range(3): th -= a[k]; p = p + L[k] * V(np.cos(th), np.sin(th), a[3] * (k > 0)); out.append(p.copy())
        return out

    def err(a):
        P = pts(a); e = []
        for k in range(3):
            for s in ((.55, .8, 1.) if k == 0 else (.25, .5, .75, 1.)): p = P[k] + (P[k + 1] - P[k]) * s; e.append(float(handle(p[None])[0]) - (r[k] + (r[k + 1] - r[k]) * s) + .35)
        return e + [.012 * (np.degrees(a[0]) - 58), .012 * (np.degrees(a[1]) - 92), .02 * (np.degrees(a[2]) - 48), 6 * a[3]]
    s = least_squares(err, [1., 1.6, .8, 0], bounds=([.3, .8, .3, -.12], [1.65, 2.0, 1.4, .12])); return pts(s.x), np.degrees(s.x[:3]).round()


def digit(p, P, r, nail_up, tip=1.0):
    d = 1e9; n = 1e9
    for k in range(3): d = smin(d, cone(p, P[k], P[k + 1], r[k], r[k + 1]), .9) if k else cone(p, P[0], P[1], r[0], r[1])
    for k in (1, 2): d = smin(d, np.linalg.norm(p - P[k], axis=-1) - r[k] * 1.05, 1.6)      # 마디
    ax = unit(P[3] - P[2]); up = unit(nail_up - ax * (nail_up @ ax)); c = P[2] + (P[3] - P[2]) * .80 + up * r[3] * .90; M = np.stack([ax, up, np.cross(ax, up)])
    n = ell(p, c, V(4.2, 1.1, 3.0) * tip, M); return d, n


def hand(p, grip, wrist):
    """거리, 손톱까지의 거리, 붉은 기"""
    fore = wrist; side = unit(np.cross(V(0, 1, 0), -fore)); wc = V(0, -1.7, -.4); W = [fore * 5 + wc + side * 6.6 * q for q in (-1, 0, 1)]; d = 1e9
    for q in (0, 1, 2): d = smin(np.full(p.shape[:-1], 1e9) if q == 0 else d, cone(p, W[q], V(12, .4, (-4.6, 0, 4.6)[q]), 10.6, (9.4, 10., 9.8)[q]), 3); d = smin(d, cone(p, fore * -14 + wc + side * 4.6 * (q - 1), W[q], 7.2, 10.6), 2)   # 소매 속으로 갈수록 가늘게(소매를 뚫고 나왔다)
    for i in range(4): d = smin(d, cone(p, BASE[i], MCP[i], 8.2, (6.5, 6.6, 6.2, 5.6)[i]), 5)
    if grip: thumb = [V(16, -6, 13), V(35.0, -12.6, 21.8), V(49.0, -26.0, 25.0), V(62.0, -26.6, 24.0)]; fing = [curl(i) for i in range(4)]; fing = [f[0] for f in fing]
    else:
        thumb = [V(15, -5, 13), V(33, -11, 24.5), V(49, -17.5, 27.5), V(61, -23.5, 25.0)]; fing = []
        for i in range(4):
            q, th, out, a = MCP[i].copy(), 0., [MCP[i].copy()], np.radians([(24, 34, 20), (30, 40, 22), (36, 44, 24), (40, 44, 24)][i])
            for k in range(3): th -= a[k]; q = q + LEN[i][k] * V(np.cos(th), np.sin(th), (.045, .0, -.04, -.09)[i]); out.append(q)
            fing.append(out)
    # 손바닥 살: 엄지 두덩, 새끼 두덩, 엄지와 검지 사이의 물갈퀴
    d = smin(d, cone(p, thumb[0], thumb[1], 9.0, 6.6), 6); d = smin(d, ell(p, V(25, -8.5, 13), V(14, 8, 9)), 5); d = smin(d, cone(p, V(12, -4, -8.5), V(33, -5.0, -13.2), 8.4, 6.4), 5); d = smin(d, cone(p, V(27, -5, 15), V(41, -2.5, 17), 6.4, 4.8), 7)
    for i in range(4): d = smin(d, cone(p, V(18, 7.6, BASE[i][2] * 1.05), MCP[i] + V(-3, 5.2, 0), 1.3, 1.5), 4.5); d = smin(d, np.linalg.norm(p - MCP[i] - V(.6, .9, 0), axis=-1) - (6.6, 6.8, 6.3, 5.6)[i], 3)   # 손등 힘줄과 주먹 마디
    if grip: d = smax(d, -handle(p, -.25), .8)                # 손바닥이 자루 모양대로 눌린다
    else: d = smax(d, -ell(p, V(38, -15, 0), V(17, 8.5, 17)), 5)
    nail = np.full(d.shape, 1e9); red = np.zeros(d.shape); D = []
    for i in range(4):
        up = unit((fing[i][3] + fing[i][2]) / 2 - axis(fing[i][2][2])) if grip else V(np.sin(.9 + .1 * i), np.cos(.9 + .1 * i), 0); f, n = digit(p, fing[i], RAD[i], up); D.append(f); nail = np.minimum(nail, n)
        for k, w in ((0, .8), (1, 1.), (2, .7)): red = np.maximum(red, w * np.exp(-(np.linalg.norm(p - fing[i][k], axis=-1) / 7.2) ** 4))
        red = np.maximum(red, .75 * np.exp(-(np.linalg.norm(p - fing[i][3], axis=-1) / 5.6) ** 4))
    f = D[0]
    for g in D[1:]: f = smin(f, g, .7)                         # 손가락끼리는 거의 붙지 않게: 골이 남는다
    d = smin(d, f, 2.6)
    P = [thumb[0] + (thumb[1] - thumb[0]) * .6, thumb[1], thumb[2], thumb[3]]; up = V(.25, -.72, .65) if grip else V(.1, .35, .95); t, n = digit(p, P, (7.0, 6.2, 5.5, 4.5), up, 1.22)
    root = np.clip((p - thumb[1]) @ unit(thumb[2] - thumb[1]) / 7, 0, 1); d = np.where(root < 1, smin(d, t, 4.5 - 3.9 * root), smin(d, t, .6)); nail = np.minimum(nail, n)
    for q in thumb[1:]: red = np.maximum(red, .8 * np.exp(-(np.linalg.norm(p - q, axis=-1) / 7.4) ** 4))
    if grip: d = smax(d, -handle(p, -.25), .5)
    d = smin(d, nail, .8); return d, nail, red


def mesh(grip, wrist, tris):
    st = .8; lo, hi = V(-26, -48, -36), V(98 if not grip else 84, 20, 42); n = np.ceil((hi - lo) / st).astype(int); G = np.stack(np.meshgrid(*[lo[k] + st * np.arange(n[k]) for k in range(3)], indexing='ij'), -1).astype(np.float32)
    D = np.concatenate([hand(b, grip, wrist)[0] for b in np.array_split(G, 6)]) if 0 else hand(G, grip, wrist)[0]; D = np.maximum(D, -(((G - wrist * -15) @ wrist)))   # 소매 속에서 끊는다
    v, f, _, _ = marching_cubes(D.astype(np.float32), 0, spacing=(st,) * 3); v = v + lo; f = f[:, ::-1]
    c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); vol = (v[f[:, 0]] * c).sum() / 6; f = f if vol > 0 else f[:, ::-1]
    v, f = fs.simplify(v.astype(np.float32), f.astype(np.int32), target_count=tris, agg=7)
    # 살짝 겉면으로 되돌리고(줄이며 어긋난 만큼) 법선은 거리 함수의 기울기로 잰다
    v = v.astype(float); e = .25; sd = lambda q: hand(q, grip, wrist)[0]
    grad = lambda q: np.stack([sd(q + e * np.eye(3)[k]) - sd(q - e * np.eye(3)[k]) for k in range(3)], -1)
    cut = (v @ wrist) < -14.6
    for _ in range(3): g = grad(v); g /= np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-6); s = sd(v); s[cut] = 0; v = v - g * np.clip(s, -.4, .4)[:, None]
    g = grad(v); N = g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-6); _, nail, red = hand(v, grip, wrist)
    occ = np.zeros(len(v))
    for h, w in ((1.2, .34), (2.6, .28), (5., .22), (9., .16)): q = v + N * h; o = sd(q); o = np.minimum(o, handle(q)) if grip else o; occ += w * np.clip((h - o) / h, 0, 1)
    return v, f, N, np.clip(occ, 0, 1), np.clip(1.15 - nail / .9, 0, 1), red


# ── 모델에 끼우기 ──
def frames(d):   # 게임이 쓰던 손 좌표(손끝·손등·엄지 쪽, 모델 좌표)와 손목 뼈의 자리
    g = json.load(open(R + '/tools/hand_frame.json')); return {k: {q: np.array(w) for q, w in v.items()} for k, v in g[WHO].items()}


def ring(c, ry, rz, tube, x, sgn, turns=((-1.5, 0.), (1.5, .5)), n=44, m=8):   # 손목에 두 번 감은 붉은 끈과 매듭
    Vv, Ff, Nn, Oo = [], [], [], []
    def tubeof(P, rad, closed):
        k = len(P); o = sum(len(a) for a in Vv); T = np.roll(P, -1, 0) - np.roll(P, 1, 0) if closed else np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); U = np.cross(T, V(1, 0, 0) if abs(T[len(T) // 2, 0]) < .9 else V(0, 1, 0)); U /= np.linalg.norm(U, axis=1, keepdims=True); W = np.cross(T, U); a = np.arange(m) / m * 2 * np.pi
        N = np.cos(a)[None, :, None] * U[:, None] + np.sin(a)[None, :, None] * W[:, None]; tw = .5 + .5 * np.sin(np.arange(k)[:, None] * 1.9 + a[None] * 2); Vv.append((P[:, None] + N * (rad[:, None, None] if np.ndim(rad) else rad)).reshape(-1, 3)); Nn.append(N.reshape(-1, 3)); Oo.append((.10 + .30 * (1 - tw)).reshape(-1))
        for i in range(k if closed else k - 1):
            for j in range(m): q, w = o + i * m + j, o + i * m + (j + 1) % m; e, z = o + (i + 1) % k * m + j, o + (i + 1) % k * m + (j + 1) % m; Ff.extend([[q, e, w], [w, e, z]])
    a = np.arange(n) / n * 2 * np.pi
    for dx, ph in turns: tubeof(np.stack([np.full(n, x + sgn * dx / 1000) + .0006 * np.sin(a + ph), c[0] + ry * np.sin(a), c[1] + rz * np.cos(a)], 1), tube, True)
    k = V(x, c[0] + ry * np.sin(-.5), c[1] + rz * np.cos(-.5)); u = unit(V(0, np.sin(-.5), np.cos(-.5))); t = unit(V(0, np.cos(-.5), -np.sin(-.5)))   # 매듭: 엄지 쪽 아래
    tubeof(np.stack([k + u * .0016 + V(1, 0, 0) * s * .0042 for s in np.linspace(-1, 1, 7)]), np.array([.0004, .0020, .0030, .0034, .0030, .0020, .0004]), False)
    for s in (-1, 1): L = np.linspace(0, 1, 9)[:, None]; tubeof(k + u * .0022 + V(1, 0, 0) * s * .0028 * np.sin(L * 3.1) + t * -.0155 * L + V(1, 0, 0) * s * .0016 * L + u * (-.0016 * L), np.concatenate([np.full(8, .0014), [.0004]]), False)
    v, f, N = np.concatenate(Vv), np.array(Ff), np.concatenate(Nn); fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); bad = (fn * N[f[:, 0]]).sum(1) < 0; f[bad] = f[bad][:, ::-1]; return v, f, N, np.concatenate(Oo)


def band(rim, s, n=48, m=8):   # 자른 둘레를 따라 두른 옷단: 잘린 점들의 각도별 반지름을 고르게 펴서 납작한 띠로 만든다
    c = (rim.min(0) + rim.max(0)) / 2; a = np.arctan2(rim[:, 1] - c[1], rim[:, 2] - c[2]); R0 = np.hypot(rim[:, 1] - c[1], rim[:, 2] - c[2]); th = np.arange(n) / n * 2 * np.pi - np.pi; rr = np.array([np.average(R0, weights=np.exp(-(np.angle(np.exp(1j * (a - t))) / .22) ** 2) * np.exp((R0 - R0.max()) / .004) + 1e-9) for t in th]); rr = np.convolve(np.r_[rr[-3:], rr, rr[:3]], np.ones(5) / 5, 'same')[3:-3]
    u = np.stack([np.zeros(n), np.sin(th), np.cos(th)], 1); C = np.array([s * (CUT - .0008), c[1], c[2]]) + u * rr[:, None]; f = np.arange(m) / m * 2 * np.pi; N = u[:, None] * np.cos(f)[None, :, None] + V(s, 0, 0)[None, None] * np.sin(f)[None, :, None]; v = C[:, None] + u[:, None] * (np.cos(f) * .0011 + .0004)[None, :, None] + V(s, 0, 0)[None, None] * (np.sin(f) * .0030)[None, :, None]; F = []
    for i in range(n):
        for j in range(m): q, w, e, z = i * m + j, i * m + (j + 1) % m, (i + 1) % n * m + j, (i + 1) % n * m + (j + 1) % m; F += [[q, e, w], [w, e, z]]
    v, F, N = v.reshape(-1, 3), np.array(F), N.reshape(-1, 3); fn = np.cross(v[F[:, 1]] - v[F[:, 0]], v[F[:, 2]] - v[F[:, 0]]); bad = (fn * N[F[:, 0]]).sum(1) < 0; F[bad] = F[bad][:, ::-1]; return v, F, N, np.tile(.12 + .5 * np.abs(np.sin(f)) ** 3, n)


def freecell(uv, idx, size, need):   # 텍스처에서 아무 면도 쓰지 않는 네모 칸
    from PIL import ImageDraw
    k = 3072; im = Image.new('L', (k, k)); dr = ImageDraw.Draw(im); q = uv * k
    for t in idx: dr.polygon([tuple(q[i]) for i in t], fill=255, outline=255)
    a = (np.asarray(im) > 0).astype(np.int32); c = np.pad(a.cumsum(0).cumsum(1), ((1, 0), (1, 0))); w, h = [int(np.ceil(x / size * k)) + 8 for x in need]; s = c[h:, w:] - c[:-h, w:] - c[h:, :-w] + c[:-h, :-w]; y, x = np.unravel_index(s.argmin(), s.shape); print('빈칸', x, y, '겹침', s.min()); assert s.min() == 0; return (x + 4) * size // k, (y + 4) * size // k


def main(out_json, out_tex):
    d = json.load(open(SRC)); assert 'grip' not in d, '이미 끼웠다'; g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t).copy(); mn, mx = np.array(d['min']), np.array(d['max']); names = d['names']
    P = g('<u2', 'pos').reshape(-1, 3) / 65535 * (mx - mn) + mn; UV = g('<u2', 'uv').reshape(-1, 2) / 65535; JO = g('u1', 'jo').reshape(-1, 4); WE = g('u1', 'we').reshape(-1, 4); N = g('i1', 'nor').reshape(-1, 3) / 127; CL = g('u1', 'cloth').reshape(-1, 3); I = g('<u4' if d['idx32'] else '<u2', 'idx').reshape(-1, 3).astype(int)
    w = lambda n: ((JO == names.index(n)) * WE.astype(int)).sum(1) / 255; ax = np.abs(P[:, 0]); arm = w('RightHand') + w('LeftHand') + w('RightForeArm') + w('LeftForeArm') > .5
    T = np.asarray(Image.open(TEX).convert('RGB')).copy(); size = T.shape[0]
    if WHO == 'mj': gone = arm & ((ax > CUT) | ((ax > .345) & ((P[:, 1] < .7605) | (P[:, 2] < -.0385))))
    else:   # 소매를 손목 둘레의 평면으로 깨끗이 자른다: 걸친 면은 잘라 새 정점을 만든다
        o = frames(d)['Left']['o']; yw = .0215 if WHO == 'ng' else .034; near = (np.abs(P[:, 1] - o[1]) < yw) & (np.abs(P[:, 2] - o[2]) < .042); out = near & (ax > CUT); far = (w('RightHand') + w('LeftHand') > .5) & (ax > CUT + .012) & (P[:, 1] > (.7595 if WHO == 'ng' else .745)); out |= far; nout = out[I].sum(1); cross = I[(nout > 0) & (nout < 3) & near[I].all(1)]; NEW = [[], [], [], [], [], []]; TR = []; rim = {-1: [], 1: []}; base = len(P); memo = {}

        def cutv(a, b):   # a 안쪽, b 바깥쪽
            q = (a, b)
            if q not in memo: t = (CUT - ax[a]) / max(1e-9, ax[b] - ax[a]); memo[q] = base + len(NEW[0]); [NEW[n].append(v) for n, v in enumerate((P[a] + (P[b] - P[a]) * t, UV[a] + (UV[b] - UV[a]) * t, N[a], JO[a], WE[a], CL[a]))]; rim[1 if P[a, 0] > 0 else -1].append(NEW[0][-1])
            return memo[q]
        for t in cross:
            poly = []
            for a, b in zip(t, np.roll(t, -1)):
                if not out[a]: poly.append(a)
                if out[a] != out[b]: poly.append(cutv(a, b) if out[b] else cutv(b, a))
            TR += [[poly[0], poly[n], poly[n + 1]] for n in range(1, len(poly) - 1)]
        gone = np.concatenate([out, np.zeros(len(NEW[0]), bool)]); P, UV, N, JO, WE, CL = [np.concatenate([a, np.array(b, a.dtype)]) for a, b in zip((P, UV, N, JO, WE, CL), NEW)]; I = np.concatenate([I, np.array(TR)])
    keep = ~gone[I].any(1); print('떼어 낸 면', (~keep).sum()); I = I[keep]; CW, CH = 84, 78; cx, cy = freecell(UV, I, size, (CW, CH)); FR = frames(d); add = []
    for side, s in (('Right', -1), ('Left', 1)):
        F = FR[side]; f, u, t = F['f'], F['d'], F['t']; dv = DEV if side == 'Right' else 0; f2 = f * np.cos(dv) - t * np.sin(dv); t2 = t * np.cos(dv) + f * np.sin(dv); M = np.stack([f2, u, t2]); o = F['o']
        v, fc, n, ao, nl, rd = mesh(side == 'Right', M @ V(s, 0, 0), 7000); v = v * K / 1000 @ M + o; n = n @ M; fn = np.cross(v[fc[:, 1]] - v[fc[:, 0]], v[fc[:, 2]] - v[fc[:, 0]])
        if ((fn * n[fc[:, 0]]).sum(1) > 0).mean() < .5: fc = fc[:, ::-1]
        hw = np.interp(np.abs(v[:, 0]), [.350, .355, .360, .365, .370, .375, .380], [.15, .25, .48, .62, .76, .90, 1]) if HW is None else np.clip((np.abs(v[:, 0]) - HW[0]) / (HW[1] - HW[0]), 0, 1); vv = np.where(nl > 0, .5 * rd * (1 - nl) + nl, .5 * rd); uv = np.stack([cx + 9 + 66 * np.clip(ao * 1.25, 0, 1), cy + 8 + 42 * vv], 1) / size; add.append((v, fc, n, uv, hw, side))
        if WHO == 'mj': c = ring((.7785, -.0142), .0148, .0211, .0019, s * .3712, s); q = np.stack([cx + 9 + 66 * c[3], np.full(len(c[0]), cy + 68.)], 1) / size; hw = np.full(len(c[0]), .80); add.append((c[0], c[1], c[2], q, hw, side))
        else: c = band(np.array(rim[s]), s); q = np.stack([cx + 9 + 66 * c[3], np.full(len(c[0]), cy + 68.)], 1) / size; hw = np.full(len(c[0]), np.clip((CUT - HW[0]) / (HW[1] - HW[0]), 0, 1)); add.append((c[0], c[1], c[2], q, hw, side))
        if side == 'Right':
            C = (V(HX, HY, 0) * K + HB * (33.6 * K - SEAT + .4)); pos = C / 1000 @ M + o; ib = np.array(d['ibm'][names.index('RightHand') * 16:][:16]).reshape(4, 4).T; loc = lambda a: (ib[:3, :3] @ a).round(6).tolist()
            d['grip'] = dict(c=(ib[:3, :3] @ pos + ib[:3, 3]).round(6).tolist(), f=loc(f2), d=loc(u), t=loc(t2), tilt=round(TAU, 5))
    # 눈금판: 가로 = 그늘, 세로 = 맨살 → 붉은 기 → 손톱. 아래 띠는 붉은 끈
    X, Y = np.meshgrid(np.arange(CW), np.arange(CH)); a = np.clip((X - 9) / 66, 0, 1)[..., None]; b = np.clip((Y - 8) / 42, 0, 1)[..., None]; col = np.array(SKIN, float) * (1 - np.array([.42, .57, .60]) * a); red = np.clip(b * 2, 0, 1); col = col * (1 - np.array([.0, .10, .10]) * red); k = np.clip(b * 2 - 1, 0, 1); col = col * (1 - k) + np.clip(np.array(SKIN) * [1.055, 1.03, 1.06], 0, 255) * (1 - .35 * a) * k
    cord = np.array(TRIM, float) * (1 - .72 * a); col = np.where(Y[..., None] > 59, cord, col); T[cy:cy + CH, cx:cx + CW] = col.clip(0, 255).round()
    used = np.unique(I); mp = np.full(len(P), -1); mp[used] = np.arange(len(used)); P, UV, JO, WE, N, CL = [z[used] for z in (P, UV, JO, WE, N, CL)]; I = mp[I]
    for v, fc, n, uv, hw, side in add:
        k = len(P); j = np.zeros((len(v), 4), np.uint8); j[:, 0] = names.index(side + 'Hand'); j[:, 1] = names.index(side + 'ForeArm'); e = np.zeros((len(v), 4), np.uint8); e[:, 0] = np.round(hw * 255); e[:, 1] = 255 - e[:, 0]
        P = np.concatenate([P, v]); UV = np.concatenate([UV, uv]); JO = np.concatenate([JO, j]); WE = np.concatenate([WE, e]); N = np.concatenate([N, n]); CL = np.concatenate([CL, np.zeros((len(v), 3), np.uint8)]); I = np.concatenate([I, fc + k])
    mn, mx = np.minimum(P.min(0), mn), np.maximum(P.max(0), mx); b64 = lambda z: base64.b64encode(z.tobytes()).decode(); assert len(P) < 65536
    d.update(n=len(P), tris=len(I), min=mn.tolist(), max=mx.tolist(), pos=b64(np.round((P - mn) / (mx - mn) * 65535).astype('<u2')), nor=b64(np.round(N.clip(-1, 1) * 127).astype('i1')), uv=b64(np.round(UV.clip(0, 1) * 65535).astype('<u2')), jo=b64(JO), we=b64(WE), cloth=b64(CL), idx=b64(I.astype('<u4' if d['idx32'] else '<u2')), handUV=[round(float(z), 6) for z in (cx / size, cy / size, (cx + CW) / size, (cy + CH) / size)])
    json.dump(d, open(out_json, 'w')); Image.fromarray(T).save(out_tex, quality=int(os.environ.get('Q', 89)), method=6); print('정점', len(P), '면', len(I), os.path.getsize(out_tex) // 1024, 'KB')


if __name__ == '__main__':
    if '--mesh' in sys.argv: L = 'left' in sys.argv; v, f, N, o, nl, rd = mesh(not L, unit(V(.98, .2, 0)) if L else unit(V(np.cos(DEV) * .97, .2, np.sin(DEV) * .97)), 7000); np.savez(sys.argv[-1], v=v, f=f, N=N, o=o, nl=nl, rd=rd)
    elif '--try' in sys.argv: q = sys.argv[-1]; os.makedirs(q, exist_ok=True); main(f'{q}/{WHO}.json', f'{q}/{WHO}.webp')
    else: main(SRC, TEX)
