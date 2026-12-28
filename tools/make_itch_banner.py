"""움직이는 itch.io 배너: python3 tools/make_itch_banner.py → itch/banner.gif(1920×640), itch/banner_anim.png(APNG, 960×320). [너비 gif|png]를 주면 하나만. 둘 다 3MB 아래, 처음과 끝이 이어진다.
새 그림은 쓰지 않는다: 배경(bg_peak)에서 운해와 단풍잎을 나눠, 구름은 흐르게 하고 잎은 떼어 내어 떨어지게 한다. 글자는 make_itch_art.py 의 배너와 같다.
gifsicle 이 있으면 GIF 를 더 줄인다(없어도 된다)."""
import os, sys, struct, zlib, shutil, subprocess, importlib.util, re
import cv2, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); os.chdir(R)
if len(sys.argv) < 2: raise SystemExit(max(subprocess.call([sys.executable, __file__, *a]) for a in (('1920', 'gif'), ('960', 'png'))))
W = int(sys.argv[1]); KIND = sys.argv[2:] or ['gif', 'png']; H = W // 3; K = W / 1280; N, CS = 60, 8   # 60장 × 0.08초 = 4.8초
LIMIT = 2_900_000; rng = np.random.default_rng(7)

# ── 재료: 배경, 잎, 가리개(1280×720 좌표) ──
src = cv2.imread('images/anim/bg_peak.jpg').astype(np.float32); SH, SW = src.shape[:2]
LEAF = [(224, 295, 16, 12), (289, 294, 16, 13), (362, 326, 14, 6), (318, 353, 12, 9), (520, 434, 11, 9), (827, 439, 14, 9), (1099, 372, 21, 11), (1168, 439, 20, 11), (1087, 466, 17, 11), (1137, 520, 23, 12), (1242, 471, 27, 25)]
MORE = [(768, 416, 14, 7), (970, 417, 10, 6), (472, 373, 12, 8), (658, 377, 16, 9), (0, 156, 42, 48), (0, 268, 44, 36)]   # 지우기만 하는 잎(아주 작거나 화면 끝에서 잘린 것)
warm = cv2.GaussianBlur(np.clip((src[..., 2] - src[..., 0] - 14) / 42, 0, 1), (0, 0), .7)
sprites, hole = [], np.zeros((SH, SW), np.uint8)
for i, (x, y, w, h) in enumerate(LEAF + MORE):
    x0, y0, x1, y1 = max(0, x - 5), max(0, y - 5), min(SW, x + w + 5), min(SH, y + h + 5); hole[y0:y1, x0:x1] = 1
    if i < len(LEAF) and w > 13: sprites.append((src[y0:y1, x0:x1].copy(), warm[y0:y1, x0:x1].copy()))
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

# ── 배너 크기로 옮긴다(가로를 꽉 채우고 세로는 34% 자리) ──
top = (SH - SW / 3) * .34; M = np.float32([[K, 0, 0], [0, K, -top * K]]); fit = lambda a: cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_AREA if K < 1 else cv2.INTER_CUBIC)
bg, sea = fit(base), fit(sea); gy, gx = np.mgrid[0:H, 0:W].astype(np.float32)
near = np.clip((gy / H - .30) / .55, 0, 1)   # 멀리(지평선)는 느리게, 가까이는 빠르게
sm = lambda a: a * a * (3 - 2 * a)


def noise(w, h, cells, seed):   # 가로로 이어지는 부드러운 무늬
    g = np.random.default_rng(seed).random((max(3, int(cells * h / w * 2.6)), cells)); g = np.concatenate([g[:, -2:], g, g[:, :2]], 1).astype(np.float32); s = w / cells
    return cv2.resize(g, (int(round(g.shape[1] * s)), h), interpolation=cv2.INTER_CUBIC)[:, int(2 * s):int(2 * s) + w]


mist = [np.clip(noise(W, H, 5, k) * .62 + noise(W, H, 11, k + 9) * .38 - .45, 0, 1) * 2.4 for k in (3, 5)]
roll = lambda m, d: cv2.remap(m, (gx - d) % W, gy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)


def clouds(t):   # 반 박자 어긋난 두 벌을 번갈아 섞는다: 저마다 되돌아가는 순간에는 보이지 않아 끊김 없이 한쪽으로만 흐른다
    out, a = np.zeros_like(bg), 0
    for k in (0, 1):
        f = (t + k * .5) % 1; w = 1 - abs(2 * f - 1); d = (f - .5) * (6 + 18 * near) * W / 960
        out += cv2.remap(bg, gx - d, gy - d * .05, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) * w; a = a + roll(mist[k], (f - .5) * (26 + 70 * near) * W / 960) * w
    o = bg + (out - bg) * sea[..., None]
    return o + (np.float32([238, 234, 238]) - o) * (np.clip(a * (.10 + .20 * near), 0, .34) * sea)[..., None]


# ── 떨어지는 잎: 한 잎이 두 바퀴(9.6초)에 걸쳐 지나가고, 한 바퀴 어긋난 짝이 이어받는다 ──
FALL = []
for i in range(9):
    z = [.75, 1.0, .85, 1.25, .7, 1.1, .9, 1.5, .8][i]
    FALL.append(dict(sp=sprites[i % len(sprites)], z=z, x=[.10, .22, .34, .47, .58, .70, .82, .03, .92][i] * W, y=-24 - 30 * rng.random(), vx=(70 + 60 * rng.random()) * W / 960, sway=(10 + 12 * rng.random()) * W / 960, n=int(rng.integers(3, 6)), r0=rng.random() * 6.28, rn=int(rng.choice([-2, -1, 1, 2])), off=[0, .55, .2, .8, .4, .95, .1, .65, .3][i], fl=int(rng.integers(2, 5))))


def leaves(img, t):
    for L in FALL:
        for c in (0, 1):
            u = ((t + c + L['off']) % 2) / 2; col, al = L['sp']; h, w = al.shape; s = K * L['z'] * 1.25; a = L['r0'] + 6.283 * L['rn'] * u + .5 * np.sin(6.283 * L['n'] * u); fl = .32 + .68 * abs(np.cos(6.283 * L['fl'] * u / 2 + L['r0']))
            x = L['x'] + L['vx'] * 2 * u + L['sway'] * np.sin(6.283 * L['n'] * u + L['r0']); y = L['y'] + (H + 80 - L['y']) * u + L['sway'] * .35 * np.sin(6.283 * L['n'] * u * 2)
            A = np.float32([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]) @ np.diag([s, s * fl]).astype(np.float32); T = np.float32([x, y]) - A @ np.float32([w / 2, h / 2]); m = np.hstack([A, T[:, None]]).astype(np.float32)
            r = int(max(w, h) * s) + 3; x0, y0, x1, y1 = max(0, int(x) - r), max(0, int(y) - r), min(W, int(x) + r), min(H, int(y) + r)
            if x1 <= x0 or y1 <= y0: continue
            m[0, 2] -= x0; m[1, 2] -= y0; q = cv2.warpAffine(al, m, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR)[..., None]; cc = cv2.warpAffine(col, m, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - q) + cc * q
    return img


# ── 글자: make_itch_art.py 의 배너에서 배경 그림만 뺀다 ──
def text():
    s = open('tools/make_itch_art.py', encoding='utf-8').read(); FONT = re.search(r"FONT = '(.*)'\n", s)[1]; BASE = re.search(r"BASE = '(.*)'\n", s)[1].replace('background:#0a0908;', '', 1)
    body = re.search(r"'banner\.png': \(960, 320, 2, \'\'\'(.*?)\'\'\'\)", s, re.S)[1].split('</div>', 1)[1]
    with sync_playwright() as p:
        b = p.chromium.launch(); q = b.new_page(viewport={'width': 960, 'height': 320}, device_scale_factor=W / 960)
        q.set_content(f'<!DOCTYPE html><meta charset="utf-8">{FONT}<style>{BASE}body{{width:960px;height:320px}}</style><body>{body}', wait_until='networkidle'); q.evaluate('document.fonts.ready'); q.wait_for_timeout(400)
        if not q.evaluate("document.fonts.check('700 40px \"Cormorant Garamond\"') && [...document.fonts].some(f => f.status === 'loaded')"): raise SystemExit('글꼴을 받지 못했다')
        d = q.screenshot(omit_background=True); b.close()
    a = cv2.imdecode(np.frombuffer(d, np.uint8), cv2.IMREAD_UNCHANGED).astype(np.float32); return cv2.resize(a, (W, H), interpolation=cv2.INTER_AREA) if a.shape[1] != W else a


TX = text(); TA = TX[..., 3:] / 255
frame = lambda i: np.clip((lambda f: f * (1 - TA) + TX[..., :3] * TA)(leaves(clouds(i / N), i / N)), 0, 255)
RAW = [frame(i) for i in range(N)]

# ── 색 255개 + 투명 하나. 눈에 띄지 않는 변화는 앞 장을 그대로 둔다(두 바퀴째를 써서 이음매도 같다) ──
def kmean(px, k): cv2.setRNGSeed(5); return cv2.kmeans(px.reshape(-1, 3).astype(np.float32), k, None, (3, 30, .5), 1, cv2.KMEANS_PP_CENTERS)[2]


lf = np.concatenate([c[a > .6] for c, a in sprites]); px = np.concatenate([RAW[i].reshape(-1, 3) for i in range(0, N, 12)]); wm = px[(px[:, 2] - px[:, 0]) > 45]   # 잎과 도장의 주황·빨강은 화면에서 작아, 몫을 따로 떼어 준다
P = np.concatenate([kmean(px[rng.integers(0, len(px), 50000)], 215), kmean(lf * .84, 14), kmean(wm[rng.integers(0, len(wm), 12000)], 26)]).clip(0, 255).round(); pal = P[:, ::-1].astype(np.uint8).tobytes()
g = np.mgrid[0:64, 0:64, 0:64].reshape(3, -1).T.astype(np.float32) * 4 + 2; wt = np.float32([.8, 1.2, 1]); LUT = np.concatenate([(((c[:, None] - P[None]) * wt) ** 2).sum(2).argmin(1) for c in np.array_split(g, 64)]).astype(np.uint8).reshape(64, 64, 64)
B8 = np.array([[0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22], [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]], np.float32) / 64 - .5
bayer = np.tile(B8, (H // 8 + 1, W // 8 + 1))[:H, :W, None]


def index(f): q = np.clip(f + bayer * 5, 0, 255).astype(np.uint8) >> 2; return LUT[q[..., 0], q[..., 1], q[..., 2]]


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


for name, save in (('itch/banner.gif', gif), ('itch/banner_anim.png', apng)):
    if name[-3:] not in KIND: continue
    for thr in (4, 5, 6, 7, 8, 10, 12):
        save(encode(thr), name); n = os.path.getsize(name)
        if n <= LIMIT: break
    print(name, W, H, f'{N}장 {N * CS / 100}초', f'{n / 1e6:.2f}MB', '문턱', thr)
    if n > LIMIT: raise SystemExit('3MB를 넘는다: 너비를 줄인다')
