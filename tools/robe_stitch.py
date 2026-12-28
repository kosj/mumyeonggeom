"""맹주 옷의 금색 무늬를 수놓은 것처럼 다듬는다: 통으로 칠한 금 얼룩(멀리서 위장 무늬로 보였다)의 안쪽에
겹 테두리와 비스듬한 땀을 넣는다. 원본(b3d/ng.webp)에 한 번만 돌린다.
  python3 tools/robe_stitch.py          다시 하려면 먼저: git checkout c4aa701 -- b3d/ng.webp"""
import cv2, numpy as np, os
P = os.path.join(os.path.dirname(__file__), '..', 'b3d', 'ng.webp')
a = cv2.imread(P).astype(np.float32) / 255; b, g, r = a[..., 0], a[..., 1], a[..., 2]
ss = lambda x, lo, hi: np.clip((x - lo) / (hi - lo), 0, 1) ** 2 * (3 - 2 * np.clip((x - lo) / (hi - lo), 0, 1))
rt = b / np.maximum(r, .02); m = ss(r, .30, .42) * ss(rt, .70, .60) * ss(g / np.maximum(r, .02), .62, .70)      # 금실: 푸른빛이 적고(살색과 구별) 붉은 끈보다 노랗다
M = (cv2.GaussianBlur(m, (0, 0), 1.6) > .45).astype(np.uint8); M = cv2.morphologyEx(M, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(M, 8); small = st[:, cv2.CC_STAT_AREA] < 160; M[small[lab]] = 0
d = cv2.distanceTransform(M, cv2.DIST_L2, 5); y, x = np.mgrid[0:a.shape[0], 0:a.shape[1]].astype(np.float32)
band = lambda lo, hi: ss(d, lo - .8, lo + .8) * (1 - ss(d, hi - .8, hi + .8))
line = np.maximum.reduce([band(-1, 3.6), band(8.2, 11.0), band(16.5, 19.0), band(26, 28.5)])
hatch = .5 + .5 * np.sin((x + y * 1.7) * .95); keep = np.clip(line + (1 - line) * (.16 + .2 * hatch), 0, 1)
base = np.array([.085, .088, .098], np.float32)[None, None]; k = cv2.GaussianBlur(M.astype(np.float32), (0, 0), .8)[..., None]
gold = a * np.array([.86, .94, 1.0], np.float32) * 1.04; out = base + (gold - base) * keep[..., None]
o = a * (1 - k) + out * k; cv2.imwrite(P, (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 84]); print('금 무늬 %.1f%%' % (M.mean() * 100), os.path.getsize(P) // 1024, 'KB')
