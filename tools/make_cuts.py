#!/usr/bin/env python3
"""마지막 장의 이벤트 컷을 이미 있는 일러스트(스탠딩·배경·컷)로 짠다: python3 tools/make_cuts.py [hall_neck hall_wept hall_ink hall_slay]

hall_neck  꿇은 사형의 목에 닿은 반 토막 검 (bh_sur + bg_hall)
hall_wept  검을 거둔 뒤 무너져 우는 사형 (bh_cry + bg_hall)
hall_ink   베는 순간, 먹빛 (bh_blink)
hall_slay  맹주를 벤 순간, 붉게 물든 눈 (bg_hall_kneel)
만든 뒤 python3 tools/make_depth.py <키> 로 깊이 그림을 다시 만든다(tools/live.json 의 fig 도 함께)."""
import os, sys, math, subprocess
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

if __name__ == '__main__':
    J = {'hall_neck': lambda: lone('hall_neck', 'neck'), 'hall_wept': lambda: lone('hall_wept', 'wept'), 'hall_ink': lambda: lone('hall_ink', 'ink'), 'hall_slay': slay}
    for k in sys.argv[1:] or J: J[k]()
