"""itch.io 페이지 전체 배경: python3 tools/make_itch_bg.py → itch/page_bg.jpg(2560×1440)
본문(가운데 960px)에 가리지 않는 양옆 여백에 그림이 놓인다: 왼쪽은 벼랑의 소나무, 오른쪽은 달과 절벽, 그 사이로 단풍잎이 진다.
게임 안의 밤 골짜기 그림(side_pavilion)을 먹빛 두 색으로 옮기고 달·안개·잎을 그려 넣는다. 가장자리와 아래는 페이지 바탕색(#120e0c)으로 스며들어 화면이 더 커도 경계가 없다."""
import os
import cv2, numpy as np
from PIL import Image, ImageDraw
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); os.chdir(R)
W, H = 2560, 1440; PAGE = np.array([18, 14, 12.]); rng = np.random.default_rng(21)
ss = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def fbm(cells, seed, octaves=5, sx=1.):
    g = np.random.default_rng(seed); o = np.zeros((H, W), np.float32); a = 1; t = 0
    for k in range(octaves): c = cells * 2 ** k; n = g.random((max(2, int(c * H / W * sx) + 2), c + 2)).astype(np.float32); o += a * cv2.resize(n, (W, H), interpolation=cv2.INTER_CUBIC); t += a; a *= .5
    return o / t


# ── 바탕: 왼쪽은 소나무가, 오른쪽은 절벽이 여백에 오도록 같은 그림을 두 자리에서 떠 와 본문 뒤에서 잇는다 ──
src = np.asarray(Image.open('b3d/side_pavilion.webp').convert('RGB')).astype(np.float32); g = src @ np.float32([.30, .59, .11]); g = cv2.bilateralFilter(cv2.fastNlMeansDenoising(g.clip(0, 255).astype(np.uint8), None, 2.2, 5, 15).astype(np.float32), 5, 6, 2)   # 압축 자국을 먼저 지운다: 키우면 바둑판 무늬가 드러났다
big = cv2.resize(g, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4); land = ss(400, 560, np.mgrid[0:big.shape[0], 0:big.shape[1]][0]).astype(np.float32); big = cv2.GaussianBlur(big, (0, 0), 2.6) * (1 - land) + land * (big + 1.0 * (big - cv2.GaussianBlur(big, (0, 0), 1.7)) + .35 * (big - cv2.GaussianBlur(big, (0, 0), 9)))   # 하늘은 부드럽게, 산과 나무는 또렷하게
A, B = big[:, 0:W], big[:, 400:400 + W]; k = ss(1050, 1500, xx + 90 * (fbm(4, 2) - .5)); L = A * (1 - k) + B * k
L = np.maximum(L - 12, 0) / 118; L = 1 - np.exp(-1.25 * L ** 1.02); L = np.where(L > .55, .55 + .30 * (1 - np.exp(-(L - .55) / .30)), L)   # 밝은 구름이 납작하게 뭉치지 않게 위를 눕힌다

# ── 달: 오른쪽 여백. 구름이 앞을 지난다 ──
mx, my, mr = 1866, 246, 80; d = np.hypot(xx - mx, yy - my); disc = 1 - ss(mr - 1.6, mr + 1.6, d); u, v = (xx - mx) / mr, (yy - my) / mr; wob = (fbm(40, 5, 4) - .5) * .5
sea = .17 * np.max([a * np.exp(-(np.hypot((u - p) / r, (v - q) / (r * e)) + wob) ** 3) for p, q, r, e, a in ((-.30, -.34, .42, .85, 1.), (-.52, .06, .36, 1.25, .95), (-.24, .20, .34, .8, .8), (.20, -.50, .24, .7, .75), (.56, .30, .15, 1., .45))], 0); limb = 1 - .16 * np.clip(np.hypot(u, v), 0, 1) ** 4
moon = np.clip(1.0 * limb - 1.45 * cv2.GaussianBlur(sea.astype(np.float32), (0, 0), 2.2), 0, 1)
wisp = np.exp(-((v - .60 - .16 * np.sin(u * 1.3 + .6)) / .34) ** 2) * ss(.30, .62, fbm(14, 41, 6, 3.4)) * np.exp(-(u / 2.1) ** 4) * .74   # 달 아래쪽을 엷게 지나 양옆으로 풀리는 구름 한 겹
halo = np.exp(-(d / 210) ** 1.25) * .30 + np.exp(-(d / 620) ** 1.4) * .14

# ── 안개: 골짜기에 두 겹 ──
mist = ss(.46, .80, fbm(4, 11, 6, 3.6)) * np.exp(-((yy - 900) / 190) ** 2) * .34 + ss(.44, .78, fbm(6, 12, 6, 3.0)) * np.exp(-((yy - 1190) / 170) ** 2) * .30
tone = np.clip(L * .82 + halo * (.35 + .65 * L) * .9 + mist * (1 - L * .5), 0, 1)
stops = np.array([0, .16, .42, .72, 1.]); cols = np.array([[11, 8, 7], [24, 19, 17], [62, 52, 46], [122, 105, 90], [196, 176, 150.]]); img = np.stack([np.interp(tone, stops, cols[:, c]) for c in range(3)], -1)
img += (halo * np.exp(-((yy - my) / 420) ** 2))[..., None] * np.array([30, 21, 9.]); img = img * (1 - disc[..., None]) + np.array([238, 217, 174.]) * (moon * disc)[..., None]; img = img * (1 - wisp[..., None]) + np.array([112, 94, 77.]) * wisp[..., None]

# ── 단풍잎: 배너와 같은 붉은빛. ──
HALF = [(0, -1.), (.09, -.80), (.17, -.78), (.17, -.62), (.21, -.44), (.40, -.66), (.52, -.70), (.54, -.58), (.66, -.58), (.60, -.42), (.52, -.28), (.72, -.24), (.80, -.16), (.98, -.10), (.80, .02), (.62, .08), (.44, .12), (.50, .26), (.44, .36), (.24, .28), (.06, .24), (.035, .56), (.05, .92)]; LEAF = HALF + [(-a, b) for a, b in HALF[:0:-1]]


def leaf(img, x, y, r, rot, fl, col, blur, al):
    q = 4; s = int(r * 2.6 + blur * 8 + 8); m = Image.new('L', (s * q, s * q)); v = Image.new('L', (s * q, s * q)); c, n = np.cos(rot), np.sin(rot); P = [((s / 2 + (a * c * r - b * fl * n * r)) * q, (s / 2 + (a * n * r + b * fl * c * r)) * q) for a, b in LEAF]; ImageDraw.Draw(m).polygon(P, fill=255); dv = ImageDraw.Draw(v); o = ((s / 2 - .16 * fl * n * r) * q, (s / 2 + .16 * fl * c * r) * q)
    for a in (0, 6, 13, 32, 39): dv.line([o, P[a]], fill=255, width=max(1, int(r * .05 * q)))
    m, v = [np.asarray(z.resize((s, s), Image.LANCZOS)).astype(np.float32) / 255 for z in (m, v)]
    if blur: m, v = cv2.GaussianBlur(m, (0, 0), blur), cv2.GaussianBlur(v, (0, 0), blur)
    x0, y0 = int(x - s / 2), int(y - s / 2); a0, b0, a1, b1 = max(0, x0), max(0, y0), min(W, x0 + s), min(H, y0 + s)
    if a1 <= a0 or b1 <= b0: return
    m, v = m[b0 - y0:b1 - y0, a0 - x0:a1 - x0, None] * al, v[b0 - y0:b1 - y0, a0 - x0:a1 - x0, None]; t = np.linspace(.82, 1.18, b1 - b0)[:, None, None]; img[b0:b1, a0:a1] = img[b0:b1, a0:a1] * (1 - m) + np.array(col) * t * (1 - .38 * v) * m


R0, R1, R2 = (168, 44, 28), (190, 84, 36), (128, 32, 24)
for side, (x0, x1) in enumerate(((360, 790), (1775, 2230))):
    for i in range(13):
        z, x, y = rng.beta(1.5, 2.6), rng.uniform(x0, x1), 110 + (i + rng.random()) * 88
        while np.hypot(x - mx, y - my) < mr + 60: x = rng.uniform(x0, x1); y += 9   # 달 위에는 잎을 두지 않는다
        leaf(img, x, y, 8 + 24 * z, rng.uniform(0, 6.28), rng.uniform(.35, 1), (R0, R1, R2)[rng.integers(3)], 0 if z > .2 else .8, .60 + .32 * z)

# ── 종이결과 바탕색으로 스밈 ──
grain = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .8); img *= (1 + .030 * grain + .10 * (fbm(60, 31, 3) - .5))[..., None]
edge = ss(0, 420, xx) * ss(0, 420, W - 1 - xx) * ss(1440, 1010, yy) * (.55 + .45 * ss(0, 160, yy)); core = 1 - .72 * np.exp(-((xx - W / 2) / 400) ** 6)
img = PAGE + (img - PAGE) * (edge * core)[..., None]; img += rng.uniform(-.5, .5, img.shape)
Image.fromarray(img.clip(0, 255).round().astype(np.uint8)).save('itch/page_bg.jpg', quality=92, subsampling=0); print('itch/page_bg.jpg', W, H, os.path.getsize('itch/page_bg.jpg') // 1024, 'KB', '모서리', img[0, 0].round(), img[-1, W // 2].round())
