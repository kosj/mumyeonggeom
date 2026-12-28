// 전투 효과: 입자(불티·먹물·눈·꽃잎·잎), 검광(칼끝을 따라가는 붓 자국), 타격 별빛·먹 얼룩·충격파·금 간 바닥, 바람 띠·검강·기운 불꽃
// 장면은 HDR 로 그려지므로 1보다 밝은 색(glow)은 후처리(post.js)에서 빛으로 번진다. 색은 모두 sRGB 로 적고 셰이더에서 선형으로 바꾼다.
import * as THREE from 'three';

const NOISE = 'float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }';
const PRE = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };   // 미리 곱한 알파: 한 번에 빛(더하기)과 먹(덮기)을 섞어 그린다
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
const rng = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;

export const TILE = { dot: 0, spark: 1, petal: 2, maple: 3, bamboo: 4, snow: 5, smoke: 6, drop: 7, shard: 8, blossom: 9 };
const atlas = () => canvasTex(512, 512, g => {
  const at = (i, f) => { g.save(); g.beginPath(); g.rect((i % 4) * 128, (i >> 2) * 128, 128, 128); g.clip(); g.translate((i % 4) * 128 + 64, (i >> 2) * 128 + 64); f(); g.restore(); };
  const rad = (r, st) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); st.forEach(([a, c]) => q.addColorStop(a, c)); return q; }, R = rng(9);
  at(0, () => { g.fillStyle = rad(60, [[0, '#fff'], [.35, 'rgba(255,255,255,.75)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(-64, -64, 128, 128); });
  at(1, () => { g.scale(1, .2); g.fillStyle = rad(60, [[0, '#fff'], [.5, 'rgba(255,255,255,.9)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(-64, -320, 128, 640); });
  at(2, () => { const q = g.createLinearGradient(0, -50, 0, 50); q.addColorStop(0, '#fff'); q.addColorStop(1, '#d9a9b6'); g.fillStyle = q; g.beginPath(); g.moveTo(0, 50); g.bezierCurveTo(-52, 14, -34, -52, -6, -44); g.lineTo(0, -34); g.lineTo(8, -45); g.bezierCurveTo(36, -50, 50, 14, 0, 50); g.fill(); });
  at(3, () => { g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .62, l = [26, 40, 48, 56, 48, 40, 26][i]; g.lineTo(Math.cos(a - .2) * 20, Math.sin(a - .2) * 20 + 8); g.lineTo(Math.cos(a - .07) * l * .8, Math.sin(a - .07) * l * .8 + 8); g.lineTo(Math.cos(a) * l, Math.sin(a) * l + 8); g.lineTo(Math.cos(a + .1) * l * .72, Math.sin(a + .1) * l * .72 + 8); } g.lineTo(3, 14); g.lineTo(4, 54); g.lineTo(-3, 54); g.lineTo(-3, 14); g.fill(); g.strokeStyle = 'rgba(70,30,10,.4)'; g.lineWidth = 2; for (let i = 1; i < 6; i++) { const a = -Math.PI / 2 + (i - 3) * .62; g.beginPath(); g.moveTo(0, 14); g.lineTo(Math.cos(a) * 40, Math.sin(a) * 40 + 8); g.stroke(); } });
  at(4, () => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-58, 0); g.quadraticCurveTo(-10, -17, 58, 0); g.quadraticCurveTo(-10, 15, -58, 0); g.fill(); g.strokeStyle = 'rgba(20,50,40,.5)'; g.beginPath(); g.moveTo(-56, 0); g.lineTo(54, 0); g.stroke(); });
  at(5, () => { for (let i = 0; i < 6; i++) { const x = (R() - .5) * 26, y = (R() - .5) * 26; g.save(); g.translate(x, y); g.fillStyle = rad(34, [[0, 'rgba(255,255,255,.85)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(-64, -64, 128, 128); g.restore(); } });
  at(6, () => { for (let i = 0; i < 22; i++) { g.save(); g.translate((R() - .5) * 58, (R() - .5) * 58); const r = 14 + R() * 18; g.fillStyle = rad(r, [[0, 'rgba(255,255,255,.2)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(-64, -64, 128, 128); g.restore(); } });
  at(7, () => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(8, 0, 26, 18, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(8, -17); g.quadraticCurveTo(-34, -5, -56, 0); g.quadraticCurveTo(-34, 5, 8, 17); g.fill(); });
  at(8, () => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-40, 8); g.lineTo(-6, -26); g.lineTo(42, -8); g.lineTo(18, 24); g.fill(); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(-40, 8); g.lineTo(18, 24); g.lineTo(-2, 0); g.fill(); });
  at(9, () => { for (let i = 0; i < 5; i++) { g.rotate(1.2566); const q = g.createRadialGradient(0, -30, 4, 0, -30, 34); q.addColorStop(0, '#fff'); q.addColorStop(1, '#e8a0b0'); g.fillStyle = q; g.beginPath(); g.ellipse(0, -31, 23, 27, 0, 0, 7); g.fill(); } g.fillStyle = '#ffe28a'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); });
});

export class Particles {
  constructor(scene, max = 900) {
    this.max = max; const F = k => new Float32Array(max * k);
    this.pos = F(3); this.vel = F(3); this.col = F(4); this.par = F(4); this.mix = F(3); this.life = F(1).fill(-1); this.ttl = F(1); this.grav = F(1); this.drag = F(1); this.amb = new Uint8Array(max); this.base = F(1); this.spin = F(1); this.grow = F(1); this.s0 = F(1); this.flip = F(1);
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const at = (n, a, k) => { const q = new THREE.InstancedBufferAttribute(a, k); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, q); return q; };
    this.dirty = [at('iPos', this.pos, 3), at('iVel', this.vel, 3), at('iCol', this.col, 4), at('iPar', this.par, 4), at('iMix', this.mix, 3)]; g.instanceCount = 0; this.g = g;
    this.mat = new THREE.ShaderMaterial(Object.assign({}, PRE, { uniforms: { map: { value: atlas() } },
      // iPar: 크기, 회전, 그림 번호, 늘임(속도 방향 불티). iMix: 더하기 비율, 밝기 배율, 뒤집힘(팔랑임)
      vertexShader: `attribute vec3 iPos, iVel, iMix; attribute vec4 iCol, iPar; varying vec2 vU; varying vec4 vC; varying float vA;
        void main(){ vec4 mv = viewMatrix * vec4(iPos, 1.0); float z = -mv.z, s = min(iPar.x, z * (abs(iPar.z - 5.0) < .5 && iPar.x < .06 ? .017 : .16)); vec2 q = position.xy;
          if (iPar.w > 0.0) { vec3 v = (viewMatrix * vec4(iVel, 0.0)).xyz; float sp = length(v.xy); vec2 d = sp > 1e-3 ? v.xy / sp : vec2(1.0, 0.0); mv.xy += d * q.x * (s + min(sp * iPar.w, 1.1)) + vec2(-d.y, d.x) * q.y * s; }
          else { q.x *= iMix.z; float c = cos(iPar.y), n = sin(iPar.y); mv.xy += mat2(c, n, -n, c) * q * s; }
          float t = iPar.z; vec2 cell = vec2(mod(t, 4.0), 3.0 - floor(t / 4.0)); vU = (cell + position.xy * .96 + .5) / 4.0; vC = vec4(pow(iCol.rgb, vec3(2.2)) * iMix.y, iCol.a * smoothstep(.4, 1.0, z)); vA = iMix.x; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: 'varying vec2 vU; varying vec4 vC; varying float vA; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); float a = t.a * vC.a; if (a < .003) discard; gl_FragColor = vec4(t.rgb * vC.rgb * a, a * (1.0 - vA)); }' }));
    this.points = new THREE.Mesh(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 5; scene.add(this.points); this.cursor = 0;
  }
  // o: {tile, add(0 덮기~1 더하기), glow(밝기 배율), stretch(불티 늘임), spin, grow(초당 크기 배율), flip(팔랑이는 빠르기)}
  spawn(p, v, c, size, ttl, grav = 0, drag = 0, amb = 0, o = {}) {
    let i = this.cursor; for (let k = 0; k < this.max; k++) { if (this.life[i] < 0) break; i = (i + 1) % this.max; } this.cursor = (i + 1) % this.max;
    this.pos.set(p, i * 3); this.vel.set(v, i * 3); this.col.set(c, i * 4); this.life[i] = 0; this.ttl[i] = ttl; this.grav[i] = grav; this.drag[i] = drag; this.amb[i] = amb; this.base[i] = c[3]; this.s0[i] = size * .62; this.grow[i] = o.grow || 0; this.spin[i] = o.spin || 0; this.flip[i] = o.flip || 0;
    this.par.set([size * .62, o.rot === undefined ? Math.random() * 6.283 : o.rot, o.tile || 0, o.stretch || 0], i * 4); this.mix.set([o.add === undefined ? 0 : o.add, o.glow || 1, 1], i * 3); return i;
  }
  kill(i) { this.life[i] = -1; this.col[i * 4 + 3] = 0; }
  burst(p, n, o) {   // o: {speed, color, size, ttl, grav, drag, up, jit, dir:[x,y,z], cone(0~1: dir 쪽으로 모으기)} + spawn 의 o
    for (let k = 0; k < n; k++) {
      const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), sp = o.speed * (.25 + Math.random() * 1.0), d = o.dir || [0, 0, 0], j = o.jit || 0;
      this.spawn([p.x + (Math.random() - .5) * j, p.y + (Math.random() - .5) * j, p.z + (Math.random() - .5) * j],
        [Math.sin(ph) * Math.cos(th) * sp + d[0] * (.5 + Math.random()), Math.abs(Math.cos(ph)) * sp * (o.up === undefined ? 1 : o.up) + d[1] * (.5 + Math.random()), Math.sin(ph) * Math.sin(th) * sp + d[2]],
        o.color, o.size * (.6 + Math.random() * .8), o.ttl * (.5 + Math.random() * .8), o.grav || 0, o.drag || 0, 0, o);
    }
  }
  update(dt, wind = 0) {
    const P = this.pos, V = this.vel, C = this.col; let hi = 0;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] < 0) continue; this.life[i] += dt; const k = this.life[i] / this.ttl[i], a = i * 3;
      if (k >= 1) { this.life[i] = -1; C[i * 4 + 3] = 0; P[a + 1] = -99; continue; }
      V[a + 1] -= this.grav[i] * dt; const dr = Math.exp(-this.drag[i] * dt); V[a] *= dr; V[a + 1] *= dr; V[a + 2] *= dr;
      const amb = this.amb[i], w = amb ? wind + Math.sin(this.life[i] * 2 + i) * .1 : 0; P[a] += (V[a] + w) * dt; P[a + 1] += V[a + 1] * dt; P[a + 2] += (V[a + 2] + (amb ? Math.cos(this.life[i] * 1.7 + i * 2) * .06 : 0)) * dt;
      if (P[a + 1] < .012 && V[a + 1] < 0 && this.par[i * 4 + 2] > 1) { P[a + 1] = .012; V[a] *= .82; V[a + 2] *= .82; V[a + 1] = 0; this.spin[i] *= .8; this.flip[i] *= .9; }   // 잎·꽃잎·조각은 바닥에 눕는다
      this.par[i * 4 + 1] += this.spin[i] * dt; this.par[i * 4] = this.s0[i] * (1 + this.grow[i] * this.life[i]); this.mix[a + 2] = this.flip[i] ? Math.cos(this.life[i] * this.flip[i] + i) * .85 + .15 : 1;
      C[i * 4 + 3] = this.base[i] * (amb ? Math.min(1, k * 6) * Math.min(1, (1 - k) * 6) : 1 - k * k); hi = i + 1;
    }
    this.g.instanceCount = hi; this.dirty.forEach(q => { q.needsUpdate = true; });
  }
  clear() { this.life.fill(-1); this.g.instanceCount = 0; }
  clearAdd() { for (let i = 0; i < this.life.length; i++) if (this.life[i] >= 0 && this.mix[i * 3] > 0) this.kill(i); }   // 빛나는 불티만 거둔다(먹 화면에 붉은 조각이 멎어 남았다)
  dispose() { this.g.dispose(); this.mat.uniforms.map.value.dispose(); this.mat.dispose(); this.points.removeFromParent(); }
}

const brushTex = () => { const t = canvasTex(512, 128, (g, w, h) => {   // 마른 붓 자국: 가로로 흐르는 가는 결. 가로로 이어진다
  const R = rng(41); g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { const y = R() * h, x = R() * w, l = 60 + R() * 380, a = .05 + R() * .22; g.strokeStyle = 'rgba(255,255,255,' + a + ')'; g.lineWidth = .6 + R() * 3.2; for (const d of [0, -w]) { g.beginPath(); g.moveTo(x + d, y); g.lineTo(x + d + l, y + (R() - .5) * 3); g.stroke(); } }
}, false); t.wrapS = THREE.RepeatWrapping; return t; };
let BR = null; const brush = () => BR || (BR = brushTex());

export class Arcs {   // 검광: 휘두르는 칼끝 바로 뒤를 따라가는 붓 자국.
  // 동작을 미리 1/240초 간격으로 돌려 칼끝·칼날 안쪽의 길을 인물(root) 좌표로 재 두고(battle.js arc()), 매 프레임 '지금 동작 시각'까지, 꼬리 tail초만 보여 준다.
  constructor(scene) {
    // 재질은 버리지 않고 다시 쓴다: 쓰던 재질을 모두 버리면 three.js가 셰이더 프로그램까지 지워, 다음 검광 때 다시 컴파일하며 휴대폰에서 한 박자 멈췄다
    this.scene = scene; this.items = []; this.pool = [];
    this.mat = new THREE.ShaderMaterial(Object.assign({}, PRE, { side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color() }, uA: { value: 1 }, uG: { value: 1 }, uE: { value: 0 }, uDark: { value: 0 }, uS: { value: 0 }, uH: { value: 0 }, uD: { value: new THREE.Vector4(0, 0, 0, 1) }, map: { value: brush() } },
      vertexShader: 'attribute vec2 uv2; uniform vec4 uD; varying vec2 vU; varying float vV; void main(){ vU = uv2; vV = mix(uD.w, 1.0, smoothstep(.2, .46, length((modelMatrix * vec4(position, 1.0)).xz - uD.xy))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // 가로(vU.x): 0 꼬리 → 1 칼끝. 세로(vU.y): 0 칼날 안쪽 → 1 칼끝 바깥. 바깥 심은 하얗게 타고(HDR), 안쪽은 마른 붓결이 성기게 남는다. uE = 스러지는 정도, uDark = 먹빛 검
      fragmentShader: `uniform vec3 uC; uniform float uA, uG, uE, uDark, uS, uH; uniform sampler2D map; varying vec2 vU; varying float vV;
        void main(){ float x = clamp(vU.x, 0.0, 1.0), y = clamp(vU.y, 0.0, 1.0); float b = texture2D(map, vec2(x * .55 + uS, y)).r, al = pow(x, 1.25) * mix(1.0, smoothstep(1.0, .66, x), uH);
          float edge = 1.0 - smoothstep(.94, 1.0, y), core = exp(-pow((y - .9) / .055, 2.0)) * smoothstep(0.0, .45, x), body = smoothstep(.3, .92, y) * edge;
          float br = smoothstep(.18 + (1.0 - x) * .5 + uE, .55 + (1.0 - x) * .4 + uE, b + y * .28 + x * .18);
          float w = body * br * al * (1.0 - uE), k = core * al * (1.0 - uE * uE);
          vec3 lit = uC * w * .26 * uG + mix(uC, vec3(1.0), .7) * k * 1.4 * uG; float ink = uDark * clamp(w * 1.5, 0.0, 1.0);
          gl_FragColor = vec4(mix(lit, vec3(.012, .008, .02) * ink + uC * (k * 1.5 + w * (1.0 - br) * .3) * uG, uDark) * uA, clamp(mix(w * .2 + k * .5, ink * .74, uDark), 0.0, 1.0) * uA) * vV; }` }));
  }
  // pts: 시간순 [{t: 동작 시각, o: 칼끝 바깥, i: 칼날 안쪽}] (인물 좌표), stop: 머리가 멈추는 동작 시각(막히면 닿는 순간)
  add(f, clip, pts, o = {}) {
    const n = pts.length + 2, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv2', new THREE.BufferAttribute(new Float32Array(n * 4), 2).setUsage(THREE.DynamicDrawUsage));
    const idx = []; for (let k = 0; k < n - 1; k++) { const a = k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(idx); g.setDrawRange(0, 0);
    const m = this.pool.pop() || this.fresh(), u = m.uniforms; u.uC.value.set(o.color === undefined ? 0xffffff : o.color); u.uA.value = o.a || 1; u.uG.value = o.glow || 1; u.uDark.value = o.dark ? 1 : 0; u.uE.value = 0; u.uS.value = Math.random();
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5; this.scene.add(mesh);
    this.items.push({ f, clip, pts, mesh, def: o.def, veil: o.veil === undefined ? 1 : o.veil, stop: o.stop, tail: o.tail || .15, tau: pts[0].t, e: 0, wo: new THREE.Vector3(), wi: new THREE.Vector3(), cool: this.next = !this.next });
  }
  fresh() { const m = this.mat.clone(); m.uniforms.map.value = brush(); return m; }
  update(dt, rdt = dt) {
    for (let k = this.items.length - 1; k >= 0; k--) {
      const it = this.items[k], f = it.f, P = it.pts;
      // 지금 동작 시각. 다른 동작으로 바뀌었으면(밀려남 등) 시계만 흘려 꼬리가 줄어들며 사라지게
      it.tau = f.curName === it.clip && f.cur ? f.cur.time : it.tau + dt; const head = Math.min(it.tau, it.stop, P[P.length - 1].t);
      // 머리가 멈춘 뒤에는 꼬리를 거두면서 붓결대로 스러진다: 칼은 지나갔는데 밝은 띠가 허공에 굳어 있지 않게
      if (it.tau > head + 1e-4 || f.curName === it.clip && f.cur && f.cur.paused) it.e += Math.max(dt, rdt * .55) / .2;   // 느린 화면에서도 0.3초 안에 스러진다(허공에 뭉툭한 띠가 남았다)
      it.mesh.material.uniforms.uE.value = Math.min(1, it.e); { const D = it.mesh.material.uniforms.uD.value; if (it.def) D.set(it.def.x + it.def.kx, it.def.z, 0, it.veil); else D.set(0, 99, 0, 1); }   // 받는 사람 앞을 지나는 띠는 옅게: 피했는데 베인 것처럼 덮던 것
      const start = Math.max(P[0].t, it.tau - it.tail, it.tau > head ? head - it.tail + (it.tau - head) * 1.2 : -1);
      if (start >= head - 1e-4 || it.e >= 1) { if (it.tau > P[0].t + .01) { this.scene.remove(it.mesh); it.mesh.geometry.dispose(); this.pool.push(it.mesh.material); this.items.splice(k, 1); } else it.mesh.geometry.setDrawRange(0, 0); continue; }
      const at = t => { let j = 0; while (j < P.length - 2 && P[j + 1].t < t) j++; const a = P[j], b = P[j + 1], u = Math.max(0, Math.min(1, (t - a.t) / ((b.t - a.t) || 1))); return [a.o.clone().lerp(b.o, u), a.i.clone().lerp(b.i, u)]; };
      const list = [at(start)]; for (const p of P) if (p.t > start && p.t < head) list.push([p.o, p.i]); list.push(at(head));
      const M = f.root.matrixWorld, pos = it.mesh.geometry.attributes.position.array, uv = it.mesh.geometry.attributes.uv2.array, n = list.length;
      const off = Math.min(1, .4 + Math.max(0, it.tau - head) / .03 + it.e * 3);   // 칼이 띠를 떠난 정도: 떠난 뒤에는 앞끝도 붓끝처럼 모인다(자른 듯 곧은 단면이 남았다)
      it.mesh.material.uniforms.uH.value = off;
      for (let j = 0; j < n; j++) { it.wo.copy(list[j][0]).applyMatrix4(M); it.wi.copy(list[j][1]).applyMatrix4(M); { const q = j / (n - 1), a = Math.max(0, 1 - q / .3), z = Math.max(0, (q - .5) / .5); it.wi.lerp(it.wo, Math.min(.98, a * a * .9 + Math.pow(z, 2.6 - 1.4 * off) * (.35 + .63 * off))); } pos.set([it.wi.x, it.wi.y, it.wi.z, it.wo.x, it.wo.y, it.wo.z], j * 6); const u = j / (n - 1); uv.set([u, 0, u, 1], j * 4); }
      it.mesh.geometry.attributes.position.needsUpdate = true; it.mesh.geometry.attributes.uv2.needsUpdate = true; it.mesh.geometry.setDrawRange(0, (n - 1) * 6);
    }
  }
  clear() { for (const it of this.items) { this.scene.remove(it.mesh); it.mesh.geometry.dispose(); it.mesh.material.dispose(); } this.items.length = 0; this.pool.forEach(m => m.dispose()); this.pool.length = 0; }
  warm() { const m = this.pool.pop() || this.fresh(); this.pool.push(m); return [m]; }   // 미리 컴파일할 재질
}

const crescent = () => canvasTex(256, 256, (g, w, h) => { g.translate(w / 2, h / 2); for (let i = 0; i < 26; i++) { const r = 96 + i * .9, a = .05 + i * .012; g.strokeStyle = 'rgba(255,255,255,' + a + ')'; g.lineWidth = 26 - i; g.lineCap = 'round'; g.beginPath(); g.arc(-18 + i * .5, 0, r, -1.15, 1.15); g.stroke(); } });
const splat = seed => canvasTex(256, 256, (g, w, h) => {
  const R = rng(seed); g.fillStyle = '#0b0908'; g.translate(w / 2, h / 2);
  for (let i = 0; i < 26; i++) { const a = R() * 6.283, d = R() * R() * 80, r = 26 * (1 - d / 110) * (.4 + R()); g.beginPath(); g.ellipse(Math.cos(a) * d, Math.sin(a) * d, r * 1.5, r * (.5 + R() * .4), a, 0, 6.283); g.fill(); }
  for (let i = 0; i < 46; i++) { const a = R() * 6.283, d = 50 + R() * 72; g.beginPath(); g.ellipse(Math.cos(a) * d, Math.sin(a) * d, 2 + R() * 8, 1 + R() * 3, a, 0, 6.283); g.fill(); }
});
// 타격 별빛: 길이가 제각각인 바늘빛 + 가운데 심. 크기는 처음 순간에 확 커졌다 가늘어진다
const star = seed => canvasTex(512, 512, (g, w) => { const R = rng(seed); g.translate(w / 2, w / 2); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + (R() - .5) * .25, l = i % 5 === 0 ? 236 : 70 + R() * 120, t = i % 5 === 0 ? .034 : .02 + R() * .03; const q = g.createLinearGradient(0, 0, Math.cos(a) * l, Math.sin(a) * l); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.6, 'rgba(255,255,255,.7)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(Math.cos(a - 1.57) * l * t, Math.sin(a - 1.57) * l * t); g.lineTo(Math.cos(a) * l, Math.sin(a) * l); g.lineTo(Math.cos(a + 1.57) * l * t, Math.sin(a + 1.57) * l * t); g.fill(); } const c = g.createRadialGradient(0, 0, 0, 0, 0, 62); c.addColorStop(0, '#fff'); c.addColorStop(.4, 'rgba(255,255,255,.8)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(-90, -90, 180, 180); });
const flare = () => canvasTex(128, 128, (g, w, h) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#fff'); q.addColorStop(.2, 'rgba(255,255,255,.55)'); q.addColorStop(.5, 'rgba(255,255,255,.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
const cutTex = () => canvasTex(512, 64, (g, w, h) => { for (let i = 0; i < 3; i++) { const t = [12, 5, 2][i], q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.3, 'rgba(255,255,255,' + [.25, .7, 1][i] + ')'); q.addColorStop(.72, 'rgba(255,255,255,' + [.25, .8, 1][i] + ')'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(0, h / 2); g.quadraticCurveTo(w * .6, h / 2 - t * 2, w, h / 2); g.quadraticCurveTo(w * .6, h / 2 + t * 2, 0, h / 2); g.fill(); } });
const ringTex = () => canvasTex(512, 512, (g, w, h) => { const R = rng(3); g.translate(w / 2, h / 2); for (let i = 0; i < 130; i++) { const r = 196 + R() * 46, a = R() * 6.283, l = .3 + R() * 1.5; g.strokeStyle = 'rgba(255,255,255,' + (.06 + R() * .26) + ')'; g.lineWidth = .8 + R() * 5; g.beginPath(); g.arc(0, 0, r, a, a + l); g.stroke(); } });
const crackTex = seed => canvasTex(512, 512, (g, w, h) => { const R = rng(seed); g.translate(w / 2, h / 2); const br = (x, y, a, l, t, n) => { let px = x, py = y; g.lineCap = 'round'; for (let i = 0; i < n; i++) { a += (R() - .5) * .8; const s = l / n, qx = px + Math.cos(a) * s, qy = py + Math.sin(a) * s; g.lineWidth = Math.max(.6, t * (1 - i / n)); g.beginPath(); g.moveTo(px, py); g.lineTo(qx, qy); g.stroke(); if (t > 2.4 && R() < .24) br(qx, qy, a + (R() < .5 ? -1 : 1) * (.5 + R() * .6), l * .38, t * .55, 4); px = qx; py = qy; } }; const N = 9; for (const [c, o] of [['rgba(255,255,255,.2)', 3], ['rgba(10,7,6,.92)', 0]]) { const S = R; g.save(); g.translate(o * .6, o); g.strokeStyle = c; const r2 = rng(seed + 5); for (let i = 0; i < N; i++) br(Math.cos(i / N * 6.283) * 8, Math.sin(i / N * 6.283) * 8, i / N * 6.283 + (r2() - .5) * .4, 130 + r2() * 110, 9, 9); g.restore(); } g.fillStyle = 'rgba(10,7,6,.85)'; g.beginPath(); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, r = 16 + R() * 18; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); });

// 눈밭이 패인 자리: 사방으로 밀려난 눈의 골(푸른 그늘)과 그 옆에 쌓인 흰 둔덕. 검은 금은 눈 위에 마른 가지가 널린 것처럼 보였다
const dentTex = seed => canvasTex(512, 512, (g, w, h) => { const R = rng(seed); g.translate(w / 2, h / 2); const W = [], N = 11; for (let i = 0; i < N; i++) W.push([i / N * 6.283 + (R() - .5) * .5, 80 + R() * R() * 150, .1 + R() * .13, 14 + R() * 20]);
  const wedge = ([a, l, t, r]) => { g.beginPath(); g.moveTo(Math.cos(a - t * 2.6) * r, Math.sin(a - t * 2.6) * r); g.quadraticCurveTo(Math.cos(a - t) * l * .6, Math.sin(a - t) * l * .6, Math.cos(a) * l, Math.sin(a) * l); g.quadraticCurveTo(Math.cos(a + t) * l * .6, Math.sin(a + t) * l * .6, Math.cos(a + t * 2.6) * r, Math.sin(a + t * 2.6) * r); g.fill(); };
  { const q = g.createRadialGradient(0, 0, 8, 0, 0, 215); q.addColorStop(0, 'rgba(74,92,126,.42)'); q.addColorStop(.35, 'rgba(96,116,152,.2)'); q.addColorStop(1, 'rgba(110,130,165,0)'); g.fillStyle = q; g.fillRect(-256, -256, 512, 512); }
  const soft = (n, dx, dy, col) => { const c = document.createElement('canvas'); c.width = c.height = n; const k = c.getContext('2d'), G = g; k.translate(n / 2, n / 2); k.scale(n / 512, n / 512); k.fillStyle = col; g = k; W.forEach(wedge); g = G; g.drawImage(c, -256 + dx, -256 + dy, 512, 512); };   // 작게 그려 키우면 가장자리가 부드럽다(canvas filter 는 사파리에 없다)
  soft(56, 6, 8, 'rgba(255,255,255,.7)'); soft(72, 0, 0, 'rgba(70,88,124,.5)');
  for (let i = 0; i < 90; i++) { const a = R() * 6.283, d = 40 + R() * 185, r = 1.5 + R() * R() * 7; g.fillStyle = 'rgba(72,92,128,.4)'; g.beginPath(); g.ellipse(Math.cos(a) * d + 1.5, Math.sin(a) * d + 2, r, r * .7, a, 0, 7); g.fill(); g.fillStyle = 'rgba(250,252,255,.9)'; g.beginPath(); g.ellipse(Math.cos(a) * d, Math.sin(a) * d, r, r * .7, a, 0, 7); g.fill(); } });
const FLAT = { ring: 1, crack: 1, dent: 1 }, NORMAL = { splat: 1, crack: 1, gash: 1, dent: 1 };   // gash: 검은 베인 금(수묵 화면에서 먹선이 된다)
export class Bursts {   // 납작한 그림들. 카메라를 보는 것: 별빛·심광·먹 얼룩·초승달·베인 금, 바닥에 눕는 것: 충격파·금
  constructor(scene) {
    this.scene = scene; this.items = []; this.pool = {}; this.tex = { crescent: crescent(), ring: ringTex(), flare: flare(), cut: cutTex(), star: [star(5), star(23)], splat: [splat(7), splat(31), splat(113)], crack: [crackTex(3), crackTex(57)], dent: [dentTex(3), dentTex(91)] }; this.tex.gash = this.tex.cut; this.plane = new THREE.PlaneGeometry(1, 1);
    this.tex.blob = canvasTex(128, 128, (g, w, h) => { const q = g.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  }
  // o: {s0, s1, ttl, color, a, roll, glow, follow, sx(가로 배율), front, hold(사라지기 시작하는 때 0~1), delay}
  add(kind, p, o = {}) {
    const m = this.mat(kind, !!o.front), T = this.tex[kind]; m.map = Array.isArray(T) ? T[(Math.random() * T.length) | 0] : T; m.color.set(o.color === undefined ? 0xffffff : o.color).multiplyScalar(NORMAL[kind] ? 1 : o.glow || 1.8); m.opacity = 0;
    const mesh = new THREE.Mesh(this.plane, m), flat = !!FLAT[kind]; mesh.position.copy(p); mesh.renderOrder = kind === 'splat' ? 3 : kind === 'crack' || kind === 'dent' ? -8 : 6; if (flat) { mesh.rotation.x = -Math.PI / 2; mesh.rotation.z = Math.random() * 6.283; } mesh.scale.setScalar(.001); this.scene.add(mesh);
    const fl = o.follow; this.items.push({ mesh, kind, follow: fl, fx0: fl ? fl.x + fl.kx : 0, px: p.x, t: -(o.delay || 0), ttl: o.ttl || .3, s0: o.s0 === undefined ? .3 : o.s0, s1: o.s1 || 1.2, sx: o.sx || 1, thin: o.thin || 0, roll: o.roll === undefined ? Math.random() * 6.283 : o.roll, a: o.a === undefined ? 1 : o.a, hold: o.hold || 0, flat });
  }
  mat(kind, front) {   // 종류(+앞에 그리기)마다 재질 묶음에서 꺼내고, 다 쓰면 돌려놓는다
    const key = kind + (front ? 'F' : ''), P = this.pool[key] || (this.pool[key] = []), T = this.tex[kind];
    const m = P.pop() || new THREE.MeshBasicMaterial({ map: Array.isArray(T) ? T[0] : T, transparent: true, depthWrite: false, depthTest: !front, blending: NORMAL[kind] ? THREE.NormalBlending : THREE.AdditiveBlending, side: THREE.DoubleSide }); m.userData.key = key; return m;
  }
  give(m) { (this.pool[m.userData.key] || (this.pool[m.userData.key] = [])).push(m); }
  warm() { const out = []; for (const k of ['crescent', 'ring', 'splat', 'star', 'flare', 'cut', 'crack', 'dent', 'gash']) for (const f of [false, true]) { const m = this.mat(k, f); this.give(m); out.push(m); } return out; }
  update(dt, cam) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]; it.t += dt; if (it.t < 0) continue; const k = it.t / it.ttl;
      if (k >= 1) { this.scene.remove(it.mesh); this.give(it.mesh.material); this.items.splice(i, 1); continue; }
      const e = 1 - Math.pow(1 - k, 4), s = it.s0 + (it.s1 - it.s0) * e; it.mesh.scale.set(s * it.sx, s * (it.kind === 'cut' || it.kind === 'gash' ? .125 : 1) * (it.thin ? Math.max(.02, 1 - k * it.thin) : 1), 1);
      const f = it.hold ? Math.min(1, (1 - k) / (1 - it.hold)) : it.kind === 'splat' ? Math.min(1, (1 - k) * 2.2) : 1 - k * k; it.mesh.material.opacity = it.a * f;
      if (it.follow) it.mesh.position.x = it.px + (it.follow.x + it.follow.kx - it.fx0);   // 맞고 밀려나는 사람을 따라간다(허공에 남지 않게)
      if (!it.flat) { it.mesh.quaternion.copy(cam.quaternion); it.mesh.rotateZ(it.roll); }
    }
  }
  clear() { for (const it of this.items) { this.scene.remove(it.mesh); it.mesh.material.dispose(); } this.items.length = 0; for (const k in this.pool) this.pool[k].forEach(m => m.dispose()); this.pool = {}; new Set(Object.values(this.tex).flat()).forEach(t => t.dispose()); }
}

// 흐르는 띠·검강·기운. 모두 셰이더로 그리는 납작한 판이라 값이 싸다
export class Flows {
  constructor(scene) { this.scene = scene; this.items = []; this.t = { value: 0 }; }
  mk(fs, u, o = {}) { return new THREE.ShaderMaterial(Object.assign({}, PRE, { side: THREE.DoubleSide, uniforms: Object.assign({ uT: this.t, map: { value: brush() }, uK: { value: 0 }, uC: { value: new THREE.Color(0xffffff) }, uC2: { value: new THREE.Color(0xffffff) } }, u), vertexShader: 'varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }', fragmentShader: `varying vec2 vU; varying float vD; uniform float uT, uK; uniform vec3 uC, uC2; uniform sampler2D map; ${NOISE} ${fs}` }, o)); }
  push(mesh, ttl, fn) { mesh.frustumCulled = false; mesh.renderOrder = 6; this.scene.add(mesh); const it = { mesh, t: 0, ttl, fn }; this.items.push(it); fn(0, 0, it); return it; }
  // 바람 띠: 공격자에서 상대 너머로 몸을 감아 도는 붓결 몇 줄(청풍불진)
  wind(x0, x1, y, col, o = {}) {
    const N = 44, n = o.n || 4, dir = Math.sign(x1 - x0) || 1, len = Math.abs(x1 - x0);
    for (let q = 0; q < n; q++) {
      const g = new THREE.BufferGeometry(), P = new Float32Array(N * 6), U = new Float32Array(N * 4), idx = [], ph = q * .52 + (o.ph || 0), rad = (o.r || .42) * (.62 + q * .2),   /* 한 갈래로 나란히 감긴다: 둘레에 고르게 나눠 놓으면 앞뒤 띠가 X 자로 엇갈려 철망 같았다 */
        w = (o.w || .13) * [1.5, .45, .9, .3, 1.15, .6, .38][q % 7], tw = o.turns || 1.35;
      for (let i = 0; i < N; i++) { const u = i / (N - 1), a = ph + u * 6.283 * tw, r = rad * (.35 + .65 * Math.sin(Math.min(1, u * 1.35) * Math.PI * .72)); for (const s of [0, 1]) { const R_ = r + (s - .5) * w * Math.sin(u * Math.PI); P.set([x0 + dir * len * (u + (s - .5) * .03), y + Math.sin(a) * R_, Math.cos(a) * R_], (i * 2 + s) * 3); U.set([u, s], (i * 2 + s) * 2); } if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
      g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(idx);
      const m = this.mk('void main(){ float hd = uK * 1.75, x = vU.x; float a = smoothstep(hd, hd - .06, x) * smoothstep(hd - .85, hd - .1, x); float b = texture2D(map, vec2(x * 1.1 - uT * .9, vU.y)).r; float e = sin(vU.y * 3.1416); a *= e * smoothstep(.12, .5, b + e * .22) * (1.0 - smoothstep(.75, 1.0, uK)) * smoothstep(.7, 1.9, vD); gl_FragColor = vec4(mix(uC * .75, vec3(.92, .98, 1.0), b * b * .5) * a * .62, a * .2); }'); m.uniforms.uC.value.set(col);
      this.push(new THREE.Mesh(g, m), (o.ttl || .7) + q * .09, k => { m.uniforms.uK.value = k; });
    }
  }
  // 검강 한 줄기: 백홍관일. 심은 희게 타고 가장자리는 금빛으로 풀린다
  lance(p0, p1, col, o = {}) {
    const m = this.mk('void main(){ float x = vU.x, y = abs(vU.y - .5) * 2.0; float hd = min(1.0, uK * 5.0), fo = 1.0 - smoothstep(.35, 1.0, uK); float n = nn(vec2(x * 7.0 - uT * 16.0, vU.y * 5.0)), taper = smoothstep(0.0, .16, x) * (1.0 - smoothstep(.86, 1.0, x)); float w = (.5 + n * .3) * taper * fo; float core = 1.0 - smoothstep(w * .22, w * .4 + .001, y), body = 1.0 - smoothstep(w * .35, w + .001, y); float a = smoothstep(hd, hd - .04, x); float s = smoothstep(.45, .8, texture2D(map, vec2(x * 1.4 - uT * 3.0, vU.y)).r + .2) * (1.0 - y) * fo; gl_FragColor = vec4((vec3(1.0, .96, .86) * core * 1.9 + uC * body * 1.3 + uC * s * .6) * a, (core * .5 + body * .2) * a); }'); m.uniforms.uC.value.set(col);
    const d = p1.clone().sub(p0), L = d.length(), g = new THREE.PlaneGeometry(L, o.w || .75, 1, 1), M = new THREE.Mesh(g, m); M.position.copy(p0).lerp(p1, .5); M.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.normalize()); const X = new THREE.Mesh(g, m); X.rotation.x = Math.PI / 2; X.frustumCulled = false; X.renderOrder = 6; M.add(X);
    this.push(M, o.ttl || .55, k => { m.uniforms.uK.value = k; });
  }
  // 물에 빠지는 순간: 둘레로 튀어 오르는 물줄기 다발(제 무게로 휘어 떨어진다), 한 박자 뒤에 치솟는 물기둥, 수면에 번지는 거품.
  // 예전에는 원통 셋을 겹쳐 유리잔이나 마법진처럼 보였다
  splash(p, o = {}) {
    const h = o.h || 1.8, r = o.r || .45, T = o.ttl || 1.1, G = new THREE.Group(), L = []; G.position.copy(p);
    const own = (vs, fs, n) => new THREE.ShaderMaterial(Object.assign({}, PRE, { side: THREE.DoubleSide, uniforms: { uT: this.t, uK: { value: 0 }, uTau: { value: 0 } }, vertexShader: vs, fragmentShader: `varying vec2 vU; varying float vA; uniform float uT, uK; ${NOISE}` + fs }));
    // 솟는 물: 카메라를 보는 판 하나에 부챗살로 흩어지는 흰 물살을 그린다. 물줄기를 띠로 하나씩 뻗게 했더니 얼음 조각이 꽂힌 것처럼 보였다
    const g = new THREE.PlaneGeometry(1, 1); const jet = own('varying vec2 vU; varying float vA; void main(){ vU = vec2(uv.x * 2.0 - 1.0, uv.y * 1.5 - .22); vA = 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += vec2(position.x * ' + (h * 2.3).toFixed(2) + ', (position.y + .354) * ' + (h * 1.72).toFixed(2) + '); gl_Position = projectionMatrix * c; }',
      `void main(){ float q = 1.0 - pow(1.0 - min(1.0, uK * 1.25), 2.6), fall = uK * uK * .55; vec2 p = vU + vec2(0.0, fall * .7); float r = length(p * vec2(1.12, .70)), a = atan(p.x, p.y + .10);
        float lobe = nn(vec2(a * 1.5 + 5.0, 1.7)) * .7 + nn(vec2(a * 3.4 + 2.0, 6.3)) * .3, R = q * ((.34 + .46 * lobe) * (1.0 - .17 * a * a) + .52 * exp(-a * a * 9.0)) + .02;
        float s = nn(vec2(a * 4.2, r * 4.0 - uK * 4.0)) * .30 + nn(vec2(a * 9.0 + 3.0, r * 8.0 - uK * 7.0)) * .24 + nn(mat2(.8, .6, -.6, .8) * p * 15.0 - vec2(uK * 3.0, uK * 5.0)) * .26 + nn(mat2(.6, .8, -.8, .6) * p * 38.0 - vec2(0.0, uK * 9.0)) * .20;
        float body = smoothstep(R, R * .30, r), rim = smoothstep(R * 1.12, R * .82, r) * smoothstep(R * .30, R * .85, r);
        float d = body * .62 + rim * .34 + (s - .5) * 1.5, al = smoothstep(.26 + uK * .50, .98 + uK * .30, d) * smoothstep(R * 1.18, R * .72, r);
        al *= smoothstep(-.20, .16, vU.y + .10 * nn(vec2(vU.x * 7.0, 2.0))) * smoothstep(1.28, .95, vU.y) * smoothstep(1.0, .82, abs(vU.x)) * (1.0 - smoothstep(.55, 1.0, uK)); vec3 c = mix(vec3(.36, .47, .64), vec3(.86, .92, 1.0), smoothstep(.30, .85, s * .7 + body * .35)); gl_FragColor = vec4(c * al * .95, al * .86); }`);   // 가운데 한 줄기가 가장 높이 치솟는다
    jet.depthTest = false;   // 수면을 비스듬히 뚫고 지나가는 판이라 깊이를 재면 물 높이에서 가로로 잘린다
    // 거품: 수면에 누운 판. 고리 대신 뜯긴 얼룩이 번진다
    const pg = new THREE.PlaneGeometry(1, 1); pg.rotateX(-Math.PI / 2); const foam = own('varying vec2 vU; varying float vA; void main(){ vU = uv * 2.0 - 1.0; vA = 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      'void main(){ float d = length(vU), q = 1.0 - pow(1.0 - uK, 2.2); vec2 u = mat2(.8, .6, -.6, .8) * vU * 6.2 + 11.0; u += vec2(nn(u * 1.3), nn(u * 1.3 + 7.0)) * .45; float n = nn(u) * .42 + nn(mat2(.6, .8, -.8, .6) * u * 2.3) * .32 + nn(u * 5.1) * .26, fr = q * (.72 + .28 * nn(vU * 2.2 + 5.0)); float a = smoothstep(fr, fr - .12, d) * smoothstep(fr - .75 * (.35 + q), fr - .02, d); a *= smoothstep(.40 + uK * .22, .70 + uK * .2, n + .16 * (1.0 - q)); a *= 1.0 - smoothstep(.5, 1.0, uK); gl_FragColor = vec4(vec3(.66, .78, .95) * a * .42, a * .4); }');
    for (const [geo, m, s, y] of [[pg, foam, r * 7.5, .02], [g, jet, 1, 0]]) { const M = new THREE.Mesh(geo, m); M.scale.setScalar(s); M.position.y = y; M.frustumCulled = false; M.renderOrder = geo === g ? 6 : 5; G.add(M); L.push(M); }
    G.geometry = { dispose: () => L.forEach(q => { q.geometry.dispose(); q.material.dispose(); }) }; G.material = { dispose() {} };
    this.push(G, T, k => { for (const M of L) { M.material.uniforms.uK.value = k; M.material.uniforms.uTau.value = k * T; } });
  }
  // 땅에서 솟는 강기 기둥: 패천강기. 어긋나게 겹친 판 셋(바깥 검붉은 기운, 솟구치는 결, 주홍 심)이 치솟았다가 결대로 뜯겨 사라진다. 뒤가 비쳐 보이게 옅게 덮는다
  pillar(p, col, o = {}) {
    const h = o.h || 1.8, w = o.w || .8, G = new THREE.Group(); G.position.copy(p);
    for (const [q, dx, dz, kh, kw] of [[0, .1, -.12, 1.12, 1.35], [1, 0, 0, 1, 1], [2, -.07, .1, .74, .6]]) {
      const m = this.mk(`uniform float uS, uL; void main(){ float y = vU.y, X = (vU.x - .5) * 2.0, up = 1.0 - pow(1.0 - min(1.0, uK * 3.4), 3.0), fo = smoothstep(.3, 1.0, uK); X += (nn(vec2(y * 1.7 - uT * 2.6, uS)) - .5) * .5 * y + (nn(vec2(y * 5.0 - uT * 5.0, uS + 4.0)) - .5) * .16 * y;
        float w = (.3 + .5 * exp(-y * 9.0)) * (1.0 - y * .5), e = abs(X) / w; float s = nn(vec2(X * 6.0 + uS, y * 1.5 - uT * 7.5)) * .6 + nn(vec2(X * 15.0 + uS, y * 3.0 - uT * 13.0)) * .4;
        float env = exp(-e * e * 1.7), top = smoothstep(up, up - .5, y + (s - .5) * .7), f = env * top, k = smoothstep(.2 + fo * .55, .62 + fo * .5, s * .62 + env * .5) * f, c = pow(env, 4.0) * top * smoothstep(.3, .75, s + .3 * (1.0 - y)) * (1.0 - fo), ft = exp(-y * 14.0) * exp(-X * X * 3.0) * (1.0 - fo);
        float edge = smoothstep(1.0, .75, abs(vU.x - .5) * 2.0); vec3 r = uL < .5 ? mix(vec3(.16, .01, .02), uC * .55, s) * k : uL < 1.5 ? uC * k * 1.2 + vec3(1.0, .30, .10) * c * .7 : vec3(1.0, .32, .14) * c * .6 + uC * k * .6; r += uC * ft * .5;
        gl_FragColor = vec4(r * edge, (uL < .5 ? .5 : uL < 1.5 ? .34 : .12) * k * edge); }`, { uS: { value: Math.random() * 90 }, uL: { value: q } }); m.uniforms.uC.value.set(col);
      const g = new THREE.PlaneGeometry(w * kw, h * kh); g.translate(dx, h * kh / 2, dz); const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 6; G.add(M);
    }
    G.geometry = { dispose: () => G.children.forEach(c => { c.geometry.dispose(); c.material.dispose(); }) }; G.material = { dispose() {} };
    this.push(G, o.ttl || .7, k => { for (const c of G.children) c.material.uniforms.uK.value = k; if (this.cam) G.rotation.y = Math.atan2(this.cam.position.x - p.x, this.cam.position.z - p.z); });
  }
  // 몸을 감싼 기운: 인물 뒤에 붙어 다니는 불꽃 판. k 로 세기를 바꾼다
  aura(f, col, col2) {
    const m = this.mk('void main(){ vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); float n = nn(vec2(p.x * 3.2, p.y * 3.0 - uT * 2.3)) * .6 + nn(vec2(p.x * 7.5 + 3.0, p.y * 6.5 - uT * 4.1)) * .4; float w = .46 * sqrt(max(0.0, 1.0 - p.y)) * (.72 + .28 * smoothstep(0.0, .15, p.y)) + (n - .5) * .5 * p.y; float d = abs(p.x) - w; float edge = exp(-abs(d) * 9.0) * smoothstep(.98, .5, p.y + (1.0 - n) * .4), in_ = smoothstep(0.0, -.35, d) * smoothstep(1.0, .3, p.y); float a = (edge * n * n * .8 + in_ * n * .4) * smoothstep(0.0, .06, p.y) * uK; gl_FragColor = vec4(mix(uC2, uC, smoothstep(.25, .8, n)) * a * 1.5, a * .3); }'); m.uniforms.uC.value.set(col); m.uniforms.uC2.value.set(col2 || col);
    const g = new THREE.PlaneGeometry(1.05, 1.75); g.translate(0, .84, 0); const M = new THREE.Mesh(g, m); const it = { k: 0, want: 0 };
    this.push(M, 1e9, (k, dt) => { it.k += (it.want - it.k) * (1 - Math.exp(-5 * dt)); m.uniforms.uK.value = it.k * .5; M.visible = it.k > .01; if (f.shU) { f.shU.uK.value = it.k; f.shU.uT.value = this.t.value; f.shell.visible = it.k > .02; } if (!this.cam) return; const a = Math.atan2(this.cam.position.x - f.x, this.cam.position.z - f.z), s = f.conf.scale; M.scale.setScalar(s * 1.12); M.rotation.y = a; M.position.set(f.x + f.kx - Math.sin(a) * .7, 0, f.z - Math.cos(a) * .7);   /* 상대보다 뒤에 둔다: 앞에 서면 상대가 금빛으로 물든다 */ }); this.items[this.items.length - 1].mesh.renderOrder = 1; return it;
  }
  // 둥글게 퍼지는 기의 막
  dome(p, col, o = {}) {
    const m = new THREE.ShaderMaterial(Object.assign({}, PRE, { side: THREE.DoubleSide, uniforms: { uT: this.t, uK: { value: 0 }, uC: { value: new THREE.Color(col) } }, vertexShader: 'varying vec3 vN, vV; varying vec3 vP; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }', fragmentShader: `varying vec3 vN, vV, vP; uniform float uT, uK; uniform vec3 uC; ${NOISE} void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6), an = atan(vP.z, vP.x); float s = nn(vec2(an * 3.0 + 9.0, vP.y * 2.2 - uT * 1.6)) * .55 + nn(vec2(an * 9.0, vP.y * 7.0 - uT * 3.2)) * .45; float a = f * smoothstep(.38 + uK * .4, .78 + uK * .3, s + f * .22) * smoothstep(.8, .12, vP.y) * (1.0 - uK) * (gl_FrontFacing ? .16 : 1.0); gl_FragColor = vec4(uC * a * 1.5, a * .12); }` }));
    const M = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16, 0, 6.2832, 0, 1.7), m); M.position.copy(p); this.push(M, o.ttl || .45, k => { m.uniforms.uK.value = k; M.scale.setScalar((o.s0 || .2) + ((o.s1 || 1.6) - (o.s0 || .2)) * (1 - Math.pow(1 - k, 3))); });
  }
  update(dt, cam) { this.t.value += dt; this.cam = cam; for (let i = this.items.length - 1; i >= 0; i--) { const it = this.items[i]; it.t += dt; if (it.t >= it.ttl) { this.kill(it); this.items.splice(i, 1); } else it.fn(it.t / it.ttl, dt, it); } }
  drop() { for (let i = this.items.length - 1; i >= 0; i--) if (this.items[i].ttl < 1e8) { this.kill(this.items[i]); this.items.splice(i, 1); } }   // 화면을 끊을 때: 남은 빛줄기 속에 카메라가 들어앉아 화면이 하얘지지 않게
  kill(it) { it.mesh.removeFromParent(); it.mesh.geometry.dispose(); it.mesh.material.dispose(); }
  // 갈라진 금을 따라 달리는 낮은 불길: 앞이 먼저 번지고 뒤부터 사그라든다
  rift(p, dir, col, o = {}) {   // 땅이 갈라진 틈에서 불길이 혀처럼 솟는다: 혀마다 키·너비·흔들림이 다르고, 틈은 바닥에서 달아오른다
    const L = o.len || 1.4, h = (o.h || .3) * 1.35, G = new THREE.Group(); G.position.copy(p); const seed = Math.random() * 90;
    const put = (g, m) => { m.uniforms.uC.value.set(col); const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 6; G.add(M); };
    for (const [dz, kh, w, ry] of [[-.15, 1, .235, .10], [0, .78, .175, -.07], [.13, .5, .125, .16]]) {   // 혀는 성기고 키 차이가 크게, 세 겹은 서로 조금 비틀어 두께를 준다(촘촘한 혀가 한 줄로 서서 톱니 왕관 같았다)
      const m = this.mk(`uniform float uS, uL, uW, uH; float hs(float k){ return fract(sin(k * 91.73 + uS) * 43758.5); }
        void main(){ float X = vU.x * uL, y = vU.y, fr = 1.0 - pow(1.0 - min(1.0, uK * 2.4), 2.0), bk = smoothstep(.45, 1.0, uK) * 1.1, fo = smoothstep(.72, 1.0, uK), k0 = floor(X / uW), a = 0.0, c = 0.0;
          for (int i = -2; i <= 2; i++) { float k = k0 + float(i), r = hs(k), q = hs(k + 37.0), cx = (k + .5 + (r - .5) * .8) * uW, xx = cx / uL;
            float ht = (.10 + .90 * q * q * q) * (.55 + .45 * nn(vec2(k * 3.7, uT * 4.0 + uS))) * smoothstep(fr + .02, fr - .14, xx) * smoothstep(bk - .3, bk + .02, xx + .02) * smoothstep(0.0, .1, xx) * smoothstep(1.0, .72, xx);
            float e = y / max(ht, .002), s = (nn(vec2(k * 5.1 + uS, y * 3.2 - uT * 3.4)) - .5) * uW * 3.4 * e, wd = uW * (.95 + .5 * r) * pow(max(0.0, 1.0 - e), .8) * (.72 + .28 * smoothstep(0.0, .22, e)), d = abs(X - cx - s);
            float t = smoothstep(wd, wd * .35, d) * step(e, 1.0) * smoothstep(.015, .07, ht); a = max(a, t); c = max(c, smoothstep(wd * .62, 0.0, d) * smoothstep(.75, .05, e) * t); }
          { float lick = nn(vec2(X * 9.0 + uS, y * 4.0 - uT * 6.0)) * .65 + nn(vec2(X * 23.0, y * 9.0 - uT * 11.0)) * .35; a *= smoothstep(y * 1.25 - .30, y * 1.25 + .16, lick); } a *= (.72 + .28 * nn(vec2(X * 26.0, y * 5.0 - uT * 9.0))) * (1.0 - fo) * smoothstep(-.02, .16, y);   /* 끝은 녹아 흩어지고 밑동은 옅다 */ vec3 r = mix(uC * .85, vec3(1.15, .42, .10), smoothstep(.0, .55, c)); r = mix(r, vec3(1.25, .92, .50), smoothstep(.55, 1.0, c)); gl_FragColor = vec4(r * a * .95, a * .5); }`, { uS: { value: seed + kh * 31 }, uL: { value: L }, uW: { value: w }, uH: { value: h } });
      const g = new THREE.PlaneGeometry(L, h * kh); g.translate(L / 2, h * kh / 2, 0); g.rotateY(ry); if (dir < 0) g.rotateY(Math.PI); g.translate(0, 0, dz); put(g, m);
    }
    { const m = this.mk(`uniform float uS, uL; void main(){ float x = vU.x, X = x * uL, v = (vU.y - .5) * 2.0, fr = 1.0 - pow(1.0 - min(1.0, uK * 2.4), 2.0), fo = smoothstep(.78, 1.0, uK), z = (nn(vec2(X * 6.0 + uS, 1.0)) - .5) * .5 + (nn(vec2(X * 19.0 + uS, 4.0)) - .5) * .22;
        float en = smoothstep(fr + .02, fr - .08, x) * smoothstep(0.0, .06, x) * smoothstep(1.0, .82, x) * (1.0 - fo), d = abs(v - z), cr = smoothstep(.10, .02, d) * en, gl = exp(-d * d * 7.0) * en * (.7 + .3 * nn(vec2(X * 8.0, uT * 3.0)));
        gl_FragColor = vec4(vec3(1.3, .72, .30) * cr + uC * gl * .55, cr * .8 + gl * .18); }`, { uS: { value: seed }, uL: { value: L } });
      const g = new THREE.PlaneGeometry(L, .62); g.translate(L / 2, 0, 0); g.rotateX(-Math.PI / 2); if (dir < 0) g.rotateY(Math.PI); g.translate(0, .012, 0); put(g, m); }
    G.geometry = { dispose: () => G.children.forEach(c => { c.geometry.dispose(); c.material.dispose(); }) }; G.material = { dispose() {} };
    this.push(G, o.ttl || .9, k => { for (const c of G.children) c.material.uniforms.uK.value = k; });
  }
  // 몸을 감고 오르는 강기: 위로 벌어지는 원통에 나선 띠 두 줄. 앞쪽 면은 옅게 해 인물이 비친다
  coil(p, col, o = {}) {
    const r = o.r || .5, h = o.h || 1.6, m = this.mk(`varying vec3 vN; uniform float uS, uL; void main(){ float a = vU.x * 6.2832, y = vU.y, up = 1.0 - pow(1.0 - min(1.0, uK * 2.2), 2.0), fo = smoothstep(.5, 1.0, uK); vec2 q = vec2(cos(a), sin(a)); float n = nn(q * 2.4 + vec2(uS, y * 4.0 - uT * 3.0)) * .6 + nn(q * 6.0 + vec2(y * 9.0 - uT * 6.0, uS)) * .4;
      float b = abs(fract(vU.x * 2.0 - y * 1.5 * uL + uT * 1.1 * uL + (n - .5) * .16) - .5) * 2.0, w = .16 + .3 * n, k = smoothstep(w + .34, w - .1, b) * smoothstep(up, up - .3, y + (n - .5) * .3) * smoothstep(0.0, .1, y) * smoothstep(1.0, .45, y) * smoothstep(.16 + fo * .6, .42 + fo * .6, n) * (1.0 - fo * fo);
      float tear = nn(q * 1.3 + vec2(uS, y * 1.8 - uT * 2.0)); k *= smoothstep(.12, .70, abs(vN.z)) * smoothstep(y * 1.05 - .42, y * 1.05 + .12, tear) * smoothstep(.92, .40, y);   /* 옆 윤곽에서는 띠가 겹쳐 밝은 세로 모서리(유리판)가 됐다: 비껴 보는 면은 지우고 위 끝은 찢는다 */
      vec3 c = mix(uC * .85, vec3(1.05, .34, .12), smoothstep(.3, .0, b) * smoothstep(.4, .7, n)); float f = gl_FrontFacing ? .22 : .9; gl_FragColor = vec4(c * k * f, k * .22 * f); }`, { uS: { value: Math.random() * 90 }, uL: { value: o.turn || 1 } }, { vertexShader: 'varying vec2 vU; varying float vD; varying vec3 vN; void main(){ vU = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }' }); m.uniforms.uC.value.set(col);
    const g = new THREE.CylinderGeometry(r * 1.45, r, h, 48, 1, true); g.translate(0, h / 2, 0); const M = new THREE.Mesh(g, m); M.position.copy(p); this.push(M, o.ttl || 1.2, k => { m.uniforms.uK.value = k; });
  }
  warm(cam) { const n = this.items.length, O = new THREE.Vector3(0, -9, 0), Q = new THREE.Vector3(1, -9, 0); this.wind(0, 1, -9, 0, { n: 1 }); this.lance(O, Q, 0); this.pillar(O, 0); this.dome(O, 0); this.splash(O); this.rift(O, 1, 0); this.coil(O, 0); return () => { this.items.splice(n).forEach(it => this.kill(it)); }; }
  clear() { this.items.forEach(it => this.kill(it)); this.items.length = 0; }
}
