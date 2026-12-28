#!/usr/bin/env python3
"""백리현의 등을 옷으로 되돌린다(한 번 쓰는 도구): python3 tools/bh_back.py [--try 폴더]
모델은 긴 머리와 등판이 한 덩어리로 붙어 있었다. 허리 뒤판은 머리카락으로 묶여 머리와 함께 흔들리며 검은 덩어리로 딸려 나왔고, 윗등은 옷 면이 아예 없어 머리가 들리면 뚫렸다.
둘레의 옷 면으로 등의 높이를 풀어(라플라스) 옷에 속한 정점을 가려내 몸의 무게를 돌려주고, 빈 윗등에는 같은 높이의 새 천을 댄다. 머리와 옷을 잇던 면은 끊는다.
색은 텍스처의 빈칸에 세로 띠(옆구리 옷의 높이별 색: 허리띠·금줄이 이어진다)를 칠해 쓰고, 치마 뒤에 묻은 머리 자국은 지운다."""
import base64, json, os, sys
import cv2, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt as edt, map_coordinates
from scipy.spatial import cKDTree
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); SRC = R + '/battle-src/b3d_src/bh.json'; TEX = R + '/b3d/bh.webp'


def load(p):
    d = json.load(open(p)); g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t).copy(); mn, mx = np.array(d['min']), np.array(d['max'])
    return d, dict(P=g('<u2', 'pos').reshape(-1, 3) / 65535 * (mx - mn) + mn, UV=g('<u2', 'uv').reshape(-1, 2) / 65535, JO=g('u1', 'jo').reshape(-1, 4), WE=g('u1', 'we').reshape(-1, 4), N=g('i1', 'nor').reshape(-1, 3) / 127., CL=g('u1', 'cloth').reshape(-1, 3), I=g('<u4' if d['idx32'] else '<u2', 'idx').reshape(-1, 3).astype(np.int64))


def save(p, d, m):
    b = lambda z: base64.b64encode(z.tobytes()).decode(); u = np.unique(m['I']); mp = np.full(len(m['P']), -1); mp[u] = np.arange(len(u)); P, UV, JO, WE, N, CL = [m[k][u] for k in ('P', 'UV', 'JO', 'WE', 'N', 'CL')]; I = mp[m['I']]; assert len(P) < 65536
    mn, mx = np.minimum(P.min(0), d['min']), np.maximum(P.max(0), d['max']); d.update(n=len(P), tris=len(I), min=mn.tolist(), max=mx.tolist(), pos=b(np.round((P - mn) / (mx - mn) * 65535).astype('<u2')), nor=b(np.round(N.clip(-1, 1) * 127).astype('i1')), uv=b(np.round(UV.clip(0, 1) * 65535).astype('<u2')), jo=b(JO.astype('u1')), we=b(WE.astype('u1')), cloth=b(CL.astype('u1')), idx=b(I.astype('<u4' if d['idx32'] else '<u2')))
    json.dump(d, open(p, 'w')); print('정점', len(P), '면', len(I))


def freecell(uv, idx, size, w, h):
    im = Image.new('L', (size, size)); dr = ImageDraw.Draw(im); q = uv * size
    for t in idx: dr.polygon([tuple(q[i]) for i in t], fill=255, outline=255)
    a = (np.asarray(im) > 0).astype(np.int32); c = np.pad(a.cumsum(0).cumsum(1), ((1, 0), (1, 0))); w += 8; h += 8; s = c[h:, w:] - c[:-h, w:] - c[h:, :-w] + c[:-h, :-w]; y, x = np.unravel_index(s.argmin(), s.shape); print('빈칸', x, y, '겹침', s.min()); assert s.min() == 0; return x + 4, y + 4


def main(oj, ot):
    d, m = load(SRC); assert not d.get('backFixed'), '이미 고쳤다'; T = np.asarray(Image.open(TEX).convert('RGB')).copy(); th = T.shape[0]; P, N, CL, F, UV = m['P'], m['N'], m['CL'], m['I'], m['UV']; nm = d['names']; hair = CL[:, 1] > 4; head = ((m['JO'] == nm.index('Head')) * m['WE'].astype(int)).sum(1) / 255
    col = T[np.clip((UV[:, 1] * th).astype(int), 0, th - 1), np.clip((UV[:, 0] * th).astype(int), 0, th - 1)].astype(float); lum = col.mean(1)
    # ── 등의 높이 z(x, y): 아는 옷 면을 격자에 칠하고 빈 데를 푼다 ──
    g = .002; X0, X1, Y0, Y1 = -.17, .17, .44, .86; nx, ny = round((X1 - X0) / g), round((Y1 - Y0) / g); H = np.full((ny, nx), np.nan); k = ~hair & (N[:, 2] < -.15) & (P[:, 2] < .005) & (np.abs(P[:, 0]) < .17) & (P[:, 1] > Y0) & (P[:, 1] < .84) & (head < .3)
    for t in F[k[F].all(1)]:
        a = (P[t, :2] - [X0, Y0]) / g; z = P[t, 2]; M = np.array([a[1] - a[0], a[2] - a[0]]).T; dt = np.linalg.det(M)
        if abs(dt) < 1e-9: continue
        x0, y0 = np.maximum(np.floor(a.min(0)).astype(int), 0); x1, y1 = np.minimum(np.ceil(a.max(0)).astype(int), [nx - 1, ny - 1]); yy, xx = np.mgrid[y0:y1 + 1, x0:x1 + 1]
        if not xx.size: continue
        u = ((xx - a[0, 0]) * M[1, 1] - (yy - a[0, 1]) * M[0, 1]) / dt; v = ((yy - a[0, 1]) * M[0, 0] - (xx - a[0, 0]) * M[1, 0]) / dt; ok = (u > -.1) & (v > -.1) & (u + v < 1.1); q = z[0] + u * (z[1] - z[0]) + v * (z[2] - z[0]); S = H[y0:y1 + 1, x0:x1 + 1]; S[ok] = np.fmin(S[ok], q[ok])
    kn = ~np.isnan(H); Z = np.where(kn, H, 0.); ii = edt(~kn, return_distances=False, return_indices=True); Zi = Z[tuple(ii)]
    for _ in range(7000): A = np.pad(Zi, 1, mode='edge'); Zi = np.where(kn, Z, (A[1:-1, :-2] + A[1:-1, 2:] + A[:-2, 1:-1] + A[2:, 1:-1]) / 4)
    Zs = cv2.GaussianBlur(Zi.astype(np.float32), (0, 0), 2.5); at = lambda Q, x, y: map_coordinates(Q, [(np.atleast_1d(y) - Y0) / g, (np.atleast_1d(x) - X0) / g], order=1, mode='nearest')
    dz = P[:, 2] - at(Zi, P[:, 0], P[:, 1]); rb = hair & (np.abs(P[:, 0]) < .165) & (P[:, 1] > .45) & (P[:, 1] < .835) & (N[:, 2] < .35) & (np.abs(dz) < .011)
    lt = (CL[:, 1] > 0) & (lum > 92); rb |= lt & (P[:, 1] > .60) & (P[:, 1] < .832) & (np.abs(dz) < .028) | lt & (P[:, 1] >= .80) & (P[:, 1] < .852); CL[lt & (P[:, 1] >= .852), 1] = 0; lt &= ~rb; faint = (CL[:, 1] > 0) & ~hair & ~rb & (head < .5); hair2 = hair & ~rb   # 밝은 정점은 머리가 아니다. 희미하게 남은 머리 무게(셰이더는 .002 부터 머리로 본다)도 지운다
    robe = ~hair & ~rb & (head < .3); wr = robe & (P[:, 2] < .03) & (P[:, 1] > .4) & (P[:, 1] < .85) & (np.abs(P[:, 0]) < .2); tree = cKDTree(P[wr] * [1, 1, .5]); wi = np.where(wr)[0]
    def skin(q, n=24):   # 가까운 옷 정점들의 무게를 거리로 섞는다
        D, J = tree.query(q * [1, 1, .5], n); w = 1 / (D + .006) ** 2; B = np.zeros((len(q), len(nm)))
        for c in range(n):
            for s in range(4): np.add.at(B, (np.arange(len(q)), m['JO'][wi[J[:, c]], s]), w[:, c] * m['WE'][wi[J[:, c]], s])
        o = np.argsort(-B, 1)[:, :4]; v = np.take_along_axis(B, o, 1); v = v / v.sum(1, keepdims=True); e = np.round(v * 255).astype(int); e[:, 0] += 255 - e.sum(1); return o.astype(np.uint8), e.clip(0, 255).astype(np.uint8)
    q = rb & (head > .05) | rb & hair; m['JO'][q], m['WE'][q] = skin(P[q]); CL[rb | faint, 1] = 0; print('희미한 무게', faint.sum())
    # 머리카락인데 색이 밝은 정점(머리끝, 목덜미): 가까운 검은 머리의 한 점을 보게 한다
    dk = hair2 & (lum < 70); KT = cKDTree(P[dk]); ki = np.where(dk)[0]; lt3 = (lt & hair2)[F].any(1) & hair2[F].all(1); LF = np.where(lt3)[0]; print('머리색으로 되돌린 면', len(LF))
    # ── 머리와 옷을 잇던 면을 끊는다 ──
    body = robe & (P[:, 1] < .835) | rb; mix = hair2[F].any(1) & body[F].any(1); sliver = hair2 & (P[:, 0] > .010) & (P[:, 0] < .055) & (P[:, 1] > .815) & (P[:, 1] < .860) & (P[:, 2] > -.012); print('깃을 뚫는 조각', sliver.sum()); mix |= sliver[F].any(1); print('옷으로 되돌린 정점', rb.sum(), '끊은 면', mix.sum()); lt3 = lt3[~mix]; F = F[~mix]
    # ── 뜯긴 가장자리를 등에 눕힌다: 머리 쪽으로 말려 올라가 있었다 ──
    P16 = np.round(P * 2e4).astype(np.int64); wid = np.unique(P16, axis=0, return_inverse=True)[1].ravel(); E = np.sort(np.concatenate([wid[F[:, [0, 1]]], wid[F[:, [1, 2]]], wid[F[:, [2, 0]]]]), 1); u, ct = np.unique(E, axis=0, return_counts=True); lip = np.zeros(wid.max() + 1); lip[u[ct == 1].ravel()] = 1
    for w in (.66, .33): s = lip[E].max(1) * w; np.maximum.at(lip, E[:, 0], s); np.maximum.at(lip, E[:, 1], s)
    lay = (robe | rb) & (P[:, 2] < .0) & (np.abs(P[:, 0]) < .125) & (P[:, 1] > .695) & (P[:, 1] < .83); k = np.where(lay, np.maximum(lip[wid], rb * 1.), 0); zt = at(Zs, P[:, 0], P[:, 1]) - .0004; P[:, 2] += k * np.clip(zt - P[:, 2], -.02, .02); gn = np.stack([(at(Zs, P[:, 0] + .004, P[:, 1]) - at(Zs, P[:, 0] - .004, P[:, 1])) / .008, (at(Zs, P[:, 0], P[:, 1] + .004) - at(Zs, P[:, 0], P[:, 1] - .004)) / .008, -np.ones(len(P))], 1); gn /= np.linalg.norm(gn, axis=1, keepdims=True); N[:] = N * (1 - k[:, None]) + gn * k[:, None]; print('눕힌 정점', (k > .3).sum())
    # ── 세로 색 띠: 가로 = 주름의 밝기, 세로 = 높이 ──
    cw, ch = 30, 300; cx, cy = freecell(UV, F, th, cw, ch); ys = np.linspace(.835, .455, ch - 8); side = robe & (N[:, 2] < .3) & (np.abs(P[:, 0]) > .05) & (np.abs(P[:, 0]) < .125) & (P[:, 2] < .01) & (lum > 60); prof = []
    for y in ys:   # 옆구리 옷에서 같은 높이의 텍스처를 직접 읽는다
        f = F[(side[F].all(1)) & (P[F][:, :, 1].min(1) <= y) & (P[F][:, :, 1].max(1) >= y)]; c = []
        for t in f[:400]:
            for a, b in ((0, 1), (1, 2), (2, 0)):
                ya, yb = P[t[a], 1], P[t[b], 1]
                if (ya - y) * (yb - y) <= 0 and ya != yb: s = (y - ya) / (yb - ya); u = UV[t[a]] + (UV[t[b]] - UV[t[a]]) * s; c.append(T[min(th - 1, int(u[1] * th)), min(th - 1, int(u[0] * th))])
        prof.append(np.median(c, 0) if len(c) > 3 else [np.nan] * 3)
    prof = np.array(prof, float); ok = ~np.isnan(prof[:, 0]); prof = np.stack([np.interp(np.arange(len(ys)), np.where(ok)[0], prof[ok, i]) for i in range(3)], 1); white = np.array([243, 240, 237.]); gold = np.array([184, 138, 58.]); dark = np.array([72, 66, 58.])
    for a, b, q in ((.9, .6590, white), (.6590, .6575, gold), (.6575, .6497, dark), (.6497, .6474, gold), (.6474, .6446, dark), (.6446, .6420, gold), (.6420, .6305, white), (.6245, .3, white)): prof[(ys <= a) & (ys > b)] = q   # 허리띠의 줄은 앞쪽 무늬를 보고 또렷하게 정한다. 치마 허리의 금줄 하나만 읽은 값을 쓴다
    tone = np.clip((np.arange(cw) - 4) / (cw - 9), 0, 1)[None, :, None]; cell = np.concatenate([prof[:1].repeat(4, 0), prof, prof[-1:].repeat(4, 0)])[:, None] * (.76 + .24 * tone); T[cy:cy + ch, cx:cx + cw] = cell.clip(0, 255).round(); uvat = lambda y, t: np.stack([cx + 4 + (cw - 9) * np.clip(t, 0, 1), cy + 4 + (ch - 9) * np.clip((.835 - y) / .38, 0, 1)], 1) / th
    # 되돌린 정점이 든 면은 띠를 보게 새 정점으로 바꾼다
    pt = (rb & (lum <= 92))[F].any(1); old = np.unique(F[pt]); base = len(P); mp = {o: base + i for i, o in enumerate(old)}; F[pt] = np.vectorize(mp.get)(F[pt]); add = {q: [m[q][old]] for q in ('P', 'JO', 'WE', 'N', 'CL')}; add['UV'] = [uvat(P[old, 1], .80 + .12 * np.clip(-N[old, 2], 0, 1))]
    lo = np.unique(F[lt3]) if lt3.any() else np.zeros(0, int); lo = lo[lo < base]; b2 = base + len(old); mp = {o: b2 + i for i, o in enumerate(lo)}; F[lt3] = np.vectorize(lambda v: mp.get(v, v))(F[lt3])
    for q in ('P', 'JO', 'WE', 'N', 'CL'): add[q].append(m[q][lo])
    ref = ki[KT.query(P[F[lt3]].mean(1) if 0 else P[lo])[1]]; one = ki[np.argsort(np.abs(P[dk, 1] - .7))[0]]; add['UV'].append(np.repeat(UV[one][None], len(lo), 0)); old = np.concatenate([old, lo])
    # ── 윗등에 댈 천 ──
    st = .0042; xs = np.arange(-.118, .1181, st); yv = np.arange(.700, .8485, st); GX, GY = np.meshgrid(xs, yv); z = at(Zs, GX.ravel(), GY.ravel()); fold = .0016 * np.sin(GX.ravel() * 95 + 4 * np.sin(GY.ravel() * 30)) * np.clip((.80 - GY.ravel()) / .08, 0, 1) * np.clip(1 - np.abs(GX.ravel()) / .11, 0, 1); q = np.stack([GX.ravel(), GY.ravel(), z + .0012 + fold], 1); r, c = GX.shape
    # 목둘레와 어깨 밖으로 나가는 자리는 뺀다: 옷 면이 있거나(가까운 옷 정점) 그 사이에 든 자리만
    J = np.arange(r * c).reshape(r, c); Q = np.concatenate([np.stack([J[:-1, :-1], J[1:, :-1], J[:-1, 1:]], -1).reshape(-1, 3), np.stack([J[:-1, 1:], J[1:, :-1], J[1:, 1:]], -1).reshape(-1, 3)]); ax = np.abs(GX.ravel()); inside = (GY.ravel() < np.interp(ax, [0, .040, .058, .085, .12], [.846, .845, .839, .829, .814])) & (ax < np.interp(GY.ravel(), [.70, .735, .748, .766], [.080, .084, .096, .118])); Q = Q[inside[Q].all(1)]
    dx = (at(Zs, q[:, 0] + .004, q[:, 1]) - at(Zs, q[:, 0] - .004, q[:, 1])) / .008 + np.gradient(fold.reshape(r, c), st, axis=1).ravel(); dy = (at(Zs, q[:, 0], q[:, 1] + .004) - at(Zs, q[:, 0], q[:, 1] - .004)) / .008; n = np.stack([dx, dy, -np.ones(len(q))], 1); n /= np.linalg.norm(n, axis=1, keepdims=True)
    fn = np.cross(q[Q[:, 1]] - q[Q[:, 0]], q[Q[:, 2]] - q[Q[:, 0]]); Q = Q[:, ::-1] if (fn * n[Q[:, 0]]).sum() < 0 else Q; jo, we = skin(q); o2 = base + len(old); F = np.concatenate([F, Q + o2]); print('새 등판', len(Q), '면')
    for key, v in dict(P=q, JO=jo, WE=we, N=n, CL=np.zeros((len(q), 3), np.uint8), UV=uvat(np.full(len(q), .78), .86 + 90 * fold)).items(): add[key].append(v)
    for key in ('P', 'JO', 'WE', 'N', 'CL', 'UV'): m[key] = np.concatenate([m[key]] + add[key])
    m['I'] = F
    # ── 옷 뒤에 묻은 머리 자국(어둡고 물기 없는 색)을 지운다 ──
    Pn = m['P']; back = np.zeros(len(Pn), bool); back[:base] = robe & (N[:, 2] < .1) & (np.abs(P[:, 0]) < .12) & (P[:, 1] > .40) & (((P[:, 1] < .630)) | ((P[:, 1] > .70) & (P[:, 1] < .82))) | robe & (N[:, 2] >= .1) & (np.abs(P[:, 0]) < .13) & (P[:, 1] > .70) & (P[:, 1] < .85); im = Image.new('L', (th, th)); dr = ImageDraw.Draw(im)
    for t in F[back[F].all(1)]: dr.polygon([tuple(x) for x in m['UV'][t] * th], fill=255, outline=255)
    f = T.astype(np.int32); L = f.mean(2).astype(np.uint8); mask = (np.asarray(im) > 0) & ((L < 168) | (cv2.medianBlur(L, 61).astype(int) - L > 9)) & (f.max(2) - f.min(2) < 42); mask = cv2.dilate(mask.astype(np.uint8), np.ones((9, 9), np.uint8)) & (np.asarray(im) > 0); print('지운 자국', mask.sum(), '화소'); T = cv2.inpaint(T, mask.astype(np.uint8), 5, cv2.INPAINT_TELEA)
    d['backFixed'] = 1; save(oj, d, m); Image.fromarray(T).save(ot, quality=int(os.environ.get('Q', 89)), method=6); print(os.path.getsize(ot) // 1024, 'KB')


if __name__ == '__main__':
    if '--try' in sys.argv: q = sys.argv[-1]; os.makedirs(q, exist_ok=True); main(q + '/bh.json', q + '/bh.webp')
    else: main(SRC, TEX)
