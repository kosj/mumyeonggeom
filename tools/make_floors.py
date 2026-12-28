"""전투 배경 그림의 바닥을 위에서 본 모양으로 펴고 이어 붙여 3D 바닥 텍스처를 만든다.

  python3 tools/make_floors.py <배경 원본 폴더(png/jpg)> <나올 폴더>   → floor_<장소>.webp (1024×1024, 가로세로 FLOOR 단위)

왜: 예전 전투 바닥은 평평한 배경 그림이라 카메라가 돌면 인물만 돌고 바닥은 그대로여서 오려 붙인 것처럼 보였다.
방법: 그림의 지평선(yh)과 눈높이(hc)로 바닥 평면을 되쏘아 펴고(원근 보정), 쓸 만한 조각을 이미지 퀼팅(Efros–Freeman)으로 이어 붙인다.
(지금 쓰는 바닥은 대숲만 여기서 만든다. 나머지 넷은 make_ground.py)
비무대·누각은 그 위에 돌 이음새·널빤지·문양을 그린다. numpy, opencv-python-headless, pillow 가 필요하다.
"""
import sys, os
import cv2, numpy as np
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
TH, TW, HC, N, FLOOR = .849, 1.51, .74, 1024, 7.0
rng = np.random.default_rng(7)

def load(n):
    for e in ('png', 'jpg'):
        p = os.path.join(SRC, ('%s.' + e) % n)
        if os.path.exists(p): return cv2.imread(p)
        p = os.path.join(SRC, ('bg_%s.' + e) % n)
        if os.path.exists(p): return cv2.imread(p)
    raise SystemExit('그림 없음: ' + n)

def rect(im, yh, x0, x1, d0, d1, ppu):   # 바닥의 [x0,x1]×[카메라에서 d0..d1] 를 위에서 본 그림으로
    H, W = im.shape[:2]; w, h = int((x1 - x0) * ppu), int((d1 - d0) * ppu)
    X, D = np.meshgrid(np.linspace(x0, x1, w), np.linspace(d1, d0, h))
    return cv2.remap(im, ((X / (D * TW) + .5) * W).astype(np.float32), ((HC / (D * TH) + yh) * H).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)

def flat(p, s=61):   # 넓은 밝기 얼룩을 고르게(이어 붙여도 반복이 안 보이게)
    f = p.astype(np.float32); return np.clip(f - cv2.GaussianBlur(f, (0, 0), s) * .8 + f.mean((0, 1)) * .8, 0, 255).astype(np.uint8)

def quilt(src, n=N, b=150, ov=44, tries=60):   # 이미지 퀼팅, 가장자리까지 이어지게(반복 타일)
    src = src.astype(np.float32); h, w = src.shape[:2]; st = b - ov; k = int(np.ceil(n / st)); T = k * st
    out = np.zeros((T + ov, T + ov, 3), np.float32); done = np.zeros((T + ov, T + ov), bool)
    def seam(e):   # 겹친 곳에서 차이가 가장 작은 길
        c = e.copy()
        for i in range(1, len(c)):
            l = np.r_[np.inf, c[i-1, :-1]]; r = np.r_[c[i-1, 1:], np.inf]; c[i] += np.minimum(np.minimum(l, c[i-1]), r)
        m = np.zeros_like(e); j = int(c[-1].argmin())
        for i in range(len(c) - 1, -1, -1):
            m[i, j:] = 1
            if i: a = max(0, j - 1); j = a + int(c[i-1, a:j+2].argmin())
        return m
    for i in range(k):
        for j in range(k):
            y, x = i * st, j * st; tgt = out[y:y+b, x:x+b]; dn = done[y:y+b, x:x+b]; best, be = None, 1e18
            for _ in range(tries):
                a, c = rng.integers(0, h - b + 1), rng.integers(0, w - b + 1); p = src[a:a+b, c:c+b]
                if rng.random() < .5: p = p[:, ::-1]
                e = ((p - tgt)[dn] ** 2).mean() if dn.any() else 0
                if e < be: best, be = p, e
            m = np.ones((b, b), np.float32); e = ((best - tgt) ** 2).sum(2)
            if j: m[:, :ov] = np.minimum(m[:, :ov], seam(e[:, :ov]))
            if i: m[:ov] = np.minimum(m[:ov], seam(e[:ov].T).T)
            m = cv2.GaussianBlur(m, (0, 0), 3) if (i or j) else m; m[~dn] = 1
            out[y:y+b, x:x+b] = tgt * (1 - m[..., None]) + best * m[..., None]; done[y:y+b, x:x+b] = True
    r = np.linspace(0, 1, ov, dtype=np.float32)   # 끝과 처음을 섞어 반복이 이어지게
    out[:, :ov] = out[:, T:T+ov] * (1 - r[None, :, None]) + out[:, :ov] * r[None, :, None]; out[:ov] = out[T:T+ov] * (1 - r[:, None, None]) + out[:ov] * r[:, None, None]
    return cv2.resize(np.clip(out[:T, :T], 0, 255).astype(np.uint8), (n, n), interpolation=cv2.INTER_AREA)

def noise(s, amp):
    g = rng.normal(0, 1, (N, N)).astype(np.float32); g = np.fft.ifft2(np.fft.fft2(g) * np.exp(-(np.add.outer(np.fft.fftfreq(N)**2, np.fft.fftfreq(N)**2)) * (s * 6.28) ** 2 / 2)).real; return (g / g.std() * amp).astype(np.float32)
def lines(im, L, dark, soft=1.1):   # L: 0..1 선 진하기
    L = cv2.GaussianBlur(L, (0, 0), soft)[..., None] * (1 + noise(9, .35)[..., None]).clip(.2, 1.5); return np.clip(im * (1 - L.clip(0, 1) * dark), 0, 255)
def save(im, n, q=80):
    Image.fromarray(cv2.cvtColor(np.clip(im, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB)).save(os.path.join(OUT, 'floor_%s.webp' % n), quality=q, method=6); print(n, os.path.getsize(os.path.join(OUT, 'floor_%s.webp' % n)))

snow = quilt(flat(rect(load('hall'), .56, -1.4, 1.4, 2.05, 4.6, 190)), b=190, ov=60)
save(snow, 'hall', 78)
rock = quilt(flat(rect(load('peak'), .42, -1.35, .95, 2.1, 3.6, 210)), b=170, ov=52)
save(rock, 'peak', 74)
path = quilt(flat(rect(load('bamboo'), .55, -.45, .45, 1.95, 3.1, 330), 15), b=210, ov=70, tries=140).astype(np.float32)   # 달빛 얼룩은 빼고 흙 결만(얼룩이 남으면 무늬가 되풀이돼 보인다)
grit = noise(70, .11) + noise(24, .10) + noise(8, .085) + noise(3, .07) + noise(1.2, .06); grit += np.clip(noise(5, 1.) - 1.5, 0, 1) * .5   # 흙덩이·잔돌
path = np.clip((path - path.mean()) * .22 + path.mean(), 0, 255) * (1 + grit)[..., None] * np.array([.98, 1.0, 1.03], np.float32)
def leaves(im, n, lo, hi, sh):   # 떨어진 댓잎: 가늘고 끝이 뾰족한 잎을 그림자와 함께 흩뿌린다(가장자리를 넘어가면 반대쪽에도)
    for _ in range(n):
        x, y, a, l, w = rng.random() * N, rng.random() * N, rng.random() * 6.283, rng.uniform(12, 30), rng.uniform(1.4, 2.8); t = np.linspace(-1, 1, 9); c = rng.uniform(-.22, .22)
        up = np.stack([t * l, c * l * (1 - t * t) + w * (1 - np.abs(t) ** 1.7)], 1); dn = np.stack([t[::-1] * l, c * l * (1 - t[::-1] ** 2) - w * (1 - np.abs(t[::-1]) ** 1.7)], 1); P = np.concatenate([up, dn])
        R_ = np.array([[np.cos(a), np.sin(a)], [-np.sin(a), np.cos(a)]]); P = P @ R_; k = rng.uniform(lo, hi); col = np.array([(38, 60, 58), (30, 66, 78), (34, 52, 72), (44, 74, 66)][rng.integers(4)], np.float32) * k
        for ox in (-N, 0, N):
            for oy in (-N, 0, N):
                Q = P + (x + ox, y + oy)
                if Q.max() < 0 or Q.min() > N * 2 or (Q[:, 0].max() < 0) or (Q[:, 1].max() < 0) or Q[:, 0].min() > N or Q[:, 1].min() > N: continue
                cv2.fillPoly(im, [np.int32((Q + (2.5, 3.5)) * 8)], tuple(float(v) for v in im.mean((0, 1)) * sh), cv2.LINE_AA, 3)
                cv2.fillPoly(im, [np.int32(Q * 8)], tuple(float(v) for v in col), cv2.LINE_AA, 3); mid = np.int32((np.stack([t * l * .9, c * l * (1 - t * t)], 1) @ R_ + (x + ox, y + oy)) * 8)
                cv2.polylines(im, [mid], False, tuple(float(v) for v in col * 1.35), 1, cv2.LINE_AA, 3)
    return im
path = leaves(np.ascontiguousarray(path.astype(np.float32)), 420, .5, .85, .72); path = leaves(path, 170, .85, 1.35, .6)
save(path * 1.12 + 3, 'bamboo', 78)

# 비무대: 돌 결은 그림에서, 이음새와 둥근 문양은 새로 그린다(펴면 흐려지는 자리)
A = load('arena'); stone = quilt(flat(rect(A, .46, -1.2, 1.2, 3.1, 4.3, 170)), b=150, ov=50).astype(np.float32); stone = cv2.GaussianBlur(stone, (0, 0), 1.2)
u = N / FLOOR; L = np.zeros((N, N), np.float32); sz = int(.5 * u)
tone = np.ones((N, N), np.float32); yy, xx = np.mgrid[0:N, 0:N].astype(np.float32); cx = N / 2
R = np.hypot(xx - cx, yy - cx) / u; th = np.arctan2(yy - cx, xx - cx)
rows = 14
for i in range(rows):
    y0, y1 = int(i * N / rows), int((i + 1) * N / rows); off = (i % 2) * .5; m = 7
    cv2.line(L, (0, y0), (N, y0), 1., 3)
    for j in range(m + 1):
        x = int((j + off) * N / m); cv2.line(L, (x % N, y0), (x % N, y1), 1., 3); x2 = int((j + 1 + off) * N / m)
        s = 1 + rng.normal(0, .035); tone[y0:y1, max(0, x):min(N, x2)] = s
        if x < 0: tone[y0:y1, 0:x2] = s
L[R < 1.72] = 0; tone[R < 1.72] = 1.0
g = lines(stone * cv2.GaussianBlur(tone, (0, 0), 1.5)[..., None], L, .42)
M = np.zeros((N, N), np.float32); c = (N // 2, N // 2)
for r, t in ((1.72, 5), (1.62, 2), (1.36, 2), (1.28, 5), (.52, 3), (.46, 2)): cv2.circle(M, c, int(r * u), 1., t, cv2.LINE_AA)
for k in range(48):   # 뇌문(번개무늬) 띠
    a = k / 48 * 2 * np.pi; pts = []
    for (dr, da) in ((1.40, .08), (1.58, .08), (1.58, .86), (1.46, .86), (1.46, .34), (1.52, .34), (1.52, .62)): b = a + da / 48 * 2 * np.pi; pts.append([cx + np.cos(b) * dr * u, cx + np.sin(b) * dr * u])
    cv2.polylines(M, [np.int32(pts)], False, 1., 2, cv2.LINE_AA)
for k in range(8):    # 구름 소용돌이 여덟
    a = k / 8 * 2 * np.pi; px, py = cx + np.cos(a) * .9 * u, cx + np.sin(a) * .9 * u
    for s, sgn in ((1., 1), (.72, -1)):
        t = np.linspace(.3, 3.6 * np.pi, 80); rr = .035 * u * t / np.pi * 1.55 * s; ph = a + (0 if sgn > 0 else np.pi * .55)
        cv2.polylines(M, [np.int32(np.stack([px + np.cos(sgn * t + ph) * rr, py + np.sin(sgn * t + ph) * rr], 1))], False, 1., 3 if s == 1 else 2, cv2.LINE_AA)
    cv2.ellipse(M, (int(cx + np.cos(a + .39) * 1.08 * u), int(cx + np.sin(a + .39) * 1.08 * u)), (int(.13 * u), int(.05 * u)), np.degrees(a + .39) + 90, 0, 300, 1., 2, cv2.LINE_AA)
t = np.linspace(0, 2 * np.pi, 200)               # 가운데 태극
cv2.polylines(M, [np.int32(np.stack([cx + np.where(t < np.pi, -.23, .23) * u + np.cos(t * np.where(t < np.pi, 1, -1) + 0) * .23 * u, cx + np.where(t < np.pi, 1, 1) * np.sin(t) * .23 * u], 1))], False, 1., 3, cv2.LINE_AA)
for s in (-1, 1): cv2.circle(M, (int(cx + s * .23 * u), int(cx)), int(.055 * u), 1., -1, cv2.LINE_AA)
g = lines(g, M, .5, .9); g = g * (1 - .07 * ((R < 1.28) & (R > .52)))[..., None]
save(g + noise(26, 4)[..., None], 'arena', 76)

# 누각: 널빤지. 나뭇결은 그림 색을 써서 새로 만든다
P = load('pavilion'); base = np.array([34, 30, 30], np.float32) * 1.0; W_ = np.zeros((N, N, 3), np.float32); nb = 16
grain = np.fft.ifft2(np.fft.fft2(rng.normal(0, 1, (N, N))) * np.exp(-(np.add.outer((np.fft.fftfreq(N) * 2.2 * 6.28) ** 2, (np.fft.fftfreq(N) * 60 * 6.28) ** 2)) / 2)).real.astype(np.float32); grain /= grain.std()
S = np.zeros((N, N), np.float32)
for i in range(nb):
    y0, y1 = int(i * N / nb), int((i + 1) * N / nb); s = 1 + rng.normal(0, .12); W_[y0:y1] = base * s * (1 + .22 * np.roll(grain[y0:y1], rng.integers(0, N), 1)[..., None])
    cv2.line(S, (0, y0), (N, y0), 1., 4); x = int(rng.integers(0, N)); cv2.line(S, (x, y0), (x, y1), 1., 3)
    for q in (x - 14, x + 14): cv2.circle(S, (q % N, y0 + 16), 3, .8, -1); cv2.circle(S, (q % N, y1 - 16), 3, .8, -1)
W_ = lines(W_, S, .75, 1.0); shine = np.clip(noise(60, .5) + .3, 0, 1)[..., None]; W_ = W_ + shine * np.array([20, 15, 11], np.float32)   # 젖은 마루에 달빛
save(W_ * 1.25, 'pavilion', 80)
