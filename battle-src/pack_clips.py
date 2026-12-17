# 클립 원본(clips/*.json, export.mjs clip 의 결과)에서 쓸 구간만 잘라 게임이 읽는 한 파일로 묶는다:
#   python3 pack_clips.py clip_table.json b3d_src/clips.json   (그다음 node pack_models.mjs b3d_src ../b3d mj bh ng)
import sys, os, json, base64
HERE = os.path.dirname(os.path.abspath(__file__))
table = json.load(open(sys.argv[1])); out = {}
cache = {}
for name, t in table.items():
    src = cache.setdefault(t['src'], json.load(open(os.path.join(HERE, 'clips', '%s.json' % t['src']))))
    fps = src['fps']; f0 = round(t.get('t0', 0) * fps); f1 = min(src['frames'], round(t.get('t1', src['dur']) * fps) + 1)
    rot = {b: base64.b64encode(base64.b64decode(v)[f0*8:f1*8]).decode() for b, v in src['rot'].items()}
    tr = {b: base64.b64encode(base64.b64decode(v)[f0*12:f1*12]).decode() for b, v in src['tr'].items()}
    out[name] = {'fps': fps, 'frames': f1 - f0, 'rot': rot, 'tr': tr, 'loop': t.get('loop', 0), 'hit': t.get('hit', []), 'reach': t.get('reach', 0), 'pos': t.get('pos', [])}
json.dump(out, open(sys.argv[2], 'w'), separators=(',', ':'))
print('clips', len(out), 'frames', sum(c['frames'] for c in out.values()), 'bytes', len(json.dumps(out)))
