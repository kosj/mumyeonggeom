"""무진 이마 위로 고리처럼 떠 있던 머리 한 가닥을 머리결에 눕힌다(battle-src/b3d_src/mj.json 을 고친다. 한 번만 돌리고, 그 뒤 pack_models.mjs mj).
  python3 tools/tuck_curl.py
가르마 왼쪽(모델 기준 +x)의 가닥이 활처럼 들려 구멍으로 하늘이 비쳤다. 들린 점들을 가닥이 시작하고 끝나는 두 자리를 잇는 선 가까이로 모은다."""
import json, os, base64
import numpy as np
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'battle-src', 'b3d_src', 'mj.json'); d = json.load(open(P))
mn, mx = np.array(d['min']), np.array(d['max']); q = np.frombuffer(base64.b64decode(d['pos']), '<u2').reshape(-1, 3); p = q / 65535 * (mx - mn) + mn
ARC = np.array([(.0302, .9291, .0549), (.0309, .9303, .0543), (.0311, .9287, .0529), (.0312, .9261, .0527), (.0297, .9289, .0538), (.0263, .9331, .0550), (.0259, .9318, .0552), (.0246, .9339, .0560), (.0247, .9353, .0549), (.0228, .9359, .0542), (.0196, .9368, .0552)])
a, b = np.array([.0180, .9325, .0510]), np.array([.0268, .9262, .0498]); u = (b - a) / np.linalg.norm(b - a); n = 0; o = p.copy()
for i in np.nonzero(np.linalg.norm(p - ARC.mean(0), axis=1) < .02)[0]:
    if np.linalg.norm(ARC - p[i], axis=1).min() < 1.2e-4: t = np.clip((p[i] - a) @ u, 0, np.linalg.norm(b - a)); c = a + u * t; o[i] = c + (p[i] - c) * .22; n += 1
if n < len(ARC): raise SystemExit('들린 가닥이 없습니다(이미 눕혔습니다)')
d['pos'] = base64.b64encode(np.round((o - mn) / (mx - mn) * 65535).clip(0, 65535).astype('<u2').tobytes()).decode(); json.dump(d, open(P, 'w'), separators=(',', ':'), ensure_ascii=False); print('눕힌 점', n)
