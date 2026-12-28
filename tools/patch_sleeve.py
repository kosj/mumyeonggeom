"""백리현의 겨드랑이 쪽에 칠이 빠져 검게 남은 두 조각을 둘레 옷감 색으로 메운다(가까이서 어깨에 구멍이 난 것처럼 보였다). 한 번만 돌린다.
  python3 tools/patch_sleeve.py       되돌리기: git checkout 3723d0f -- b3d/bh.webp"""
import cv2, numpy as np, os
P = os.path.join(os.path.dirname(__file__), '..', 'b3d', 'bh.webp'); a = cv2.imread(P); o = a.copy(); rng = np.random.default_rng(1)
for x, y, w, h in ((95, 2085, 175, 110), (2940, 645, 110, 80)):   # 조각이 있는 네모
    c = a[y:y+h, x:x+w].astype(np.float32); L = c.max(2); n, lab, st, _ = cv2.connectedComponentsWithStats((L < 78).astype(np.uint8), 8); k = 1 + int(np.argmax(st[1:, 4])); m = cv2.dilate((lab == k).astype(np.uint8), np.ones((9, 9), np.uint8)); print('조각', st[k], '칠한 넓이', m.mean().round(2))
    f = cv2.inpaint(a[y:y+h, x:x+w], m, 7, cv2.INPAINT_TELEA).astype(np.float32); cloth = np.array([196, 197, 201], np.float32); f = f * .25 + cloth * .75 + cv2.GaussianBlur(rng.normal(0, 60, (h, w)).astype(np.float32), (0, 0), 5)[..., None]; s = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2)[..., None]; a[y:y+h, x:x+w] = np.clip(c * (1 - s) + f * s, 0, 255)
if os.environ.get('SHOW'): cv2.imwrite(os.environ['SHOW'], np.hstack([cv2.resize(q[y-30:y+h+30, x-30:x+w+30], (600, 420)) for x, y, w, h in ((95, 2085, 175, 110), (2940, 645, 100, 80)) for q in (o, a)]))
else: cv2.imwrite(P, a, [cv2.IMWRITE_WEBP_QUALITY, 88]); print(os.path.getsize(P) // 1024, 'KB')
