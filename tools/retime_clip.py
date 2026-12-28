"""동작의 시간을 다시 나눈다(battle-src/b3d_src/clips.json 을 고친다. 한 번만 돌리고, 그 뒤 pack_models.mjs 로 묶는다).
  python3 tools/retime_clip.py
도약(leap)과 내려찍기(broad)는 솟는 데 0.6초, 정점에서 0.25초를 써서 떠 있는 것처럼 보였다. 솟을 때와 정점은 빠르게 지나가고 떨어질 때 더 빨라지게 한다. 닿는 순간(hit)과 걸음(rm)도 함께 옮긴다."""
import json, os, base64
import numpy as np
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'battle-src', 'b3d_src', 'clips.json'); D = json.load(open(P))
SP = {'leap': [(0, 1.0), (.14, 1.0), (.28, 1.55), (.62, 1.6), (.80, 1.75), (1.05, 1.7), (1.25, 1.45), (1.40, 1.0), (9, 1.0)], 'broad': [(0, 1.0), (.28, 1.0), (.42, 1.4), (.78, 1.45), (1.0, 1.35), (1.15, 1.0), (9, 1.0)]}   # (예전 시각, 빠르기)
for k, sp in SP.items():
    c = D[k]; F, fps = c['frames'], c['fps']; T = (F - 1) / fps; t = np.linspace(0, T, 4000); v = np.interp(t, *zip(*sp)); new = np.concatenate([[0], np.cumsum(np.diff(t) / ((v[1:] + v[:-1]) / 2))])   # 예전 시각 → 새 시각
    n = int(round(new[-1] * fps)) + 1; old = np.interp(np.arange(n) / fps, new, t) * fps; i = np.clip(old.astype(int), 0, F - 2); f = (old - i)[:, None]
    for b, s in c['rot'].items():
        q = np.frombuffer(base64.b64decode(s), '<i2').reshape(-1, 4).astype(float) / 32767
        if len(q) != F: continue
        a, z = q[i], q[i + 1]; z = np.where((a * z).sum(1, keepdims=True) < 0, -z, z); r = a * (1 - f) + z * f; r /= np.linalg.norm(r, axis=1, keepdims=True); c['rot'][b] = base64.b64encode(np.round(r * 32767).astype('<i2').tobytes()).decode()
    for b, s in c['tr'].items():
        q = np.frombuffer(base64.b64decode(s), '<f4').reshape(F, -1).astype(float); c['tr'][b] = base64.b64encode((q[i] * (1 - f) + q[i + 1] * f).astype('<f4').tobytes()).decode()
    if c.get('rm'): q = np.array(c['rm'], float); c['rm'] = [round(float(x), 4) for x in q[i] * (1 - f[:, 0]) + q[i + 1] * f[:, 0]]
    h = c['hit']; c['hit'] = [round(float(np.interp(x, t, new)), 4) for x in h]; c['frames'] = n; print(k, '프레임', F, '→', n, '닿는 때', h, '→', c['hit'], '| 예전 .82초 →', round(float(np.interp(.82, t, new)), 3))
json.dump(D, open(P, 'w'), separators=(',', ':'), ensure_ascii=False)
