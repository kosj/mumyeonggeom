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
ruins_stone 새로 세운 흰 비석과 무진: 마지막 칸은 비어 있다 (bg_ruins + 붓글씨. YUJI 가 필요하다)
ruins_both 같은 비석 앞의 두 사람 (bg_ruins)
hall_dart  무진의 등 너머, 꿇은 맹주의 소매에서 빛나는 암기 (bg_hall_kneel + bg_endA 의 무진)
hall_needle 눈 위에 떨어진 암기와 꽂힌 은침 (그려 넣은 것)
hall_barhold 빗장을 떠받친 사형, 가까이서 (bg_hall_bar)
hall_drawn 하늘과 꽃만 눈 오는 날의 잿빛으로 (bg_hall_drawn)
arena_cup  맹주가 손수 내민 잔 (ng_smk + bh_n 의 팔 + 그려 넣은 잔)
arena_bow  단상의 맹주 앞에 무릎 꿇은 수백 (bg_arena + ng_smk + bg_endD 의 앉은 등)
hall_knelt 새 맹주의 등 뒤에서 본, 무릎 꿇은 삼천 (bg_endA 의 무진 + bg_hall)
hall_token 장로가 뒤집은 가짜 흑월패의 낙인 (co_ser 의 손 + bg_gate_hand 의 소매 + 붓글씨. YUJI 가 필요하다)
hall_crowd 길이 열리기 전의 앞마당: 모두의 등 너머 단상에 선 맹주 (hall_walk 와 같은 재료 + ng_n)
hall_tattoo 걷은 소매 아래 맹의 먹글씨 (같은 손과 소매 + 붓글씨. YUJI 가 필요하다)
ruins_grave 아직 이름이 없는 작은 돌 (bg_endD)
guest      무림맹 객사의 밤 (bg_inn 을 밤으로). 컷이 아니라 배경이다
chamber    그 객사의 방 안 (bg_valley_sickbed 에서 사람 없는 자리만 이어 붙이고 창밖을 guest 의 밤으로)
hall_atleft hall_atright hall_atsteps hall_atsplit(갈라진 단상) arena_atdrum valley_athouse bamboo_atdeep 같은 장소를 다른 자리에서 본 배경 (bg_hall·bg_arena·bg_valley·bg_bamboo). 컷이 아니라 배경이라 인물이 그대로 선다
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
    d = np.sqrt(((U - .70) / .25) ** 2 + ((V - .905) / .105) ** 2) - (n - .5) * 1.7; red = np.clip((1.16 - d) * 2.2, 0, 1) * ramp(.70, .76, V) * ramp(.30, .52, l) * np.where((np.abs(U - .665) < .035) & (V > .83) & (V < .92), 0, 1); b = base * (1 - red[..., None]) + base * np.array([.60, .05, .06], np.float32) * red[..., None]
    b = b * (1 - .35 * ramp(.62, .35, V) * ramp(.5, .2, l))[..., None]
    cl = ((k[..., 0] - k[..., 2]) > .05) & (np.abs(U - .70) < .19) & (V > .56) & ((k[..., 1] < k[..., 0] * .56) | (k.max(2) < .26)) & ~((np.abs(U - .668) < .022) & (np.abs(V - .872) < .034)); cl = F(I(cl.astype(np.float32)).filter(ImageFilter.GaussianBlur(2)))[..., None]; b = b * (1 - cl) + (base * np.array([1.5, .22, .22], np.float32) + np.array([.03, 0, 0], np.float32)) * cl   # 먹빛 화면에서 맹주의 옷만 제 붉은빛을 지닌다(온 화면을 붉게 덮으니 색유리를 댄 것 같았다)
    # 검이 지나간 자리: 두 사람 사이를 긋는 흰 호
    cx, cy = .345, .265; tx, ty = (.578 - cx) * 16 / 9, .447 - cy; r, a0 = math.hypot(tx, ty), math.atan2(-ty, tx); ax, ay = (U - cx) * 16 / 9, V - cy; rr = np.sqrt(ax*ax + ay*ay); an = np.arctan2(-ay, ax); z = np.clip((an - a0) / 1.15, 0, 1)   # 어깨를 축으로 위에서 내려와 칼끝에서 끝나는 호: z = 0 이 칼끝
    w = .030 * (1 - z) ** 1.3 * ramp(0, .05, z) + 1e-4; q = (rr - r) / w; br_ = np.clip(noise(77, (300, .6), (90, .4)) * 2.2 - .55, 0, 1); arc = np.where(q < 0, np.clip(1 + q / 2.0, 0, 1) ** 2.2 * (.35 + .65 * br_), np.clip(1 - q * 2.5, 0, 1)) * (an > a0) * (an < a0 + 1.15) * (.45 + .55 * n) * (1 - z) ** .6; b = over(b, np.array([1, 1, 1], np.float32), np.clip(arc * 1.35, 0, .95)[..., None])
    def drops(dv, ss):
        for i in range(120):   # 목에서 오른쪽으로 튀어 나가는 핏방울
            t = R.uniform(0, 1) ** .7; x, y = .628 + .17 * t + R.normal(0, .010), .545 - .16 * t + .22 * t * t + R.normal(0, .016 + .03 * t); s = min(7, R.exponential(1.7) + .8) * (1.25 - .5 * t); v = .9 - 1.5 * t + R.normal(0, .18); L = s * R.uniform(1.2, 5.5); m_ = math.hypot(1, v); ux, uy = 1 / m_, -v / m_; X_, Y_ = x * W, y * H; dv.polygon([((X_ - ux*L)*ss, (Y_ - uy*L)*ss), ((X_ + uy*s*.55)*ss, (Y_ - ux*s*.55)*ss), ((X_ + ux*s*.9)*ss, (Y_ + uy*s*.9)*ss), ((X_ - uy*s*.55)*ss, (Y_ + ux*s*.55)*ss)], fill=240)
    b = over(b, np.array([.62, .05, .06], np.float32), mask(drops, .7)); b = snow(b, 9, 90, 4, (1, .97, .97)); finish(b, 'hall_slay', .5, .014, 1, 1.18)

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
    Z = 2.02; ox, oy = .655 * W - 800 * Z, .748 * H - 686 * Z; pv = px([(640, 660)])[0]; T = lambda ang: (lambda R: np.vstack([R, [0, 0, 1]]))(cv2.getRotationMatrix2D((float(pv[0]), float(pv[1])), ang, 1)); B = np.array([[Z, 0, ox], [0, Z, oy], [0, 0, 1]]); S4 = np.diag([1 / s, 1 / s, 1])
    put = lambda q, ang=0: cv2.warpAffine(q, (B @ T(ang) @ S4)[:2], (W, H), flags=cv2.INTER_AREA)
    b = bg('bg_hall', (.15, .27, .88, 1.0), 5, (.86, .89, .95)); tone = np.array([.90, .93, .99], np.float32); b = over(b, bg('bg_hall', (.15, .27, .88, 1.0), 1.2, (.90, .93, .98)), ramp(.50, .64, V)[..., None])
    # 눈 위에 펼친 명부. 무릎 앞에서 화면 왼쪽 밖으로 이어진다
    p, _ = scroll(3400, 760, 17, 150, 3, .16); q = [(-.10, .556), (.560, .570), (.600, .712), (-.16, .752)]; c, a = persp(p, q); sh = F(I(np.roll(a[..., 0], 10, 0)).filter(ImageFilter.GaussianBlur(9)))[..., None]; b = over(b * (1 - .38 * sh), c * tone * (.93 + .1 * (1 - V[..., None])), a)
    R = np.random.default_rng(12)
    def drift(d, ss):
        for i in range(430):
            x = R.uniform(-.02, .60); e = .752 - (x + .16) * .0526 if i % 3 else .556 + (x + .10) * .0212; r0 = R.exponential(9) + 3; y = e + R.normal(.004 if i % 3 else -.001, .006 if i % 3 else .002); r0 = r0 if i % 3 else 2 + r0 * .28; d.ellipse([(x*W - r0*2.4)*ss, (y*H - r0*.7)*ss, (x*W + r0*2.4)*ss, (y*H + r0*.7)*ss], fill=int(R.uniform(120, 240)))
        for i in range(60): x, y, r0 = R.uniform(0, .5), R.uniform(.575, .73), R.uniform(2, 7); d.ellipse([(x*W - r0*1.6)*ss, (y*H - r0*.8)*ss, (x*W + r0*1.6)*ss, (y*H + r0*.8)*ss], fill=int(R.uniform(120, 220)))
    b = over(b, np.array([.80, .84, .91], np.float32), mask(drift, 2.2) * .92)
    g = np.clip(cv2.GaussianBlur(put(mb), (0, 0), 16), 0, 1); b = b * (1 - .42 * np.roll(g, 14, 0) * ramp(.54, .68, V))[..., None]
    am = put(mb)[..., None]; ah = put(mh, 27)[..., None]; an = (put(poly4(neck)) * (1 - am[..., 0]))[..., None]
    b = over(b, put(up) * tone * .80, an); b = over(b, put(hd, 27) * tone, ah * (1 - am)); b = over(b, put(up) * tone, am)
    b = breath(b, (.505, .268), (.07, .07), .42)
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
LADY = [(674, 252), (690, 244), (702, 246), (712, 262), (716, 300), (726, 320), (752, 350), (786, 398), (762, 440), (788, 492), (768, 522), (700, 548), (676, 544), (650, 520), (664, 440), (634, 404), (636, 378), (660, 330), (668, 300)]
SEAT = [(459, 163), (506, 154), (536, 193), (541, 262), (512, 280), (554, 322), (584, 416), (572, 436), (570, 512), (326, 512), (330, 420), (332, 366), (352, 318), (424, 280), (416, 246), (428, 194)]
def walk(crowd=False):
    """삼천이 갈라선 사이로 혼자 걸어 나간다. 등은 bg_endA 의 무진, 양옆은 엔딩 그림들의 뒷모습"""
    b = bg('bg_hall', (.14, .24, .86, .96), 2.2, (.90, .93, .99)); c, a = grab('bg_endA', (500, 190, 652, 552), BACK)
    g = c.mean(2, keepdims=True); c = np.clip((g + (c - g) * .82) * np.array([.72, .80, .96], np.float32) * .92, 0, 1)
    # 밟고 온 자국: 화면 앞에서 발밑까지 한 줄
    def steps(d, ss):
        for i in range(9):
            t = i / 8; y = .740 + .27 * t ** 1.3; x = .498 + (.012 + .022 * t) * (1 if i % 2 else -1) - .012 * t; r = 7 + 26 * t; d.ellipse([(x*W - r)*ss, (y*H - r*.42)*ss, (x*W + r)*ss, (y*H + r*.42)*ss], fill=190)
    if crowd:   # 아직 길이 열리기 전: 모두의 등 너머, 단상에 선 맹주
        c, a, _ = sprite('ng_n', .20, (.5, .262), 0, (384, 120)); a = a * (1 - ramp(.405, .428, V))[..., None]; b = over(b, shade(c, a, (.72, .78, .92), 1, .3, .1), a)
    m = mask(steps, 3) * (0 if crowd else 1); b = b * (1 - m * .34); b = b + np.clip(np.roll(m, 6, 0) - m, 0, 1) * .10
    if crowd: c, a = grab('bg_endA', (500, 190, 652, 552), BACK)
    fc, fa = place(c, a, .455, (.497, .742), (.5, .985)); fa = fa * (0 if crowd else 1); sh = F(I(np.roll(np.roll(fa[..., 0], 0, 0), 0, 1)).filter(ImageFilter.GaussianBlur(2)))[..., None]
    if not crowd: b = b * (1 - .42 * np.exp(-(((U - .498) / .026) ** 2 + ((V - .744) / .011) ** 2))[..., None]); b = over(b, fc, fa)
    # 갈라선 사람들: 그림 속 뒷모습 셋(bg_endA 의 두 사람, bg_endD 의 앉은 등)에 옷 빛을 달리 입혀 세운다. 뒤쪽은 작고 또렷하게, 앞쪽은 크고 흐리게
    from PIL import ImageOps
    who = [grab('bg_endA', (500, 190, 652, 552), BACK), grab('bg_endA', (626, 236, 796, 556), LADY), grab('bg_endD', (322, 150, 610, 512), SEAT)]
    hatc, hata = grab('bg_gate_hat', (440, 0, 820, 200), HAT, 3); hatc, hata = np.clip(hatc[:400, 40:1060] * 1.5, 0, 1), hata[:400, 40:1060]
    # (누구, 키, 가로, 머리 높이, 흐림, 옷 빛, 짙기, 좌우 뒤집기)
    row = [(0, .37, .372, .560, .8, (.60, .58, .56), .66, 0), (1, .36, .632, .572, .8, (.70, .72, .74), .66, 1), (0, .40, .318, .552, 1.2, (.46, .40, .37), .66, 1), (0, .41, .690, .548, 1.2, (.44, .48, .47), .66, 0),
           (1, .45, .262, .560, 1.8, (.66, .64, .66), .60, 0), (0, .47, .752, .545, 1.8, (.62, .58, .52), .56, 1), (0, .56, .186, .530, 3.2, (.38, .40, .46), .56, 0), (0, .58, .822, .532, 3.2, (.46, .41, .40), .56, 0),
           (2, .62, .060, .500, 6, (.58, .55, .52), .58, 0), (2, .66, .945, .492, 6, (.50, .54, .62), .56, 1)]
    if crowd:
        R = np.random.default_rng(29); row = []; TI = [(.60, .58, .56), (.46, .40, .37), (.44, .48, .47), (.62, .58, .52), (.38, .40, .46), (.50, .54, .62), (.66, .64, .66), (.52, .44, .40)]
        for tall, y, bl, dk in ((.20, .545, .6, .76), (.26, .550, .7, .72), (.34, .560, .9, .66), (.46, .585, 1.6, .58), (.66, .640, 4.0, .46)):
            gap = tall * .235; x = -gap * R.uniform(.1, .8)
            while x < 1 + gap: k = 1 if R.random() < .26 else 2 if tall > .6 and R.random() < .4 else 0; row.append((k, tall * R.uniform(.94, 1.06), x, y + R.normal(0, .010), bl, TI[R.integers(8)], dk * R.uniform(.88, 1.10), int(R.random() < .5))); x += gap * R.uniform(.82, 1.22)
    for i, (k, tall, x, y, bl, tint, dk, flip) in enumerate(row):
        fc_, fa_ = who[k]; z = Image.fromarray((np.dstack([fc_, fa_]) * 255).astype(np.uint8), 'RGBA'); z = ImageOps.mirror(z) if flip else z
        sc = tall * H / z.size[1]; z = z.resize((max(1, int(z.size[0] * sc)), int(tall * H)), Image.LANCZOS); at = (int(x * W - z.size[0] / 2), int((y - .02) * H)); al = Image.new('L', (W, H), 0); al.paste(z.getchannel('A'), at); cl = Image.new('RGB', (W, H)); cl.paste(z.convert('RGB'), at)
        if (k == 0 and i % 4 == 2 if crowd else i in (1 - 1, 3, 6)):   # 몇은 삿갓을 썼다
            hz = Image.fromarray((np.dstack([np.clip(hatc, 0, 1), hata]) * 255).astype(np.uint8), 'RGBA'); hw = int(tall * H * .40); hz = hz.resize((hw, int(hz.size[1] * hw / hz.size[0])), Image.LANCZOS).rotate(12, Image.BICUBIC, expand=True); hp = (int(x * W - hz.size[0] * .5), int((y - .02) * H - hz.size[1] * .30)); al.paste(255, (*hp, hp[0] + hz.size[0], hp[1] + hz.size[1]), hz.getchannel('A')); cl.paste(hz.convert('RGB'), hp, hz.getchannel('A'))
        al = F(al)[..., None]; k_ = F(cl) * al; l = k_ @ np.array([.3, .59, .11], np.float32); sat = np.clip((k_.max(2) - k_.min(2)) * 5, 0, 1); hair = (l < .13) * 1.0
        body = (.30 + 1.25 * l)[..., None] * np.array(tint, np.float32); c_ = body * (1 - hair[..., None]) + k_ * np.array([.9, .95, 1.1], np.float32) * hair[..., None]
        top = np.clip(al - np.roll(al, 7, 0), 0, 1) * (.55 + .45 * np.clip(noise(40 + i, (90, .6), (200, .4)) * 2 - .5, 0, 1))[..., None]   # 머리와 어깨에 얹힌 눈
        c_ = c_ * dk * np.array([.86, .94, 1.10], np.float32) * (1 - .30 * ramp(y + .10, y + .5, V))[..., None]; c_ = over(c_, np.array([.80, .86, .95], np.float32) * (.55 + dk * .5), top * .85)
        fa2 = F(I(al[..., 0]).filter(ImageFilter.GaussianBlur(bl)))[..., None]; num = F(I(c_ * al).filter(ImageFilter.GaussianBlur(bl))); c_ = num / np.maximum(fa2, .03); fade = (1 - ramp(.92, 1.04, V))[..., None] if tall > .5 else 1
        shd = np.exp(-(((U - x) / (.045 + tall * .05)) ** 2 + ((V - (y - .02 + tall * .985)) / .014) ** 2))[..., None]; b = b * (1 - .34 * shd); b = over(b, np.clip(c_, 0, 1), fa2 * fade)
    b = over(b, np.array([.80, .85, .93], np.float32), (ramp(.60, .74, V) * (1 - ramp(.80, .95, V)) * np.clip(noise(5, (4, .6), (11, .4)) * 1.4 - .35, 0, 1) * .16)[..., None])
    b = snow(b, 71, 210, 10); finish(b, 'hall_crowd' if crowd else 'hall_walk', .5, .012, .9, 1.10)

def pour():
    """담을 넘어 쏟아지는 서른다섯. 그 밤의 그림(bg_gate_masked)을 눈 내리는 낮의 빛으로 다시 본다"""
    import cv2; b = bg('bg_gate_masked', (.030, .235, .545, .815), .6); fm = np.zeros((H, W), np.uint8); cv2.ellipse(fm, (int(.305 * W), int(.085 * H)), (int(.036 * W), int(.095 * H)), 0, 0, 360, 255, -1); q_ = cv2.inpaint((np.clip(b, 0, 1)[::4, ::4] * 255).astype(np.uint8), fm[::4, ::4], 5, cv2.INPAINT_TELEA); q_ = cv2.resize(q_, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255; fa = F(I(fm / 255.).filter(ImageFilter.GaussianBlur(7)))[..., None]; b = over(b, q_ + (noise(4, (60, .5), (240, .5)) - .5)[..., None] * .05, fa)   # 이 문은 청운문이 아니라 맹의 대문이다: 깃발의 문장을 지운다
    b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .7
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

ARM = [(146, 644), (229, 656), (222, 700), (209, 792), (221, 828), (229, 862), (230, 908), (225, 914), (217, 910), (204, 874), (202, 890), (209, 916), (218, 944), (213, 954), (190, 938), (163, 912), (153, 880), (157, 832), (147, 806), (152, 720)]
HAND = (.80, .672, .632)
def lean():
    """품에 기댄 설하: 눈을 감고 웃는다. 무진은 고개를 숙였고, 한 손이 그녀의 어깨를 감쌌다"""
    import cv2; G = lambda z, q: cv2.GaussianBlur(z, (0, 0), q)
    b = bg('bg_hall', (.30, .36, .74, .80), 16, (.66, .71, .80))
    c, a, P = sprite('mj_cry', 1.80, (.575, .42), .30); f = shade(c, a, cool=(.74, .79, .90), side=-1, amt=.5, foot=.2); b = over(b, f, a)
    c, a, P = sprite('sh_blink', 1.72, (.405, .62), -.92, (368, 200)); g = F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(26)))[..., None]; b = b * (1 - .5 * np.roll(np.roll(g, -14, 1), -8, 0))
    l = c @ np.array([.3, .59, .11], np.float32); w_ = np.clip((l - .62) * 4, 0, 1) * a[..., 0] * ramp(.50, .60, np.hypot((U - .375) * 1.78, V - .60) + .28); d = l - G(l, 14); d2 = l - G(l, 60)   # 흰 옷의 주름만 짙게: 얼굴은 그대로
    fold = np.clip(1 + d * 3.2 + d2 * 1.1, .42, 1.12) * (1 - .16 * ramp(.52, .92, U)); c = c * (1 - w_[..., None]) + c * fold[..., None] * np.array([.93, .965, 1.02], np.float32) * w_[..., None]
    f = shade(c, a, cool=(.88, .91, .98), side=1, amt=.40, foot=.26); b = over(b, f, a)
    # 어깨를 감싼 손: 스탠딩의 늘어뜨린 팔(팔뚝 싸개와 손)
    im = Image.open(C + 'mj_cry.webp').convert('RGBA'); q = np.asarray(im).astype(np.float32) / 255; h, w = q.shape[:2]; m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [np.array(ARM, np.int32)], 255); m = G(m.astype(np.float32) / 255, .8) * q[..., 3]
    q, m = q[:, ::-1], np.ascontiguousarray(m[:, ::-1]); k, an, (px, py), (tx, ty) = 1.55, HAND[0], (w - 180, 807), (HAND[1] * W, HAND[2] * H); co, si = math.cos(an) * k, math.sin(an) * k; M = np.array([[co, -si, tx - co * px + si * py], [si, co, ty - si * px - co * py]], np.float32); A2 = np.clip(cv2.warpAffine(m, M, (W, H), flags=cv2.INTER_CUBIC), 0, 1)[..., None]; K = np.clip(cv2.warpAffine(q[..., :3] * m[..., None], M, (W, H), flags=cv2.INTER_CUBIC) / np.maximum(A2, .02), 0, 1); A2 = A2 * G(a[..., 0], .8)[..., None]   # 그녀의 등 뒤로 돌아 나온 손
    b = b * (1 - .45 * np.roll(np.roll(G(A2[..., 0], 13), 14, 0), -6, 1) * a[..., 0])[..., None]; b = over(b, K * np.array([.74, .77, .86], np.float32) * .92, A2)
    b = snow(b, 61, 150, 10); finish(b, 'hall_lean', .6, .013, .8, 1.06)

def stele():
    """bg_ruins 의 이끼 낀 검은 비석을 갓 다듬은 흰 돌로 바꾼다(이듬해 봄에 새로 세운 비석). 이름을 오른쪽부터 아홉 줄로 새기고, 마지막 줄은 손이 닿은 자리부터 비워 둔다. 3배로 키운 그림을 돌려준다"""
    import cv2
    im = Image.open(A + 'bg_ruins.jpg').convert('RGB'); w, h = im.size; s = 3; full = F(im.resize((w * s, h * s), Image.LANCZOS)); x0, y0, x1, y1 = 740, 20, 1100, 600; r = full[y0*s:y1*s, x0*s:x1*s].copy(); hh, ww = r.shape[:2]
    def poly(pts, bl=1.2): m = np.zeros((hh, ww), np.float32); cv2.fillPoly(m, [np.array([[(x - x0) * s, (y - y0) * s] for x, y in pts], np.int32)], 1, cv2.LINE_AA); return cv2.GaussianBlur(m, (0, 0), bl)
    G = lambda z, q: cv2.GaussianBlur(z, (0, 0), q); l = r @ np.array([.3, .59, .11], np.float32); R = np.random.default_rng(19)
    nz = lambda q, k=1: cv2.resize(R.random((max(2, hh // q), max(2, int(ww / q * k)))).astype(np.float32), (ww, hh), interpolation=cv2.INTER_CUBIC)
    whole = poly([(787, 572), (791, 400), (794, 250), (799, 150), (842, 98), (880, 78), (922, 46), (940, 42), (975, 48), (1012, 66), (1027, 110), (1035, 200), (1047, 330), (1060, 470), (1064, 500), (1040, 512), (980, 522), (945, 536), (900, 552), (870, 566), (840, 574)])
    edge = [(921, 108), (924, 200), (929, 330), (933, 420), (937, 548)]; ex = np.interp(np.arange(hh) / s + y0, [p[1] for p in edge], [p[0] for p in edge]); X = np.arange(ww)[None] / s + x0; Y = np.arange(hh)[:, None] / s + y0; side = np.clip((X - ex[:, None]) * 1.2 + .5, 0, 1)
    lx = np.interp(Y[:, 0], [120, 250, 400, 570], [813, 806, 804, 800]); bev = np.clip((lx[:, None] - X) * .5 + .5, 0, 1) * (Y > 118)   # 왼쪽 모서리를 깎은 면
    cham = np.clip(((118 - (X - 815) * .66) - Y) * .3 + .5, 0, 1) * (1 - side)   # 위쪽 어깨
    # 앞에 놓인 것(꽃·꽃잎·손·풀·눈)은 그대로: 검은 돌보다 밝은 것만 남긴다
    sat = r.max(2) - r.min(2); keep = G(np.clip((G(l, .8) - .50 - .10 * side) * 6, 0, 1), 1.0) * (1 - side * ramp(1000, 1012, X) * (Y > 150) * (Y < 470) * (1 - ramp(.80, .92, l))); hand = poly([(791, 397), (795, 366), (797, 348), (803, 336), (811, 316), (818, 314), (821, 320), (819, 340), (817, 348), (821, 346), (823, 352), (819, 372), (815, 392), (806, 401), (797, 402)], .9)
    grass = np.clip((sat - .22) * 9, 0, 1) * ramp(478, 505, Y) + ramp(520, 548, Y + (nz(30) - .5) * 26) * side; twig = poly([(905, 100), (925, 92), (930, 60), (955, 66), (952, 96), (930, 102), (918, 112)], 2) * np.clip((sat - .2) * 9, 0, 1); keep = np.clip(np.maximum.reduce([keep, hand, G(grass.astype(np.float32), 1.2), twig, poly([(740, 380), (792, 380), (800, 402), (790, 420), (740, 460)], 1)]), 0, 1)
    # 돌: 밝은 화강암. 앞면은 그늘, 오른쪽 옆면은 볕. 정으로 쫀 자국과 잔 티
    gr = (nz(3) - .5) * .10 + (nz(8) - .5) * .06 + (nz(60) - .5) * .13 + (nz(2, .35) - .5) * .05; spk = (nz(2) > .93) * -.10 + (nz(2) > .95) * .10; lb = G(l, 5)
    f = .60 + .05 * (1 - (Y - 100) / 450) + gr * .8 + spk * .6; sd = .53 + gr * .9 + spk * .5 + .36 * ramp(.22, .66, G(l, 9)) + .10 * ramp(1015, 1045, X); v = f * (1 - side) + sd * side; v = v + .13 * cham - .10 * bev; v = v - .20 * np.exp(-((X - ex[:, None]) / .9) ** 2) * (Y > 100) + .16 * np.exp(-((X - ex[:, None] - 2.6) / 1.1) ** 2) * (Y > 100) + .10 * np.exp(-((X - lx[:, None]) / 1.0) ** 2) * (Y > 120); v = v * (1 - .42 * ramp(500, 566, Y))
    warm = side * ramp(.24, .62, lb); c = v[..., None] * (np.array([.955, .975, 1.0], np.float32) * (1 - warm[..., None]) + np.array([1.05, .985, .87], np.float32) * warm[..., None])
    # 새긴 이름: 아홉 줄. 새김은 어둡고 왼쪽 위 모서리에 빛이 든다
    cw, ch = 9 * 96, 3400; t = Image.new('L', (cw, ch), 0); d = ImageDraw.Draw(t); ft = font(74); N = usable()   # 명부에 나온 이름 다음은 겹치지 않게 지은 이름
    rr = random.Random(120); more = [a + b_ + c_ for a in '金李朴崔鄭姜趙尹張林韓吳徐申權黃安宋柳洪全高文孫' for b_ in '萬大東景順仲在桂春正善末泰百三一七' for c_ in '福成根雲明元天月山男女用植慶川石守吉' if b_ != c_]; rr.shuffle(more); from fontTools.ttLib import TTFont; cm = TTFont(os.environ['YUJI']).getBestCmap(); more = [n for n in more if all(ord(z) in cm for z in n)]; N = list(dict.fromkeys(N + more))[:119]
    k = 0
    for q in range(9):
        cx = cw - (q + .5) * 96; y = 40
        while y < (ch - 260 if q < 8 else 1330):
            nm = N[k % len(N)]; k += 1; gap = 80 if len(nm) > 2 else 160
            for z in nm: d.text((cx, y + 37), z, font=ft, fill=255, anchor='mm'); y += gap
            y += 240 - gap * len(nm) + 46
        if q: d.line([(cw - q * 96, 20), (cw - q * 96, ch - 20)], fill=120, width=3)
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [cw, 0], [cw, ch], [0, ch]]), np.float32([[(x - x0) * s, (y - y0) * s] for x, y in ((813, 134), (919, 122), (935, 560), (803, 560))])); tx = cv2.warpPerspective(F(t), M, (ww, hh), flags=cv2.INTER_AREA) * (1 - side) * (1 - cham) * (1 - .35 * nz(5))
    lit = np.clip(np.roll(np.roll(tx, 2, 0), 2, 1) - tx, 0, 1); c = c * (1 - .66 * np.clip(tx * 1.15, 0, 1))[..., None] + (lit * .15)[..., None]
    shade_ = G(np.roll(np.roll(hand, 8, 0), 10, 1), 6); c = c * (1 - .38 * shade_ * (1 - hand))[..., None]; m = (whole * (1 - keep))[..., None]; full[y0*s:y1*s, x0*s:x1*s] = np.clip(r * (1 - m) + c * m, 0, 1); return full

def cutof(full, box):
    h, w = full.shape[:2]; return F(I(full).crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h))).resize((W, H), Image.LANCZOS))

def stone():
    """새로 세운 비석과 무진만: 손은 비워 둔 칸에 닿아 있다"""
    b = cutof(stele(), (.435, .20, 1.0, .765)); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .5; finish(b * np.array([.95, .965, 1.0], np.float32), 'ruins_stone', .38, .010, .9, 1.04)

def both():
    """비석 앞의 두 사람: 설하가 매화 가지를 들고 곁에 섰다"""
    b = cutof(stele(), (.13, .035, .86, .765)); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .4; finish(b, 'ruins_both', .30, .010, .95, 1.03)

def twinkle(b, at, r, amt, tint=(1, 1, 1)):
    """쇠붙이에 튀는 빛: 가는 십자와 흐린 원"""
    dx, dy = (U - at[0]) * 16 / 9, V - at[1]; g = np.exp(-(np.abs(dx) / (r * .055) + np.abs(dy) / (r * .9)) ** .9) + np.exp(-(np.abs(dy) / (r * .055) + np.abs(dx) / (r * 1.25)) ** .9) + .55 * np.exp(-(np.hypot(dx, dy) / (r * .30)) ** 2); return 1 - (1 - np.clip(b, 0, 1)) * (1 - np.clip(g * amt, 0, 1)[..., None] * np.array(tint, np.float32))

def dart():
    """검을 거두는 무진의 등 너머, 무릎 꿇은 맹주의 소매에서 빛나는 암기: bg_hall_kneel 의 맹주 + 초점 밖의 무진(bg_endA)"""
    import cv2; box = (.398, .404, .978, .984)
    src = cv2.imread(A + 'bg_hall_kneel.jpg'); mk = np.zeros(src.shape[:2], np.uint8); cv2.fillPoly(mk, [np.array([(480, 236), (560, 250), (612, 280), (738, 304), (742, 322), (700, 326), (640, 326), (600, 322), (480, 322)], np.int32)], 255); src = cv2.inpaint(src, mk, 9, cv2.INPAINT_TELEA)   # 겨눈 검과 손은 지운다(검은 이미 거두었다)
    b = Image.fromarray(src[..., ::-1]).crop(tuple(int(v * n) for v, n in zip(box, (1280, 720, 1280, 720)))).resize((W, H), Image.LANCZOS); b = F(b.filter(ImageFilter.GaussianBlur(.6))); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(4)))) * .45; b = b * np.array([.86, .90, .99], np.float32)
    b = b * (1 - .34 * ramp(.62, 1.0, V))[..., None]; Q = lambda x, y: ((x / 1280 - box[0]) / (box[2] - box[0]), (y / 720 - box[1]) / (box[3] - box[1]))
    # 소맷부리: 어두운 틈에서 가는 쇠붙이가 반쯤 나온다
    p = Q(776, 566); an = math.radians(152); L = .058
    pt = lambda t, q: ((p[0] * W) + (math.cos(an) * t * L - math.sin(an) * q * .0052) * W, (p[1] * H) - (math.sin(an) * t * L + math.cos(an) * q * .0052) * W)
    sl = np.exp(-(((U - p[0] - .012) / .028) ** 2 + ((V - p[1] - .012) / .034) ** 2)); b = b * (1 - .72 * sl)[..., None]
    m = mask(lambda d, ss: d.polygon([(x * ss, y * ss) for x, y in (pt(0, -.8), pt(.55, -1.15), pt(1.0, 0), pt(.55, 1.15), pt(0, .8))], fill=255), .7); up = mask(lambda d, ss: d.polygon([(x * ss, y * ss) for x, y in (pt(0, 0), pt(.0, 1), pt(.55, 1.15), pt(1.0, 0))], fill=255), .9)
    b = over(b, np.array([.30, .33, .40], np.float32), m); b = over(b, np.array([.88, .93, 1.0], np.float32), m * up); e = pt(.86, .1); b = twinkle(b, (e[0] / W, e[1] / H), .125, .95, (.96, .98, 1))
    # 앞: 등을 돌린 무진. 초점 밖이라 덩어리와 띠만 보인다
    c, a = grab('bg_endA', (500, 190, 652, 552), BACK); g = c.mean(2, keepdims=True); c = np.clip((g + (c - g) * .9) * np.array([.50, .57, .72], np.float32), 0, 1); fc, fa = place(c, a, 2.75, (.098, .03), (.5, .03))
    pre = F(I(fc * fa).filter(ImageFilter.GaussianBlur(7))); pa = F(I(fa[..., 0]).filter(ImageFilter.GaussianBlur(7)))[..., None]; b = b * (1 - pa) + pre
    b = snow(b, 61, 130, 12); finish(b, 'hall_dart', .5, .012, .92, 1.10)

def needle():
    """은침이 먼저 날았다: 눈 위에 떨어진 암기와, 그 곁에 꽂힌 은침"""
    import cv2; R = np.random.default_rng(27); hz = .20; G = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q)
    far = bg('bg_hall', (.20, .40, .80, 1.0), 26, (.62, .70, .86)); near = bg('bg_hall', (.24, .70, .72, .985), 1.5, (1, 1, 1)); near = near + (near - F(I(near).filter(ImageFilter.GaussianBlur(5)))) * .7   # 그림 속 앞마당의 눈
    g = near.mean(2); g = np.clip(.70 + (g - G(g, 160)) * 1.15, 0, 1); gr = R.normal(0, 1, (H, W)); g = g + G(gr, 1.3) * .055 + G(gr, 4) * .10; g = g * (1.05 - .22 * ramp(.55, 1.05, V)); f = noise(29, (150, .5), (320, .5))
    b = g[..., None] * np.array([.78, .87, 1.04], np.float32); b = over(far, b, ramp(hz - .10, hz + .18, V)[..., None])
    b = b * (1 - .15 * ramp(.6, 1, V))[..., None]
    def bar(A_, B_, w0, w1, light, dark, sh=26):
        (ax, ay), (bx, by) = ((A_[0] * W, A_[1] * H), (B_[0] * W, B_[1] * H)); L = math.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L; s = ((xx - ax) * ux + (yy - ay) * uy) / L; t = -(xx - ax) * uy + (yy - ay) * ux; return s, t, L
    # 암기: 잎사귀 꼴 쇠칼날과 붉은 끈. 눈에 반쯤 박혀 비스듬히 누웠다
    A_, B_ = (.655, .600), (.385, .468); s, t, L = bar(A_, B_, 0, 0, 0, 0); hw = np.where(s < .30, 9 + 0 * s, np.interp(s, [.30, .36, .58, .80, 1.0], [9, 30, 39, 27, 0])); hw = np.where((s < 0) | (s > 1), 0, hw); a = np.clip(hw - np.abs(t) + .5, 0, 1) * (hw > 0)
    shd = F(I(np.roll(np.roll(a, 26, 0), 16, 1)).filter(ImageFilter.GaussianBlur(11))); b = b * (1 - .62 * shd)[..., None]; rimd = F(I(np.roll(a, -9, 0)).filter(ImageFilter.GaussianBlur(5))); b = b + (.10 * rimd)[..., None]
    q = t / np.maximum(hw, 1); br = noise(33, (200, .6), (420, .4)); iron = np.where(q < 0, .50, .17) + .10 * (br - .5); iron = iron + .55 * np.exp(-((q + .02) / .05) ** 2) * (s > .32) + .45 * np.exp(-((q + .93) / .09) ** 2) + .22 * np.exp(-((s - .60) / .10) ** 2) * (q < 0); grip = (s < .30); iron = np.where(grip, .20 + .20 * np.cos(q * 1.4) + .10 * np.sin(s * L * .55 + q * 2), iron)
    col = iron[..., None] * np.where(grip[..., None], np.array([.95, .62, .55], np.float32), np.array([.88, .94, 1.06], np.float32)); b = over(b, col, a[..., None])
    ring = np.hypot(xx - A_[0] * W - 17, yy - A_[1] * H - 9); ra = np.clip(16.5 - ring, 0, 1) * np.clip(ring - 9.5, 0, 1); b = over(b, np.array([.30, .32, .38], np.float32) * (1.2 - .5 * ((yy - A_[1] * H) / 20))[..., None], ra[..., None])
    def cord(d, ss):
        for k in (0, 1):
            pts = [((A_[0] * W + 26 + 150 * z + 14 * math.sin(z * 5 + k * 2)), (A_[1] * H + 14 + (30 + 34 * k) * z + 16 * math.sin(z * 4.2 + k))) for z in np.linspace(0, 1, 40)]
            for i in range(39): d.line([pts[i][0]*ss, pts[i][1]*ss, pts[i+1][0]*ss, pts[i+1][1]*ss], fill=255, width=int((7 - 2 * k) * ss))
    m = mask(cord, .8); b = b * (1 - .40 * F(I(np.roll(m[..., 0], 9, 0)).filter(ImageFilter.GaussianBlur(5)))[..., None]); b = over(b, np.array([.50, .09, .10], np.float32) * (.8 + .5 * (br - .5))[..., None], m)
    # 은침: 암기의 허리를 쳐서 떨어뜨리고 눈에 꽂혔다
    T_, F_ = (.560, .115), (.478, .640); s, t, L = bar(T_, F_, 0, 0, 0, 0); hw = np.interp(s, [0, .02, .10, .16, .17, .97, 1], [0, 6.5, 6.8, 6.0, 4.0, 3.0, 1.0]); a = np.clip(hw - np.abs(t) + .6, 0, 1) * ((s > 0) & (s < 1)); eye = np.clip(2.4 - np.abs(t) + .5, 0, 1) * ramp(.030, .036, s) * (1 - ramp(.078, .084, s)); a = a * (1 - eye)
    S1 = F_; s2, t2, L2 = bar(S1, (.685, .705), 0, 0, 0, 0); b = b * (1 - .42 * np.exp(-(t2 / (2.5 + 6 * np.clip(s2, 0, 1))) ** 2) * ((s2 > 0) & (s2 < 1)) * (1 - .7 * np.clip(s2, 0, 1)))[..., None]
    q = t / np.maximum(hw, 1); sil = .62 + .50 * np.exp(-((q + .30) / .30) ** 2) - .34 * ramp(.1, 1, q) + .10 * np.sin(s * 40); b = over(b, sil[..., None] * np.array([.96, .985, 1.04], np.float32), a[..., None])
    # 박힌 자리에서 튄 눈
    def puff(d, ss):
        for i in range(150):
            an = R.uniform(math.pi * 1.02, math.pi * 1.98); r = R.exponential(46) + 8; x = F_[0] * W + math.cos(an) * r * 1.5; y = F_[1] * H + math.sin(an) * r * .8; z = R.uniform(1.4, 6) * (1 - min(.6, r / 260)); d.ellipse([(x - z)*ss, (y - z)*ss, (x + z)*ss, (y + z)*ss], fill=int(R.uniform(150, 255)))
    b = over(b, np.array([.93, .97, 1.04], np.float32), mask(puff, .8) * .95); md = np.exp(-(((U - F_[0]) / .030) ** 2 + ((V - F_[1] - .016) / .020) ** 2)); b = b * (1 - .10 * np.roll(md, 14, 0))[..., None]; b = over(b, np.array([.88, .94, 1.04], np.float32), np.clip(md * 1.5 - .25, 0, 1)[..., None] * .9)
    b = twinkle(b, (.545, .205), .20, .9, (.95, .98, 1)); b = snow(b, 62, 90, 12); finish(b, 'hall_needle', .5, .012, 1.0, 1.10)

def barhold():
    """빗장을 떠받친 사형: 얼굴과 버티는 손(bg_hall_bar)"""
    b = bg('bg_hall_bar', (.385, .0, .905, .52), .3); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .55; b = b * (1 - .30 * ramp(.62, 1, V))[..., None]; b = snow(b, 71, 110, 12); finish(b, 'hall_barhold', .42, .012, .94, 1.05)

HAT = [(465, 36), (490, 26), (540, 17), (600, 14), (622, 12), (624, 0), (656, 0), (660, 14), (676, 24), (724, 60), (762, 88), (787, 108), (774, 121), (727, 129), (673, 126), (607, 114), (550, 98), (500, 74), (476, 55)]
def hat():
    """삿갓을 벗기 전의 스승: bg_gate_hat 의 삿갓을 뒤집어 씌우고, 땅에 놓인 삿갓은 곁의 눈으로 덮는다"""
    import cv2
    im = cv2.imread(A + 'bg_valley_master.jpg'); dy = 104   # 바로 아래의 눈을 가져온다
    src = np.roll(im, -dy, 0); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array([(948, 566), (984, 520), (980, 500), (1000, 486), (1050, 480), (1110, 492), (1160, 548), (1172, 572), (1120, 580), (1040, 580)], np.int32)], 255); m = cv2.dilate(m, np.ones((9, 9), np.uint8))
    q = src.astype(np.float32); o = im.astype(np.float32); low = lambda z, k: cv2.GaussianBlur(z, (0, 0), k); keep = 1 - cv2.dilate(m, np.ones((13, 13), np.uint8)).astype(np.float32) / 255; keep[:, :948] = 0; keep[:474] = 0
    base = low(o * keep[..., None], 26) / np.maximum(low(keep, 26), .004)[..., None]; fill = base + (q - low(q, 26)); am = low(m.astype(np.float32) / 255, 3.0)[..., None]; im = np.clip(o * (1 - am) + fill * am, 0, 255).astype(np.uint8)   # 둘레의 밝기에 맞춘 눈결
    c, a = grab('bg_gate_hat', (440, 0, 820, 200), HAT, 3); l = c.mean(2, keepdims=True); day = np.clip(c, 0, 1) ** .70 * np.array([1.12, 1.06, 1.02], np.float32)   # 밤의 그림을 낮의 빛으로
    R = np.random.default_rng(4); h, w = a.shape; nz = cv2.resize(R.random((26, 48)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC); g = np.mgrid[0:h, 0:w].astype(np.float32); up = np.clip(1.5 - (g[0] / 3 - (12 + np.abs(g[1] / 3 - 200) * .30)) / 26, 0, 1)
    sn = np.clip((nz * .9 + up * .75 - .92) * 7, 0, 1)[..., None]; sn = cv2.GaussianBlur(sn[..., 0], (0, 0), 1.6)[..., None]; day = day * (1 - sn) + np.array([.93, .945, .97], np.float32) * (.90 + .10 * nz[..., None]) * sn
    c, a, day = c[:, ::-1], a[:, ::-1], day[:, ::-1]; k, an = .50 / 3, math.radians(-9); piv = (w - (628 - 440) * 3, 100 * 3); at = (786, 268); co, si = math.cos(an) * k, math.sin(an) * k; M = np.array([[co, -si, at[0] - co * piv[0] + si * piv[1]], [si, co, at[1] - si * piv[0] - co * piv[1]]], np.float32); s = 3
    M3 = M * s; big = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC)[..., ::-1].astype(np.float32) / 255; H_, W_ = big.shape[:2]; A2 = np.clip(cv2.warpAffine(a, M3, (W_, H_), flags=cv2.INTER_AREA), 0, 1)[..., None]; K = cv2.warpAffine(day * a[..., None], M3, (W_, H_), flags=cv2.INTER_AREA) / np.maximum(A2, .02)
    sh = cv2.GaussianBlur(np.roll(A2[..., 0], 30, 0), (0, 0), 14)[..., None]; near = np.zeros((H_, W_), np.float32); near[200 * s:330 * s, 735 * s:850 * s] = 1; near = cv2.GaussianBlur(near, (0, 0), 20)[..., None]; big = big * (1 - .46 * sh * near)   # 얼굴에 드리운 그늘
    big = big * (1 - A2) + np.clip(K, 0, 1) * A2; out = I(big).resize((im.shape[1], im.shape[0]), Image.LANCZOS); out.save(A + 'bg_valley_hat.jpg', quality=91); out.save(A + 'bg_valley_hat.avif', quality=70); print('만듦 valley_hat')

def tense(b):
    """설하의 웃음을 거둔다: 입꼬리를 내리고, 눈썹 안쪽을 모아 낮춘다(그림을 조금 끌어당길 뿐 새로 그리지 않는다)"""
    import cv2; mx, my = xx.copy(), yy.copy()
    def pull(x, y, dx, dy, rx, ry): k = np.exp(-(((xx - x * W) / rx) ** 2 + ((yy - y * H) / ry) ** 2)); np.subtract(mx, k * dx, out=mx); np.subtract(my, k * dy, out=my)
    for a in TENSE: pull(*a)
    return cv2.remap(b.astype(np.float32), mx, my, cv2.INTER_CUBIC)
TENSE = [(.1233, .5864, 1.5, 8.5, 15, 13), (.1596, .5963, -1.5, 8.5, 15, 13), (.1410, .5900, 0, -2.0, 14, 9), (.1356, .4588, 3, 9, 26, 15), (.1678, .4754, -3, 9, 26, 15), (.1080, .4560, 0, -4, 24, 14), (.1960, .4830, 0, -4, 24, 14)]   # (자리, 옮길 px, 번지는 폭)
def two():
    """등을 맞댄 두 사람(bg_hall_shield 를 바짝 당겨 본다): 서른다섯 앞의 숨 셋"""
    b = bg('bg_hall_shield', (.372, .015, .872, .515), .3); b = tense(b); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(3)))) * .55; b = b * (1 - .30 * ramp(.62, 1, V))[..., None]; b = snow(b, 83, 110, 12); finish(b, 'hall_two', .42, .012, .94, 1.05)

def dropped():
    """눈 위에 떨어진 서른다섯 자루: 같은 칼을 눕혀 흩어 놓는다. 앞의 몇 자루만 또렷하다"""
    import cv2; R = np.random.default_rng(35); G = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q)
    b = bg('bg_hall', (.20, .40, .80, 1.0), 9, (.80, .86, .97)); near = bg('bg_hall', (.20, .40, .80, 1.0), 1.4, (.92, .95, 1.02)); near = near + (near - F(I(near).filter(ImageFilter.GaussianBlur(5)))) * .5; b = over(b, near, ramp(.46, .62, V)[..., None])
    z = Image.open(ROOT + '/tools/cut_sword.webp').convert('RGBA'); q = np.asarray(z).astype(np.float32) / 255; h, w = q.shape[:2]; col, al = q[..., :3] ** 1.5 * .92, q[..., 3]; P = []
    for i in range(35):   # 멀리서 가까이. 길(화면 가운데 세로)은 비워 둔다
        t = (i + .5) / 35; y = .485 + .42 * t ** 1.5; side = 1 if i % 2 else -1; x = .5 + side * R.uniform(.05 + .06 * t, .47); P.append((x, y, R.uniform(-1, 1) * .9 + (0 if R.random() < .5 else math.pi), .30 + .95 * t ** 1.6))
    for x, y, an, k in sorted(P, key=lambda p: p[1]):
        # 누운 칼: 돌린 뒤 세로로 눌러 땅에 눕힌다
        L = k * W * .42 / h; co, si = math.cos(an + math.pi / 2) * L, math.sin(an + math.pi / 2) * L; sq = .40; f0 = max(.6, .42 / L); al_, co_ = G(al, f0), G(col * al[..., None], f0); M = np.array([[co, -si, x * W - co * w / 2 + si * h / 2], [si * sq, co * sq, y * H - si * sq * w / 2 - co * sq * h / 2]], np.float32); f = cv2.INTER_LINEAR
        a = np.clip(cv2.warpAffine(al_, M, (W, H), flags=f), 0, 1); c = cv2.warpAffine(co_, M, (W, H), flags=f) / np.maximum(a, .02)[..., None]; bl = .5 + max(0, .60 - y) * 14 + max(0, y - .80) * 24
        a, c = G(a, bl)[..., None], np.clip(G(c * a[..., None], bl) / np.maximum(G(a, bl), .02)[..., None], 0, 1); s1 = G(np.roll(np.roll(a[..., 0], int(5 + 16 * k), 0), int(4 + 10 * k), 1), 3 + 7 * k)[..., None]; b = b * (1 - .50 * s1); cover = np.clip(noise(50 + int(x * 90), (30, .5), (80, .5)) * 2.2 - .95, 0, 1)[..., None] * .30   # 군데군데 눈에 덮였다
        ed = np.clip(G(cv2.dilate(a[..., 0], np.ones((5, 5), np.uint8)), 1.1 + bl * .5)[..., None] - a, 0, 1); b = b * (1 - .62 * ed)   # 칼날 둘레를 눌러 눈밭에서 떠오르게 한다(반투명한 막대처럼 보였다)
        lc = c.mean(2, keepdims=True); c = np.clip((c - .30) * 1.45 + .40, 0, 1.05); hi = np.clip(a - np.roll(a, 3, 0), 0, 1) * .5 * ramp(.22, .5, lc); b = over(b, (c + hi) * np.array([.92, .96, 1.03], np.float32) * (.92 + .1 * k), np.clip(a * 1.25, 0, 1) * (1 - cover))
    b = snow(b, 91, 160, 14); finish(b, 'hall_dropped', .5, .012, .92, 1.10)

def westgate():
    """대회 전날 밤의 서문: 봄날의 성문(bg_luoyang)을 눈발 날리는 밤으로. 하늘은 먹구름, 꽃나무는 눈 쌓인 가지, 문루와 석등에 불"""
    import cv2; G = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q)
    b = bg('bg_luoyang', (.0, .0, 1, 1), .4); r, g, bl = b[..., 0], b[..., 1], b[..., 2]; l = b @ np.array([.3, .59, .11], np.float32)
    red = np.clip((r - np.maximum(g, bl) - .10) * 7, 0, 1) * np.clip((.62 - l) * 5, 0, 1); pink = np.clip((np.minimum(r, bl) - g - .02) * 14, 0, 1) * np.clip((l - .30) * 4, 0, 1) * (1 - red)
    sky = np.clip((bl - r + .06) * 6, 0, 1) * np.clip((l - .46) * 5, 0, 1) * ramp(.80, .62, V); sky = np.clip(G(sky, 5) * 1.4, 0, 1)
    n = noise(7, (3, .45), (8, .3), (20, .25)); cloud = (.075 + .15 * np.clip(n * 1.5 - .3, 0, 1) + .10 * ramp(.25, .62, V))[..., None] * np.array([.72, .86, 1.20], np.float32)
    lum = l * (1 - pink) + (l * .8 + .16) * pink; base = (lum[..., None] * .62 + b * .38) * (1 - pink[..., None]) + lum[..., None] * pink[..., None]
    c = (base ** 1.45) * np.array([.40, .50, .74], np.float32) * (1 - .15 * V[..., None]); c = c + b * np.array([.26, .05, .05], np.float32) * red[..., None]; c = over(c, cloud + (l[..., None] - .7) * .10, sky[..., None])
    # 지붕마루와 난간의 윗면에 쌓인 눈
    dk = np.clip((.50 - l) * 4, 0, 1); up = np.clip(G(np.roll(l, 6, 0), 1.6) - G(np.roll(l, -5, 0), 1.6), 0, 1) * 3.2 * G(dk, 2.5); cap = np.clip(up * (.5 + n) - .20, 0, 1) * (1 - red) * ramp(.05, .12, V); c = over(c, np.array([.46, .54, .70], np.float32), np.clip(G(cap, 1.2) * 1.2, 0, 1)[..., None] * .85)
    fl = ramp(.80, .92, V) * np.clip(noise(13, (6, .5), (18, .5)) * 1.8 - .35, 0, 1); c = over(c, np.array([.42, .50, .66], np.float32), fl[..., None] * .8)
    # 문루의 등불과 석등
    for x, y, q, a in [(.418, .335, .036, .85), (.672, .335, .036, .85), (.545, .30, .045, .35), (.242, .732, .024, .9), (.949, .732, .024, .9)]:
        d = np.hypot((U - x) * 16 / 9, V - y); core = np.clip(1.3 - np.hypot((U - x) * 16 / 9 / .62, (V - y)) / (q * .30), 0, 1) if a > .6 else 0 * d; glow = np.exp(-(d / (q * 4.2)) ** 1.1) * a; c = 1 - (1 - np.clip(c, 0, 1)) * (1 - np.clip(glow, 0, 1)[..., None] * np.array([.95, .52, .20], np.float32) * .62); c = over(c, np.array([1.0, .80, .46], np.float32), (core * .95)[..., None])
    c = snow(c, 101, 260, 14); finish(c, 'luoyang_atsnow', .40, .013, 1.05, 1.08)

def drawn():
    """칼을 뽑은 노인(bg_hall_drawn)의 하늘과 꽃을 눈 오는 날의 잿빛으로. 이미 고친 그림에 다시 돌려도 거의 그대로다"""
    b = F(Image.open(A + 'bg_hall_drawn.jpg').convert('RGB').resize((W, H), Image.LANCZOS)); l = (b @ np.array([.3, .59, .11], np.float32))[..., None]; r, g, bl = b[..., 0], b[..., 1], b[..., 2]
    blue = np.clip((bl - r - .03) * 9, 0, 1) * np.clip((l[..., 0] - .32) * 5, 0, 1); pink = np.clip((np.minimum(r, bl) - g - .012) * 22, 0, 1) * np.clip((l[..., 0] - .42) * 6, 0, 1); m = F(I(np.maximum(blue, pink)).filter(ImageFilter.GaussianBlur(3)))[..., None]
    gray = (.30 + l * .55) * np.array([.95, .98, 1.03], np.float32); b = over(b, gray, m * .92); finish(b, 'hall_drawn', 0, 0, .96, 1.0)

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
    # 팔꿈치(140,612)를 맹주의 소매에 맞추고 앞으로 나온 만큼 키워 든다
    s2, r2 = S * 1.08, -.56; ex, ey = P(168, 548); co, si = math.cos(r2) * s2, math.sin(r2) * s2; M = np.array([[co, -si, ex - co * 140 + si * 612], [si, co, ey - si * 140 - co * 612]], np.float32); wp = lambda z: cv2.warpAffine(z, M, (W, H), flags=cv2.INTER_CUBIC); at_ = lambda x, y: (M[0, 0] * x + M[0, 1] * y + M[0, 2], M[1, 0] * x + M[1, 1] * y + M[1, 2])
    def lay(m, k): q_ = np.clip(wp(m), 0, 1)[..., None]; z = np.clip(wp(k * m[..., None]) / np.maximum(q_, .02), 0, 1); return q_, np.clip(z + (z - cv2.GaussianBlur(z, (0, 0), 2.2)) * .55, 0, 1)
    As, Ks = lay(ms, dark); Ah, Kh = lay(mh, skin)
    # 백자 잔: 손이 기울어도 잔은 똑바로 선다. 입 닿는 자리의 금테, 푸른 두 줄, 찰랑이는 술
    hx, hy = at_(286, 606); X0, Y0, RX, RY, HH = hx + 14, hy - 50, 70., 19., 104.; t = np.clip((yy - Y0) / HH, 0, 1); rad = RX * np.where(t < .86, 1 - .56 * (t / .86) ** 2.4, .47); u = (xx - X0) / np.maximum(rad, 1); foot = Y0 + HH + RY * .42 * np.sqrt(np.clip(1 - u * u, 0, 1)); aa = lambda z: np.clip(z + .5, 0, 1)
    body = aa(rad - np.abs(xx - X0)) * aa(yy - Y0) * aa(foot - yy); el = lambda rx, ry, dy=0: aa((1 - np.hypot((xx - X0) / rx, (yy - Y0 - dy) / ry)) * ry); rim, inn, liq = el(RX, RY), el(RX - 5, RY - 3.4), el(RX - 9, RY - 6.5, 4.5)
    lit = .97 - .52 * ramp(.05, 1.0, u) - .16 * ramp(-.35, -1, u) - .16 * t; por = lit[..., None] * np.array([.97, .955, .93], np.float32); por = por + (np.exp(-((u + .42) / .09) ** 2) * .20 * (1 - t))[..., None]; cur = (yy - RY * .8 * np.sqrt(np.clip(1 - u * u, 0, 1)) - Y0) / HH
    for c0, wd in ((.20, .016), (.27, .008)): band = np.exp(-((cur - c0) / wd) ** 2)[..., None]; por = por * (1 - .72 * band) + np.array([.20, .30, .46], np.float32) * lit[..., None] * .72 * band
    cc = over(por, np.array([.80, .66, .40], np.float32) * (1.05 - .4 * ramp(-.6, 1, (xx - X0) / RX))[..., None], rim[..., None]); cc = over(cc, np.array([.74, .73, .71], np.float32) * (.62 + .5 * ramp(-1, 1, (xx - X0) / RX))[..., None], inn[..., None]); cc = over(cc, np.array([.70, .55, .30], np.float32) * (.62 + .30 * ramp(1, -1, (xx - X0) / RX))[..., None], liq[..., None])
    gl = np.exp(-(((xx - X0 + 26) / 20) ** 2 + ((yy - Y0 - 7) / 3.2) ** 2)); cc = cc + (gl * .55)[..., None] * liq[..., None]; Ac = np.clip(body + rim, 0, 1)[..., None]; edge = np.clip(Ac[..., 0] - F(I(Ac[..., 0]).filter(ImageFilter.MinFilter(5))), 0, 1); cc = cc * (1 - .62 * edge)[..., None]; cc = cc * (1 - .50 * F(I(np.roll(np.roll(Ah[..., 0], 12, 0), 9, 1)).filter(ImageFilter.GaussianBlur(7)))[..., None])   # 손가락 그늘
    cc = np.clip(cc, 0, 1) * np.array([.93, .90, .88], np.float32); Kh = np.clip(Kh, 0, 1) ** 1.12 * np.array([.96, .895, .84], np.float32)
    A2 = 1 - (1 - As) * (1 - Ac) * (1 - Ah); b = b * (1 - .55 * np.roll(np.roll(F(I(A2[..., 0]).filter(ImageFilter.GaussianBlur(22))), 20, 0), 14, 1)[..., None] * a); b = over(b, Ks * np.array([1.0, .96, .93], np.float32), As); b = over(b, cc, Ac); b = over(b, Kh, Ah)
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
    pn = mask(lambda d, ss: (d.rectangle([e(836) * ss, 0, e(938) * ss, 196 * k * ss], fill=255), d.rectangle([e(1150) * ss, 0, e(1282) * ss, 226 * k * ss], fill=255)), 6); lum = (b @ np.array([.3, .59, .11], np.float32))[..., None]; cool = np.clip(1.4 - (b[..., 0:1] - b[..., 2:3]) * 9, 0, 1) * (1 - np.clip(1 - np.maximum(np.abs(U - .985) / .028, np.abs(V - .33) / .165), 0, .25) * 4)[..., None]; b = over(b, lum * np.array([.62, .70, .98], np.float32) * .8, pn * cool * .8)
    # 화덕이 있는 왼쪽은 버리고 창과 등이 있는 오른쪽만 크게 쓴다: 여러 조각을 세로로 이어 붙인 자국이 보였고, 잠자는 방에 솥이 걸려 있었다
    b = F(I(b).crop((int(.512 * W), int(.10 * H), W, int(.588 * H))).resize((W, H), Image.LANCZOS)); b = F(I(b).filter(ImageFilter.GaussianBlur(2.6))); dk = ramp(.70, .92, V)[..., None]; b = b * (1 - .35 * dk)
    # 등에서 번지는 빛, 아래로 갈수록 어둠
    for x, y, r, a in [(872, 350, 700, .42), (872, 350, 260, .30), (300, 560, 760, .16)]: g = np.exp(-(np.hypot(xx - x * k, yy - y * k) / r) ** 2)[..., None]; b = 1 - (1 - np.clip(b, 0, 1)) * (1 - g * a * np.array([1.0, .56, .22], np.float32) * .62)
    b *= (1.0 - .45 * ramp(.42, 1.0, V))[..., None]
    # 앞쪽 탁자와 찜통
    T = 812 + 6 * np.sin(U * 2.2); tb = ramp(T - 5, T + 5, yy)[..., None]; q = np.random.default_rng(8).random((180, 1)).astype(np.float32); q = np.asarray(Image.fromarray((np.repeat(q, 8, 1) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)).astype(np.float32) / 255
    wd = np.array([.25, .145, .085], np.float32) * (.62 + .5 * q + .9 * np.exp(-((U - .38) / .3) ** 2) * np.exp(-(yy - T) / 90))[..., None] * (1 - .5 * ramp(T, H + 60, yy))[..., None] + np.array([.42, .24, .11], np.float32) * np.exp(-((yy - T - 5) / 6) ** 2)[..., None] * (.35 + .8 * np.exp(-((U - .4) / .3) ** 2))[..., None]; b = over(b, wd, tb)
    b = dumplings(b, .47 * W, 842, 262); finish(b, 'chamber', .5, .012, 1.02, 1.06)

def dumplings(b, X, Y, S):
    """대나무 찜통에 담긴 만두(사형이 손수 들고 온 것): X, Y = 찜통 바닥 가운데, S = 반지름(px)"""
    import cv2; g = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q); R = np.random.default_rng(12)
    def el(cx, cy, rx, ry, bl=1.4): return np.clip((1 - np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)) * min(rx, ry) / bl + .5, 0, 1)
    f = .30; h = S * .36; top = Y - h; b = b * (1 - .55 * g(el(X, Y + 6, S * 1.12, S * f * 1.15, 30), 14))[..., None]   # 탁자에 진 그림자
    side = np.clip(el(X, Y, S, S * f) + (np.abs(xx - X) < S) * (yy > top) * (yy < Y), 0, 1); lit = .42 + .62 * np.clip(1 - np.abs((xx - X) / S + .35) ** 1.6, 0, 1)
    slat = .82 + .18 * np.cos((np.arcsin(np.clip((xx - X) / S, -1, 1)) * 34)); band = 1 - .42 * (np.exp(-((yy - (top + h * .26 + np.sqrt(np.clip(1 - ((xx - X) / S) ** 2, 0, 1)) * S * f)) / 4) ** 2) + np.exp(-((yy - (top + h * .82 + np.sqrt(np.clip(1 - ((xx - X) / S) ** 2, 0, 1)) * S * f)) / 4) ** 2))
    b = over(b, np.array([.62, .42, .22], np.float32) * (lit * slat * band)[..., None], side[..., None])
    b = over(b, np.array([.74, .53, .30], np.float32) * lit[..., None], el(X, top, S, S * f)[..., None]); b = over(b, np.array([.24, .145, .075], np.float32) * (.9 + .25 * noise(6, (40, 1)))[..., None], el(X, top + 2, S * .93, S * f * .90)[..., None])
    P = sorted([(-.50, -.05), (.02, -.13), (.52, -.05), (-.27, .08), (.29, .09)], key=lambda p: p[1])
    for i, (u, v) in enumerate(P):   # 두꺼운 피, 가운데로 모아 접은 주름, 촉촉한 윗면
        cx, cy, r = X + u * S, top + v * S - S * .055, S * .245 * R.uniform(.95, 1.05); dx, dy = (xx - cx) / r, (yy - cy) / (r * .66); a = np.clip(el(cx, cy, r, r * .66) + el(cx, cy - r * .30, r * .60, r * .42), 0, 1); b = b * (1 - .55 * g(el(cx + 3, cy + r * .30, r * 1.05, r * .55, 8), 5))[..., None]
        an = np.arctan2(dy + .62, dx); d = np.hypot(dx, dy + .62); pl = np.sin(an * 11 + R.uniform(0, 6) + d * 1.6) * np.clip(1.05 - d, 0, 1) * ramp(.05, .30, d); s_ = .80 - .30 * np.clip(dy * .8 + .15, 0, 1) - .13 * np.clip(dx, 0, 1) + .10 * np.clip(-dx - dy, 0, 1) + pl * .16 - .16 * np.exp(-(d / .16) ** 2)
        c = np.array([1.02, .90, .71], np.float32) * s_[..., None] + np.array([.30, .24, .16], np.float32) * np.exp(-(((dx + .34) / .20) ** 2 + ((dy + .34) / .13) ** 2))[..., None] * .8; b = over(b, np.clip(c, 0, 1), a[..., None])
    b = over(b, np.array([.80, .58, .33], np.float32) * lit[..., None], (np.clip(el(X, top, S, S * f) - el(X, top + 1, S * .945, S * f * .925), 0, 1) * (yy > top))[..., None])   # 앞쪽 테
    st = np.exp(-((xx - X - 26 * np.sin(yy / 62 + 1)) / (S * (.30 + .5 * ramp(top, top - 330, yy)))) ** 2) * ramp(top + 10, top - 40, yy) * ramp(top - 360, top - 120, yy) * np.clip(noise(31, (7, .5), (16, .5)) * 1.9 - .5, 0, 1); b = over(b, np.array([1.0, .88, .72], np.float32), g(st, 5)[..., None] * .34)   # 오르는 김
    k = np.clip(g(np.clip(side + el(X, top, S, S * f) + el(X, top - S * .10, S * .80, S * .30), 0, 1), 2.2) * 1.15, 0, 1)[..., None]
    # 다른 그림과 같은 손길로: 색을 붓 자국처럼 뭉치고, 가장자리에 먹선을 긋고, 결을 얹는다
    q = np.clip(b, 0, 1).astype(np.float32); q = cv2.edgePreservingFilter((q * 255).astype(np.uint8), flags=1, sigma_s=14, sigma_r=.22).astype(np.float32) / 255; l = q @ np.array([.3, .59, .11], np.float32); ln = np.clip((g(l, 5.5) - g(l, 1.6)) * 9 - .10, 0, 1) * (.55 + .7 * noise(41, (60, .6), (160, .4))); q = q * (1 - .72 * np.clip(ln, 0, 1))[..., None] * np.array([1.0, .97, .93], np.float32); q = q * (.90 + .20 * noise(43, (90, .5), (260, .5)))[..., None]; return b * (1 - k) + q * k

def bow():
    """비무대: 단상에 일어선 맹주 앞에서 수백이 한꺼번에 무릎을 꿇는다(결말 B 에서 무진이 보게 될 광경). 등은 bg_endD 의 앉은 뒷모습"""
    from PIL import ImageOps
    s = Image.open(A + 'bg_arena.jpg').convert('RGB'); w, h = s.size; b = F(s.crop((int(.47 * w), int(.12 * h), int(.95 * w), int(.60 * h))).resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, 80, 2)).filter(ImageFilter.GaussianBlur(1.4)))
    b = over(b, np.array([.60, .58, .56], np.float32) * (.86 + .2 * noise(5, (9, .5), (70, .5)))[..., None], ramp(.74, .80, V)[..., None])   # 비무대 바닥을 화면 아래까지 잇는다
    c, a, _ = sprite('ng_smk', .35, (.352, .455), 0, (384, 120)); a = a * (1 - ramp(.72, .74, V))[..., None]; b = b * (1 - .30 * np.exp(-(((U - .352) / .06) ** 2 + ((V - .748) / .012) ** 2)))[..., None]; z = shade(c, a, (.90, .88, .90), 1, .2, .1); z = F(I(z * a).filter(ImageFilter.GaussianBlur(1.7))); a = F(I(a[..., 0]).filter(ImageFilter.GaussianBlur(1.7)))[..., None]; b = b * (1 - a) + (z * .80 + np.array([.46, .47, .52], np.float32) * a * .17)   # 멀리 선 사람: 뒤 건물과 같은 만큼 흐리고 옅게(오려 붙인 것처럼 또렷했다)
    man = grab('bg_endD', (322, 150, 610, 512), SEAT); hatc, hata = grab('bg_gate_hat', (440, 0, 820, 200), HAT, 3); hat_ = Image.fromarray((np.dstack([np.clip(hatc[:400, 40:1060] * 1.35, 0, 1), hata[:400, 40:1060]]) * 255).astype(np.uint8), 'RGBA'); R = np.random.default_rng(17); TI = [(.62, .60, .58), (.44, .40, .40), (.40, .45, .50), (.60, .54, .46), (.36, .40, .50), (.50, .44, .44), (.70, .70, .72)]
    for tall, y, bl, dk in ((.110, .735, .6, .92), (.14, .755, .7, .86), (.19, .785, .9, .80), (.27, .845, 1.6, .68), (.46, 1.04, 3.0, .46)):   # (키, 엉덩이 높이, 흐림, 밝기)
        gap = tall * .46; x = -gap * R.uniform(.1, .8)
        while x < 1 + gap:
            if not (abs(x - .352) < .055 and y < .74):
                z = Image.fromarray((np.dstack([np.clip(man[0], 0, 1), man[1]]) * 255).astype(np.uint8), 'RGBA'); z = ImageOps.mirror(z) if R.random() < .5 else z; hh = tall * H * R.uniform(.95, 1.05); z = z.resize((int(z.size[0] * hh / z.size[1] * R.uniform(1, 1.12)), int(hh)), Image.LANCZOS)
                at = (int(x * W - z.size[0] / 2), int((y + R.normal(0, .004)) * H - z.size[1] * .80)); al = Image.new('L', (W, H), 0); al.paste(z.getchannel('A'), at); cl = Image.new('RGB', (W, H)); cl.paste(z.convert('RGB'), at)
                if R.random() < .22: hw = int(z.size[0] * .62); hz = hat_.resize((hw, int(hat_.size[1] * hw / hat_.size[0])), Image.LANCZOS).rotate(12, Image.BICUBIC, expand=True); hp = (int(x * W - hw * .52), int(at[1] - hz.size[1] * .22)); al.paste(255, (*hp, hp[0] + hz.size[0], hp[1] + hz.size[1]), hz.getchannel('A')); cl.paste(hz.convert('RGB'), hp, hz.getchannel('A'))
                al = F(al)[..., None]; k_ = F(cl) * al; l = k_ @ np.array([.3, .59, .11], np.float32)
                c_ = (.34 + 1.35 * l)[..., None] * np.array(TI[R.integers(7)], np.float32) * dk; top = np.clip(al - np.roll(al, 6, 0), 0, 1); c_ = over(c_, np.array([.98, .92, .88], np.float32), top * .34); fa = F(I(al[..., 0]).filter(ImageFilter.GaussianBlur(bl)))[..., None]; c_ = F(I(c_ * al).filter(ImageFilter.GaussianBlur(bl))) / np.maximum(fa, .03)
                by = (at[1] + z.size[1]) / H; b = b * (1 - .30 * np.exp(-(((U - x) / (tall * .11)) ** 2 + ((V - by + .01) / .014) ** 2)))[..., None]; b = over(b, np.clip(c_, 0, 1), fa)
            x += gap * R.uniform(.86, 1.16)
    def pet(d, ss):
        for i in range(46): x, y, r = R.uniform(0, 1) * W, R.uniform(0, .95) * H, R.uniform(3, 9); t = R.uniform(0, 3); d.polygon([((x + math.cos(t + q) * r * (1 if q_ % 2 else .5)) * ss, (y + math.sin(t + q) * r * (1 if q_ % 2 else .5)) * ss) for q_, q in enumerate(np.linspace(0, 6.283, 5)[:4])], fill=230)
    b = over(b, np.array([.97, .80, .84], np.float32), mask(pet, 1.0) * .85); finish(b, 'arena_bow', .42, .012, 1.0, 1.08)
def angle(name, quad, mul, dark, seed, src='bg_hall', flakes=190, bl=2.6):
    """같은 장소를 비스듬히 잘라 본다: quad = 원본에서 화면 네 귀(왼위·왼아래·오른아래·오른위)가 될 자리. 초점은 앞의 사람에게 있으므로 뒤는 조금 흐리다"""
    s = Image.open(A + src + '.jpg').convert('RGB'); w, h = s.size; s = s.resize((w * 2, h * 2), Image.LANCZOS)
    P = [(x * w * 2, y * h * 2) for x, y in quad]; D = [(0, 0), (0, H), (W, H), (W, 0)]; m = []; v = []
    for (X, Y), (x, y) in zip(D, P): m += [[X, Y, 1, 0, 0, 0, -x * X, -x * Y], [0, 0, 0, X, Y, 1, -y * X, -y * Y]]; v += [x, y]
    b = s.transform((W, H), Image.PERSPECTIVE, tuple(np.linalg.solve(np.array(m, float), np.array(v, float))), Image.BICUBIC).filter(ImageFilter.UnsharpMask(3, 90, 2)).filter(ImageFilter.GaussianBlur(bl))
    b = F(b) * np.array(mul, np.float32); l = b.mean(2, keepdims=True); b = l + (b - l) * 1.12; b = b * (1 - dark(U, V)[..., None]); b = snow(b, seed, flakes, flakes // 16) if flakes else b; finish(b, name, .26, .012, .9 if src == 'bg_hall' else 1, 1.14 if src == 'bg_hall' else 1.05)

HAND = [(330,198),(400,203),(490,208),(560,203),(600,215),(640,245),(690,268),(730,290),(770,316),(800,345),(822,385),(850,430),(870,480),(910,530),(960,545),(1010,590),(1050,615),(1085,650),(1108,690),(1114,740),(1116,790),(1150,810),(1163,900),(1165,1125),(960,935),(880,850),(830,800),(770,780),(700,780),(630,770),(560,735),(500,700),(450,680),(390,660),(330,655),(280,640),(230,625),(190,600),(165,575),(175,553),(155,540),(140,515),(145,485),(160,464),(145,440),(138,410),(150,385),(175,365),(205,343),(178,345),(190,320),(210,285),(250,240),(290,210)]
def oldhand(scale, at, rot=0, stretch=1.0, body=None):
    """늙은 손과 팔뚝(co_ser 에서 호리병을 쥔 손만 떼어 낸다). at: 손등 가운데가 놓일 화면 자리, stretch: 손목 아래를 팔 방향으로 늘이는 배수, body: 늘어난 팔 위에 그림을 얹는 함수(팔 좌표 0~1, -1~1)"""
    import cv2; k = 8; x0, y0, x1, y1 = 320, 420, 540, 620; z = np.asarray(Image.open(C + 'co_ser.webp').convert('RGB').crop((x0, y0, x1, y1))); h, w = (y1 - y0) * k, (x1 - x0) * k
    up = cv2.resize(cv2.resize(z, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4), (w, h), interpolation=cv2.INTER_CUBIC); up = cv2.bilateralFilter(up, 9, 26, 7); g = cv2.GaussianBlur(up, (0, 0), 5).astype(np.float32); up = np.clip(up + (up - g) * .9, 0, 255) / 255
    pts = np.array([[(335 + X / 7 - x0) * k, (430 + Y / 7 - y0) * k] for X, Y in HAND], np.float32); m = cv2.fillPoly(np.zeros((h * 2, w * 2), np.uint8), [(pts * 2).astype(np.int32)], 255); m = cv2.GaussianBlur(cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA), (0, 0), 2.6).astype(np.float32) / 255; m = np.clip((m - .5) * 2.2 + .42, 0, 1)
    # 팔 방향으로 늘이기: 손목(q0)을 지나 u 만큼 간 화면 점은 원본의 u/stretch 에서 가져온다
    q0 = np.array([(335 + 930 / 7 - x0) * k, (430 + 690 / 7 - y0) * k]); d = np.array([.80, .60]); c, sn = math.cos(rot) / scale * k, math.sin(rot) / scale * k; cx, cy = (335 + 520 / 7 - x0) * k, (430 + 440 / 7 - y0) * k
    X, Y = xx - at[0] * W, yy - at[1] * H; sx, sy = X * c + Y * sn + cx, -X * sn + Y * c + cy; u = (sx - q0[0]) * d[0] + (sy - q0[1]) * d[1]; e = np.where(u > 0, u - np.where(u > 0, u, 0) / stretch, 0).astype(np.float32); mx, my = (sx - e * d[0]).astype(np.float32), (sy - e * d[1]).astype(np.float32)
    col = cv2.remap(up.astype(np.float32), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); a = cv2.remap(m, mx, my, cv2.INTER_LINEAR); v = (sx - q0[0]) * -d[1] + (sy - q0[1]) * d[0]; return np.clip(col, 0, 1), np.clip(a, 0, 1)[..., None], u / k, v / k

def sleeve(b, at, scale, rot, tint, seed=0):
    """소매: bg_gate_hand 의 거친 천 소맷부리를 불빛 없이 눈 오는 낮의 빛으로"""
    import cv2; im = cv2.imread(A + 'bg_gate_hand.jpg')[..., ::-1]; im = cv2.resize(im, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255; h, w = im.shape[:2]
    P = np.array([(757,390),(738,402),(724,425),(712,455),(701,480),(694,520),(688,560),(683,585),(685,620),(700,640),(735,655),(770,675),(790,700),(810,713),(840,716),(1290,716),(1290,560),(1222,545),(1180,528),(1120,515),(1080,500),(1062,478),(1040,460),(1000,447),(960,450),(938,440),(925,420),(890,412),(850,398),(825,377),(790,380),(775,380)], np.float32) * 2
    m = cv2.GaussianBlur(cv2.fillPoly(np.zeros((h, w), np.float32), [P.astype(np.int32)], 1), (0, 0), 1.6); l = im @ np.array([.3, .59, .11], np.float32); med = cv2.medianBlur((np.clip(l, 0, 1) * 255).astype(np.uint8), 13).astype(np.float32) / 255; l = np.where(l - med > .06, med, l); l = np.clip((l - .02) * 2.3, 0, 1) ** .82
    c, sn = math.cos(rot) / scale, math.sin(rot) / scale; X, Y = xx - at[0] * W, yy - at[1] * H; mx, my = (X * c + Y * sn + 1440).astype(np.float32), (-X * sn + Y * c + 860).astype(np.float32)
    L = cv2.remap(l, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); a = cv2.remap(m, mx, my, cv2.INTER_LINEAR)[..., None]; sh = F(I(np.roll(np.roll(a[..., 0], 14, 0), -16, 1)).filter(ImageFilter.GaussianBlur(14)))[..., None]; b = b * (1 - .55 * sh)
    return over(b, np.array(tint, np.float32) * (.10 + 1.05 * L)[..., None], a)

def token():
    """뒤집은 패: 병기창 장로의 손이 가짜 흑월패의 뒷면을 보인다. 불로 지진 낙인과 출납 번호"""
    import cv2; b = bg('bg_hall_atleft', (.10, .05, .90, .85), 13, (.84, .88, .96)); tw, th = 620, 850; R = np.random.default_rng(12); g = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q)
    y, x = np.mgrid[0:th, 0:tw].astype(np.float32); rad = 34; ax, ay = np.abs(x - tw / 2) - tw / 2 + rad + 2, np.abs(y - th / 2) - th / 2 + rad + 2; sd = np.hypot(np.maximum(ax, 0), np.maximum(ay, 0)) + np.minimum(np.maximum(ax, ay), 0) - rad; al = np.clip(.5 - sd / 1.6, 0, 1)
    n = cv2.resize(R.random((7, 90)).astype(np.float32), (tw, th), interpolation=cv2.INTER_CUBIC); n2 = cv2.resize(R.random((20, 310)).astype(np.float32), (tw, th), interpolation=cv2.INTER_CUBIC); wv = np.sin(x * .021 + 2.2 * np.sin(y * .0042) + n * 3) * .5 + .5   # 세로 나뭇결
    c = np.array([.205, .150, .120], np.float32) * (.62 + .42 * n + .32 * n2 + .22 * wv)[..., None]
    gold = np.array([.70, .575, .335], np.float32); worn = cv2.resize(R.random((60, 44)).astype(np.float32), (tw, th), interpolation=cv2.INTER_CUBIC)
    for o, wd in ((-46, 9), (-68, 2.6)):   # 금 테두리: 군데군데 벗겨졌다
        ln = np.clip(wd / 2 + .8 - np.abs(sd - o), 0, 1) * np.clip(worn * 2.6 - .35, .12, 1); dk = np.clip(wd / 2 + 2.4 - np.abs(sd - o + 2), 0, 1); c = c * (1 - .5 * dk)[..., None]; c = over(c, gold * (.72 + .5 * n2)[..., None], ln[..., None])
    im = Image.new('L', (tw, th), 0); d = ImageDraw.Draw(im); f = font(118); X0, X1, Y0, Y1 = 142, 478, 128, 540
    d.rectangle([X0, Y0, X1, Y1], outline=255, width=13)
    for i, col in enumerate(('武林盟', '兵器廠')):
        for j, q in enumerate(col): d.text((X1 - 92 - i * 152, Y0 + 82 + j * 126), q, font=f, fill=255, anchor='mm')
    m = np.asarray(im).astype(np.float32) / 255; rg = cv2.resize(R.random((120, 88)).astype(np.float32), (tw, th), interpolation=cv2.INTER_CUBIC); br = np.clip((g(m, 2.4) - .5 + (rg - .5) * .5) * 4 + .5, 0, 1); halo = g(m, 15)   # 지진 자국: 가장자리가 고르지 않고 둘레가 그을었다
    c = c * (1 - .55 * np.clip(halo * 1.5, 0, 1))[..., None]; c = over(c, np.array([.030, .020, .016], np.float32), br[..., None] * .96); hx, hy = np.roll(br, 3, 0) - br, np.roll(br, 3, 1) - br; c = c + (np.clip(-hx - hy, 0, 1) * .34)[..., None] * np.array([1, .82, .62], np.float32)
    im = Image.new('L', (tw, th), 0); d = ImageDraw.Draw(im); f2 = font(60)
    for j, q in enumerate('第七十三'): d.text((250 + (j - 1.5) * 78, 606), q, font=f2, fill=255, anchor='mm')
    m2 = np.asarray(im).astype(np.float32) / 255; c = c * (1 - .5 * g(m2, 5))[..., None]; c = over(c, gold * .92, (np.clip(g(m2, 1) * 1.4 - .1, 0, 1) * np.clip(worn * 2.2 - .1, .3, 1))[..., None])
    for _ in range(46): p0 = R.uniform(0, [tw, th]); an = R.uniform(-.5, .5) + (0 if R.random() < .5 else 1.3); L = R.uniform(14, 90); q = np.zeros((th, tw), np.float32); cv2.line(q, (int(p0[0]), int(p0[1])), (int(p0[0] + math.cos(an) * L), int(p0[1] + math.sin(an) * L)), 1, 1, cv2.LINE_AA); c = c + (g(q, .7) * R.uniform(.05, .22))[..., None]
    bev = np.clip(1 - np.abs(sd + 7) / 7, 0, 1); c = c + (bev * np.where((x - tw / 2) / tw + (y - th / 2) / th < 0, .30, -.10))[..., None] * np.array([.9, .95, 1.05], np.float32); c = c + (np.clip(1 - np.abs((x + y * .55) - 520) / 210, 0, 1) ** 2 * .085)[..., None]   # 모서리 빛과 옻칠의 윤기
    rot = -.075; k = .94; co, si = math.cos(rot) * k, math.sin(rot) * k; cx, cy = .43 * W, .435 * H; M = np.array([[co, -si, cx - co * tw / 2 + si * th / 2], [si, co, cy - si * tw / 2 - co * th / 2]], np.float32); put = lambda q, dx=0, dy=0: cv2.warpAffine(q, M + np.array([[0, 0, dx], [0, 0, dy]], np.float32), (W, H), flags=cv2.INTER_AREA)
    ta = put(al.astype(np.float32)); side = np.maximum.reduce([put(al.astype(np.float32), -i, i * .5) for i in range(0, 20, 3)]); b = over(b, np.array([.07, .052, .046], np.float32), side[..., None]); b = over(b, put(c) / np.maximum(ta, .02)[..., None], ta[..., None])
    # 손가락은 앞, 엄지는 옆: 그림자까지
    hc, ha, _, _ = oldhand(4.9, (.590, .765), .10, 1.5); hs = g(np.roll(np.roll(ha[..., 0], 16, 0), -10, 1), 16)[..., None]; b = b * (1 - .62 * hs * side[..., None]); hc = shade(hc, ha, (.93, .955, 1.0), -1, .30, .16); b = over(b, hc, ha)
    b = sleeve(b, (.745, .960), .98, .16, (.52, .50, .50)); rim = np.clip(ha - np.roll(ha, 5, 0), 0, 1); b = b + rim * .10; b = snow(b, 61, 130, 12); finish(b, 'hall_token', .46, .012, 1.0, 1.08)

def split():
    """갈라진 단상: bg_hall_atsteps 의 계단과 단을 위에서 아래로 쪼개고, 옥좌를 기울인다"""
    import cv2; g = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q); b = F(Image.open(A + 'bg_hall_atsteps.jpg').convert('RGB').resize((W, H), Image.LANCZOS)); b = b + (b - F(I(b).filter(ImageFilter.GaussianBlur(4)))) * .7; R = np.random.default_rng(17); UP = 216
    sy = np.where(yy < 1068 - UP, yy + UP, 907 + (yy - (1068 - UP)) / 1.42); sx = np.where(yy < 1068 - UP, xx, 960 + (xx - 960) / 1.12); b = cv2.remap(b, sx.astype(np.float32), np.minimum(sy, 1066).astype(np.float32), cv2.INTER_CUBIC); b = b * (1 - .22 * ramp(800, 1080, yy))[..., None]
    # 옥좌: 기울여 다시 앉힌다. 빈자리는 양옆 벽으로 메운다
    x0, x1, y0, y1 = 770, 1150, 515 - UP, 762 - UP; seat = b[y0:y1, x0:x1].copy(); p = np.array([(20,140),(75,120),(78,50),(100,34),(150,30),(190,12),(228,30),(280,34),(302,50),(305,120),(362,140),(366,190),(350,205),(362,232),(22,232),(30,205),(14,190)], np.int32); sm = g(cv2.fillPoly(np.zeros(seat.shape[:2], np.float32), [p], 1), 1.6)
    wall = cv2.inpaint((np.clip(b[y0-20:y1, x0-20:x1+20], 0, 1) * 255).astype(np.uint8), cv2.dilate(cv2.copyMakeBorder((sm > .02).astype(np.uint8), 20, 0, 20, 20, cv2.BORDER_CONSTANT), np.ones((9, 9), np.uint8)), 12, cv2.INPAINT_TELEA).astype(np.float32) / 255; b[y0-20:y1, x0-20:x1+20] = wall
    # 금: 단 위에서 계단 끝까지. s = 금에서 떨어진 가로 거리(왼쪽 -, 오른쪽 +)
    ys = np.linspace(534, 1090, 18); xs = 985 + np.cumsum(R.normal(0, 24, 18)) - np.linspace(0, 90, 18); xs[0] = 985; cx = np.interp(yy[:, 0], ys, xs) + np.interp(yy[:, 0], np.linspace(524, 1090, 110), R.normal(0, 5, 110)); GY, GW = [526, 544, 660, 850, 1080], [0, 15, 27, 44, 70]; gap = np.interp(yy[:, 0], GY, GW); s = xx - cx[:, None]; zone = ramp(522, 536, yy)
    sg = np.sign(s); fall = np.exp(-np.abs(s) / 430) * zone; mx = xx - sg * gap[:, None] * np.exp(-np.abs(s) / 520); my = yy - np.where(s < 0, 1, .55) * 22 * fall - .040 * np.abs(s) * np.exp(-np.abs(s) / 260) * 0   # 양쪽이 벌어지며 안쪽으로 내려앉는다
    inside = (np.abs(s) < gap[:, None]) * zone; o = cv2.remap(b, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    dep = np.clip(1 - np.abs(s) / np.maximum(gap[:, None], 1), 0, 1); n = noise(77, (60, .5), (160, .5)); rock = np.array([.105, .112, .135], np.float32) * (.45 + 1.1 * n)[..., None] * (1 - .85 * dep ** .6)[..., None]; m = g(inside, .9)[..., None]; o = over(o, rock, m)
    lip = np.clip(1 - np.abs(np.abs(s) - gap[:, None] - 2.5) / 3.2, 0, 1) * zone; o = o + (lip * (.10 + .34 * n))[..., None] * np.array([.86, .92, 1.0], np.float32); o = o * (1 - .34 * np.exp(-np.maximum(np.abs(s) - gap[:, None], 0) / 26) * zone)[..., None]   # 깨진 모서리에는 빛, 둘레에는 그늘
    # 곁가지 금과 튀어나온 돌조각
    im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im)
    for i in range(13):
        q = R.uniform(550, 960); px, sd = float(np.interp(q, yy[:, 0], cx)), 1 if i % 2 else -1; px += sd * float(np.interp(q, GY, GW)); w = R.uniform(2.2, 5.5)
        for _ in range(R.integers(4, 10)): nx, ny = px + sd * R.uniform(18, 58), q + R.normal(5, 15); d.line([px, q, nx, ny], fill=235, width=max(1, int(w))); px, q, w = nx, ny, w * .80
    cr = np.asarray(im).astype(np.float32) / 255; o = over(o, np.array([.05, .055, .07], np.float32), (g(cr, .8) * zone * .92)[..., None]); o = o + (np.clip(np.roll(g(cr, .8), 3, 0) - g(cr, .8), 0, 1) * zone * .30)[..., None]
    for i in range(46):
        q = 556 + 460 * R.random() ** .7; sz = R.uniform(5, 13) * (q / 700) ** 1.6; px = float(np.interp(q, yy[:, 0], cx)) + R.choice([-1, 1]) * (float(np.interp(q, GY, GW)) + abs(R.normal(0, 95))); an = np.sort(R.uniform(0, 6.283, 6)); pl = np.array([(px + math.cos(z) * sz * R.uniform(.7, 1.15), q + math.sin(z) * sz * .62) for z in an], np.float32); z = np.zeros((H, W), np.float32); cv2.fillPoly(z, [(pl * 8).astype(np.int32)], 1, cv2.LINE_AA, 3)
        o = o * (1 - .42 * g(np.roll(np.roll(z, int(sz * .5), 0), 3, 1), sz * .35))[..., None]; o = over(o, np.array([.27, .285, .33], np.float32) * (.75 + .6 * np.clip((q - yy) / sz + .3, 0, 1))[..., None], z[..., None])
    # 기운 옥좌와 피어오르는 돌먼지
    rot = -.085; co, si = math.cos(rot), math.sin(rot); M = np.array([[co, -si, 960 + 8 - co * 190 + si * 232], [si, co, 550 - si * 190 - co * 232]], np.float32); sa = np.clip(cv2.warpAffine(sm, M, (W, H), flags=cv2.INTER_CUBIC), 0, 1)[..., None]; sc = cv2.warpAffine(seat, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); o = o * (1 - .35 * g(np.roll(sa[..., 0], 8, 0), 9))[..., None]; o = over(o, np.clip(sc, 0, 1), sa)
    n = noise(23, (5, .5), (12, .3), (34, .2)); o = over(o, np.array([.70, .74, .82], np.float32), (np.exp(-np.abs(s) / 330) * ramp(380, 600, yy) * (1 - .5 * ramp(760, 1000, yy)) * np.clip(n * 1.9 - .55, 0, 1) * .62)[..., None]); o = snow(o, 19, 60, 6); finish(o, 'hall_atsplit', .2, .010, 1.0, 1.05)

def tattoo():
    """걷어 올린 소매: 팔뚝에 새긴 맹의 먹글씨. 팔 년 숨겨 온 이름"""
    import cv2; g = lambda z, q: cv2.GaussianBlur(z.astype(np.float32), (0, 0), q); b = bg('bg_hall_atright', (.05, .05, .85, .85), 15, (.80, .85, .94)); c, a, P = sprite('co_ser', 2.5, (.155, .36), -.03, (330, 200)); c = shade(c, a, (.80, .85, .95), 1, .4, .3); q = 7
    pa = g(a[..., 0], q)[..., None]; b = b * (1 - pa) + g(c * a, q); hc, ha, u, v = oldhand(4.7, (.395, .36), -.27, 3.3); hc = shade(hc, ha, (.95, .97, 1.0), 1, .22, .10)
    # 팔 좌표(u: 손목에서 팔꿈치, v: 폭)에 붓글씨를 새긴다. 살결을 따라 옅게 번지고 바랬다
    tx, ty = 1500, 420; im = Image.new('L', (tx, ty), 0); d = ImageDraw.Draw(im); f = font(250)
    for j, z in enumerate('四大劍豪'): t = Image.new('L', (300, 300), 0); ImageDraw.Draw(t).text((150, 150), z, font=f, fill=255, anchor='mm'); im.paste(t.rotate(90), (60 + j * 330, 60))
    U0, U1, V0 = 8.0, 110.0, 17.5; mx = ((u - U0) / (U1 - U0) * tx).astype(np.float32); my = ((v + 1.2 - .035 * np.maximum(u - U0, 0)) / (2 * V0) * ty + ty / 2).astype(np.float32); ink = cv2.remap(np.asarray(im).astype(np.float32) / 255, mx, my, cv2.INTER_LINEAR); n = noise(71, (26, .6), (110, .4)); ink = np.clip(g(ink, 1.5) * 1.15 - .05, 0, 1) * (.70 + .38 * n) + .16 * g(ink, 9)
    hc = over(hc, np.array([.085, .115, .150], np.float32) + hc * .16, (np.clip(ink, 0, .93))[..., None]); hs = g(np.roll(np.roll(ha[..., 0], 34, 0), 8, 1), 24)[..., None]; b = b * (1 - .45 * hs); b = over(b, hc, ha); rim = np.clip(ha - np.roll(ha, 6, 0), 0, 1); b = b + rim * .12
    b = sleeve(b, (.835, .665), 1.05, -.13, (.62, .50, .43)); b = snow(b, 62, 130, 12); finish(b, 'hall_tattoo', .46, .012, 1.0, 1.08)


if __name__ == '__main__':
    J = {'hall_token': token, 'hall_tattoo': tattoo, 'hall_crowd': lambda: walk(True), 'hall_atsplit': split, 'hall_neck': lambda: lone('hall_neck', 'neck'), 'hall_wept': lambda: lone('hall_wept', 'wept'), 'hall_ink': lambda: lone('hall_ink', 'ink'), 'hall_slay': slay, 'hall_read': read, 'hall_names': names, 'hall_walk': walk, 'hall_pour': pour, 'hall_sword': sword, 'hall_lean': lean, 'ruins_stone': stone, 'ruins_both': both, 'hall_dart': dart, 'hall_needle': needle, 'hall_barhold': barhold, 'hall_drawn': drawn, 'valley_hat': hat, 'hall_two': two, 'hall_dropped': dropped, 'luoyang_atsnow': westgate, 'arena_cup': cup, 'arena_bow': bow, 'hall_knelt': knelt, 'ruins_grave': grave, 'guest': guest, 'chamber': room, 'hall_atleft': lambda: angle('hall_atleft', [(.0, .10), (.0, .60), (.60, .74), (.60, .0)], (1.10, 1.11, 1.13), lambda u, v: .34 * ramp(.35, 1, u) * (1 - v * .5), 11),
         'hall_atright': lambda: angle('hall_atright', [(.42, .0), (.42, .76), (1, .62), (1, .12)], (1.06, 1.08, 1.12), lambda u, v: .40 * ramp(.6, 0, u) * (1 - v * .4), 12),
         'hall_atsteps': lambda: angle('hall_atsteps', [(.26, .14), (.35, .66), (.65, .66), (.74, .14)], (1.14, 1.14, 1.16), lambda u, v: .30 * ramp(.4, 0, v), 13),
         'arena_atdrum': lambda: angle('arena_atdrum', [(.50, .0), (.50, .66), (.94, .56), (.94, .10)], (1.03, 1.02, 1.0), lambda u, v: .16 * ramp(.6, 1, v), 14, 'bg_arena', 0),
         'valley_athouse': lambda: angle('valley_athouse', [(.44, .26), (.44, .84), (.97, .92), (.97, .34)], (1.02, 1.02, 1.04), lambda u, v: .20 * ramp(.6, 1, v), 15, 'bg_valley', 150),
         'bamboo_atdeep': lambda: angle('bamboo_atdeep', [(.0, .12), (.0, .72), (.56, .80), (.56, .06)], (1.10, 1.12, 1.14), lambda u, v: .22 * ramp(.5, 1, v), 16, 'bg_bamboo', 0)}
    for k in sys.argv[1:] or J: J[k]()
