// 칼 모델: 상자 세 개로 만들던 칼을 실제 모양으로 바꾼다(사용자 요청 "칼을 좀 더 퀄리티 있게").
//  - jian(검): 양날, 마름모 단면(가운데 등줄), 끝으로 갈수록 좁아지다 뾰족한 끝. 곡선 코등이, 끈을 감은 손잡이, 둥근 칼자루 끝, 수술.
//  - dao(도): 외날, 살짝 휜 넓은 칼날(끝 쪽이 더 넓다), 두꺼운 칼등, 원반 코등이. 남궁혁의 넓은 도.
// 좌표: 칼날은 -z 쪽으로 뻗고(코등이 z = -0.05), 날은 ±y(도는 +y가 날), 두께는 x. 예전 상자 칼과 같은 자리라 쥠새·칼끝 계산이 그대로다.
import * as THREE from 'three';
import { toCreasedNormals, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const C = v => new THREE.Color(v);
const mix = (a, b, k) => C(a).lerp(C(b), k);

// 먹선 윤곽: 매끈한 법선 쪽으로 조금 부풀린 뒷면(인물과 같은 방식)
// 멀리서 옆으로 선 칼날이 실처럼 가늘어지던 것: 화면에서 가장자리마다 몇 화소는 반드시 갖게 부풀린다(가까이서는 티가 나지 않는다)
export const PX = { value: new THREE.Vector2(1 / 960, 1 / 540) };
const fatten = (s, n) => { s.uniforms.uPx = PX; s.vertexShader = 'uniform vec2 uPx;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n gl_Position.xy += normalize(normalMatrix * normal).xy * uPx * ' + (2 * n).toFixed(2) + ' * gl_Position.w;'); };
function outline(geo, px = 0.0016, color = 0x120e0b, fat = 0) {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += normalize(normal) * ' + px.toFixed(4) + ';'); if (fat) fatten(s, fat); }; if (fat) m.customProgramCacheKey = () => 'ol' + px + '_' + fat;
  return new THREE.Mesh(geo, m);
}

// 칼날 단면들: 단면 다각형을 길이 방향 여러 마디로 잇는다. 각 마디의 꼭짓점 [x, y, z]와 색 값(0 등줄 어두움 → 1 날 밝음).
// z 는 +L/2(코등이 쪽)에서 -L/2(칼끝 쪽)로. 마지막 마디는 칼끝 점으로 모인다.
function bladeRings(kind, L, w, t, N = 22) {
  const R = [], Cc = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, z = L / 2 - s * L;   // s 0 = 코등이 쪽, 1 = 칼끝
    if (kind === 'dao') {
      const sT = 0.82, wid = w * (1 + 0.28 * Math.min(1, s / sT)), th = t * (1 - 0.45 * s), bend = -0.05 * L * s * s;   // 끝이 넓어지고 칼등 쪽으로 휜다
      const k = s < sT ? 0 : Math.pow((s - sT) / (1 - sT), 1.35);   // 끝: 날이 칼등 쪽으로 둥글게 올라가 만난다
      const back = -wid * 0.5 + bend, edge = wid * 0.5 + bend - k * wid * 0.96, mid = back + (edge - back) * 0.62;
      const tt = th * (1 - k * 0.85);
      R.push([[0, edge, z], [tt * 0.5, mid, z], [tt * 0.5, back, z], [-tt * 0.5, back, z], [-tt * 0.5, mid, z]]);
      Cc.push([1, 0.35, 0.1, 0.1, 0.35]);
    } else {
      const sT = 0.9, k = s < sT ? 0 : (s - sT) / (1 - sT), wid = w * (1 - 0.2 * Math.min(s, sT)) * (1 - k), th = t * (1 - 0.35 * s) * (1 - k * 0.9);
      R.push([[0, wid * 0.5, z], [th * 0.5, 0, z], [0, -wid * 0.5, z], [-th * 0.5, 0, z]]);
      Cc.push([1, 0, 1, 0]);
    }
  }
  return { R, Cc, N };
}
// 단면들을 이어 기둥으로. start/end: 양 끝을 닫을 점([x,y,z]) 또는 null
function tube(R, Cc, start, end, endCol = 1) {
  const pos = [], col = [], idx = [], P = R[0].length, n = R.length;
  R.forEach((r, i) => r.forEach((p, j) => { pos.push(...p); col.push(Cc[i][j]); }));
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < P; j++) {
    const a = i * P + j, b = i * P + (j + 1) % P, c = a + P, d = b + P; idx.push(a, b, c, b, d, c);   // 바깥을 보는 면
  }
  if (end) { const e = pos.length / 3; pos.push(...end); col.push(endCol); for (let j = 0; j < P; j++) idx.push((n - 1) * P + j, (n - 1) * P + (j + 1) % P, e); }
  if (start) { const e = pos.length / 3; pos.push(...start); col.push(endCol); for (let j = 0; j < P; j++) idx.push((j + 1) % P, j, e); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('edge', new THREE.Float32BufferAttribute(col, 1)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const mean = r => { let x = 0, y = 0, z = 0; r.forEach(p => { x += p[0]; y += p[1]; z += p[2]; }); return [x / r.length, y / r.length, z / r.length]; };
function bladeGeometry(kind, L, w, t) {
  const { R, Cc, N } = bladeRings(kind, L, w, t), m = mean(R[N]);
  return tube(R, Cc, null, [m[0], m[1], -L / 2 - 0.004]);
}
// 부러진 칼: frac(코등이 쪽에서 남는 비율)에서 톱니처럼 끊는다. 남는 쪽(코등이 쪽)과 떨어져 나간 칼끝 조각을 함께 만든다.
// 남는 쪽은 길이 frac·L 로 다시 가운데를 맞추고, 조각은 원래 칼 좌표에서의 가운데 z 를 함께 돌려준다(던질 자리)
export function brokenBlade(kind, L, w, t, frac) {
  const { R, Cc, N } = bladeRings(kind, L, w, t), k = Math.max(2, Math.min(N - 3, Math.round(frac * N)));
  // 꺾인 자리: 쇠는 비스듬히 부러진다. 꼭짓점마다 들쭉날쭉하게 했더니 가위로 오린 톱니처럼 보였다
  const mx = Math.max(1e-4, ...R[k].map(p => Math.abs(p[0]))), jag = p => { const u = p[0] / mx; return w * (.46 * u + .2 * Math.cos(u * 3.3 + .7) + .1 * Math.sin(u * 8.2 + .4)); };   /* 비스듬한 결 위에 조개껍데기처럼 파인 자리 하나 */
  const cut = R[k].map(p => [p[0], p[1], p[2] - jag(p)]), cut2 = R[k].map(p => [p[0], p[1], p[2] - jag(p) + 0.0015]);
  const keepR = R.slice(0, k).concat([cut]), keepC = Cc.slice(0, k + 1);
  const keep = tube(keepR, keepC, null, mean(cut).map((v, i) => i === 2 ? v + 0.003 : v), 0.5);
  const Lk = L / 2 - R[k][0][2]; keep.translate(0, 0, (Lk / 2) - L / 2);   // 뿌리를 +Lk/2 에
  const fragR = [cut2].concat(R.slice(k + 1)), fragC = Cc.slice(k), m = mean(R[N]);
  const frag = tube(fragR, fragC, mean(cut2).map((v, i) => i === 2 ? v - 0.003 : v), [m[0], m[1], -L / 2 - 0.004], 0.5);
  const fz = (R[k][0][2] + (-L / 2)) / 2; frag.translate(0, 0, -fz);
  return { keep, Lk, frag, fragZ: fz };
}
// 코등이(검): 칼날 폭 방향으로 뻗은 날개가 칼날 쪽으로 휘는 모양. 2D 모양을 두께만큼 밀어 만든다.
function jianGuard(gw, depth, slim) {
  const s = new THREE.Shape();
  if (slim) {   // 무진의 검: 날개가 가늘고 끝이 칼날 쪽으로 살짝 들린 코등이
    s.moveTo(-gw, -.0128); s.quadraticCurveTo(-gw * .62, -.0015, -gw * .28, .0050); s.quadraticCurveTo(-gw * .12, .0088, 0, .0088); s.quadraticCurveTo(gw * .12, .0088, gw * .28, .0050); s.quadraticCurveTo(gw * .62, -.0015, gw, -.0128);
    s.quadraticCurveTo(gw * 1.03, -.0172, gw * .93, -.0162); s.quadraticCurveTo(gw * .55, -.0085, gw * .26, -.0086); s.quadraticCurveTo(gw * .12, -.0088, 0, -.0118); s.quadraticCurveTo(-gw * .12, -.0088, -gw * .26, -.0086); s.quadraticCurveTo(-gw * .55, -.0085, -gw * .93, -.0162); s.quadraticCurveTo(-gw * 1.03, -.0172, -gw, -.0128);
  } else {
  s.moveTo(-gw, -0.010); s.quadraticCurveTo(-gw * 0.55, 0.004, 0, 0.012); s.quadraticCurveTo(gw * 0.55, 0.004, gw, -0.010);
  s.quadraticCurveTo(gw * 0.98, -0.019, gw * 0.82, -0.014); s.quadraticCurveTo(gw * 0.4, -0.004, 0, -0.012);
  s.quadraticCurveTo(-gw * 0.4, -0.004, -gw * 0.82, -0.014); s.quadraticCurveTo(-gw * 0.98, -0.019, -gw, -0.010); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 3, curveSegments: 26 });
  // 모양의 (x, y, 밀기) → 칼의 (y, z, x)
  g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); g.translate(-depth / 2, 0, 0);
  return toCreasedNormals(g, .7);   // 굽은 면이 계단처럼 각지지 않게
}

// 코등이에 새긴 무늬: 가장자리 두 줄과 가운데로 말려드는 구름, 오목한 데는 어둡게 녹이 앉는다
function guardTexture(base) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), q = C(base), st = (m, k) => '#' + mix(base, m, k).getHexString();
  g.fillStyle = '#' + q.getHexString(); g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.globalAlpha = .1; g.fillStyle = i % 2 ? st(0x000000, .5) : st(0xffffff, .3); g.beginPath(); g.ellipse(Math.random() * 512, Math.random() * 512, 3 + Math.random() * 12, 1 + Math.random() * 3, Math.random() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; g.lineCap = g.lineJoin = 'round';
  const curve = (dy, s) => { g.beginPath(); for (let i = 0; i <= 60; i++) { const x = i / 60 * 2 - 1, y = .30 - .62 * x * x * .55 * s + dy; g.lineTo(256 + x * 236, 256 + y * 100); } g.stroke(); };
  for (const [col, w, o] of [[st(0x000000, .62), 7, 0], [st(0xfff0c0, .55), 2.5, -4]]) { g.strokeStyle = col; g.lineWidth = w; g.save(); g.translate(0, o); curve(0, 1); curve(-.62, .55);
    for (const s of [-1, 1]) for (const k of [0, 1, 2]) { const x = 256 + s * (62 + k * 58), y = 250 - k * k * 5.5, r = 15 - k * 2.4; g.beginPath(); for (let i = 0; i <= 34; i++) { const a = i / 34 * 8.2, rr = r * (1 - i / 44); g.lineTo(x + s * Math.cos(a) * rr, y + Math.sin(a) * rr * .8); } g.stroke(); } g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
// 끈을 비스듬히 감은 손잡이 무늬
function wrapTexture(base, cord) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#' + C(base).getHexString(); g.fillRect(0, 0, 64, 128);
  g.strokeStyle = '#' + C(cord).getHexString(); g.lineWidth = 9;
  for (let y = -128; y < 256; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y + 40); g.stroke(); g.beginPath(); g.moveTo(64, y); g.lineTo(0, y + 40); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < 128; y += 22) g.fillRect(0, y + 9, 64, 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2.2); return t;
}

// 정교한 자루(c.fine, 무진의 검): 가죽끈을 촘촘히 감은 굴곡을 면으로 세우고, 손에 쥔 자리(tools/hand_sculpt.py 의 HE)와 같은 굵기로 맞춘다. 칼막이 쪽 -z
const GX = .0078, GY = .0090;
function cordGrip(z0, z1, base) {
  const A = 36, R = 96, V = [], K = [], ix = [], c0 = C(base), c1 = mix(base, 0x000000, .72), c2 = mix(base, 0xffffff, .16), q = new THREE.Color();
  for (let i = 0; i <= R; i++) { const u = i / R, z = z0 + (z1 - z0) * u, sw = 1 - .045 * Math.cos(u * 6.283); for (let j = 0; j <= A; j++) { const a = j / A * 6.283, h = Math.abs(Math.sin(Math.PI * (z / .0043 + j / A))), r = sw * (.915 + .085 * Math.pow(h, .55)); V.push(Math.cos(a) * GX * r, Math.sin(a) * GY * r, z); q.copy(c1).lerp(c0, Math.min(1, h * 2.2)).lerp(c2, Math.max(0, h - .8) * 2); K.push(q.r, q.g, q.b); } }
  for (let i = 0; i < R; i++) for (let j = 0; j < A; j++) { const p = i * (A + 1) + j, n = p + A + 1; ix.push(p, p + 1, n, p + 1, n + 1, n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const lathe = (prof, n = 28) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(prof.length * 5).map(p => { p.x = Math.max(0, p.x); return p; }), n); g.rotateX(Math.PI / 2); g.scale(.88, 1, 1); return g; };   // 옆모습을 부드럽게 돌려 깎은 쇠붙이

// c: { kind:'jian'|'dao', len, w, blade, guard, grip, tassel, ink, fine: 가는 칼막이와 정교한 자루, fit: 자루만 }
export function makeSword(c = {}) {
  if (c.kind === 'branch') return plumBranch(c);
  const kind = c.kind || 'jian', len = c.len || 0.46, w = c.w || (kind === 'dao' ? 0.036 : 0.026), L = len + 0.045;
  const sw = new THREE.Group();
  const steel = c.blade || 0xdfe6ee, guardC = c.guard || 0x8a6a2e, plain = !!c.plain, BR = plain ? 0x8d8a84 : 0xe8c070, SP = plain ? 0x8f96a0 : 0xffe8b0, gripC = c.grip || 0x3a1512;
  // 칼날: 등줄은 어둡고 날은 밝게(꼭짓점 색을 셰이더에서 섞는다). 면마다 빛을 받아 휘두를 때 번쩍인다
  const bg = bladeGeometry(kind, L, w, kind === 'dao' ? 0.0085 : 0.0065);
  const dark = mix(steel, 0x2a3038, c.ink ? 0.2 : 0.55), light = mix(steel, 0xffffff, c.ink ? 0.25 : 0.6);
  const bm = new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true, shininess: 95, specular: c.ink ? 0x8070a0 : 0xe8f0ff, emissive: mix(steel, 0x000000, 0.82) });
  const uBr = { value: -9 };   // 부러진 자리의 z: 새로 드러난 쇠는 하얗게 선다(부러진 칼이 잿빛 종이처럼 보였다)
  bm.onBeforeCompile = s => {
    s.uniforms.uBr = uBr; fatten(s, .8);
    s.uniforms.uDark = { value: dark }; s.uniforms.uLight = { value: light };
    s.vertexShader = 'attribute float edge; varying float vEdge; varying vec3 vBl;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vEdge = edge; vBl = position;');
    // 가까이서 보면 무늬 없는 회색 판이었다: 등줄 옆의 혈조(홈), 날을 따라 물결치는 담금질 무늬, 접쇠 결을 넣고, 반사가 하얗게 타 광선검처럼 보이지 않게 위를 자른다
    s.fragmentShader = `uniform vec3 uDark; uniform vec3 uLight; uniform float uBr; varying float vEdge; varying vec3 vBl;
      float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }
      ` + s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', `float aw = fwidth(vEdge) + fwidth(vBl.z) * 30.0, fine = 1.0 - smoothstep(.1, .34, aw);   // 멀어서 무늬가 화소보다 잘아지면 지운다(톱니처럼 일렁였다)
      float hz = vBl.z * 1000.0, wv = fine * (sin(hz * .085) * .05 + sin(hz * .19 + 1.3) * .03 + (bn(vec2(hz * .12, 3.0)) - .5) * .12);
      vec3 bc = mix(uDark, uLight, .16 + .3 * vEdge); bc *= mix(1.0, .9 + .2 * bn(vec2(hz * .05 + vEdge * 2.0, vEdge * 26.0 + bn(vec2(hz * .03, 7.0)) * 6.0)), fine);
      bc = mix(bc, uLight, smoothstep(.62, .72, vEdge + wv) * .62); bc += uLight * .22 * fine * smoothstep(.05, .0, abs(vEdge + wv - .66)); bc = mix(bc, vec3(1.0), smoothstep(.95, 1.0, vEdge) * .55);
      bc *= 1.0 - .5 * smoothstep(.05, .02, abs(vEdge - .16)) * smoothstep(${(-L * .28).toFixed(4)}, ${(-L * .2).toFixed(4)}, vBl.z); bc += uLight * .4 * fine * smoothstep(.05, .0, vEdge); if (uBr > -8.0) { bc *= .74; bc += uLight * .55 * smoothstep(.07, .0, vEdge) + uLight * .5 * smoothstep(.8, .97, vEdge); bc = mix(bc, vec3(1.0), smoothstep(.02, .004, vBl.z - uBr + (bn(vec2(vEdge * 9.0, 1.0)) - .5) * .012) * .85); } vec4 diffuseColor = vec4( bc, opacity );`)
      .replace('#include <opaque_fragment>', 'outgoingLight = outgoingLight / max(1.0, max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)) / 1.02);\n#include <opaque_fragment>');
  };
  const blade = new THREE.Mesh(bg, bm); blade.position.z = -(0.052 + L / 2);   // 칼날 뿌리 = 코등이 바로 앞(-0.052), 칼끝 = 예전 상자 칼의 칼끝 자리
  const bo = outline(bg, 0.0009, 0x120e0b, 1.85); bo.position.copy(blade.position);
  sw.add(blade, bo);
  // 코등이
  let guard;
  if (kind === 'dao') {
    const gg = new THREE.CylinderGeometry(0.03, 0.03, 0.008, 28); gg.rotateX(Math.PI / 2); gg.scale(0.78, 1, 1);
    guard = new THREE.Mesh(gg, new THREE.MeshPhongMaterial({ color: guardC, shininess: 60, specular: 0x886655 }));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0025, 6, 28), new THREE.MeshPhongMaterial({ color: mix(guardC, 0xd8b060, 0.6), shininess: 80 })); rim.scale.set(0.78, 1, 1);
    guard.add(rim); sw.add(outline(gg, 0.0012).translateZ(-0.05));
  } else {
    const gw = c.fine ? .0365 : Math.max(0.034, w * 1.6), gg = jianGuard(gw, c.fine ? .0068 : plain ? 0.0095 : 0.016, c.fine);
    const etch = guardTexture(guardC); etch.repeat.set(.5 / gw, .5 / gw); etch.offset.set(.5, .5);
    guard = new THREE.Mesh(gg, new THREE.MeshPhongMaterial({ map: etch, shininess: 46, specular: plain ? 0x5c6068 : mix(guardC, 0xffe0a0, .5) }));
    const bz = new THREE.MeshPhongMaterial({ color: mix(guardC, BR, .45), shininess: plain ? 40 : 80, specular: SP }), jade = new THREE.MeshPhongMaterial({ color: c.gem || 0x3f7f86, shininess: 120, specular: 0xffffff, emissive: mix(c.gem || 0x3f7f86, 0x000000, .6) });
    if (c.fine) for (const s of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.0050, .0010, 10, 28), bz), gem = new THREE.Mesh(new THREE.SphereGeometry(.0043, 20, 14), jade); ring.rotation.y = Math.PI / 2; gem.scale.set(.42, 1, 1); ring.position.x = gem.position.x = s * .0056; guard.add(ring, gem); }
    else for (const s of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.0068, .0013, 8, 22), bz); ring.rotation.y = Math.PI / 2; ring.position.set(s * .0098, 0, 0); const gem = new THREE.Mesh(new THREE.SphereGeometry(.0054, 14, 10), jade); gem.scale.set(.45, 1, 1); gem.position.set(s * .0098, 0, 0); guard.add(ring, gem);   // 가운데 옥
      const tip = new THREE.Mesh(new THREE.TorusGeometry(.0042, .0021, 8, 16), bz); tip.rotation.y = Math.PI / 2; tip.position.set(0, s * gw * .97, -.0125); tip.scale.set(1, 1, 2.6); guard.add(tip); }   // 말려 올라간 날개 끝
    { let og = gg; if (c.fine) { og = gg.clone(); og.deleteAttribute('normal'); og.deleteAttribute('uv'); og = mergeVertices(og, 1e-5); og.computeVertexNormals(); } sw.add(outline(og, c.fine ? .0009 : 0.0012).translateZ(-0.05)); }   // 모서리마다 갈라진 법선으로 그리면 윤곽선이 끊겼다
  }
  guard.position.z = -0.05; sw.add(guard);
  // 손잡이: 타원 기둥에 끈 무늬, 양 끝에 쇠 테
  const fm = new THREE.MeshPhongMaterial({ color: mix(guardC, plain ? BR : 0xd8b060, 0.4), shininess: plain ? 40 : 80, specular: SP });
  let pommel; const anchor = new THREE.Object3D();
  if (c.fine || c.fit) {
    const hg = cordGrip(-.0385, .0305, gripC); sw.add(new THREE.Mesh(hg, new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 22, specular: 0x4a3a36 })), outline(hg, .0008));
    const col = lathe([[.0084, 0], [.0103, .0008], [.0106, .0024], [.0098, .0040], [.0080, .0046]]); for (const z of [-.0402, .0278]) { const r = new THREE.Mesh(col, fm); r.position.z = z; sw.add(r); }
    if (kind === 'dao') { pommel = new THREE.Mesh(new THREE.TorusGeometry(.0125, .0030, 12, 32), fm); pommel.rotation.y = Math.PI / 2; pommel.position.z = .0460; sw.add(pommel); anchor.position.z = .0590; }
    else {
    const pg = lathe([[.0074, 0], [.0090, .0014], [.0101, .0046], [.0097, .0080], [.0072, .0108], [.0030, .0121], [0, .0123]]); pommel = new THREE.Mesh(pg, fm); pommel.position.z = .0318; const po = outline(pg, .0009); po.position.copy(pommel.position); sw.add(pommel, po); anchor.position.z = .0448; }
    sw.add(anchor);
  } else {
  const gl = 0.105, hg = new THREE.CylinderGeometry(0.0098, 0.0108, gl, 14, 1); hg.rotateX(Math.PI / 2); hg.scale(0.82, 1, 1);
  const hilt = new THREE.Mesh(hg, new THREE.MeshPhongMaterial({ map: wrapTexture(gripC, mix(gripC, 0x000000, 0.45)), shininess: 12 }));
  sw.add(hilt);
  for (const z of [-0.043, 0.048]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.0118, 0.0118, 0.008, 14), fm); r.rotation.x = Math.PI / 2; r.scale.set(0.82, 1, 1); r.position.z = z; sw.add(r); }
  // 칼자루 끝: 둥근 머리(도는 고리)
  if (kind === 'dao') { pommel = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.0035, 8, 20), fm); pommel.rotation.y = Math.PI / 2; pommel.position.z = 0.068; }
  else {
    const prof = [[0, 0], [0.011, 0.001], [0.0135, 0.007], [0.012, 0.013], [0.006, 0.018], [0, 0.019]].map(p => new THREE.Vector2(p[0], p[1]));
    const pg = new THREE.LatheGeometry(prof, 16); pg.rotateX(Math.PI / 2); pg.scale(0.85, 1, 1);
    pommel = new THREE.Mesh(pg, fm); pommel.position.z = 0.052;
  }
  sw.add(pommel);
  // 수술이 매달리는 자리(칼자루 끝)
  anchor.position.z = kind === 'dao' ? 0.082 : 0.072; sw.add(anchor);
  }
  const th = kind === 'dao' ? 0.0085 : 0.0065;
  // 칼을 frac 에서 부러뜨린다: 남는 칼날로 바꾸고, 떨어져 나간 칼끝 조각(모양·원래 칼날 좌표의 가운데 z)을 돌려준다
  const snap = frac => {
    const b = brokenBlade(kind, L, w, th, frac);
    blade.geometry.dispose(); blade.geometry = b.keep; bo.geometry = b.keep;
    const z0 = blade.position.z; blade.position.z = bo.position.z = -(0.052 + b.Lk / 2); uBr.value = -b.Lk / 2;
    return { frag: b.frag, fragZ: b.fragZ, oldZ: z0, Lk: b.Lk, mat: bm };
  };
  return { group: sw, blade, len, L, anchor, snap, tassel: c.tassel === undefined ? (kind === 'jian' ? 0xa8261c : null) : c.tassel };
}

// 가지: bare 면 마른 나뭇가지(첫 수련 때 주워 온 것), 아니면
// 매화 가지(낙매무성 수련): 부러진 검 대신 든 가지. 굽은 줄기, 잔가지 둘, 매화 몇 송이와 봉오리.
// 칼끝 계산이 칼과 같게 되도록 보이지 않는 blade 를 칼날 자리에 둔다
function plumBranch(c) {
  const len = c.len || 0.5, L = len + 0.045, sw = new THREE.Group();
  const bark = new THREE.MeshPhongMaterial({ color: c.bark || 0x3b2a22, shininess: 6, flatShading: true });
  const pts = []; for (let i = 0; i <= 8; i++) { const s = i / 8, k = Math.max(0, s - .2) * 1.25;   /* 쥔 자리는 곧게: 손가락을 뚫지 않는다 */ pts.push(new THREE.Vector3(Math.sin(s * 5.1) * 0.012 * k, Math.sin(s * 3.3 + 1) * 0.016 * k, 0.07 - s * (L + 0.12))); }
  const curve = new THREE.CatmullRomCurve3(pts);
  const branch = (cv, r0, r1, seg = 28) => {   // 굵기가 줄어드는 줄기
    const g = new THREE.TubeGeometry(cv, seg, 1, 8, false), P = g.attributes.position, tmp = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { const u = Math.floor(i / 9) / seg, c0 = cv.getPointAt(Math.min(1, u)); tmp.fromBufferAttribute(P, i).sub(c0).multiplyScalar((r0 + (r1 - r0) * u) * Math.sqrt(Math.min(1, (1 - u) / .07 + .01))).add(c0); P.setXYZ(i, tmp.x, tmp.y, tmp.z); }
    g.computeVertexNormals(); return g;
  };
  const main = branch(curve, 0.0092, 0.0035), butt = new THREE.Mesh(new THREE.SphereGeometry(.0092, 12, 8), new THREE.MeshPhongMaterial({ color: 0xa98a63, shininess: 4 })); butt.scale.z = .25; butt.position.copy(pts[0]); sw.add(butt, new THREE.Mesh(main, bark), outline(main, 0.0012));
  const flower = new THREE.MeshPhongMaterial({ color: c.petal || 0xf7c9d4, shininess: 4, side: THREE.DoubleSide, emissive: 0x3a1620 });
  const white = new THREE.MeshPhongMaterial({ color: 0xfff3f5, shininess: 4, side: THREE.DoubleSide, emissive: 0x2a1a1c });
  const stamen = new THREE.MeshBasicMaterial({ color: 0xf2c94c });
  const petalG = new THREE.CircleGeometry(0.0095, 14); petalG.translate(0, 0.0102, 0);   // 꽃잎: 끝이 살짝 파이고 숟가락처럼 오목하다. 안쪽은 붉고 끝은 밝다
  { const P = petalG.attributes.position, cl = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i); const v = y / 0.0197, u = x / 0.0095; y -= 0.0022 * Math.max(0, v - .72) / .28 * (1 - Math.min(1, Math.abs(u) * 2.4)); P.setXYZ(i, x * (.5 + .56 * Math.sin(Math.min(1, v) * 2.3)), y, .0062 * v * v + .0045 * u * u - .0008); const e = Math.abs(u) > .8 && v > .1 ? .12 : 0, k = .3 + .74 * Math.pow(Math.min(1, v * 1.15), .7) - e; cl[i * 3] = Math.min(1, k * .55 + .48 - e); cl[i * 3 + 1] = k; cl[i * 3 + 2] = Math.min(1, k + .08); } petalG.setAttribute('color', new THREE.BufferAttribute(cl, 3)); petalG.computeVertexNormals(); }
  flower.vertexColors = white.vertexColors = true; const hairG = new THREE.CylinderGeometry(.00022, .0003, 1, 3), hairM = new THREE.MeshBasicMaterial({ color: 0xd8607c }), antG = new THREE.SphereGeometry(.0008, 5, 4);
  const bloom = (at, size, mat, face) => {   // 꽃 한 송이: 꽃잎 다섯 장 + 노란 꽃술
    const f = new THREE.Group(); for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(petalG, mat); m.rotation.order = 'ZXY'; m.rotation.z = k * Math.PI * 0.4; m.rotation.x = .2 + .16 * ((k * 2) % 5) / 4; m.rotation.y = .16; m.position.z = (k % 2) * .0009; m.scale.setScalar(.92 + .16 * ((k * 3) % 5) / 4); f.add(m); }
    for (let k = 0; k < 9; k++) { const a = k * .698 + .2, l = .0052 + .0016 * (k % 3), s = new THREE.Mesh(hairG, hairM); s.position.set(Math.cos(a) * l * .5, Math.sin(a) * l * .5, .0028); s.rotation.set(0, 0, a - Math.PI / 2); s.scale.y = l; f.add(s); const t = new THREE.Mesh(antG, stamen); t.position.set(Math.cos(a) * l, Math.sin(a) * l, .0036); f.add(t); }
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.0016, 6, 4), stamen); d.position.z = 0.002; f.add(d);
    f.position.copy(at); f.scale.setScalar(size); f.lookAt(at.clone().add(face)); sw.add(f);
  };
  const budG = new THREE.SphereGeometry(0.0055, 8, 6); budG.setAttribute('color', new THREE.BufferAttribute(new Float32Array(budG.attributes.position.count * 3).fill(.86), 3));
  const bud = (at, mat) => { const m = new THREE.Mesh(budG, mat); m.scale.set(1, 1, 1.3); m.position.copy(at); sw.add(m); };
  // 잔가지 둘
  for (const [u, dx, dy, l] of [[0.42, 1, 0.6, 0.11], [0.68, -0.8, 0.9, 0.09]]) {
    const o = curve.getPointAt(u), tw = new THREE.CatmullRomCurve3([o, o.clone().add(new THREE.Vector3(dx * l * 0.4, dy * l * 0.5, -l * 0.5)), o.clone().add(new THREE.Vector3(dx * l * 0.7, dy * l, -l))]);
    const tg = branch(tw, 0.005, 0.0016, 10); sw.add(new THREE.Mesh(tg, bark)); if (c.bare) continue; bloom(tw.getPointAt(1), 1.05, flower, new THREE.Vector3(dx, dy, 0.2)); bud(tw.getPointAt(0.55), flower);
  }
  if (!c.bare) for (const [u, sz, side, m] of [[0.24, 1.0, [0.9, -0.3], white], [0.38, 0.85, [-0.6, -0.7], flower], [0.55, 1.05, [-0.7, 0.6], flower], [0.66, 0.8, [0.8, -0.5], white], [0.8, 0.95, [0.6, 0.8], white], [0.93, 0.8, [-0.4, 0.9], flower]]) {
    const o = curve.getPointAt(u); bloom(o.clone().add(new THREE.Vector3(side[0] * 0.011, side[1] * 0.011, 0)), sz, m, new THREE.Vector3(side[0], side[1], 0.3));
  }
  if (!c.bare) bud(curve.getPointAt(0.18).add(new THREE.Vector3(0.006, 0.004, 0)), flower); if (!c.bare) bud(curve.getPointAt(0.99), flower);
  const blade = new THREE.Object3D(); blade.position.z = -(0.052 + L / 2); sw.add(blade);
  const anchor = new THREE.Object3D(); anchor.position.z = 0.072; sw.add(anchor);
  return { group: sw, blade, len, L, anchor, tassel: null, snap: null };
}

// 수술: 칼자루 끝에 매달려 칼을 따라 흔들리는 짧은 끈 + 술. 세계 좌표에서 늘어짐을 계산하고 인물(root) 좌표로 옮겨 그린다.
export class Tassel {
  constructor(root, anchor, color, scale = 1) {
    this.root = root; this.anchor = anchor; this.n = 8; this.seg = 0.0135 * scale; this.p = []; this.q = []; this.init = false;
    this.g = new THREE.Group(); root.add(this.g);
    const cord = new THREE.MeshPhongMaterial({ color: mix(color, 0x000000, 0.25), shininess: 20 });
    this.links = []; const cg = new THREE.CylinderGeometry(0.0019, 0.0019, 1, 6);
    for (let i = 0; i < this.n; i++) { const m = new THREE.Mesh(cg, cord); this.g.add(m); this.links.push(m); }
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), new THREE.MeshPhongMaterial({ color: 0xd8b060, shininess: 70 }));
    this.end = new THREE.Group(); this.end.add(knot); const cap = new THREE.Mesh(new THREE.CylinderGeometry(.0052, .0066, .008, 12), new THREE.MeshPhongMaterial({ color: 0xc8a050, shininess: 70 })); cap.position.y = -.0085; this.end.add(cap);
    // 술: 가는 실 스물두 가닥. 한 덩어리 원뿔은 장난감 붓처럼 보였다
    const V = [], N = [], K = [], ix = [], R = n => { const x = Math.sin(n * 91.7) * 4375.5; return x - Math.floor(x); }, base = C(color); for (let i = 0; i < 22; i++) { const an = i * 2.4, r0 = .0045 * Math.sqrt((i + .5) / 22), sp = .45 + R(i) * .75, L = .046 + R(i + 40) * .016, cx = Math.cos(an), cz = Math.sin(an), col = base.clone().multiplyScalar(.62 + R(i + 9) * .6), o = V.length / 3;
      for (let k = 0; k <= 5; k++) { const u = k / 5, r = r0 * (1 + 1.5 * sp * u * (1.5 - u * .6)), w = .0011 * (1 - u * .55); for (let q = 0; q < 3; q++) { const b = an + q * 2.094; V.push(cx * r + Math.cos(b) * w, -.011 - L * u, cz * r + Math.sin(b) * w); N.push(Math.cos(b), .15, Math.sin(b)); K.push(col.r, col.g, col.b); } if (k) for (let q = 0; q < 3; q++) { const a = o + (k - 1) * 3 + q, c2 = o + (k - 1) * 3 + (q + 1) % 3; ix.push(a, c2, a + 3, c2, c2 + 3, a + 3); } } }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); tg.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); tg.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); tg.setIndex(ix);
    this.end.add(new THREE.Mesh(tg, new THREE.MeshPhongMaterial({ vertexColors: true, side: THREE.DoubleSide, shininess: 14 }))); this.g.add(this.end);
    this.tmp = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0); this.inv = new THREE.Matrix4();
  }
  update(dt, visible) {
    this.g.visible = visible; if (!visible) { this.init = false; return; }
    const a = this.anchor.getWorldPosition(this.tmp).clone();
    if (!this.init) { for (let i = 0; i <= this.n; i++) { this.p[i] = a.clone().add(new THREE.Vector3(0, -this.seg * i, 0)); this.q[i] = this.p[i].clone(); } this.init = true; }
    this.p[0].copy(a); this.q[0].copy(a);
    if (dt > 0) {
      const h = Math.min(dt, 1 / 30);
      for (let i = 1; i <= this.n; i++) { const p = this.p[i], v = p.clone().sub(this.q[i]).multiplyScalar(0.9); this.q[i].copy(p); p.add(v); p.y -= 9.8 * h * h; }   // 베를레: 지난 움직임 90% + 중력
    }
    for (let k = 0; k < 3; k++) for (let i = 1; i <= this.n; i++) {   // 마디 길이 지키기
      const A = this.p[i - 1], B = this.p[i], d = B.clone().sub(A), l = d.length() || 1e-6; B.copy(A).addScaledVector(d, this.seg / l);
    }
    // 인물 좌표로 옮겨 마디를 놓는다
    this.root.updateMatrixWorld(); this.inv.copy(this.root.matrixWorld).invert();
    const L = this.p.map(v => v.clone().applyMatrix4(this.inv));
    for (let i = 0; i < this.n; i++) {
      const A = L[i], B = L[i + 1], m = this.links[i], d = B.clone().sub(A), l = d.length();
      m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(this.up, d.normalize());
    }
    const e = L[this.n], dir = e.clone().sub(L[this.n - 1]).normalize();
    this.end.position.copy(e); this.end.quaternion.setFromUnitVectors(this.up.clone().negate(), dir);
  }
}

// 묶은 머리에서 흘러내린 긴 가닥들과 붉은 머리끈. 생성된 모델의 뒷머리는 짧고 덩어리져 일러스트의 말총머리와 달랐다.
// o = { at: 묶은 자리(묶인 자세의 좌표), n, len, w, color, cord }. 가닥은 세계 좌표의 베를레 사슬이고 인물(root) 좌표로 옮겨 그린다
export class Locks {
  constructor(head, inv, o) {
    this.head = head; this.inv0 = inv; this.o = o; this.g = new THREE.Group(); this.S = 9; this.acc = 0; this.t = 0; this.items = []; const R = n => { const x = Math.sin(n * 57.3 + 1.7) * 9137.3; return x - Math.floor(x); };
    const hair = new THREE.MeshPhongMaterial({ color: o.color, specular: 0x3f424c, shininess: 16, emissive: 0x070606, side: THREE.DoubleSide }), silk = new THREE.MeshPhongMaterial({ color: o.cord, specular: 0x7a3028, shininess: 18, side: THREE.DoubleSide });
    const add = (off, len, w, mat, flat, dir) => { const S = this.S, N = S * 2, V = new Float32Array((N + 1) * 4 * 3), ix = []; for (let i = 0; i < N; i++) for (let q = 0; q < 4; q++) { const a = i * 4 + q, b = i * 4 + (q + 1) % 4; ix.push(a, b, a + 4, b, b + 4, a + 4); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(V, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(V.length), 3)); g.setIndex(ix); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.castShadow = true; this.g.add(m); this.items.push({ off: new THREE.Vector3(...off), seg: len / S, w, flat, dir, m, silk: mat === silk, p: null, q: null, ph: R(this.items.length) * 6.28 }); };
    for (let i = 0; i < o.n; i++) { const u = (i / (o.n - 1) - .5) * 2; const a = i * 2.4, q = Math.sqrt((i + .5) / o.n) * .013; add([o.at[0] + Math.cos(a) * q, o.at[1] - .006 + Math.sin(a) * q * .8, o.at[2] - .008], o.len * (.62 + R(i) * .5), o.w * (.7 + R(i + 5) * .6), hair, .5, [Math.cos(a) * .16, .02 + Math.sin(a) * .12, -1]); }
    for (const s of [-1, 1]) add([o.at[0] + s * .009, o.at[1] - .001, o.at[2] - .022], o.len * (s > 0 ? .78 : .6), .0055, silk, .12, [s * .5, .3, -1]);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.0245, .0042, 8, 26), silk); ring.position.set(o.at[0], o.at[1] + .003, o.at[2] + .012); ring.rotation.x = Math.PI / 2 - .55; ring.scale.set(1.08, 1, 1.4); const H = new THREE.Group(); H.matrixAutoUpdate = false; H.matrix.copy(inv); H.add(ring); head.add(H);
  }
  update(dt, wind) {
    const V = THREE.Vector3, M = (this.M || (this.M = new THREE.Matrix4())).multiplyMatrices(this.head.matrixWorld, this.inv0), W = (v, d) => d ? v.transformDirection(M) : v.applyMatrix4(M), h = 1 / 120; if (dt > 0) this.acc = Math.min(.05, this.acc + dt); const n = Math.floor(this.acc / h); this.acc -= n * h;
    const bd = W(new V(0, 0, -1), true).setY(0).normalize(), hc = W(new V(this.o.at[0], .905, -.012)), nk = W(new V(this.o.at[0], .78, -.02)), sc = M.getMaxScaleOnAxis(), S = this.S, root = this.g.parent, inv = (this.I || (this.I = new THREE.Matrix4())).copy(root.matrixWorld).invert();
    // 다발: 가닥들이 저마다 흩어지지 않고 가운데로 모인다(끝으로 갈수록 느슨하게)
    if (n && this.items[0].p) { const H = this.items.filter(q => !q.silk && q.p); for (let i = 2; i <= S; i++) { const m = new V(); for (const q of H) m.add(q.p[i]); m.divideScalar(H.length); for (const q of H) q.p[i].lerp(m, Math.min(.5, n * .05) * (1 - .55 * i / S)); } }
    for (const it of this.items) {
      const r = W(it.off.clone()), d0 = W(new V(...it.dir).normalize(), true), sg = it.seg * sc; if (!it.p || it.p[0].distanceTo(r) > .5) { it.p = []; it.q = []; for (let i = 0; i <= S; i++) { const v = r.clone().addScaledVector(bd, sg * Math.min(i, 2.6)).add(new V(0, -sg * Math.max(0, i - 2.2), 0)); it.p.push(v); it.q.push(v.clone()); } }
      // 한 마디에서 30도 넘게 꺾이지 않는다: 묶은 자리에서 바로 아래로 직각으로 떨어져 판자처럼 보였다. 옛 자리도 함께 옮겨 힘이 새로 생기지 않게 한다
      const bend = () => { for (let i = 2; i <= S; i++) { const A = P[i - 2], B = P[i - 1], C = P[i]; let ux = B.x - A.x, uy = B.y - A.y, uz = B.z - A.z, vx = C.x - B.x, vy = C.y - B.y, vz = C.z - B.z; const lu = Math.hypot(ux, uy, uz) || 1e-6, lv = Math.hypot(vx, vy, vz) || 1e-6; ux /= lu; uy /= lu; uz /= lu; vx /= lv; vy /= lv; vz /= lv; const c = ux * vx + uy * vy + uz * vz; if (c >= .866) continue;
        let wx = vx - ux * c, wy = vy - uy * c, wz = vz - uz * c; const lw = Math.hypot(wx, wy, wz); if (lw < 1e-3) { wx = 0; wy = -1; wz = 0; } else { wx /= lw; wy /= lw; wz /= lw; } const k = .5, X = (B.x + (ux * .866 + wx * .5) * sg - C.x) * k, Y = (B.y + (uy * .866 + wy * .5) * sg - C.y) * k, Z = (B.z + (uz * .866 + wz * .5) * sg - C.z) * k; C.x += X; C.y += Y; C.z += Z; Q[i].x += X; Q[i].y += Y; Q[i].z += Z; } };
      const P = it.p, Q = it.q, solve = () => {   // 마디 길이(양쪽이 반씩 물러난다: 아래만 끌면 힘이 새로 생겨 가닥이 구겨졌다)와 머리·목·등 비키기
        P[0].copy(r); P[1].copy(r).addScaledVector(d0, sg);
        for (let i = 2; i <= S; i++) { const A = P[i - 1], B = P[i], dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, l = Math.hypot(dx, dy, dz) || 1e-6, e = (l - sg) / l, wa = i === 2 ? 0 : .5, wb = 1 - wa; A.x += dx * e * wa; A.y += dy * e * wa; A.z += dz * e * wa; B.x -= dx * e * wb; B.y -= dy * e * wb; B.z -= dz * e * wb; }
        for (let i = 2; i <= S; i++) { const p = P[i], top = r.y + (.012 - .010 * i) * sc; if (p.y > top) p.y += (top - p.y) * .35; for (const [c, R, ky] of [[hc, .083, 1], [nk, .088, .35]]) { const x = p.x - c.x, y = (p.y - c.y) * ky, z = p.z - c.z, al = x * bd.x + z * bd.z, o2 = x * x + z * z - al * al + y * y, rr = R * sc; if (o2 < rr * rr) { const need = Math.sqrt(rr * rr - o2); if (al < need) { p.x += bd.x * (need - al); p.z += bd.z * (need - al); } } } } };
      // 머리가 움직인 만큼의 대부분은 함께 옮긴다: 돌진·회전 때마다 가닥이 뿔처럼 뻗던 것
      { const mv = r.clone().sub(it.r0 || r).multiplyScalar(.72); for (let i = 2; i <= S; i++) { P[i].add(mv); Q[i].add(mv); } it.r0 = r.clone(); }
      for (let s = 0; s < n; s++) { this.t += h / this.items.length; for (let i = 2; i <= S; i++) { const p = P[i], vx = (p.x - Q[i].x) * .955, vy = (p.y - Q[i].y) * .955, vz = (p.z - Q[i].z) * .955; Q[i].copy(p); const g = i / S, fl = Math.sin(this.t * 5.2 + it.ph + i * .7) * .9 * g; p.x += vx + (wind * 2.2 + fl) * h * h; p.y += Math.min(vy, .012) - 9.4 * h * h; p.z += vz + fl * .5 * h * h; } for (let k = 0; k < 5; k++) solve(); bend(); }
      solve();
      const L0 = P.map(v => v.clone().applyMatrix4(inv)), N = S * 2, L = []; for (let e = 0; e < 2; e++) for (let i = 1, a = L0[0].clone(); i < S; i++) { const c = L0[i].clone(); L0[i].multiplyScalar(2).add(a).add(L0[i + 1]).multiplyScalar(.25); a = c; }
      for (let i = 0; i <= N; i++) { const k = i >> 1, A = L0[k]; if (!(i & 1)) { L.push(A.clone()); continue; } const B = L0[k + 1]; L.push(A.clone().add(B).multiplyScalar(.5625).addScaledVector(L0[Math.max(0, k - 1)], -.0625).addScaledVector(L0[Math.min(S, k + 2)], -.0625)); }   // 그릴 때는 마디를 두 배로 나눠 둥글게 잇는다: 묶은 자리에서 판자처럼 꺾여 보였다
      const pos = it.m.geometry.attributes.position, nor = it.m.geometry.attributes.normal, side = new V(1, 0, 0).transformDirection(M).transformDirection(inv), rs = 1 / (root.scale.x || 1), up = new V(), tn = new V(), sd = new V();
      for (let i = 0; i <= N; i++) { tn.copy(L[Math.min(N, i + 1)]).sub(L[Math.max(0, i - 1)]).normalize(); sd.copy(side).addScaledVector(tn, -side.dot(tn)).normalize(); up.crossVectors(sd, tn).normalize(); const u = i / N, w = it.w * sc * rs * (it.flat < .2 ? (1 - .25 * u) : Math.min(1, .55 + u * 2.2) * Math.pow(1 - u, .62) + .02), f = w * it.flat;
        for (let q = 0; q < 4; q++) { const a = q < 2 ? (q ? 1 : 0) : (q === 2 ? -1 : 0), b = q === 0 ? 1 : q === 2 ? 0 : q === 1 ? 0 : -1, k = i * 4 + q; pos.setXYZ(k, L[i].x + sd.x * a * w + up.x * b * f, L[i].y + sd.y * a * w + up.y * b * f, L[i].z + sd.z * a * w + up.z * b * f); const nx = sd.x * a * .7 + up.x * b, ny = sd.y * a * .7 + up.y * b, nz = sd.z * a * .7 + up.z * b; nor.setXYZ(k, nx, ny, nz); } }
      pos.needsUpdate = nor.needsUpdate = true;
    }
  }
}
