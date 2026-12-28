"""움직이는 itch.io 배너와 표지: python3 tools/make_itch_motion.py [banner|cover] → itch/banner.gif(1920×640), itch/cover.gif(630×500)와 예비용 APNG itch/*_anim.png. 모두 3MB 아래, 처음과 끝이 이어진다.
새 그림은 쓰지 않는다: 배경(bg_peak)에서 운해와 단풍잎을 나눠 구름은 흐르고 잎은 떨어지게 하고, 표지의 무진은 숨을 쉬며 머리카락·머리끈·찢긴 소매가 바람에 흔들린다.
구도와 글자는 make_itch_art.py 의 배너·표지와 같다. gifsicle 이 있으면 GIF 를 더 줄인다(없어도 된다)."""
import os, sys, base64, struct, zlib, shutil, subprocess, re
import cv2, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); os.chdir(R)
JOBS = [('banner', '1920', 'gif'), ('banner', '960', 'png'), ('cover', '630', 'gif'), ('cover', '630', 'png')]
if len(sys.argv) < 3: raise SystemExit(max(subprocess.call([sys.executable, __file__, *a]) for a in JOBS if a[0] in (sys.argv[1:] or a)))
ART, W, KIND = sys.argv[1], int(sys.argv[2]), sys.argv[3]
# 화면 비율, 배경의 배율과 자리(1배 그림에서), 한 장 시간(1/100초), 장 수. 둘 다 4.8초
BW, BH, BK, BX, BY, CS, N = {'banner': (960, 320, .75, 0, -74.8, 8, 60), 'cover': (630, 500, 610 / 720, -(610 * 16 / 9 - 630) * .34, -110 * .30, 5, 96)}[ART]
Z = W / BW; H = round(BH * Z); K = BK * Z; U = K / .75   # U: 배너 1배 그림의 1px 이 여기서 몇 px 인가
LIMIT = 2_900_000; rng = np.random.default_rng(7)

# ── 재료: 배경, 잎, 가리개(1280×720 좌표) ──
src = cv2.imread('images/anim/bg_peak.jpg').astype(np.float32); SH, SW = src.shape[:2]
LEAF = [(224, 295, 16, 12), (289, 294, 16, 13), (362, 326, 14, 6), (318, 353, 12, 9), (520, 434, 11, 9), (827, 439, 14, 9), (1099, 372, 21, 11), (1168, 439, 20, 11), (1087, 466, 17, 11), (1137, 520, 23, 12), (1242, 471, 27, 25)]
MORE = [(768, 416, 14, 7), (970, 417, 10, 6), (472, 373, 12, 8), (658, 377, 16, 9), (0, 156, 42, 48), (0, 268, 44, 36)]   # 지우기만 하는 잎(아주 작거나 화면 끝에서 잘린 것)
warm = cv2.GaussianBlur(np.clip((src[..., 2] - src[..., 0] - 14) / 42, 0, 1), (0, 0), .7)
sprites, hole = [], np.zeros((SH, SW), np.uint8)
for i, (x, y, w, h) in enumerate(LEAF + MORE):
    x0, y0, x1, y1 = max(0, x - 5), max(0, y - 5), min(SW, x + w + 5), min(SH, y + h + 5); hole[y0:y1, x0:x1] = 1
    if i < len(LEAF) and w > 13:   # 잎 바깥으로 잎 색을 번져 둔다: 크게 키우면 가장자리에 구름 색이 테처럼 남았다
        c, a = src[y0:y1, x0:x1], warm[y0:y1, x0:x1]; sprites.append((cv2.inpaint(c.astype(np.uint8), (a < .8).astype(np.uint8), 4, cv2.INPAINT_TELEA).astype(np.float32), a.copy()))
base = cv2.inpaint(src.astype(np.uint8), hole, 5, cv2.INPAINT_TELEA).astype(np.float32)
for x, y, w, h, dx, dy in ((0, 150, 42, 58, 0, 55), (0, 264, 42, 48, 0, -56)):   # 가장자리의 큰 잎 두 장은 메운 자국이 남아, 바로 옆 그림을 번지게 덮는다
    k = np.zeros((SH, SW), np.float32); k[y:y + h, max(0, x):x + w] = 1; k[:, 0:1] = k[:, 1:2]; k = cv2.GaussianBlur(k, (0, 0), 5, borderType=cv2.BORDER_REPLICATE)[..., None]; base = base * (1 - k) + np.roll(src, (-dy, -dx), (0, 1)) * k
hsv = cv2.cvtColor(base.astype(np.uint8), cv2.COLOR_BGR2HSV); yy, xx = np.mgrid[0:SH, 0:SW].astype(np.float32)
sea = ((cv2.GaussianBlur(base.mean(2), (0, 0), 3) > 128) & (hsv[..., 1] < 70) & (yy > 268)).astype(np.uint8); sea[:, :205] = 0
for poly in ([[0, 290], [205, 330], [340, 430], [440, 455], [560, 448], [700, 455], [720, 462], [880, 462], [1050, 486], [1075, 560], [1110, 720], [0, 720]],      # 벼랑
             [[405, 190], [470, 190], [530, 275], [530, 300], [470, 292], [405, 280]], [[515, 262], [610, 236], [650, 250], [680, 330], [660, 340], [600, 330], [520, 322]],   # 봉우리들
             [[940, 335], [975, 300], [1030, 345], [1025, 372], [945, 375]], [[1025, 270], [1080, 245], [1125, 270], [1115, 318], [1035, 325]],
             [[1100, 430], [1130, 300], [1190, 265], [1280, 225], [1280, 360], [1215, 400], [1160, 440], [1110, 425]], [[215, 300], [330, 270], [430, 300], [440, 318], [330, 330], [215, 318]]):
    cv2.fillPoly(sea, [np.array(poly)], 0)
sea = cv2.GaussianBlur(cv2.erode(sea, np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 5)

# ── 완성 크기로 옮긴다 ──
M = np.float32([[K, 0, BX * Z], [0, K, BY * Z]]); fit = lambda a: cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_AREA if K < 1 else cv2.INTER_CUBIC)
bg, sea = fit(base), fit(sea); gy, gx = np.mgrid[0:H, 0:W].astype(np.float32)
near = np.clip(((gy - BY * Z) / K - 228) / 234, 0, 1)   # 멀리(지평선)는 느리게, 가까이는 빠르게
sm = lambda a: a * a * (3 - 2 * a)


def noise(w, h, cells, seed):   # 가로로 이어지는 부드러운 무늬
    g = np.random.default_rng(seed).random((max(3, int(cells * h / w * 2.6)), cells)); g = np.concatenate([g[:, -2:], g, g[:, :2]], 1).astype(np.float32); s = w / cells
    return cv2.resize(g, (int(round(g.shape[1] * s)), h), interpolation=cv2.INTER_CUBIC)[:, int(2 * s):int(2 * s) + w]


mist = [np.clip(noise(W, H, 5, k) * .62 + noise(W, H, 11, k + 9) * .38 - .45, 0, 1) * 2.4 for k in (3, 5)]
roll = lambda m, d: cv2.remap(m, (gx - d) % W, gy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)


def clouds(t):   # 반 박자 어긋난 두 벌을 번갈아 섞는다: 저마다 되돌아가는 순간에는 보이지 않아 끊김 없이 한쪽으로만 흐른다
    out, a = np.zeros_like(bg), 0
    for k in (0, 1):
        f = (t + k * .5) % 1; w = 1 - abs(2 * f - 1); d = (f - .5) * (6 + 18 * near) * U
        out += cv2.remap(bg, gx - d, gy - d * .05, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) * w; a = a + roll(mist[k], (f - .5) * (26 + 70 * near) * U) * w
    o = bg + (out - bg) * sea[..., None]
    return o + (np.float32([238, 234, 238]) - o) * (np.clip(a * (.10 + .20 * near), 0, .34) * sea)[..., None]


# ── 떨어지는 잎: 한 잎이 두 바퀴(9.6초)에 걸쳐 지나가고, 한 바퀴 어긋난 짝이 이어받는다 ──
FALL = []
for i in range(9):
    z = [.75, 1.0, .85, 1.25, .7, 1.1, .9, 1.5, .8][i]
    FALL.append(dict(sp=sprites[i % len(sprites)], z=z, x=[.10, .22, .34, .47, .58, .70, .82, .03, .92][i] * W, y=-24 - 30 * rng.random(), vx=(70 + 60 * rng.random()) * U, sway=(10 + 12 * rng.random()) * U, n=int(rng.integers(3, 6)), r0=rng.random() * 6.28, rn=int(rng.choice([-2, -1, 1, 2])), off=[0, .55, .2, .8, .4, .95, .1, .65, .3][i], fl=int(rng.integers(2, 5))))


FRONT = [dict(FALL[1], x=.56 * W, z=1.7, off=.35, vx=60 * U), dict(FALL[4], x=.30 * W, z=1.9, off=1.25, vx=80 * U), dict(FALL[7], x=-.02 * W, z=2.1, off=.8, vx=95 * U)] if ART == 'cover' else []


def leaves(img, t, front=False):   # 표지에서는 세 잎이 무진의 앞(얼굴 아래)을 지난다
    for L in (FRONT if front else FALL):
        for c in (0, 1):
            u = ((t + c + L['off']) % 2) / 2; col, al = L['sp']; h, w = al.shape; s = K * L['z'] * 1.25; a = L['r0'] + 6.283 * L['rn'] * u + .5 * np.sin(6.283 * L['n'] * u); fl = .32 + .68 * abs(np.cos(6.283 * L['fl'] * u / 2 + L['r0']))
            x = L['x'] + L['vx'] * 2 * u + L['sway'] * np.sin(6.283 * L['n'] * u + L['r0']); y = L['y'] + (H + 80 - L['y']) * u + L['sway'] * .35 * np.sin(6.283 * L['n'] * u * 2)
            A = np.float32([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]) @ np.diag([s, s * fl]).astype(np.float32); T = np.float32([x, y]) - A @ np.float32([w / 2, h / 2]); m = np.hstack([A, T[:, None]]).astype(np.float32)
            r = int(max(w, h) * s) + 3; x0, y0, x1, y1 = max(0, int(x) - r), max(0, int(y) - r), min(W, int(x) + r), min(H, int(y) + r)
            if x1 <= x0 or y1 <= y0: continue
            m[0, 2] -= x0; m[1, 2] -= y0; q = cv2.warpAffine(al, m, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR)[..., None]; cc = cv2.warpAffine(col, m, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - q) + cc * q
    return img


# ── 배경 위의 층: make_itch_art.py 에서 배경 그림만 빼고, 표지는 [덮는 빛, 무진, 글자] 셋으로 나눈다 ──
def layers():
    s = open('tools/make_itch_art.py', encoding='utf-8').read(); FONT = re.search(r"FONT = '(.*)'\n", s)[1]; BASE = re.search(r"BASE = '(.*)'\n", s)[1].replace('background:#0a0908;', '', 1)
    L = re.search(r"'%s\.png': \(%d, %d, 2, \'\'\'(.*?)\'\'\'\)" % (ART, BW, BH), s, re.S)[1].split('\n')[1:]; L = [''.join(L)] if ART == 'banner' else [L[0], L[1], ''.join(L[2:])]; out = []
    with sync_playwright() as p:
        b = p.chromium.launch(); q = b.new_page(viewport={'width': BW, 'height': BH}, device_scale_factor=Z)
        for h in L:
            h = re.sub(r'src="([^"]+)"', lambda m: 'src="data:image/webp;base64,%s"' % base64.b64encode(open(m[1], 'rb').read()).decode(), h)
            q.set_content(f'<!DOCTYPE html><meta charset="utf-8">{FONT}<style>{BASE}body{{width:{BW}px;height:{BH}px}}</style><body>{h}', wait_until='networkidle'); q.evaluate('document.fonts.ready'); q.wait_for_timeout(400)
            if 'class="t"' in h and not q.evaluate("[...document.fonts].some(f => f.status === 'loaded')"): raise SystemExit('글꼴을 받지 못했다')
            a = cv2.imdecode(np.frombuffer(q.screenshot(omit_background=True), np.uint8), cv2.IMREAD_UNCHANGED).astype(np.float32); a = cv2.resize(a, (W, H), interpolation=cv2.INTER_AREA) if a.shape[1] != W else a
            a[..., 3] /= 255; a[..., :3] *= a[..., 3:]; out.append(a)   # 알파를 미리 곱해 둔다
        b.close()
    return out


over = lambda f, a: f * (1 - a[..., 3:]) + a[..., :3]
# 무진: (표지 1배 그림의 자리 x, y, 퍼지는 반경, 흔들리는 폭 x, y, 박자 어긋남, 한 바퀴에 흔들리는 횟수). 가닥의 끝일수록 크게, 얼굴은 그대로 둔다
SWAY = [(521, 160, 17, 3.6, .8, .0, 1), (527, 92, 13, 3.8, 1.0, .9, 2), (514, 56, 14, 2.4, .8, .5, 1), (478, 28, 14, 1.8, .6, .2, 1), (423, 108, 11, 2.8, .7, 1.4, 1), (424, 138, 11, 3.0, .7, 1.8, 2), (448, 162, 10, 2.2, .5, 2.2, 1), (512, 128, 12, 1.8, .4, .4, 1),
        (333, 322, 24, 3.0, 1.6, 1.0, 1), (618, 300, 24, 2.6, 1.6, 2.4, 1), (352, 356, 26, 1.6, .8, 1.6, 1)]


def figure(a, t):
    x, y = gx / Z, gy / Z; dx, dy = np.zeros_like(x), np.zeros_like(x); br = .5 - .5 * np.cos(6.2832 * t)
    dy -= 1.5 * br * sm(np.clip((372 - y) / 150, 0, 1)); dx += (x - 492) * .0045 * br * np.exp(-((y - 262) / 70) ** 2)   # 숨: 가슴이 차오르며 어깨와 머리가 함께 오른다
    for cx, cy, r, ax, ay, ph, n in SWAY:
        g = np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * r * r)); w = np.sin(6.2832 * n * t - ph) * .75 + np.sin(6.2832 * 2 * n * t - ph * 1.7) * .25; dx += g * ax * 1.6 * w; dy += g * ay * 1.5 * np.cos(6.2832 * n * t - ph)
    return cv2.remap(a, gx - dx * Z, gy - dy * Z, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).clip(0, 255)


LY = layers()


def frame(i):
    t = i / N; f = leaves(clouds(t), t)
    if ART == 'cover': f = leaves(over(over(f, LY[0]), figure(LY[1], t)), t, True)
    return np.clip(over(f, LY[-1]), 0, 255)


RAW = [frame(i) for i in range(N)]

# ── 색 255개 + 투명 하나. 눈에 띄지 않는 변화는 앞 장을 그대로 둔다(두 바퀴째를 써서 이음매도 같다) ──
def kmean(px, k): cv2.setRNGSeed(5); return cv2.kmeans(px.reshape(-1, 3).astype(np.float32), k, None, (3, 30, .5), 1, cv2.KMEANS_PP_CENTERS)[2]


lf = np.concatenate([c[a > .6] for c, a in sprites]); px = np.concatenate([RAW[i].reshape(-1, 3) for i in range(0, N, 12)]); wm = px[(px[:, 2] - px[:, 0]) > 45]   # 잎과 도장의 주황·빨강은 화면에서 작아, 몫을 따로 떼어 준다
P = np.concatenate([kmean(px[rng.integers(0, len(px), 50000)], 215), kmean(lf * .84, 14), kmean(wm[rng.integers(0, len(wm), 12000)], 26)]).clip(0, 255).round(); pal = P[:, ::-1].astype(np.uint8).tobytes()
g = np.mgrid[0:64, 0:64, 0:64].reshape(3, -1).T.astype(np.float32) * 4 + 2; wt = np.float32([.8, 1.2, 1]); LUT = np.concatenate([(((c[:, None] - P[None]) * wt) ** 2).sum(2).argmin(1) for c in np.array_split(g, 64)]).astype(np.uint8).reshape(64, 64, 64)
def grain(n=64):   # 고르게 흩어진 잔 알갱이(파란 잡음): 망점 무늬가 보이지 않게
    a = np.random.default_rng(11).random((n, n)).astype(np.float32)
    for _ in range(14): b = np.tile(a, (3, 3)); a = (b - cv2.GaussianBlur(b, (0, 0), 1.5))[n:2 * n, n:2 * n]; a = a.ravel().argsort().argsort().reshape(n, n).astype(np.float32) / n / n
    return a - .5


dots = np.tile(grain(), (H // 64 + 1, W // 64 + 1))[:H, :W, None]


def index(f): q = np.clip(f + dots * 6, 0, 255).astype(np.uint8) >> 2; return LUT[q[..., 0], q[..., 1], q[..., 2]]


def encode(thr):
    shown = RAW[0].copy(); idx = index(shown); out = []
    for i in range(1, 2 * N):
        new = RAW[i % N]; ch = np.abs(new - shown).max(2) > thr; shown[ch] = new[ch]; ni = np.where(ch, index(shown), idx)
        if i == N: first = ni.copy(); out = [(0, 0, first)]
        elif i > N:
            d = ni != idx; ys, xs = np.where(d)
            if len(ys): y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; out.append((x0, y0, np.where(d, ni, 255)[y0:y1, x0:x1].astype(np.uint8)))
            else: out.append((0, 0, np.full((1, 1), 255, np.uint8)))
        idx = ni
    # 마지막 장 다음은 첫 장을 통째로 다시 그린다
    return out


def apng(fr, path):
    ck = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d)); o = [b'\x89PNG\r\n\x1a\n', ck(b'IHDR', struct.pack('>IIBBBBB', W, H, 8, 3, 0, 0, 0)), ck(b'acTL', struct.pack('>II', len(fr), 0)), ck(b'PLTE', bytes(pal).ljust(765, b'\0') + b'\0\0\0'), ck(b'tRNS', b'\xff' * 255 + b'\0')]; seq = 0
    for i, (x, y, a) in enumerate(fr):
        h, w = a.shape; o.append(ck(b'fcTL', struct.pack('>IIIIIHHBB', seq, w, h, int(x), int(y), CS, 100, 0, 1 if i else 0))); seq += 1; z = zlib.compressobj(9, zlib.DEFLATED, 15, 9); d = z.compress(np.hstack([np.zeros((h, 1), np.uint8), a]).tobytes()) + z.flush()
        if i: o.append(ck(b'fdAT', struct.pack('>I', seq) + d)); seq += 1
        else: o.append(ck(b'IDAT', d))
    open(path, 'wb').write(b''.join(o) + ck(b'IEND', b''))


def lzw(a):   # GIF 의 LZW
    out, buf, nb, size, tab, nxt = bytearray(), 0, 0, 9, {}, 258
    def put(c):
        nonlocal buf, nb
        buf |= c << nb; nb += size
        while nb >= 8: out.append(buf & 255); buf >>= 8; nb -= 8
    put(256); d = a.tobytes(); cur = d[0]
    for c in d[1:]:
        k = (cur << 8) | c; v = tab.get(k)
        if v is not None: cur = v; continue
        put(cur)
        if nxt < 4096:
            tab[k] = nxt
            if nxt == 1 << size: size += 1
            nxt += 1
        else: put(256); tab, nxt, size = {}, 258, 9
        cur = c
    put(cur); put(257)
    if nb: out.append(buf & 255)
    return bytes(out)


def gif(fr, path):
    o = [b'GIF89a' + struct.pack('<HHBBB', W, H, 0xF7, 0, 0) + bytes(pal).ljust(768, b'\0'), b'\x21\xff\x0bNETSCAPE2.0\x03\x01\0\0\0']
    for i, (x, y, a) in enumerate(fr):
        h, w = a.shape; d = lzw(a); o.append(b'\x21\xf9\x04' + struct.pack('<BHBB', 0x05 if i else 0x04, CS, 255, 0) + b'\x2c' + struct.pack('<HHHHB', int(x), int(y), w, h, 0) + b'\x08' + b''.join(bytes([len(d[j:j + 255])]) + d[j:j + 255] for j in range(0, len(d), 255)) + b'\0')
    open(path, 'wb').write(b''.join(o) + b'\x3b')
    if shutil.which('gifsicle'): subprocess.run(['gifsicle', '-b', '-O3', path], check=True, stderr=subprocess.DEVNULL)


name, save = {'gif': (f'itch/{ART}.gif', gif), 'png': (f'itch/{ART}_anim.png', apng)}[KIND]
for thr in (3, 4, 5, 6, 7, 8, 10, 12):
    save(encode(thr), name); n = os.path.getsize(name)
    if n <= LIMIT: break
print(name, W, H, f'{N}장 {N * CS / 100}초', f'{n / 1e6:.2f}MB', '문턱', thr)
if n > LIMIT: raise SystemExit('3MB를 넘는다: 너비를 줄인다')
