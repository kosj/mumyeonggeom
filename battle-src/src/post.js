// 전투 화면 후처리: 장면을 HDR(반정밀도) 화면에 그린 뒤 빛 번짐·충격 왜곡·집중선·색 보정·수묵 모드를 한 번에 얹는다.
// 왜: 예전에는 맞을 때마다 하얀 DOM 판을 화면 전체에 깔아(flash) 동작이 가장 멋진 순간이 하얗게 지워졌다.
// 이제 타격은 그 자리의 별빛·왜곡·한두 장의 충격 컷으로 보여 주고, 화면 전체를 하얗게 비우지 않는다.
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const H = /* glsl */`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 7.0) * 0.28 + vn(p * 4.3 + 19.0) * 0.17; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }`;

const FINAL = /* glsl */`
varying vec2 vUv; uniform sampler2D tS, tB; uniform float uT, uAsp, uBloom, uRad, uCA, uVig, uHush, uLines, uDark, uInk, uImp, uSat, uCon, uFade, uShockA, uImpT, uDof; uniform sampler2D tD; uniform vec4 uZ; uniform vec2 uC, uInkC, uPx; uniform vec3 uShock, uSh, uHi, uFadeC;
${H}
vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
float vz(vec2 p){ return uZ.x * uZ.y / (uZ.y - texture2D(tD, p).x * (uZ.y - uZ.x)); }
float coc(float z){ return smoothstep(uZ.w, uZ.w + .42, abs(1.0 - uZ.z / z)); }
void main(){
  vec2 uv = vUv, asp = vec2(uAsp, 1.0);
  if (uShockA > 0.0) { vec2 d = (uv - uShock.xy) * asp; float r = length(d) + 1e-4; float w = (r - uShock.z) / 0.14; uv -= d / r / asp * exp(-w * w) * uShockA; }
  vec3 c; vec2 dc = uv - uC;
  if (uRad > 0.002) { c = vec3(0.0); float j = hash(vUv * 917.0 + uT); for (int i = 0; i < 8; i++) c += texture2D(tS, uv - dc * uRad * (float(i) + j) / 8.0).rgb; c *= 0.125; }
  else { c = texture2D(tS, uv).rgb;
  if (uCA > 0.0002) { vec2 o = dc * uCA; c.r = mix(c.r, texture2D(tS, uv + o).r, 0.85); c.b = mix(c.b, texture2D(tS, uv - o).b, 0.85); } }   // 번질 때는 색을 벌리지 않는다(번진 초록과 또렷한 빨강·파랑이 겹쳐 무지개가 섰다)
  if (uDof > 0.01) {   // 접사: 초점 거리에서 앞뒤로 멀어진 만큼만 흐리다(예전에는 화면 가운데에서 먼 만큼 흐려, 같은 바위의 반쪽만 또렷했다)
    float z0 = vz(uv), r0 = coc(z0), R0 = 0.024 * uDof, j = hash(vUv * 613.0) * 6.283, W = 1.0; vec3 s = c;
    for (int i = 1; i < 37; i++) { float f = float(i), a = f * 2.39996 + j * .10, d = sqrt(f / 36.0); vec2 o = uv + vec2(cos(a), sin(a)) / asp * d * R0; float z = vz(o), k = coc(z); if (z > z0) k = min(k, r0 * 1.6); float w = smoothstep(d - .12, d + .04, k); s += texture2D(tS, o).rgb * w; W += w; } c = s / W; }
  c += texture2D(tB, uv).rgb * uBloom;
  float r0 = length(dc * asp);
  // 집중선: 맞은 자리를 향해 모이는 붓 자국(초당 14번 다시 그린다)
  if (uLines > 0.0) { float a = atan(dc.y * 1.0, dc.x * uAsp), k = floor(uT * 14.0); float n = vn(vec2(a * 26.0 + k * 7.1, k)), n2 = vn(vec2(a * 71.0 - k * 3.7, k + 9.0)); float q = smoothstep(0.62, 0.9, n * 0.62 + n2 * 0.42) * smoothstep(0.24 + n2 * 0.22, 0.62 + n * 0.3, r0); c = mix(c, uDark > 0.5 ? c * 0.12 : c + vec3(0.9), q * uLines); }
  // 숨을 고르는 순간: 가장자리가 가라앉고 색이 빠진다
  float hu = uHush * smoothstep(0.12, 0.85, r0); c = mix(c, vec3(lum(c)) * vec3(0.72, 0.8, 0.95), uHush * 0.45) * (1.0 - hu * 0.72);
  // 색 보정: 어두운 곳·밝은 곳의 물들임, 채도, 대비
  float L = lum(c); c = mix(vec3(L), c, uSat); c = c * mix(uSh, uHi, smoothstep(0.02, 0.6, L)); c = max(vec3(0.0), (c - 0.18) * uCon + 0.18);
  c = mix(c, 0.82 + 0.18 * (1.0 - exp(-(c - 0.82) / 0.18)), step(0.82, c));
  c = enc(c);
  // 수묵: 화면이 한지로 바뀌고 먹의 짙고 옅음만 남는다. 붉은색만 살린다
  if (uInk > 0.0) {
    vec2 p = vUv * asp; float edge = length((vUv - uInkC) * asp) + (fbm(p * 5.0) - 0.5) * 0.35, m = smoothstep(0.0, 0.09, uInk * 1.9 - edge);
    vec2 e = uPx * 1.3; float l1 = lum(enc(texture2D(tS, uv + vec2(e.x, 0)).rgb)), l2 = lum(enc(texture2D(tS, uv - vec2(e.x, 0)).rgb)), l3 = lum(enc(texture2D(tS, uv + vec2(0, e.y)).rgb)), l4 = lum(enc(texture2D(tS, uv - vec2(0, e.y)).rgb));
    float ed = smoothstep(0.05, 0.32, length(vec2(l1 - l2, l3 - l4))); float gr = fbm(p * vec2(9.0, 7.0)), l = lum(c) + (gr - 0.5) * 0.12;
    vec3 paper = vec3(0.945, 0.925, 0.875) * (0.955 + 0.06 * fbm(p * 60.0)); float wash = smoothstep(0.04, 0.58, l); wash = mix(wash, floor(wash * 4.0 + 0.5) / 4.0, 0.45);
    vec3 k = mix(vec3(0.045, 0.043, 0.06), paper, wash); k *= 1.0 - ed * 0.7; k = mix(k, vec3(0.66, 0.07, 0.05), smoothstep(0.16, 0.36, c.r - max(c.g, c.b)) * 0.9); c = mix(c, k, m);
    c = mix(c, vec3(0.03), smoothstep(0.075, 0.0, abs(uInk * 1.9 - edge)) * step(uInk, 0.97) * 0.85);   // 번져 나가는 먹의 가장자리
  }
  // 충격 컷: 한두 장만 흑백으로 뒤집힌다(1: 흰 바탕에 검은 사람, 2: 반대)
  if (uImp > 0.5) { float l = lum(enc(texture2D(tS, uv).rgb)), a = atan(dc.y, dc.x * uAsp), n = vn(vec2(a * 40.0, uImp)); float q = smoothstep(uImpT, uImpT + .06, l + (n - 0.5) * smoothstep(0.22, 0.7, r0) * (.35 + uImpT)); q = uImp > 1.5 ? 1.0 - q : q; c = mix(vec3(0.05, 0.04, 0.05), vec3(0.97, 0.95, 0.9), q); }
  float v = smoothstep(1.25, 0.35, length((vUv - 0.5) * vec2(min(uAsp, 1.35), 1.0)) * 1.55); c *= mix(1.0, v, uVig * (1.0 - 0.6 * uInk));
  c += (hash(vUv * 731.0 + fract(uT) * 13.0) - 0.5) * 0.022;
  c = mix(c, uFadeC, uFade);
  gl_FragColor = vec4(c, 1.0);
}`;

export class Post {
  constructor(R) {
    this.R = R; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene(); this.samples = 4; this.on = true;
    const hf = R.extensions.has('EXT_color_buffer_half_float') || R.extensions.has('EXT_color_buffer_float'); this.type = hf ? THREE.HalfFloatType : THREE.UnsignedByteType;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const M = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
    // 밝은 곳만: 흰 옷·눈밭은 번지지 않게 1을 넘는 빛(검광·불꽃)만 고른다
    this.bright = M('varying vec2 vUv; uniform sampler2D t; uniform vec2 p; void main(){ vec3 c = vec3(0.0); for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) { vec3 q = min(texture2D(t, vUv + p * vec2(x, y)).rgb, vec3(4.0)); float l = max(q.r, max(q.g, q.b)); c += q * smoothstep(1.05, 2.0, l); } gl_FragColor = vec4(c * 0.25, 1.0); }', { t: { value: null }, p: { value: new THREE.Vector2() } });
    this.blur = M('varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227; c += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * 0.316; c += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }', { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.add = M('varying vec2 vUv; uniform sampler2D a, b, c; void main(){ gl_FragColor = vec4(texture2D(a, vUv).rgb * 0.7 + texture2D(b, vUv).rgb * 0.75 + texture2D(c, vUv).rgb * 0.8, 1.0); }', { a: { value: null }, b: { value: null }, c: { value: null } });
    const V2 = (x, y) => ({ value: new THREE.Vector2(x, y) }), V3 = (x, y, z) => ({ value: new THREE.Vector3(x, y, z) }), F = v => ({ value: v });
    this.final = M(FINAL, { tS: F(null), tB: F(null), uT: F(0), uAsp: F(1), uBloom: F(0.62), uRad: F(0), uCA: F(0), uVig: F(0.4), uHush: F(0), uLines: F(0), uDark: F(0), uInk: F(0), uImp: F(0), uImpT: F(.42), uSat: F(1), uCon: F(1), uFade: F(0), uDof: F(0), tD: F(null), uZ: { value: new THREE.Vector4(.05, 60, 1, .1) }, uShockA: F(0), uC: V2(.5, .5), uInkC: V2(.5, .5), uPx: V2(0, 0), uShock: V3(.5, .5, 0), uSh: V3(1, 1, 1), uHi: V3(1, 1, 1), uFadeC: V3(0, 0, 0) });
    this.u = this.final.uniforms; this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true;
  }
  size(w, h, samples) {   // w,h: 실제 픽셀
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h)); if (this.w === w && this.h === h && this.samples === samples) return; this.free(); this.w = w; this.h = h; this.samples = samples;
    const o = { type: this.type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }, T = (d, x) => new THREE.WebGLRenderTarget(Math.max(1, Math.round(w / d)), Math.max(1, Math.round(h / d)), Object.assign({}, o, x));
    this.rt = T(1, { depthBuffer: true, samples, depthTexture: new THREE.DepthTexture(w, h) }); this.b = [4, 8, 16].map(d => [T(d), T(d)]); this.sum = T(4);
  }
  free() { if (!this.rt) return; this.rt.depthTexture.dispose(); [this.rt, this.sum, ...this.b.flat()].forEach(t => t.dispose()); this.rt = null; }
  pass(m, to) { this.quad.material = m; this.R.setRenderTarget(to); this.R.render(this.scene, this.cam); }
  render(scene, cam, bloom = true) {
    const R = this.R, u = this.u; this.rt.resolveDepthBuffer = u.uDof.value > .01; u.tD.value = this.rt.depthTexture; u.uZ.value.x = cam.near; u.uZ.value.y = cam.far; R.setRenderTarget(this.rt); R.clear(); R.render(scene, cam);
    if (bloom) {
      let src = this.rt.texture; this.bright.uniforms.t.value = src; this.bright.uniforms.p.value.set(1.2 / this.w, 1.2 / this.h); this.pass(this.bright, this.b[0][0]);
      this.b.forEach(([a, b], i) => {
        const tx = this.blur.uniforms; if (i) { tx.t.value = this.b[i - 1][0].texture; tx.d.value.set(0.6 / this.b[i - 1][0].width, 0); this.pass(this.blur, a); }
        tx.t.value = a.texture; tx.d.value.set(1 / a.width, 0); this.pass(this.blur, b); tx.t.value = b.texture; tx.d.value.set(0, 1 / a.height); this.pass(this.blur, a);
      });
      const s = this.add.uniforms; s.a.value = this.b[0][0].texture; s.b.value = this.b[1][0].texture; s.c.value = this.b[2][0].texture; this.pass(this.add, this.sum);
    }
    u.tS.value = this.rt.texture; u.tB.value = bloom ? this.sum.texture : this.black; u.uAsp.value = this.w / this.h; u.uPx.value.set(1 / this.w, 1 / this.h);
    this.pass(this.final, null);
  }
}
