"""수련장(peak)·눈밭(hall)·비무대(arena)·누각(pavilion)의 바닥을 새로 그린다: python3 tools/make_ground.py <나올 폴더> [이름…]   → floor_<이름>.webp (2048×2048, 가로세로 7 단위)
배경 그림에서 떼어 붙인 예전 바닥(make_floors.py)은 같은 조각이 줄지어 되풀이되고 가까이서 뭉개졌다.
높이를 먼저 만들고 전장의 해가 비치는 쪽에서 빛을 준다. 전체 색은 예전 바닥의 평균에 맞춘다. 상하좌우가 이어진다."""
import cv2, numpy as np, os, sys
N, FL = 2048, 7.0; U = N / FL; OUT = sys.argv[1]; yy, xx = np.mgrid[0:N, 0:N].astype(np.float32); f1 = np.fft.fftfreq(N); F2 = np.add.outer(f1 ** 2, f1 ** 2)
st = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(rng, s, sx=None):   # 이어지는 부드러운 잡음, s: 크기(픽셀)
    k = np.exp(-F2 * (s * 6.283) ** 2 / 2) if sx is None else np.exp(-np.add.outer((f1 * s * 6.283) ** 2, (f1 * sx * 6.283) ** 2) / 2)
    g = np.fft.ifft2(np.fft.fft2(rng.normal(0, 1, (N, N))) * k).real; return (g / g.std()).astype(np.float32)
def fbm(rng, s, o=5, g=.55): r = sum(noise(rng, max(.7, s / 2 ** i)) * g ** i for i in range(o)); return r / r.std()
def cells(rng, m, wx, wy):    # 이어지는 돌판: 첫째·둘째로 가까운 점까지의 거리와 번호
    px, py = (np.arange(m)[None] + rng.uniform(.08, .92, (m, m))) / m * N, (np.arange(m)[:, None] + rng.uniform(.08, .92, (m, m))) / m * N; X, Y = (xx + wx) % N, (yy + wy) % N; c = N / m; I, J = (X / c).astype(int), (Y / c).astype(int)
    d1 = np.full((N, N), 1e9, np.float32); d2 = d1.copy(); id_ = np.zeros((N, N), int)
    for a in (-2, -1, 0, 1, 2):
        for b in (-2, -1, 0, 1, 2):
            i, j = (I + a) % m, (J + b) % m; dx, dy = X - px[j, i], Y - py[j, i]; dx -= N * np.round(dx / N); dy -= N * np.round(dy / N); d = np.hypot(dx, dy * 1.12).astype(np.float32)
            n = d < d1; d2 = np.where(n, d1, np.minimum(d2, d)); id_ = np.where(n, j * m + i, id_); d1 = np.where(n, d, d1)
    return d1, d2, id_
def light(h, sun, k):         # 높이(픽셀) → 밝기
    gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2; s = np.array(sun, np.float32); s /= np.linalg.norm(s); n = 1 / np.sqrt(1 + (k * gx) ** 2 + (k * gy) ** 2); return (-k * gx * s[0] - k * gy * s[1] + s[2]) * n / s[2]
def save(rgb, name, q):
    p = os.path.join(OUT, 'floor_%s.webp' % name); a = (np.clip(rgb, 0, 1) * 255 + .5).astype(np.uint8); cv2.imwrite(p, a[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, q]); print(name, os.path.getsize(p) // 1024, 'KB', a.mean((0, 1)).round())
def match(rgb, mean): return rgb * (np.array(mean, np.float32) / 255 / rgb.mean((0, 1)))
def mix(a, b, t): return a + (np.asarray(b, np.float32) - a) * t[..., None]

# 봉우리: 비바람에 갈라진 너럭바위. 갈라진 틈에 흙이 차고 잔돌이 박혀 있다
def peak():
    R = np.random.default_rng(11); wx, wy = fbm(R, 90, 5) * 26, fbm(R, 90, 5) * 26
    a1, a2, A = cells(R, 7, wx, wy); b1, b2, B = cells(R, 19, wx * 1.3 + 40, wy * 1.3); ea, eb = a2 - a1, b2 - b1
    ta = R.normal(0, 1, (49, 3)); hA = ta[A, 0] * 5 + (xx - N / 2 + 0) * 0; keep = R.random(49) < .45; tone = 1 + ta[A, 1] * .055
    gap = 1 - st(ea, 1.2, 10 + 3.5 * np.clip(noise(R, 30), -1.6, 2)); hair = (1 - st(eb, .4, 4)) * keep[A] * st(noise(R, 40), -.6, .6) * st(noise(R, 120), -.5, .5)
    big, mid, fine = fbm(R, 200, 4), fbm(R, 34, 5), fbm(R, 5, 3); strata = np.sin((yy * .16 + wx * 1.4 + big * 9) * .8) * .5
    h = big * 9 + mid * 3.1 + fine * .75 + strata * .8 + hA - gap * 9 - hair * 3; h = np.maximum(h, -30)
    soil = np.clip(st(big + mid * .3, -.35, -1.15) + gap * .8, 0, 1); hs = cv2.GaussianBlur(h, (0, 0), 7) * .6 + fbm(R, 9, 4) * .9 - 4; h = h * (1 - soil) + hs * soil
    rock = np.ones((N, N, 3), np.float32) * np.array([.60, .52, .46], np.float32); rock = mix(rock, [.47, .43, .42], st(fbm(R, 60, 5), .1, 1.6) * .75); rock = mix(rock, [.70, .59, .48], st(fbm(R, 48, 5), .3, 1.8) * .7); rock *= (tone * (1 + .05 * mid + .05 * fine))[..., None]
    dirt = np.ones((N, N, 3), np.float32) * np.array([.47, .37, .29], np.float32) * (1 + .09 * fbm(R, 14, 5) + .07 * noise(R, 1.1))[..., None]; c = rock + (dirt - rock) * soil[..., None]
    moss = st(fbm(R, 26, 5) + big * -.5, 1.25, 2.1) * (1 - soil * .5); c = mix(c, [.41, .42, .30], moss * .55)                                     # 이끼
    c *= (1 - .36 * gap * (1 - st(ea, 0, 7)) - .42 * hair)[..., None]
    pb = np.zeros((N, N), np.float32); pc = np.ones((N, N), np.float32); shd = np.zeros((N, N), np.float32)                                        # 잔돌: 흙이 있는 자리에 모인다
    for _ in range(2600):
        x, y = int(R.integers(30, N - 30)), int(R.integers(30, N - 30))
        if R.random() > soil[y, x] * .95 + .05: continue
        r = 1.6 + 7 * R.random() ** 3.2; an = R.random() * 6.283; q = np.linspace(0, 6.283, 9)[:-1]; rr = r * R.uniform(.72, 1.15, 8); P = np.stack([x + np.cos(q + an) * rr * 1.25, y + np.sin(q + an) * rr * .9], 1)
        cv2.fillPoly(shd, [np.int32((P + (-r * .55, r * .5)) * 8)], 1., cv2.LINE_AA, 3); cv2.fillPoly(shd, [np.int32(P * 8)], 0., cv2.LINE_AA, 3); cv2.fillPoly(pb, [np.int32(P * 8)], 1., cv2.LINE_AA, 3); cv2.fillPoly(pc, [np.int32(P * 8)], float(R.uniform(.82, 1.25)), cv2.LINE_AA, 3)
    dm = cv2.distanceTransform((pb > .5).astype(np.uint8), cv2.DIST_L2, 5); h += np.sqrt(np.minimum(dm, 5)) * 2.6; c = mix(c, [.56, .50, .46], pb) * np.where(pb[..., None] > .5, pc[..., None], 1) * (1 - .45 * cv2.GaussianBlur(shd, (0, 0), .9))[..., None]
    l = light(h, (.62, -.72, .95), .42); ao = np.clip((h - cv2.GaussianBlur(h, (0, 0), 16)) * .02, -.24, .12); c *= (np.clip(l, .25, 1.75) * .62 + .38 + ao)[..., None]
    for _ in range(110):                                                                                                                           # 떨어진 단풍잎
        x, y, an, r = R.integers(40, N - 40), R.integers(40, N - 40), R.random() * 6.283, R.uniform(9, 15); t = np.linspace(0, 6.283, 61); lobe = np.abs(np.cos(t * 2.5)) ** 1.5 * (.55 + .45 * np.cos(t / 2 - 0) ** 2) + .2; P = np.stack([np.cos(t + an), np.sin(t + an) * R.uniform(.6, 1)], 1) * (lobe * r)[:, None] + (x, y); k = np.array([(.60, .25, .11), (.66, .38, .14), (.48, .19, .11), (.55, .42, .22)][R.integers(4)], np.float32) * R.uniform(.75, 1.1)
        m = np.zeros((90, 90), np.float32); o = np.array([x - 45, y - 45]); cv2.fillPoly(m, [np.int32((P - o + (-2.5, 2.5)) * 8)], 1., cv2.LINE_AA, 3); sl = np.s_[max(0, o[1]):o[1] + 90, max(0, o[0]):o[0] + 90]; mm = m[sl[0].start - o[1]:, sl[1].start - o[0]:][:c[sl].shape[0], :c[sl].shape[1]]; c[sl] *= (1 - .4 * mm)[..., None]
        m[:] = 0; cv2.fillPoly(m, [np.int32((P - o) * 8)], 1., cv2.LINE_AA, 3); mm = m[sl[0].start - o[1]:, sl[1].start - o[0]:][:c[sl].shape[0], :c[sl].shape[1]]; c[sl] = mix(c[sl], k, mm)
    save(match(c, (139, 118, 102)), 'peak', 80)

# 눈밭: 바람이 쓸고 간 결이 비스듬히 눕고, 골마다 푸른 그늘이 진다
def snow():
    R = np.random.default_rng(5); big, mid = fbm(R, 190, 3), fbm(R, 52, 4); w = fbm(R, 110, 4); zone = st(noise(R, 150), -.6, 1.1)
    def ridge(sy, sx, amp):   # 한쪽은 완만하고 한쪽은 가파른 이랑
        n = noise(R, sy, sx); yi, xi = ((yy + w * 34 + xx * 0) % N), ((xx + w * 20) % N); n = cv2.remap(np.pad(n, 1, mode='wrap'), xi.astype(np.float32) + 1, yi.astype(np.float32) + 1, cv2.INTER_LINEAR); r = 1 - np.abs(np.tanh(n * 1.3)); return r ** 3 * amp
    h = big * 16 + mid * 3.2 + ridge(30, 120, 9) * st(noise(R, 170), -.5, .9) + ridge(11, 54, 3.4) * zone + ridge(5, 22, 1.2) * (1 - zone) + fbm(R, 7, 3) * .35 + noise(R, 1.1) * .13
    l = light(h, (-.62, .50, .95), 1.15); d = np.clip(1 - l, -1, 1.2); ao = np.clip((cv2.GaussianBlur(h, (0, 0), 14) - h) * .05, -.2, .45)
    c = np.ones((N, N, 3), np.float32) * np.array([.79, .815, .87], np.float32); c = mix(c, [.55, .625, .775], np.clip(d * .85 + ao, 0, 1)); c = mix(c, [.95, .955, .975], np.clip(-d * .8, 0, 1)); c *= (1 + .035 * mid * .5 + .014 * noise(R, .8))[..., None]
    c += (R.random((N, N)) > .9992)[..., None] * .12; save(match(c, (190, 194, 203)), 'hall', 80)

# 비무대: 닳은 판돌에 이음새를 파고, 가운데에 둥근 문양을 새긴다
def arena():
    R = np.random.default_rng(23); m = 7; rows = 14; ch, cw = N / rows, N / m; wob = fbm(R, 40, 4) * 1.6; Y, X = yy + wob, xx + np.roll(wob, 300, 1); row = np.floor(Y / ch).astype(int) % rows; off = (row % 2) * .5; col = np.floor(X / cw + off).astype(int) % m; ids = row * m + col
    ey = np.minimum(Y % ch, ch - Y % ch); q = (X / cw + off) % 1 * cw; ex = np.minimum(q, cw - q); e = np.minimum(ex, ey); r = np.hypot(xx - N / 2, yy - N / 2) / U; disk = r < 1.74; e = np.where(disk, np.abs(r - 1.74) * U, e); ids = np.where(disk, rows * m, ids)
    t = R.normal(0, 1, (rows * m + 1, 4)); t[-1] = 0; big, mid, fine = fbm(R, 160, 4), fbm(R, 26, 5), fbm(R, 4, 3); chip = st(noise(R, 9) + noise(R, 26) * .8, 1.5, 2.4) * (1 - st(e, 4, 26)); edge = st(e, 1.5, 11 + 4 * np.clip(noise(R, 20), -1.5, 2))
    h = edge * 7 + mid * 1.3 + fine * .55 + t[ids, 0] * .9 + (t[ids, 1] * (xx - N / 2) + t[ids, 2] * (yy - N / 2)) * 0 - chip * 4 - st(noise(R, 3.2), 2.2, 3.2) * 2.4
    G = np.zeros((N, N), np.float32); cx = N / 2; C = lambda rad, w: cv2.circle(G, (N // 2, N // 2), int(rad * U), 1., w, cv2.LINE_AA); L = lambda P, w: cv2.polylines(G, [np.int32(np.asarray(P) * 8)], False, 1., w, cv2.LINE_AA, 3); pol = lambda a, d: (cx + np.cos(a) * d * U, cx + np.sin(a) * d * U)
    for rad, w in ((1.63, 5), (1.36, 5), (1.28, 11), (.56, 9), (.50, 4)): C(rad, w)
    for k in range(48): L([pol((k + da) / 48 * 6.28319, dr) for dr, da in ((1.40, .08), (1.59, .08), (1.59, .86), (1.46, .86), (1.46, .34), (1.53, .34), (1.53, .62))], 5)     # 뇌문 띠
    for k, bits in enumerate((7, 6, 5, 4, 0, 1, 2, 3)):                                                                                           # 팔괘: 건·태·이·진·곤·간·감·손 자리
        a = -1.5708 + (-k if k < 4 else k - 3) * .7854; ux, uy = np.cos(a), np.sin(a)
        for i in range(3):
            d0 = .72 + .15 * i; seg = ((-.2, .2),) if bits >> i & 1 else ((-.2, -.04), (.04, .2))
            for u0, u1 in seg: cv2.fillPoly(G, [np.int32(np.array([(cx + (ux * (d0 + v) - uy * u_) * U, cx + (uy * (d0 + v) + ux * u_) * U) for u_, v in ((u0, -.033), (u1, -.033), (u1, .033), (u0, .033))]) * 8)], .95, cv2.LINE_AA, 3)
    Rr, dx, dy = .46, (xx - cx) / U, (yy - cx) / U; ty = ((dy < 0) | (np.hypot(dx + Rr / 2, dy) < Rr / 2)) & ~(np.hypot(dx - Rr / 2, dy) < Rr / 2); eyeA, eyeB = np.hypot(dx - Rr / 2, dy) < .062, np.hypot(dx + Rr / 2, dy) < .062; yin = ((ty | eyeA) & ~eyeB & (r < Rr)).astype(np.float32); G = np.maximum(G, cv2.GaussianBlur(yin, (0, 0), 1) * .75)   # 태극
    G = cv2.GaussianBlur(G, (0, 0), 1.1) * np.clip(1.02 - .28 * st(fbm(R, 30, 4), .2, 1.8), .4, 1); h -= G * 6
    c = np.ones((N, N, 3), np.float32) * np.array([.72, .675, .62], np.float32); c = mix(c, [.80, .745, .66], st(t[ids, 3], -.2, 1.8) * .7); c = mix(c, [.60, .585, .57], st(-t[ids, 3], -.1, 1.8) * .6); c *= (1 + .035 * mid + .035 * fine + .03 * big)[..., None]
    c = mix(c, [.52, .48, .44], st(fbm(R, 70, 5), .5, 2.0) * .45); c *= (1 - .55 * (1 - edge) - .40 * G - .2 * chip)[..., None]; c = mix(c, [.46, .49, .36], st(fbm(R, 22, 4), .9, 2) * (1 - st(e, 3, 34)) * (~disk) * .6)
    wear = np.exp(-((r - 1.0) / 1.1) ** 2) * .05; l = light(h, (-.66, .52, .95), .5); c *= (np.clip(l, .35, 1.6) * .6 + .4 + wear)[..., None]; save(match(c, (196, 185, 172)), 'arena', 80)

# 누각: 젖은 널빤지. 나뭇결과 옹이를 널마다 다르게, 닳은 자리에 달빛
def boards():
    R = np.random.default_rng(31); nb = 16; bh = N / nb; row = np.floor(yy / bh).astype(int); v = yy % bh; cut = R.integers(0, N, nb); d = (xx - cut[row]) % N; ev = np.minimum(v, bh - v); ex = np.minimum(d, N - d); e = np.minimum(ev, ex); t = R.normal(0, 1, (nb, 3)); T = t[row]
    sh = (R.integers(0, N, nb))[row]; def_ = noise(R, 26, 190) * 9 + noise(R, 9, 60) * 2.5; Xs = ((xx + sh) % N).astype(np.float32); roll = lambda a: cv2.remap(np.pad(a, 1, mode='wrap'), Xs + 1, yy + 1, cv2.INTER_LINEAR); def_ = roll(def_); kn = np.zeros((N, N), np.float32)
    for i in range(nb):                                                                                                                              # 옹이: 결이 둘러 간다
        for _ in range(R.integers(1, 4)):
            kx, ky, kr = R.integers(60, N - 60), (i + R.uniform(.28, .72)) * bh, R.uniform(7, 15); g = np.exp(-(((xx - kx) / (kr * 3.2)) ** 2 + ((yy - ky) / (kr * 1.25)) ** 2)); def_ += g * np.sign(yy - ky + .01) * kr * 1.3 * (row == i); kn = np.maximum(kn, np.exp(-(((xx - kx) / kr / 1.5) ** 2 + ((yy - ky) / kr * 1.4) ** 2) * 1.6) * (row == i))
    ring = np.sin((v + def_) * .62 + T[..., 0] * 20) * .5 + np.sin((v + def_) * 1.37 + T[..., 1] * 9) * .3; fib = roll(noise(R, .8, 60)) * .6 + roll(noise(R, 1.9, 150)) * .5; edge = st(e, 1, 8); h = edge * 6 + ring * 1.2 + fib * .9 + T[..., 2] * 1.6 - (v / bh - .5) ** 2 * 7 - kn * 2.5
    c = np.ones((N, N, 3), np.float32) * np.array([.150, .138, .150], np.float32); c *= (1 + .20 * T[..., 0:1]) * (1 + .13 * ring + .15 * fib)[..., None]; c = mix(c, [.07, .055, .05], np.clip(kn * 1.1, 0, .85)); c *= (1 - .8 * (1 - edge))[..., None]
    nail = np.zeros((N, N), np.float32)
    for i in range(nb):
        for q in (-26, 26):
            for y in (.24, .76): cv2.circle(nail, (int(cut[i] + q) % N, int((i + y) * bh)), 6, 1., -1, cv2.LINE_AA)
    c = mix(c, [.05, .05, .06], nail * .85); h -= nail * 3; l = light(h, (.66, -.55, .8), .5); wet = st(noise(R, 120) + noise(R, 40) * .4, -.4, 1.7); c *= (np.clip(l, .2, 2) * .7 + .3)[..., None]; c += (np.clip(l - .88, 0, 1) * (.35 + .9 * wet) + wet * .055)[..., None] * np.array([.22, .27, .37], np.float32); save(match(c, PAV), 'pavilion', 80)
PAV = (43, 43, 53)

for k in sys.argv[2:] or ('peak', 'hall', 'arena', 'pavilion'): {'peak': peak, 'hall': snow, 'arena': arena, 'pavilion': boards}[k]()
