#!/usr/bin/env python3
"""스탠딩이 튀는지 잰다: python3 tools/stage_jump.py [게임 폴더] [--size 390x844]
음성이 있고 스탠딩이 나오는 줄을 모두 틀어 놓고, 그림판(#stage)에서 인물이 차지한 맨 윗줄의 높이를 프레임마다 읽는다.
다 들어온 뒤에 한 프레임에 화면 높이의 1.5% 넘게 움직이면 실패(끝낼 때 코드 1)."""
import argparse, json, re, subprocess, sys, time
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser(); ap.add_argument('root', nargs='?', default='.'); ap.add_argument('--size', default='960x540'); ap.add_argument('--secs', type=float, default=3.6); ap.add_argument('--only', default='')
a = ap.parse_args(); W, H = map(int, a.size.split('x')); port = str(8860 + __import__('os').getpid() % 90)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', port, '-d', a.root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.7); bad = []; quiet = []; none = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader']); pg = b.new_page(viewport={'width': W, 'height': H})
        # 그린 뒤에도 읽을 수 있게 버퍼를 남긴다
        pg.add_init_script("const g=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(k,o){ return g.call(this,k,/webgl/.test(k)?Object.assign({},o,{preserveDrawingBuffer:true}):o); };")
        pg.goto('http://localhost:%s/index.html' % port); pg.wait_for_timeout(1500); pg.mouse.click(10, 10)
        lines = [int(x) for x in a.only.split(',') if x] or pg.evaluate("S.map((n,i)=>Array.isArray(n) && n[0] && /^v_/.test(n[2]||'') && Stage.has(n[0]) ? i : -1).filter(i=>i>=0)")
        for i in lines:
            pg.evaluate("([i])=>{ st = fresh(); st.i = i; store(SAVE, st); if(L!=='ko') setLang('ko'); location.hash = ''; }", [i]); pg.wait_for_timeout(120); pg.evaluate("location.hash = '#play'")
            r = pg.evaluate("""async (secs)=>{ const c = document.getElementById('stage'), k = document.createElement('canvas'); k.width = 48; k.height = 270; const x = k.getContext('2d', {willReadFrequently:true}), out = [], t0 = performance.now(); if(!c) return null;
              await new Promise(res=>{ const f=()=>{ x.clearRect(0,0,48,270); x.drawImage(c,0,0,48,270); const d = x.getImageData(0,0,48,270).data; let top = 270; for(let y=0;y<270&&top===270;y++) for(let q=0;q<48;q++) if(d[(y*48+q)*4+3]>150){ top = y; break; } const s = Stage.info(); if(s.length && s.every(v => v.a > .98)) out.push([top/270, Math.max(...s.map(v => v.en))]); if(performance.now()-t0<secs*1000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); }); return out; }""", a.secs)
            if not r: print(i, '스탠딩 없음(그림 컷)'); none.append(i); continue
            q = [v[0] for v in r if v[0] < .99]; en = max([v[1] for v in r] or [0]); j = max([abs(y - z) for y, z in zip(q, q[1:])] or [0]); s = (max(q) - min(q)) if q else 0
            if en < .5: quiet.append(i)
            if j > .015 or s > .06: bad.append(i)
            print(i, 'n', len(r), 'jump %.3f range %.3f voice %.2f' % (j, s, en), '← 튄다' if i in bad else '')
        b.close()
finally: srv.terminate()
print('bad', bad, '소리가 작아 못 잰 줄', quiet); seen = len(lines) - len(none); sys.exit(1 if bad or not seen or len(quiet) > seen / 2 else 0)
