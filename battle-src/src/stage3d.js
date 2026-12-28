// 전장: 배경 그림을 둘러친 병풍(다섯 폭) + 그림에서 편 3D 바닥 + 그림자 + 소품·안개.
// 왜: 예전에는 배경이 CSS 로 미는 평평한 그림 한 장이라, 카메라가 돌면 인물만 돌고 바닥은 그대로여서 오려 붙인 것처럼 보였다.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const LAP = .15;   // 가운데 그림과 옆 그림이 겹치는 폭(tools/sideplate.py 의 O 와 같아야 한다)
const RAD = 16, HALF = 0.755, TH = 0.849, EYE = 0.74;   // 병풍까지 거리, 그림의 가로 반각(tan), 세로 높이(tan), 그림을 그린 눈높이
const C = (h, k = 1) => new THREE.Color(h).multiplyScalar(k);
// yh: 그림 속 지평선(위에서부터 0~1). sun: 빛이 오는 쪽. floor: 바닥 그림
export const ARENA = {
  peak:     { yh: .42, floor: 'peak',     tint: [1.0, .96, .9],  far: 6.2, sun: [2.0, 1.5, -2.6], sunC: 0xffc98a, sunI: 1.9, sky: 0xffe9cf, gnd: 0x8a6a50, amb: 1.35, rim: [1.5, .82, .38], shadow: [.16, .09, .07], shA: .5, fx: 'leaf',  sh: [.95, .95, 1.06], hi: [1.05, 1.0, .94], sat: 1.06, con: 1.05, refl: 0 },
  bamboo:   { imp: .12, yh: .55, floor: 'bamboo',   tint: [.8, .92, 1.08], far: 5.0, sun: [1.3, 3.0, -2.2], sunC: 0xa9ccff, sunI: 1.6, sky: 0x8fb2dc, gnd: 0x2a3f4a, amb: 1.15, rim: [.55, .95, 1.6], shadow: [.008, .014, .02], shA: .5, fx: 'fly', night: 1, sh: [.9, 1.0, 1.12], hi: [.97, 1.0, 1.06], sat: 1.05, con: 1.04, refl: 0 },
  arena:    { yh: .46, floor: 'arena',    tint: [1.0, .98, .97], far: 7.0, sun: [-2.4, 3.2, 1.9], sunC: 0xfff0d8, sunI: 1.65, sky: 0xeaf2ff, gnd: 0xb7a08c, amb: 1.3, rim: [1.1, .98, .86], shadow: [.18, .13, .16], shA: .44, fx: 'petal', sh: [.94, .95, 1.06], hi: [1.04, 1.0, .96], sat: 1.14, con: 1.1, refl: .04 },
  pavilion: { imp: .15, yh: .45, floor: 'pavilion', tint: [.95, 1.0, 1.12], far: 4.6, sun: [2.3, 2.6, -2.4], sunC: 0xbcd0ff, sunI: 1.7, sky: 0x9fb2dc, gnd: 0x2b2a3c, amb: 1.1, rim: [.75, 1.0, 1.7], shadow: [.01, .01, .018], shA: .5, fx: 'none', night: 1, sh: [.92, .97, 1.12], hi: [.98, 1.0, 1.05], sat: 1.0, con: 1.05, refl: .5 },
  valley:   { yh: .55, floor: 'hall',     tint: [1.0, 1.0, 1.02], far: 5.4, sun: [-1.8, 3.0, 1.2], sunC: 0xfff4ea, sunI: 1.25, sky: 0xf0f4ff, gnd: 0xa9b0c0, amb: 1.5, rim: [1.0, 1.02, 1.1], shadow: [.2, .22, .33], shA: .4, fx: 'snow',  sh: [.96, .98, 1.05], hi: [1.0, 1.0, 1.01], sat: 1.05, con: 1.04, refl: .03 },
  hall:     { yh: .56, floor: 'hall',     tint: [.95, .96, 1.0], far: 7.6, sun: [-2.0, 2.9, 1.4], sunC: 0xf2f5ff, sunI: 1.35, sky: 0xe6ecfa, gnd: 0x9aa2b6, amb: 1.4, rim: [.95, 1.0, 1.15], shadow: [.17, .19, .3], shA: .46, fx: 'snow',  sh: [.95, .97, 1.06], hi: [1.0, 1.0, 1.02], sat: 1.04, con: 1.07, refl: .05 },
};
const NOISE = 'float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }';
const rnd = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
export function cv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

export class Stage {
  constructor(scene, key, plate, floor, side, opt = {}) {
    this.scene = scene; this.A = ARENA[key] || ARENA.arena; this.key = ARENA[key] ? key : 'arena'; this.group = new THREE.Group(); scene.add(this.group); this.wind = { value: 0 }; this.time = { value: 0 }; this.gust = 0; this.cut = []; this.flames = []; this.opt = opt;
    this.backdrop(plate, side); this.ground(floor, plate); this.mist();
    const f = this['p_' + this.key]; if (f && !opt.bare) f.call(this);
  }
  // 가운데 폭은 장소 그림, 양옆 네 폭은 따로 그린 옆 풍경(b3d/side_*.webp, tools/sideplate.py).
  // 왜: 예전에는 가운데 그림을 거울처럼 뒤집어 이어 붙여서 달이 셋 뜨고 나무·전각이 좌우 대칭으로 섰다
  backdrop(tex, side) {
    const A = this.A, set = t => { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; }; set(tex); if (side && side !== tex) set(side);
    const n = 5, th = Math.PI / n, hw = Math.tan(th) * RAD, up = 0.7, dn = 0.2, geos = [], k = Math.tan(th) / HALF;
    for (let i = 0; i < n; i++) {
      const off = i <= n / 2 ? i : i - n, y1 = EYE + (A.yh + up) * TH * RAD, y0 = EYE - (1 - A.yh + dn) * TH * RAD, g = new THREE.PlaneGeometry(hw * 2, y1 - y0), a = off * th * 2, uv = g.attributes.uv, e = new Float32Array(uv.count * 3);
      for (let q = 0; q < uv.count; q++) { const x = uv.getX(q), u = .5 + (x - .5) * k; e.set([off ? 1 : 0, Math.abs(off) === 1 ? (off > 0 ? x : 1 - x) : 1, 1 - u], q * 3); uv.setXY(q, off ? (LAP + (Math.abs(off) === 2 ? 1 - x : x) * k) / (k + 2 * LAP) : u, uv.getY(q) > .5 ? 1 + up : -dn); }
      g.setAttribute('aE', new THREE.BufferAttribute(e, 3)); g.translate(0, (y0 + y1) / 2, -RAD); g.rotateY(-a); geos.push(g);
    }
    this.bgU = { map: { value: tex }, side: { value: side || tex }, uBias: { value: 0 }, uMul: { value: new THREE.Vector3(1, 1, 1) } };
    const m = new THREE.ShaderMaterial({ uniforms: this.bgU, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute vec3 aE; varying vec3 vE; varying vec2 vU; void main(){ vU = uv; vE = aE; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // vE.x = 옆 폭인가. 가운데 폭의 양 끝 LAP 만큼은 옆 그림에 미리 섞어 둔 자리를 읽는다(이음매가 가운데 그림 안에서 풍경의 결을 따라 지나간다). 그림보다 위쪽 하늘은 흐린 하늘빛으로 녹인다
      fragmentShader: `varying vec2 vU; varying vec3 vE; uniform sampler2D map, side; uniform float uBias; uniform vec3 uMul;
        // 흐릴수록 낮은 단계 하나만 읽으면 네모난 칸이 보였다: 그 단계의 한 칸 거리로 아홉 곳을 읽어 평균 낸다
        vec3 tl(sampler2D t, vec2 u, float l){ if (l < 1.2) return textureLod(t, u, l).rgb; vec2 d = exp2(l) / vec2(textureSize(t, 0)) * smoothstep(1.2, 2.2, l) * .95; vec3 c = textureLod(t, u, l).rgb * 4.0; c += (textureLod(t, u + vec2(d.x, 0.0), l).rgb + textureLod(t, u - vec2(d.x, 0.0), l).rgb + textureLod(t, u + vec2(0.0, d.y), l).rgb + textureLod(t, u - vec2(0.0, d.y), l).rgb) * 2.0; c += textureLod(t, u + d, l).rgb + textureLod(t, u - d, l).rgb + textureLod(t, u + vec2(d.x, -d.y), l).rgb + textureLod(t, u + vec2(-d.x, d.y), l).rgb; return c / 16.0; }
        vec3 px(sampler2D t, float u, float lod){ float q = max(0.0, vU.y - 1.0); vec3 c = q < .15 ? tl(t, vec2(u, 1.0 - abs(1.0 - vU.y)), max(0.0, lod + min(4.0, q * 34.0))) : vec3(0.0); if (vU.y > .9) c = mix(c, (textureLod(side, vec2(.35, .86), 7.0).rgb + textureLod(side, vec2(.65, .86), 7.0).rgb) * .5, smoothstep(-.1, .12, vU.y - 1.0)); return c; }
        void main(){ const float L = ${LAP.toFixed(3)}, K = ${k.toFixed(5)}, T = K + 2.0 * L, E = (1.0 - K) * .5; vec3 c;
          vec2 sz = vec2(textureSize(map, 0)), gx = dFdx(vU) * sz, gy = dFdy(vU) * sz; float lod = .5 * log2(max(dot(gx, gx), dot(gy, gy)) + 1e-9) + uBias;   // 단계는 화면 크기로 한 번만 구한다(textureGrad 를 갈래마다 부르면 느리다)
          if (vE.x > .5) c = px(side, vU.x, lod + log2(T)); else { const float W = .05; float r = smoothstep(1.0 - E - L - .01, 1.0 - E - L + W, vU.x), l = 1.0 - smoothstep(E + L - W, E + L + .01, vU.x), s = max(r, l); vec3 a = vec3(0.0), b = vec3(0.0); if (s < 1.0) a = px(map, vU.x, lod); if (s > 0.0) b = px(side, r > l ? max(.002, (vU.x - (1.0 - E - L)) / T) : min(.998, (L + K + vU.x - E) / T), lod); c = mix(a, b, s); }   // 두 그림을 폭을 두고 섞는다(딱 잘라 이으면 흐릴 때 세로 이음매가 보였다)
        gl_FragColor = vec4(c * uMul, 1.0); }` });
    this.bg = new THREE.Mesh(mergeGeometries(geos), m); this.bg.renderOrder = -20; this.bg.frustumCulled = false; this.group.add(this.bg);
  }
  ground(tex, plate) {
    const A = this.A; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    this.gU = { map: { value: tex }, plate: { value: plate }, uTint: { value: new THREE.Vector3(...A.tint) }, uFar: { value: A.far }, uRefl: { value: A.refl }, uYh: { value: A.yh }, uGlow: { value: new THREE.Vector4(0, 0, 0, 0) }, uGlowC: { value: new THREE.Vector3() } };
    const m = new THREE.ShaderMaterial({ uniforms: this.gU, transparent: true, depthWrite: false,
      // 카메라 쪽으로는 바닥을 길게 늘인다: 세로 화면처럼 멀리 물러난 컷에서 바닥이 발 앞에서 끊기고 그 아래로 배경 그림이 비쳤다
      vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); w.xz *= 1.0 + 2.4 * smoothstep(-.05, .45, dot(w.xz, normalize(cameraPosition.xz + vec2(0.0, 1e-4))) / max(length(w.xz), 1e-4)); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec3 vW; uniform sampler2D map, plate; uniform vec3 uTint, uGlowC; uniform vec4 uGlow; uniform float uFar, uRefl, uYh; ${NOISE}
        void main(){ vec2 p = vW.xz, cd = normalize(cameraPosition.xz + vec2(0.0, 1e-4)); float r = dot(p, cd) > 0.0 ? abs(p.x * cd.y - p.y * cd.x) : length(p), n = nn(p * 1.3) * .6 + nn(p * 3.7) * .4; vec3 c = texture2D(map, vec2(p.x, -p.y) / 7.0 + .5).rgb * uTint;
          c *= .93 + .16 * nn(p * .55 + 4.0);
          if (uRefl > 0.0) { vec3 v = normalize(vW - cameraPosition); vec3 q = vec3(v.x, -v.y, v.z); float k = max(.12, -q.z); vec2 uv = vec2(.5 + q.x / k / (2.0 * ${HALF}), 1.0 - uYh + q.y / k / ${TH}); float f = pow(1.0 - abs(v.y), 3.0); uv += (n - .5) * .03; vec3 rf = vec3(0.0); for (int i = -2; i <= 2; i++) rf += min(texture2D(plate, uv + vec2(0.0, float(i) * .05 + (n - .5) * .08), 4.6).rgb, vec3(.34)); c += rf * .2 * uRefl * f * (.55 + .9 * n); }   // 달이 동그란 얼룩으로 비치지 않게 세로로 길게 번진다
          float g = uGlow.w * exp(-dot(vW - uGlow.xyz, vW - uGlow.xyz) * 1.6); c += uGlowC * g * (c + .12) * (1.0 - .74 * clamp(c, 0.0, 1.0));   /* 밝은 바닥은 이미 밝다: 무늬가 하얗게 타지 않게 */
          float a = 1.0 - smoothstep(uFar * .52, uFar, r + (n - .5) * 1.9); gl_FragColor = vec4(c, a); }` });
    const g = new THREE.CircleGeometry(A.far * 1.25, 48); g.rotateX(-Math.PI / 2); this.floor = new THREE.Mesh(g, m); this.floor.renderOrder = -10; this.group.add(this.floor);
    const sm = new THREE.ShadowMaterial({ color: new THREE.Color(...A.shadow), opacity: A.shA, depthWrite: false }); const sg = new THREE.PlaneGeometry(11, 9); sg.rotateX(-Math.PI / 2); this.sh = new THREE.Mesh(sg, sm); this.sh.position.y = .002; this.sh.receiveShadow = true; this.sh.renderOrder = -9; this.group.add(this.sh);
  }
  // 바닥을 기는 안개·김: 넓은 판 몇 장
  mist() {   // uN: 카메라에서 인물까지의 거리. 그보다 앞의 안개는 그리지 않는다(검은 신 위에 하얗게 얹혀 발이 유령처럼 보였다)
    const col = { peak: [1.0, .9, .8, .34], bamboo: [.42, .6, .8, .34], arena: [1, .97, .95, .1], pavilion: [.45, .55, .8, .22], valley: [.95, .97, 1, .32], hall: [.9, .93, 1, .3] }[this.key];
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: this.time, uN: { value: 2 }, uC: { value: new THREE.Vector4(...col) } },
      vertexShader: 'attribute float aS; varying vec2 vU; varying float vS, vD, vZ; void main(){ vU = uv; vS = aS; vZ = position.z; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
      fragmentShader: `varying vec2 vU; varying float vS, vD, vZ; uniform float uT, uN; uniform vec4 uC; ${NOISE} void main(){ vec2 p = vec2(vU.x * 5.0 + uT * (.05 + .03 * vS) + vS * 9.0, vU.y * 1.6 - uT * .02); float n = nn(p) * .55 + nn(p * 2.3 + 3.0) * .3 + nn(p * 5.1) * .15; float a = smoothstep(.3, .8, n) * smoothstep(0.0, .22, vU.y) * smoothstep(1.0, .35, vU.y) * smoothstep(0.0, .2, vU.x) * smoothstep(1.0, .8, vU.x) * smoothstep(uN * .98, uN * 1.3 + .2, vD); if (vS > 1.5) a *= smoothstep(-2.4, -1.5, vZ); gl_FragColor = vec4(uC.rgb, uC.a * a); }` });
    const gs = [[0, -2.6, 11, 1.5, 0], [0, -4.4, 15, 2.3, 0], [-3.6, -1.2, 7, 1.1, .9], [3.6, -1.2, 7, 1.1, -.9]].map(([x, z, w, h, ry], i) => { const g = new THREE.PlaneGeometry(w, h); g.translate(0, h * .36, 0); g.rotateY(ry); g.translate(x, 0, z); g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(4).fill(i), 1)); return g; });
    this.fog = new THREE.Mesh(mergeGeometries(gs), m); this.fog.renderOrder = 1; this.group.add(this.fog);
  }
  // ---- 소품 도우미
  toon(map, color = 0xffffff, o = {}) { return new THREE.MeshLambertMaterial(Object.assign({ map, color }, o)); }
  solid(geos, mat, shadow = true) { const m = new THREE.Mesh(mergeGeometries(geos), mat); m.castShadow = shadow; this.group.add(m); return m; }
  bark(base, dark, light) { return cv(128, 256, (g, w, h) => { const R = rnd(11); g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * h, l = 14 + R() * 70; g.strokeStyle = R() < .55 ? dark : light; g.globalAlpha = .1 + R() * .28; g.lineWidth = 1 + R() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (R() - .5) * 10, y + l / 2, x + (R() - .5) * 8, y + l); g.stroke(); } }); }
  cyl(x, z, r0, r1, h, y = 0, seg = 10) { const g = new THREE.CylinderGeometry(r1, r0, h, seg, 1); g.translate(x, y + h / 2, z); return g; }
  box(x, y, z, w, h, d, ry = 0) { const g = new THREE.BoxGeometry(w, h, d); g.rotateY(ry); g.translate(x, y, z); return g; }
  // 바람에 날리는 천: 위쪽 끝을 매달고 아래로 갈수록 크게 물결친다
  cloth(list, mat, sway = 1) {
    const gs = list.map(([x, y, z, w, h, ry], i) => { const g = new THREE.PlaneGeometry(w, h, 12, 18); g.translate(0, -h / 2, 0); const n = g.attributes.position.count, a = new Float32Array(n), p = new Float32Array(n).fill(i * 1.7); for (let k = 0; k < n; k++) a[k] = -g.attributes.position.getY(k); g.setAttribute('aH', new THREE.BufferAttribute(a, 1)); g.setAttribute('aP', new THREE.BufferAttribute(p, 1)); g.rotateY(ry || 0); g.translate(x, y, z); return g; });
    const T = this.time, W = this.wind; mat.side = THREE.DoubleSide; mat.onBeforeCompile = s => { s.uniforms.uT = T; s.uniforms.uW = W; s.vertexShader = 'attribute float aH, aP; uniform float uT, uW;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n float q = aH * ${sway.toFixed(2)}, ph = uT * 1.7 + aP; transformed.z += sin(ph - aH * 2.6) * .07 * q + sin(ph * 1.9 - aH * 5.0 + position.x * 3.0) * .025 * q; transformed.x += (sin(ph * .8 - aH * 1.4) * .05 + uW * .34) * q * min(1.0, q * .8); transformed.y += abs(uW) * .1 * q * q;`); };
    const m = new THREE.Mesh(mergeGeometries(gs), mat); m.renderOrder = mat.transparent ? 2 : 0; this.group.add(m); return m;
  }
  flame(x, y, z, s = .3) {
    if (!this.flameM) this.flameM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: this.time }, vertexShader: 'varying vec2 vU; varying float vP; void main(){ vU = uv; vec4 o = modelMatrix * vec4(0, 0, 0, 1); vP = o.x * 3.0 + o.z; float s = length(modelMatrix[0].xyz); vec4 mv = viewMatrix * o; mv.xy += position.xy * s * vec2(1.0, 1.5); gl_Position = projectionMatrix * mv; }',
      fragmentShader: `varying vec2 vU; varying float vP; uniform float uT; ${NOISE} void main(){ vec2 p = vU * vec2(2.0, 1.0) - vec2(1.0, 0.0); float n = nn(vec2(p.x * 2.4 + vP, p.y * 2.6 - uT * 2.8 + vP)) * .7 + nn(vec2(p.x * 5.0, p.y * 5.0 - uT * 4.6)) * .3; float b = 1.0 - smoothstep(.0, .62 * (1.0 - p.y * .82), abs(p.x + (n - .5) * .5 * p.y)); float a = b * smoothstep(0.0, .1, p.y) * smoothstep(1.0, .3, p.y + (1.0 - n) * .55); vec3 c = mix(vec3(1.6, .28, .05), vec3(2.6, 1.7, .6), smoothstep(.35, .95, a)); gl_FragColor = vec4(c * a, 1.0); }` });
    const m = new THREE.Mesh(this.fG || (this.fG = new THREE.PlaneGeometry(1, 1).translate(0, .3, 0)), this.flameM); m.position.set(x, y, z); m.scale.setScalar(s); m.renderOrder = 3; m.frustumCulled = false; this.group.add(m); return m;
  }
  rocks(list, map, snow) {
    const R = rnd(5), gs = list.map(([x, z, s, sy]) => { let g = new THREE.IcosahedronGeometry(1, 7); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-3); const p = g.attributes.position, f = [R() * 9, R() * 9, R() * 9]; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), n = 1 + .22 * Math.sin(a * 3.1 + f[0]) * Math.sin(b * 2.7 + f[1]) + .14 * Math.sin(c * 5.3 + f[2] + a * 2) + .045 * Math.sin(a * 11 + f[1] * 3) * Math.sin(b * 13 + f[0]) + .03 * Math.sin(c * 19 + b * 9 + f[2]) - .10 * Math.abs(Math.sin(a * 4.2 + c * 3.1 + f[0])), up = snow ? Math.max(0, b - .25) * .16 * s : 0; p.setXYZ(i, x + a * s * n * 1.2, b * s * (sy || .7) * n + up, z + c * s * n); } g.computeVertexNormals(); const uv = new THREE.BufferAttribute(new Float32Array(p.count * 2), 2); g.setAttribute('uv', uv); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * .22 + p.getZ(i) * .1, p.getY(i) * .3 + p.getZ(i) * .2); return g; });
    const m = this.toon(map); m.onBeforeCompile = s => {   // 세 방향에서 비춘 무늬를 섞는다(한 방향으로만 펴면 옆면에서 무늬가 길게 밀렸다)
      s.vertexShader = 'varying vec3 vRP, vRN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRP = position; vRN = normal;');
      s.fragmentShader = 'varying vec3 vRP, vRN;\n' + s.fragmentShader.replace('#include <map_fragment>', `vec3 rw = pow(abs(normalize(vRN)), vec3(4.0)); rw /= rw.x + rw.y + rw.z; float vUp = vRN.y; float rk = ${snow ? '.8' : '.34'};
        vec3 rc = texture2D(map, vRP.zy * rk).rgb * rw.x + texture2D(map, vRP.xz * rk).rgb * rw.y + texture2D(map, vRP.xy * rk + .37).rgb * rw.z; float fine = dot(texture2D(map, vRP.xy * rk * 3.7 + vRP.z).rgb, vec3(.333)); diffuseColor.rgb *= rc * (.72 + .7 * fine);` + (snow ? `
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .85, .95) * (.86 + .14 * smoothstep(.4, .95, vUp)), smoothstep(.18, .46, vUp + (fine - .4) * .5));` : '')); };
    return this.solid(gs, m);
  }
  tufts(list, colA, colB, h = .3) {   // 풀 포기(붓으로 친 잎 몇 줄)
    const t = cv(256, 256, (g, w, H_) => { const R = rnd(17); for (let i = 0; i < 62; i++) { const x = 128 + (R() + R() - 1) * 46, a = (x - 128) / 46 * .9 + (R() - .5) * .9, l = 70 + R() * R() * 170, dry = R(), c = dry < .14 ? '#8c8a5a' : dry < .55 ? colA : colB, q = 1.1 + R() * 1.7, gr = g.createLinearGradient(0, H_, 0, H_ - l); gr.addColorStop(0, '#0a100c'); gr.addColorStop(.3, colB); gr.addColorStop(.75, c); gr.addColorStop(1, dry > .7 ? '#a9cbb0' : c); g.fillStyle = gr; const tx = x + a * l * .42, ty = H_ - l * (1 - Math.abs(a) * .22), mx = x + a * l * .08, my = H_ - l * .62; g.beginPath(); g.moveTo(x - q, H_); g.quadraticCurveTo(mx - q, my, tx, ty); g.quadraticCurveTo(mx + q, my, x + q, H_); g.fill(); } });
    const gs = list.flatMap(([x, z, s]) => [0, 1.1].map(r => { const g = new THREE.PlaneGeometry(h * 1.2 * s, h * s); g.translate(0, h * s / 2, 0); g.rotateY(r); g.translate(x, 0, z); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(12).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); return g; }));
    const m = new THREE.MeshLambertMaterial({ map: t, transparent: true, alphaTest: .35, side: THREE.DoubleSide }), T = this.time, W = this.wind; m.onBeforeCompile = s => { s.uniforms.uT = T; s.uniforms.uW = W; s.vertexShader = 'uniform float uT, uW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x += (sin(uT * 2.0 + position.x * 4.0) * .02 + uW * .12) * uv.y;'); };
    const q = new THREE.Mesh(mergeGeometries(gs), m); this.group.add(q); return q;
  }
  shafts(list, col) {   // 비스듬히 내려오는 빛줄기
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: this.time, uC: { value: new THREE.Vector3(...col) } }, vertexShader: 'attribute float aS; varying vec2 vU; varying float vS; void main(){ vU = uv; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vU; varying float vS; uniform float uT; uniform vec3 uC; void main(){ float a = pow(sin(vU.x * 3.1416), 2.0) * smoothstep(0.0, .35, vU.y) * smoothstep(1.0, .7, vU.y) * (.7 + .3 * sin(uT * .6 + vS * 2.4)); gl_FragColor = vec4(uC * a, 1.0); }' });
    const gs = list.map(([x, z, w, h, tilt], i) => { const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2 - .1, 0); g.rotateZ(tilt); g.translate(x, 0, z); g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(4).fill(i), 1)); return g; });
    const q = new THREE.Mesh(mergeGeometries(gs), m); q.renderOrder = 2; this.group.add(q);
  }
  rail(z, x0, x1, step, mat, o) {   // 난간: 기둥과 가로대
    const gs = []; for (let x = x0; x <= x1 + .01; x += step) { gs.push(this.box(x, o.h / 2, z, o.post, o.h, o.post)); if (o.cap) gs.push(this.box(x, o.h + o.post * .3, z, o.post * 1.35, o.post * .6, o.post * 1.35)); }
    for (const [y, t] of o.bars) for (let x = x0; x < x1 - .01; x += step) { const w = Math.min(step, x1 - x); gs.push(this.box(x + w / 2, y, z, w, t, t * (o.flat || 1))); } return gs;   // 기둥 사이마다 한 토막: 하나로 길게 두면 무늬가 늘어져 색이 뚝뚝 끊겼다
  }
  // ---- 전장별 소품. 인물이 싸우는 앞뒤 1.3 안에는 아무것도 두지 않는다
  p_peak() {
    const rock = this.gU.map.value; this.rocks([[-3.4, -2.5, .55], [-4.6, -1.4, .8, .6], [3.9, -3.0, .5], [4.9, -1.7, .75, .55], [-2.1, -3.9, .42], [1.6, -4.2, .5, .5], [5.4, .8, .5], [-5.2, 1.2, .55]], rock);
    this.tufts([[-2.9, -2.1, 1.1], [-3.6, -1.7, .9], [3.3, -2.5, 1.2], [4.0, -2.2, .9], [2.6, -3.4, 1], [-1.6, -3.2, .9], [.6, -3.6, .8], [-4.1, .4, 1], [4.4, .3, 1.1]], '#b8773a', '#6d4526', .34);
    this.shafts([[1.4, -5, 1.6, 6, .42], [3.4, -5.6, 1.1, 6.4, .42], [-.6, -5.4, .8, 6, .42]], [.09, .058, .03]);
  }
  p_bamboo() {
    const tex = cv(64, 512, (g, w, h) => { const R = rnd(3), gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#0f2420'); gr.addColorStop(.35, '#3f6a55'); gr.addColorStop(.6, '#2b4c40'); gr.addColorStop(1, '#0c1c1a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.globalAlpha = .12; g.strokeStyle = R() < .5 ? '#7fae8c' : '#0a1614'; const x = R() * w; g.beginPath(); g.moveTo(x, R() * h); g.lineTo(x, R() * h); g.stroke(); } g.globalAlpha = 1; for (let k = 0; k < 4; k++) { const y = (k + .5) * h / 4; g.fillStyle = '#081412'; g.fillRect(0, y, w, 5); g.fillStyle = '#7ea78a'; g.fillRect(0, y - 5, w, 4); } });
    tex.wrapT = THREE.RepeatWrapping; const R = rnd(29), pos = [];
    for (let i = 0; i < 46; i++) { const back = i < 30, x = back ? (R() - .5) * 11 : (R() < .5 ? -1 : 1) * (3.1 + R() * 2.8), z = back ? -1.9 - R() * 4.2 : -1.6 + R() * 1.2; pos.push([x, z, .034 + R() * .03, (R() - .5) * .14, (R() - .5) * .14]); }
    const H = 5.2, mk = (h, y0) => { const g = new THREE.CylinderGeometry(.92, 1, h, 8, 1, false); g.translate(0, h / 2, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, (uv.getY(i) * h + y0) / 1.9); return g; };
    const mat = this.toon(tex, 0xc4e2ec); mat.emissive.set(0x44685f); mat.emissiveMap = tex; const im = new THREE.InstancedMesh(mk(H, 0), mat, pos.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); im.castShadow = true; im.frustumCulled = false;
    pos.forEach((p, i) => { Q.setFromEuler(E.set(p[3], R() * 6, p[4])); im.setMatrixAt(i, M.compose(new THREE.Vector3(p[0], 0, p[1]), Q, new THREE.Vector3(p[2], 1, p[2]))); }); this.group.add(im); const mat2 = this.toon(tex, 0xd6f0ee); mat2.emissive.set(0x9ccbb8); mat2.emissiveMap = tex; mat2.side = THREE.DoubleSide; this.stalks = { im, pos, mk, mat, mat2 };   // mat2: 베인 밑동. 안개 앞에 홀로 서므로 달빛을 더 받는다(예전에는 검은 말뚝처럼 보였다)
    const lt = cv(128, 128, (g, w, h) => { const q = rnd(8); for (let i = 0; i < 13; i++) { const a = -2.5 + i * .33 + q() * .3, l = 34 + q() * 26; g.save(); g.translate(64, 40); g.rotate(a + 1.57); g.fillStyle = ['#254a3c', '#3a6b52', '#16332b', '#5b8f6e'][i % 4]; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(6, l * .4, 0, l); g.quadraticCurveTo(-6, l * .4, 0, 0); g.fill(); g.restore(); } });
    const n = 220, lm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map: lt, alphaTest: .4, side: THREE.DoubleSide, color: 0xb6d8e8 }), n); lm.frustumCulled = false; for (let i = 0; i < n; i++) { const p = pos[i % pos.length], y = 1.5 + R() * 2.6, s = .35 + R() * .45; Q.setFromEuler(E.set((R() - .5) * 1.2, R() * 6.28, (R() - .5) * .8)); lm.setMatrixAt(i, M.compose(new THREE.Vector3(p[0] + (R() - .5) * .6, y, p[1] + (R() - .5) * .6), Q, new THREE.Vector3(s, s, s))); } this.group.add(lm);
    { const q = rnd(61); this.tufts([...Array(34)].map((_, i) => { const e = i < 24; return [e ? (q() - .5) * 9 : (q() < .5 ? -1 : 1) * (3.4 + q() * 1.8), e ? -1.75 - q() * 2.2 : -1 + q() * 2.2, .55 + q() * .75]; }), '#39685a', '#1d3f38', .34); };
    this.shafts([[.6, -3.2, .9, 6, -.32], [2.1, -4.2, 1.3, 6, -.32], [-1.8, -4.6, .8, 6, -.32]], [.07, .12, .2]);
  }
  // 대나무가 베인다: 위쪽이 비스듬한 단면을 따라 미끄러지다 넘어간다
  cutBamboo(x, y = .75, n = 3) {
    const S = this.stalks; if (!S) return []; const free = S.pos.map((p, i) => [Math.hypot(p[0] - x, p[1] + 2.2), i]).filter(q => !S.pos[q[1]].cut && S.pos[q[1]][1] < -1.5).sort((a, b) => a[0] - b[0]).slice(0, n), out = [];
    const M = new THREE.Matrix4(); free.forEach(([, i], k) => {
      const p = S.pos[i], h = y + k * .06; p.cut = true; const E = new THREE.Euler(p[3], 0, p[4]), Q = new THREE.Quaternion().setFromEuler(E); S.im.setMatrixAt(i, M.compose(new THREE.Vector3(p[0], -9, p[1]), Q, new THREE.Vector3(1e-3, 1e-3, 1e-3))); const low = new THREE.Mesh(S.mk(h, 0), S.mat2); low.scale.set(p[2], 1, p[2]); low.quaternion.copy(Q); low.position.set(p[0], 0, p[1]); low.castShadow = true; this.group.add(low);   // 밑동은 따로 만든다: 통째로 눌러 줄이면 마디가 촘촘히 겹쳐 검은 말뚝이 됐다
      
      const top = new THREE.Mesh(S.mk(5.2 - h, h), S.mat); top.scale.set(p[2], 1, p[2]); top.quaternion.copy(Q); top.position.set(0, h, 0).applyQuaternion(Q); top.position.x += p[0]; top.position.z += p[1]; top.castShadow = true; this.group.add(top);
      const cap = new THREE.Mesh(new THREE.CircleGeometry(p[2] * 1.02, 10), new THREE.MeshBasicMaterial({ color: 0xcfe2c0 })); cap.rotation.x = -Math.PI / 2 + .35; cap.position.set(p[0], h + .012, p[1]); this.group.add(cap);
      this.cut.push({ m: top, t: -.12 - k * .09, d: [.8, 1.15, .62, 1][(k + this.cut.length) % 4] * (x > 0 ? 1 : -1), y: top.position.y, x: top.position.x }); out.push(new THREE.Vector3(p[0], h, p[1]));
    }); S.im.instanceMatrix.needsUpdate = true; return out;
  }
  banners(list, col, trim, mark) {
    const tex = cv(128, 384, (g, w, h) => { const R = rnd(4); g.fillStyle = col; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.globalAlpha = .022; g.fillStyle = R() < .5 ? '#000' : '#fff'; g.fillRect(R() * w, 0, .6 + R() * 1.4, h); g.fillRect(0, R() * h, w, .6 + R() * 1.2); } g.globalAlpha = 1; g.strokeStyle = trim; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); g.lineWidth = 2; g.strokeRect(15, 15, w - 30, h - 30); for (const [a, b, u, v] of [[15, 15, 1, 1], [w - 15, 15, -1, 1], [15, h - 15, 1, -1], [w - 15, h - 15, -1, -1]]) { g.beginPath(); g.moveTo(a, b + v * 26); g.quadraticCurveTo(a + u * 4, b + v * 4, a + u * 26, b); g.moveTo(a, b + v * 40); g.quadraticCurveTo(a + u * 14, b + v * 14, a + u * 40, b); g.stroke(); } g.beginPath(); g.moveTo(15, h - 64); g.quadraticCurveTo(w / 2, h - 18, w - 15, h - 64); g.stroke(); if (mark) { g.fillStyle = mark[1]; g.font = '900 78px "Noto Serif KR",serif'; g.textAlign = 'center'; [...mark[0]].forEach((c, i) => g.fillText(c, w / 2, 130 + i * 96)); } });
    const wood = this.bark('#6b4634', '#2f1c14', '#a87a58'); this.solid(list.flatMap(([x, z, h]) => [this.cyl(x, z, .045, .035, h), this.box(x, h * .95, z + .3, .72, .035, .035), this.box(x, h * .95, z + .15, .04, .04, .3), this.cyl(x, z, .15, .11, .16)]), this.toon(wood));
    this.cloth(list.map(([x, z, h]) => [x, h * .94, z + .3, .54, h * .66, 0]), new THREE.MeshLambertMaterial({ map: tex }), .8);
  }
  brazier(list, snow) { const st = this.bark('#6a6660', '#2a2724', '#a39d92'); this.solid(list.flatMap(([x, z]) => [this.cyl(x, z, .2, .15, .12), this.cyl(x, z, .09, .08, .5, .1), this.cyl(x, z, .1, .24, .16, .58, 12)]), this.toon(st)); list.forEach(([x, z]) => this.flame(x, .7, z, .42)); }
  p_arena() {
    this.banners([[-3.7, -2.7, 3.1], [3.7, -2.7, 3.1], [-5.6, -4.6, 3.0], [5.6, -4.6, 3.0]], '#f1ede3', '#b98f45');
    this.brazier([[-2.4, -3.9], [2.4, -3.9]]); const st = this.bark('#b9aea0', '#7a6f64', '#e4dccf');
    this.solid([...this.rail(-4.7, -7, 7, .78, null, { h: .52, post: .12, cap: true, bars: [[.42, .07], [.14, .07]] })], this.toon(st));
  }
  p_pavilion() {
    const w = this.bark('#4d3d38', '#1b1413', '#8f7a6c'), m = this.toon(w); m.emissive.set(0x4a5270); m.emissiveMap = w; const bars = [[.44, .05], [.26, .035], [.1, .035]]; this.railM = m; this.railSeg = [...Array(8)].map((_, i) => ({ x: -5 + 1.25 * (i + .5), m: this.solid(bars.map(([y, t]) => this.box(-5 + 1.25 * (i + .5), y, -2.5, 1.25, t, t)), m) })); this.solid([...this.rail(-2.5, -5, 5, 1.25, null, { h: .5, post: .09, cap: true, bars: [] }), this.cyl(-2.5, -2.5, .11, .1, 3.4), this.cyl(2.5, -2.5, .11, .1, 3.4), this.cyl(-5, -2.5, .11, .1, 3.4), this.cyl(5, -2.5, .11, .1, 3.4), this.box(0, 2.75, -2.5, 11, .16, .14), this.box(0, 2.5, -2.5, 11, .05, .06)], m);
    // 얇은 비단: 위에서 모이고 아래로 풀리는 주름을 높낮이로 만들어 옆빛을 준다. 겹친 곳은 짙고 편 곳은 비친다. 예전에는 곧은 세로줄이라 비닐 발 같았다
    const t = cv(256, 512, (g, W, H) => { const R = rnd(21), im = g.createImageData(W, H), D = im.data, fo = [...Array(5)].map((_, i) => [R() * 6.28, 7 + i * 4.2 + R() * 3, 1.5 / (1 + i * .55), R() * 6.28, (R() - .5) * 2.6]), hem = [...Array(5)].map(() => [3 + R() * 9, R() * 6.28]);
      const hgt = (u, v) => { const sp = .72 + .28 * v, x = .5 + (u - .5) / sp; let s = 0; for (const [p, f, a, q, k] of fo) { const c = Math.sin(x * f + p + k * v + .5 * Math.sin(v * 3.1 + q)); s += a * Math.pow(.5 + .5 * c, 1.7) * (.6 + .4 * Math.sin(v * 2.4 + q)); } return s / 2.6; };
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = i / W, v = j / H, h = hgt(u, v), dx = (hgt(u + .008, v) - h) / .008, l = Math.max(0, Math.min(1, .54 - dx * .10)), wv = .5 + .5 * Math.sin(j * 2.1) * Math.sin(i * 2.3), hm = v > .955 && v < .967 || v > .974 && v < .979 ? 1 : 0; let e = 0; for (const [f, p] of hem) e += Math.sin(u * f + p); const cut = .992 - .004 * e - v, sd = Math.min(u, 1 - u) * 28, k = (j * W + i) * 4;
        const c = .40 + .78 * l + .05 * wv; D[k] = Math.min(255, 196 * c + hm * 10); D[k + 1] = Math.min(255, 206 * c + hm * 6); D[k + 2] = Math.min(255, 232 * c); D[k + 3] = 255 * Math.max(0, Math.min(1, cut * 160)) * Math.min(1, .55 + sd) * Math.min(.94, .26 + .62 * h + .12 * (1 - l) + hm * .30 + .04 * wv); }
      g.putImageData(im, 0, 0); });
    this.cloth([[-2.05, 2.68, -2.42, .9, 2.35, 0], [2.95, 2.68, -2.42, .95, 2.35, 0], [-4.4, 2.68, -2.42, .9, 2.3, 0]], new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, emissive: 0x1a2340 }), 1.25);
    const lan = [[-1.25, 2.2, -2.35], [1.25, 2.2, -2.35]]; this.solid(lan.flatMap(([x, y, z]) => [this.box(x, y + .17, z, .2, .03, .2), this.box(x, y - .17, z, .2, .03, .2), this.cyl(x, z, .008, .008, .4, y + .18, 4)]), m, false);
    const lt = cv(96, 192, (g, W, H) => { const q = g.createRadialGradient(W / 2, H * .56, 6, W / 2, H * .56, H * .62); q.addColorStop(0, '#fff0c0'); q.addColorStop(.35, '#f0a648'); q.addColorStop(1, '#6e2c10'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.globalAlpha = .16; const R = rnd(5); for (let i = 0; i < 70; i++) { g.strokeStyle = R() < .5 ? '#fff' : '#7a3a14'; g.beginPath(); const x = R() * W, y = R() * H; g.moveTo(x, y); g.lineTo(x + (R() - .5) * 26, y + (R() - .5) * 9); g.stroke(); } g.globalAlpha = 1; g.strokeStyle = '#1c0f0a'; g.lineWidth = 9; g.strokeRect(0, 0, W, H); g.lineWidth = 3.5; for (const x of [.34, .66]) { g.beginPath(); g.moveTo(W * x, 0); g.lineTo(W * x, H); g.stroke(); } for (const y of [.16, .84]) { g.beginPath(); g.moveTo(0, H * y); g.lineTo(W, H * y); g.stroke(); } });
    const gm = new THREE.MeshBasicMaterial({ map: lt, color: C(0xffffff, 1.35) });   // 창살과 종이결이 있는 등롱 this.solid(lan.map(([x, y, z]) => this.box(x, y, z, .15, .3, .15)), gm, false);
  }
  // 눈밭의 발자국: 걸어온 길을 따라 두 줄로 찍힌 오목한 자국
  prints(x0, x1, z) {
    const t = this.printT || (this.printT = cv(64, 64, (g) => { for (const [x, y, a, b, o] of [[32, 24, 12, 19, .85], [32, 50, 9, 10, .8]]) { const q = g.createRadialGradient(x, y, 2, x, y, b); q.addColorStop(0, `rgba(66,78,112,${o})`); q.addColorStop(.72, `rgba(92,104,140,${o * .85})`); q.addColorStop(1, 'rgba(150,160,190,0)'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); } }));
    const d = Math.sign(x1 - x0), n = Math.floor(Math.abs(x1 - x0) / .27), gs = []; for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, g = new THREE.PlaneGeometry(.13, .25); g.rotateX(-Math.PI / 2); g.rotateY(-d * Math.PI / 2 + s * .12); g.translate(x0 + d * (i + .5) * .27, .007, z + s * .075 + Math.sin(i * 7.3) * .012); gs.push(g); }
    if (!gs.length) return; const m = new THREE.Mesh(mergeGeometries(gs), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.renderOrder = -9; this.group.add(m);
  }
  // 바닥 접사 한 컷을 위한 땅: 젖은 흙과 잔돌, 댓잎을 또렷하게 그린 판을 그 자리에만 덮는다(전장 바닥 그림은 가까이서 칸이 보였다). m 이 땅에 닿을수록 그림자가 진해진다
  patch(m) {
    const N = 1024, S = 1.7, R = rnd(77), t = cv(N, N, g => {
      g.fillStyle = '#262a30'; g.fillRect(0, 0, N, N);
      for (const [n, r0, r1, a] of [[260, 40, 130, .07], [1500, 7, 18, .05], [15000, .8, 4, .26]]) for (let i = 0; i < n; i++) { const v = R(); g.fillStyle = v < .5 ? `rgba(10,12,16,${a * (.5 + R())})` : `rgba(${78 + R() * 40 | 0},${84 + R() * 38 | 0},${92 + R() * 40 | 0},${a * (.4 + R() * .8)})`; g.beginPath(); const r = r0 + R() * (r1 - r0); g.ellipse(R() * N, R() * N, r, r * (.5 + R() * .5), R() * 3.1, 0, 7); g.fill(); }
      for (let i = 0; i < 210; i++) { const x = R() * N, y = R() * N, r = 2 + R() * R() * R() * 15, q = g.createRadialGradient(x - r * .35, y - r * .45, r * .1, x, y, r); g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(x + r * .2, y + r * .35, r * 1.12, r * .92, 0, 0, 7); g.fill(); q.addColorStop(0, '#666e78'); q.addColorStop(.55, '#444a53'); q.addColorStop(1, '#262a30'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, r, r * (.7 + R() * .25), R() * 3, 0, 7); g.fill(); }
      const leaf = (x, y, l, w, a, c0, c1) => { g.save(); g.translate(x, y); g.rotate(a); const path = (dx, dy) => { g.beginPath(); g.moveTo(-l + dx, dy); g.bezierCurveTo(-l * .5 + dx, -w + dy, l * .3 + dx, -w * .9 + dy, l + dx, l * .05 + dy); g.bezierCurveTo(l * .3 + dx, w * .8 + dy, -l * .5 + dx, w + dy, -l + dx, dy); }; g.fillStyle = 'rgba(0,0,0,.5)'; path(2, 3.5); g.fill(); const q = g.createLinearGradient(0, -w, 0, w); q.addColorStop(0, c0); q.addColorStop(.5, c1); q.addColorStop(1, c0); g.fillStyle = q; path(0, 0); g.fill(); g.strokeStyle = 'rgba(230,235,190,.32)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-l, 0); g.quadraticCurveTo(0, -2, l * .96, l * .05); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 1; for (let i = -3; i <= 3; i++) if (i) { g.beginPath(); g.moveTo(-l * .85, i * w * .06); g.quadraticCurveTo(0, i * w * .24, l * .85, l * .045 + i * w * .04); g.stroke(); } g.restore(); };
      const C = [['#38452a', '#5f7340'], ['#4a5230', '#7f8748'], ['#5a4d2a', '#8d7a42'], ['#2f3d2b', '#4e6440'], ['#54402a', '#7d6242']];
      for (let i = 0; i < 74; i++) { const a = R() * 6.28, d = 96 + Math.sqrt(R()) * 400, c = C[R() * C.length | 0]; leaf(N / 2 + Math.cos(a) * d, N / 2 + Math.sin(a) * d, 38 + R() * 48, 6.5 + R() * 5.5, R() * 6.28, c[0], c[1]); }
      g.globalCompositeOperation = 'destination-in'; const f = g.createRadialGradient(N / 2, N / 2, N * .3, N / 2, N / 2, N * .5); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = f; g.fillRect(0, 0, N, N); });
    t.anisotropy = 8; const G = new THREE.PlaneGeometry(S, S); G.rotateX(-Math.PI / 2); const p = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); p.renderOrder = -8;
    const st = cv(128, 128, g => { const q = g.createRadialGradient(64, 64, 14, 64, 64, 62); q.addColorStop(0, 'rgba(0,0,0,.95)'); q.addColorStop(.45, 'rgba(0,0,0,.6)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }), sg = new THREE.PlaneGeometry(1, 1); sg.rotateX(-Math.PI / 2); const s = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false })); s.renderOrder = -7;
    const sync = () => { p.position.set(m.position.x, .008, m.position.z); s.position.set(m.position.x + .008, .01, m.position.z + .01); const h = Math.max(0, m.position.y); s.scale.set(.14 + h * .3, 1, .17 + h * .3); s.rotation.y = m.rotation.y; s.material.opacity = Math.max(0, 1 - h * 1.6); }; sync(); return { o: [p, s], sync };
  }
  bay(x) { return (this.railSeg || []).filter(q => q.m.visible && Math.abs(Math.abs(q.x) - 2.5) > .7).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).map(q => q.x)[0]; }   // 기둥 옆이 아닌, 가장 가까운 난간 칸의 가운데
  // 난간 너머 아래: 달빛이 부서지는 강과 그 위에 걸린 안개. 떨어지는 사람을 내려다보는 한 컷에만 쓴다
  abyss(x, z, y = -9.4) {
    const g = new THREE.PlaneGeometry(64, 64); g.rotateX(-Math.PI / 2); const m = new THREE.ShaderMaterial({ depthWrite: true, uniforms: { uT: this.time, uR: { value: new THREE.Vector4(0, 0, -1, 0) } }, vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // uR = 빠진 자리(x, z)와 그때부터 흐른 초: 파문 셋이 번진다. 물살은 사방으로 고르게 일렁인다(한쪽으로 긴 줄무늬는 비스듬히 볼 때 비탈처럼 보였다)
      fragmentShader: `varying vec2 vP; uniform float uT; uniform vec4 uR; ${NOISE} void main(){ vec2 p = vP; float bank = abs(p.x * .8 + p.y * .25 + (nn(p * .7) - .5) * 1.6 + (nn(p * 2.6) - .5) * .5) - 2.6; vec2 q = p, rd = p - uR.xy; float dr = length(rd) * (1.0 + .16 * (nn(rd * 1.7 + 3.0) - .5)), ring = 0.0;
        if (uR.z >= 0.0) for (int i = 0; i < 3; i++) { float t = uR.z - float(i) * .26; if (t < 0.0) continue; float R = .22 + 1.75 * (1.0 - exp(-t * 1.25)), wd = .045 + .05 * t; ring += (exp(-pow((dr - R) / wd, 2.0)) - .7 * exp(-pow((dr - R + wd * 1.9) / wd, 2.0))) * exp(-t * 1.5) * (1.0 - .25 * float(i)); }
        q += rd / max(dr, .05) * ring * .12; float r = nn(vec2(q.x * 1.5 + uT * .35, q.y * 2.6 - uT * .7)) * .42 + nn(mat2(.8, .6, -.6, .8) * q * 5.2 + vec2(uT * .5, -uT * .9)) * .36 + nn(mat2(.6, -.8, .8, .6) * q * 11.0 - vec2(0.0, uT * 1.6)) * .22;
        vec3 w = mix(vec3(.010, .018, .042), vec3(.040, .066, .128), smoothstep(.3, .75, r)); float path = exp(-pow((p.x - .35 - p.y * .10) * .72, 2.0)), e1 = nn(q * vec2(4.2, 8.4) + vec2(uT * .8, -uT * 1.3)), e2 = nn(mat2(.8, .6, -.6, .8) * q * vec2(7.6, 15.0) - vec2(uT * .6, uT * 1.9)), gl = (1.0 - abs(e1 * 2.0 - 1.0)) * .55 + (1.0 - abs(e2 * 2.0 - 1.0)) * .45;   // 달빛은 물결 등줄기에만 가늘게 부서진다
        w += vec3(.66, .78, 1.0) * smoothstep(.80, .97, gl) * smoothstep(.36, .62, r) * (path * 1.15 + .10); w += vec3(.62, .74, .95) * max(0.0, ring) * (.22 + .75 * smoothstep(.35, .7, r)); w *= 1.0 + min(0.0, ring) * .7;
        vec2 p1 = mat2(.8, .6, -.6, .8) * p, p2 = mat2(.28, .96, -.96, .28) * p; vec2 wp = vec2(nn(p1 * 1.7), nn(p2 * 1.9 + 4.0)) * 1.1; float k = nn(p * 1.6 + wp) * .5 + nn(p1 * 3.3 + wp * 1.4 + 9.0) * .32 + nn(p2 * 6.1 + wp * 2.0 + 21.0) * .18; vec3 c = mix(vec3(.008, .01, .02), vec3(.055, .065, .1), smoothstep(.35, .75, k)); c = mix(w, c, smoothstep(-.12, .1, bank)); c += vec3(.3, .36, .5) * smoothstep(.14, .0, abs(bank)) * smoothstep(.45, .7, r) * .5;
        float f = nn(p * .55 + vec2(uT * .16, 0.0)) * .6 + nn(p * 1.4 - vec2(uT * .1, 3.0)) * .4, D = length(p); c = mix(c, vec3(.10, .13, .22), smoothstep(.42, .85, f) * .5 * smoothstep(1.0, 4.0, D)); gl_FragColor = vec4(mix(c, vec3(.030, .042, .078), smoothstep(3.0, 13.0, D)), 1.0); }` });
    const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.frustumCulled = false; this.group.add(q); return q;
  }
  // 난간이 부서진다: 그 칸의 가로대를 없애고 부러진 토막들을 돌려준다(날리는 것은 battle.js 가)
  breakRail(x) {
    const s = (this.railSeg || []).filter(q => q.m.visible).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; if (!s) return []; s.m.visible = false; const out = [], lit = this.railM.clone(); lit.color.set(0xd8c4ae); lit.emissive.set(0x2c3a58);   // 날아가는 조각은 달빛을 받는다(어두워서 부서지는 줄 몰랐다)
    for (const [y, t] of [[.44, .05], [.26, .035], [.1, .035]]) { for (const d of [-1, 1]) { const g = this.box(0, 0, 0, .2 + Math.random() * .12, t, t); const st = new THREE.Mesh(g, this.railM); st.position.set(s.x + d * .5, y, -2.5); st.rotation.set(0, d * .16, d * (.1 + Math.random() * .25)); this.group.add(st); }
      for (let i = 0; i < 5; i++) { const q = new THREE.Mesh(this.box(0, 0, 0, .1 + Math.random() * .24, t * (.6 + Math.random() * .5), t * .8), lit); q.position.set(s.x + (i - 2) * .17, y, -2.5); q.castShadow = true; out.push(q); } }
    return out;
  }
  p_valley() {
    const w = this.bark('#4a3a30', '#1c1410', '#8b7566'), m = this.toon(w), R = rnd(77), br = [], tips = [];
    // 가지: 마디마다 꺾이고 빨리 가늘어진다. 곧고 굵은 손가락 꼴이면 산호처럼 보인다
    const up = new THREE.Vector3(0, 1, 0), dir = (d, a, u) => d.clone().add(new THREE.Vector3((R() - .5) * a, (R() - .5) * u, (R() - .5) * a * .7)).normalize();
    const seg = (p, q, r0, r1, s) => { const d = q.clone().sub(p), l = d.length(), g = new THREE.CylinderGeometry(r1, r0, l, s, 1); g.translate(0, l / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.normalize())); g.translate(p.x, p.y, p.z); br.push(g); };
    const grow = (p, d, r, l, n) => {
      const K = n > 3 ? 4 : 3, r1 = r * (n > 4 ? .74 : .66); let a = p.clone(), e = d.clone();
      for (let i = 0; i < K; i++) { e = dir(e, n > 4 ? .5 : .85, .5); if (n < 4 && e.y < -.1) e.y *= .3; const b = a.clone().addScaledVector(e, l / K), q0 = r + (r1 - r) * i / K, q1 = r + (r1 - r) * (i + 1) / K, s = n > 3 ? 12 : 8, qe = !n && i === K - 1 ? .0022 : q1; seg(a, b, q0 * (n > 4 && !i ? 1.5 : 1), qe, s); if (n || i < K - 1) { const j = new THREE.SphereGeometry(q1 * 1.02, s, n > 1 ? 6 : 4); j.translate(b.x, b.y, b.z); br.push(j); }
        if (n < 3) tips.push(a.clone().lerp(b, R())); if (n && n < 5 && R() < .55) { const w = dir(e, 2.4, 1.2), z = b.clone().addScaledVector(w, .10 + R() * .16); seg(b, z, q1 * .34, .0018, 6); tips.push(z, b.clone().lerp(z, .5)); } a = b; }
      if (!n) { tips.push(a); return; }
      const k = n > 4 ? 3 : 2, ph = R() * 6.3; for (let i = 0; i < k; i++) { const t = ph + i * 6.283 / k + (R() - .5), s = n > 4 ? .95 : .80, w = e.clone().multiplyScalar(.62).add(new THREE.Vector3(Math.cos(t) * s, (R() - .35) * .34, Math.sin(t) * s * .75)).normalize(); grow(a, w, r1 * (i ? .62 : .80), l * (.80 + R() * .24), n - 1); } };
    grow(new THREE.Vector3(-4.15, -.05, -2.9), new THREE.Vector3(.30, 1, .05).normalize(), .13, .62, 5); grow(new THREE.Vector3(3.9, -.05, -3.3), new THREE.Vector3(-.36, 1, 0).normalize(), .105, .56, 5);
    m.onBeforeCompile = s => { s.vertexShader = 'varying float vSn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSn = normal.y;'); s.fragmentShader = 'varying float vSn;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .95, 1.0), smoothstep(.52, .80, vSn + (diffuseColor.r - .25) * .5));'); };   // 가지 위쪽에 얹힌 눈
    this.solid(br, m); for (const [x, z, h] of [[-4.15, -2.9, .15], [3.9, -3.3, .13]]) {   // 원판처럼 떠 보이지 않게: 완만한 둔덕이 눈밭으로 스며들고, 줄기 둘레는 우묵하다
      const g = new THREE.CircleGeometry(1.15, 40, 0, 6.2832), N = 14, K = 40, Q = [], C = [], I = []; for (let i = 0; i <= N; i++) for (let j = 0; j < K; j++) { const u = i / N, a = j / K * 6.2832, b = 1 + .16 * Math.sin(a * 3 + x) + .08 * Math.sin(a * 7), r = u * 1.15 * b, y = h * Math.exp(-u * u * 5.5) * (1 - .55 * Math.exp(-u * u * 90)) + .02 * Math.sin(r * 9 + a * 2) * (1 - u) * u; Q.push(Math.cos(a) * r * 1.15, y + .004, Math.sin(a) * r); const al = Math.min(1, Math.max(0, (.98 - u) * 1.9)); C.push(.86, .9, .98, al * al * (3 - 2 * al)); if (i) { const p = (i - 1) * K + j, q = (i - 1) * K + (j + 1) % K; I.push(p, q, p + K, q, q + K, p + K); } }
      g.dispose(); const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); G.setIndex(I); G.computeVertexNormals(); { const n = G.attributes.normal; if (n.getY(K * 3) < 0) { I.reverse(); G.setIndex(I); G.computeVertexNormals(); } }
      const M = new THREE.Mesh(G, new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, depthWrite: false })); M.position.set(x, 0, z); M.receiveShadow = true; M.renderOrder = -9; this.group.add(M); }   // 밑동을 덮은 눈더미
    const pt = cv(64, 64, (g) => { g.translate(32, 32); for (let i = 0; i < 5; i++) { g.rotate(1.2566); const gr = g.createRadialGradient(0, -14, 2, 0, -14, 16); gr.addColorStop(0, '#f2a3b4'); gr.addColorStop(.55, '#fbd3da'); gr.addColorStop(1, '#fff0f1'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -15, 11, 13, 0, 0, 7); g.fill(); } g.fillStyle = '#f7d77a'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); });
    const CL = [0xffffff, 0xffe9ec, 0xf7c0cb], cc = new THREE.Color(), n = tips.length * 2, im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map: pt, alphaTest: .4, side: THREE.DoubleSide, emissive: 0x6a4048 }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); im.frustumCulled = false;
    for (let i = 0; i < n; i++) { const p = tips[i / 2 | 0], s = .045 + R() * R() * .05; im.setColorAt(i, cc.setHex(CL[R() * 3 | 0])); Q.setFromEuler(E.set(R() * 3, R() * 6, R() * 6)); im.setMatrixAt(i, M.compose(new THREE.Vector3(p.x + (R() - .5) * .06, p.y + (R() - .5) * .06, p.z + (R() - .5) * .06), Q, new THREE.Vector3(s, s, s))); } this.group.add(im);
    const fg = this.rail(-2.9, -.9, 3.3, .7, null, { h: .62, post: .07, bars: [[.48, .045], [.24, .045]] }); this.solid(fg, m); this.solid([...Array(7)].map((_, i) => { const g = new THREE.SphereGeometry(.07, 8, 5, 0, 7, 0, 1.6); g.scale(1, .7, 1); g.translate(-.9 + i * .7, .62, -2.9); return g; }), this.toon(null, 0xeef2fb), false);
    this.rocks([[-4.3, -1.6, .55, .6], [4.7, -1.5, .6, .5], [-1.9, -3.6, .4], [5.0, 1.0, .5, .5], [-5.0, 1.1, .5, .5]], this.bark('#5a5c66', '#26272e', '#8d909c'), true);
  }
  p_hall() {
    this.banners([[-3.9, -3.0, 3.4], [3.9, -3.0, 3.4], [-6.1, -5.0, 3.3], [6.1, -5.0, 3.3]], '#eceae4', '#b08a45');
    this.brazier([[-2.5, -3.9], [2.5, -3.9], [-5.0, -3.6], [5.0, -3.6]]);
  }
  light(p, color, k) { const g = this.gU; g.uGlow.value.set(p.x, p.y * .35, p.z, k); if (color) g.uGlowC.value.set(...color); }
  update(dt, rdt) {
    this.time.value += rdt * .35 + dt * .65; this.gust *= Math.exp(-1.4 * rdt); this.wind.value = Math.sin(this.time.value * .5) * .16 + Math.sin(this.time.value * 1.3) * .08 + this.gust;
    this.gU.uGlow.value.w *= Math.exp(-9 * rdt);
    for (const c of this.cut) { if (c.t > 2.6) { c.m.visible = false; continue; } c.t += dt; if (c.t < 0) continue; const s = Math.min(1, c.t / .45); c.m.position.y = c.y - s * s * .3; c.m.position.x = c.x + c.d * s * .07; const f = Math.max(0, c.t - .3); c.m.rotation.z = -c.d * f * f * .42; c.m.position.y -= f * f * .25; }
  }
  dispose() { this.group.removeFromParent(); this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { const m = o.material; if (m.map && m.map.isCanvasTexture) m.map.dispose(); m.dispose(); } }); }
}
