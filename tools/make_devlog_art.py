"""Devlog에 넣을 그림: python3 tools/make_devlog_art.py → itch/devlog/cover.jpg(대표 이미지 1280×720의 두 배), 1_story.jpg, 2_fights.jpg
게임 안의 그림과 itch/shots/ 의 화면 캡처만 쓴다(먼저 make_itch_art.py shots 를 돌린다). 3_faces.jpg 는 옛 모델과 새 모델을 같은 순간에 찍어 나란히 놓은 것이라 다시 만들 수 없다."""
import os, threading, http.server, functools
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); os.chdir(R); os.makedirs('itch/devlog', exist_ok=True); INK = (18, 14, 12)


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f'http://127.0.0.1:{srv.server_port}/'
HTML = f'''<!DOCTYPE html><meta charset="utf-8"><base href="{U}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=EB+Garamond&family=Noto+Serif+KR:wght@900&display=block">
<style>body{{margin:0;width:1280px;height:720px;overflow:hidden;background:#120e0c;color:#f6eedd;position:relative}}div{{position:absolute}}</style>
<div style="inset:0;background:url(images/anim/bg_gate_father.jpg) 50% 40%/cover"></div>
<div style="inset:0;background:linear-gradient(180deg,rgba(18,14,12,.18),rgba(18,14,12,0) 34%,rgba(18,14,12,.55) 70%,rgba(18,14,12,.94))"></div>
<div style="left:64px;bottom:178px;background:#a8231b;color:#fbf3e4;font:900 25px/1 'Noto Serif KR';letter-spacing:10px;padding:10px 6px 13px 17px;border-radius:2px">無名劍</div>
<div style="left:60px;bottom:76px;font:700 104px/.95 'Cormorant Garamond';text-shadow:0 3px 18px rgba(0,0,0,.6);white-space:nowrap">The Nameless Sword</div>
<div style="left:65px;bottom:38px;font:400 27px/1.2 'EB Garamond';color:#e9dfca;white-space:nowrap">Out now. A wuxia visual novel you play in your browser</div>'''
open('build/_devlog.html', 'w', encoding='utf-8').write(HTML)
with sync_playwright() as p:
    b = p.chromium.launch(); q = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=2); q.goto(U + 'build/_devlog.html'); q.evaluate('document.fonts.ready'); q.wait_for_timeout(600); q.screenshot(path='itch/devlog/cover.jpg', type='jpeg', quality=91); b.close()
os.remove('build/_devlog.html')
Image.open('itch/shots/1_river.jpg').resize((1920, 1080), Image.LANCZOS).save('itch/devlog/1_story.jpg', quality=91)
W, Hh, G = 955, 537, 10; o = Image.new('RGB', (W * 2 + G, Hh * 2 + G), INK)
for i, n in enumerate(('2_bamboo', '4_spar', '5_breath', '6_snow')): o.paste(Image.open(f'itch/shots/{n}.jpg').resize((W, Hh), Image.LANCZOS), ((W + G) * (i % 2), (Hh + G) * (i // 2)))
o.save('itch/devlog/2_fights.jpg', quality=91)
for n in ('cover', '1_story', '2_fights', '3_faces'):
    f = f'itch/devlog/{n}.jpg'
    if os.path.exists(f): print(f, Image.open(f).size, os.path.getsize(f) // 1024, 'KB')
