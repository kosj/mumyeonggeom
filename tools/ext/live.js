/* ===== 3-1. 살아 있는 배경: 그림 한 장을 깊이 지도(images/anim/d_*.webp, tools/make_depth.py)로 나눠
   카메라가 천천히 움직이며 앞뒤가 다르게 밀리고, 불은 일렁이고, 물은 흔들리고, 천은 나부끼고, 안개와 빛줄기가 흐르고, 눈이 깊이 사이로 내린다.
   WebGL 이 없거나 느리거나 '움직임 줄이기'·'감정 연출 끔'이면 아래 깔린 <img>(CSS 카메라)가 그대로 보인다. ===== */
const Live = (() => {
  const cv = document.createElement("canvas"); cv.id = "live"; cv.setAttribute("aria-hidden", "true");
  let gl = null, prog = null, U_ = {}, bad = false, raf = 0, on = false, cur = null, old = null, mixT0 = 0, mixD = 1100, scale = 1, slow = 0, lastT = 0, acc = 0, cnt = 0, host = null, mode = "";
  const force = () => !!window.__live;
  let last = null, spk = ""; const maps = {}, texs = new Map();                      // 지도 Image, 그림 텍스처(최근 6장만)
  const mood = {s:1, b:1, c:1, w:0}, MOOD = {blue:[.58,.88,.97,0], warm:[1.08,1.04,1,.16], joy:[1.14,1.06,1,0], ang:[1.16,.98,1.1,0], dim:[.78,.82,1,0], think:[.9,.93,1,0], ser:[.82,1,1.1,0]};
  const ptr = {x:0, y:0, tx:0, ty:0};
  const FS = `precision highp float;
uniform sampler2D uI, uM; uniform vec4 uView; uniform vec2 uCam; uniform float uT, uA, uZ, uFire, uSnow, uAsp; uniform vec4 uFog, uGrade; uniform vec4 uRay; uniform vec3 uRayC; uniform vec2 uFocus;
varying vec2 v;
float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return n(p)*.55 + n(p*2.1+3.7)*.28 + n(p*4.3+9.1)*.17; }
float snow(vec2 q, float s, float sp, float seed){
  q = q*s + vec2(sin(uT*.35+seed)*.5 + uT*.16*sp, -uT*sp); vec2 i = floor(q), f = fract(q)-.5; float r = h(i+seed);
  vec2 c = vec2(r-.5, h(i+seed+7.7)-.5)*.62; float d = length((f-c)*vec2(1.0,.86)), z = .035+.075*h(i+seed+3.1); return step(.42, r)*smoothstep(z, z*.25, d); }
void main(){
  vec2 uv = uView.xy + (v-.5)*uView.zw;                    // 카메라가 보는 네모
  float d = texture2D(uM, uv).r;
  for(int k=0;k<3;k++){ vec2 q = uv + (uCam + (uv-uFocus)*uZ)*(.5-d); d = mix(d, texture2D(uM, q).r, .6); }   // 옮겨 온 자리의 깊이를 다시 읽어 앞뒤 경계를 맞춘다
  uv += (uCam + (uv-uFocus)*uZ)*(.5-d);
  vec4 m = texture2D(uM, uv); d = m.r;
  float w = clamp((m.b-.502)*2.0, 0.0, 1.0), s = clamp((.502-m.b)*2.0, 0.0, 1.0); w = smoothstep(.03, .5, w); s *= step(.02, s);
  vec2 o = vec2(0);
  float gust = .55 + .45*n(vec2(uT*.23, uv.x*1.5));
  o.x += s*gust*(sin(uT*1.25 + uv.y*9.0 + uv.x*5.0)*.0052 + sin(uT*2.3 + uv.y*21.0)*.0018); o.y += s*gust*sin(uT*1.6 + uv.x*13.0)*.0016;
  o.x += w*(n(vec2(uv.x*14.0, uv.y*30.0 - uT*.7))-.5)*.0045; o.y += w*(n(vec2(uv.x*24.0 + uT*.5, uv.y*34.0))-.5)*.0035;
  float hz = texture2D(uM, uv + vec2(0.0,.05)).g*uFire;     // 불 위로 오르는 아지랑이
  o += hz*vec2(n(vec2(uv.x*34.0, uv.y*26.0 + uT*2.6))-.5, n(vec2(uv.x*30.0+5.0, uv.y*22.0 + uT*2.2))-.5)*.0062;
  uv += o;
  vec3 c = texture2D(uI, uv).rgb; float g = texture2D(uM, uv).g*uFire, L = dot(c, vec3(.3,.59,.11));
  float fl = n(vec2(uT*5.2, floor(uv.x*4.0)*3.1))*.6 + n(vec2(uT*11.0, 4.0))*.4 - .5;
  c *= 1.0 + g*(fl*.62 + .06); c += vec3(1.0,.42,.12)*g*g*(.10 + fl*.16);
  c += w*smoothstep(.62, .95, n(vec2(uv.x*60.0 + uT*.7, uv.y*150.0 - uT*.9)))*smoothstep(.12, .6, L)*vec3(.24,.22,.18);   // 물비늘
  float far = pow(1.0-d, 1.6), low = smoothstep(.12, .72, v.y);
  float fg = smoothstep(.34, .82, fbm(vec2(uv.x*2.6 - uT*.022, uv.y*4.2 + uT*.006))*.7 + fbm(vec2(uv.x*1.3 + uT*.013 + 4.0, uv.y*5.4))*.5);
  c = mix(c, uFog.rgb*(.55+.45*dot(c, vec3(.333))+.12), fg*far*low*uFog.a);
  if(uRay.z > 0.0){ vec2 q = (uv - uRay.xy)*vec2(1.7778, 1.0); float a = atan(q.x, q.y), r = length(q);
    float b = n(vec2(a*7.0 + uT*.05, uT*.09))*.6 + n(vec2(a*17.0 - uT*.07, 3.0))*.4;
    c += uRayC*uRay.z*smoothstep(.36, .92, b)*smoothstep(.02, .4, r)*exp(-r*1.25)*(1.0-d*.62)*.5; c += uRayC*uRay.z*exp(-r*6.0)*(.15 + .04*sin(uT*.7)); }
  if(uSnow > 0.0){ vec2 q = v*vec2(uAsp, 1.0); q.y = -q.y; q -= uCam*vec2(1.0,-1.0)*3.0; q.y = -q.y;
    float a = snow(q, 15.0, .9, 1.3)*(1.0-smoothstep(.24, .44, d))*.55 + snow(q, 9.5, .95, 5.1)*(1.0-smoothstep(.42, .62, d))*.7 + snow(q, 6.0, 1.05, 9.4)*(1.0-smoothstep(.70, .90, d))*.8; c = mix(c, vec3(.94,.96,1.0), a*uSnow*.8); }
  float l2 = dot(c, vec3(.3,.59,.11)); c = mix(vec3(l2), c, uGrade.x)*uGrade.y; c = (c-.5)*uGrade.z+.5; c *= mix(vec3(1.0), vec3(1.07,1.0,.86), uGrade.w);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0)*uA, uA); }`;
  function init(){
    if(gl || bad) return !bad;
    try{
      gl = cv.getContext("webgl", {alpha:true, premultipliedAlpha:true, antialias:false, powerPreference:"low-power"}); if(!gl) throw new Error("webgl 없음");
      const hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT), fs = hp && hp.precision > 0 ? FS : FS.replace("highp", "mediump");
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if(!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a, 0.0, 1.0); }")); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
      gl.bindAttribLocation(prog, 0, "a"); gl.linkProgram(prog); if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog)); gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      ["uI","uM","uView","uCam","uT","uA","uZ","uFire","uSnow","uAsp","uFog","uGrade","uRay","uRayC","uFocus"].forEach(k => U_[k] = gl.getUniformLocation(prog, k));
      gl.uniform1i(U_.uI, 0); gl.uniform1i(U_.uM, 1); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      cv.addEventListener("webglcontextlost", e => { e.preventDefault(); fail(); });
      return true;
    }catch(e){ console.warn("살아 있는 배경을 쓰지 않습니다:", e.message); fail(); return false; }
  }
  function fail(){ bad = true; hide(); }
  function hide(){ on = false; cancelAnimationFrame(raf); raf = 0; cv.classList.remove("on"); if(host) host.classList.remove("lv"); cur = old = null; }
  function tex(img){
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);   // file:// 로 열면 여기서 막힌다 → fail()
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR],[gl.TEXTURE_MAG_FILTER, gl.LINEAR],[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]));
    return t;
  }
  const keyOf = src => { const m = /bg_([a-zA-Z0-9_]+)\.(?:jpg|avif|webp|png)/.exec(src||""); return m ? m[1] : ""; };
  function load(src){                                     // 지도 미리 받기(엔진의 preload 와 showScene 이 부른다)
    const k = keyOf(src); if(!k || !LIVE[k] || bad || location.protocol==="file:") return Promise.resolve(null);
    if(maps[k]) return maps[k].p;
    const im = new Image(), o = maps[k] = {im, ok:false}; o.p = new Promise(r => { im.onload = () => { o.ok = true; (im.decode ? im.decode() : Promise.resolve()).then(() => r(im), () => r(im)); }; im.onerror = () => { delete maps[k]; r(null); }; }); im.src = "images/anim/d_" + k + ".webp"; return o.p;
  }
  const usable = () => !bad && !reduce && conf.emo && location.protocol !== "file:" && (force() || !navigator.webdriver);
  /* 그림 바꾸기: same=표정만 바뀐 같은 구도(카메라를 이어받는다), o.fade=겹치는 시간(ms), o.host=올려 둘 자리 */
  function show(img, src, same, o){
    o = o || {}; last = [img, src, same, o]; const k = keyOf(src), c = LIVE[k], mp = maps[k];
    if(!usable() || !c || !mp || !mp.ok || !img.naturalWidth || !init()){ hide(); return false; }
    try{
      let t = texs.get(k); if(!t){ t = {i:tex(img), m:tex(mp.im)}; texs.set(k, t); while(texs.size > 6){ const f = texs.keys().next().value; if(cur && cur.k===f || old && old.k===f) break; const x = texs.get(f); gl.deleteTexture(x.i); gl.deleteTexture(x.m); texs.delete(f); } } else { texs.delete(k); texs.set(k, t); }
      const now = performance.now(), hst = o.host || $("scene"); if(hst !== host || cv.parentNode !== hst){ if(host) host.classList.remove("lv"); host = hst; host.insertBefore(cv, o.before || $("stage")); cur = null; }
      if(cur && cur.k===k){ return true; }
      old = cur; const dir = Math.random() < .5 ? 1 : -1;
      cur = {k, c, t, t0: same && old ? old.t0 : now, dir: same && old ? old.dir : dir, ph: Math.random()*6}; mixT0 = old ? now : -1e9; mixD = o.fade || (same ? 500 : 1100);
      host.classList.add("lv"); cv.classList.add("on"); on = true; if(!raf) raf = requestAnimationFrame(frame); return true;
    }catch(e){ console.warn("살아 있는 배경:", e.message); fail(); return false; }
  }
  const ez = k => k*k*(3-2*k);
  function layer(L, a, now, W, H){
    const c = L.c, t = (now - L.t0)/1000, asp = W/H, A = 16/9, por = asp < 1.25;
    const f = c.f || [50, 50], cg = !!c.z, z = c.z || [1.035, 1.075], k = cg ? 1 - Math.pow(1 - Math.min(1, t/20), 2.2) : .5 - .5*Math.cos(t/17*Math.PI), br = Math.sin(t*.32 + L.ph)*.006;   // 그림 컷: 한 번 천천히 다가가고(물러나고) 숨쉬듯, 배경: 느리게 오간다
    const zm = z[0] + (z[1]-z[0])*k + br + .02; let w = Math.min(1, asp/A)/zm, h = Math.min(1, A/asp)/zm;
    let cx = .5, cy = .5; const fx = f[0]/100, fy = f[1]/100;
    if(cg){ cx = .5 + (fx-.5)*(por ? 1 : .35 + .65*k*(z[1] > z[0] ? 1 : 0)); cy = .5 + (fy-.5)*(.3 + .7*k); if(por) cx += L.dir*.035*(k-.5);
      if(por && c.pp){ const q = ez(Math.max(0, Math.min(1, (t-.8)/3.2))); cx = c.pp[0] + (c.pp[1]-c.pp[0])*q; }   // 세로 화면: 두 얼굴이 멀리 떨어진 그림은 한쪽에서 다른 쪽으로 훑는다
      if(por && c.who){ const to = c.who[spk]; if(to !== undefined) L.to = to; if(L.to !== undefined){ if(L.px === undefined) L.px = t < .3 ? L.to : cx; L.px += (L.to - L.px)*(1 - Math.exp(-Math.min(.1, (now - (L.pt || now))/1000)*2.4)); cx = L.px; } L.pt = now; } }   // 말하는 사람이 정해져 있으면 그 얼굴로 옮겨 간다
    else if(por) cx = .5 + L.dir*(c.pan || .24)*(k*2-1);
    else cx = .5 + L.dir*.012*(k*2-1);
    const m = .012; cx = Math.max(w/2+m, Math.min(1-w/2-m, cx)); cy = Math.max(h/2+m, Math.min(1-h/2-m, cy));
    const sway = por ? .8 : 1, ox = (Math.sin(t*.21 + L.ph)*.011 + L.dir*(k-.5)*(cg ? .012 : .024))*sway + ptr.x*.012, oy = Math.sin(t*.16 + L.ph*1.7)*.005 + ptr.y*.007;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, L.t.i); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, L.t.m);
    gl.uniform4f(U_.uView, cx, cy, w, h); gl.uniform2f(U_.uCam, ox, oy); gl.uniform2f(U_.uFocus, fx, fy); gl.uniform1f(U_.uZ, (cg ? .055*(z[1] > z[0] ? k : 1-k) : .03*k)); gl.uniform1f(U_.uT, (now/1000)%4096); gl.uniform1f(U_.uA, a); gl.uniform1f(U_.uAsp, asp);
    gl.uniform1f(U_.uFire, c.fire ? 1 : 0); gl.uniform1f(U_.uSnow, c.snow || 0); const g = c.fog || [0,1,1,1]; gl.uniform4f(U_.uFog, g[1], g[2], g[3], g[0]);
    const r = c.ray || [0,0,0,0,0,0]; gl.uniform4f(U_.uRay, r[0]/100, r[1]/100, r[2], 0); gl.uniform3f(U_.uRayC, r[3], r[4], r[5]); gl.uniform4f(U_.uGrade, mood.s, mood.b, mood.c, mood.w);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now){
    raf = 0; if(!on || !cur) return; raf = requestAnimationFrame(frame);
    if(away || document.hidden || host.offsetParent === null && host.clientWidth === 0 || $("game").classList.contains("battling") && host.id==="scene"){ lastT = 0; return; }
    const dt = lastT ? now - lastT : 16; if(coarse && dt < 30) return;     // 휴대폰은 초당 30장이면 넉넉하다
    lastT = now;
    if(dt < 400){ acc += dt; if(++cnt >= 40){ const a = acc/cnt; acc = cnt = 0; if(!force() && a > (coarse ? 46 : 30)){ if(scale > .5) scale *= .75; else if(a > 70 && ++slow > 2){ fail(); return; } } else slow = 0; } }   // 버거우면 해상도를 낮추고, 그래도 버거우면 물러난다
    const W0 = host.clientWidth, H0 = host.clientHeight; if(!W0 || !H0) return;
    const s = Math.min(Math.min(devicePixelRatio||1, 1.6), Math.sqrt(1300000/(W0*H0)))*scale, W = Math.max(2, Math.round(W0*s)), H = Math.max(2, Math.round(H0*s));
    if(cv.width!==W || cv.height!==H){ cv.width = W; cv.height = H; }
    const M = host.id==="scene" && MOOD[$("game").dataset.mood] || [1,1,1,0], q = 1 - Math.exp(-dt/520); mood.s += (M[0]-mood.s)*q; mood.b += (M[1]-mood.b)*q; mood.c += (M[2]-mood.c)*q; mood.w += (M[3]-mood.w)*q;
    const p = 1 - Math.exp(-dt/420); ptr.x += (ptr.tx-ptr.x)*p; ptr.y += (ptr.ty-ptr.y)*p;
    gl.viewport(0, 0, W, H); gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT);
    const k = Math.min(1, (now - mixT0)/mixD); if(k >= 1) old = null;
    if(old) layer(old, 1, now, W, H); layer(cur, old ? ez(k) : 1, now, W, H);
  }
  const coarse = window.matchMedia && matchMedia("(pointer:coarse)").matches;
  if(!coarse) addEventListener("pointermove", e => { ptr.tx = (e.clientX/innerWidth - .5)*2; ptr.ty = (e.clientY/innerHeight - .5)*2; }, {passive:true});
  const again = () => { if(last) load(last[1]).then(() => show(last[0], last[1], false, last[3])); };   // 설정에서 연출을 다시 켰을 때
  return {say: n => { spk = n || ""; }, focus: src => { const c = LIVE[keyOf(src)]; return c && c.z && c.f ? c.f[0] : 50; }, show, load, hide, again, ready: () => on, cv, usable};
})();
