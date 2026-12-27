"""새로 만든 메시의 속껍질을 지운다: python3 clean.py <원본 폴더> mj bh ng mask     (pip install trimesh embreex)
왜: 울트라 메시에는 겉에서 보이지 않는 매끈한 속몸이 한 겹 더 들어 있고, 뼈 무게가 겉과 달라 자세가 바뀌면 얼굴·어깨를 뚫고 나왔다.
방법: 삼각형마다 앞뒤로 광선을 쏘아(방향 96개) 하나도 바깥으로 빠져나가지 못하면 지운다. 가장자리가 뜯기지 않게 남은 면에 붙은 한 겹은 살린다. 쓰이지 않는 정점도 뺀다."""
import sys, os, json, base64, numpy as np, trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
src = sys.argv[1]
for m in sys.argv[2:]:
    p = os.path.join(src, m + '.json'); d = json.load(open(p)); g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t); n = d['n']
    mn, mx = np.array(d['min']), np.array(d['max']); P16 = g('u2', 'pos').reshape(-1, 3); P = P16 / 65535 * (mx - mn) + mn; I = g('u4' if d['idx32'] else 'u2', 'idx').reshape(-1, 3).astype(int)
    M = trimesh.Trimesh(P, I, process=False); R = RayMeshIntersector(M); c, nr = P[I].mean(1), np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); nr /= np.linalg.norm(nr, axis=1, keepdims=True) + 1e-12
    k = np.arange(96) + .5; ph, th = np.arccos(1 - 2 * k / 96), np.pi * (1 + 5 ** .5) * k; D = np.stack([np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)], 1); hit = np.zeros(len(I), int)
    for v in D:
        s = np.sign(nr @ v)[:, None]; hit += ~R.intersects_any(c + nr * s * 4e-4, np.repeat(v[None], len(I), 0))
    key = np.unique(P16, axis=0, return_inverse=True)[1].ravel(); keep = hit >= 2
    lab = trimesh.graph.connected_component_labels(trimesh.Trimesh(np.zeros((key.max() + 1, 3)), key[I], process=False).face_adjacency, node_count=len(I)); sz = np.bincount(lab); vis = np.bincount(lab, hit >= 2) / sz
    keep &= (vis[lab] > .06) & (sz[lab] >= 200)                                              # 거의 다 가려진 조각, 허공에 뜬 부스러기는 통째로
    vk = np.zeros(key.max() + 1, bool); vk[key[I[keep]].ravel()] = True; grow = vk[key[I]].all(1) & (vis[lab] > .06) & (sz[lab] >= 200); keep |= grow
    J = I[keep]; used = np.unique(J); re = np.full(n, -1); re[used] = np.arange(len(used)); J = re[J]; f = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
    print(m, '삼각형', len(I), '→', len(J), '정점', n, '→', len(used), '조각', len(sz), '속껍질 조각', int((vis <= .06).sum()), sorted(zip(sz.tolist(), vis.round(2).tolist()), reverse=True)[:6])
    for k_, t, w in (('pos', 'u2', 3), ('nor', 'i1', 3), ('uv', 'u2', 2), ('jo', 'u1', 4), ('we', 'u1', 4)): d[k_] = f(g(t, k_).reshape(-1, w)[used])
    d['n'] = len(used); d['tris'] = len(J); d['idx32'] = len(used) >= 65536; d['idx'] = f(J.astype('u4' if d['idx32'] else 'u2')); json.dump(d, open(p, 'w'), separators=(',', ':'))
