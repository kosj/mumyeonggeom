// 가벼운 모델 JSON → THREE.SkinnedMesh, 클립 JSON → AnimationClip. 모든 인물이 같은 뼈 이름을 써서 클립 하나를 함께 쓴다.
import * as THREE from 'three';
import { makeSword, Tassel, Locks, PX } from './sword.js';
// 모델·모션 데이터는 base64 글자(예전 JSON) 또는 이미 풀어 둔 바이트(meshopt .bin)로 온다
const u8 = s => typeof s === 'string' ? Uint8Array.from(atob(s), c => c.charCodeAt(0)) : s;
const arr = (T, s) => { const b = u8(s); return new T(b.buffer, b.byteOffset, b.byteLength / T.BYTES_PER_ELEMENT); };

// ---- 동작 데이터 다듬기
// AI로 만든 동작은 초당 30장이고 떨림이 섞여 있다(대기 동작은 2차 차분/1차 차분이 0.6~0.9: 매끈한 움직임은 0.2 안팎).
// 그대로 선형 보간하면 60fps 화면과 슬로모션에서 30장마다 꺾이고(전투의 약 1/4이 슬로모션) 대기 자세가 바르르 떨린다.
// 불러올 때 한 번: (1) 느린 곳은 세게·빠른 곳(휘두르기)은 약하게 거르고 (2) Catmull-Rom 곡선으로 UP배(초당 120장) 촘촘히 채운다.
const UP = 4;
function smoothSeries(V, frames, dim, loop, speedRef, sMin, sMax) {
  // V: frames×dim. loop 1=반복(끝과 처음을 이어서), 2·0=끝에서 접는다. 속도가 느릴수록 넓은 가우스 창
  const at = i => { if (loop === 1) { i = ((i % (frames - 1)) + (frames - 1)) % (frames - 1); } else { while (i < 0 || i >= frames) i = i < 0 ? -i : 2 * (frames - 1) - i; } return i; };
  const out = new Float32Array(V.length), sp = new Float32Array(frames);
  for (let f = 0; f < frames; f++) { const a = at(f - 1) * dim, b = at(f + 1) * dim; let d = 0; for (let k = 0; k < dim; k++) d += (V[b + k] - V[a + k]) ** 2; sp[f] = Math.sqrt(d) / 2; }
  for (let f = 0; f < frames; f++) {
    const u = Math.min(1, sp[f] / speedRef), sg = sMax + (sMin - sMax) * u, R = Math.ceil(sg * 2.5);
    let wsum = 0; for (let k = 0; k < dim; k++) out[f * dim + k] = 0;
    for (let j = -R; j <= R; j++) { const w = Math.exp(-0.5 * (j / sg) ** 2), src = at(f + j) * dim; wsum += w; for (let k = 0; k < dim; k++) out[f * dim + k] += V[src + k] * w; }
    for (let k = 0; k < dim; k++) out[f * dim + k] /= wsum;
  }
  if (loop === 1) for (let k = 0; k < dim; k++) out[(frames - 1) * dim + k] = out[k];   // 반복 동작은 이음매를 맞춘다
  return out;
}
function upsample(V, frames, dim, loop) {   // Catmull-Rom, 끝은 같은 값으로 늘린다(반복은 이어서)
  const n = (frames - 1) * UP + 1, out = new Float32Array(n * dim);
  const P = i => loop === 1 ? ((i % (frames - 1)) + (frames - 1)) % (frames - 1) : Math.max(0, Math.min(frames - 1, i));
  for (let f = 0; f < frames - 1; f++) for (let s = 0; s < UP; s++) {
    const t = s / UP, t2 = t * t, t3 = t2 * t, a = P(f - 1) * dim, b = f * dim, c = P(f + 1) * dim, d = P(f + 2) * dim, o = (f * UP + s) * dim;
    for (let k = 0; k < dim; k++) out[o + k] = 0.5 * ((2 * V[b + k]) + (-V[a + k] + V[c + k]) * t + (2 * V[a + k] - 5 * V[b + k] + 4 * V[c + k] - V[d + k]) * t2 + (-V[a + k] + 3 * V[b + k] - 3 * V[c + k] + V[d + k]) * t3);
  }
  for (let k = 0; k < dim; k++) out[(n - 1) * dim + k] = V[(frames - 1) * dim + k];
  return out;
}
function normQ(V) { for (let i = 0; i < V.length; i += 4) { const l = Math.hypot(V[i], V[i+1], V[i+2], V[i+3]) || 1; V[i] /= l; V[i+1] /= l; V[i+2] /= l; V[i+3] /= l; } return V; }

export function buildClips(pack, refRoot) {
  // pack: {이름: {fps, frames, rot:{뼈: b64 Int16 사원수}, tr:{Root: b64 Float32}, loop:0|1|2, hit:[초…]}}
  const clips = {}, raw = typeof window !== 'undefined' && window.__rawClips;   // 검사용: 다듬지 않은 원본
  for (const k in pack) {
    const c = pack[k], tracks = [], F = c.frames, loop = c.loop || 0, n = raw ? F : (F - 1) * UP + 1, times = new Float32Array(n);
    for (let f = 0; f < n; f++) times[f] = f / (raw ? c.fps : c.fps * UP);
    for (const b in c.rot) {
      const q = arr(Int16Array, c.rot[b]); let v = new Float32Array(q.length); for (let i = 0; i < q.length; i++) v[i] = q[i] / 32767;
      for (let i = 4; i < v.length; i += 4) if (v[i]*v[i-4] + v[i+1]*v[i-3] + v[i+2]*v[i-2] + v[i+3]*v[i-1] < 0) for (let j = 0; j < 4; j++) v[i+j] = -v[i+j];   // 같은 반구로(사이가 짧은 길)
      if (!raw) v = normQ(upsample(normQ(smoothSeries(v, F, 4, loop, 0.035, 0.55, 1.6)), F, 4, loop));
      tracks.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, v));
    }
    if (c.tr && c.tr.Root) {
      const p = arr(Float32Array, c.tr.Root); let v = new Float32Array(p.length); for (let i = 0; i < p.length; i += 3) { v[i] = p[i] - refRoot[0]; v[i+1] = p[i+1] - refRoot[1]; v[i+2] = p[i+2] - refRoot[2]; }
      if (!raw) v = upsample(smoothSeries(v, F, 3, loop, 0.02, 0.6, 1.4), F, 3, loop);
      tracks.push(new THREE.VectorKeyframeTrack('RootDelta.position', times, v));
    }
    clips[k] = new THREE.AnimationClip(k, (F - 1) / c.fps, tracks); clips[k].meta = { loop, hit: c.hit || [], reach: c.reach || 0, pos: c.pos || [], rm: c.rm || null, fps: c.fps };
  }
  return clips;
}

// 검을 쥘 손: 펴져 있는 손가락을 쥔 주먹으로 접는다(손가락 뼈가 없어서 묶인 자세의 정점을 직접 고친다).
// 돌려주는 값: 손 뼈 좌표계에서 검이 놓일 자리 {c: 손잡이 중심, f: 손끝 쪽, d: 손등 쪽, t: 엄지 쪽}
const GRIP_R = .0102, TILT = 1.0;   // 자루의 반지름과, 자루가 손바닥을 가로지르는 각
function makeFist(m, pos, nor, boneName, curl = 1) {
  const bi = m.names.indexOf(boneName); if (bi < 0 || !m.ibm) return null;
  const ibm = new THREE.Matrix4().fromArray(m.ibm, bi * 16), bm = ibm.clone().invert(), jo = u8(m.jo), we = u8(m.we);
  const rot = new THREE.Matrix3().setFromMatrix4(ibm), v = new THREE.Vector3(), idx = [], loc = [];
  const cen = new THREE.Vector3();
  for (let i = 0; i < m.n; i++) { let w = 0; for (let k = 0; k < 4; k++) if (jo[i*4+k] === bi) w += we[i*4+k]; if (w < 128) continue; v.set(pos[i*3], pos[i*3+1], pos[i*3+2]).applyMatrix4(ibm); idx.push(i); loc.push(v.clone()); cen.add(v); }
  if (idx.length < 30) return null;
  const f = cen.clone().divideScalar(idx.length).normalize();                       // 손목 → 손끝
  const up = new THREE.Vector3(0, 1, 0).applyMatrix3(rot); const d = up.addScaledVector(f, -up.dot(f)).normalize();   // 손등(T자 자세에서 위)
  const fr = new THREE.Vector3(0, 0, 1).applyMatrix3(rot); let t = new THREE.Vector3().crossVectors(f, d).normalize(); if (t.dot(fr) < 0) t.negate();   // 엄지(모델 앞쪽)
  let L = 0; const U = loc.map(q => { const u = q.dot(f); if (u > L) L = u; return u; });
  const u1 = 0.47 * L, u2 = 0.68 * L, u3 = 0.85 * L, band = 0.012 * L / 0.12;
  const pn = loc.filter((q, i) => U[i] < u1).map(q => q.dot(d)).sort((a, b) => a - b), n0 = pn.length ? pn[pn.length >> 1] : 0;
  const ss = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const kn = loc.filter((q, i) => U[i] > u1 * .7 && U[i] < u1 * 1.02).map(q => q.dot(t)).sort((a, b) => a - b), kq = k => kn.length ? kn[Math.min(kn.length - 1, Math.floor(kn.length * k))] : 0, cT = (kq(.04) + kq(.96)) / 2, wT = Math.max(.02, (kq(.96) - kq(.04)) / 2);   // 손가락 뿌리의 가운데와 반폭
  const nrot = new THREE.Matrix3().setFromMatrix4(bm), nv = new THREE.Vector3();
  const bend = (q, n, u0, ang) => {      // (손끝 쪽, 손등 쪽) 평면에서 손바닥 쪽으로 접는다
    const u = q.dot(f), k = ss((u - (u0 - band)) / (2 * band)); if (k <= 0) return;
    const a = ang * k, c = Math.cos(a), s = Math.sin(a), du = u - u0, dn = q.dot(d) - n0;
    q.addScaledVector(f, (du * c + dn * s) - du).addScaledVector(d, (-du * s + dn * c) - dn);
    const nu = n.dot(f), nn = n.dot(d); n.addScaledVector(f, (nu * c + nn * s) - nu).addScaledVector(d, (-nu * s + nn * c) - nn);
  };
  // 칼 쥔 손: 자루는 손바닥을 비스듬히(TILT) 가로지른다. 손가락을 자루 둘레의 타원을 따라 감아 안쪽이 비지 않게 한다. 자루가 비스듬하니 검지는 더 앞에서, 새끼는 손바닥 가까이에서 감기기 시작한다
  const rO = (0.73 * L - u1) * 0.5, th = loc.filter((q, i) => U[i] > .6 * L && U[i] < .85 * L).map(q => Math.abs(q.dot(d) - n0)).sort((a, b) => a - b), hf = Math.max(.003, Math.min(.0085, th.length ? th[Math.floor(th.length * .7)] : .006)), eb = Math.min(rO * .95, GRIP_R + hf), ea = GRIP_R / Math.cos(TILT) * .92 + hf;
  const AT = [0]; for (let i = 1; i <= 120; i++) { const a = (i - .5) / 120 * 4.6; AT.push(AT[i - 1] + Math.hypot(ea * Math.cos(a), eb * Math.sin(a)) * 4.6 / 120); }
  const wrap = (q, n) => {
    const s = q.dot(t) - cT, u0 = u1 - .004 + Math.max(-.006, Math.min(.015, s * Math.tan(TILT) * .75)), len = q.dot(f) - u0; if (len <= 0) return;
    let i = 1; while (i < 120 && AT[i] < len) i++; const A = (i - 1 + Math.min(1, (len - AT[i - 1]) / (AT[i] - AT[i - 1]))) / 120 * 4.6, sn = Math.sin(A), cs = Math.cos(A), dn = q.dot(d) - n0;
    let nf = sn / ea, nd = cs / eb; const nl = Math.hypot(nf, nd); nf /= nl; nd /= nl;   // 타원의 바깥 방향
    q.addScaledVector(f, u0 + ea * sn + nf * dn - q.dot(f)).addScaledVector(d, n0 - eb + eb * cs + nd * dn - (dn + n0));
    const nu = n.dot(f), nn = n.dot(d); n.addScaledVector(f, nu * nd + nn * nf - nu).addScaledVector(d, nn * nd - nu * nf - nn);
  };
  idx.forEach((i, j) => {
    const q = loc[j]; nv.set(nor[i*3], nor[i*3+1], nor[i*3+2]).applyMatrix3(rot).normalize();
    { const u = q.dot(f), k = ss((u - u1 * .82) / (u1 * .5)), s = q.dot(t) - cT; if (k > 0 && Math.abs(s) > wT) q.addScaledVector(t, -Math.sign(s) * (Math.abs(s) - wT) * .82 * k); }   // 벌어진 손가락을 모은다(그대로 접으면 새끼손가락이 손잡이 밖으로 뻗어 나왔다)
    if (curl === 1) { const u = q.dot(f), k = ss((u - u1 * .95) / (u1 * .25)), w = (q.dot(t) - cT) / (wT * 2) + .5, g = w > .04 && w < .96 ? Math.pow(Math.abs(Math.cos(Math.PI * w * 4)), 14) * (w > .12 && w < .88 ? 1 : 0) : 0, sd = q.dot(d) - n0; if (k > 0 && g > .02 && sd > 0) { q.addScaledVector(d, -Math.min(sd * .8, .0042) * g * k); nv.addScaledVector(t, Math.sin(Math.PI * w * 8) * .5 * k).normalize(); } wrap(q, nv); } else {   /* 손가락 사이의 골: 네 손가락이 한 덩어리 장갑처럼 보였다 */ bend(q, nv, u3, 1.0 * curl); bend(q, nv, u2, 1.35 * curl); bend(q, nv, u1, 1.3 * curl); }   // 세 마디로 감아쥔다(두 마디만 접으면 손끝이 부챗살처럼 뻗었다)
    q.applyMatrix4(bm); pos[i*3] = q.x; pos[i*3+1] = q.y; pos[i*3+2] = q.z;
    nv.applyMatrix3(nrot).normalize(); nor[i*3] = nv.x; nor[i*3+1] = nv.y; nor[i*3+2] = nv.z;
  });
  return { c: f.clone().multiplyScalar(u1 + rO * 0.25).addScaledVector(d, n0 - (curl === 1 ? eb : rO * .95)).addScaledVector(t, curl === 1 ? cT : 0), f, d, t, L };
}

// 명암 곡선: 그늘·가운데·밝은 면 세 단, 경계는 좁게 풀어 준다(예전의 딱 끊긴 세 칸은 움직일 때 얼룩이 기어다녔다)
const grad = (b0, k1, k2, e0, e1) => { const n = 64, d = new Uint8Array(n * 4), ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }; for (let i = 0; i < n; i++) { const x = i / (n - 1), v = 255 * (b0 + k1 * ss(e0, e1, x) + k2 * ss(.62, .96, x)); d.set([v, v, v, 255], i * 4); } const t = new THREE.DataTexture(d, n, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }, GRAD = grad(.30, .46, .24, .28, .74), GRAD_D = grad(.34, .34, .16, .40, .68);   // GRAD_D: 검은 옷. 어둠과 밝음이 네 배로 갈리면 주름마다 희끗한 얼룩이 됐다
// 모든 인물이 함께 쓰는 빛: 전장마다 battle.js 가 정한다. px = 화면 한 픽셀의 크기(윤곽선 굵기를 화면에서 일정하게)
export const LOOK = { rim: { value: new THREE.Vector3(.8, .8, .85) }, rimDir: { value: new THREE.Vector3(-.5, .5, -.6) }, px: PX, line: { value: 1.5 }, night: { value: 0 } };
// 머리카락: 묶은 자리(uTie)에서 퍼져 나가는 각도로 가닥을 나누고, 가닥이 뻗는 방향에 따라 빛띠를 두른다(Kajiya-Kay). 예전에는 위를 보는 면 전체가 밝아져 정수리가 잿빛 투구 같았다. 멀어서 가닥이 화소보다 잘아지면 지운다
const HAIR_FS = `float hk = 0.0, ngt = max(uNight, min(1.0, uEdge)); { float hl0 = dot(diffuseColor.rgb, vec3(.3, .59, .11)); hk = uHair * max(smoothstep(.80, .97, vHr.w) * smoothstep(-.03, .02, vHr.y + max(0.0, vHr.w - .9) * .6), smoothstep(.01, .05, vHg)) * smoothstep(.085, .03, hl0) * smoothstep(.05, .02, diffuseColor.b - diffuseColor.r);   /* 쪽빛 옷깃은 빼고 */
 if (hk > .003) { vec3 hv = normalize(vViewPosition), hP = normalize(uTie - vec3(0.0, .09, .02)), hX = vec3(1.0, 0.0, 0.0), hZ = cross(hX, hP), hc = vHr.xyz - vec3(0.0, .09, .02), hq = vHr.xyz - uTie; float hr = length(hq), low = smoothstep(.02, -.14, vHr.y);
  float u = atan(dot(hc, hX), dot(hc, hZ)) * mix(25.0, 10.0, low) + vHr.x * 62.0 * low + sin(hr * 21.0 + vHr.x * 9.0) * .5, fw = fwidth(u), f1 = 1.0 - smoothstep(.25, .8, fw), f2 = 1.0 - smoothstep(.10, .34, fw), st = .5 + (hn(u) - .5) * .44 * f1 + (hn(u * 3.1 + 9.0) - .5) * .30 * f2; st = clamp(st, 0.0, 1.0);
  vec3 T = vHt - normal * dot(vHt, normal); T /= length(T) + 1e-5;
  vec3 hL = normalize(directionalLights[0].direction * .55 + vec3(0.0, .85, .25)), hH = normalize(hL + hv); float th = dot(normalize(T + normal * ((st - .5) * .55 - .10)), hH), sn = sqrt(max(0.0, 1.0 - th * th)), lit = smoothstep(-.05, .55, dot(normal, hL));
  float s1 = pow(sn, 90.0) * lit * (.12 + 1.55 * st * st), s2 = pow(sn, 16.0) * lit * (.25 + .75 * st); vec3 li = .35 + uRim * mix(.75, .22, uNight);
  outgoingLight = outgoingLight * mix(1.0, .42 + .95 * st, hk) + hk * li * (vec3(.012, .013, .018) + (vec3(.125, .140, .172) * s1 + vec3(.034, .038, .052) * s2) * (1.0 - .45 * ngt)); } }
 if (uEdge > 0.0) { float ed = dot(normal, normalize(vViewPosition)), ef = 1.0 - clamp(ed, 0.0, 1.0); outgoingLight += uEdge * vec3(.30, .44, .66) * smoothstep(.50, .95, ef + .22 * normal.y) * smoothstep(-.30, .12, ed) * (gl_FrontFacing ? 1.0 : 0.0) * .42 * (1.0 - .6 * hk); }   /* 등진 면(안감·뒤집힌 자락)은 빼고: 거기가 통째로 희어져 위장 무늬처럼 보였다 */
`;   // ngt: 밤에는 빛띠를 약하게
// 몸통의 두께: 묶인 자세에서 골반~목 축을 여섯 토막으로 나눠 (등 쪽, 가슴 쪽, 반폭)을 잰다
// 긴 머리: 어깨 위는 머리뼈, 아래는 등뼈를 따라 늘어진다(cloth.py 의 무게와 같은 식). 등 쪽 머리는 몸 안으로는 처지지 않는다 — 숙이면 등에 얹힌다
// 고개와 가슴이 크게 엇갈리면(몸은 돌고 눈은 상대를 볼 때) 두 뼈의 자리를 곧게 섞은 머리가 목덜미에서 한 줄로 오그라들었다: 목 축을 따라 각도로 돌려 가며 잇는다(uTw: 크게 틀면 아래쪽도 모인다. 목은 옆에서, 등은 뒤에서 보여 폭이 갑자기 넓어지는 선반이 생겼다. 비틀림은 어깨 위 목덜미에서 끝낸다: 어깨를 감고 돌면 옷 속에 묻힌다)
const HAIR = ` vec3 hA = uHa; if (aCloth.y > .002) { float hs = .92 * (1.0 - smoothstep(.62, .86, position.y)); vec4 q4 = bindMatrix * vec4(position, 1.0); vec3 pa = (bindMatrixInverse * (getBoneMatrix(uBi.x) * q4)).xyz, pc = (bindMatrixInverse * (getBoneMatrix(uBi.y) * q4)).xyz, nx = normalize(uT1 - uT0), da = pa - uT1, dc = pc - uT1; float h0 = dot(da, nx), h1 = dot(dc, nx); da -= nx * h0; dc -= nx * h1; float la = length(da) + 1e-5, lc = length(dc) + 1e-5, an = atan(dot(cross(da, dc), nx), dot(da, dc)) * (1.0 - smoothstep(.79, .87, position.y)); vec3 hu = da / la;
  transformed += uT1 + nx * mix(h0, h1, hs) + (hu * cos(an) + cross(nx, hu) * sin(an)) * mix(la, lc, hs) - mix(pa, pc, hs); vec3 sd = cross(nx, uBk); transformed -= sd * dot(transformed - uT1, sd) * uTw * smoothstep(.0, .5, hs); float fb = position.z > uTz ? -1.0 : 1.0; vec3 hb = uHb; hb -= uBk * fb * min(0.0, dot(hb, uBk) * fb); hA = mix(uHa, hb, hs); }
`;
// 옷자락: 폭마다 다른 박자로 따라오고(uDrag 는 빠른 용수철, uDrag2 는 느린 용수철), 깊이 앉으면 뒷자락이 허벅지를 따라 판자처럼 들리지 않고 골반에서 아래로 늘어진다
const SKIRT = ` if (aCloth.x > .004) { float pw = .5 + .5 * sin(atan(position.x - uHr.x, position.z - uHr.z) * 3.0 + 1.3); transformed += mix(uDrag, uDrag2, pw * aCloth.x) * aCloth.x * (.8 + .45 * pw);
  if (uHy.z > .01) { vec3 o = position - uHr; vec3 hg = uHq + vec3(o.x * uHy.x + o.z * uHy.y, o.y, o.z * uHy.x - o.x * uHy.y) + uDrag2 * aCloth.x; hg.y = max(hg.y, .035 + .02 * pw); float bk = smoothstep(.03, -.04, o.z), lf = smoothstep(.0, .07, transformed.y - hg.y); transformed = mix(transformed, hg, uHy.z * smoothstep(.02, .55, aCloth.x) * bk * lf * (.82 + .18 * pw)); } }
`;
const TORSO = ` if (aCloth.y > .002) { vec3 ax = uT1 - uT0; float L = length(ax); ax /= L; vec3 d = transformed - uT0; float t = clamp(dot(d, ax) / L, -.3, 1.0); d -= ax * t * L; float ti = clamp(t, 0.0, .999) * 5.0; int i = int(ti); vec3 pr = mix(uTr[i], uTr[i + 1], ti - float(i));
  float fr = position.z > uTz ? -1.0 : 1.0, l = dot(d, cross(ax, uBk)) / pr.z, sf = (fr > 0.0 ? pr.x : pr.y) * sqrt(max(0.0, 1.0 - .8 * l * l)) + .014; transformed += uBk * fr * max(0.0, sf - dot(d, uBk) * fr) * smoothstep(1.2, .95, abs(l)) * smoothstep(.002, .03, aCloth.y); }
`;
function torsoOf(m, pos, cw, headK) {
  const V3 = THREE.Vector3, o = { on: false, uT0: { value: new V3() }, uT1: { value: new V3(0, 1, 0) }, uBk: { value: new V3(0, 0, -1) }, uTz: { value: 0 }, uTr: { value: Array.from({ length: 6 }, () => new V3(.08, .08, .12)) }, uBi: { value: new THREE.Vector2(m.names.indexOf('Head'), m.names.indexOf('Spine2')) }, uTw: { value: 0 } }; if (!m.ibm || !m.clothBones || m.clothBones[0] !== 'Head') return o;
  const ib = n => new THREE.Matrix4().fromArray(m.ibm, m.names.indexOf(n) * 16), at = n => new V3().setFromMatrixPosition(ib(n).invert()), A = at('Hips'), ax = at('Neck').sub(A), L = ax.length(), ids = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck'].map(n => m.names.indexOf(n)), jo = u8(m.jo), we = u8(m.we), d = new V3(), R = o.uTr.value.map(() => [0, 0, 0]); ax.divideScalar(L);
  { let mx = 0; for (let i = 0; i < m.n; i++) mx = Math.max(mx, cw[i * 3 + 1]); if (mx < .25) return o; }   // 목덜미까지만 오는 짧은 머리는 밀지 않는다: 뒷머리가 어깨 밖으로 밀려 두건처럼 부풀었다
  for (let i = 0; i < m.n; i++) { if (cw[i * 3 + 1] > .002 || cw[i * 3 + 2] > .002 || headK[i] > .2) continue; let w = 0; for (let k = 0; k < 4; k++) if (ids.includes(jo[i * 4 + k])) w += we[i * 4 + k]; if (w < 170) continue;
    d.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).sub(A); const t = d.dot(ax) / L; if (t < -.15 || t > 1.05) continue; d.addScaledVector(ax, -t * L); const q = R[Math.max(0, Math.min(5, Math.round(t * 5)))]; if (Math.abs(d.x) < .07) { q[0] = Math.max(q[0], -d.z); q[1] = Math.max(q[1], d.z); } q[2] = Math.max(q[2], Math.abs(d.x)); }
  // 등 쪽 두께는 묶인 자세에서 머리카락이 얹혀 있던 깊이로 잡는다: 몸 표면만 재면 고개를 젖힐 때 어깨뼈 위의 머리가 옷 속에 묻히고 아래쪽만 덩어리로 튀어나왔다
  { const H = R.map(() => [0, 0, 0]), hz = at('Head').z; for (let i = 0; i < m.n; i++) { if (cw[i * 3 + 1] <= .002 || pos[i * 3 + 2] > hz) continue; d.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).sub(A); const t = d.dot(ax) / L; if (t < -.15 || t > 1.1) continue; d.addScaledVector(ax, -t * L); const q = H[Math.max(0, Math.min(5, Math.round(t * 5)))]; if (Math.abs(d.x) < .05) { q[0] -= d.z; q[1]++; } q[2] = Math.max(q[2], Math.abs(d.x)); }
    R.forEach((q, i) => { const h = H[i]; if (h[1] > 30) { q[0] = Math.max(q[0], h[0] / h[1] * .86); q[2] = Math.max(q[2], h[2] * .92); } }); }
  for (const i of [5, 4]) R[i][0] = Math.max(R[i][0], R[i - 1][0] * (i === 5 ? .84 : 1) + (i === 5 ? .016 : .012));   // 어깨뼈 사이: 등을 둥글게 숙이면 이 높이의 옷이 가장 많이 나온다. 여기만 얇게 잡혀 머리가 옷 속에 묻혔다가 아래에서 다시 나왔다
  R.forEach((q, i) => o.uTr.value[i].set(q[0] || .07, q[1] || .07, Math.max(.06, q[2]))); o.uTz.value = at('Head').z; o.ib = ib('Spine2'); o.ih = ib('Head'); o.on = true; return o;
}
// 같은 자리에 있는 정점(UV 이음매)의 법선을 평균 낸다: 뒤집은 껍질이 이음매마다 벌어져 윤곽선이 끊기던 것을 막는다
function weldNormals(P16, nor, n) { const M = new Map(), id = new Uint32Array(n), acc = []; for (let i = 0; i < n; i++) { const k = P16[i * 3] * 4294967296 + P16[i * 3 + 1] * 65536 + P16[i * 3 + 2]; let j = M.get(k); if (j === undefined) { j = acc.length / 3; M.set(k, j); acc.push(0, 0, 0); } id[i] = j; for (let q = 0; q < 3; q++) acc[j * 3 + q] += nor[i * 3 + q]; } const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const j = id[i] * 3, l = Math.hypot(acc[j], acc[j + 1], acc[j + 2]) || 1; for (let q = 0; q < 3; q++) o[i * 3 + q] = acc[j + q] / l; } return o; }

// 명암용 법선: 이웃끼리 여러 번 평균 내어 잔주름을 걷어 낸다. 생성된 메시는 법선이 자글자글해 세 단 명암과 테두리빛이 조각조각 찍혔다
// (어두운 바지·머리카락에 살색·하늘색 얼룩, 흰 옷에 잿빛 조각). 얼굴은 더 매끈하게 펴서 그늘이 코·눈가에 얼룩지지 않는다
function softNormals(P16, sn, nor, idx, n, faceK) {
  const M = new Map(), id = new Uint32Array(n); let c = 0; for (let i = 0; i < n; i++) { const k = P16[i * 3] * 4294967296 + P16[i * 3 + 1] * 65536 + P16[i * 3 + 2]; let j = M.get(k); if (j === undefined) M.set(k, j = c++); id[i] = j; }
  let a = new Float32Array(c * 3); for (let i = 0; i < n; i++) for (let q = 0; q < 3; q++) a[id[i] * 3 + q] = sn[i * 3 + q];
  const wide = new Float32Array(c * 3);
  for (let it = 0; it < 14; it++) {
    const b = new Float32Array(a.length); for (let t = 0; t < idx.length; t += 3) { const x = id[idx[t]] * 3, y = id[idx[t + 1]] * 3, z = id[idx[t + 2]] * 3; for (let q = 0; q < 3; q++) { const s = a[x + q] + a[y + q] + a[z + q]; b[x + q] += s; b[y + q] += s; b[z + q] += s; } }
    for (let i = 0; i < b.length; i += 3) { const l = Math.hypot(b[i], b[i + 1], b[i + 2]) || 1; b[i] /= l; b[i + 1] /= l; b[i + 2] /= l; } a = b; if (it === 4) wide.set(a);
  }
  const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const j = id[i] * 3, f = faceK[i], v = [0, 0, 0]; for (let q = 0; q < 3; q++) v[q] = nor[i * 3 + q] * (.8 * (1 - f) + .14 * f) + wide[j + q] * (.2 * (1 - f) + .46 * f) + a[j + q] * .4 * f; const l = Math.hypot(v[0], v[1], v[2]) || 1; for (let q = 0; q < 3; q++) o[i * 3 + q] = v[q] / l; } return o;
}

// 표정: b3d/face_*.webp(화남 | 놀람 | 눈감음 | 평상시, 알파 = 덮을 자리)를 묶인 자세의 앞면에서 곧게 비춰 얼굴 위에 얹는다.
// 비추는 상자의 아래 끝(머리뼈에서, 모델 좌표)과 반너비. 만든 상자와 같아야 눈·입이 제자리에 온다
const FACE_W = .036, FACE_LO = { mj: -.018, bh: -.0115, ng: .019, mask: .006 };
// 앞머리·코에 가린 뒤쪽 면에는 칠하지 않는다: 앞에서 본 깊이를 성긴 칸에 재어, 가장 앞에 있는 정점만 받는다
function faceMap(pos, nor, n, hp, key, skin) {
  const o = new Float32Array(n * 3), x0 = hp.x - FACE_W, y0 = hp.y + FACE_LO[key], G = 40, D = new Float32Array(G * G).fill(-9); if (FACE_LO[key] === undefined) return o;
  if (skin) { for (let i = 0; i < n; i++) if (skin[i]) { o[i * 3] = (pos[i * 3] - x0) / (2 * FACE_W); o[i * 3 + 1] = (pos[i * 3 + 1] - y0) / (2 * FACE_W); o[i * 3 + 2] = Math.max(0, Math.min(1, (nor[i * 3 + 2] - .12) * 3.2)) * Math.max(0, Math.min(1, (o[i * 3 + 1] + .1) * 8)); } return o; }   // 피부가 따로 있는 모델(tools/head_rebuild/): 살에만 얹는다. 앞머리에 얼굴이 묻거나 살에 앞머리가 그려지지 않는다
  const at = i => [(pos[i * 3] - x0) / (2 * FACE_W), (pos[i * 3 + 1] - y0) / (2 * FACE_W)];
  for (let i = 0; i < n; i++) { const [u, v] = at(i); o[i * 3] = u; o[i * 3 + 1] = v; if (u < 0 || v < 0 || u >= 1 || v >= 1 || pos[i * 3 + 2] < hp.z) continue; const c = (v * G | 0) * G + (u * G | 0); if (pos[i * 3 + 2] > D[c]) D[c] = pos[i * 3 + 2]; }
  for (let i = 0; i < n; i++) { const u = o[i * 3], v = o[i * 3 + 1]; if (u < 0 || v < 0 || u >= 1 || v >= 1 || pos[i * 3 + 2] < hp.z || nor[i * 3 + 2] < .05) continue; const z = D[(v * G | 0) * G + (u * G | 0)], d = z - pos[i * 3 + 2]; o[i * 3 + 2] = Math.max(0, Math.min(1, (.009 - d) / .005)) * Math.min(1, nor[i * 3 + 2] * 4); }
  return o;
}

const LIFT_N = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.16), LIFT_H = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.12);

const HURT = ['hit', 'reel', 'heavy', 'gut', 'jolt', 'fall', 'stagger', 'roll'];   // 맞거나 구르는 동작: 이때는 손발 맞춤과 눈길을 쉰다
export class Fighter {
  constructor(model, tex, opt = {}) {
    const m = model, g = new THREE.BufferGeometry();
    const P = arr(Uint16Array, m.pos), pos = new Float32Array(m.n * 3);
    for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) pos[i*3+k] = m.min[k] + P[i*3+k] / 65535 * (m.max[k] - m.min[k]);
    if (m.drop) for (let q = 0; q < m.drop.length; q += 2) for (let i = m.drop[q]; i <= m.drop[q + 1]; i++) { pos[i*3] = 0; pos[i*3+1] = (m.min[1] + m.max[1]) * .7; pos[i*3+2] = 0; }   // 몸에서 떨어져 나온 작은 조각(정점 번호 구간)은 몸속 한 점으로 접는다: 어깨 뒤에 찢긴 검은 조각으로 떠 있었다
    const N8 = arr(Int8Array, m.nor), nor = new Float32Array(m.n * 3); for (let i = 0; i < nor.length; i++) nor[i] = N8[i] / 127;
    const hasSword = opt.sword && (opt.sword.len || 0.46) > 0.05;
    const G3 = v => new THREE.Vector3(...v), grip = !hasSword || opt.fist === false ? null : m.grip ? { c: G3(m.grip.c), f: G3(m.grip.f), d: G3(m.grip.d), t: G3(m.grip.t), tilt: m.grip.tilt } : makeFist(m, pos, nor, 'RightHand'); if (grip && !m.grip) makeFist(m, pos, nor, 'LeftHand', .42);   /* m.grip: 자루를 쥔 손을 이미 조각해 끼운 모델(tools/hand_sculpt.py) */   // 빈손도 손가락을 가볍게 만다(판자처럼 펴져 있었다)
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(arr(Uint16Array, m.uv), 2, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(u8(m.jo)), 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(arr(Uint8Array, m.we), 4, true));
    g.setIndex(new THREE.BufferAttribute(m.idx32 ? arr(Uint32Array, m.idx) : arr(Uint16Array, m.idx), 1));
    const bones = m.names.map(n => { const b = new THREE.Bone(); b.name = n; return b; });
    m.names.forEach((n, i) => { const r = m.rest[i], b = bones[i]; b.position.set(r[0], r[1], r[2]); b.quaternion.set(r[3], r[4], r[5], r[6]); b.scale.set(r[7], r[8], r[9]); if (m.parent[i] >= 0) bones[m.parent[i]].add(b); });
    const inv = m.ibm ? m.names.map((_, i) => new THREE.Matrix4().fromArray(m.ibm, i * 16)) : undefined;
    this.skeleton = new THREE.Skeleton(bones, inv);
    this.root = new THREE.Group();                     // 위치·방향(전투 무대 좌표)
    this.lean = new THREE.Group(); this.root.add(this.lean);   // 발을 축으로 기울이기
    this.rootDelta = new THREE.Group(); this.rootDelta.name = 'RootDelta'; this.lean.add(this.rootDelta);
    const top = bones.filter((b, i) => m.parent[i] < 0); top.forEach(b => this.rootDelta.add(b));
    const ink = opt.ink;
    this.mat = new THREE.MeshToonMaterial(ink ? { color: 0x17130f, gradientMap: GRAD } : { map: tex, gradientMap: opt.dark ? GRAD_D : GRAD, side: THREE.FrontSide });
    if (!ink && tex) { tex.colorSpace = THREE.SRGBColorSpace; tex.flipY = false; }
    // 천: aCloth = (옷자락, 머리카락·망토가 매달린 길이, 소매가 매달린 길이). 무게는 cloth.py 가 미리 재 두었다.
    // 옷자락은 uDrag(늦게 따라오는 만큼)로 밀고, 매달린 천은 '묶인 자세의 아래쪽' 대신 지금의 중력+관성 쪽(uHa·uSL·uSR)으로 다시 늘어뜨린다
    const drag = this.drag = { value: new THREE.Vector3() }, hem = opt.hem === undefined ? 0.12 : opt.hem, U = this.hangU = { a: { value: new THREE.Vector3() }, b: { value: new THREE.Vector3() }, l: { value: new THREE.Vector3() }, r: { value: new THREE.Vector3() } };
    const cw = new Float32Array(m.n * 3); if (m.cloth) { const c = u8(m.cloth); for (let i = 0; i < m.n; i++) { cw[i*3] = c[i*3] / 255; cw[i*3+1] = c[i*3+1] / 510; cw[i*3+2] = c[i*3+2] / 510; } }
    else for (let i = 0; i < m.n; i++) { const x = pos[i*3], y = pos[i*3+1], z = pos[i*3+2], ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }; cw[i*3] = ss(0.52, hem + 0.02, y) * ss(hem - 0.05, hem + 0.01, y) * ss(0.05, 0.13, Math.hypot(x, z)); }
    const wn = weldNormals(P, nor, m.n), idx = g.index.array, faceK = new Float32Array(m.n), headK = new Float32Array(m.n);
    let skin = null; if (m.skinUV) { const [a, b, c, d] = m.skinUV.map(q => q * 65535), U = arr(Uint16Array, m.uv); skin = new Uint8Array(m.n); for (let i = 0; i < m.n; i++) skin[i] = U[i * 2] >= a && U[i * 2] <= c && U[i * 2 + 1] >= b && U[i * 2 + 1] <= d ? 1 : 0; }
    { const hb = m.names.indexOf('Head'), jo = u8(m.jo), we = u8(m.we), hp = new THREE.Vector3(); if (m.ibm) hp.setFromMatrixPosition(new THREE.Matrix4().fromArray(m.ibm, hb * 16).invert()); this.headP = hp; for (let i = 0; i < m.n; i++) { let w = 0; for (let k = 0; k < 4; k++) if (jo[i * 4 + k] === hb) w += we[i * 4 + k]; headK[i] = m.clothBones && m.clothBones[0] === 'Head' && cw[i * 3 + 1] > .01 ? 1 : w / 255, faceK[i] = skin ? skin[i] * .8 : w > 128 && nor[i * 3 + 2] > .1 && pos[i * 3 + 2] > hp.z ? 1 : 0; if (skin && skin[i]) headK[i] = Math.min(headK[i], .5); }
      g.setAttribute('aFace', new THREE.BufferAttribute(opt.face ? faceMap(pos, nor, m.n, hp, opt.faceKey, skin) : new Float32Array(m.n * 3), 3)); }
    { let top = -9, n = 0; const t = this.tie = new THREE.Vector3(); for (let i = 0; i < m.n; i++) if (headK[i] > .9 && P[i * 3 + 1] > top) top = P[i * 3 + 1]; for (let i = 0; i < m.n; i++) if (headK[i] > .9 && P[i * 3 + 1] > top - .06) { t.x += P[i * 3]; t.y += P[i * 3 + 1]; t.z += P[i * 3 + 2]; n++; } t.divideScalar(n || 1).sub(this.headP); t.y -= .02; }   // 머리를 묶은 자리(머리뼈에서)
    g.setAttribute('aHd', new THREE.BufferAttribute(headK, 1)); g.setAttribute('aCloth', new THREE.BufferAttribute(cw, 3)); g.setAttribute('aSN', new THREE.BufferAttribute(wn, 3)); { const own = m.handUV || m.ownV ? nor.slice() : null; nor.set(softNormals(P, wn, nor, idx, m.n, faceK)); if (own) { const [a, b, c, d] = (m.handUV || [2, 2, 2, 2]).map(q => q * 65535), U = arr(Uint16Array, m.uv), ov = (m.ownV || 2) * 65535; for (let i = 0; i < m.n; i++) if (U[i * 2 + 1] >= ov || U[i * 2] > a && U[i * 2] < c && U[i * 2 + 1] > b && U[i * 2 + 1] < d) for (let q = 0; q < 3; q++) nor[i * 3 + q] = own[i * 3 + q]; } }   /* 조각한 손은 제 법선을 그대로 쓴다: 펴 버리면 손가락이 뭉개진다 */
    this.ex = { value: new THREE.Vector4(0, 0, 0, .3) }; this.exT = { n: -1, w: 0, t: 0 }; this.blink = 1 + Math.random() * 3; if (opt.face) { opt.face.colorSpace = THREE.SRGBColorSpace; opt.face.flipY = true; opt.face.anisotropy = 4; opt.face.needsUpdate = true; }   // 표정의 세기(화남·놀람·눈감음), w = 얼굴 채움빛
    this.clothBones = m.clothBones || [null, null]; this.edge = { value: opt.edge || 0 }; this.flash = { value: new THREE.Vector4(1, 1, 1, 0) };   // flash: 맞은 순간 그 사람만 잠깐 밝아진다
    const torso = this.torso = torsoOf(m, pos, cw, headK), TK = torso.on ? 'T' : 't', uk = this.uKn = { value: 0 };
    const hips = this.hipsU = { uDrag2: { value: new THREE.Vector3() }, uHq: { value: new THREE.Vector3() }, uHr: { value: new THREE.Vector3() }, uHy: { value: new THREE.Vector4(1, 0, 0, 0) } }; { const hi = m.names.indexOf('Hips'); if (hi >= 0) hips.uHr.value.setFromMatrixPosition(this.skeleton.boneInverses[hi].clone().invert()); }
    const cloth = (sh, back = 0) => { Object.assign(sh.uniforms, hips); sh.uniforms.uDrag = drag; sh.uniforms.uHa = U.a; sh.uniforms.uHb = U.b; sh.uniforms.uSL = U.l; sh.uniforms.uSR = U.r; Object.assign(sh.uniforms, torso, { uKn: this.uKn }); sh.vertexShader = 'attribute vec3 aCloth;\nuniform vec3 uDrag2, uHq, uHr; uniform vec4 uHy; uniform vec3 uDrag, uHa, uHb, uSL, uSR, uT0, uT1, uBk, uTr[6]; uniform float uTz, uKn, uTw; uniform vec2 uBi;\n' + sh.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\n' + (torso.on ? HAIR : ' vec3 hA = uHa;\n') + SKIRT + ' transformed += hA * aCloth.y + (position.x > 0.0 ? uSL : uSR) * aCloth.z;\n' + (torso.on ? TORSO : '')).replace('#include <project_vertex>', '#include <project_vertex>\n { float hk = min(1.0, aCloth.x * 3.0), hr = smoothstep(.02, .16, aCloth.y); float hz = .075 * hr;' + (torso.on ? ' if (aCloth.y > .002 && position.z < uTz) hz = mix(hz, .125, smoothstep(.0, .045, aCloth.y) * smoothstep(-.05, .3, (modelViewMatrix * vec4(uBk, 0.0)).z));' : '') + ' vec4 fz = projectionMatrix * (mvPosition + vec4(0.0, 0.0, (.10 + .03 * uKn) * hk + hz' + ['', ' - .016 - .045 * hk - .02 * hr', ' - .021 - .045 * hk - .02 * hr'][back] + ', 0.0)); gl_Position.z = fz.z / fz.w * gl_Position.w; }'); };
    // hz: 등이 보일 때 등의 머리는 어깨·등판보다 앞에 그린다. 아래쪽만 앞에 그려 위쪽 가닥이 어깨에 묻히고 어깨뼈 높이에서 선반처럼 튀어나와 보였다
    // 늘어진 머리카락이 등·가슴 속으로 들어가지 않게: 몸통을 골반~목 축을 따라 여섯 토막으로 잰 납작한 기둥으로 보고, 그 속에 든 정점을 겉으로 밀어낸다
    // (옷자락은 조금 앞에 그린다: 깊이 앉으면 바지가 겉옷을 뚫고 나왔다. 윤곽선 껍질은 간략화한 판이라 조금 뒤로 물린다: 천을 뚫고 나와 검은 구멍처럼 보였다)
    const flash = this.flash; const shade = back => sh => { cloth(sh, back); Object.assign(sh.uniforms, { uRim: LOOK.rim, uRimD: LOOK.rimDir, uFl: flash, uEx: this.ex, uFace: { value: opt.face || null }, uHair: { value: opt.hair === undefined ? 1 : opt.hair }, uEdge: this.edge, uDk: { value: opt.dark ? 1 : 0 }, uNight: LOOK.night, uHp: { value: this.headP }, uTie: { value: this.tie }, uHpy: { value: this.headP.y } }); const fc = !!opt.face && !back;
      if (fc) sh.vertexShader = 'attribute vec3 aFace; varying vec3 vFace;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vFace = aFace;');
      sh.vertexShader = 'attribute float aHd; varying vec4 vHr; varying vec3 vHt; varying float vHg; uniform vec3 uHp, uTie;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHr = vec4(position - uHp, aHd); vHg = aCloth.y;').replace('#include <skinning_vertex>', '#include <skinning_vertex>\n { vec3 ht = vHr.xyz - uTie; ht = normalize(mix(ht, vec3(0.0, -1.0, 0.0), smoothstep(-.10, -.20, vHr.y))); ht -= normal * dot(normal, ht); vHt = normalMatrix * (mat3(skinMatrix) * ht); }');
      // 점광원(강기·불빛)은 세 단 명암을 거치지 않게: 붉은 빛이 옷에 경계가 딱딱한 덩어리로 묻던 것
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );', '{ float pn = clamp(dot(geometryNormal, directLight.direction) * .5 + .5, 0.0, 1.0); reflectedLight.directDiffuse += directLight.color * pn * pn * .5 * BRDF_Lambert(material.diffuseColor); }'));
      // 테두리빛: 빛이 오는 쪽 가장자리만 가늘게 밝힌다. 천 색에 비례하므로 어두운 바지·머리에 살색·하늘색 조각이 찍히지 않는다
      if (fc) sh.fragmentShader = 'varying vec3 vFace; uniform sampler2D uFace; uniform vec4 uEx;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
 vec2 fq = clamp(vFace.xy, .004, .996); fq.x /= 4.0; float fz = vFace.z * step(.001, vFace.x) * step(vFace.x, .999) * step(.001, vFace.y) * step(vFace.y, .999); vec2 fdx = dFdx(vFace.xy) * vec2(.25, 1.0), fdy = dFdy(vFace.xy) * vec2(.25, 1.0);
 if (fz > 0.0) { vec4 n0 = textureGrad(uFace, fq + vec2(.75, 0.0), fdx, fdy); diffuseColor.rgb = mix(diffuseColor.rgb, n0.rgb, fz * n0.a); }
 if (fz > 0.0) for (int k = 0; k < 3; k++) { float w = (k == 0 ? uEx.x : k == 1 ? uEx.y : uEx.z) * fz; if (w > .003) { vec4 e = textureGrad(uFace, fq + vec2(float(k) * .25, 0.0), fdx, fdy); diffuseColor.rgb = mix(diffuseColor.rgb, e.rgb, w * e.a); } }`).replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * uEx.w * vFace.z * mix(1.0, .25 + 1.0 * smoothstep(-.15, .7, dot(normal, uRimD)), min(1.0, uEdge));\n#include <opaque_fragment>');
      sh.fragmentShader = 'uniform float uDk;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= 1.0 + 1.5 * uDk * smoothstep(.055, .0, dot(diffuseColor.rgb, vec3(.333)));'); /* 검은 옷은 먹 덩어리로 뭉개지지 않게 가장 어두운 색만 들어 올린다 */
      sh.fragmentShader = 'uniform vec3 uRim, uRimD; uniform vec4 uFl; uniform float uHair, uEdge, uHpy, uNight; uniform vec3 uTie; varying vec4 vHr; varying vec3 vHt; varying float vHg; float hn(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 127.1) * 43758.55), fract(sin((i + 1.0) * 127.1) * 43758.55), f); }\n' + sh.fragmentShader.replace('#include <opaque_fragment>', HAIR_FS + 'float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); float rs = clamp(dot(normal, uRimD) * .8 + .35, 0.0, 1.0); float rl = dot(diffuseColor.rgb, vec3(.3, .59, .11)); outgoingLight += uRim * diffuseColor.rgb * (.25 + .85 * smoothstep(.02, .3, rl)) * smoothstep(.46, .82, fr * rs + fr * fr * .1) * (dot(vNormal, vViewPosition) < 0.0 ? .12 : 1.0); { float pk = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (pk > .98) outgoingLight *= (.98 + (1.0 - exp(-(pk - .98) * 1.6)) * .16) / pk; } { float ry = vHr.y + uHpy, bt = smoothstep(.215, .185, ry) * smoothstep(.10, .03, dot(diffuseColor.rgb, vec3(.3, .59, .11))) * step(uHair, 1.5); if (bt > .003) { float cr = sin(ry * 150.0 + sin(vHr.x * 46.0 + ry * 30.0) * 1.7 + sin(vHr.z * 38.0) * 1.3), sm = 1.0 - smoothstep(.2, .7, fwidth(ry) * 150.0), nl = clamp(normal.y * .55 + dot(normal, uRimD) * .55 + .25, 0.0, 1.0), sole = smoothstep(.024, .018, ry); vec3 hb = .3 + uRim * .7; outgoingLight += bt * hb * (vec3(.020, .019, .022) + vec3(.105, .10, .105) * smoothstep(.35, .95, nl) * (.8 + .35 * cr * sm * smoothstep(.03, .09, ry)) + vec3(.075, .058, .042) * sole); } } if (uFl.w > 1.5) outgoingLight = vec3(0.0); else outgoingLight += uFl.rgb * uFl.w * (diffuseColor.rgb * 1.5 + .06 + fr * fr * .9);\n#include <opaque_fragment>'); }; this.mat.onBeforeCompile = shade(0); this.mat.customProgramCacheKey = () => 'body' + (opt.face ? 1 : 0) + (ink ? 1 : 0) + TK;
    this.mesh = new THREE.SkinnedMesh(g, this.mat); this.mesh.bind(this.skeleton, new THREE.Matrix4()); this.mesh.frustumCulled = false;
    this.root.add(this.mesh);
    // 윤곽선·그림자는 삼각형을 줄인 판으로(정점은 함께 쓴다)
    const sub = q => { if (!q) return g; const h = new THREE.BufferGeometry(); Object.keys(g.attributes).forEach(k => h.setAttribute(k, g.attributes[k])); h.setIndex(new THREE.BufferAttribute(m.idx32 ? arr(Uint32Array, q) : arr(Uint16Array, q), 1)); return h; };
    // 윤곽선: 뒤집은 껍질. 굵기는 화면 픽셀로 일정하고(가까이서 두꺼워지고 멀면 사라지던 것), 색은 그 자리 옷 색을 어둡게 한 것이라 먹으로 딴 듯 자연스럽다
    const om = new THREE.MeshBasicMaterial(ink ? { color: 0x7a1c14, side: THREE.BackSide } : { map: tex, color: 0x2a1f1c, side: THREE.BackSide });
    om.onBeforeCompile = s => { cloth(s, 2); s.uniforms.uPx = LOOK.px; s.uniforms.uLn = LOOK.line; s.vertexShader = 'attribute vec3 aSN; attribute float aHd; uniform vec2 uPx; uniform float uLn;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
        vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        vec3 vn = normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz); vec2 on = normalize((projectionMatrix * vec4(vn, 0.0)).xy / uPx + 1e-5); float wd = uLn * clamp(1.9 / max(.5, -mvPosition.z) + .28, .55, 1.5) * (1.0 - .5 * aHd);
        gl_Position.xy += on * uPx * 2.0 * wd * gl_Position.w;`); };
    om.customProgramCacheKey = () => 'edge' + TK;
    this.outline = new THREE.SkinnedMesh(sub(m.lod && m.lodL), om); this.outline.bind(this.skeleton, new THREE.Matrix4()); this.outline.frustumCulled = false; this.root.add(this.outline);
    // 옷 안쪽(뒷면)은 따로, 조금 뒤에 그린다: 한 번에 양면으로 그리면 안감이 겉감을 뚫고 나와 구멍처럼 보였다.
    // 겉감처럼 앞으로 당기지도 않는다: 두 겹 소매의 안쪽 겹이 겉으로 비쳐 회색 얼룩이 됐다. 윤곽선 껍질은 안감보다 더 뒤에 둔다
    if (!ink) { const im = new THREE.MeshToonMaterial({ map: tex, gradientMap: opt.dark ? GRAD_D : GRAD, side: THREE.BackSide, color: 0xdcd6da }); im.onBeforeCompile = shade(1); im.customProgramCacheKey = () => 'lining' + TK; const q = this.lining = new THREE.SkinnedMesh(this.outline.geometry, im); q.bind(this.skeleton, new THREE.Matrix4()); q.frustumCulled = false; this.root.add(q); }
    // 그림자만 드리우는 판
    const sm = new THREE.SkinnedMesh(sub(m.lod && m.lodS), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); sm.bind(this.skeleton, new THREE.Matrix4()); sm.frustumCulled = false; sm.castShadow = true;
    const dm = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); dm.onBeforeCompile = s => cloth(s); dm.customProgramCacheKey = () => 'cast' + TK; sm.customDepthMaterial = dm; this.caster = sm; this.root.add(sm); this.subs = [this.outline.geometry, sm.geometry].filter(q => q !== g);
    // 잔상: 빠르게 파고들 때 그 순간의 자세를 옅은 색으로 남긴다. 뼈 행렬만 복사해 두고 다시 계산하지 않는다
    this.ghosts = []; this.ghostCol = opt.ghost || 0x9fd8ff; this.ghostGeo = g; this.ghostInv = this.skeleton.boneInverses;
    this.mixer = new THREE.AnimationMixer(this.lean);
    this.actions = {}; this.cur = null; this.bone = Object.fromEntries(bones.map(b => [b.name, b]));
    this.height = m.max[1] - m.min[1];
    // 검: 쥔 주먹 안에 손잡이를 넣는다. 칼날은 엄지 쪽으로 나가고, 손끝 쪽으로 tilt만큼 눕힌다(검을 앞으로 겨누는 쥠새).
    const S = makeSword(opt.sword || {}), sw = S.group, blade = S.blade, len = S.len;
    if (grip) {
      const tilt = opt.tilt !== undefined ? opt.tilt : grip.tilt || TILT, B = grip.t.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(grip.f, Math.sin(tilt)).normalize();
      const Z = B.clone().negate(), Y = grip.f.clone().addScaledVector(B, -grip.f.dot(B)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z);
      sw.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); sw.position.copy(grip.c).addScaledVector(B, grip.tilt ? 0 : .005);
    } else sw.position.set(-0.035, -0.012, 0.0);
    this.sword = sw; this.blade = blade; this.swordLen = len + 0.045; this.grip = grip;
    if (this.bone.RightHand) this.bone.RightHand.add(sw);
    this.locks = opt.locks ? new Locks(this.bone.Head, this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone.Head)], opt.locks) : null; if (this.locks) this.root.add(this.locks.g);   // 묶은 머리에서 흘러내린 가닥과 붉은 끈
    this.tassel = hasSword && S.tassel ? new Tassel(this.root, S.anchor, S.tassel) : null;   // 칼자루 끝 수술
    this.S = S;
    this.tip = new THREE.Vector3(); this.base = new THREE.Vector3();
    this.lf = []; this.trn = 0; this.swing = false; this.gz = 0; this.nk = 0; this.foe = null; this.neck0 = this.bone.Neck ? this.bone.Neck.position.clone() : null; this.hipY = .5; this.aim = 0; this.y = 0; this.kn = 0; this.knT = 0; this.knD = .5; this.nod = 0; this.sq = this.sqV = 0; this.meet = null; this.brT = Math.random() * 6; this.brW = 0;
    // 스프링 상태
    this.x = 0; this.z = 0; this.face = 1; this.kx = 0; this.kv = 0; this.kz = 0; this.kzv = 0; this.tilt = 0; this.tiltV = 0;
  }
  ghost(scene, ttl = 0.3, op = 0.2) {
    let G = this.ghosts.find(q => q.t >= q.ttl);
    if (!G) {
      if (this.ghosts.length >= 7) return;
      const mt = new THREE.MeshBasicMaterial({ color: this.ghostCol, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
      mt.onBeforeCompile = q => { q.vertexShader = 'varying vec3 vGN, vGV;\n' + q.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vGN = normalize(normalMatrix * objectNormal); vGV = -mvPosition.xyz; { vec4 gz = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - .24, 1.0); gl_Position.z = gz.z / gz.w * gl_Position.w; }'); q.fragmentShader = 'varying vec3 vGN, vGV;\n' + q.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= .25 + 2.4 * pow(1.0 - abs(dot(normalize(vGN), normalize(vGV))), 1.6);'); };   // 가장자리만 빛나는 잔상. 깊이만 조금 뒤로 물려 지금 몸 위에는 겹쳐 칠하지 않는다(머리카락에 누런 얼룩이 졌다)
      const sk = new THREE.Skeleton(this.skeleton.bones, this.ghostInv); sk.update = () => {}; sk.computeBoneTexture();
      const me = new THREE.SkinnedMesh(this.outline.geometry, mt); me.bind(sk, new THREE.Matrix4()); me.bindMode = 'detached'; me.frustumCulled = false; me.matrixAutoUpdate = false; me.renderOrder = -1;
      G = { me, sk, t: 1, ttl: 0 }; this.ghosts.push(G); scene.add(me);
    }
    // 뼈 행렬(세계 좌표 × 역묶음)을 그대로 적어 둔다: 그 자리에 남는다
    const a = G.sk.boneMatrices, M = new THREE.Matrix4(); this.skeleton.bones.forEach((b, i) => { M.multiplyMatrices(b.matrixWorld, this.ghostInv[i]); M.toArray(a, i * 16); });
    G.sk.boneTexture.needsUpdate = true; G.t = 0; G.ttl = ttl; G.op = op; G.me.visible = true;
  }
  clearGhosts() { for (const G of this.ghosts) { G.t = G.ttl; G.me.visible = false; } this.trailT = 0; }   // 시간이 거의 멎은 컷에서 잔상이 몸 위에 남아 유령처럼 보이던 것
  // 몸을 감싼 기운: 뒤집은 껍질을 부풀려 몸 둘레에만 불꽃 가장자리가 선다(예전의 납작한 불꽃 판만으로는 몸과 떨어진 두 줄기 기둥처럼 보였다)
  shroud(color, hot, amp = .6) {
    const U = this.shU = { uAmp: { value: amp }, uK: { value: 0 }, uT: { value: 0 }, uHot: { value: new THREE.Color(hot) } }, m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U); const N = 'float hh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }\n';
      s.vertexShader = 'attribute vec3 aSN; uniform float uK, uT; varying vec3 vSP; varying float vRise, vFc, vNr;\n' + N + s.vertexShader.replace('#include <project_vertex>', `vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        float q = vn(transformed * vec3(9.0, 5.0, 9.0) + vec3(20.0, 20.0 - uT * 5.0, 20.0)), q2 = vn(transformed * vec3(21.0, 11.0, 21.0) + vec3(40.0, 40.0 - uT * 9.0, 40.0)); vRise = q;
        transformed += normalize(sn.xyz + 1e-5) * (.004 + .015 * q * q + .006 * q2) * min(uK, 1.4) + vec3(0.0, (.012 + .11 * q * q * q2) * uK, 0.0); vSP = transformed;
        #include <project_vertex>
        vFc = dot(normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz + 1e-5), normalize(mvPosition.xyz)); vNr = smoothstep(.7, 2.2, -mvPosition.z);
        gl_Position.z += .012 * gl_Position.w / max(1.0, -mvPosition.z);`);
      s.fragmentShader = 'uniform float uK, uT, uAmp; uniform vec3 uHot; varying vec3 vSP; varying float vRise, vFc, vNr;\n' + N + s.fragmentShader.replace('#include <opaque_fragment>', 'float n = vn(vSP * vec3(16.0, 7.0, 16.0) + vec3(9.0, 60.0 - uT * 7.0, 9.0)); float al = smoothstep(.25, .75, n + .25) * (1.0 - vRise * .55) * min(uK, 1.3) * smoothstep(.0, .4, vFc) * (1.0 - smoothstep(.45, .85, vFc) * mix(1.0, .82, vNr)) * mix(.35, 1.45, vNr); outgoingLight = mix(uHot, diffuse, smoothstep(.15, .6, vRise)) * al * uAmp; diffuseColor.a = 1.0;\n#include <opaque_fragment>'); };
    const q = this.shell = new THREE.SkinnedMesh(this.outline.geometry, m); q.bind(this.skeleton, new THREE.Matrix4()); q.frustumCulled = false; q.renderOrder = 2; q.visible = false; this.root.add(q); return U;
  }
  setClips(clips) {
    const names = new Set();
    for (const k in clips) { const a = this.mixer.clipAction(clips[k]); a.clampWhenFinished = true; a.setLoop(clips[k].meta.loop === 2 ? THREE.LoopPingPong : clips[k].meta.loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity); this.actions[k] = a; clips[k].tracks.forEach(t => names.add(t.name.split('.')[0])); }
    // 동작이 움직이는 뼈마다: 믹서가 쓴 값(clip), 화면에 낸 값(out), 바로 전 프레임 값(prev), 전환 오프셋(inertial)
    this.chan = [...names].map(n => { const o = n === 'RootDelta' ? this.rootDelta : this.bone[n]; if (!o) return null; const isQ = n !== 'RootDelta';
      return { o, isQ, br: n === 'Spine1' ? 1 : n === 'Spine2' ? .7 : n === 'Head' ? -1.1 : 0, nod: n === 'Neck' ? .5 : n === 'Head' ? .6 : 0, lift: n === 'Neck' ? LIFT_N : n === 'Head' ? LIFT_H : null, lim: n === 'Head' ? 0.9 : n === 'Neck' ? 0.62 : 0, clip: isQ ? o.quaternion.clone() : o.position.clone(), out: isQ ? o.quaternion.clone() : o.position.clone(), pre: isQ ? o.quaternion.clone() : o.position.clone(), prev: isQ ? o.quaternion.clone() : o.position.clone(), ax: new THREE.Vector3(), c: null }; }).filter(Boolean);
    this.it = { t: 0, T: 0 }; this.lastDt = 1 / 60;
  }
  // 동작 바꾸기. 예전에는 crossFade(두 동작을 0.06~0.14초 선형으로 섞기)라 바뀌는 첫 프레임에 칼끝·머리가 튀었다(달리기→베기 칼끝 가속이 평소의 250배).
  // 이제는 관성 전환(inertialization, Bollo 2017 'Gears of War'): 새 동작으로 바로 바꾸되, 바뀌기 직전 자세·속도와의 차이를
  // 5차 다항식으로 T초 동안 0으로 줄인다. 자세도 속도도 이어지고, 섞을 동작을 두 번 계산하지 않는다.
  play(name, fade = 0.15, speed = 1, at = 0) {
    const a = this.actions[name]; if (!a) return null;
    // 낮게 웅크린 자세에서 바뀔 때는 더 천천히 섞는다: 0.2초 만에 섞으면 앉았던 몸이 튀어 오르듯 섰다
    const hy = this.bone.Hips ? this.bone.Hips.matrixWorld.elements[13] / (this.root.scale.x || 1) - this.y : .5, low = Math.max(0, Math.min(1, (this.hipY - .09 - hy) / .16));
    const prevA = this.cur, T = fade > 0 && prevA && this.chan ? Math.max(Math.min(0.42, Math.max(0.1, fade * 1.6)), fade >= .12 ? low * .52 : 0) : 0;
    if (prevA && prevA !== a) prevA.stop();
    a.reset(); a.time = at; a.setEffectiveTimeScale(speed); a.setEffectiveWeight(1); a.play();
    this.cur = a; this.curName = name; this.rmA = null; this.at0 = at; this.hitCap = null;
    if (T && !this.sampling) this.inertialize(a, at, speed, T); else if (this.it) { this.it.T = 0; this.velOK = false; this.velN = 0; }
    return a;
  }
  inertialize(a, at, speed, T) {
    const h = 1 / 60, ch = this.chan, tq = [], tq1 = [];
    const read = dst => ch.forEach((c, i) => { dst[i] = c.isQ ? c.o.quaternion.clone() : c.o.position.clone(); });
    a.time = at; this.mixer.update(0); read(tq);                     // 새 동작의 첫 자세
    a.time = at + h * speed; this.mixer.update(0); read(tq1);       // 한 프레임 뒤(속도)
    a.time = at; this.mixer.update(0);
    const dq = new THREE.Quaternion(), vs = new THREE.Vector3(), vt = new THREE.Vector3(), dt = Math.max(1 / 240, this.lastDt);
    const angVel = (q1, q0, step, out) => { dq.copy(q1).multiply(q0.clone().invert()); if (dq.w < 0) { dq.x = -dq.x; dq.y = -dq.y; dq.z = -dq.z; dq.w = -dq.w; } const s = Math.sqrt(1 - Math.min(1, dq.w * dq.w)), ang = 2 * Math.acos(Math.min(1, dq.w)); return s < 1e-6 ? out.set(0, 0, 0) : out.set(dq.x / s, dq.y / s, dq.z / s).multiplyScalar(ang / step); };
    ch.forEach((c, i) => {
      let x0, v0;
      if (c.isQ) {
        // 오프셋 = 지금 낸 자세(목·머리 들기 전) × 새 자세⁻¹ → 축 u, 각 x0. 속도 = 두 자세의 각속도 차이를 u에 투영
        dq.copy(c.pre).multiply(tq[i].clone().invert()); if (dq.w < 0) { dq.x = -dq.x; dq.y = -dq.y; dq.z = -dq.z; dq.w = -dq.w; }
        const s = Math.sqrt(1 - Math.min(1, dq.w * dq.w)); x0 = 2 * Math.acos(Math.min(1, dq.w));
        if (s < 1e-6 || x0 < 1e-5) { c.c = null; return; }
        c.ax.set(dq.x / s, dq.y / s, dq.z / s);
        angVel(c.pre, c.prev, dt, vs); angVel(tq1[i], tq[i], h, vt); v0 = vs.sub(vt).dot(c.ax);
      } else {
        const d = c.pre.clone().sub(tq[i]); x0 = d.length(); if (x0 < 1e-6) { c.c = null; return; }
        c.ax.copy(d).divideScalar(x0);
        v0 = c.pre.clone().sub(c.prev).divideScalar(dt).sub(tq1[i].clone().sub(tq[i]).divideScalar(h)).dot(c.ax);
      }
      c.c = { x0, v0 };
    });
    // 뼈마다 따로 속도를 맞추면 곡선 모양이 달라져 다리와 몸통이 따로 놀고 발이 떴다(10~14cm).
    // 모든 뼈가 같은 모양으로 줄어들게: 큰 오프셋 위주로 평균한 '정규화 초기 속도' k = Σv0 / Σx0 하나만 쓴다(멀어지는 쪽은 0, 넘치지 않게 −5/T까지)
    let sx = 0, sv = 0; ch.forEach(c => { if (c.c && c.isQ) { sx += c.c.x0; sv += c.c.v0; } });   // 각도(라디안)만: 뿌리 이동(미터)은 섞지 않는다
    const k = this.velOK && sx > 1e-6 ? Math.min(0, Math.max(-5 / T, sv / sx)) : 0;
    const a0n = Math.max(0, (-8 * k * T - 20) / (T * T));
    ch.forEach(c => { if (!c.c) return; const x0 = c.c.x0, v0 = k * x0, a0 = a0n * x0;
      c.c = { x0, v0, a0, T, A: -(a0 * T * T + 6 * v0 * T + 12 * x0) / (2 * T ** 5), B: (3 * a0 * T * T + 16 * v0 * T + 30 * x0) / (2 * T ** 4), C: -(3 * a0 * T * T + 12 * v0 * T + 20 * x0) / (2 * T ** 3) }; });
    this.it.t = 0; this.it.T = T;
  }
  // 믹서는 값이 바뀐 프레임에만 뼈에 쓴다(멈춘 동작·히트스톱에서는 안 씀). 그래서 '믹서가 쓴 값'을 따로 기억하고,
  // 화면에 낼 값 = 전환 오프셋 × 믹서 값 × (목·머리 들기)를 매번 새로 만든다. 덧붙인 회전이 쌓이지 않는다.
  pose(dt) {
    // 검광 길을 미리 잴 때(sampling)는 그 동작 시각에 해당하는 전환 시각(sampleIt)의 오프셋을 얹는다: 전환 중에 그은 검광도 보이는 칼을 따라가게
    if (this.it.T > 0 && !this.sampling) { this.it.t += dt; if (this.it.t >= this.it.T) this.it.T = 0; }   // 시계를 먼저 돌린다: 나중에 돌리면 같은 순간을 다시 계산할 때(검광 재기) 자세가 한 칸 어긋났다
    const it = this.it, smp = this.sampling && this.sampleIt !== undefined, live = it.T > 0 && (!this.sampling || smp), t = smp ? Math.max(0, this.sampleIt) : it.t, qo = this._qo || (this._qo = new THREE.Quaternion());
    // 동작이 끝나 굳은 자세에도 숨이 돈다(등이 오르내린다). 고개 숙임(nod)도 여기서 얹는다
    { const A = this.cur, done = A && (A.paused || (A.getClip().meta.loop === 0 && A.time >= A.getClip().duration - .02)); this.brW += ((done ? 1 : 0) - this.brW) * Math.min(1, dt * 3); this.cw = (this.cw || 0) + ((this.calm || 0) - (this.cw || 0)) * Math.min(1, (this.lt || dt) * 4); this.brT += (this.lt === undefined ? dt : this.lt) * (2.3 + .5 * this.cw); }
    const brA = Math.sin(this.brT) * (.026 * Math.max(this.brW, this.cw || 0) + .022 * (this.cw || 0)), X1 = this._x1 || (this._x1 = new THREE.Vector3(1, 0, 0)), qb = this._qb || (this._qb = new THREE.Quaternion());
    for (const c of this.chan) {
      const o = c.o, cur = c.isQ ? o.quaternion : o.position;
      if (!cur.equals(c.out)) c.clip.copy(cur);                        // 믹서가 새로 쓴 값
      c.prev.copy(c.pre);
      let x = 0;
      if (live && c.c) { const k = c.c; if (t < k.T) x = ((((k.A * t + k.B) * t + k.C) * t + k.a0 / 2) * t + k.v0) * t + k.x0; }
      if (c.isQ) { if (x) { qo.setFromAxisAngle(c.ax, x); c.pre.copy(qo).multiply(c.clip); } else c.pre.copy(c.clip); cur.copy(c.pre);
 if (c.lift) cur.multiply(c.lift); if (c.br && brA || c.nod && this.nod) cur.multiply(qb.setFromAxisAngle(X1, (c.br || 0) * brA + (c.nod || 0) * this.nod));
        if (c.lim) { const w = Math.min(1, Math.abs(cur.w)), ang = 2 * Math.acos(w); if (ang > c.lim) { const to = c.lim + (ang - c.lim) * 0.25, r = Math.sin(to / 2) / (Math.sin(ang / 2) || 1), sg = cur.w < 0 ? -1 : 1; cur.set(cur.x * r * sg, cur.y * r * sg, cur.z * r * sg, Math.cos(to / 2)); } } /* 목·머리가 지나치게 꺾이지 않게 부드럽게 줄인다 */
        }
      else { c.pre.copy(c.clip); if (x) c.pre.addScaledVector(c.ax, x); cur.copy(c.pre); }
      c.out.copy(cur);
    }
    if (dt > 0) { this.lastDt = dt; this.velN = (this.velN || 0) + 1; this.velOK = this.velN >= 2; }
  }
  // 칼이 부러진다(배신 전투): 남는 칼날로 바꾸고, 떨어져 나간 칼끝 조각을 세계 좌표 자리와 함께 돌려준다
  breakSword(frac = 0.48) {
    if (!this.S || !this.S.snap) return null;
    this.root.updateMatrixWorld(true); const M = this.blade.matrixWorld.clone();
    const r = this.S.snap(frac); this.swordLen = r.Lk; this.root.updateMatrixWorld(true);
    return { geo: r.frag, mat: r.mat, matrix: M.multiply(new THREE.Matrix4().makeTranslation(0, 0, r.fragZ)) };
  }
  snap(dir, k = 1) { this.sn = 0; this.snV = 17 * k; this.snD = dir; this.snT = 0; this.twV = dir * 5 * k; }   // 맞은 고개: 몸보다 먼저 꺾였다가 돌아온다
  kick(v) { this.kv += v; } tip_(v) { this.tiltV += v; }
  // 표정: 0 화남(이 악묾) 1 놀람 2 눈감음. sec 동안 짓다가 스르르 푼다
  express(n, sec = .8, w = 1) { if (n !== 2) this.blink = Math.max(this.blink, .9); this.exT.n = n; this.exT.t = sec; this.exT.w = w; }
  update(dt) {
    this.lean.position.y = this.lean.position.z = 0; if (this.kn !== this.knT) this.kn += Math.max(-dt / this.knD, Math.min(dt / this.knD, this.knT - this.kn));
    { const E = this.ex.value, T = this.exT, on = T.t > 0; const lt = this.lt === undefined ? dt : this.lt; T.t -= lt; this.blink -= lt; if (this.blink < -.13) this.blink = 1.6 + Math.random() * 3.4; const bl = this.blink < 0 && !on ? 1 : 0;
      const go = (v, a, k) => v + (a - v) * (1 - Math.exp(-lt * k)); E.x = go(E.x, on && T.n === 0 ? T.w : 0, on ? 22 : 7); E.y = go(E.y, on && T.n === 1 ? T.w : 0, on ? 26 : 6); E.z = go(E.z, Math.max(bl, on && T.n === 2 ? T.w : 0), bl || on ? 34 : 24); }
    this.mixer.update(dt); if (this.hitCap && !this.sampling && this.curName === this.hitCap[0] && this.cur.time > this.hitCap[1]) { this.cur.time = this.hitCap[1]; this.mixer.update(0); }
    // 모션 데이터가 고개를 숙인 채라 얼굴이 가려진다: 목과 머리를 조금 들어 준다. 전환 오프셋과 함께 pose()가 매번 새로 만든다
    if (this.chan) this.pose(dt);
    { const w = 8.5, n = Math.max(1, Math.ceil(dt / .012)), q = dt / n; for (let i = 0; i < n; i++) { this.sqV += (-w * w * this.sq - 2 * w * this.sqV) * q; this.sq += this.sqV * q; } }   // 받아 낸 무게: 무릎이 눌렸다 펴진다
    // 밀림·기울어짐 스프링(임계 감쇠)
    const w = 5.5; this.kv += (-w * w * this.kx - 2 * w * this.kv) * dt; this.kx += this.kv * dt;
    const w2 = 8; this.tiltV += (-w2 * w2 * this.tilt - 2 * w2 * this.tiltV) * dt; this.tilt += this.tiltV * dt;
    if (dt > 0) { const n = Math.max(1, Math.ceil(dt / .012)), q = dt / n; for (let i = 0; i < n; i++) { this.snV += (-81 * (this.sn || 0) - 15 * (this.snV || 0)) * q; this.sn = (this.sn || 0) + this.snV * q; this.twV = (this.twV || 0) + (-64 * (this.tw || 0) - 14 * (this.twV || 0)) * q; this.tw = (this.tw || 0) + this.twV * q; } }
    this.root.position.set(this.x + this.kx, this.y, this.z);
    this.root.rotation.y = (this.face > 0 ? Math.PI / 2 : -Math.PI / 2) + this.aim + this.trn;
    this.lean.rotation.x = -this.tilt - (this.lean0 || 0); if (dt > 0) this.gdU = this.gd || 0; if (this.chan && !(this.kn > .001)) this.lean.position.y = -(this.gdU || 0);   // dt = 0 으로 같은 순간을 다시 셈할 때는 그 프레임에 쓴 값을 쓴다
    this.root.updateMatrixWorld(true);
    if (!this.sampling && this.chan) { if (this.foe) this.open(dt); this.posture(dt); this.headUp(dt); this.ready(dt); this.gaze(dt); this.jolt(); this.neckLim(); if (this.fling) this.flung(); if (this.trem > .001) this.tremble(dt); this.feet(dt); this.sole(dt); if (this.kn > .001) this.kneeling(); if (this.lh > .001) this.restHand(); if (this.meet) this.arm(dt); if (this.locks) this.locks.update(dt > 0 || this.calm ? this.lt || dt : 0, this.windX || 0); }
    if (!this.sampling && dt > 0) {   // 옷자락 용수철: 골반의 세계 좌표를 늦게 따라가는 점과의 차이
      const hp = this.bone.Hips, w = this._hw || (this._hw = new THREE.Vector3()); w.setFromMatrixPosition(hp.matrixWorld);
      if (!this._hl || this._hl.distanceTo(w) > 0.7) { this._hl = w.clone(); this._hv = new THREE.Vector3(); }
      const K = 95, C = 11, n = Math.max(1, Math.ceil(dt / 0.012)), q = dt / n; for (let i = 0; i < n; i++) { this._hv.addScaledVector(w.clone().sub(this._hl), K * q).multiplyScalar(Math.max(0, 1 - C * q)); this._hl.addScaledVector(this._hv, q); }
      const d = this._hl.clone().sub(w).clampLength(0, 0.065); d.y *= 0.5; this.drag.value.copy(d.applyQuaternion(this.root.getWorldQuaternion(new THREE.Quaternion()).invert()).divideScalar(this.root.scale.x || 1)); if (this.kn > .01) this.drag.value.y -= .075 * this.kn;   // 꿇으면 허벅지에 얹힌 앞자락이 판자처럼 뜨지 않고 아래로 처진다
      { const H = this.hipsU, D = H.uDrag2.value, l = this._hl2 || (this._hl2 = w.clone()), hv = this._hv2 || (this._hv2 = new THREE.Vector3()); if (l.distanceTo(w) > .7) { l.copy(w); hv.set(0, 0, 0); } for (let i = 0; i < n; i++) { hv.addScaledVector(w.clone().sub(l), 42 * q).multiplyScalar(Math.max(0, 1 - 6.5 * q)); l.addScaledVector(hv, q); }
        const ri = this.root.getWorldQuaternion(new THREE.Quaternion()).invert(), sc = this.root.scale.x || 1; D.copy(l).sub(w).clampLength(0, .1); D.y *= .5; D.applyQuaternion(ri).divideScalar(sc);
        const M = this._mh || (this._mh = new THREE.Matrix4()); M.copy(this.root.matrixWorld).invert().multiply(hp.matrixWorld); H.uHq.value.setFromMatrixPosition(M); M.multiply(this.skeleton.boneInverses[this.skeleton.bones.indexOf(hp)]); const e = M.elements, L = Math.hypot(e[8], e[10]) || 1, y0 = H.uHr.value.y || 1; H.uHy.value.set(e[10] / L, e[8] / L, this.kn > .01 || this.fling || this.curName === 'roll' || this.down ? 0 : Math.max(0, Math.min(1, (y0 * .8 - H.uHq.value.y) / (y0 * .2))), 0); }
      this.hang(this.lt || dt);
      for (const G of this.ghosts) if (G.t < G.ttl) { G.t += dt; const k = Math.min(1, G.t / G.ttl); G.me.material.opacity = G.op * (1 - k) * (1 - k); G.me.visible = k < 1; }
    }
    if (!this.sampling && (this.pin || this.pin0)) this.pinned();
    if (this.tassel && !this.sampling) this.tassel.update(dt, this.sword.visible && this.root.visible);
    this.tip.set(0, 0, -this.swordLen / 2).applyMatrix4(this.blade.matrixWorld);   // 칼날 모양의 실제 끝
    this.base.set(0, 0, -this.swordLen * 0.02).applyMatrix4(this.blade.matrixWorld);   // 칼날 가운데(닿는 자리는 가운데~끝). 예전에는 이 줄이 위 주석 안에 들어가 (0,0,0) 그대로였다
  }
  // 몸 열기: 동작 데이터는 한쪽만 보고 찍은 것이라, 휘두른 뒤나 막을 때 상대나 카메라에 등을 보이고 섰다.
  // 가슴이 상대 쪽에서 벗어난 각(+ = 카메라 쪽)을 재어 허락한 범위를 넘으면 그만큼 몸 전체를 되돌린다(발은 feet()가 한 걸음 옮긴다). 휘두르는 동안(swing)에는 칼 길이 어긋나지 않게 손대지 않는다
  open(dt) {
    const e = this.bone.Spine2.matrixWorld.elements, l = Math.hypot(e[8], e[10]); if (dt <= 0) return; if (this.dash) this.trn *= Math.exp(-dt * 20); let to = 0;
    if (!this.swing && !this.dash && !this.down && this.curName !== 'roll' && this.curName !== 'hop' && l > .35) { const w = Math.atan2(e[8], e[10]) - this.trn - (this.face > 0 ? Math.PI / 2 : -Math.PI / 2), f = (this.face > 0 ? -1 : 1) * Math.atan2(Math.sin(w), Math.cos(w)), lo = -.42, hi = 1.15, c = f < lo ? lo - f : f > hi ? hi - f : 0; to = (this.face > 0 ? -1 : 1) * Math.max(-1.9, Math.min(1.9, c)); }
    const k = 1 - Math.exp(-dt * (this.swing ? 13 : 9)); this.trn += (to - this.trn) * k; if (Math.abs(this.trn) < 1e-4) this.trn = 0;
  }
  // 자세 세우기: 착지·헛친 자세가 바닥에 엎드린 덩어리처럼 보이거나 상체가 꺾여 얼굴이 사라지던 것. 휘두르는 동안에는 두고, 그 밖에는 골반을 덜 내려앉게 하고(발은 제자리, 무릎만 편다) 등을 세운다
  posture(dt) {
    const B = this.bone, sc = this.root.scale.x || 1, V = THREE.Vector3, P = n => new V().setFromMatrixPosition(B[n].matrixWorld), off = this.swing && !(this.curName === 'broad' && this.cur.time > .68) || this.down || this.kn > .001 || this.nod > .2 || ['fall', 'roll', 'heavy', 'duck'].includes(this.curName);
    this.pw = (this.pw || 0) + ((off ? 0 : 1) - (this.pw || 0)) * (1 - Math.exp(-dt * (off ? 16 : 11))); if (this.pw < .01) return;
    const h = P('Hips'), need = Math.max(0, this.hipY * .74 - (h.y - this.y) / sc) * this.pw;
    if (need > .004) {
      const f0 = ['Left', 'Right'].map(n => P(n + 'Foot')), k0 = ['Left', 'Right'].map(n => P(n + 'Leg')); this.lean.position.y += need; this.lean.updateMatrixWorld(true);
      ['Left', 'Right'].forEach((n, i) => { const a = P(n + 'UpLeg'); if (f0[i].y > this.y + .14 * sc) return; this.leg(B[n + 'UpLeg'], B[n + 'Leg'], B[n + 'Foot'], f0[i], k0[i].sub(a).add(new V(this.face * .2 * sc, 0, 0))); }); this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/);
    }
    const v = P('Neck').sub(P('Hips')).normalize(), an = Math.acos(Math.max(-1, Math.min(1, v.y))), lim = .42; if (an > lim) { const t = new V(0, 1, 0).lerp(v, .5).normalize(), bd = this.curName === 'broad' || this.curName === 'leap', H = new V(v.x, 0, v.z).normalize(), to = lim + (an - lim) * (bd ? .1 : .3); if (bd) H.multiplyScalar(.35).add(new V(this.face * .65, 0, .1)).normalize();   // 뛰어내린 뒤에는 상대 쪽으로만 숙인다(카메라 반대쪽으로 접혀 목 없는 덩어리로 보였다)
      t.set(H.x * Math.sin(to), Math.cos(to), H.z * Math.sin(to)); 
      const hp = P('RightHand'), k0 = P('RightForeArm').sub(P('RightArm')); this.turn(B.Spine, v, t, this.pw);
      if (B.RightHand && this.sword.visible) { const now = P('RightHand'); this.leg(B.RightArm, B.RightForeArm, B.RightHand, hp.lerp(now, .3), k0); }   // 등만 세우고 칼 든 팔은 그대로 앞을 겨눈다(함께 돌면 칼이 하늘로 들려 얼굴을 가렸다)
      this.keep(/^(Spine|RightArm|RightForeArm|RightHand)$/); }
  }
  // 머리가 어깨 뒤로 접혀 사라지는 자세: 휘두르고 난 뒤·착지한 뒤에 윗등과 목이 눕는 각에 한도를 둔다. 상대가 없으면 고개도 앞을 본다
  headUp(dt) {
    const off = this.swing || this.down || this.kn > .001 || this.dash || this.nod > .2 || (HURT.includes(this.curName) || ['duck', 'sink', 'recoil', 'fling'].includes(this.curName)); this.hu = (this.hu || 0) + ((off ? 0 : 1) - (this.hu || 0)) * (1 - Math.exp(-dt * (off ? 18 : 15))); if (this.hu < .01) return;
    const B = this.bone, V = THREE.Vector3, P = n => new V().setFromMatrixPosition(B[n].matrixWorld), up = (n, a, b, lo) => { const d = P(b).sub(P(a)).normalize(); if (d.y >= lo) return false; const h = new V(d.x, 0, d.z), q = Math.sqrt(1 - lo * lo); if (h.lengthSq() < 1e-6) h.set(this.face, 0, 0); h.normalize().multiplyScalar(q).y = lo; this.turn(B[n], d, h, this.hu); return true; };
    const hp = P('RightHand'), k0 = P('RightForeArm').sub(P('RightArm'));
    if (up('Spine1', 'Spine1', 'Neck', .86)) { if (this.sword.visible) this.leg(B.RightArm, B.RightForeArm, B.RightHand, hp.lerp(P('RightHand'), .45), k0); this.keep(/^(Spine1|RightArm|RightForeArm|RightHand)$/); }
    if (up('Neck', 'Neck', 'Head', .84)) this.keep(/^Neck$/);
    if (!this.foe) { const e = B.Head.matrixWorld.elements, f = new V(e[8], 0, e[10]).normalize(), w = new V(this.face, 0, .35).normalize(); if (f.dot(w) < .5) { this.turn(B.Head, f, w, this.hu, .8); this.keep(/^Head$/); } }
  }
  // 맞거나 받은 충격이 몸을 지나간다: 고개가 먼저 꺾이고(sn), 어깨가 비틀린다(tw)
  jolt() {
    const B = this.bone, V = THREE.Vector3, up = new V(0, 1, 0); if (Math.abs(this.tw || 0) > .004) { const f = new V(this.face, 0, 0); this.turn(B.Spine1, f.clone(), f.clone().applyAxisAngle(up, -this.tw * .9), 1, .5); this.keep(/^Spine1$/); }
    if ((this.sn || 0) > .004 && !this.down) { const e = B.Head.matrixWorld.elements, f = new V(e[8], e[9], e[10]).normalize(), w = f.clone().add(new V(this.snD * .55, .34, .3).multiplyScalar(this.sn)).normalize(); this.turn(B.Head, f, w, 1, .75); const u = B.Neck.matrixWorld.elements, h = new V(e[12] - u[12], e[13] - u[13], e[14] - u[14]).normalize(); this.turn(B.Neck, h.clone(), h.clone().add(new V(this.snD * .5 * this.sn, 0, 0)).normalize(), 1, .5); this.keep(/^(Neck|Head)$/); }
  }
  // 받을 채비(rdT = 1: 상대가 칼을 드는 동안): 무릎을 굽혀 골반을 낮추고, 칼은 상대의 칼끝을 느슨하게 좇는다. 닿기 직전까지 선 자세로 굳어 있지 않게
  ready(dt) {
    const off = this.swing || this.down || this.kn > .001 || this.dash || (HURT.includes(this.curName) || this.curName === 'hop'); const gp = this.foe && this.foe.root.visible && !this.foe.down ? Math.abs(this.foe.x + this.foe.kx - this.x - this.kx) : 9, nr = !this.meet && /^idle/.test(this.curName) && gp < 1.7; this.rd = (this.rd || 0) + (((this.rdT || nr) && !off ? 1 : 0) - (this.rd || 0)) * (1 - Math.exp(-dt * (off ? 14 : 7))); if (this.rd < .01 && this.sq < .004) return;
    const B = this.bone, V = THREE.Vector3, sc = this.root.scale.x || 1, P = n => new V().setFromMatrixPosition(B[n].matrixWorld), idle = /^idle|^stand$|^focus$/.test(this.curName);
    // 받는 동작의 앞부분은 천천히 끌려 거의 멈춰 보였다: 상대가 칼을 드는 동안에는 앞뒤로 무게를 옮기고, 가슴과 칼이 상대 칼끝을 한 박자 늦게 좇는다
    const wait = !idle && this.rdT && this.cur && this.cur.time < .3 && /^(parry|guard|side|weave|duck)$/.test(this.curName), G = this.foe; if (G) { const g = this._tp || (this._tp = G.tip.clone()); if (g.distanceTo(G.tip) > 2.5) g.copy(G.tip); g.lerp(G.tip, 1 - Math.exp(-dt * 9)); } this.wt = (this.wt || 0) + ((wait || idle && this.rdT ? 1 : 0) - (this.wt || 0)) * (1 - Math.exp(-dt * 10));
    const f0 = ['Left', 'Right'].map(n => P(n + 'Foot')), k0 = ['Left', 'Right'].map(n => P(n + 'Leg')); const sw = this.wt * .95; this.lean.position.y -= (idle ? .05 : .025) * this.rd + this.sq + sw * (.012 + .012 * Math.sin(this.brT * 11)); this.lean.position.z = -(idle ? .05 : .02) * this.rd - this.sq * .8 + sw * .055 * Math.sin(this.brT * 6.5); this.lean.updateMatrixWorld(true);
    ['Left', 'Right'].forEach((n, i) => { if (f0[i].y > this.y + .14 * sc) return; const a = P(n + 'UpLeg'); this.leg(B[n + 'UpLeg'], B[n + 'Leg'], B[n + 'Foot'], f0[i], k0[i].sub(a).add(new V(this.face * .2 * sc, 0, 0))); }); this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/);
    const F = this.foe; if (F && this.wt > .02 && this._tp && F.sword.visible) {
      const c = P('Spine2'), dy = Math.max(-.5, Math.min(.5, (this._tp.y - c.y) / .9)), dz = Math.max(-.6, Math.min(.6, (this._tp.z - c.z) / .8)); this.turn(B.Spine1, new V(this.face, 0, 0), new V(this.face, dy * .34, dz * .42), this.wt, .24); this.keep(/^Spine1$/);
      if (!idle && !this.meet && this.sword.visible) { const o = P('RightArm'), m = new V(0, 0, -this.swordLen * .3).applyMatrix4(this.blade.matrixWorld), t = this._tp.clone(); t.x = o.x + this.face * Math.max(.3, (t.x - o.x) * this.face); t.y = Math.max(o.y - .32, Math.min(o.y + .3, t.y)); this.turn(B.RightArm, m.sub(o), t.sub(o), .38 * this.wt, .5); this.keep(/^RightArm$/); }
    }
    if (!idle || !F || this.meet || this.rd < .01 || !this.sword.visible || !F.sword.visible) return;
    const o = P('RightArm'), m = new V(0, 0, -this.swordLen * .3).applyMatrix4(this.blade.matrixWorld), t = F.tip.clone(); t.x = o.x + this.face * Math.max(.25, (t.x - o.x) * this.face); t.y = Math.max(o.y - .3, Math.min(o.y + .28, t.y)); this.turn(B.RightArm, m.sub(o), t.sub(o), .5 * this.rd, .75); this.keep(/^RightArm$/);
    // 상대가 칼 길이 안에 있으면 칼끝을 세운다: 겨눈 칼이 상대 배에 꽂힌 채 서 있던 것
    if (gp < 1.7) { const w = P('RightHand'), tp = new V(0, 0, -this.swordLen / 2).applyMatrix4(this.blade.matrixWorld).sub(w), u = Math.min(1, (1.7 - gp) / .45); this.turn(B.RightHand, tp, new V(this.face * (.75 - .35 * u), .35 + .75 * u, .12), this.rd * (.45 + .55 * u), 1.25); this.keep(/^RightHand$/); }
  }
  // 빈손(왼손): 회전베기 뒤 허리 뒤에 붙은 채 굳던 팔을 옆으로 자연스럽게 내린다. lh = 0~1
  restHand() {
    const B = this.bone, V = THREE.Vector3, P = n => new V().setFromMatrixPosition(B[n].matrixWorld), e = B.Spine2.matrixWorld.elements, sd = P('LeftArm').sub(P('RightArm')).setY(0).normalize(), fw = new V(e[8], 0, e[10]).normalize();
    this.turn(B.LeftArm, P('LeftForeArm').sub(P('LeftArm')), new V(0, -1, 0).addScaledVector(sd, .3).addScaledVector(fw, .06), this.lh); this.turn(B.LeftForeArm, P('LeftHand').sub(P('LeftForeArm')), new V(0, -1, 0).addScaledVector(sd, .1).addScaledVector(fw, .42), this.lh); this.keep(/^Left(Arm|ForeArm)$/);
  }
  // 나가떨어지는 몸: 팔다리가 날아가는 반대쪽(fling.d)으로 끌리며 벌어진다. fling = { d: 세계 방향, k: 세기, reach: 빈손을 옆으로 뻗는 정도, leg: 다리를 접는 정도 }
  flung() {
    this.fallT = (this.fallT || 0) + (this.lt || .016); const { d, k } = this.fling, lg = this.fling.leg || 0, rc = +this.fling.reach || 0; if (k < .01) return; const B = this.bone, V = THREE.Vector3, P = n => new V().setFromMatrixPosition(B[n].matrixWorld), sd = P('LeftArm').sub(P('RightArm')).normalize(), T = (x, y, s) => d.clone().multiplyScalar(x).add(new V(0, y, 0)).addScaledVector(sd, s);
    for (const [n, s] of [['Left', 1], ['Right', -1]]) {
      const go = (a, b, t) => this.turn(B[a], P(b).sub(P(a)), t, k); const r = s < 0 ? rc : 0, m = (a, b) => a + (b - a) * r; const w = (this.fling.sway || 0) * .5, wa = w * Math.sin(this.fallT * 5.1 + s * 1.7), wb = w * Math.sin(this.fallT * 5.1 + s * 1.7 - 1.1); go(n + 'Arm', n + 'ForeArm', T(m(.75, .1) + wa * .4, m(.5 - .16 * s, -.1) + wa, m(.55 * s, -1))); go(n + 'ForeArm', n + 'Hand', T(m(.9, .3) + wb * .5, m(.75, .1) + wb * 1.3, m(.12 * s, -.9)));   // reach: 빈손만 위로 뻗고 칼 든 팔은 옆으로 처진다
      const sw = this.fling.sway || 0, u = lg * (s > 0 ? 1 : .6) + sw * .42 * Math.sin(this.fallT * 6.3 + s * 1.3); go(n + 'UpLeg', n + 'Leg', T(1, .12 + .2 * s + u, .2 * s)); go(n + 'Leg', n + 'Foot', T(.75 - Math.abs(u) * .5, -.5 + .3 * s - Math.max(0, u) * .9, .06 * s));   // leg: 다리를 접었다 편다
    }
    this.keep(/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/);
  }
  // 사람 목이 돌아가는 만큼만: 앞의 보정들이 겹쳐도 넘지 않게 마지막에 한 번 더 줄인다
  neckLim() { let hit = false; for (const [n, m] of [['Neck', .95], ['Head', 1.12]]) { const q = this.bone[n].quaternion, an = 2 * Math.acos(Math.min(1, Math.abs(q.w))); if (an > m) { q.slerp(this._q1 || (this._q1 = new THREE.Quaternion()), 1 - m / an); hit = true; } } if (hit) { this.bone.Neck.updateMatrixWorld(true); this.keep(/^(Neck|Head)$/); } }
  // 떨리는 손: 칼을 쥔 팔이 잘게 떤다
  tremble() { const t = this.brT * 9, E = this.bone.RightForeArm, q = this._qt || (this._qt = new THREE.Quaternion()), e = this._et || (this._et = new THREE.Euler()); e.set(Math.sin(t * 2.3) * .03 * this.trem, Math.sin(t * 3.1 + 1) * .035 * this.trem, Math.sin(t * 2.7 + 2) * .03 * this.trem); E.quaternion.multiply(q.setFromEuler(e)); E.updateMatrixWorld(true); this.keep(/^RightForeArm$/); }
  // 시선: 고개를 상대의 얼굴 쪽으로 돌리고, 몸이 앞으로 쏠리면 목을 빼 얼굴이 어깨에 파묻히지 않게 한다
  gaze(dt) {
    const N = this.bone.Neck, H = this.bone.Head, F = this.foe, V = THREE.Vector3; if (!N || !H) return;
    const hurt = HURT.includes(this.curName), want = this.lookZ ? 1 : this.nod > .2 || this.kn > .3 || this.noGaze ? 0 : hurt ? .15 : 1; this.gz += (want - this.gz) * (1 - Math.exp(-dt * (hurt ? 20 : 7)));
    const he = H.matrixWorld.elements, sy = (this.bone.LeftArm.matrixWorld.elements[13] + this.bone.RightArm.matrixWorld.elements[13]) / 2, sc = this.root.scale.x || 1, sunk = Math.max(0, Math.min(1, (.075 - (he[13] - sy) / sc) / .045)); this.nk += (sunk - this.nk) * (1 - Math.exp(-dt * 10));
    N.position.copy(this.neck0).multiplyScalar(1 + .3 * this.nk); N.updateMatrixWorld(true);
    if (this.gz < .01) return;
    const p = new V().setFromMatrixPosition(H.matrixWorld), d = new V(); if (F && F.root.visible && !this.away) { d.setFromMatrixPosition(F.bone.Head.matrixWorld).sub(p); if (d.x * this.face < .05) d.set(this.face, 0, 0); } else d.set(this.face, 0, 0);
    if (d.lengthSq() < 1e-4) return; d.normalize(); d.z += .16 + (this.lookZ || 0); /* lookZ: 고개를 화면 쪽으로 돌린다(얼굴 구도에서) */ d.y = Math.max(-.32, Math.min(.3, d.y)) + .02; d.normalize();
    // 긴 머리는 고개가 가슴에서 40도 넘게 돌면 목덜미에서 꼬여 등 위에 덩어리로 접힌다: 몸이 돌아선 순간에는 덜 돌아본다
    if (this.torso.on) { const c = new V().setFromMatrixColumn(this.bone.Spine2.matrixWorld, 2); c.y = d.y; c.normalize(); const q = c.angleTo(d), m = .7; if (q > m) { const s = Math.sin(q); d.multiplyScalar(Math.sin(m) / s).addScaledVector(c, Math.sin(q - m) / s).normalize(); } }
    const fw = () => new V().setFromMatrixColumn(H.matrixWorld, 2).normalize(), a = fw().angleTo(d); if (a > 2.3) return;   // 완전히 돌아선 동안(회전베기)에는 억지로 꺾지 않는다
    const k = this.gz * (1 - Math.max(0, (a - 1.5) / .8)), lim = 1.05;
    this.turn(N, fw(), d.clone(), k * .45, lim * .5); this.turn(H, fw(), d.clone(), k * .9, lim * .75);
    const f = fw(), u = new V().setFromMatrixColumn(H.matrixWorld, 1), t = new V(0, 1, 0).addScaledVector(f, -f.y), uu = u.addScaledVector(f, -u.dot(f)); if (t.lengthSq() > .05 && uu.lengthSq() > .05) this.turn(H, uu, t, k * .6, .6);   // 고개가 옆으로 눕지 않게
    this.keep(/^(Neck|Head)$/);
  }
  // 매달린 천(머리카락·망토·넓은 소매): 매단 뼈의 움직임을 진자처럼 늦게 따라간다.
  // 셰이더에 넘기는 값 = 지금 늘어질 방향 − 뼈가 돌려놓은 묶인 자세의 아래쪽(인물 좌표). 정점마다 매달린 길이를 곱해 더한다
  hang(dt) {
    const [hb, sb] = this.clothBones, V = THREE.Vector3; if (!hb && !sb) return;
    const J = this._hj || (this._hj = [[hb, 'a', .1, .78], [this.torso.on && 'Spine2', 'b', .1, .78], [sb && 'Left' + sb, 'l', .13, .82], [sb && 'Right' + sb, 'r', .13, .82]].filter(q => q[0] && this.bone[q[0]]).map(([n, u, L, k]) => ({ b: this.bone[n], u, L, k, d: new V(0, -1, 0), v: new V(), p: null, pv: new V(), q0: this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone[n])] })));
    const rq = this.root.getWorldQuaternion(this._rq || (this._rq = new THREE.Quaternion())).invert(), w = this._w1 || (this._w1 = new V()), a = this._w2 || (this._w2 = new V()), t = this._w3 || (this._w3 = new V()), M = this._m1 || (this._m1 = new THREE.Matrix4());
    for (const j of J) {
      w.setFromMatrixPosition(j.b.matrixWorld); if (!j.p || j.p.distanceTo(w) > .6) { j.p = w.clone(); j.pv.set(0, 0, 0); }
      a.copy(w).sub(j.p).divideScalar(Math.max(dt, 1 / 240)).clampLength(0, 9); j.p.copy(w); j.pv.lerp(a, .6);
      // 목표 방향 = 중력 − 속도(빠를수록 뒤로 눕는다) + 바람
      t.set(0, -1, 0).addScaledVector(j.pv, j.u < 'c' ? -.24 : -.42); t.x += (this.windX || 0) * .5; { const h = Math.hypot(t.x, t.z), mx = j.u < 'c' ? 1.5 : 3; if (h > mx) { t.x *= mx / h; t.z *= mx / h; } if (t.y > -.2) t.y = -.2; } t.normalize(); const K = 130, C = 11, n = Math.max(1, Math.ceil(dt / .01)), q = dt / n;
      for (let i = 0; i < n; i++) { j.v.addScaledVector(a.copy(t).sub(j.d), K * q).multiplyScalar(Math.max(0, 1 - C * q)); j.d.addScaledVector(j.v, q); if (j.d.lengthSq() > 1e-6) j.d.normalize(); }
      a.set(0, -1, 0).transformDirection(M.multiplyMatrices(j.b.matrixWorld, j.q0));   // 뼈가 돌려놓은 '아래'
      t.copy(j.d).sub(a).multiplyScalar(j.k * (j.u < 'c' ? 1 : 1 - .85 * this.kn));   // 무릎 꿇고 팔을 뒤로 짚으면 소매 끝이 조각조각 튀어나왔다
      this.hangU[j.u].value.copy(t.applyQuaternion(rq));
    }
    this.uKn.value = this.kn; const T = this.torso; if (T.on) { const B = this.bone, inv = M.copy(this.root.matrixWorld).invert(); T.uT0.value.setFromMatrixPosition(B.Hips.matrixWorld).applyMatrix4(inv); T.uT1.value.setFromMatrixPosition(B.Neck.matrixWorld).applyMatrix4(inv);
      const bk = T.uBk.value.set(0, 0, -1).transformDirection((this._m2 || (this._m2 = new THREE.Matrix4())).multiplyMatrices(B.Spine2.matrixWorld, T.ib)).transformDirection(inv), ax = a.copy(T.uT1.value).sub(T.uT0.value).normalize(); bk.addScaledVector(ax, -bk.dot(ax)).normalize();
      const hd = (this._hd || (this._hd = new THREE.Vector3())).set(0, 0, -1).transformDirection(this._m2.multiplyMatrices(B.Head.matrixWorld, T.ih)).transformDirection(inv); hd.addScaledVector(ax, -hd.dot(ax)).normalize(); T.uTw.value = .6 * Math.max(0, Math.min(1, (Math.acos(Math.max(-1, Math.min(1, hd.dot(bk)))) - .45) / .75)); }
  }
  // 발 고정: 디딘 발은 바닥의 그 자리에 붙들어 두고(다리를 두 마디 역운동학으로 맞춘다), 몸이 너무 멀어지면 짧게 들어 새 자리로 옮긴다.
  // 동작이 바뀌는 순간(전환)과 걸음 폭을 맞출 때 발이 바닥을 미끄러지던 것이 한 걸음으로 바뀐다
  // 두 마디(위팔·아래팔이 아니라 허벅지·정강이) IK: 뼈 U-K-F 를 목표 t 로, 무릎은 pole 쪽으로
  leg(U, K, F, t, pole) {
    const V = THREE.Vector3, Q = THREE.Quaternion, a = new V().setFromMatrixPosition(U.matrixWorld), b = new V().setFromMatrixPosition(K.matrixWorld), c = new V().setFromMatrixPosition(F.matrixWorld), W = F.getWorldQuaternion(new Q());
    const l1 = a.distanceTo(b), l2 = b.distanceTo(c), d = t.clone().sub(a), D = Math.min(d.length(), (l1 + l2) * .998); d.normalize(); t = a.clone().addScaledVector(d, D);
    const p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), cA = Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D || 1))), nb = a.clone().addScaledVector(d, l1 * cA).addScaledVector(p, l1 * Math.sqrt(1 - cA * cA));
    this.turn(U, b.sub(a), nb.sub(a)); b.setFromMatrixPosition(K.matrixWorld); c.setFromMatrixPosition(F.matrixWorld); this.turn(K, c.sub(b), t.sub(b)); F.quaternion.copy(K.getWorldQuaternion(new Q()).invert().multiply(W)); F.updateMatrixWorld(true);
  }
  turn(bone, from, to, k = 1, lim = 9) {   // 세계 좌표에서 from 방향이 to 를 보게 뼈를 돌린다(k = 섞는 정도, lim = 최대 각)
    const Q = THREE.Quaternion, r = new Q().setFromUnitVectors(from.normalize(), to.normalize()), an = 2 * Math.acos(Math.min(1, Math.abs(r.w))); k *= Math.min(1, lim / (an || 1)); if (k < 1) r.slerp(new Q(), 1 - k);
    const P = bone.parent.getWorldQuaternion(new Q()); bone.quaternion.premultiply(P).premultiply(r).premultiply(P.invert()); bone.updateMatrixWorld(true);
  }
  // 칼만 남기고 몸을 감춘다(칼 접사)
  bare(on) { this.root.traverse(m => { if (!m.isSkinnedMesh) return; if (on && m._v === undefined) { m._v = m.visible; m.visible = false; } else if (!on && m._v !== undefined) { m.visible = m._v; delete m._v; } }); }
  // 칼만 크게 비추는 컷에서 칼을 손과 상관없이 놓는다. pin = { at(): [지나갈 점, 칼끝 방향, 앞면이 볼 쪽], z: 칼날에서 그 점의 자리 }. 풀면 손으로 돌아간다
  pinned() {
    const W = this.sword, M4 = THREE.Matrix4, V = THREE.Vector3; if (!this.pin0) this.pin0 = [W.position.clone(), W.quaternion.clone(), W.scale.clone()];
    W.position.copy(this.pin0[0]); W.quaternion.copy(this.pin0[1]); W.scale.copy(this.pin0[2]); W.updateMatrixWorld(true); if (!this.pin) { this.pin0 = null; return; }
    const [p, d, n] = this.pin.at(), z = d.clone().normalize().negate(), x = n.clone().addScaledVector(z, -n.dot(z)).normalize(), y = new V().crossVectors(z, x), s = new V().setFromMatrixScale(this.blade.matrixWorld);
    const R = new M4().makeBasis(x, y, z).scale(s).setPosition(p.clone().addScaledVector(z, -this.pin.z * s.z)), rel = W.matrixWorld.clone().invert().multiply(this.blade.matrixWorld);
    W.parent.matrixWorld.clone().invert().multiply(R).multiply(rel.invert()).decompose(W.position, W.quaternion, W.scale); W.updateMatrixWorld(true);
  }
  keep(re) { for (const x of this.chan) if (x.isQ && re.test(x.o.name)) x.out.copy(x.o.quaternion); }   // 고친 자세를 '믹서가 새로 쓴 값'으로 오해하지 않게
  // 한쪽 무릎을 꿇는다: 골반을 허벅지 길이만큼 낮추고, 앞발은 딛고 뒷무릎은 바닥에 댄다. 무릎 꿇는 동작 데이터가 없어 IK 로 만든다
  kneel(k = 1, d = .5) { this.knT = k; this.knD = d; }
  kneeling() {
    const V = THREE.Vector3, sc = this.root.scale.x, e = this.kn * this.kn * (3 - 2 * this.kn), B = this.bone, P = n => new V().setFromMatrixPosition(B[n].matrixWorld), ry = this.root.rotation.y, fw = new V(Math.sin(ry), 0, Math.cos(ry)), up = new V(0, 1, 0), dot = n => P(n + 'Foot').sub(P('Hips')).dot(fw);
    const front = this.knF || (this.knF = dot('Left') > dot('Right') ? 'Left' : 'Right'), back = front === 'Left' ? 'Right' : 'Left', l1 = P('LeftUpLeg').distanceTo(P('LeftLeg')), l2 = P('LeftLeg').distanceTo(P('LeftFoot'));
    const f0 = {}; for (const n of ['Left', 'Right']) f0[n] = P(n + 'Foot'); const y0 = Math.min(P('LeftUpLeg').y, P('RightUpLeg').y);
    this.lean.position.y = Math.min(0, (l1 * .99 + .035 * sc + this.y - y0) * e) / sc; this.lean.updateMatrixWorld(true);
    for (const n of [front, back]) {
      const U = B[n + 'UpLeg'], K = B[n + 'Leg'], F = B[n + 'Foot'], a = P(n + 'UpLeg'), k0 = P(n + 'Leg').sub(a).normalize(), t = n === front ? a.clone().addScaledVector(fw, l1 * .86).setY(this.y + .05 * sc) : a.clone().addScaledVector(fw, -l2 * .82).setY(this.y + .045 * sc);
      const pole = k0.lerp(n === front ? fw.clone().addScaledVector(up, .5) : fw.clone().addScaledVector(up, -.9), e); this.leg(U, K, F, f0[n].lerp(t, e), pole);
      if (n === back) this.turn(F, fw.clone(), fw.clone().multiplyScalar(.25).addScaledVector(up, -1), e * .9);
    }
    this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/);
  }
  // 칼을 맞댄다: 막는 사람의 팔을 조금 돌려 칼날이 정말로 상대 칼날에 닿게 한다. m = { at(): [상대 칼날의 두 끝] 또는 점, a: 다가가는 시간, b: 푸는 시간, tip: 칼끝으로, hold }
  arm(dt) {
    const m = this.meet, V = THREE.Vector3; m.t = (m.t || 0) + dt; const k = m.t < m.a ? m.t / m.a : m.hold ? 1 : 1 - (m.t - m.a) / m.b; if (k <= 0) { if (m.t > 0) this.meet = null; return; } const w = k * k * (3 - 2 * k), S = this.bone.RightArm, E = this.bone.RightForeArm; if (!S || !this.sword.visible) return;
    const seg = () => [new V(0, 0, this.swordLen * .3).applyMatrix4(this.blade.matrixWorld), new V(0, 0, -this.swordLen / 2).applyMatrix4(this.blade.matrixWorld)], T = m.at(); if (!T) return;
    for (let i = 0; i < 3; i++) {
      const [c, d] = seg(); let p, q;
      if (T.isVector3) { p = T.clone(); q = m.tip ? d : c.clone().lerp(d, .6); } else { let bd = 9; for (let s = 0; s <= 12; s++) { const u = T[0].clone().lerp(T[1], s / 12), v = d.clone().sub(c), z = c.clone().addScaledVector(v, Math.max(0, Math.min(1, u.clone().sub(c).dot(v) / (v.lengthSq() || 1)))), D = u.distanceTo(z) + Math.abs(s / 12 - .55) * .05; if (D < bd) { bd = D; p = u; q = z; } } }
      const J = i === 1 ? E : S, o = new V().setFromMatrixPosition(J.matrixWorld); this.turn(J, q.clone().sub(o), p.clone().sub(o), w, m.lim || .5);
    }
    this.keep(/^Right(Arm|ForeArm)$/);
  }
  feet(dt) {
    const V = THREE.Vector3, Q = THREE.Quaternion, sc = this.root.scale.x || 1, S = this._ft || (this._ft = [0, 1].map(() => ({ on: false, L: new V(), o: new V(), t: 1 })));
    const off = this.down || this.fling || this.kn > 0 || ['fall', 'roll', 'leap', 'stagger', 'broad'].includes(this.curName), rx = this.root.position.x; if (this._rx !== undefined && Math.abs(rx - this._rx) > 0.4) S.forEach(q => { q.on = false; q.t = 1; }); this._rx = rx;
    const T = this._fv || (this._fv = Array.from({ length: 8 }, () => new V())), pq = this._fq || (this._fq = Array.from({ length: 4 }, () => new Q()));
    ['Left', 'Right'].forEach((n, i) => {
      const U = this.bone[n + 'UpLeg'], K = this.bone[n + 'Leg'], F = this.bone[n + 'Foot'], q = S[i]; if (!U || !K || !F) return;
      const [a, b, c, t, d, pole, nb, tmp] = T; a.setFromMatrixPosition(U.matrixWorld); b.setFromMatrixPosition(K.matrixWorld); c.setFromMatrixPosition(F.matrixWorld);
      if (q.h === undefined || c.y < q.h) q.h = Math.max(0.02 * sc, c.y);                       // 이 인물의 발목이 가장 낮을 때 높이
      const low = c.y < q.h + 0.045 * sc, far = Math.hypot(c.x - q.L.x, c.z - q.L.z);
      if (off) { q.on = false; q.t = 1; return; }
      if (q.on && (c.y > q.h + 0.075 * sc || far > 0.15 * sc)) { q.on = false; q.t = 0; q.o.set(q.L.x - c.x, 0, q.L.z - c.z); q.lift = c.y > q.h + 0.05 * sc ? 0 : Math.min(0.06, far * 0.35) * sc; }
      if (!q.on && q.t < 1) q.t = Math.min(1, q.t + dt / 0.17);
      if (!q.on && q.t >= 1 && low) { q.on = true; q.L.copy(c); }
      if (q.on) t.set(q.L.x, c.y, q.L.z); else if (q.t < 1) { const u = q.t, e = 1 - u * u * u * (10 - 15 * u + 6 * u * u); t.copy(c).addScaledVector(q.o, e); t.y += Math.sin(Math.PI * u) * (q.lift || 0); } else return;
      if (t.distanceToSquared(c) < 1e-7) return;
      const l1 = a.distanceTo(b), l2 = b.distanceTo(c); d.copy(t).sub(a); let D = d.length(); const mx = (l1 + l2) * 0.998; d.divideScalar(D || 1); if (D > mx) { D = mx; t.copy(a).addScaledVector(d, D); }
      pole.copy(b).sub(a); pole.addScaledVector(d, -pole.dot(d)); if (pole.lengthSq() < 1e-8) return; pole.normalize();
      const cA = Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D || 1))); nb.copy(a).addScaledVector(d, l1 * cA).addScaledVector(pole, l1 * Math.sqrt(1 - cA * cA));
      const [r, P, W, R2] = pq; F.getWorldQuaternion(W);
      const turn = (bone, from, to) => { r.setFromUnitVectors(from.normalize(), to.normalize()); bone.parent.getWorldQuaternion(P); bone.quaternion.premultiply(P).premultiply(r).premultiply(P.invert()); bone.updateMatrixWorld(true); };
      turn(U, tmp.copy(b).sub(a), d.copy(nb).sub(a)); b.setFromMatrixPosition(K.matrixWorld); c.setFromMatrixPosition(F.matrixWorld);
      turn(K, tmp.copy(c).sub(b), d.copy(t).sub(b)); K.getWorldQuaternion(R2); F.quaternion.copy(R2.invert().multiply(W)); F.updateMatrixWorld(true);
      if (!this._lc) this._lc = this.chan.filter(x => /^(Left|Right)(UpLeg|Leg|Foot)$/.test(x.o.name)); for (const x of this._lc) x.out.copy(x.o.quaternion);   // 고친 자세를 '믹서가 새로 쓴 값'으로 오해하지 않게
    });
  }
  // 발바닥: 무게를 실은 발이 발끝으로 서 있으면 발끝을 그대로 두고 뒤꿈치를 내린다(뒷발은 절반만). 두 발이 다 떠 있으면 그만큼 골반을 낮춘다.
  // 모션 자료가 무릎을 굽힌 채 까치발로 옮겨 다녀 몸이 가벼워 보였다
  sole(dt) {
    const V = THREE.Vector3, sc = this.root.scale.x || 1, B = this.bone, I = this._sl || (this._sl = ['Left', 'Right'].map(n => { const at = k => new V().setFromMatrixPosition(this.skeleton.boneInverses[this.skeleton.bones.indexOf(B[n + k])].clone().invert()), a = at('Foot'), t = at('ToeBase'); return { n, ay: a.y, ty: t.y, p: Math.atan2(a.y - t.y, Math.hypot(t.x - a.x, t.z - a.z)), k: 0 }; }));
    const off = this.down || this.fling || this.kn > .001 || this.y > .02 || ['fall', 'roll', 'leap', 'spin', 'broad'].includes(this.curName), P = n => new V().setFromMatrixPosition(B[n].matrixWorld), hip = P('Hips'), D = I.map(q => { const a = P(q.n + 'Foot'), t = P(q.n + 'ToeBase'); return { a, t, h: Math.hypot(a.x - hip.x, a.z - hip.z), gap: Math.min(t.y - q.ty * sc, a.y - q.ay * sc) }; });
    I.forEach((q, i) => {
      const { a, t, h } = D[i], hz = Math.hypot(t.x - a.x, t.z - a.z), ex = Math.atan2(a.y - t.y, hz) - q.p, near = h <= D[1 - i].h + .04 * sc, sp = q.last && dt > 0 ? Math.hypot(t.x - q.last.x, t.z - q.last.z) / dt : 0; q.last = t.clone();
      const w = off || ex < .08 || D[i].gap > .05 * sc || sp > 1.6 * sc ? 0 : near ? .92 : .5; q.k += (w - q.k) * (1 - Math.exp(-dt * (w > q.k ? 13 : 9))); if (q.k < .02 || ex < .02) return;
      const U = B[q.n + 'UpLeg'], K = B[q.n + 'Leg'], F = B[q.n + 'Foot'], v = a.clone().sub(t), l = v.length(), g = q.p + ex * (1 - q.k), na = new V(v.x / hz, 0, v.z / hz).multiplyScalar(l * Math.cos(g)).setY(l * Math.sin(g)).add(t), u = P(q.n + 'UpLeg'), k0 = P(q.n + 'Leg').sub(u);
      this.leg(U, K, F, na, k0); const a2 = P(q.n + 'Foot'), t2 = P(q.n + 'ToeBase'); this.turn(F, t2.sub(a2), t.clone().sub(na));
    });
    const gap = Math.min(...I.map((q, i) => Math.min(P(q.n + 'ToeBase').y - q.ty * sc, P(q.n + 'Foot').y - q.ay * sc))) + (this.gd || 0) * sc, want = off || gap > .11 * sc ? 0 : Math.max(0, Math.min(.065, gap / sc)); this.gd = (this.gd || 0) + (want - (this.gd || 0)) * (1 - Math.exp(-dt * (want ? 24 : 12)));
    if (!this._lc) this._lc = this.chan.filter(x => /^(Left|Right)(UpLeg|Leg|Foot)$/.test(x.o.name)); for (const x of this._lc) x.out.copy(x.o.quaternion);
  }
  dispose() { (this.subs || []).forEach(q => q.dispose()); if (this.shell) this.shell.material.dispose(); if (this.lining) this.lining.material.dispose(); this.ghosts.forEach(G => { G.me.removeFromParent(); G.me.material.dispose(); G.sk.dispose(); }); this.mesh.geometry.dispose(); this.mat.dispose(); if (this.mat.map) this.mat.map.dispose(); }
}
