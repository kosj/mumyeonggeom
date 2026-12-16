# 손·검 클로즈업 대조표: python3 dbg.py <spec.json> <out.jpg>
#   spec: {"model":"mj","cols":4,"shots":[{"label":"slash 0.85","clip":"slash","t":0.85,"bone":"RightHand","dir":[0.3,0.2,1],"dist":0.9,"axes":true}, …]}
#   shot 옵션은 src/debug.js 의 window.shot 을 본다.
import sys, base64, io, subprocess, time, math, json
import os
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
spec = json.load(open(sys.argv[1])); out = sys.argv[2]
subprocess.run(['npx', 'esbuild', 'src/debug.js', '--bundle', '--format=iife', '--outfile=debug.bundle.js', '--log-level=error'], check=True, cwd=HERE)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8771', '-d', os.path.dirname(HERE)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.goto('http://localhost:8771/battle-src/debug.html'); pg.wait_for_function('!!window.load')
        cur = None; ims = []
        for s in spec['shots']:
            m = s.get('model', spec.get('model', 'mj')); o = s.get('opt', spec.get('opt', {})); key = m + json.dumps(o)
            if key != cur: pg.evaluate('([m,o]) => window.load(m,o)', [m, o]); cur = key
            url = pg.evaluate('o => window.shot(o)', s); ims.append((s.get('label', ''), Image.open(io.BytesIO(base64.b64decode(url.split(',')[1])))))
        cols = spec.get('cols', 4); w, h = ims[0][1].size; rows = math.ceil(len(ims) / cols); sheet = Image.new('RGB', (cols * w, rows * h)); dr = ImageDraw.Draw(sheet)
        for i, (lb, im) in enumerate(ims): x, y = (i % cols) * w, (i // cols) * h; sheet.paste(im, (x, y)); dr.text((x + 5, y + 5), lb, fill=(255, 255, 0))
        sheet.save(out, quality=85); print(out, sheet.size, errs[:3]); b.close()
finally:
    srv.terminate()
