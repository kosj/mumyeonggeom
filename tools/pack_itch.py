"""itch.io에 올릴 zip을 만든다: python3 tools/pack_itch.py [낼 곳.zip]
게임에 필요한 것만 넣는다(대본·도구·모델 원본·검사 파일은 뺀다). 넣기 전에 빌드가 최신인지, 넣은 뒤에 itch.io 한도와 빠진 그림·소리를 본다."""
import os, re, sys, zipfile
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.chdir(R)
OUT = sys.argv[1] if len(sys.argv) > 1 else 'build/the-nameless-sword-itch.zip'
KEEP = ['index.html', 'battle.js', 'i18n/en.js']; DIRS = ['images', 'audio', 'b3d']
MAXN, MAXT, MAXF, MAXP = 1000, 500e6, 200e6, 240   # itch.io HTML5 한도: 파일 수, 푼 크기, 파일 하나, 경로 길이
STORE = {'.avif', '.jpg', '.png', '.webp', '.mp3', '.ogg', '.m4a', '.woff2'}   # 이미 압축된 것은 그대로 담는다


def stop(m): print('멈춤:', m); raise SystemExit(1)


files = list(KEEP)
for d in DIRS:
    for a, _, fs in os.walk(d): files += [os.path.join(a, f).replace(os.sep, '/') for f in fs if not f.startswith('.')]
files.sort()
for f in files:
    if not os.path.isfile(f): stop('없는 파일 ' + f)
page = open('index.html', encoding='utf-8').read(); src = page + open('battle.js', encoding='utf-8').read()
newest = max(os.path.getmtime(os.path.join(a, f)) for d in ('script', 'tools/ext') for a, _, fs in os.walk(d) for f in fs)
if max(newest, os.path.getmtime('game.json'), os.path.getmtime('tools/engine.html')) > os.path.getmtime('index.html') + 1: stop('대본이나 엔진이 index.html 보다 새것입니다. python3 tools/build.py --strict 를 먼저 돌리세요')
have = set(files); low = {}
for f in files:
    if low.setdefault(f.lower(), f) != f: stop('대소문자만 다른 이름: %s, %s' % (f, low[f.lower()]))
miss = sorted({m for m in re.findall(r'["\'`](?:\./)?((?:images|audio|b3d|i18n)/[\w./-]+\.\w+)["\'`]', src) if m not in have})
if miss: stop('본문에 적혔는데 없는 파일: ' + ', '.join(miss[:8]))
if re.search(r'(?:src|href)=["\']/(?!/)', page): stop('맨 앞이 / 인 주소가 있습니다. itch.io는 하위 폴더에서 연다')
size = {f: os.path.getsize(f) for f in files}; total = sum(size.values()); big = max(size, key=size.get)
if len(files) > MAXN or total > MAXT or size[big] > MAXF or max(map(len, files)) > MAXP: stop('itch.io 한도를 넘습니다: 파일 %d, %.0fMB, 가장 큰 파일 %s' % (len(files), total / 1e6, big))
os.makedirs(os.path.dirname(OUT) or '.', exist_ok=True)
if os.path.exists(OUT): os.remove(OUT)
with zipfile.ZipFile(OUT, 'w') as z:
    for f in files:
        i = zipfile.ZipInfo(f, (2026, 1, 1, 0, 0, 0)); i.external_attr = 0o644 << 16; i.compress_type = zipfile.ZIP_STORED if os.path.splitext(f)[1] in STORE else zipfile.ZIP_DEFLATED
        z.writestr(i, open(f, 'rb').read())
with zipfile.ZipFile(OUT) as z: bad = z.testzip()
if bad: stop('zip 안의 파일이 깨졌습니다: ' + bad)
print('%s  %.1fMB · 파일 %d/%d · 푼 크기 %.1fMB/500MB · 가장 큰 파일 %s %.1fMB' % (OUT, os.path.getsize(OUT) / 1e6, len(files), MAXN, total / 1e6, big, size[big] / 1e6))
