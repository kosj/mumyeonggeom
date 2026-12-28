"""모델 원본 JSON(export.mjs 결과)에 천 무게를 적는다: 옷자락(skirt)·머리카락/망토(hang)·소매(sleeve).
  python3 cloth.py <원본 폴더> <텍스처 png 폴더> [mj bh ng mask]      → <원본 폴더>/<id>.json 을 고쳐 쓰고, ../b3d/<id>.webp(2048)를 만든다
  텍스처 폴더 자리에 - 를 쓰면 ../b3d/<id>.webp 를 읽기만 하고 텍스처는 새로 쓰지 않는다(무게만 다시 잴 때)

왜: 자동 리깅은 뼈가 몸통·팔다리뿐이라 넓은 소매가 팔에 뻣뻣하게 붙어 돌고, 긴 머리는 척추에 붙어 등판처럼 움직였다.
방법: 정점마다 '매달린 길이'를 재 두면 셰이더가 묶인 자세의 아래쪽 대신 지금의 중력(+늦게 따라오는 관성) 쪽으로 그 길이만큼 다시 늘어뜨린다(fighter.js 의 hang).
머리카락은 색으로 찾는다. 긴 머리(bh)는 뼈 무게를 머리뼈로 옮긴다. 결과 바이트 3개는 pack_models.mjs 가 정점의 빈칸에 넣는다."""
import sys, os, json, base64
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
src, texdir = sys.argv[1], sys.argv[2]; ids = sys.argv[3:] or ['mj', 'bh', 'ng', 'mask']
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'b3d')
CFG = {   # hem: 옷자락 끝 높이, waist: 천이 갈라지기 시작하는 높이, sleeve: 소매를 매다는 뼈, hang: 머리·망토를 매다는 뼈
    'mj':   dict(hem=.44, waist=.60, sleeve='Arm', hang='Head'),
    'bh':   dict(hem=.255, waist=.56, sleeve='ForeArm', hang='Head'),
    'ng':   dict(hem=.24, waist=.56, sleeve='ForeArm', hang=None),
    'mask': dict(hem=.32, waist=.58, sleeve='Arm', hang='Spine2'),
}
ss = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
for m in ids:
    p = os.path.join(src, m + '.json'); d = json.load(open(p)); c = CFG[m]; n = d['n']; g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t)
    mn, mx = np.array(d['min']), np.array(d['max']); P = g('u2', 'pos').reshape(-1, 3) / 65535 * (mx - mn) + mn; uv = g('u2', 'uv').reshape(-1, 2) / 65535
    J, W = g('u1', 'jo').reshape(-1, 4).copy(), g('u1', 'we').reshape(-1, 4).copy(); I = g('u4' if d['idx32'] else 'u2', 'idx').reshape(-1, 3).astype(int)
    im = Image.open(os.path.join(OUT, m + '.webp') if texdir == '-' else os.path.join(texdir, m + '.png')).convert('RGB'); T = np.asarray(im.resize((1024, 1024), Image.LANCZOS)).astype(int); C = T[(uv[:, 1] * 1023).astype(int), (uv[:, 0] * 1023).astype(int)]; lum = C.mean(1)
    names = d['names']; ix = {k: i for i, k in enumerate(names)}; x, y, z = P.T; r = np.hypot(x, z)
    bw = np.zeros((n, len(names))); [np.add.at(bw, (np.arange(n), J[:, k]), W[:, k] / 255) for k in range(4)]
    B = np.array([np.linalg.inv(np.array(d['ibm'][i * 16:i * 16 + 16]).reshape(4, 4).T)[:3, 3] for i in range(len(names))])   # 뼈의 묶인 자리
    # 같은 자리의 정점(UV 이음매)은 같은 값이 되게 묶는다
    key = np.unique(g('u2', 'pos').reshape(-1, 3), axis=0, return_inverse=True)[1].ravel(); K = key.max() + 1
    E = np.unique(np.sort(np.concatenate([key[I[:, [0, 1]]], key[I[:, [1, 2]]], key[I[:, [2, 0]]]]), 1), axis=0); cnt = np.bincount(key, minlength=K)
    def smooth(v, it=6):
        q = np.bincount(key, v, K) / cnt
        for _ in range(it):
            s = q.copy(); k = np.ones(K); np.add.at(s, E[:, 0], q[E[:, 1]]); np.add.at(s, E[:, 1], q[E[:, 0]]); np.add.at(k, E[:, 0], 1); np.add.at(k, E[:, 1], 1); q = s / k
        return q[key]
    arm = bw[:, [i for i, k in enumerate(names) if 'Arm' in k or 'Hand' in k]].sum(1)
    # 머리에 꽂은 장식처럼 따로 떨어진 작은 조각은 머리뼈에만 묶는다(목·어깨에 물려 허공에 떨어져 다녔다)
    par = np.arange(K); 
    for _ in range(60):
        a, b_ = par[E[:, 0]], par[E[:, 1]]; mn_ = np.minimum(a, b_); 
        if (a == b_).all(): break
        np.minimum.at(par, a, mn_); np.minimum.at(par, b_, mn_); par = par[par]
    comp = par[key]; size = np.bincount(comp, minlength=K)[comp]; small = (size < 900) & (y > .8) & (arm < .2); bw[small] = 0; bw[small, ix['Head']] = 1
    # 1) 옷자락: 허리 아래 바깥 겹만(속바지는 빼려고 방향·높이 칸마다 가장 바깥 반지름과 견준다)
    a = ((np.arctan2(z, x) / (2 * np.pi) + .5) * 40).astype(int) % 40; h = np.clip((y * 80).astype(int), 0, 79); mxr = np.zeros((80, 40)); np.maximum.at(mxr, (h, a), r); mxr = np.maximum(mxr, np.maximum(np.roll(mxr, 1, 1), np.roll(mxr, -1, 1)))
    outer = ss(.72, .9, r / np.maximum(mxr[h, a], 1e-3))
    sk = ss(c['waist'], c['hem'] + .02, y) * ss(c['hem'] - .03, c['hem'] - .005, y) * outer * (1 - arm)
    # 2) 머리카락·망토
    ha = np.zeros(n)
    if m == 'mj':
        # 뒷덜미로 내려온 머리끝이 목·어깨뼈에 물려 있어 고개를 숙이면 두건처럼 늘어났다: 머리카락(붉은 기가 도는 검정, 옷은 푸르다)은 머리뼈에만 묶는다
        hair = (y > .765) & (lum < 100) & (C[:, 0] >= C[:, 2] - 3) & (arm < .3) & (z < .03); hair &= smooth(hair.astype(float), 1) > .4; q = np.maximum(smooth(hair.astype(float), 2), hair * .9) * ss(.76, .80, y); q = np.where(hair | (q > .5), ss(.15, .6, q), 0); bw *= (1 - q)[:, None]; bw[:, ix['Head']] += q
        ha = np.where((y > .78) & (lum < 125) & (z < -.02), np.clip(.93 - y, 0, .2), 0) * ss(-.02, -.06, z)
    if m == 'bh':
        # 머리카락은 검은색에서 시작해 잿빛 끝까지 메시를 따라 번진다(끝이 밝아 색만으로는 옷과 갈린다). 흰 옷(밝음)·금 허리띠(색이 있음)에서 멈춘다
        gray = (C.max(1) - C.min(1) < 34) & (lum < 186) & (y < .9) & (y > .38) & (arm < .75) & ~((y < .69) & (z > -.005) & (np.abs(x) < .1)); seed = gray & (lum < 105); q = smooth(seed.astype(float), 1) * gray; can = np.bincount(key, gray, K) / cnt > .4
        v = np.bincount(key, seed & gray, K) > 0
        for _ in range(40):
            o = v.copy(); o[E[:, 1]] |= v[E[:, 0]]; o[E[:, 0]] |= v[E[:, 1]]; o &= can; 
            if (o == v).all(): break
            v = o
        is_h = smooth(v[key].astype(float), 2) > .42
        ha = np.where(is_h, np.clip(.86 - y, 0, .5), 0); q = smooth(is_h.astype(float), 2) * ss(.9, .84, y); s = .92 * ss(.86, .62, y)   # 어깨 아래는 등을 따라간다(머리만 따르면 고개를 돌릴 때 등의 머리가 몸을 뚫고 가슴으로 나왔다). 같은 식이 fighter.js 의 HAIR 에 있다
        bw *= (1 - q)[:, None]; bw[:, ix['Head']] += q * (1 - s); bw[:, ix['Spine2']] += q * s
        sk *= 1 - q
    if m == 'mask':
        cape = smooth(((z < -.045) & (y < .84) & (y > .3) & (arm < .3) & (np.hypot(x, z) > .07)).astype(float), 3); cape = cape * ss(-.05, -.075, z)
        ha = np.clip(.8 - y, 0, .5) * ss(.3, .8, cape) * ss(.78, .7, y); q = ss(.3, .8, cape) * ss(.8, .66, y); bw *= (1 - q)[:, None]; bw[:, ix['Spine2']] += q; sk *= 1 - q
    # 3) 소매: 팔 축보다 아래로 늘어진 길이
    sl = np.zeros(n)
    for s, sg in (('Left', 1 if B[ix['LeftHand']][0] > 0 else -1), ('Right', 1 if B[ix['RightHand']][0] > 0 else -1)):
        bs = [B[ix[s + k]] for k in ('Arm', 'ForeArm', 'Hand')]; ax = [abs(b[0]) for b in bs]; ay = np.interp(np.abs(x), ax, [b[1] for b in bs]); on = (x * sg > 0) & (arm > .5) & (np.abs(x) < ax[2] + .015)
        sl = np.where(on, np.maximum(0, ay - y - .034) * ss(ax[0] - .01, ax[0] + .05, np.abs(x)), sl)
        if c['sleeve'] == 'ForeArm':   # 넓은 소매는 아래팔에 매단다(윗팔·손·몸통에 물린 무게를 옮긴다)
            q = np.where(on, ss(.03, .08, sl) * ss(ax[0], ax[1], np.abs(x)), 0); bw *= (1 - q)[:, None]; bw[:, ix[s + 'ForeArm']] += q
    ha, sl, sk = smooth(ha, 3), smooth(sl, 2), smooth(sk, 3)
    top = np.argsort(-bw, 1)[:, :4]; w = np.take_along_axis(bw, top, 1); w = w / w.sum(1, keepdims=True); wi = np.round(w * 255).astype(int); wi[:, 0] += 255 - wi.sum(1); top[wi == 0] = 0
    d['jo'] = base64.b64encode(top.astype('u1').tobytes()).decode(); d['we'] = base64.b64encode(wi.astype('u1').tobytes()).decode()
    d['cloth'] = base64.b64encode(np.stack([np.round(sk * 255), np.round(np.clip(ha / .5, 0, 1) * 255), np.round(np.clip(sl / .5, 0, 1) * 255)], 1).astype('u1').tobytes()).decode(); d['clothBones'] = [c['hang'], c['sleeve']]
    json.dump(d, open(p, 'w'), separators=(',', ':'))
    if texdir != '-': im.resize((2048, 2048), Image.LANCZOS).save(os.path.join(OUT, m + '.webp'), quality=88, method=6)
    print(m, 'skirt', (sk > .1).sum(), 'hang', (ha > .02).sum(), round(ha.max(), 3), 'sleeve', (sl > .02).sum(), round(sl.max(), 3), 'webp', os.path.getsize(os.path.join(OUT, m + '.webp')))
