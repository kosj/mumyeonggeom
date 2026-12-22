# 클립 원본(clips/*.json, export.mjs clip 의 결과)에서 쓸 구간만 잘라 게임이 읽는 한 파일로 묶는다:
#   python3 pack_clips.py clip_table.json b3d_src/clips.json   (그다음 node pack_models.mjs b3d_src ../b3d mj bh ng)
import sys, os, json, base64
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
table = json.load(open(sys.argv[1])); out = {}
cache = {}
REF = json.load(open(os.path.join(HERE, 'b3d_src', 'mj.json')))['rest'][0]   # 쉬는 자세의 뿌리 자리
for name, t in table.items():
    src = cache.setdefault(t['src'], json.load(open(os.path.join(HERE, 'clips', '%s.json' % t['src']))))
    fps = src['fps']; f0 = round(t.get('t0', 0) * fps); f1 = min(src['frames'], round(t.get('t1', src['dur']) * fps) + 1)
    rot = {b: base64.b64encode(base64.b64decode(v)[f0*8:f1*8]).decode() for b, v in src['rot'].items()}
    tr = {b: base64.b64encode(base64.b64decode(v)[f0*12:f1*12]).decode() for b, v in src['tr'].items()}
    out[name] = {'fps': fps, 'frames': f1 - f0, 'rot': rot, 'tr': tr, 'loop': t.get('loop', 0), 'hit': t.get('hit', []), 'reach': t.get('reach', 0), 'pos': t.get('pos', [])}
    # rm = 실제로 걸음을 옮기는 동작(VARCO Animate 의 inPlace=0). 앞으로 나간 거리를 뿌리에서 떼어 따로 담는다(게임이 그만큼 인물을 옮겨 발이 미끄러지지 않는다)
    # yaw = 동작이 앞이 아니라 비스듬히 나가면 그만큼 돌려 앞(+z)으로 맞춘다(도)
    if t.get('rm') or t.get('yaw'):
        p = np.frombuffer(base64.b64decode(tr['Root']), np.float32).reshape(-1, 3).copy(); th = np.radians(t.get('yaw', 0)); c, s = np.cos(th), np.sin(th)
        p[:, 0] -= p[0, 0]; p[:, 2] -= p[0, 2]; x, z = p[:, 0].copy(), p[:, 2].copy(); p[:, 0] = x * c + z * s; p[:, 2] = -x * s + z * c
        q = np.frombuffer(base64.b64decode(rot['Hips']), np.int16).reshape(-1, 4).astype(float) / 32767; hy, hw = np.sin(th / 2), np.cos(th / 2)
        X, Y, Z, W = q.T; q = np.stack([hw * X + hy * Z, hw * Y + hy * W, hw * Z - hy * X, hw * W - hy * Y], 1)
        rot['Hips'] = base64.b64encode(np.round(q * 32767).astype(np.int16).tobytes()).decode()
        if t.get('rm'):
            out[name]['rm'] = [round(float(v), 4) for v in p[:, 2]]; p[:, 2] = REF[2]; p[:, 0] += REF[0]
            if t.get('loop') == 1: p[:, 0] = REF[0]
        tr['Root'] = base64.b64encode(p.astype(np.float32).tobytes()).decode()
json.dump(out, open(sys.argv[2], 'w'), separators=(',', ':'))
print('clips', len(out), 'frames', sum(c['frames'] for c in out.values()), 'bytes', len(json.dumps(out)))
