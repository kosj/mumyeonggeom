"""itch.io처럼 다른 주소의 틀(iframe) 안, 하위 폴더에서 zip 속 게임을 열어 본다: python3 tools/itch_check.py <zip> <캡처 폴더> [wide|phone|phonewide|blocked|narrow ...]
보는 것: 제목 화면, 자판으로 넘기기, 소리, 저장하고 다시 열기, 3D 전투, 전체 화면 단추, 오류와 빠진 파일. blocked 는 저장소를 막은 브라우저(사생활 모드)."""
import sys, os, json, zipfile, tempfile, threading, http.server, functools
from playwright.sync_api import sync_playwright
ZIP, OUT = sys.argv[1:3]; MODES = sys.argv[3:] or ['wide', 'phone', 'phonewide', 'blocked', 'narrow']; os.makedirs(OUT, exist_ok=True)
SIZE = {'wide': (1280, 720), 'phone': (390, 844), 'phonewide': (844, 390), 'blocked': (1280, 720), 'narrow': (960, 540)}
ALLOW = 'autoplay; fullscreen *; geolocation; microphone; camera; midi; monetization; xr-spatial-tracking; gamepad; gyroscope; accelerometer; xr; cross-origin-isolated; web-share'


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def serve(d):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s.server_port


tmp = tempfile.mkdtemp(); game = os.path.join(tmp, 'cdn', 'html', '1234567'); host = os.path.join(tmp, 'host'); os.makedirs(game); os.makedirs(host)
with zipfile.ZipFile(ZIP) as z: z.extractall(game)
pg_, ph = serve(os.path.join(tmp, 'cdn')), serve(host)
fail = 0
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'])
    for m in MODES:
        W, HH = SIZE[m]; mob = m.startswith('phone')
        open(os.path.join(host, m + '.html'), 'w').write(f'<!DOCTYPE html><meta name="viewport" content="width=device-width"><body style="margin:0;background:#333"><iframe id="g" src="http://127.0.0.1:{pg_}/html/1234567/index.html" width="{W}" height="{HH}" style="border:0;display:block" allow="{ALLOW}" allowfullscreen scrolling="no"></iframe><div style="height:900px"></div>')
        c = b.new_context(viewport={'width': W, 'height': HH}, has_touch=mob, is_mobile=mob, device_scale_factor=1, locale='en-US'); q = c.new_page(); err, bad = [], []
        q.on('pageerror', lambda e: err.append(str(e))); q.on('console', lambda k: err.append(k.text) if k.type == 'error' else None); q.on('response', lambda r: bad.append((r.status, r.url)) if r.status >= 400 else None)
        if m == 'blocked': c.add_init_script("if(self!==top) Object.defineProperty(window,'localStorage',{get(){ throw new DOMException('blocked','SecurityError'); }});")
        c.add_init_script("window.__on=[]; const _p=HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play=function(){ const r=_p.call(this); r && r.then(()=>__on.push(this.currentSrc.split('/').pop()),()=>{}); return r; };")
        q.goto(f'http://localhost:{ph}/{m}.html'); f = next(x for x in q.frames if '1234567' in x.url); q.wait_for_timeout(2600); r = {'mode': m}
        q.screenshot(path=f'{OUT}/{m}_1title.jpg', type='jpeg', quality=88)
        tap = (lambda e: e.tap()) if mob else (lambda e: e.click())
        r['가로 넘침'] = f.evaluate('document.documentElement.scrollWidth-innerWidth'); tap(f.locator('text=New Game').first); q.wait_for_timeout(3000)
        for k in range(12):
            if mob: q.touchscreen.tap(W * .5, HH * .86)
            else: q.keyboard.press('Space')
            q.wait_for_timeout(420)
        r['줄'] = f.evaluate('st.i'); r['틀 밖이 밀림'] = q.evaluate('scrollY'); r['소리'] = sorted(set(f.evaluate('__on')))[:6]; q.screenshot(path=f'{OUT}/{m}_2play.jpg', type='jpeg', quality=88)
        at = f.evaluate('st.i'); q.reload(); q.wait_for_timeout(2600); f = next(x for x in q.frames if '1234567' in x.url); q.screenshot(path=f'{OUT}/{m}_3again.jpg', type='jpeg', quality=88); r['다시 열면'] = f.evaluate("({줄: (load(SAVE,{})||{}).i, 이어하기: /Continue/.test(document.body.innerText)})"); r['저장된 줄'] = at
        if m != 'blocked' and r['다시 열면']['줄'] != at: fail += 1
        tap(f.locator('text=Continue').first) if r['다시 열면']['이어하기'] else tap(f.locator('text=New Game').first); q.wait_for_timeout(1500)
        i = f.evaluate("S.findIndex(n=>n&&n.act==='battle'&&n.a==='bamboo')"); f.evaluate("i=>{ st=fresh(); st.i=i; store(SAVE,st); window.__bManual=1; window.__fullBattle=1; location.hash=''; setTimeout(()=>location.hash='#play',60); }", i)
        try:
            f.wait_for_function('()=>window.VNBattle && VNBattle.current && VNBattle.current.fighters.length && VNBattle.current.began', timeout=60000)
            f.evaluate("async ()=>{ const b=VNBattle.current; for(let k=0;k<150;k++){ if(b.dead||b.done) break; b.tick(1/30, k>=148); await new Promise(r=>setTimeout(r,0)); } }"); r['전투'] = 'ok'
        except Exception as e: r['전투'] = str(e)[:90]; fail += 1
        q.screenshot(path=f'{OUT}/{m}_4battle.jpg', type='jpeg', quality=88)
        if not mob:
            f.evaluate("location.hash=''"); q.wait_for_timeout(700); f.evaluate("location.hash='#play'"); q.wait_for_timeout(300); f.evaluate("st=fresh(); st.i=5; store(SAVE,st); location.hash=''"); q.wait_for_timeout(500); f.evaluate("location.hash='#play'"); q.wait_for_timeout(1500); q.keyboard.press('Escape'); q.wait_for_timeout(500)
            if f.locator('#full').is_visible(): f.locator('#full').scroll_into_view_if_needed(); f.locator('#full').click(); q.wait_for_timeout(900); r['전체 화면'] = f.evaluate('!!document.fullscreenElement'); q.screenshot(path=f'{OUT}/{m}_5full.jpg', type='jpeg', quality=88)
            else: r['전체 화면'] = '단추 없음'
        r['오류'] = list(dict.fromkeys(err))[:4]; r['404'] = bad[:4]; fail += bool(err) + bool(bad); print(json.dumps(r, ensure_ascii=False)); c.close()
    b.close()
print('통과' if not fail else '문제 %d' % fail); raise SystemExit(bool(fail))
