"""맹주의 살에 묻은 자수를 걷어 낸다. tools/robe_stitch.py 가 금빛을 색으로만 골라 볕을 받은 뺨과 목, 손바닥까지 수를 놓았다. 한 번만 돌린다.
  git show c4aa701:b3d/ng.webp > 예전.webp; python3 tools/skin_back.py 예전.webp
머리·목·손뼈에 붙은 삼각형이 덮는 자리만, 예전 그림에서 살·머리카락이던 색을 되돌린다."""
import sys, os, json, base64
import cv2, numpy as np
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); P = os.path.join(R, 'b3d', 'ng.webp')
a, o = cv2.imread(P), cv2.imread(sys.argv[1]); H, W = a.shape[:2]; o = cv2.resize(o, (W, H), interpolation=cv2.INTER_CUBIC) if o.shape != a.shape else o
d = json.load(open(os.path.join(R, 'battle-src', 'b3d_src', 'ng.json'))); g = lambda t, k: np.frombuffer(base64.b64decode(d[k]), t)
I = g('u4' if d['idx32'] else 'u2', 'idx').reshape(-1, 3).astype(int); uv = g('u2', 'uv').reshape(-1, 2) / 65535 * [W, H]
J, w = g('u1', 'jo').reshape(-1, 4), g('u1', 'we').reshape(-1, 4) / 255; head = (np.isin(J, [i for i, n in enumerate(d['names']) if n in ('Head', 'Neck', 'LeftHand', 'RightHand')]) * w).sum(1)
m = np.zeros((H, W), np.uint8)
for t in I[head[I].mean(1) > .5]: cv2.fillConvexPoly(m, (uv[t] * 16).astype(np.int32), 255, cv2.LINE_8, 4)
q = cv2.GaussianBlur(o, (0, 0), 6).astype(np.float32); lum = q @ np.array([.11, .59, .3], np.float32); skin = (lum > 105) & (q[..., 2] > q[..., 0] * 1.10)   # 밝고 따뜻한 색 = 살. 어두운 옷깃은 새 무늬를 그대로 둔다
k = cv2.dilate(((m > 0) & cv2.dilate(skin.astype(np.uint8), np.ones((31, 31), np.uint8)).astype(bool)).astype(np.uint8), np.ones((9, 9), np.uint8)); k = cv2.GaussianBlur(k.astype(np.float32), (0, 0), 1.5)[..., None]
r = np.clip(a * (1 - k) + o * k, 0, 255).astype(np.uint8); cv2.imwrite(P, r, [cv2.IMWRITE_WEBP_QUALITY, 88]); print('되돌린 자리', round(float(k.mean()) * 100, 2), '%', os.path.getsize(P) // 1024, 'KB')
