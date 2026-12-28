#!/usr/bin/env python3
"""마지막 장의 이벤트 컷을 이미 있는 일러스트(스탠딩·배경·컷)로 짠다: python3 tools/make_cuts.py [hall_neck hall_wept hall_ink hall_slay]

hall_neck  꿇은 사형의 목에 닿은 반 토막 검 (bh_sur + bg_hall)
hall_wept  검을 거둔 뒤 무너져 우는 사형 (bh_cry + bg_hall)
hall_ink   베는 순간, 먹빛 (bh_blink)
hall_slay  맹주를 벤 순간, 붉게 물든 눈 (bg_hall_kneel)
hall_read  재판의 사흘: 관을 벗고 머리가 센 맹주가 명부를 읽는다 (bg_hall_kneel + 붓글씨)
hall_names 마지막 줄이 빈 명부 (붓글씨). 이 둘은 YUJI=<yuji-boku.ttf> 가 필요하다
hall_walk  갈라선 삼천 사이로 걸어 나가는 등 (bg_endA 의 무진 + bg_hall + 스탠딩의 그림자)
hall_pour  문으로 쏟아지는 서른다섯 (bg_gate_masked 를 눈 내리는 낮의 빛으로)
hall_lean  품에 기댄 설하 (mj_cry + sh_blink)
hall_sword 눈밭에 꽂힌 반 토막 검 (tools/cut_sword.webp = battle-src/src/sword.js 로 그린 무진의 검)
ruins_stone 비석과 무진만 (bg_ruins)
arena_cup  맹주가 손수 내민 잔 (ng_smk + bh_n 의 팔 + 그려 넣은 잔)
hall_knelt 새 맹주의 등 뒤에서 본, 무릎 꿇은 삼천 (bg_endA 의 무진 + bg_hall)
ruins_grave 아직 이름이 없는 작은 돌 (bg_endD)
guest      무림맹 객사의 밤 (bg_inn 을 밤으로). 컷이 아니라 배경이다
chamber    그 객사의 방 안 (bg_valley_sickbed 에서 사람 없는 자리만 이어 붙이고 창밖을 guest 의 밤으로)
hall_atleft hall_atright hall_atsteps arena_atdrum valley_athouse bamboo_atdeep 같은 장소를 다른 자리에서 본 배경 (bg_hall·bg_arena·bg_valley·bg_bamboo). 컷이 아니라 배경이라 인물이 그대로 선다
만든 뒤 python3 tools/make_depth.py <키> 로 깊이 그림을 다시 만든다(tools/live.json 의 fig 도 함께)."""
import os, sys, math, random, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = ROOT + '/images/anim/'; C = ROOT + '/images/ch/'
W, H = 1920, 1080
F = lambda im: np.asarray(im).astype(np.float32) / 255
I = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); U, V = xx / W, yy / H
def ramp(a, b, t): k = np.clip((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k)

def bg(name, box, blur, mul=(1, 1, 1)):
    im = Image.open(A + name + '.jpg').convert('RGB'); w, h = im.size; im = im.crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h))).resize((W, H), Image.LANCZOS)
    return F(im.filter(ImageFilter.GaussianBlur(blur))) * np.array(mul, np.float32)

def sprite(name, scale, pos, rot=0, pivot=(384, 330)):
    """pos: 그림 속 pivot 이 놓일 화면 자리(비율). 흰 테두리는 알파를 조금 깎고 가장자리 색을 안쪽 색으로 채워 없앤다"""
    im = Image.open(C + name + '.webp').convert('RGBA'); a = im.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.6)); rgb = im.convert('RGB')
    core = F(im.getchannel('A').filter(ImageFilter.MinFilter(7)))[..., None]; b = F(rgb) * core; num = F(I(b).filter(ImageFilter.GaussianBlur(5))); den = F(I(np.repeat(core, 3, 2)).filter(ImageFilter.GaussianBlur(5)))
    fill = num / np.maximum(den, .02); edge = 1 - F(im.getchannel('A').filter(ImageFilter.MinFilter(5)))[..., None]; rgb = I(F(rgb) * (1 - edge) + np.minimum(F(rgb), fill) * edge)
    c, s = math.cos(rot) / scale, math.sin(rot) / scale; px, py = pos[0] * W, pos[1] * H; M = (c, s, pivot[0] - c*px - s*py, -s, c, pivot[1] + s*px - c*py)
    f = lambda q: q.transform((W, H), Image.AFFINE, M, Image.BICUBIC)
    P = lambda x, y: (px + ((x - pivot[0]) * math.cos(rot) - (y - pivot[1]) * math.sin(rot)) * scale, py + ((x - pivot[0]) * math.sin(rot) + (y - pivot[1]) * math.cos(rot)) * scale)
    rg = f(rgb).filter(ImageFilter.UnsharpMask(2.2, 70, 2)); return F(rg), F(f(a))[..., None], P

def over(b, c, a): return b * (1 - a) + c * a
def mask(draw, blur=0, ss=2):
    m = Image.new('L', (W*ss, H*ss), 0); d = ImageDraw.Draw(m); draw(d, ss); m = m.resize((W, H), Image.LANCZOS); return F(m.filter(ImageFilter.GaussianBlur(blur)) if blur else m)[..., None]

def strands(P, seed, n, roots, length, drop, wind, w0=3.2):
    """바람에 풀린 머리카락 몇 올: 뿌리에서 굵고 끝에서 가늘다"""
    R = np.random.default_rng(seed)
    def dr(d, ss):
        for i in range(n):
            r = roots[i % len(roots)]; x0, y0 = r[0] + R.normal(0, r[2]), r[1] + R.normal(0, r[2] * .5); L = length * R.uniform(.55, 1.15); wx = wind * R.uniform(.5, 1.4); dy = drop * R.uniform(.7, 1.2); cv = R.uniform(-22, 22); w = w0 * R.uniform(.45, 1)
            pts = [P(x0 + wx * L * (t ** 1.6) + cv * math.sin(t * 3.1), y0 + dy * L * t) for t in np.linspace(0, 1, 40)]
            for k in range(39): ww = max(1, w * ss * math.sin(math.pi * min(1, .25 + .75 * (1 - k / 39)) * .5) * (1 - k / 41)); d.line([pts[k][0]*ss, pts[k][1]*ss, pts[k+1][0]*ss, pts[k+1][1]*ss], fill=235, width=max(1, int(round(ww))))
    return mask(dr, .5)

def snow(b, seed, n, big, tint=(.93, .96, 1)):
    R = np.random.default_rng(seed)
    def dr(d, ss):
        for i in range(n): x, y, r = R.uniform(0, W), R.uniform(0, H), R.uniform(1.2, 3.6); d.ellipse([(x-r)*ss, (y-r*.9)*ss, (x+r)*ss, (y+r*.9)*ss], fill=int(R.uniform(110, 245)))
    b = over(b, np.array(tint, np.float32), mask(dr, .8) * .85)
    def dr2(d, ss):
        for i in range(big): x, y, r = R.uniform(0, W), R.uniform(0, H), R.uniform(9, 24); d.ellipse([(x-r)*ss, (y-r)*ss, (x+r)*ss, (y+r)*ss], fill=int(R.uniform(50, 130)))
    return over(b, np.array(tint, np.float32), mask(dr2, 7) * .6)

def finish(b, name, vig=.45, grain=.012, sat=1, con=1.08):
    g = b.mean(2, keepdims=True); b = g + (b - g) * sat; b = (b - .45) * con + .45
    r = np.sqrt(((U - .52) * 1.15) ** 2 + ((V - .46) * 1.0) ** 2); b = b * (1 - vig * ramp(.32, .82, r))[..., None]
    b = b + np.random.default_rng(3).normal(0, grain, (H, W, 1)); im = I(b).resize((1280, 720), Image.LANCZOS)
    im.save(A + 'bg_' + name + '.jpg', quality=90); im.save(A + 'bg_' + name + '.avif', quality=68); print('만듦', name)

def shade(c, a, cool=(.86, .90, .985), side=1, amt=.42, foot=.26):
    """대낮처럼 하얀 스탠딩을 눈 오는 마당의 빛으로: 한쪽에서 들고, 아래로 어두워진다"""
    l = c.mean(2, keepdims=True); m = np.array(cool, np.float32); bl = F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(46)))[..., None]
    gx = np.roll(bl, -34, 1) - np.roll(bl, 34, 1); form = np.clip(.5 + side * gx * 2.2, 0, 1)   # 가장자리에서 말려드는 그늘
    k = 1 - amt * (1 - form) - foot * ramp(.42, 1.05, V)[..., None]; o = c * m * k; return o + (l ** 3) * .05

def blade(b, tip, root, w0, w1, notch=True):
    """화면 앞에서 목으로 뻗은 반 토막 칼날. 앞쪽은 흐리고 끝은 또렷하다"""
    tx, ty = tip[0]*W, tip[1]*H; rx, ry = root[0]*W, root[1]*H; L = math.hypot(tx-rx, ty-ry); ux, uy = (tx-rx)/L, (ty-ry)/L; nx, ny = -uy, ux
    s = ((xx - rx)*ux + (yy - ry)*uy) / L; t = (xx - rx)*nx + (yy - ry)*ny; hw = w0 + (w1 - w0) * np.clip(s, 0, 1); q = t / hw   # q -1..1: 칼등(위)→날(아래)
    end = 1 + (np.interp(q, [-1, -.62, -.35, -.05, .3, .55, 1], [-.006, .012, -.016, .010, -.022, .004, -.03]) if notch else 0) ; a = np.clip((1 - np.abs(q)) * hw / 1.4 + .5, 0, 1) * np.clip((end - s) * L / 1.4 + .5, 0, 1)
    up = np.array([.80, .86, .94], np.float32); lo = np.array([.34, .40, .50], np.float32); g = ramp(-.12, .02, q)[..., None]; col = up * (1 - g) + lo * g
    streak = (.5 + .5*np.sin(s*23 + 1.4)) * (.5 + .5*np.sin(s*7.1 + .6)); col = col * (.72 + .5*streak[..., None]); col = col + (np.exp(-((q - .0) / .05) ** 2) * .30)[..., None] + (np.exp(-((q - .95) / .07) ** 2) * .55)[..., None] - (np.exp(-((q + .97) / .08) ** 2) * .25)[..., None]
    col = col + (np.exp(-(((s - end) * L + 5) / 5) ** 2) * .5)[..., None]   # 부러진 면의 흰빛
    col = np.clip(col, 0, 1.1); a = a[..., None]
    sh = F(I(np.roll(np.roll(a[..., 0], 26, 0), 10, 1)).filter(ImageFilter.GaussianBlur(9)))[..., None]; b = b * (1 - sh * .42)
    near = 1 - ramp(.18, .62, s)[..., None]; pre = I(np.concatenate([np.clip(col * a, 0, 1)], 2)).filter(ImageFilter.GaussianBlur(9)); pa = F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(9)))[..., None]
    sharp = over(b, col, a); soft = b * (1 - pa) + F(pre); return sharp * (1 - near) + soft * near

def breath(b, at, r, amt):
    n = np.random.default_rng(8).random((9, 16)).astype(np.float32); n = F(I(n).resize((W, H), Image.BICUBIC)); d = np.sqrt(((U - at[0]) / r[0]) ** 2 + ((V - at[1]) / r[1]) ** 2); return over(b, np.array([.86, .90, .97], np.float32), (np.exp(-d * d * 2.2) * (.35 + .9 * n) * amt)[..., None])

HAIR = np.array([.075, .080, .095], np.float32)
def lone(name, kind):
    ink = kind == 'ink'
    if kind == 'neck': b = bg('bg_hall', (.20, .30, .80, .90), 9, (.70, .75, .84)); c, a, P = sprite('bh_sur', 2.05, (.655, .60), .10)
    elif kind == 'wept': b = bg('bg_hall', (.16, .42, .72, .98), 10, (.80, .83, .90)); c, a, P = sprite('bh_cry', 1.95, (.60, .72), .235)
    else: b = bg('bg_hall', (.20, .30, .80, .90), 12); c, a, P = sprite('bh_blink', 2.05, (.60, .60), .06)
    fig = shade(c, a, side=1); rim = np.clip(a - np.roll(np.roll(a, -4, 1), 5, 0), 0, 1); b = over(b, np.array([.60, .66, .77], np.float32), F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(30)))[..., None] * .22)
    b = over(b, fig, a); b = b + rim * .16
    h = strands(P, 5, 26, [(312, 122, 7), (306, 150, 8), (300, 200, 14), (296, 240, 14), (440, 220, 12)], 200, .92, -.62 if kind != 'wept' else -.30); b = over(b, HAIR, h * .92)
    if not ink:   # 어깨에 얹힌 눈: 위를 보는 가장자리를 따라 얇게 쌓인다
        al = a[..., 0]; R = np.random.default_rng(11); nz = F(I(R.random((90, 160)).astype(np.float32)).resize((W, H), Image.BICUBIC)); th = 6 + 13 * np.clip((nz - .30) * 1.9, 0, 1); base = F(I(al).filter(ImageFilter.GaussianBlur(2.2)))
        up = np.zeros_like(al); dn = np.zeros_like(al)
        for q in range(1, 20): up = np.maximum(up, (1 - np.roll(base, q, 0)) * (th > q)); dn = np.maximum(dn, np.roll(base, -q, 0) * (th * .45 > q))
        zone = np.zeros_like(al); 
        for (x0, y0), (x1, y1) in [((228, 330), (322, 296)), ((468, 292), (566, 352))]:
            p0, p1 = P(x0, y0), P(x1, y1); L2 = (p1[0]-p0[0])**2 + (p1[1]-p0[1])**2; k = np.clip(((xx-p0[0])*(p1[0]-p0[0]) + (yy-p0[1])*(p1[1]-p0[1])) / L2, 0, 1); d = np.hypot(xx - p0[0] - k*(p1[0]-p0[0]), yy - p0[1] - k*(p1[1]-p0[1])); zone = np.maximum(zone, (1 - ramp(26, 58, d)) * np.clip(np.minimum(k, 1 - k) * 9, 0, 1))
        sn = np.clip(np.maximum(up * al, dn * (1 - al)), 0, 1) * zone; sn = F(I(sn).filter(ImageFilter.GaussianBlur(1.3)))[..., None]; b = over(b, np.array([.84, .89, .97], np.float32) * (1 - .16 * F(I(np.roll(sn[..., 0], -5, 0)).filter(ImageFilter.GaussianBlur(3)))[..., None]) , sn * .93)
    if kind == 'neck':
        n = P(346, 268); b = blade(b, (n[0]/W, n[1]/H), (-.06, 1.10), 70, 20); m = P(352, 224); b = breath(b, (m[0]/W - .045, m[1]/H + .02), (.09, .10), .55)
    if kind == 'wept':
        def tears(d, ss):
            for (x0, y0), (x1, y1), w in [((343, 178), (346, 214), 2.6), ((408, 176), (411, 208), 2.6)]:
                q = [P(x0 + (x1-x0)*t + 2*math.sin(t*5), y0 + (y1-y0)*t) for t in np.linspace(0, 1, 20)]
                for k in range(19): d.line([q[k][0]*ss, q[k][1]*ss, q[k+1][0]*ss, q[k+1][1]*ss], fill=210, width=int(w*ss))
                e = q[-1]; d.ellipse([(e[0]-4.5)*ss, (e[1]-3)*ss, (e[0]+4.5)*ss, (e[1]+8)*ss], fill=245)
        b = over(b, np.array([.92, .96, 1], np.float32), mask(tears, .7) * .85); b = breath(b, (P(372, 236)[0]/W - .03, P(372, 236)[1]/H + .03), (.10, .09), .5)
    if ink:
        l = (b @ np.array([.3, .59, .11], np.float32)); paper = np.array([.925, .905, .86], np.float32); al = a[..., 0]
        lf = (c @ np.array([.3, .59, .11], np.float32)); t = np.clip((lf - .16) / .60, 0, 1) ** .85; t = t * (1 - .55 * ramp(.62, 1.02, V) * (1 - ramp(.80, 1, t))); ft = paper * (t[..., None] * .95 + .05); wash = 1 - .16 * F(I(al).filter(ImageFilter.GaussianBlur(60))) - .10 * ramp(.5, 1, V); b = over(paper * wash[..., None], ft, a); b = over(b, HAIR * .9, h * .85)
        
        # 화면을 가로지르는 먹 한 획과 그 끝의 붉은 매화
        s = np.clip((U - .02) / .96, 0, 1); yc = .83 - .40 * U + .05 * np.sin(U * 3.0); R = np.random.default_rng(4); dry = F(I(R.random((270, 60)).astype(np.float32)).resize((W, H), Image.BICUBIC)); wd = .030 * np.clip(np.sin(s * math.pi), 0, 1) ** .55; q = (V - yc) / np.maximum(wd, 1e-4); st = np.clip((1 - np.abs(q)) * 6, 0, 1) * np.clip(1.5 - ramp(.35, 1, s) * dry * 2.4, 0, 1) * (s > 0) * (s < 1); b = over(b, np.array([.06, .055, .06], np.float32), st[..., None] * .93)
        def pet(d, ss):
            for i in range(26):
                x = R.uniform(.30, .98); y = .83 - .40*x - R.exponential(.10) + .03; r = R.uniform(7, 21); an = R.uniform(0, 6.28)
                if .50 < x < .69 and y < .52: continue   # 얼굴은 비워 둔다
                pts = [(x*W + math.cos(an)*r*math.cos(u)*1.0 - math.sin(an)*r*.62*math.sin(u), y*H + math.sin(an)*r*math.cos(u) + math.cos(an)*r*.62*math.sin(u)) for u in np.linspace(0, 6.28, 22)]; d.polygon([(p[0]*ss, p[1]*ss) for p in pts], fill=int(R.uniform(170, 250)))
        b = over(b, np.array([.72, .07, .08], np.float32), mask(pet, .8)); finish(b, name, .30, .016, 1, 1.02); return
    b = snow(b, 21 if kind == 'neck' else 33, 150, 9); finish(b, name)

def slay():
    k = F(Image.open(A + 'bg_hall_kneel.jpg').convert('RGB').resize((W, H), Image.LANCZOS)); l = k @ np.array([.3, .59, .11], np.float32); base = np.stack([l]*3, 2) * np.array([.93, .95, 1.0], np.float32)
    R = np.random.default_rng(6); n = sum(F(I(R.random((q, q*2)).astype(np.float32)).resize((W, H), Image.BICUBIC)) * w for q, w in ((5, .5), (13, .3), (40, .2)))
    # 꿇은 자리에서 번지는 붉은 눈: 땅(아래쪽)에만, 인물의 먹빛은 그대로
    d = np.sqrt(((U - .66) / .46) ** 2 + ((V - .90) / .21) ** 2) - (n - .5) * 1.5; red = np.clip(1.25 - d, 0, 1) * ramp(.655, .72, V) * ramp(.30, .52, l) * np.where((np.abs(U - .665) < .035) & (V > .83) & (V < .92), 0, 1); b = base * (1 - red[..., None]) + base * np.array([.86, .13, .13], np.float32) * red[..., None]
    b = b * (1 - .35 * ramp(.62, .35, V) * ramp(.5, .2, l))[..., None]
    mist = ramp(.36, .70, V + (n - .5) * .16) * np.clip(1.25 - np.abs(U - .62) * 1.5, 0, 1); b = b * (1 - mist[..., None] * np.array([-.06, .74, .72], np.float32))   # 붉은 기운이 눈안개를 타고 오른다(대사창이 땅을 가려도 붉게 보인다)
    # 검이 지나간 자리: 두 사람 사이를 긋는 흰 호
    cx, cy, r = .43, .98, .60; ax, ay = (U - cx) * 16 / 9 * .92, V - cy; rr = np.sqrt(ax*ax + ay*ay); an = np.arctan2(-ay, ax); w = .020 * np.clip(np.sin(np.clip((an - .72) / 1.25, 0, 1) * math.pi), 0, 1) ** .8; q = (rr - r) / np.maximum(w, 1e-4); arc = np.where(q < 0, np.clip(1 + q / 3.2, 0, 1) ** 2, np.clip(1 - q, 0, 1)) * (an > .72) * (an < 1.97); b = over(b, np.array([1, 1, 1], np.float32), (arc * .92)[..., None])
    def drops(dv, ss):
        for i in range(34):
            t = R.uniform(.72, 1.0); q = r + R.normal(.05, .03); x = cx + math.cos(t) * q / (16 / 9 * .92); y = cy - math.sin(t) * q; s = min(7, R.exponential(2) + 1); dv.ellipse([(x*W - s*1.6)*ss, (y*H - s)*ss, (x*W + s*1.6)*ss, (y*H + s)*ss], fill=230)
    b = over(b, np.array([.62, .05, .06], np.float32), mask(drops, .7)); b = snow(b, 9, 90, 4, (1, .97, .97)); b = snow(b, 14, 80, 4, (.74, .10, .10)); finish(b, 'hall_slay', .5, .014, 1, 1.18)

# ── 재판의 사흘 ─────────────────────────────────────────────
NAMES = """延泰慶 朴正洙 李景雲 崔東根 鄭漢守 姜文吉 石大成 趙萬福 尹三林 張春山 韓七星 安順明 宋太平 柳文善 林百川
南正吉 徐仲元 申東植 權石 金順女 洪桂月 朴末禮 白善女 高大用 文在天 吳山 裵東白 全福 孫一男 許青""".split()
def font(size):
    """붓글씨 글꼴(Yuji Boku, OFL): npm pack @fontsource/yuji-boku 로 받아 woff2 를 ttf 로 풀고 YUJI=<파일> 로 넘긴다"""
    from PIL import ImageFont; return ImageFont.truetype(os.environ['YUJI'], size)
def usable():
    from fontTools.ttLib import TTFont; c = TTFont(os.environ['YUJI']).getBestCmap(); return [n for n in NAMES if all(ord(x) in c for x in n)]

def paper(w, h, seed):
    R = np.random.default_rng(seed); n = sum(F(I(R.random((max(2, int(h / q)), max(2, int(w / q)))).astype(np.float32)).resize((w, h), Image.BICUBIC)) * k for q, k in ((260, .5), (60, .3), (9, .2)))
    fib = F(I(R.random((h, max(2, w // 34))).astype(np.float32)).resize((w, h), Image.BICUBIC)); return np.array([.905, .872, .795], np.float32) * (.90 + .16 * n[..., None]) - (fib[..., None] - .5) * .035

def scroll(w, h, cols, size, seed, top=.10, blank=1, step=None):
    """이름을 오른쪽부터 내려쓴 두루마리. 맨 왼쪽 blank 줄은 비워 둔다. (그림, 줄 간격)"""
    b = paper(w, h, seed); im = Image.new('L', (w, h), 0); d = ImageDraw.Draw(im); ft = font(size); R = np.random.default_rng(seed + 1); N = usable(); step = step or w / cols
    for c in range(cols - blank):
        s = N[(c + seed) % len(N)]; x = w - (c + .5) * step; y = h * top
        gap = size * (1.12 if len(s) > 2 else 1.75)
        for ch in s:
            g = Image.new('L', (size * 2, size * 2), 0); ImageDraw.Draw(g).text((size, size), ch, font=ft, fill=255, anchor='mm'); g = g.rotate(R.normal(0, 1.8), Image.BICUBIC); im.paste(255, (int(x - size + R.normal(0, size * .02)), int(y - size * .5)), g); y += gap
    ink = F(im.filter(ImageFilter.GaussianBlur(size * .008))); dry = F(I(R.random((h // 5 + 1, w // 5 + 1)).astype(np.float32)).resize((w, h), Image.BICUBIC)); ink = ink * (1 - .30 * ramp(.62, .95, dry)); bleed = F(im.filter(ImageFilter.GaussianBlur(size * .05)))
    b = b * (1 - bleed[..., None] * .16); b = over(b, np.array([.075, .068, .072], np.float32), ink[..., None] * .95)
    line = np.zeros((h, w), np.float32)
    for c in range(cols + 1): x = int(np.clip(w - c * step, 1, w - 2)); line[int(h*.045):int(h*.955), x-1:x+1] = 1
    for y in (.045, .955): line[int(h*y)-2:int(h*y)+2, :] = 1
    return over(b, np.array([.52, .20, .16], np.float32), F(I(line).filter(ImageFilter.GaussianBlur(.8)))[..., None] * .55), step

def persp(im, quad):
    """im(0~1 배열)을 화면의 네 점(왼위, 오른위, 오른아래, 왼아래; 비율)에 맞춰 눕힌다"""
    import cv2
    h, w = im.shape[:2]; M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), np.float32([[x * W, y * H] for x, y in quad]))
    return cv2.warpPerspective(im.astype(np.float32), M, (W, H), flags=cv2.INTER_AREA), cv2.warpPerspective(np.ones((h, w), np.float32), M, (W, H))[..., None]

def names():
    """마지막 줄이 빈 명부: 가까이서"""
    p, st = scroll(3000, 1900, 9, 268, 0, .13); b = bg('bg_hall', (.1, .62, .9, .98), 26, (.80, .84, .92))
    c, a = persp(p, [(.215, -.20), (1.235, -.12), (1.295, 1.10), (.110, 1.02)]); sh = F(I(np.roll(a[..., 0], 26, 0)).filter(ImageFilter.GaussianBlur(24)))[..., None]; b = over(b * (1 - .45 * sh), c, a)
    roll = mask(lambda d, ss: d.polygon([((x) * W * ss, y * H * ss) for x, y in ((.182, -.22), (.228, -.22), (.130, 1.06), (.070, 1.06))], fill=255), 1.4)   # 감긴 끝
    x0 = .228 + (V + .22) / 1.28 * (-.098); q = (x0 - U) / .054; tube = np.array([.90, .86, .78], np.float32) * (1.02 - .70 * np.abs(np.clip(q, 0, 1) - .38) ** 1.1)[..., None]; b = over(b * (1 - .30 * (np.exp(-np.clip(U - x0, 0, 1) / .018) * (U > x0))[..., None]), tube, roll)
    # 앞의 줄들은 그늘로 물러나고 빈 줄에만 빛이 든다
    li = np.exp(-(((U - .290 + (V - .4) * .075) / .125) ** 2)); b = b * (np.array([.60, .65, .76], np.float32) + np.array([.50, .43, .30], np.float32) * li[..., None] + np.array([.16, .16, .16], np.float32) * ramp(.2, .75, U)[..., None] * (1 - li[..., None]))
    # 종이에 내려앉아 녹은 눈
    R = np.random.default_rng(5); wet = mask(lambda d, ss: [d.ellipse([(x-r)*ss, (y-r*.8)*ss, (x+r)*ss, (y+r*.8)*ss], fill=int(R.uniform(90, 170))) for x, y, r in zip(R.uniform(.12*W, W, 22), R.uniform(0, H, 22), R.uniform(8, 26, 22))], 5); b = b * (1 - wet * .16)
    b = snow(b, 41, 46, 7); finish(b, 'hall_names', .42, .012, .95, 1.10)

def read():
    """꿇은 맹주가 눈 위에 펼친 명부를 읽는다: bg_hall_kneel 의 맹주를 떼어 고개를 숙이고, 관을 벗기고, 머리를 희게"""
    import cv2
    im = cv2.imread(A + 'bg_hall_kneel.jpg'); K = 7; px = lambda pts: np.array([[700 + x / K, 300 + y / K] for x, y in pts], np.float32)
    head = px([(424, 282), (402, 328), (391, 372), (387, 402), (352, 440), (300, 460), (304, 478), (322, 490), (316, 506), (301, 526), (309, 545), (304, 574), (288, 604), (264, 634), (254, 664), (257, 700), (268, 718), (290, 698), (330, 682), (384, 662), (420, 690), (444, 742), (478, 800), (520, 905), (575, 790), (640, 690), (725, 604), (790, 584), (822, 540), (840, 482), (846, 436), (866, 412), (868, 384), (846, 350), (810, 336), (788, 312), (750, 286), (700, 262), (650, 241), (600, 226), (530, 220), (470, 228), (432, 252)])
    neck = px([(430, 735), (520, 640), (640, 580), (760, 575), (725, 604), (640, 690), (575, 790), (520, 905), (478, 802)])
    body = np.array([[768.5, 414], [774, 436], [779, 418], [790, 401], [803, 386.5], [814, 382.5], [820, 383], [823, 391], [850, 397], [874, 412], [882, 432], [900, 470], [935, 530], [975, 590], [1010, 622], [1060, 640], [1110, 660], [1152, 674], [1120, 684], [1000, 686], [900, 686], [820, 684], [740, 678], [684, 658], [690, 630], [722, 596], [752, 545], [756, 500], [750, 460], [752, 440], [762, 424]], np.float32)
    def cutm(poly, grow=3):
        m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [poly.astype(np.int32)], 1); g = np.full(m.shape, cv2.GC_BGD, np.uint8); k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)); g[cv2.dilate(m, k(2*grow+1)) > 0] = cv2.GC_PR_BGD; g[m > 0] = cv2.GC_PR_FGD; g[cv2.erode(m, k(2*grow+3)) > 0] = cv2.GC_FGD
        cv2.grabCut(im, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK); r = ((g == 1) | (g == 3)).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(r); return (lab == 1 + np.argmax(st[1:, 4])).astype(np.float32) if n > 1 else r.astype(np.float32)
    s = 4; up = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_LANCZOS4)[..., ::-1].astype(np.float32) / 255; soft = cv2.GaussianBlur(up, (0, 0), 3.2); up = np.clip(up + (up - soft) * .55, 0, 1)
    U4 = lambda m: np.clip((cv2.GaussianBlur(cv2.resize(m, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC), (0, 0), 3.0) - .5) * 3.2 + .42, 0, 1)
    poly4 = lambda p, bl=2: cv2.GaussianBlur(cv2.fillPoly(np.zeros(up.shape[:2], np.float32), [(p * s).astype(np.int32)], 1), (0, 0), bl)
    mb = U4(cutm(body)) * (1 - poly4(px([(430, 560), (860, 560), (725, 602), (640, 690), (575, 790), (518, 985), (478, 806), (430, 760)]), 1.4)); mh = poly4(head, 1.6)
    # 머리와 수염을 희게: 살빛이 아닌 곳만
    lum = up @ np.array([.3, .59, .11], np.float32); skin = cv2.GaussianBlur(np.clip((up[..., 0] - up[..., 2] - .05) * 14, 0, 1) * np.clip((lum - .34) * 8, 0, 1), (0, 0), 1.5); hair = poly4(px([(415, 300), (430, 235), (500, 205), (640, 215), (720, 250), (800, 320), (900, 330), (900, 470), (840, 600), (700, 600), (690, 470), (650, 440), (590, 470), (560, 640), (400, 700), (240, 760), (230, 600), (300, 560), (330, 560), (400, 590), (520, 610), (540, 520), (575, 380), (560, 300), (430, 300)]), 5) + poly4(px([(300, 505), (350, 490), (400, 530), (408, 600), (380, 600), (365, 555), (310, 540)]), 4); hair = np.clip(hair + .55 * poly4(px([(385, 385), (440, 345), (490, 340), (520, 372), (470, 372), (400, 398)]), 3), 0, 1) * (1 - skin)
    white = np.clip(.33 + lum * .98, 0, .90)[..., None] * np.array([.95, .97, 1.0], np.float32); hd = up * (1 - hair[..., None]) + white * hair[..., None]
    # 내리뜬 눈: 흰자를 눈꺼풀로 덮고 속눈썹 선을 긋는다
    lid = poly4(px([(424, 392), (450, 384), (478, 398), (474, 410), (446, 414), (426, 408)]), 2.2)[..., None]; hd = over(hd, np.array([.74, .585, .51], np.float32), lid); lash = np.zeros(up.shape[:2], np.float32); cv2.polylines(lash, [(px([(420, 404), (440, 416), (462, 417), (484, 408)]) * s).astype(np.int32)], False, 1, 4, cv2.LINE_AA); hd = over(hd, np.array([.12, .09, .09], np.float32), cv2.GaussianBlur(lash, (0, 0), 1)[..., None])
    # 화면으로: 고개는 목덜미를 축으로 숙인다
    Z = 2.02; ox, oy = .655 * W - 800 * Z, .815 * H - 686 * Z; pv = px([(640, 660)])[0]; T = lambda ang: (lambda R: np.vstack([R, [0, 0, 1]]))(cv2.getRotationMatrix2D((float(pv[0]), float(pv[1])), ang, 1)); B = np.array([[Z, 0, ox], [0, Z, oy], [0, 0, 1]]); S4 = np.diag([1 / s, 1 / s, 1])
    put = lambda q, ang=0: cv2.warpAffine(q, (B @ T(ang) @ S4)[:2], (W, H), flags=cv2.INTER_AREA)
    b = bg('bg_hall', (.12, .20, .92, 1.0), 5, (.86, .89, .95)); tone = np.array([.90, .93, .99], np.float32); b = over(b, bg('bg_hall', (.12, .20, .92, 1.0), 1.2, (.90, .93, .98)), ramp(.56, .70, V)[..., None])
    # 눈 위에 펼친 명부. 무릎 앞에서 화면 왼쪽 밖으로 이어진다
    p, _ = scroll(3400, 760, 17, 150, 3, .16); q = [(-.10, .640), (.560, .655), (.600, .800), (-.16, .845)]; c, a = persp(p, q); sh = F(I(np.roll(a[..., 0], 10, 0)).filter(ImageFilter.GaussianBlur(9)))[..., None]; b = over(b * (1 - .38 * sh), c * tone * (.93 + .1 * (1 - V[..., None])), a)
    R = np.random.default_rng(12)
    def drift(d, ss):
        for i in range(430):
            x = R.uniform(-.02, .60); e = .845 - (x + .16) * .0592 if i % 3 else .640 + (x + .10) * .0227; r0 = R.exponential(9) + 3; y = e + R.normal(.004 if i % 3 else -.004, .006); d.ellipse([(x*W - r0*2.4)*ss, (y*H - r0*.7)*ss, (x*W + r0*2.4)*ss, (y*H + r0*.7)*ss], fill=int(R.uniform(120, 240)))
        for i in range(60): x, y, r0 = R.uniform(0, .5), R.uniform(.66, .82), R.uniform(2, 7); d.ellipse([(x*W - r0*1.6)*ss, (y*H - r0*.8)*ss, (x*W + r0*1.6)*ss, (y*H + r0*.8)*ss], fill=int(R.uniform(120, 220)))
    b = over(b, np.array([.80, .84, .91], np.float32), mask(drift, 2.2) * .92)
    g = np.clip(cv2.GaussianBlur(put(mb), (0, 0), 16), 0, 1); b = b * (1 - .42 * np.roll(g, 14, 0) * ramp(.60, .74, V))[..., None]
    am = put(mb)[..., None]; ah = put(mh, 27)[..., None]; an = (put(poly4(neck)) * (1 - am[..., 0]))[..., None]
    b = over(b, put(up) * tone * .80, an); b = over(b, put(hd, 27) * tone, ah * (1 - am)); b = over(b, put(up) * tone, am)
    b = breath(b, (.505, .335), (.07, .07), .42)
    b = snow(b, 52, 170, 8); finish(b, 'hall_read', .42, .013, .92, 1.08)

# ── 마지막 장의 빈 화면을 채우는 다섯 장 ─────────────────────────
def grab(name, box, poly, s=3):
    """그림에서 인물 하나를 떼어 낸다. box = 자를 자리(px), poly = 대강의 윤곽(px). 돌려주는 것: s 배로 키운 색과 알파"""
    import cv2
    im = cv2.imread(A + name + '.jpg'); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array(poly, np.int32)], 1); k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
    g = np.full(m.shape, cv2.GC_BGD, np.uint8); g[cv2.dilate(m, k(9)) > 0] = cv2.GC_PR_BGD; g[m > 0] = cv2.GC_PR_FGD; g[cv2.erode(m, k(17)) > 0] = cv2.GC_FGD
    cv2.grabCut(im, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); a = ((g == 1) | (g == 3)).astype(np.float32); x0, y0, x1, y1 = box; q = im[y0:y1, x0:x1, ::-1].astype(np.float32) / 255; a = a[y0:y1, x0:x1]
    up = lambda z, i: cv2.resize(z, None, fx=s, fy=s, interpolation=i); c = up(q, cv2.INTER_LANCZOS4); c = np.clip(c + (c - cv2.GaussianBlur(c, (0, 0), 2.4)) * .6, 0, 1); a = np.clip((cv2.GaussianBlur(up(a, cv2.INTER_CUBIC), (0, 0), 2.2) - .5) * 2.6 + .40, 0, 1); return c, a
def place(c, a, scale, at, piv):
    """떼어 낸 그림의 piv(비율)가 화면 at(비율)에 오도록 놓는다"""
    import cv2
    h, w = a.shape; M = np.array([[scale, 0, at[0] * W - piv[0] * w * scale], [0, scale, at[1] * H - piv[1] * h * scale]], np.float32); f = lambda z: cv2.warpAffine(z, M, (W, H), flags=cv2.INTER_AREA); return np.clip(f(c), 0, 1), np.clip(f(a), 0, 1)[..., None]
def noise(seed, *oct):
    R = np.random.default_rng(seed); return sum(F(I(R.random((q, q * 2)).astype(np.float32)).resize((W, H), Image.BICUBIC)) * w for q, w in oct)

BACK = [(544, 262), (556, 232), (575, 207), (590, 205), (604, 222), (600, 258), (618, 268), (635, 305), (634, 322), (636, 380), (620, 392), (618, 402), (618, 455), (607, 482), (597, 520), (592, 547), (576, 545), (562, 536), (558, 488), (545, 466), (548, 408), (540, 396), (526, 396), (527, 340), (525, 305), (536, 275)]
def walk():
    """삼천이 갈라선 사이로 혼자 걸어 나간다. 등은 bg_endA 의 무진, 양옆의 뒷모습은 스탠딩의 그림자"""
    b = bg('bg_hall', (.14, .24, .86, .96), 2.2, (.90, .93, .99)); c, a = grab('bg_endA', (500, 190, 652, 552), BACK)
    g = c.mean(2, keepdims=True); c = np.clip((g + (c - g) * .82) * np.array([.72, .80, .96], np.float32) * .92, 0, 1)
    # 밟고 온 자국: 화면 앞에서 발밑까지 한 줄
    def steps(d, ss):
        for i in range(9):
            t = i / 8; y = .740 + .27 * t ** 1.3; x = .498 + (.012 + .022 * t) * (1 if i % 2 else -1) - .012 * t; r = 7 + 26 * t; d.ellipse([(x*W - r)*ss, (y*H - r*.42)*ss, (x*W + r)*ss, (y*H + r*.42)*ss], fill=190)
    m = mask(steps, 3); b = b * (1 - m * .34); b = b + np.clip(np.roll(m, 6, 0) - m, 0, 1) * .10
    fc, fa = place(c, a, .455, (.497, .742), (.5, .985)); sh = F(I(np.roll(np.roll(fa[..., 0], 0, 0), 0, 1)).filter(ImageFilter.GaussianBlur(2)))[..., None]
    b = b * (1 - .42 * np.exp(-(((U - .498) / .026) ** 2 + ((V - .744) / .011) ** 2))[..., None]); b = over(b, fc, fa)
    # 갈라선 사람들: 뒤쪽은 작고 흐리게, 앞쪽은 크고 어둡게
    # (그림, 크기, 가로, 머리 높이, 흐림)
    row = [('co_n', .54, .355, .580, 1.4), ('ng_n', .54, .648, .585, 1.4), ('mj_n', .57, .298, .555, 1.8), ('bh_n', .57, .712, .560, 1.8), ('ng_n', .60, .240, .560, 2.6), ('co_n', .60, .768, .565, 2.6), ('mj_n', .78, .140, .545, 5), ('ng_n', .78, .862, .550, 5), ('co_n', 1.20, .010, .560, 11), ('bh_n', 1.20, .995, .560, 11)]
    from PIL import ImageOps
    for i, (n, sc, x, y, bl) in enumerate(row):
        z = Image.open(C + n + '.webp').convert('RGBA'); 
        if x > .5: z = ImageOps.mirror(z)
        w, h = z.size; z = z.resize((int(w * sc), int(h * sc)), Image.LANCZOS); al = Image.new('L', (W, H), 0); al.paste(z.getchannel('A'), (int(x * W - w * sc / 2), int((y - .105) * H))); cl = Image.new('RGB', (W, H)); cl.paste(z.convert('RGB'), (int(x * W - w * sc / 2), int((y - .105) * H)))
        al = al.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MinFilter(25)); yb = y - .105 + h * sc / H; al = F(al.filter(ImageFilter.GaussianBlur(bl)))[..., None] * (1 - ramp(yb - .13, yb - .01, V))[..., None]; k = F(cl.filter(ImageFilter.GaussianBlur(bl + 3))); l = k.mean(2, keepdims=True); d = max(0, 1 - i / 8); tone = np.array([.10, .115, .145], np.float32) * (1 + 1.6 * d); b = over(b, tone + l * (.05 + .06 * d) * np.array([.9, .95, 1.05], np.float32), al * (1 - .04 * d)); rim = np.clip(al - np.roll(al, 5, 0), 0, 1); b = b + rim * np.array([.30, .34, .42], np.float32) * (.55 + .3 * d)   # 머리와 어깨에 얹힌 눈빛
       
    b = over(b, np.array([.80, .85, .93], np.float32), (ramp(.60, .74, V) * (1 - ramp(.80, .95, V)) * np.clip(noise(5, (4, .6), (11, .4)) * 1.4 - .35, 0, 1) * .16)[..., None])
    b = snow(b, 71, 210, 10); finish(b, 'hall_walk', .5, .012, .9, 1.10)

def pour():
    """담을 넘어 쏟아지는 서른다섯. 그 밤의 그림(bg_gate_masked)을 눈 내리는 낮의 빛으로 다시 본다"""
    b = bg('bg_gate_masked', (.030, .235, .545, .815), .6); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .7
    l = (b @ np.array([.3, .59, .11], np.float32))[..., None]; warm = np.clip((b[..., :1] - b[..., 2:]) * 4, 0, 1); b = b * (1 - .80 * warm) + l * np.array([.86, .95, 1.10], np.float32) * .80 * warm
    b = np.clip(b, 0, 1) ** .74 * np.array([.90, .96, 1.06], np.float32); n = noise(9, (4, .5), (9, .3), (30, .2))
    b = over(b, np.array([.74, .79, .87], np.float32), (ramp(.62, .06, V) * (.20 + .5 * n) * .55 * (1 - np.clip((ramp(.40, .52, V) * .6), 0, 1)))[..., None]); b = over(b, np.array([.82, .87, .94], np.float32), (ramp(.68, .98, V) * np.clip(n * 1.7 - .20, 0, 1) * .8)[..., None])   # 발밑에 차이는 눈보라
    def kick(d, ss):
        R = np.random.default_rng(3)
        for i in range(420):
            x, y = R.uniform(.14, 1), R.normal(.93, .05); r = min(9, R.exponential(2.2) + 1.2); d.ellipse([(x*W - r*1.5)*ss, (y*H - r)*ss, (x*W + r*1.5)*ss, (y*H + r)*ss], fill=int(R.uniform(120, 245)))
    b = over(b, np.array([.92, .95, 1], np.float32), mask(kick, 1.6) * .8); b = snow(b, 45, 220, 14); finish(b, 'hall_pour', .55, .013, .85, 1.12)

def sword():
    """아무도 뽑지 못한 반 토막 검: 눈 덮인 앞마당, 떠나간 발자국"""
    b = bg('bg_hall', (.14, .28, .86, 1.0), 7, (.84, .89, .97)); near = bg('bg_hall', (.14, .28, .86, 1.0), 2.0, (.92, .95, 1.0)); b = over(b, near, ramp(.60, .72, V)[..., None]); n = noise(17, (4, .5), (12, .3), (44, .2))
    def steps(d, ss):   # 검에서 오른쪽 위로 멀어지는 발자국
        for i in range(11):
            t = i / 10; y = .735 - .095 * t ** .75; x = .47 + .34 * t ** .9 + (.012 * (1 - .8*t)) * (1 if i % 2 else -1); r = 19 * (1 - .78 * t); d.ellipse([(x*W - r)*ss, (y*H - r*.40)*ss, (x*W + r)*ss, (y*H + r*.40)*ss], fill=int(200 - 70*t))
    m = mask(steps, 2.4); b = b * (1 - m * .30); b = b + np.clip(np.roll(m, 5, 0) - m, 0, 1) * .10
    z = Image.open(ROOT + '/tools/cut_sword.webp').convert('RGBA'); s = 700 / z.size[1]; z = z.resize((int(z.size[0]*s), 700), Image.LANCZOS); X, Y = int(.392 * W), int(.105 * H); cv = Image.new('RGBA', (W, H)); cv.paste(z, (X, Y)); c = F(cv.convert('RGB')); a = F(cv.getchannel('A'))[..., None]
    foot = X + 46, Y + 700 - 128; a = a * (1 - ramp(foot[1] + 38, foot[1] + 44, yy))[..., None]; px, py = foot[0] / W, foot[1] / H + .012   # 눈에 묻히는 자리
    shd = np.exp(-(((U - px - .06) / .105) ** 2 + ((V - py - .022) / .018) ** 2)); b = b * (1 - .34 * shd)[..., None]; c = c * np.array([.86, .91, 1.0], np.float32) * (1 - .10 * V[..., None]); b = over(b, c, a)
    # 칼등과 코등이, 손잡이 끝에 얹힌 눈
    al = a[..., 0]; R = np.random.default_rng(2); top = np.zeros_like(al); nz = noise(6, (90, .6), (200, .4))
    for q in range(1, 15): top = np.maximum(top, np.clip(al - np.roll(al, q, 0), 0, 1) * (q < 5 + 12 * np.clip(nz * 1.6 - .45, 0, 1)))
    top = F(I(top).filter(ImageFilter.GaussianBlur(1.4))) * ((V < .47)).astype(np.float32); b = over(b, np.array([.95, .97, 1], np.float32), top[..., None])
    # 밀려 올라온 눈더미: 둘레는 울퉁불퉁하고 아래는 바닥 눈에 녹아든다
    n2 = noise(23, (24, .45), (60, .35), (150, .2)); h = np.zeros((H, W), np.float32)
    for dx, dy, rx, ry, k in [(0, 0, .052, .040, 1), (-.045, .012, .040, .022, .7), (.050, .012, .046, .024, .75), (-.012, .020, .085, .020, .5), (.095, .022, .034, .012, .4), (-.092, .020, .030, .011, .4)]: h = h + k * np.exp(-(((U - px - dx) / rx) ** 2 + ((V - py - dy - .022) / ry) ** 2) * 1.1)
    h = h * (.62 + .76 * n2); e = ramp(.30, .46, h) * (1 - ramp(py + .040, py + .085, V)); gy = np.roll(h, 5, 0) - np.roll(h, -5, 0); gx = np.roll(h, 7, 1) - np.roll(h, -7, 1); k = np.clip(.62 - gy * 1.9 + gx * .8, 0, 1)[..., None]; k = F(I(np.repeat(k, 3, 2)).filter(ImageFilter.GaussianBlur(1.6)))[..., :1]
    col = np.array([.50, .57, .69], np.float32) * (1 - k) + np.array([.90, .935, .985], np.float32) * k; b = over(b, col, F(I(e).filter(ImageFilter.GaussianBlur(1.4)))[..., None] * .96)
    b = snow(b, 88, 190, 10); finish(b, 'hall_sword', .42, .012, .9, 1.06)

def lean():
    """품에 기댄 설하: 눈을 감고 웃는다. 무진은 고개를 숙였다"""
    b = bg('bg_hall', (.30, .36, .74, .80), 16, (.66, .71, .80))
    c, a, P = sprite('mj_cry', 1.80, (.575, .42), .30); f = shade(c, a, cool=(.74, .79, .90), side=-1, amt=.5, foot=.2); b = over(b, f, a)
    c, a, P = sprite('sh_blink', 1.72, (.405, .62), -.92, (368, 200)); g = F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(26)))[..., None]; b = b * (1 - .5 * np.roll(np.roll(g, -14, 1), -8, 0)); f = shade(c, a, cool=(.88, .91, .98), side=1, amt=.34, foot=.22); b = over(b, f, a)
    b = snow(b, 61, 150, 10); finish(b, 'hall_lean', .6, .013, .8, 1.06)

def stone():
    """늘어난 무덤 하나: bg_ruins 에서 비석과 무진만"""
    b = bg('bg_ruins', (.435, .20, 1.0, .765), .3); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .8; finish(b * np.array([.93, .95, 1.0], np.float32), 'ruins_stone', .4, .012, .82, 1.04)

def cup():
    """맹주가 손수 내민 잔: ng_smk 에 스탠딩(bh_n)의 오른팔을 검은 금포로 물들여 붙이고, 백자 잔을 쥐였다. 뒤에는 옥패를 찬 사형"""
    import cv2
    b = bg('bg_arena', (.18, .10, .78, .70), 9, (.80, .78, .78)); b = over(b, np.array([.17, .14, .15], np.float32), (.34 + .2 * V)[..., None])
    c, a, P = sprite('bh_n', 1.32, (.835, .47), 0); f = F(I(shade(c, a, cool=(.86, .84, .86), side=-1, amt=.34, foot=.2) * .82).filter(ImageFilter.GaussianBlur(2.6))); b = over(b, f, F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(2.6)))[..., None])
    S, at = 1.80, (.40, .41); c, a, P = sprite('ng_smk', S, at, 0); b = b * (1 - .45 * np.roll(F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(34))), 18, 1)[..., None]); f = shade(c, a, cool=(.98, .93, .90), side=-1, amt=.30, foot=.12); b = over(b, f, a)
    # 팔: 스탠딩에서 소매와 손만 도려낸다(원본 좌표)
    im = Image.open(C + 'bh_n.webp').convert('RGBA'); q = np.asarray(im).astype(np.float32) / 255; h, w = q.shape[:2]
    hand = [(240, 585), (250, 573), (265, 567), (278, 573), (293, 583), (302, 596), (312, 601), (313, 606), (304, 613), (302, 628), (295, 627), (295, 638), (287, 646), (280, 639), (271, 647), (264, 646), (253, 636), (240, 625), (224, 628), (215, 623), (213, 612), (220, 597), (231, 589)]
    slv = [(196, 520), (222, 566), (238, 584), (226, 594), (215, 608), (214, 624), (226, 631), (246, 630), (252, 642), (236, 655), (212, 668), (196, 700), (178, 748), (160, 800), (148, 806), (124, 800), (111, 777), (111, 744), (119, 712), (127, 683), (127, 622), (134, 600), (150, 566), (168, 540)]
    def poly(p, bl):
        m = Image.new('L', (w * 4, h * 4), 0); ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in p], fill=255); return F(m.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(bl)))
    mh, ms = poly(hand, .7), poly(slv, .8); rgb = q[..., :3]; hole = q[..., 3:]; rgb = rgb * hole + np.array([.90, .89, .88], np.float32) * (1 - hole); l = rgb @ np.array([.3, .59, .11], np.float32); sat = rgb.max(2) - rgb.min(2)
    gold = ramp(.10, .20, F(I(sat).filter(ImageFilter.GaussianBlur(.8)))) * ramp(.25, .45, l); R = np.random.default_rng(12); tx = cv2.resize(R.random((h // 5, w // 5)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    dark = np.array([.105, .098, .098], np.float32) * (.35 + 1.25 * ramp(.35, .98, l))[..., None] * (.86 + .3 * tx)[..., None]; dark = dark * (1 - gold[..., None]) + np.array([.66, .50, .30], np.float32) * (l * 1.05)[..., None] * gold[..., None]
    skin = np.clip(rgb * np.array([.99, .90, .84], np.float32), 0, 1); tip = np.exp(-(((np.mgrid[0:h, 0:w][1] - 283) / 24.) ** 2 + ((np.mgrid[0:h, 0:w][0] - 642) / 11.) ** 2))[..., None]; skin = skin * (1 - .75 * tip) + np.array([.985, .975, .97], np.float32) * l[..., None] * 1.04 * .75 * tip   # 힘이 들어가 핏기가 가신 손끝
    # 잔: 손가락 뒤에 놓인다
    g = np.mgrid[0:h, 0:w].astype(np.float32); cy, cx = g[0], g[1]; X0, Y0, RX, RY, HH = 276., 624., 33., 7.5, 38.; t = np.clip((cy - Y0) / HH, 0, 1); rad = RX * (1 - .62 * t ** 2.1); yb = np.where(cy < Y0, 0, 1)
    body = ((np.abs(cx - X0) < rad) & (cy >= Y0) & (cy < Y0 + HH + RY * .4 * np.sqrt(np.clip(1 - ((cx - X0) / (RX * .38)) ** 2, 0, 1)))).astype(np.float32); rim = ((((cx - X0) / RX) ** 2 + ((cy - Y0) / RY) ** 2) < 1).astype(np.float32); inn = ((((cx - X0) / (RX - 2.2)) ** 2 + ((cy - Y0 - .3) / (RY - 1.6)) ** 2) < 1).astype(np.float32)
    u = (cx - X0) / np.maximum(rad, 1); por = np.array([.93, .94, .93], np.float32) * (1.04 - .50 * np.clip(u + .15, 0, 1) ** 1.6 - .16 * np.clip(-u - .4, 0, 1) - .22 * t)[..., None]; por = por + (np.exp(-((u + .45) / .10) ** 2) * .22 * (1 - t))[..., None]; band = np.exp(-((t - .30) / .035) ** 2) + np.exp(-((t - .40) / .02) ** 2); por = por * (1 - .5 * band[..., None]) + np.array([.30, .42, .56], np.float32) * (.5 * band)[..., None]
    wine = np.array([.80, .72, .50], np.float32) * (.75 + .35 * ramp(-1, 1, -(cx - X0) / RX))[..., None]; cc = por * (1 - rim[..., None]) + np.array([.97, .97, .96], np.float32) * rim[..., None]; cc = cc * (1 - inn[..., None]) + wine * inn[..., None]; ca = np.clip(body + rim, 0, 1); sh = np.exp(-(((cx - 268) / 30) ** 2 + ((cy - 640) / 14) ** 2)); cc = cc * (1 - .28 * sh)[..., None]
    ca = np.asarray(I(ca).filter(ImageFilter.GaussianBlur(.6))).astype(np.float32) / 255; ln = np.clip(ca - np.asarray(I(ca).filter(ImageFilter.MinFilter(3))).astype(np.float32) / 255, 0, 1); cc = cc * (1 - .72 * ln)[..., None]
    al = np.zeros((h, w), np.float32); col = np.zeros((h, w, 3), np.float32)
    for m, k in ((ms, dark), (ca, cc), (mh, skin)): col = col * (1 - m[..., None]) + k * m[..., None]; al = al * (1 - m) + m
    col = col / np.maximum(al, .02)[..., None]
    # 팔꿈치(133,600)를 맹주의 소매에 맞추고 앞으로 나온 만큼 키워 든다
    s2, r2 = S * 1.20, -.56; ex, ey = P(168, 548); co, si = math.cos(r2) * s2, math.sin(r2) * s2; M = np.array([[co, -si, ex - co * 140 + si * 612], [si, co, ey - si * 140 - co * 612]], np.float32); wp = lambda z: cv2.warpAffine(z, M, (W, H), flags=cv2.INTER_CUBIC)
    A2 = np.clip(wp(al), 0, 1)[..., None]; K = np.clip(wp(col * al[..., None]) / np.maximum(A2, .02), 0, 1); K = np.clip(K + (K - cv2.GaussianBlur(K, (0, 0), 2.2)) * .55, 0, 1)
    b = b * (1 - .55 * np.roll(np.roll(F(I(A2[..., 0]).filter(ImageFilter.GaussianBlur(22))), 20, 0), 14, 1)[..., None] * a); b = over(b, K * np.array([1.0, .96, .93], np.float32), A2)
    R = np.random.default_rng(5)
    def pet(d, ss):
        for i in range(16):
            x, y, r, an = R.uniform(0, 1), R.uniform(0, .9), R.uniform(7, 15), R.uniform(0, 6.28); d.polygon([((x*W + math.cos(an)*r*math.cos(z) - math.sin(an)*r*.55*math.sin(z))*ss, (y*H + math.sin(an)*r*math.cos(z) + math.cos(an)*r*.55*math.sin(z))*ss) for z in np.linspace(0, 6.28, 18)], fill=210)
    b = over(b, np.array([.93, .74, .77], np.float32), mask(pet, 1.4) * .75); finish(b, 'arena_cup', .55, .012, .92, 1.08)

def knelt():
    """삼천이 무릎을 꿇었다: 새 맹주의 등 뒤에서 본다"""
    b = bg('bg_hall', (.13, .29, .87, 1.0), 2.4, (.84, .88, .98)); n = noise(31, (4, .5), (12, .3), (40, .2)); b = b * (1 - .30 * ramp(.48, .9, V))[..., None]
    R = np.random.default_rng(41); hz, bt = .49, 1.0; from PIL import ImageOps
    # 한 사람: 스탠딩의 허리 위를 자르고, 고개를 가슴께로 떨구고, 무릎 꿇은 옷자락을 아래에 편다
    def one(nm, neck):
        z = Image.open(C + nm + '.webp').convert('RGBA').crop((90, 0, 680, 640)); a = z.getchannel('A').filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)); l = z.convert('L'); w, h = z.size; ny = int(neck * 1024)
        A0 = Image.new('L', (w, 760), 0); L0 = Image.new('L', (w, 760), 0); d = ImageDraw.Draw(A0); dl = ImageDraw.Draw(L0); body = a.copy(); ImageDraw.Draw(body).rectangle([0, 0, w, ny], fill=0); A0.paste(body, (0, 0)); L0.paste(l, (0, 0), body)
        d.polygon([(70, 520), (w - 70, 520), (w - 6, 690), (w - 40, 740), (40, 740), (6, 690)], fill=255); dl.polygon([(70, 640), (w - 70, 640), (w - 6, 690), (w - 40, 740), (40, 740), (6, 690)], fill=46)
        hd = (150, 0, 440, ny + 26); q = a.crop(hd).resize((290, int((ny + 26) * .80))); ql = Image.new('L', q.size, 20); k = int(.085 * 1024) + int((ny + 26) * .20); A0.paste(255, (150, k), q); L0.paste(ql, (150, k), q)   # 숙인 정수리: 얼굴은 보이지 않는다
        dl.ellipse([235, k + 60, 330, k + 96], fill=64); return A0, L0
    P1 = [one(*x) for x in (('co_n', .2487), ('ng_n', .2498), ('mj_n', .2604), ('bh_n', .2706))]
    for k in range(11):   # 뒤에서 앞으로 열한 줄
        t = k / 10; y = hz + (bt - hz) * t ** 1.55; s = (30 + 190 * t ** 1.35) / 760; gap = 590 * s * .92; AL = Image.new('L', (W, H), 0); LU = Image.new('L', (W, H), 0); x = -gap * R.uniform(.2, .9)
        while x < W + gap:
            r = s * R.uniform(.92, 1.08); cx, cy = x + R.normal(0, 40 * s), y * H + R.normal(0, 22 * s)
            if abs(cx / W - .5) > .045 + .085 * t:
                pa, pl = P1[R.integers(4)]; 
                if R.random() < .5: pa, pl = ImageOps.mirror(pa), ImageOps.mirror(pl)
                z = (max(4, int(590 * r)), max(5, int(760 * r))); pa, pl = pa.resize(z, Image.LANCZOS), pl.resize(z, Image.LANCZOS); at = (int(cx - z[0] / 2), int(cy - z[1])); LU.paste(pl, at, pa); AL.paste(255, at, pa)
            x += gap * R.uniform(.88, 1.12)
        bl = .5 + 4 * max(0, t - .75); a = F(AL.filter(ImageFilter.GaussianBlur(bl)))[..., None]; l = F(LU.filter(ImageFilter.GaussianBlur(bl)))[..., None]; fog = (1 - t) ** 1.3 * .58; col = (np.array([.070, .080, .108], np.float32) + l * np.array([.21, .23, .28], np.float32)) * (1 - fog) + np.array([.48, .53, .63], np.float32) * fog
        b = b * (1 - .30 * np.roll(F(AL.filter(ImageFilter.GaussianBlur(4 + 30 * s))), int(20 * s), 0)[..., None]); b = over(b, col, a); rim = np.clip(a - np.roll(a, max(1, int(10 * s)), 0), 0, 1); b = b + rim * np.array([.40, .45, .55], np.float32) * (.75 - .5 * fog)
    b = over(b, np.array([.66, .71, .81], np.float32), (ramp(.41, .48, V) * (1 - ramp(.48, .60, V)) * np.clip(n * 1.5 - .3, 0, 1) * .45)[..., None])
    c, a = grab('bg_endA', (500, 190, 652, 552), BACK); g = c.mean(2, keepdims=True); c = np.clip((g + (c - g) * .55) * np.array([.44, .50, .64], np.float32), 0, 1)
    fc, fa = place(c, a, .86, (.5, 1.06), (.5, .985)); b = b * (1 - .5 * F(I(fa[..., 0]).filter(ImageFilter.GaussianBlur(30)))[..., None]); b = over(b, fc, fa); rim = np.clip(fa - np.roll(fa, 5, 0), 0, 1) + np.clip(fa - np.roll(fa, -4, 1), 0, 1) * .5; b = b + rim * np.array([.42, .48, .58], np.float32) * .7
    b = snow(b, 52, 230, 12); finish(b, 'hall_knelt', .62, .013, .78, 1.12)

def grave():
    """아직 이름을 새기지 않은 작은 돌: bg_endD 의 돌에서 비녀와 꽃을 눈으로 덮고, 좌우를 뒤집어 봄빛을 얹는다"""
    import cv2
    im = cv2.imread(A + 'bg_endD.jpg'); x0, y0, x1, y1 = 640, 120, 1280, 480; m = np.zeros(im.shape[:2], np.uint8)
    cv2.fillPoly(m, [np.array([(676, 262), (880, 262), (880, 318), (846, 320), (694, 320), (676, 318)], np.int32)], 255); w = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 3)[..., None]; im = (im * (1 - w) + np.roll(im, 66, 0) * w).astype(np.uint8)   # 돌 위의 비녀와 꽃: 바로 위 하늘로 덮는다
    w = np.zeros(im.shape[:2], np.float32); w[326:378, 787:811] = 1; w[300:326, 780:815] = 1; w = cv2.GaussianBlur(w, (0, 0), 2.2)[..., None]; im = (im * (1 - w) + np.roll(im, 46, 1) * w).astype(np.uint8)   # 비녀의 술이 드리운 자리는 돌결로 덮는다
    q = cv2.resize(im[y0:y1, x0:x1, ::-1], (W, H), interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255; b = np.clip(q + (q - cv2.GaussianBlur(q, (0, 0), 3)) * .7, 0, 1); k = W / (x1 - x0); n = noise(8, (30, .4), (80, .35), (200, .25))
    # 돌 위에 소복이 앉은 눈
    sx = lambda x: (x - x0) * k; sy = lambda y: (y - y0) * k; tl, tr, ty = sx(694), sx(842), sy(318); u = np.clip((xx - tl) / (tr - tl), 0, 1); edge = np.clip(np.sin(u * math.pi), 0, 1) ** .32; up = ty - 66 * edge * (.86 + .22 * noise(4, (6, .6), (14, .4))); dn = ty + 6 + 30 * edge * n * 1.2; cap = np.clip((yy - up) / 2.4, 0, 1) * np.clip((dn - yy) / 3, 0, 1) * ((xx > tl) & (xx < tr)); sh = np.clip((yy - up) / np.maximum(dn - up, 1), 0, 1)
    b = b * (1 - .35 * np.roll(cap, 14, 0) * (1 - cap))[..., None]; b = over(b, (np.array([.965, .97, .985], np.float32) * (1.0 - .24 * sh[..., None] ** 1.5) * (.96 + .08 * n[..., None])), cap[..., None])
    b = b[:, ::-1]; warm = ramp(1.05, .1, np.hypot((U - .30) * 1.1, V - .05))[..., None]; b = b * np.array([1.0, .985, .95], np.float32); b = 1 - (1 - b) * (1 - warm * np.array([.26, .20, .12], np.float32)); finish(b, 'ruins_grave', .34, .012, 1.05, 1.04)

def guest():
    """무림맹 객사의 밤: bg_inn 의 다락집을 밤으로 물들이고 등과 창에 불을 넣는다"""
    b = bg('bg_inn', (.35, .0, 1.0, .65), .4); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .7; l = (b @ np.array([.3, .59, .11], np.float32))[..., None]
    b = np.clip(l * .72 + b * .28, 0, 1) ** 1.12 * np.array([.40, .50, .74], np.float32) * (1.06 - .22 * V[..., None]); k = 1920 / 950
    def quad(ps, bl):
        def dr(d, ss):
            for p in ps: d.polygon([(x * k * ss, y * k * ss) for x, y in p], fill=255)
        return mask(dr, bl)
    win = [[(365, 196), (394, 192), (396, 252), (366, 256)], [(460, 178), (517, 168), (519, 232), (461, 240)], [(640, 142), (707, 130), (709, 196), (641, 206)], [(323, 398), (347, 396), (347, 450), (323, 450)], [(380, 398), (410, 396), (410, 452), (380, 452)], [(700, 388), (778, 388), (778, 456), (700, 456)], [(546, 376), (630, 374), (630, 512), (546, 512)]]
    lan = [(224, 231), (428, 184), (710, 120), (253, 385), (402, 376), (620, 362)]
    w0 = quad(win, .8); lum = np.clip(l * 2.3, .12, 1); b = over(b, np.array([1.0, .66, .30], np.float32) * lum * (.80 + .3 * V[..., None]), w0 * .92); b = 1 - (1 - np.clip(b, 0, 1)) * (1 - quad(win, 34) * np.array([.42, .23, .08], np.float32) * .8)
    for x, y in lan:
        X, Y = x * k, y * k; r = np.hypot((xx - X) / 32, (yy - Y) / 48); core = np.clip(1.25 - r, 0, 1) ** .7 * (r < 1.25); b = over(b, np.array([1.0, .80, .48], np.float32) * np.clip(l * 1.5 + .25, 0, 1.05), np.clip(core * 1.2, 0, 1)[..., None] * .95); g = np.exp(-(np.hypot(xx - X, yy - Y) / 150) ** 1.5)[..., None]; b = 1 - (1 - np.clip(b, 0, 1)) * (1 - g * np.array([.55, .30, .10], np.float32))
    # 달빛이 기와를 스친다
    b = b + (np.clip(l - .16, 0, 1) * ramp(.62, .1, V)[..., None] * np.array([.10, .14, .22], np.float32)); finish(b, 'guest', .5, .012, 1.04, 1.10)

def room():
    """객사의 방 안: bg_valley_sickbed 에서 선반·화덕·창·탁자를 오려 한 방으로 잇고, 사람이 가리던 아래쪽은 널벽으로 메운다. 눈 덮인 창밖은 객사의 밤하늘로 바꾼다"""
    s = Image.open(A + 'bg_valley_sickbed.jpg').convert('RGB'); w, h = 897, 504; k = W / w; c = Image.new('RGB', (w, h)); R = random.Random(4)
    pl = s.crop((992, 242, 1118, 328))   # 널벽: 세로 널이라 아래로 늘여도 결이 산다
    x = -20
    while x < w: q = pl.resize((126 + R.randrange(-14, 22), 330), Image.LANCZOS); q = q.transpose(Image.FLIP_LEFT_RIGHT) if R.random() < .5 else q; q = I(F(q) * R.uniform(.72, .95)); c.paste(q, (x, 180)); x += q.width
    sill = I(F(s.crop((1000, 236, 1118, 247)).resize((118, 20), Image.LANCZOS)) * .9)
    for x in range(0, w, 118): c.paste(sill if (x // 118) % 2 else sill.transpose(Image.FLIP_LEFT_RIGHT), (x, 226))
    def put(box, at, poly, bl=3):
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).polygon(poly, fill=255); m = m.filter(ImageFilter.GaussianBlur(bl)); l = Image.new('RGB', (w, h)); l.paste(s.crop(box), at); c.paste(l, (0, 0), m)
    put((120, 0, 575, 470), (0, 0), [(-9, -9), (452, -9), (452, 292), (440, 340), (300, 346), (254, 330), (250, 176), (-9, 186)])
    put((838, 0, 1280, 504), (455, 0), [(452, -9), (910, -9), (910, 380), (742, 380), (742, 246), (560, 244), (556, 182), (452, 178)])
    br = s.crop((372, 234, 540, 262))   # 화덕 아래쪽: 벽돌 줄을 아래로 잇는다
    for i in range(4): q = I(F(br if i % 2 else br.transpose(Image.FLIP_LEFT_RIGHT)) * (.62 - .1 * i)); c.paste(q, (253, 340 + i * 27))
    b = F(c.resize((W, H), Image.LANCZOS)); n = bg('bg_guest', (.0, .02, .30, .42), 5)
    # 창밖: 눈 산 대신 밤. 창틀(짙은 나무)과 꽃가지는 그대로 둔다
    e = lambda x: (x - 838 + 455) * k; P = [(e(944), -4), (e(1127), -4), (e(1127), 233 * k), (e(978), 233 * k), (e(944), 214 * k)]; m = mask(lambda d, ss: d.polygon([(x * ss, y * ss) for x, y in P], fill=255), 2.2); X0, X1 = e(944), e(1127)
    o = np.asarray(I(n).crop((60, 60, 900, 760)).resize((int(X1 - X0) + 8, int(236 * k)), Image.LANCZOS)).astype(np.float32) / 255; full = np.zeros_like(b); full[:o.shape[0], int(X0) - 4:int(X0) - 4 + o.shape[1]] = o; b = over(b, full * 1.25, m)
    pn = mask(lambda d, ss: (d.rectangle([e(836) * ss, 0, e(938) * ss, 196 * k * ss], fill=255), d.rectangle([e(1150) * ss, 0, e(1282) * ss, 226 * k * ss], fill=255)), 6); lum = (b @ np.array([.3, .59, .11], np.float32))[..., None]; cool = np.clip(1.4 - (b[..., 0:1] - b[..., 2:3]) * 9, 0, 1); b = over(b, lum * np.array([.62, .70, .98], np.float32) * .8, pn * cool * .8)
    b = F(I(b).filter(ImageFilter.GaussianBlur(3.2)))
    # 화덕과 등에서 번지는 빛, 아래로 갈수록 어둠
    for x, y, r, a in [(330, 300, 520, .30), (878, 190, 420, .34), (270, 45, 260, .22), (65, 180, 200, .16)]: g = np.exp(-(np.hypot(xx - x * k, yy - y * k) / r) ** 2)[..., None]; b = 1 - (1 - np.clip(b, 0, 1)) * (1 - g * a * np.array([1.0, .56, .22], np.float32) * .62)
    b *= (1.02 - .55 * ramp(.42, 1.0, V))[..., None]
    # 앞쪽 탁자와 찜통: 초점 밖
    T = 812 + 6 * np.sin(U * 2.2); tb = ramp(T - 5, T + 5, yy)[..., None]; q = np.random.default_rng(8).random((180, 1)).astype(np.float32); q = np.asarray(Image.fromarray((np.repeat(q, 8, 1) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)).astype(np.float32) / 255
    wd = np.array([.25, .145, .085], np.float32) * (.62 + .5 * q + .9 * np.exp(-((U - .38) / .3) ** 2) * np.exp(-(yy - T) / 90))[..., None] * (1 - .5 * ramp(T, H + 60, yy))[..., None] + np.array([.42, .24, .11], np.float32) * np.exp(-((yy - T - 5) / 6) ** 2)[..., None] * (.35 + .8 * np.exp(-((U - .4) / .3) ** 2))[..., None]; b = over(b, wd, tb)
    finish(b, 'chamber', .5, .012, 1.02, 1.06)

def angle(name, quad, mul, dark, seed, src='bg_hall', flakes=190, bl=2.6):
    """같은 장소를 비스듬히 잘라 본다: quad = 원본에서 화면 네 귀(왼위·왼아래·오른아래·오른위)가 될 자리. 초점은 앞의 사람에게 있으므로 뒤는 조금 흐리다"""
    s = Image.open(A + src + '.jpg').convert('RGB'); w, h = s.size; s = s.resize((w * 2, h * 2), Image.LANCZOS)
    P = [(x * w * 2, y * h * 2) for x, y in quad]; D = [(0, 0), (0, H), (W, H), (W, 0)]; m = []; v = []
    for (X, Y), (x, y) in zip(D, P): m += [[X, Y, 1, 0, 0, 0, -x * X, -x * Y], [0, 0, 0, X, Y, 1, -y * X, -y * Y]]; v += [x, y]
    b = s.transform((W, H), Image.PERSPECTIVE, tuple(np.linalg.solve(np.array(m, float), np.array(v, float))), Image.BICUBIC).filter(ImageFilter.UnsharpMask(3, 90, 2)).filter(ImageFilter.GaussianBlur(bl))
    b = F(b) * np.array(mul, np.float32); l = b.mean(2, keepdims=True); b = l + (b - l) * 1.12; b = b * (1 - dark(U, V)[..., None]); b = snow(b, seed, flakes, flakes // 16) if flakes else b; finish(b, name, .26, .012, .9 if src == 'bg_hall' else 1, 1.14 if src == 'bg_hall' else 1.05)

if __name__ == '__main__':
    J = {'hall_neck': lambda: lone('hall_neck', 'neck'), 'hall_wept': lambda: lone('hall_wept', 'wept'), 'hall_ink': lambda: lone('hall_ink', 'ink'), 'hall_slay': slay, 'hall_read': read, 'hall_names': names, 'hall_walk': walk, 'hall_pour': pour, 'hall_sword': sword, 'hall_lean': lean, 'ruins_stone': stone, 'arena_cup': cup, 'hall_knelt': knelt, 'ruins_grave': grave, 'guest': guest, 'chamber': room, 'hall_atleft': lambda: angle('hall_atleft', [(.0, .10), (.0, .60), (.60, .74), (.60, .0)], (1.10, 1.11, 1.13), lambda u, v: .34 * ramp(.35, 1, u) * (1 - v * .5), 11),
         'hall_atright': lambda: angle('hall_atright', [(.42, .0), (.42, .76), (1, .62), (1, .12)], (1.06, 1.08, 1.12), lambda u, v: .40 * ramp(.6, 0, u) * (1 - v * .4), 12),
         'hall_atsteps': lambda: angle('hall_atsteps', [(.26, .14), (.35, .66), (.65, .66), (.74, .14)], (1.14, 1.14, 1.16), lambda u, v: .30 * ramp(.4, 0, v), 13),
         'arena_atdrum': lambda: angle('arena_atdrum', [(.50, .0), (.50, .66), (.94, .56), (.94, .10)], (1.03, 1.02, 1.0), lambda u, v: .16 * ramp(.6, 1, v), 14, 'bg_arena', 0),
         'valley_athouse': lambda: angle('valley_athouse', [(.44, .26), (.44, .84), (.97, .92), (.97, .34)], (1.02, 1.02, 1.04), lambda u, v: .20 * ramp(.6, 1, v), 15, 'bg_valley', 150),
         'bamboo_atdeep': lambda: angle('bamboo_atdeep', [(.0, .12), (.0, .72), (.56, .80), (.56, .06)], (1.10, 1.12, 1.14), lambda u, v: .22 * ramp(.5, 1, v), 16, 'bg_bamboo', 0)}
    for k in sys.argv[1:] or J: J[k]()
