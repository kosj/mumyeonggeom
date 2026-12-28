"""흑의인 옷(b3d/mask.webp)의 회색 얼룩을 고르게 한다(한 번만 돌린다).
  python3 tools/even_cloth.py
같은 검은 옷인데 조각마다 밝기가 두 배까지 달라 바지가 희끗희끗한 위장 무늬로 보였다. 살과 붉은 띠는 두고, 무채색 천만 넓은 밝기를 가운데값으로 모은다(바느질과 결은 남는다)."""
import os
import numpy as np
from PIL import Image
import cv2
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'b3d', 'mask.webp')
a = np.asarray(Image.open(P).convert('RGB')).astype(np.float32); l = a @ np.array([.3, .59, .11], np.float32); sat = a.max(2) - a.min(2)
m = ((sat < 16) & (l < 125)).astype(np.float32); m = cv2.erode(m, np.ones((3, 3), np.uint8)); g = lambda z, s: cv2.GaussianBlur(z, (0, 0), s)
low = g(l * m, 11) / np.maximum(g(m, 11), 1e-3); mid = float(np.median(l[m > 0])); k = np.clip((mid / np.maximum(low, 6)) ** .72, .45, 1.9); w = g(m, 2)[..., None] * m[..., None]
o = a * (1 + (k[..., None] - 1) * w); print('가운데 밝기', round(mid, 1), '| 넓은 밝기의 퍼짐', round(float(np.std(low[m > 0])), 1), '→', round(float(np.std((g((o @ np.array([.3, .59, .11], np.float32)) * m, 11) / np.maximum(g(m, 11), 1e-3))[m > 0])), 1))
Image.fromarray(np.clip(o + .5, 0, 255).astype(np.uint8)).save(P, quality=88, method=6)
