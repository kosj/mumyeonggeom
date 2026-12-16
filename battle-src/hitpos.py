# 닿는 순간마다 칼끝·손·골반 위치를 재서 clip_table.json 의 pos 에 적는다(공격자가 설 거리와 몸을 틀 각도를 여기서 구한다): python3 hitpos.py clip_table.json
import sys, subprocess, time, json
import os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(sys.argv[1]))
subprocess.run(['npx', 'esbuild', 'src/debug.js', '--bundle', '--format=iife', '--outfile=debug.bundle.js', '--log-level=error'], check=True, cwd=HERE)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8771', '-d', os.path.dirname(HERE)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(); pg.goto('http://localhost:8771/battle-src/debug.html'); pg.wait_for_function('!!window.load')
        pg.evaluate('([m,o]) => window.load(m,o)', ['mj', {'sword': {'len': 0.44}}])
        for n, c in T.items():
            if c.get('hit'):
                c['pos'] = pg.evaluate('([n,t]) => window.hitInfo(n,t)', [n, c['hit']])
                c.pop('arc', None); c.pop('arcLen', None); print(n, c['pos'])
        b.close()
finally:
    srv.terminate()
json.dump(T, open(sys.argv[1], 'w'), indent=1)
# 그다음: python3 pack_clips.py clip_table.json ../b3d/clips.json
