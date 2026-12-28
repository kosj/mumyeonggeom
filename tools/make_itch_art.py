"""itch.io 페이지 그림: python3 tools/make_itch_art.py [art|shots|캡처 이름 ...] → itch/ 아래 cover.png(630×500의 두 배), banner.png(960×320의 두 배), embed_bg.jpg(1280×720), shots/*.jpg(1280×720)
그림은 게임 안의 배경과 스탠딩만 쓴다. 화면 캡처는 영어 화면 그대로 찍는다."""
import sys, os, json, threading, http.server, functools
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); os.chdir(R); os.makedirs('itch/shots', exist_ok=True); WHAT = sys.argv[1:] or ['art', 'shots']


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f'http://127.0.0.1:{srv.server_port}/'
FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=EB+Garamond&family=Noto+Serif+KR:wght@900&display=block">'
BASE = 'body{margin:0;overflow:hidden;background:#0a0908;color:#f6eedd;position:relative}div,img{position:absolute}.t{font:700 1px/0.98 "Cormorant Garamond";text-shadow:0 2px 14px rgba(0,0,0,.55);white-space:nowrap}.s{background:#a8231b;color:#fbf3e4;font:900 1px/1 "Noto Serif KR";border-radius:2px;white-space:nowrap}.g{font:400 1px/1.3 "EB Garamond";color:#e9dfca;white-space:nowrap}'
ART = {
    'cover.png': (630, 500, 2, '''<div style="inset:0;background:url(images/anim/bg_peak.jpg) 34% 30%/auto 122%"></div>
<div style="inset:0;background:linear-gradient(90deg,rgba(10,8,7,.50),rgba(10,8,7,.05) 62%),linear-gradient(180deg,rgba(10,8,7,0) 48%,rgba(10,8,7,.86))"></div>
<img src="images/ch/mj_ser.webp" style="height:640px;right:-92px;top:14px;filter:drop-shadow(0 0 22px rgba(12,9,7,.6)) contrast(1.05)">
<div style="inset:0;background:linear-gradient(180deg,rgba(10,8,7,0) 60%,rgba(10,8,7,.72))"></div>
<div class="s" style="left:36px;top:182px;font-size:21px;letter-spacing:8px;padding:9px 6px 11px 14px">無名劍</div>
<div class="t" style="left:33px;top:236px;font-size:78px">The<br>Nameless<br>Sword</div>'''),
    'banner.png': (960, 320, 2, '''<div style="inset:0;background:url(images/anim/bg_peak.jpg) 50% 34%/100% auto"></div>
<div style="inset:0;background:linear-gradient(180deg,rgba(18,14,12,.10),rgba(18,14,12,.34) 60%,#120e0c)"></div>
<div class="s" style="left:50%;transform:translateX(-50%);top:92px;font-size:20px;letter-spacing:9px;padding:8px 5px 10px 14px">無名劍</div>
<div class="t" style="left:0;right:0;text-align:center;top:138px;font-size:86px">The Nameless Sword</div>
<div class="g" style="left:0;right:0;text-align:center;top:236px;font-size:23px">A wuxia visual novel you play in the browser</div>'''),
    'embed_bg.jpg': (1280, 720, 1, '''<div style="inset:0;background:url(images/anim/bg_peak.jpg) 50% 50%/cover"></div><div style="inset:0;background:radial-gradient(60% 60% at 50% 50%,rgba(10,8,7,.62),rgba(10,8,7,.30))"></div>
<div class="t" style="left:0;right:0;text-align:center;top:150px;font-size:92px">The Nameless Sword</div>'''),
}
# 화면 캡처: 이름, 원문 대사의 앞머리(대사·선택지) 또는 '전투:초'. 줄거리의 뒷부분이 드러나는 장면은 넣지 않는다
SHOTS = [('1_river', '?설하 님은 누구를 보내신'), ('2_bamboo', 'bamboo:11.6'), ('3_prologue', '아버지:무진아. 숨을 세어라'), ('4_spar', 'spar:10.2'), ('5_breath', 'train:8.0'), ('6_snow', 'final:28.6')]


def find(S, key):
    if key[0] == '?': return next(i for i, n in enumerate(S) if isinstance(n, dict) and n.get('c') and n['c'][0]['t'].startswith(key[1:]))
    return next(i for i, n in enumerate(S) if isinstance(n, list) and n[0] == key.split(':')[0] and n[1].startswith(key.split(':')[1]))


with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'])
    if 'art' in WHAT:
        for n, (w, h, k, body) in ART.items():
            if n in WHAT or not any(x in ART for x in WHAT):
                open('build/_art.html', 'w', encoding='utf-8').write(f'<!DOCTYPE html><meta charset="utf-8"><base href="{U}">{FONT}<style>{BASE}body{{width:{w}px;height:{h}px}}</style><body>{body}')
                q = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=k); q.goto(U + 'build/_art.html'); q.evaluate('document.fonts.ready'); q.wait_for_timeout(500)
                q.screenshot(path='itch/' + n, **({'type': 'jpeg', 'quality': 88} if n.endswith('jpg') else {})); q.close(); print(n, w * k, h * k, os.path.getsize('itch/' + n) // 1024, 'KB')
        if os.path.exists('build/_art.html'): os.remove('build/_art.html')
    for n, k in SHOTS:
        if 'shots' not in WHAT and n not in WHAT: continue
        q = b.new_page(viewport={'width': 1280, 'height': 720}); bt = k.split(':')[0] if k[0] != '?' and k.split(':')[0].isascii() else ''
        if bt: q.add_init_script('window.__fullBattle=1; window.__bManual=1;')
        q.goto(U + 'index.html'); q.wait_for_timeout(1500); q.mouse.click(10, 10); S = json.loads(open('build/S.gen.js', encoding='utf-8').read().split('=', 1)[1].rsplit(';', 1)[0])
        i = next(i for i, x in enumerate(S) if isinstance(x, dict) and x.get('act') == 'battle' and x.get('a') == bt) if bt else find(S, k)
        q.evaluate("i=>{ st=fresh(); st.i=i; store(SAVE,st); if(L!=='en') setLang('en'); location.hash='#play'; }", i)
        if bt:
            q.wait_for_function('()=>window.VNBattle && VNBattle.current && VNBattle.current.fighters.length && VNBattle.current.began', timeout=60000); q.wait_for_timeout(400)
            q.evaluate('async n=>{ const b=VNBattle.current; for(let k=0;k<n;k++){ if(b.dead||b.done) break; b.tick(1/30, k>=n-2); await new Promise(r=>setTimeout(r,0)); } }', round(float(k.split(':')[1]) * 30))
        else: q.wait_for_timeout(6500); q.evaluate('()=>{ if(typing) finishType(); }'); q.wait_for_timeout(900)
        q.screenshot(path=f'itch/shots/{n}.jpg', type='jpeg', quality=90); q.close(); print(n, i)
    b.close()
