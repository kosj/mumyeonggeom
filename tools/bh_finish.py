#!/usr/bin/env python3
"""백리현의 마감(한 번 쓰는 도구, bh_back.py·hand_sculpt.py 다음): python3 tools/bh_finish.py [--try 폴더]
1. 등판: 단색으로 댄 천의 색을 둘레 옷의 색에서 풀어(라플라스) 이음매가 이어지게 한다. 뒤쪽 허리띠의 줄은 옆구리까지 두른다
2. 소매: 찢긴 양쪽이 다른 뼈를 따라 벌어지지 않게, 가까이 있는 정점끼리 무게와 늘어지는 정도를 고르게 한다. 떨어져 나온 작은 조각은 지운다
3. 머리끝: 옆으로 구겨진 끝을 잘라 가늘게 모으고, 끝이 뾰족한 가닥을 새로 단다
4. 옷에 묻은 잔 얼룩(어둡고 물기 없는 점과 금)을 지운다"""
import json, os, sys
import cv2, numpy as np
from PIL import Image, ImageDraw
from scipy.spatial import cKDTree
import scipy.sparse as sp, scipy.sparse.csgraph as cg
from scipy.ndimage import distance_transform_edt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bh_back import load, save, freecell, SRC, TEX
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9); ss = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); rng = np.random.default_rng(4)


def main(oj, ot):
    d, m = load(SRC); assert d.get('backFixed') and 'grip' in d and not d.get('finished'), '순서가 다르거나 이미 했다'
    T = np.asarray(Image.open(TEX).convert('RGB')).copy(); th = T.shape[0]; P, N, CL, F, UV, JO, WE = [m[k] for k in ('P', 'N', 'CL', 'I', 'UV', 'JO', 'WE')]; nm = d['names']; W = np.zeros((len(P), len(nm)), np.float32); [np.add.at(W, (np.arange(len(P)), JO[:, k]), WE[:, k] / 255) for k in range(4)]
    samp = lambda uv: T[np.clip((uv[:, 1] * th).astype(int), 0, th - 1), np.clip((uv[:, 0] * th).astype(int), 0, th - 1)].astype(float); col = samp(UV); lum = col.mean(1); hair = CL[:, 1] > 4; hx = d['handUV']; hand = (UV[:, 0] > hx[0]) & (UV[:, 0] < hx[2]) & (UV[:, 1] > hx[1]) & (UV[:, 1] < hx[3]); robe = ~hair & ~hand & (W[:, nm.index('Head')] < .3)
    # ── 2. 소매 ──
    sl = robe & (np.abs(P[:, 0]) > .095) & (np.abs(P[:, 0]) < .385) & (P[:, 1] > .58) & (P[:, 1] < .83); i = np.where(sl)[0]; Q = P[i]; tr = cKDTree(Q); z = CL[i, 2].astype(np.float32); w = W[i].copy()
    for rad in (.013, .011, .009, .009):
        M = tr.sparse_distance_matrix(tr, rad, output_type='coo_matrix').tocsr(); M.data = np.exp(-(M.data / (rad * .55)) ** 2); M = M + sp.eye(len(i)); M = sp.diags(1 / np.asarray(M.sum(1)).ravel()) @ M; w = M @ w; z = M @ z
    edge = np.minimum(ss(.095, .125, np.abs(Q[:, 0])), 1 - ss(.360, .385, np.abs(Q[:, 0]))); W[i] = W[i] * (1 - edge[:, None]) + w * edge[:, None]; CL[i, 2] = np.round(CL[i, 2] * (1 - edge) + z * edge)
    o = np.argsort(-W, 1)[:, :4]; v = np.take_along_axis(W, o, 1); v /= v.sum(1, keepdims=True); e = np.round(v * 255).astype(int); e[:, 0] += 255 - e.sum(1); ch = np.zeros(len(P), bool); ch[i] = True; JO[ch] = o[ch]; WE[ch] = e[ch].clip(0, 255)
    wid = np.unique(np.round(P * 2e4).astype(np.int64), axis=0, return_inverse=True)[1].ravel()
    def comps(F): E = np.concatenate([F[:, :2], F[:, 1:]]); A = sp.coo_matrix((np.ones(len(E)), (wid[E[:, 0]], wid[E[:, 1]])), shape=(wid.max() + 1,) * 2); return cg.connected_components(A, directed=False)[1]
    c = comps(F)[wid]; n = np.bincount(c[F[:, 0]], minlength=c.max() + 1); dust = (n[c[F[:, 0]]] < 14) & robe[F].all(1); nape = ~hair & ~hand & (lum > 92) & (P[:, 1] > np.interp(np.abs(P[:, 0]), [.04, .058, .085, .12], [.850, .844, .833, .818])) & (P[:, 1] < .888) & (np.abs(P[:, 0]) > .043) & (np.abs(P[:, 0]) < .100) & (P[:, 2] < .012); nf = nape[F].sum(1) >= 2; fn = unit(np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])); step = robe[F].all(1) & (np.abs(fn[:, 2]) < .45) & (P[F][:, :, 2].max(1) < .004) & (P[F][:, :, 1].min(1) > .705) & (P[F][:, :, 1].max(1) < .832) & (np.abs(P[F][:, :, 0]).max(1) < .112); nf |= step; print('소매 정점', len(i), '떨어진 조각', dust.sum(), '목덜미의 흰 조각과 등의 턱', nf.sum(), step.sum()); F = F[~dust & ~nf]
    add = {k: [] for k in ('P', 'N', 'CL', 'UV', 'JO', 'WE')}; base = len(P); extra = []
    # ── 3. 머리끝 ──
    low = hair & (P[:, 1] < .640) & (P[:, 2] < .0); sub = F[low[F].all(1)]; c = comps(sub)[wid]; cut = np.zeros(len(P), bool); done = 0
    for q in np.unique(c[sub[:, 0]]):
        k = np.where(low & (c == q))[0]; y = P[k, 1]
        if len(k) < 12 or P[k, 0].mean() == 0: continue
        end = max(y.min(), .588 + .008 * np.sin(q * 2.3)); cut[k[y < end - .001]] = True; t = ss(end - .004, end + .040, y); a = np.argsort(y); mid = np.stack([np.convolve(np.pad(P[k[a], j], 12, mode='edge'), np.ones(25) / 25, 'valid') for j in (0, 2)], 1); g = np.zeros((len(k), 2)); g[a] = mid; far = np.linalg.norm(P[k][:, [0, 2]] - g, axis=1) > .02; s = np.where(far, 1., .12 + .88 * t); P[k, 0] = g[:, 0] + (P[k, 0] - g[:, 0]) * s; P[k, 2] = g[:, 1] + (P[k, 2] - g[:, 1]) * s; done += 1
    jag = .604 + .010 * np.sin(P[:, 0] * 210) + .007 * np.sin(P[:, 0] * 470 + 1.3); cut |= hair & (P[:, 2] < -.01) & (P[:, 1] < jag) & (np.abs(P[:, 0]) < .132)
    F = F[~cut[F].any(1)]; print('모은 가닥', done, '자른 정점', cut.sum())
    hv = np.where(hair & (P[:, 1] > .60) & (P[:, 1] < .74) & (P[:, 2] < .0) & (N[:, 2] < .25))[0]; ht = cKDTree(P[hv]); dark = hv[lum[hv] < 62]; rows = 10; spin, head = nm.index('Spine2'), nm.index('Head'); L = 0
    for ring, cnt in ((0, 34), (1, 26)):
        wdt = np.percentile(np.abs(P[hv][np.abs(P[hv, 1] - .668) < .02, 0]), 97); clump = np.sort(rng.uniform(-1, 1, 9 if ring == 0 else 7))
        for u in np.linspace(-1, 1, cnt):
            x = u * wdt * .985 + rng.normal(0, .002); cu = clump[np.argmin(np.abs(clump - u))]; y0 = .668 + rng.uniform(-.012, .012); near = hv[(np.abs(P[hv, 0] - x) < .010) & (np.abs(P[hv, 1] - y0) < .012)]
            if len(near) < 2: continue
            z = np.percentile(P[near, 2], 12 if ring == 0 else 62) + (.0025 if ring == 0 else 0); up = hv[(np.abs(P[hv, 0] - x * .94) < .012) & (np.abs(P[hv, 1] - y0 - .035) < .012)]; dz = np.clip(((np.percentile(P[up, 2], 12 if ring == 0 else 62) if len(up) > 3 else z) - z) / .035, -.1, .8)   # 위쪽 결이 흐르던 기울기를 이어 간다
            ln = (.134 + .026 * np.sin(cu * 11 + ring * 2) + rng.normal(0, .011)) * (1 - .16 * abs(u)); wd = rng.uniform(.0048, .0098) * (1 if ring == 0 else .9); bend = (cu - u) * wdt * .80 + rng.normal(0, .003) + u * .008; ph = rng.uniform(0, 6.28); s = np.linspace(0, 1, rows); C = np.stack([x + bend * s ** 1.7 + .0022 * np.sin(s * 5 + ph) * s, y0 - ln * s, z - dz * ln * s * (1 - .55 * s) + .0018 * np.cos(s * 4 + ph) * s], 1); tn = unit(np.gradient(C, axis=0)); sd = unit(np.cross(tn, np.array([0, 0, -1.]))); nn = unit(np.cross(sd, tn)); nn = np.where(nn[:, 2:] > 0, -nn, nn); r = wd * np.minimum(.35 + s * 3.2, 1) * (1 - s) ** 1.05 + .0002; k0 = base + sum(len(a) for a in add['P']); V = []; Nn = []
            for a, b in ((1, 0), (0, 1), (-1, 0), (0, -.6)): V.append(C + sd * (r * a)[:, None] + nn * (r * .42 * b)[:, None]); Nn.append(unit(sd * a * .55 + nn * (b if b else .35)))
            V = np.stack(V, 1).reshape(-1, 3); Nn = np.stack(Nn, 1).reshape(-1, 3); q = [];
            for a in range(rows - 1):
                for b in range(4): p0, p1, p2, p3 = a * 4 + b, a * 4 + (b + 1) % 4, a * 4 + 4 + b, a * 4 + 4 + (b + 1) % 4; q += [[p0, p1, p2], [p1, p3, p2]]
            q = np.array(q); fn = np.cross(V[q[:, 1]] - V[q[:, 0]], V[q[:, 2]] - V[q[:, 0]]); f = (fn * Nn[q].mean(1)).sum(1) < 0; q[f] = q[f][:, ::-1]; extra.append(q + k0); hs = .92 * (1 - ss(.62, .86, V[:, 1])); jo = np.zeros((len(V), 4), np.uint8); jo[:, 0] = spin; jo[:, 1] = head; we = np.zeros((len(V), 4), np.uint8); we[:, 0] = np.round(hs * 255); we[:, 1] = 255 - we[:, 0]; cl = np.zeros((len(V), 3), np.uint8); cl[:, 1] = np.clip(np.round((.845 - V[:, 1]) * 510), 0, 255); g = dark[rng.integers(len(dark))]
            for key, val in dict(P=V, N=Nn, CL=cl, UV=np.repeat(UV[g][None], len(V), 0), JO=jo, WE=we).items(): add[key].append(val)
            L += 1
    print('새 가닥', L)
    # ── 1. 등판과 허리띠 ──
    cx, cy = 2767, 559; inS = (UV[:, 0] * th > cx) & (UV[:, 0] * th < cx + 30) & (UV[:, 1] * th > cy) & (UV[:, 1] * th < cy + 300); X0, X1, Y0, Y1, g = -.130, .130, .690, .850, .0011; nx, ny = round((X1 - X0) / g), round((Y1 - Y0) / g); G = np.zeros((ny, nx, 3)); K = np.zeros((ny, nx)); bk = robe & ~inS & (N[:, 2] < -.1) & (P[:, 2] < .01) & (np.abs(P[:, 0]) < .14) & (P[:, 1] > .68)
    for t in F[bk[F].all(1)]:
        a = np.stack([(P[t, 0] - X0) / g, (Y1 - P[t, 1]) / g], 1); x0, y0 = np.maximum(np.floor(a.min(0)).astype(int), 0); x1, y1 = np.minimum(np.ceil(a.max(0)).astype(int), [nx - 1, ny - 1])
        if x1 < x0 or y1 < y0: continue
        M = np.array([a[1] - a[0], a[2] - a[0]]).T; dt = np.linalg.det(M)
        if abs(dt) < 1e-9: continue
        yy, xx = np.mgrid[y0:y1 + 1, x0:x1 + 1]; u = ((xx - a[0, 0]) * M[1, 1] - (yy - a[0, 1]) * M[0, 1]) / dt; v = ((yy - a[0, 1]) * M[0, 0] - (xx - a[0, 0]) * M[1, 0]) / dt; ok = (u > -.01) & (v > -.01) & (u + v < 1.01)
        if ok.any(): uv = UV[t[0]] + u[ok][:, None] * (UV[t[1]] - UV[t[0]]) + v[ok][:, None] * (UV[t[2]] - UV[t[0]]); G[yy[ok], xx[ok]] = samp(uv); K[yy[ok], xx[ok]] = 1
    white = (G.min(2) > 188) & (G.max(2) - G.min(2) < 26) & (K > 0); G[~white] = 0; k = white.astype(float); lv = [(G * k[..., None], k)]   # 금줄·얼룩은 빼고 흰 천의 색만 풀어 넣는다
    while min(lv[-1][1].shape) > 3: a, b = lv[-1]; lv.append((cv2.resize(a, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), cv2.resize(b, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)))
    mean = G[white].mean(0); f = np.repeat(np.repeat(mean[None, None], lv[-1][1].shape[0], 0), lv[-1][1].shape[1], 1)
    for a, b in lv[-2::-1]: f = cv2.resize(f, (b.shape[1], b.shape[0]), interpolation=cv2.INTER_LINEAR); b3 = np.clip(b, 0, 1)[..., None]; f = a + f * (1 - b3)
    f = np.maximum(f, mean - 12)
    for _ in range(900): p = np.pad(f, ((1, 1), (1, 1), (0, 0)), mode='edge'); f = np.where(white[..., None], G, (p[1:-1, :-2] + p[1:-1, 2:] + p[:-2, 1:-1] + p[2:, 1:-1]) / 4)
    yy, xx = np.mgrid[0:ny, 0:nx]; X, Y = X0 + xx * g, Y1 - yy * g; fold = 1 + .016 * np.sin(X * 95 + 4 * np.sin(Y * 30)) * ss(.80, .72, Y) + rng.normal(0, .004, X.shape); f = np.where(white[..., None], G, f * fold[..., None]).clip(0, 255); gx, gy = freecell(UV, F, th, nx, ny); T[gy:gy + ny, gx:gx + nx] = f.round(); print('둘레 색', white.sum(), '푼 칸', (~white).sum())
    E = np.sort(np.concatenate([wid[F[F.max(1) < base]][:, [0, 1]], wid[F[F.max(1) < base]][:, [1, 2]], wid[F[F.max(1) < base]][:, [2, 0]]]), 1); uq, ct = np.unique(E, axis=0, return_counts=True); rim = np.zeros(wid.max() + 1, bool); rim[uq[ct == 1].ravel()] = True; bz = robe & ~inS & (P[:, 2] < .004) & (N[:, 2] < .6); lip = bz & rim[wid] & (P[:, 1] > .70) & (P[:, 1] < .845) & (np.abs(P[:, 0]) < .122) & (col.max(1) - col.min(1) < 40); lt = lip[F].any(1) & bz[F].all(1) & (col[F].max(2) - col[F].min(2) < 45).all(1) & (np.abs(P[F][:, :, 0]).max(1) < .110); k = np.where(lt)[0]; gold = np.zeros(len(k), bool)
    for a, b, c0 in ((1, 1, 1), (4, 1, 1), (1, 4, 1), (1, 1, 4), (1, 1, 0), (0, 1, 1), (1, 0, 1)): q = samp((UV[F[k, 0]] * a + UV[F[k, 1]] * b + UV[F[k, 2]] * c0) / (a + b + c0)); gold |= q[:, 0] - q[:, 2] > 26   # 금줄이 지나는 면은 그대로 둔다
    lt[k[gold]] = False; pn = inS & (P[:, 1] > .690) & (P[:, 2] < .02) & (np.abs(P[:, 0]) < .129) & (P[:, 1] < .849); tri = pn[F].all(1); UV[pn] = np.stack([(gx + (P[pn, 0] - X0) / g + .5) / th, (gy + (Y1 - P[pn, 1]) / g + .5) / th], 1); torn = inS[F].any(1) & ~inS[F].all(1); mix = pn[F].any(1) & ~pn[F].all(1); print('등판 면', tri.sum(), '걸친 면', mix.sum())
    mix |= lt; print('뜯긴 가장자리 면', lt.sum())
    if mix.any():   # 등판과 띠에 걸친 면은 띠 쪽 정점도 등판 그림을 보게 복제한다
        o = np.unique(F[mix]); o = o[~pn[o]]; k0 = base + sum(len(a) for a in add['P']); mp = {a: k0 + n for n, a in enumerate(o)}; F[mix] = np.vectorize(lambda a: mp.get(a, a))(F[mix]); q = P[o]; [add[k].append(v) for k, v in dict(P=q, N=N[o], CL=CL[o], JO=JO[o], WE=WE[o], UV=np.stack([(gx + (q[:, 0].clip(X0 + .002, X1 - .002) - X0) / g + .5) / th, (gy + (Y1 - q[:, 1].clip(Y0 + .002, Y1 - .002)) / g + .5) / th], 1)).items()]
    side = robe & (P[:, 1] > .6375) & (P[:, 1] < .6640) & (P[:, 2] < .012) & (np.abs(P[:, 0]) < .125); bt = np.where((F < base).all(1))[0]; bt = bt[side[F[bt]].all(1) & (P[F[bt]][:, :, 1].min(1) > .6385) & ~inS[F[bt]].all(1)]; o = np.unique(F[bt]) if len(bt) else np.zeros(0, int); k0 = base + sum(len(a) for a in add['P']); mp = {a: k0 + n for n, a in enumerate(o)}
    if len(bt): F[bt] = np.vectorize(mp.get)(F[bt]); [add[k].append(v) for k, v in dict(P=P[o], N=N[o], CL=CL[o], JO=JO[o], WE=WE[o], UV=np.stack([np.full(len(o), cx + 4 + 21 * .8), cy + 4 + 291 * np.clip((.835 - P[o, 1]) / .38, 0, 1)], 1) / th).items()]
    print('허리띠로 이은 면', len(bt))
    # ── 4. 잔 얼룩 ──
    im = Image.new('L', (th, th)); dr = ImageDraw.Draw(im); fb = F[(F < base).all(1)]; ok = robe & ~inS; fb = fb[ok[fb].all(1) & (lum[fb].max(1) > 165)]   # 한 꼭짓점만 어두운 뜯긴 가장자리도 넣는다
    for t in fb: dr.polygon([tuple(q) for q in UV[t] * th], fill=255, outline=255)
    f = T.astype(np.int32); Lm = f.mean(2).astype(np.uint8); sat = f.max(2) - f.min(2); warm = f[..., 0] - f[..., 2]; R = np.asarray(im) > 0; md = cv2.medianBlur(Lm, 31).astype(int); mask = R & (warm < 26) & (sat < 70) & ((md - Lm > 13) & (md > 185) | (Lm < 150) & (md > 200)); mask |= R & (warm < 30) & (Lm < 172) & (cv2.dilate((Lm > 215).astype(np.uint8), np.ones((15, 15), np.uint8)) > 0); mask = cv2.dilate(mask.astype(np.uint8), np.ones((7, 7), np.uint8)) & R; im2 = Image.new('L', (th, th)); dr = ImageDraw.Draw(im2); hi = ok & (P[:, 1] > .69)
    for t in fb[hi[fb].all(1)]: dr.polygon([tuple(q) for q in UV[t] * th], fill=255, outline=255)
    mask |= cv2.dilate(((np.asarray(im2) > 0) & (sat < 40) & (warm < 22) & (Lm < 192)).astype(np.uint8), np.ones((5, 5), np.uint8)) & R   # 앞섶·어깨에 묻은 잿빛
    bi = Image.new('L', (th, th)); dr = ImageDraw.Draw(bi); by = P[fb][:, :, 1]
    for t in fb[(by.max(1) > .632) & (by.min(1) < .672)]: dr.polygon([tuple(q) for q in UV[t] * th], fill=255, outline=255)
    belt = cv2.dilate(np.asarray(bi), np.ones((5, 5), np.uint8)) > 0   # 허리띠의 어두운 무늬는 얼룩이 아니다
    mask = mask & ~belt & (cv2.dilate((warm > 34).astype(np.uint8), np.ones((3, 3), np.uint8)) == 0)   # 금실 자수는 건드리지 않는다
    mask[cy:cy + 300, cx:cx + 30] = 0; mask[gy:gy + ny, gx:gx + nx] = 0; print('지운 얼룩', mask.sum(), '화소'); T = cv2.inpaint(T, mask.astype(np.uint8), 4, cv2.INPAINT_TELEA)
    # 텍스처 조각의 경계: 바깥의 어두운 바탕이 보간에 섞여 이음매마다 검은 금이 갔다. 테두리의 어두운 화소와 바깥 여백을 가장 가까운 안쪽 색으로 채운다
    al = Image.new('L', (th, th)); dr = ImageDraw.Draw(al); Fa = F[(F < base).all(1)]
    for t in Fa: dr.polygon([tuple(q) for q in UV[t] * th], fill=255, outline=255)
    al = np.asarray(al) > 0; al[cy:cy + 300, cx:cx + 30] = True; al[gy:gy + ny, gx:gx + nx] = True; f = T.astype(np.int32); Lm = f.mean(2); inner = (cv2.erode(R.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0) & (Lm > 175); ds, ii = distance_transform_edt(~inner, return_indices=True); src = f[ii[0], ii[1]]; dim = (Lm < src.mean(2) - 9) & (f[..., 0] - f[..., 2] < 24); pad = R & ~belt & ~inner & dim & (ds < 14); T[pad] = src[pad]; d2, ii = distance_transform_edt(~(cv2.erode(al.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0), return_indices=True); out = ~al & (d2 < 12); T[out] = T[ii[0], ii[1]][out]; print('채운 경계', pad.sum(), out.sum(), '화소')
    F = np.concatenate([F] + extra)
    for key in add: m[key] = np.concatenate([m[key]] + add[key])
    m['I'] = F; d['finished'] = 1; save(oj, d, m); Image.fromarray(T).save(ot, quality=int(os.environ.get('Q', 89)), method=6); print(os.path.getsize(ot) // 1024, 'KB')


if __name__ == '__main__':
    if '--try' in sys.argv: q = sys.argv[-1]; os.makedirs(q, exist_ok=True); main(q + '/bh.json', q + '/bh.webp')
    else: main(SRC, TEX)
