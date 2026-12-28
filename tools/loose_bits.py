"""3D 모델에서 떨어져 떠다니는 작은 조각을 지운다(battle-src/b3d_src/<id>.json 의 삼각형 목록만 고친다. 그 뒤 pack_models.mjs 로 다시 묶는다).
  python3 tools/loose_bits.py [--write] [mj bh ng mask]

왜: 생성된 메시에는 몸에 붙지 않은 작은 껍질이 섞여 있다. 묶인 자세에서는 옷에 겹쳐 안 보이지만, 머리뼈와 어깨뼈 무게가 섞여 있어 움직이면 어깨 위에 회색 헝겊처럼 떴다.
지우는 것: 이어진 덩이의 삼각형이 140개보다 적고, 두 무리의 뼈(머리 쪽과 몸 쪽) 무게를 함께 가진 것과 삼각형 한두 개짜리."""
import os, sys, json, base64
import numpy as np
from collections import Counter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'battle-src', 'b3d_src')
wr = '--write' in sys.argv; ids = [a for a in sys.argv[1:] if a[0] != '-'] or ['mj', 'bh', 'ng', 'mask']
for m in ids:
    p = os.path.join(R, m + '.json'); d = json.load(open(p)); g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t); ut = 'u4' if d['idx32'] else 'u2'
    mn, mx = np.array(d['min']), np.array(d['max']); pq = g('u2', 'pos').reshape(-1, 3); P = pq / 65535 * (mx - mn) + mn; I = g(ut, 'idx').reshape(-1, 3).astype(int); J, W = g('u1', 'jo').reshape(-1, 4), g('u1', 'we').reshape(-1, 4) / 255
    head = (np.isin(J, [d['names'].index('Head'), d['names'].index('Neck')]) * W).sum(1); key = np.unique(pq, axis=0, return_inverse=True)[1].ravel(); K = key.max() + 1; T = key[I]
    e = np.concatenate([T[:, :2], T[:, 1:]]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(K, K)), directed=False)[1][T[:, 0]]; drop = np.zeros(len(I), bool)
    for l, n in Counter(lab).items():
        if n >= 400: continue
        t = lab == l; v = P[I[t]].reshape(-1, 3); h = head[I[t]].mean(); bad = n <= 2 or (n < 140 and .15 < h < .85)
        if n > 2: print(m, '덩이', n, '자리', v.min(0).round(3), v.max(0).round(3), '머리 무게', round(float(h), 2), '→ 지움' if bad else '')
        if bad: drop |= t
    print(m, '지우는 삼각형', int(drop.sum()), '/', len(I))
    if wr and drop.any(): d['idx'] = base64.b64encode(I[~drop].astype(ut).tobytes()).decode(); d['tris'] = int((~drop).sum()); json.dump(d, open(p, 'w'), separators=(',', ':'), ensure_ascii=False)
