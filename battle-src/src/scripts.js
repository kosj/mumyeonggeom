// 전투별 안무. b = Battle, a = 무진, e = 상대. 조작은 없다: 숨 한 번(breath)은 화면이 느려지는 박자로만 쓰고, 고민은 자막으로 흘린다.
// 이름난 초식은 저마다 다른 그림을 가진다: 청풍불진 = 바람 띠와 잎, 백홍관일 = 하늘을 꿰는 금빛 창, 낙매무성 = 지나간 뒤 늦게 터지는 꽃잎,
// 패천강기 = 땅에서 솟는 붉은 기둥, 설리무명 = 멎은 눈과 수묵 화면
import * as THREE from 'three';
import { TILE } from './fx.js';
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), X = f => f.x + f.kx, R = Math.random;
const GOLD = 0xffc45a, RED = 0xff4a2a, SKY = 0x9fe0ff, ROSE = 0xffb6c8;

// ---- 초식마다의 그림
const wind = (b, a, e, o = {}) => {   // 청풍불진: 휘두른 뒤로 바람이 감겨 나가고 잎이 쓸려 간다
  const x0 = X(a) + a.face * .06, x1 = (e ? X(e) : X(a)) + a.face * (o.far || 1.6), leaf = b.arena.fx === 'petal' ? TILE.petal : b.arena.fx === 'fly' ? TILE.bamboo : TILE.maple, col = { [TILE.petal]: [1, .76, .84, 1], [TILE.bamboo]: [.42, .66, .46, 1], [TILE.maple]: [.95, .48, .16, 1] }[leaf];
  b.flows.wind(x0, x1, o.y || .5, SKY, { n: 4, r: .4, w: .12, turns: 1.15, ttl: .85 }); b.stage.gust += a.face * 1.6;
  b.petals(V((x0 + x1) / 2, .4), 44, { tile: leaf, color: col, r: .9, v: 1.1, dx: a.face * 2.6, size: .062, ttl: 1.9, grav: .7, drag: 1.1 });
};
// 백홍관일: 칼끝에서 금빛 창이 뻗는다. how = false 꿰뚫는다 | 'side' 비켜난 사람 등 뒤 허리 아래로 빗나가 바닥을 뚫는다 | 'over' 구른 사람 위로 지나간다 | 'up' 막은 칼날을 타고 하늘로 튕겨 오른다
const lance = (b, e, a, how = false) => {
  const f = e.face, y = Math.max(.42, Math.min(how ? .86 : .6, e.tip.y)), p0 = V(X(e) + f * .3, y, 0), miss = how === 'side' || how === 'over'; let p1 = V(X(e) + f * 3.6, y - .04, 0);
  const h = new THREE.Vector3().setFromMatrixPosition(e.bone.RightHand.matrixWorld), dv = e.tip.clone().sub(h).normalize();
  if (miss) { if (dv.x * f < .7) dv.set(f * .9, dv.y * .5, dv.z * .5).normalize(); p0.copy(h).addScaledVector(dv, .3); let L = how === 'side' ? 2.6 : 4; if (dv.y < -.02) L = Math.min(L, (p0.y - .02) / -dv.y); p1 = p0.clone().addScaledVector(dv, L); }   // 빛은 칼날이 가리키는 쪽으로 뻗는다(칼은 하늘을 보는데 빛만 옆으로 가로지르던 것)
  else if (how === 'up') { p0.copy(h).addScaledVector(dv, .16); p1 = h.clone().addScaledVector(dv, 5); b.camT.ty += .2; }
  if (!how) { const c = a.bone.Spine2 ? a.bone.Spine2.matrixWorld.elements[13] - .02 : .66; p0.set(X(a) + f * .1, c, -.02); p1 = V(X(a) + f * 2.5, c + .1, -.3); b.bursts.add('flare', V(X(a) - f * .06, c, .1), { s0: .1, s1: .3, ttl: .18, color: GOLD, glow: 1.5, front: true }); }   // 칼끝이 닿은 가슴에서 들어가 등 뒤로 뻗는다(예전에는 두 사람 사이를 지나며 맞은 사람의 얼굴을 덮었다)
  b.flows.lance(p0, p1, GOLD, { w: miss ? .19 : how === 'up' ? .2 : how ? .3 : .14, ttl: miss ? .3 : how ? .5 : .36 }); if (how === 'up') { b.parts.burst(p0, 18, { speed: 2.6, color: [1, .8, .42, 1], size: .022, ttl: .5, grav: 1.4, drag: 1.4, up: 1.6, tile: TILE.spark, stretch: .09, add: 1, glow: 4 }); }
  if (how === 'side') { const q = V(X(a) - f * .05, .56, .1), c = a.conf.model === 'mj' ? [.16, .24, .42, 1] : [.9, .9, .92, 1]; b.parts.burst(q, 12, { speed: 1.5, color: c, size: .03, ttl: .9, grav: 1.1, drag: 1.6, up: .8, tile: TILE.shard, spin: 9, jit: .06 }); b.dust({ x: p1.x, kx: 0, z: p1.z }, 6); }   // 소매 끝이 잘려 날린다: 아슬아슬하게 비켜났다는 표시
  if (how !== 'up' && e.cur) { const A = e.cur, s = A.getEffectiveTimeScale(); A.setEffectiveTimeScale(s * .06); b.after(.2, () => { if (e.cur === A && !A.paused) A.setEffectiveTimeScale(s); }); }   // 빛이 나가는 동안 뻗은 칼을 붙든다
  b.sfx('qi'); b.shock(p0, .022); b.stage.light(p0, [1, .72, .3], miss ? 1.3 : 2.4); b.pl.position.set(X(a), .8, .4); b.pl.color.set(GOLD); b.pl.intensity = miss ? .8 : 2.2;
  const d = p1.clone().sub(p0), L = d.length() || 1; for (let i = 0; i < 26; i++) { const u = R(), q = p0.clone().addScaledVector(d, u); b.parts.spawn([q.x, q.y + (R() - .5) * .18, q.z + (R() - .5) * .26], [d.x / L * (2 + R() * 3), d.y / L * 3 + (R() - .5) * .8, 0], [1, .8, .42, 1], .02, .5, 0, 1.6, 0, { tile: TILE.spark, stretch: .09, add: 1, glow: 4 }); }
};
const crush = (b, f, n = 4, dir) => {   // 패천강기: 내리친 자리에서 바닥이 갈라지며 기둥이 줄지어 솟는다. 큰 기둥은 필살(n>4)에만, 보통 칼질에는 낮은 불길과 눈보라
  const d = dir || f.face, tall = n > 4, w = b.fighters.find(q => q !== f), wx = w ? X(w) : 9; let x = f.tip.x; if (!tall && Math.abs(x - wx) < .78) x = wx - d * .78;   // 피했는데 맞은 것처럼 다리에 불길이 겹치던 것: 칼이 떨어진 쪽, 피한 사람 앞에서 솟는다
  b.crack(x, 0, 2); b.shake(.08); b.sfx('thud'); if (n > 2) b.sfx('qi'); b.bursts.add('ring', V(x, .012), { s0: .4, s1: 4.2, ttl: .6, color: RED, a: .85, glow: 1.4 });
  n = Math.min(3, Math.ceil(n * .7)); b.pl.position.set(x + d * .4, .5, .5); b.pl.color.set(RED); b.pl.intensity = tall ? 3 : 1.2; b.stage.light(V(x + d * .5, .3), [1, .25, .1], tall ? 2.4 : 1.4);
  for (let i = 0; i < n; i++) b.after(i * .07, () => { if (b.dead) return; const px = tall ? x + d * i * .55 : x - d * i * .34, near = b.fighters.some(q => Math.abs(px - X(q)) < .9), p = V(px, 0, near ? -.75 - R() * .15 : i % 2 ? .1 : -.25); if (tall) { const s = [1.3, .75, 1.05][i % 3]; b.flows.pillar(p, RED, { h: 1.45 * s, w: .5 / Math.sqrt(s) + i * .05, ttl: .52 + .12 * s }); } else { if (!i) b.flows.rift(V(x, 0, near ? -.62 : -.1), n > 3 ? d : -d, RED, { len: .9 + n * .3, h: .3, ttl: .85 }); b.dustSnow(p.x, 16, p.z); } if (i % 2 || !tall) b.crack(p.x, p.z, 1.1); b.parts.burst(p, 9, { speed: 1.6, color: [1, .36, .16, 1], size: .026, ttl: .8, grav: -.6, drag: 1.2, up: 2.2, tile: TILE.spark, stretch: .06, add: 1, glow: 4 }); b.shake(.04); });
};
// 합 사이에 끼우는 짧은 접사(실제 시간 d 초): 맞물린 칼날, 밀리는 발, 튕겨 난 손. 끝나면 앞의 구도로 끊어 돌아간다. 늘 전신 두 사람만 보이던 것에 박자를 준다
const insert = (b, s, d = .4) => { const sp = b.shotSpec; if (b.ctx.quick) return; b.shotSpec = null; b.shot(Object.assign({ cut: true, roll: 0, fov: 30, pitch: .02 }, s), 1); b.camT.dist *= .93; b.camSpin = 0; const T = b.camT, mk = b.insN = (b.insN || 0) + 1; b.after(d, () => { if (b.dead || b.insN !== mk || b.shotSpec) return; if (sp) b.frame(sp[0], Object.assign({}, sp[1], { cut: true })); }); };
const boneAt = (f, n) => new THREE.Vector3().setFromMatrixPosition(f.bone[n].matrixWorld);
const lockCut = (b, a, e) => { const p = b.contact(a, e, 'block'); insert(b, { yaw: .5 * a.face, pitch: -.04, tx: p.x + e.face * .04, ty: p.y + .02, tz: p.z, dist: b.portrait ? 1.7 : 1.25 }, .3); };
const handCut = (b, f) => { const h = boneAt(f, 'RightHand'), c = headOf(f); insert(b, { yaw: .5 * f.face, pitch: -.02, tx: (h.x + c.x) / 2, ty: (h.y + c.y) / 2, tz: h.z, dist: b.portrait ? 1.9 : 1.35 }, .45); };
// 목 한 치 앞: 칼끝이 상대의 목을 향하게 팔을 맞춘다
const neckOf = (e, a) => new THREE.Vector3().setFromMatrixPosition(e.bone.Neck.matrixWorld).add(V(-a.face * .085 * e.conf.scale, 0, .03));
const headOf = f => new THREE.Vector3().setFromMatrixPosition(f.bone.Head.matrixWorld).add(V(0, .1 * f.conf.scale, 0));
const atNeck = (b, a, e) => { a.meet = { at: () => neckOf(e, a), a: .12, b: .2, tip: true, hold: true, lim: 1.25 }; };
const glowUp = (b, e, k = 1) => { b.sfx('gather'); if (e.au) e.au.want = k; for (let i = 0; i < 16; i++) b.aura(e, e.conf.aura ? [1, .3, .15, .9] : [1, .82, .42, .9], 1); };
// 낙매무성: 소리 없이 지나간다. 한 박자 뒤, 지나간 자리에서 금이 벌어지고 꽃잎이 터진다
const passCut = async (b, a, e, o = {}) => {
  b.P.hushT = .62; const eg = b.rtween(.4, k => { a.edge.value = .8 * k; }).catch(() => {}); b.petals(V(X(a), .7), 26, { v: .5, ttl: 3, size: .05, color: [1, .8, .86, 1] }); a.play('focus', .18); a.express(2, (o.wait || .42) + .1); b.frame('wide', { k: 7, zoom: b.portrait ? .92 : 1.02 }); e.meet = null; e.rmK = .35; e.play(o.rush || 'cleave', .16, .62, .06); e.express(0, 1.2, .8); { const W = o.wait || .42; let was = 0; b.rtween(W, k => { e.x += e.face * .3 * (k - was); was = k; }).catch(() => {}); } await b.real(o.wait || .42);   // 상대가 칼을 들어 올리며 들어온다. 그 칼이 떨어지기 전에 지나간다
  const x0 = a.x, x1 = e.x + e.kx + a.face * 1.02, z0 = a.z; a.play('lunge', .05, 1.5, .9); a.rmK = 0; a.trailT = .5; b.sfx('whoosh'); b.speed(true, true); b.zoomBlur(.03); a.z = z0; a.dash = a.swing = true; if (a.face < 0 && b.nameS > 0) b.nameS = -.35; else if (a.face > 0 && b.nameS < 0) b.nameS = .3;   // 왼쪽으로 지나가면 글씨(오른쪽) 때문에 비켜섰던 카메라를 되돌린다
  await b.tween(.2, k => { a.x = x0 + (x1 - x0) * k; a.z = .34 * Math.sin(k * Math.PI); });
  a.dash = a.swing = false; b.speed(false); a.kv = a.face * 1.2; b.slow(.12, 9); e.cur.paused = true;
  if (o.fin === 'snow') {   // 맹주: 지나간 사람의 앞에서 본다. 칼은 이미 내려와 있고, 등 뒤의 사람은 칼을 쳐든 채 멎어 있다
    a.kv = a.kx = 0; a.x = X(e) + a.face * 1.35; a.play('stand', 0, 1, .6); a.express(2, 1.6); a.update(0); const s = a.face, P = b.portrait; b.shotSpec = null; b.shot({ yaw: s * (P ? 1.16 : .86), pitch: .03, tx: X(a) - s * (P ? .7 : .5), ty: .66, tz: a.z - (P ? 0 : .1), dist: P ? 3.6 : 2.15, fov: 32, cut: true, roll: 0 }, 1); b.camT.dist *= .92; b.camSpin = -.05 * s; }
  await b.real(o.hold || .6);   // 정적: 아무 일도 없었던 것 같다
  b.scale = 1; b.slowT = 0; b.P.hushT = 0; e.cur.paused = false; const p = V(X(e), .72, .06); b.rtween(.8, k => { a.edge.value = .8 * (1 - k); }).catch(() => {});
  if (o.fin === 'snow') {   // 맹주: 꽃잎도 별빛도 없다. 멎어 있던 눈이 한꺼번에 떨어지고, 두꺼운 옷자락만 늦게 갈라져 날린다
    b.cuts(p, 1, { h: 0, color: 0xeaf2ff, s: 1.5, roll: -.3, ttl: .16, front: false }); b.sfx('slash'); b.shake(.03); for (let i = 0; i < 70; i++) b.parts.spawn([X(e) + (R() - .5) * 3, .5 + R() * 1.3, (R() - .5) * 1.4], [0, -.6 - R() * .5, 0], [1, 1, 1, .95], .022 + R() * .02, 1.1, 5.5, .2, .1, { tile: TILE.snow, spin: 2 }); await b.real(.42);
    b.sfx('qi'); b.sfx('hit'); b.sfx('thud'); b.impactCut(1); b.hitstop(.14); b.shake(.06); b.punch(18); e.express(1, 2); e.flash.value.w = .25; b.shock(p, .02); b.dustSnow(X(e), 40); for (let i = 0; i < 34; i++) { const g = i % 4 === 0; b.parts.spawn([X(e) + (R() - .5) * .24, .3 + R() * .34, .02 - R() * .14], [a.face * (.6 + R() * 1.6), .3 + R() * .8, -(R() - .2) * .8], g ? [.72, .54, .26, 1] : [.13, .1, .1, 1], .05 + R() * .05, 2.2, 1.5, 1.7, .3, { tile: TILE.petal, spin: (R() - .5) * 9, flip: 3 + R() * 4 }); } return; }
  b.cuts(p, 2, { color: ROSE, follow: e, gap: .1, s: 1.1, h: 0, roll: -.42, a: .7 }); await b.real(.24);
  b.sfx('qi'); if (o.big !== false) b.impactCut(2); b.impact(p, { big: true, quiet: true, tint: ROSE, dir: a.face, follow: e }); e.express(1, 2); b.petals(p, 70, { v: 2.4, ttl: 2.8, r: .2, size: .07, grav: .45 }); b.sfx('hit'); b.sfx('thud'); b.shake(.07); b.hitstop(.16); b.punch(22); e.flash.value.w = .4;
};
// 아버지의 검이 부러진다: 두 칼이 물린 자리로 바싹 다가가 금이 번지는 것을 보여 주고, 한 박자 뒤에 반 토막이 튄다
const snapBlade = (b, a, e) => {
  b.impactCut(1); b.slow(.1, 9); a.express(0, .5); const P = b.portrait, C = b.crackBlade(a), s = a.face, X0 = V(X(a) + s * .5, .95, .3), n = V(Math.sin(.3), .04, Math.cos(.3)), t0 = b.rt; let ts = 0;
  const jit = f => Math.sin((b.rt - t0) * f) * .0022 * (ts ? 0 : 1), press = () => Math.min(1, (b.rt - t0) / .78), fly = () => ts ? 1 - Math.exp(-(b.rt - ts) * 5) : 0;
  b.after(.06, () => {
    for (const f of [a, e]) f.bare(true); if (e.au) e.au.want = e.au.k = 0;
    a.pin = { z: a.swordLen * .02, at: () => { const k = press(), f = fly(); return [V(X0.x + jit(83) - s * .02 * k - s * .13 * f, X0.y + jit(97) - .035 * k + .03 * f, X0.z), V(s * (.66 + .1 * k - .6 * f), .75 - .12 * k + .3 * f, .04), n]; } };
    e.pin = { z: -e.swordLen * .1, at: () => { const k = press(), f = fly(); return [V(X0.x + jit(71) - s * .02 * k + s * .02 * f, X0.y + jit(89) - .035 * k - .24 * f, X0.z - .014), V(-s * .93, -.3 - .1 * k - .12 * f, .05), n]; } };
    b.shotSpec = null; b.shot({ yaw: .3, pitch: .03, tx: X0.x, ty: X0.y - .01, tz: X0.z, dist: P ? 1.15 : .7, fov: 32, cut: true, roll: .08 }, 1); b.camT.dist *= .84; b.camSpin = .03; b.caption(''); });
  [.2, .4, .58].forEach((t, i) => b.after(t, () => { C.grow(i + 1); b.parts.burst(V(X0.x, X0.y - .02, X0.z + .01), 12 + i * 7, { speed: 1 + i * .4, color: [1, .85, .55, 1], size: .008, ttl: .35, grav: 3, drag: 1, tile: TILE.spark, stretch: .045, add: 1, glow: 4 }); b.shake(.008 + i * .006); b.sfx('clash2'); }));
  b.after(.78, () => {
    C.off(); b.breakSword(a, .48); ts = b.rt; b.sfx('snap'); b.sfx('thud'); b.shock(X0, .02); b.shake(.04); a.express(1, 3); b.slow(.16, 9); if (e.curName === 'cleave') e.cur.setEffectiveTimeScale(1.1); b.bursts.add('flare', X0, { s0: .1, s1: .3, ttl: .05, color: 0xfff0d0, glow: 1.2, front: true });
    b.after(.55, () => { a.pin = e.pin = null; a.bare(false); e.bare(false); if (e.au) e.au.want = 1; b.slow(.4, .7); a.play('heavy', .12, 1); a.kv += e.face * 3.4; b.frame('wide', { cut: true, k: 2.2, hgt: 1.6, ty: .62 }); b.sfx('hit'); });
  });
};
const split = (b, p, o) => {   // 낙엽·눈송이가 둘로 갈라진다
  b.hitstop(0.12); b.shock(p, .012); b.cuts(p, 1, { s: .7, roll: .5, ttl: .4 });
  for (const s of [-1, 1]) b.parts.spawn([p.x, p.y, p.z], [0.3 * s, 0.28, 0.1 * s], o.col, o.size || .09, 2.6, 0.7, 0.6, 0, { tile: o.tile, spin: 3 * s, flip: 2 });
  b.parts.burst(p, 10, { speed: 1, color: [1, 1, 1, .9], size: .02, ttl: 0.5, grav: 1, drag: 1, tile: TILE.spark, stretch: .05, add: 1, glow: 2 });
};
// 떨어지는 잎(눈송이) 하나: 동작이 닿는 순간 칼끝에서 dy 만큼 어긋난 높이를 지나가게 띄운다
const drift = (b, p, o, wait, dy = 0, v = .22) => { const y = p.y + dy + v * wait; return { i: b.parts.spawn([p.x, y, p.z], [0, -v, 0], o.col, o.size, wait + 4, 0, 0, 0, { tile: o.tile, spin: 1.5, flip: 1 }), at: () => V(p.x, p.y + dy, p.z) }; };
const LEAF = { col: [0.95, 0.46, 0.16, 1], tile: TILE.maple, size: .2 }, FLAKE = { col: [1, 1, 1, 1], tile: TILE.snow, size: .085 };

export const SCRIPTS = {
  // 나뭇가지 하나로 하는 첫 수련: 이르면 힘이 들어가고, 늦으면 숨이 찬다. 세 번째에야 숨이 다 나간 자리에서 벤다
  async train(b, a) {
    a.idleName = 'focus'; a.x = -1.7; b.frame('crane', { cut: true, w: 3.2, hgt: 2.9 }); b.cine(true); b.frame('soloB', { k: .8, cut: false });
    b.after(.4, () => b.caption('숨이 다 나갔을 때, 딱 그때 벤다.', 3)); await b.run(a, -.1, 1.5); a.play('stand', .35); await b.real(.2); b.puff(a, 8); b.detail(a, 'rise'); b.after(.15, () => a.play('focus', .8)); await b.real(.92);
    const cut = async (clip, sp, dy, cam, o = {}) => {
      b.frame(cam, Object.assign({ k: 2.5, cut: true }, o.fr)); const p = b.strikePoint(a, clip), hit = [].concat(a.actions[clip].getClip().meta.hit)[0] / sp, L = b.halves('leaf', V(p.x, p.y + dy, p.z), .2, { yaw: (o.fr && o.fr.yaw) || 0, ang: .5 }); L.fall(.75, hit + .3); await b.wait(.3);
      await b.attack(a, null, Object.assign({ clip, res: 'air', speed: sp, tail: .55, onHit: () => o.on(L, V(p.x, p.y + dy, p.z)) }, o.at)); b.after(1.2, () => L.hide()); };
    // 이르다: 힘이 들어간 바람에 잎이 달아난다
    a.express(0, 1.6, .8);
    await cut('chop', 1.5, .26, 'solo', { fr: { dx: .42, w: 2, hgt: 1.5, ty: .6, yaw: b.portrait ? .5 : .3 }, on: (L, q) => { L.go(1.5, (k, G) => { const e = 1 - (1 - k) * (1 - k); G.position.set(q.x + .62 * e, q.y + .3 * Math.sin(k * 2.6) - .25 * k * k, q.z + .1 * k); G.rotation.z = -5.5 * e; }); b.stage.gust += .9; b.dust(a, 6); } });
    b.caption('이르다. 힘이 들어갔다.', 1.9); a.face = 1; await b.move(a, -.25, .5);
    // 늦었다: 숨이 차서 잎이 먼저 지나간다
    await cut('cross', 1.05, -.34, 'solo', { fr: { dx: .42, w: 2, hgt: 1.5, ty: .6, yaw: b.portrait ? -.5 : -.42 }, on: (L, q) => { L.go(1.3, (k, G) => { G.position.set(q.x + .06 * Math.sin(k * 6), Math.max(.03, q.y * (1 - k * 1.15)), q.z + .1 * k); G.rotation.z = .5 * Math.sin(k * 6); G.rotation.x = -1.35 * Math.max(0, k - .55) / .45; }); b.puff(a, 14); } });
    b.caption('늦었다. 숨이 찼다.', 1.9); await b.move(a, -.3, .45);
    // 숨이 다 나간 자리
    b.face(a, { k: 1.2 }); await b.breath({ dur: 1.45, stand: false }); b.P.hushT = .9; b.scale = 1;
    { const p = b.strikePoint(a, 'lunge'), sp = 1.15, yw = -.32, lf = b.halves('leaf', p, .19, { yaw: yw, ang: 1.22 }); b.frame('hero', { k: 2.5, cut: true, w: 2.05, dx: .5, hgt: 1.24, ty: .55, yaw: .3, clear: false }); lf.fall(.42, 1.3 / sp + .02);
      b.wait(.78).then(() => { b.shotSpec = null; b.shot({ yaw: yw, pitch: .03, tx: p.x, ty: p.y, tz: p.z, dist: b.portrait ? 1.9 : 1.2, fov: 26, cut: true, roll: 0 }, 1); b.camT.dist *= .93; }).catch(() => {});
      await b.attack(a, null, { clip: 'lunge', res: 'air', speed: sp, tail: .3, onHit: () => { b.slow(.2, 9); b.hitstop(.1); lf.split(.62); b.cuts(p, 1, { h: 0, s: .8, roll: -.35, ttl: .1 }); } });
      lf.hide(); b.scale = 1; b.slowT = 0; b.P.hushT = 0; b.frame('hero', { k: 2, cut: true, w: 2.05, dx: .5, hgt: 1.24, ty: .55, yaw: .3, clear: false }); for (const s of [-1, 1]) b.parts.spawn([p.x, p.y - .06, p.z], [.16 * s, .1, .1 * s], LEAF.col, LEAF.size * .8, 3.4, .32, .7, 0, { tile: LEAF.tile, spin: 2 * s, flip: 1.6 }); wind(b, a, null, { far: 2.6 }); await b.wait(.5); }
    a.meet = null; a.play('focus', .85, .6); b.frame('solo', { k: 1.4, zoom: 1.1 }); b.title('淸風拂塵', '청풍불진'); await b.wait(.35); a.express(1, 1.1, .6); await b.wait(1.0); b.cine(false);
  },
  // 매화 가지로 하는 깨달음: 받고, 맞서던 버릇을 차례로 내려놓고, 마지막에는 가지를 그저 놓아 둔다
  async awaken(b, a) {
    a.idleName = 'stand'; a.x = 0; b.cine(true); b.detail(a, 'rise'); b.petals(V(.4, 1.3, .2), 9, { v: .2, r: .4, h: .3, up: -.2, ttl: 3.4, size: .05, grav: .22 }); await b.real(1.25); b.frame('solo', { cut: true, k: .9, yaw: -.5, w: 1.75, hgt: 1.42 });   /* 가지 끝과 발밑에서 얼굴까지 올라간다. 예전에는 빈 눈밭이 먼저 보였다 */
    b.caption('받아 내는 것은 힘이다.', 1.9); a.express(0, 1.3, .7); await b.attack(a, null, { clip: 'guard', res: 'air', speed: 1, tail: .5, hits: [.55], keep: true, onHit: () => { b.shake(.02); b.dust(a, 12); } });
    b.caption('맞서는 것도 힘이다.', 1.9); b.frame('hero', { cut: true, k: 2, yaw: .5, pitch: -.02, w: 1.7, hgt: 1.4 }); a.express(0, 1.4, 1); await b.attack(a, null, { clip: 'cleave', res: 'air', speed: 1.2, tail: .7, onHit: () => { b.stage.gust += 1; b.dust(a, 14); b.shake(.03); } });
    b.detail(a, 'branch'); await b.breath({ dur: 2.0, stand: false, text: '받지 않는다. 맞서지 않는다. 그저, 놓는다.' });
    // 춤처럼 비켜난다. 지나간 자리마다 꽃잎이 남는다
    b.P.hushT = .55; const drop = (t, n) => { for (let i = 0; i < n; i++) b.after(i * t / n, () => { if (b.dead) return; const p = a.tip; b.petals(V(p.x, p.y, p.z), 5, { v: .22, ttl: 3.2, r: .06, h: .06, size: .095, grav: .26, up: .1 }); }); b.sfx('whoosh'); };   // 꽃잎은 가지 끝이 지나간 길에 남는다
    // 세 컷으로 나눈다: 매화를 등지고 도는 온몸 → 가지 끝을 쫓는 접사 → 낮아지는 상반신, 그리고 눈을 감고 내쉬는 얼굴. 빠르기도 느리게·빠르게·아주 느리게
    a.swing = true; const step = (c, sp, at, rm, bl) => { a.play(c, bl, sp, at); a.rmK = rm; };
    b.frame('solo', { cut: true, k: 1.5, yaw: 1.05, pitch: .0, w: 1.2, hgt: 1.42, ty: .64, spin: .34 }); step('whirl', .64, .1, .2, .3); drop(1.1, 9); await b.wait(1.2);
    { b.shotSpec = null; step('sweep', 1.02, .25, .2, .1); drop(.7, 10); const hd = () => { const e = a.bone.RightHand.matrixWorld.elements, t = a.tip; const h = a.bone.Head.matrixWorld.elements; return [t.x * .3 + e[12] * .2 + h[12] * .5, t.y * .3 + e[13] * .2 + h[13] * .5, t.z * .3 + e[14] * .2 + h[14] * .5]; }, q = hd(); b.shot({ yaw: 1.05, pitch: .03, tx: q[0], ty: q[1] - .1, tz: q[2], dist: b.portrait ? 2.7 : 2.05, fov: 32, cut: true, roll: -.04 }, 6); b.P.dofT = .5; b.P.dof = .5; const hp = () => b.focus(headOf(a)); hp();   /* 가지 끝만 바짝 쫓으면 얼굴이 잘리고 흔들렸다: 얼굴과 가지 끝을 함께 담는다 */
      let q0 = 0; await b.tween(.78, () => { const n = hd(), C = b.camS, T = b.camT, w = q0++ < 5 ? 1 : .16; n[1] -= .1; T.tx = n[0]; T.ty = n[1]; T.tz = n[2]; C.tx += (n[0] - C.tx) * w; C.ty += (n[1] - C.ty) * w; C.tz += (n[2] - C.tz) * w; hp(); }, k => k); }
    b.P.dofT = 0; b.P.dof = 0; b.frame('solo', { cut: true, k: 1.1, yaw: 1.32, pitch: -.1, w: .86, hgt: .9, ty: .66, zoom: 1.06 }); b.frame('solo', { k: .9, yaw: 1.2, pitch: -.1, w: .86, hgt: .9, ty: .62, zoom: .92 }); step('cross', .5, .1, .3, .2); drop(.8, 8); await b.wait(1.0);
    a.swing = false; if (Math.abs(a.x) > .3) b.move(a, a.x * .3, .8).catch(() => {});
    a.express(2, 1.5, 1); b.face(a, { k: 1, w: .36, hgt: .33 }); a.deep = 1; b.sfx('breath'); b.petals(V(X(a) + .1, 1.35, .1), 8, { v: .15, r: .3, h: .1, up: -.15, ttl: 2.6, size: .045, grav: .2 }); await b.wait(.95); a.deep = 0;
    // 눈송이 하나
    a.play('stand', .35); b.frame('hero', { cut: true, k: 1.4, yaw: -.8, w: 1.5, hgt: 1.3 }); a.express(2, 1.3); await b.wait(.45); b.P.hushT = 1;
    // 접사: 떨어지는 눈송이 하나, 그 뒤로 흐릿한 무진. 가지 끝이 지나간 뒤에야 둘로 갈라진다
    const p = b.strikePoint(a, 'spin'), sp = 1.25, yw = b.portrait ? 1.62 : 1.5, fl = b.halves('flake', p, .115, { yaw: yw, ang: 1.22 }); fl.fall(.25, .92 / sp + .02); b.slow(.72, 3);
    b.wait(.12).then(() => { b.shotSpec = null; b.shot({ yaw: yw, pitch: .03, tx: p.x, ty: p.y, tz: p.z + (b.portrait ? 0 : .06), dist: b.portrait ? 1.35 : 1.0, fov: 27, cut: true, roll: 0 }, 1); b.camT.dist *= .92; b.focus(p); b.P.dofT = 1; b.P.dof = 1; }).catch(() => {});
    await b.attack(a, null, { clip: 'spin', from: .4, res: 'air', noArc: true, speed: sp, tail: .3, keep: true, onHit: () => { b.slow(.2, 9); b.focus(p); fl.split(.62); b.cuts(p, 1, { h: 0, s: .15, roll: -.35, ttl: .17, glow: 1.2 }); for (let i = 0; i < 22; i++) b.parts.spawn([p.x, p.y, p.z], [(R() - .5) * .7, (R() - .3) * .6, (R() - .5) * .4], [1, 1, 1, .9], .008, 1.2, .3, 1.6, 0, { tile: TILE.dot, add: .6, glow: 1.6 }); } });
    fl.hide(); b.P.dofT = 0; b.scale = 1; b.slowT = 0; b.frame('solo', { cut: true, k: 1, zoom: .96 });
    b.frame('solo', { k: 1.2, zoom: 1.12 }); b.petals(V(X(a) + .2, .5), 70, { v: 1.5, ttl: 3.4, r: .5, size: .065, grav: .32 }); b.sfx('qi'); b.title('落梅無聲', '낙매무성'); a.play('stand', .7); b.after(.7, () => { b.P.hushT = 0; }); b.after(.8, () => { a.express(1, .9, .5); a.deep = 1; b.tween(1, k => { a.nod = -.14 * k; }).catch(() => {}); }); await b.wait(1.35); b.cine(false);
  },

  async bamboo(b, a, e) {
    await b.intro('연무진', '흑의인', { l: 'ang' }); b.cine(true);
    const fell = (n = 3, y = .46) => { const c = b.stage.cutBamboo(X(e), y, n); c.forEach((p, i) => b.after(i * .05, () => { b.cuts(p, 1, { s: .42, roll: .3, ttl: .22, color: 0xcfe6ff, front: false });   /* 대나무 한 그루 폭만: 길게 그으면 앞에 선 사람의 가슴을 지나갔다 */ b.petals(p, 8, { tile: TILE.bamboo, color: [.4, .62, .44, 1], v: 1.2, size: .07, ttl: 2.4 }); })); if (c.length) b.sfx('bamboo'); };
    b.caption('팔 년 전 그 밤과 같은 복면. 손이 떨린다.', 2.4); a.express(1, 1.3, .8); b.frame('faceA', { cut: true, k: 1 }); await b.real(1.1); b.apart(e, a, 2.7); b.frame('low', { cut: true });
    // 복면이 뛰어올라 내려찍는다 → 물러서며 피하고, 헛나간 칼에 대나무가 베여 넘어간다
    await b.flow([
      [e, a, { clip: 'leap', res: 'dodge', dodge: 'hop', fly: true, cam: 'low', camO: { cut: true }, speed: 1.1, onHit: () => fell(3, .9) }],
      [e, a, { clip: 'sweep', res: 'dodge', dodge: 'duck', gap: -.2, cam: 'wide', speed: 1.25, onHit: () => fell(2, .62) }],
      [e, a, { clip: 'cleave', res: 'block', cam: 'wideR', camO: { hgt: 1.75, ty: .64 }, speed: 1.2, tail: 0.3 }]]);
    b.detail(a, 'tip'); await b.breath({ dur: 1.5, stand: false, text: '하나, 둘, 셋. 길게 내쉰다.' });
    await b.flow([
      [a, e, { clip: 'chop', res: 'block', cam: 'chaseA', camO: { cut: true }, speed: 1.25 }],
      [e, a, { clip: 'cross', res: 'dodge', dodge: 'weave', cam: 'wideR', camO: { cut: true }, speed: 1.25, tail: 0.18 }]]);
    await b.glare(a, 0, .62); b.apart(a, e, 2.6);
    await b.attack(a, e, { clip: 'lunge', from: .52, res: 'hit', speed: 1.35, late: true, cam: b.portrait ? 'wideR' : 'wide', name: '淸風拂塵', sub: '청풍불진', hurt: 'stagger', tail: 0.45, keep: true, onHit: () => { wind(b, a, e); e.kv += a.face * 1.2; } });
    await b.reset(0.65);
    await b.flow([
      [e, a, { clip: 'double', res: ['block', 'dodge'], dodge: 'side', cam: 'wide', speed: 1.35, tail: 0.2 }],
      [a, e, { clip: 'whirl', res: 'block', cam: 'low', speed: 1.3 }]]);
    await b.attack(a, e, { clip: 'rising', res: 'hit', heavy: true, finish: true, keep: true, tail: .3, cam: 'wideR', camO: { cut: true, w: 3.1 }, speed: 1.3, onHit: () => { e.kv += a.face * 3; b.after(.2, () => { fell(3, 1.0); b.shake(.05); b.sfx('thud'); }); } });
    // 대나무까지 밀려나 한쪽 무릎이 꺾인다. 숨을 한 번 토하고서야 몸을 뺀다
    e.kneel(1, .38); b.frame('wide', { k: 2.6, tx: X(e) - a.face * .55, w: 2.3, hgt: 1.3 }); await b.wait(.42); b.dust(e, 12); b.sfx('thud'); b.shake(.03); await b.wait(.5); a.idleName = 'idleG'; b.toIdle(a, .4); b.caption('복면이 대숲 너머로 몸을 뺀다.', 1.9); e.kneel(0, .28); await b.wait(.3);
    b.smoke(V(X(e), .35)); b.sfx('whoosh'); e.trailT = 1; e.face = 1; b.shotSpec = null; const tk = b.token(X(e) + .1, .75, .2); b.after(.42, () => { e.root.visible = false; }); await b.run(e, 4.2, 3.6); e.root.visible = false;   /* 연기 속에 그림자가 잠깐 비치다 사라진다 */
    b.shot({ yaw: .2, pitch: .62, tx: tk.position.x, ty: .02, tz: tk.position.z, dist: .95, fov: 30, cut: true, roll: 0 }, 1); b.camT.dist = .75; await b.real(1.5); b.cine(false);   // 바닥에 떨어진 패
  },

  async spar(b, a, e) {
    await b.intro('연무진', '백리현', { r: 's' }); b.cine(true);
    b.caption('수백 개의 눈이 비무대로 모인다.', 2.2); b.frame('heroB', { cut: true, k: 1.2 }); await b.real(1.4); b.frame('wide', { cut: true });
    // 무진이 먼저 들어간다: 막고, 흘리고, 되받아치는 합이 끊기지 않는다
    await b.flow([
      [a, e, { clip: 'cross', res: 'block', cam: 'wide', speed: 1.2 }],
      [a, e, { clip: 'chop', res: 'dodge', dodge: 'weave', gap: .34, cam: 'chaseA', camO: { cut: true }, speed: 1.25 }],
      [e, a, { clip: 'cleave', res: 'dodge', dodge: 'side', cam: 'wideR', camO: { hgt: 2.05, ty: .74 }, speed: 1.25, tail: 0.2 }],
      [a, e, { clip: 'whirl', res: 'dodge', dodge: 'hop', hopK: .3, cam: 'low', camO: { cut: true, zoom: 1.1 }, speed: 1.3, tail: 0.2 }],
      [e, a, { clip: 'chop', res: 'block', cam: 'otsA', camO: { cut: true }, speed: 1.3, tail: 0.3 }]]);
    b.caption('사형의 검에는 빈틈이 없다. 숨이 들고 나는 그 사이만 빼면.', 3); await b.reset(0.35);
    b.detail(a, 'feet'); b.petals(V(X(a) - .5, .25), 16, { v: .5, dx: 1.4, r: .5, h: .3, ttl: 2, size: .05 }); await b.breath({ dur: 1.2, stand: false }); b.apart(a, e, 2.5);
    await b.flow([
      [a, e, { clip: 'leap', res: 'block', fly: true, heavy: true, cam: 'low', camO: { cut: true }, speed: 1.15 }],
      [e, a, { clip: 'sweep', res: 'dodge', dodge: 'weave', cam: 'wideR', speed: 1.3, tail: 0.2 }],
      [a, e, { clip: 'twin', res: ['block', 'dodge'], dodge: 'side', cam: 'otsB', camO: { cut: true, yaw: .74, w: 2.3 }, speed: 1.4, tail: 0.2, onHit: i => { if (!i) lockCut(b, a, e); } }]]);
    glowUp(b, e, .8); await b.glare(e, 0, .6); b.apart(e, a, 2.6);
    await b.attack(e, a, { clip: 'lunge', res: 'dodge', from: .5, dodge: 'side', cam: 'wideR', name: '白虹貫日', sub: '백홍관일', speed: 1.3, tail: 0.25, keep: true, aim: () => V(X(a) + e.face * .5, .38, -.4), onHit: () => { lance(b, e, a, 'side'); b.nameEnd = Math.min(b.nameEnd, b.rt + .02); b.petals(V(X(a), .5), 40, { dx: e.face * 2.4, v: 1.2 }); } });
    if (e.au) e.au.want = 0; await b.reset(.25); b.face(a, { k: 3 }); await b.breath({ dur: 0.9 });
    // 사형의 검은 허공을 가르고, 무진의 검은 목 한 치 앞에서 멎는다
    await b.attack(e, a, { clip: 'cleave', res: 'dodge', dodge: 'duck', cam: 'otsB', camO: { cut: true }, speed: 1.3, tail: 0.06, keep: true });
    b.after(.16, () => { e.play('parry', .24, .62); e.rdT = 1; });   // 헛친 칼을 되돌려 막으려 하지만 한 박자 늦는다
    a.meet = null; await b.attack(a, e, { clip: 'spin', from: .62, res: 'stop', cam: 'wide', camO: { cut: true, zoom: 0.92, ty: 0.62 }, name: '淸風拂塵', sub: '청풍불진', hold: 0.35, keep: true, speed: 1.45, onHit: () => { a.deep = e.deep = 1; b.after(.03, () => { a.play('lunge', .16, 1, 1.16); a.cur.paused = true; atNeck(b, a, e); b.after(.2, () => b.rtween(2.1, () => { a.x += a.face * Math.max(-.02, Math.min(.02, ((neckOf(e, a).x - a.tip.x) * a.face - .035) * .3)); }).catch(() => {})); });   /* 상대가 물러서도 칼끝은 목 앞을 떠나지 않는다 */ b.after(.16, () => b.flat(a)); b.after(.1, () => b.frame('wide', { k: 5, zoom: b.portrait ? .9 : .72, ty: .68, nm: 1 })); b.petals(V((X(a) + X(e)) / 2 - .8, 1.1, .3), 16, { v: .3, dx: .5, r: 1, h: .7, up: -.1, ttl: 4, size: .045, grav: .16 }); e.express(1, 1.5); b.rtween(.16, k => { e.lean0 = .07 * k; e.nod = -.17 * k; }).catch(() => {}); const x0 = a.x, x1 = X(e) - a.face * .8; b.rtween(.14, k => { a.x = x0 + (x1 - x0) * k; }).catch(() => {}); atNeck(b, a, e); b.after(.35, () => { e.meet = null; e.play('stand', .7); }); b.after(1.75, () => { e.express(2, 3, .9); b.rtween(.7, k => { e.lean0 = .07 - .05 * k; e.nod = -.15 + .25 * k; }).catch(() => {}); });   /* 놀라 턱을 들고 물러났다가, 졌다는 듯 눈을 감는다 */ wind(b, a, e, { far: 2.4, y: .8 }); } });
    await b.real(.42); b.frame('neck', { cut: true, k: 1, w: b.portrait ? 1.2 : 1.05, hgt: .72, ty: .82, tx: X(e) - .2 * a.face, yaw: -.5 * a.face }); b.flat(a); b.camSpin = .05; await b.real(1.7); b.cine(false);
  },

  async betray(b, a, e) {
    await b.intro('연무진', '백리현', { short: true, l: 'cry', r: 'smk' }); b.cine(true);
    b.caption('"백리현—!!"', 1.6); await b.cutin(a, 'cry', .7); b.apart(a, e, 2.8);
    await b.flow([
      [a, e, { clip: 'broad', res: 'block', heavy: true, cam: 'low', camO: { cut: true }, speed: 1.3 }],
      [a, e, { clip: 'combo', skip: 1, res: ['block', 'dodge'], dodge: 'side', cam: 'wideR', camO: { cut: true, yaw: -.62, zoom: 1 }, speed: 1.45, tail: 0.15 }]]);
    await b.attack(a, e, { clip: 'chop', speed: 1.4, res: 'block', heavy: true, repel: true, cam: 'wide' });
    b.caption('검을 댄 손목부터 어깨까지 저려 온다.', 2.6); a.express(1, 1.4); await b.wait(0.3); await b.reset();
    glowUp(b, e); b.warp(a, a.x - 1.2); e.play('charge', .2, 1.1); b.frame('heroB', { cut: true, k: 1 }); await b.real(1.0); b.toIdle(e, .3);
    b.detail(a, 'back'); a.sword.visible = b.portrait; await b.breath({ dur: 1.2, stand: false, text: '숨으로 받아 낸다. 스승에게 배운 대로.' }); a.sword.visible = true;   /* 어깨 너머 구도 밑에 칼끝 토막만 걸리던 것 */
    await b.cutin(e, 'smk', .65); b.apart(e, a, 2.8);
    await b.flow([
      [e, a, { clip: 'leap', res: 'block', fly: true, heavy: true, cam: 'low', camO: { cut: true }, name: '白虹貫日', sub: '백홍관일', speed: 1.2, onHit: () => { lance(b, e, a, 'up'); b.crack(X(a), 0, 1.9); b.caption('받아 낼 수 있는 무게가 아니었다.', 2.4); } }],
      [e, a, { clip: 'sweep', res: 'hit', hurt: 'stagger', cam: 'wideR', speed: 1.3, tail: 0.55 }],
      [e, a, { clip: 'cleave', res: 'block', heavy: true, breaks: true, cam: 'wide', camO: { hgt: 1.75, ty: .66 }, speed: 1.2, tail: 0.75, onHit: () => snapBlade(b, a, e) }]]);
    b.caption('검이 부러졌다. 아버지의 검이.', 1.9); b.P.hushT = .8; b.detail(a, 'stub'); a.express(1, 2); e.root.visible = false; b.stage.light(V(X(a) + .3 * a.face, 1.1, 1), [.7, .82, 1], 2.2); await b.real(1.0); b.P.hushT = 0; await b.reset(0.15); e.root.visible = true;
    // 마지막 일 검에 난간째 밀려난다
    // 부서질 난간 칸을 먼저 고르고, 그 앞에 두 사람을 세운다(몸이 지나가는 칸과 부서지는 칸이 어긋났다)
    const bay = -.625, sh = bay + .62 - (a.x + a.kx); b.warp(a, a.x + sh); b.warp(e, e.x + sh);
    b.stage.gust += 1; glowUp(b, e, 1.2); await b.attack(e, a, { clip: 'lunge', from: .45, res: 'hit', heavy: true, down: true, noslow: true, cam: 'wide', camO: { yaw: .3, k: 5, cut: true }, keep: true, tail: 0.05, speed: 1.35, aim: () => new THREE.Vector3().setFromMatrixPosition(a.bone.Spine2.matrixWorld), onHit: () => lance(b, e, a) });
    const P = b.portrait, x0 = a.x + a.kx, xr = b.stage.bay(x0 - .62), z0 = a.z, m0 = a.aim; a.kv = a.kx = 0; a.dash = true; a.play('heavy', .08, .7, .1); a.trailT = 0; a.fling = { d: V(.25, 0, 1).normalize(), k: 0 }; b.slow(.35, .22);   // 맞은 순간만 붙들었다가 단숨에 날아간다
    b.after(.2, () => { b.flows.drop(); b.speed(false); b.stage.fog.visible = false; b.shotSpec = null; b.shot({ yaw: P ? .06 : -.42, pitch: .08, tx: xr + (P ? .1 : .06), ty: .58, tz: -2.1, dist: P ? 3.7 : 2.35, fov: 34, cut: true, roll: .03 }, 2); b.camSpin = 0; a.edge.value = .4; e.root.visible = false; b.stage.light(V(xr + .3, 1.2, -1.2), [.6, .74, 1], 3); });
    b.sfx('whoosh'); b.tween(.42, k => { a.x = x0 + (xr - x0) * k; a.z = z0 + (-2.34 - z0) * k; a.y = .16 * Math.sin(Math.PI * k) - .02 * k; a.aim = m0 - 1.1 * Math.min(1, k * 1.8); a.fling.k = .85 * Math.min(1, k * 2.4); a.tilt = .62 * k * k; a.tiltV = 0; }, k => 1 - Math.pow(1 - k, 1.7)).catch(() => {}); await b.wait(.27);
    b.breakRail(xr); b.hitstop(.06); b.shake(.06); b.sfx('thud'); b.stage.light(V(xr, .7, -2.2), [.62, .78, 1], 5); b.pl.position.set(xr, .9, -1.7); b.pl.color.set(0xa8c8ff); b.pl.intensity = 9; b.stage.light(V(xr - .5, 1.1, -3.4), [.7, .86, 1], 7); b.slow(.5, .16); await b.tween(.5, q => { const u = Math.max(0, q - .3); a.z = -2.34 - 1.75 * (1 - Math.pow(1 - q, 1.5)); a.x = xr - .05 * q; a.y = -.02 + .2 * Math.sin(Math.PI * Math.min(1, q * 1.35)) - 3.1 * u * u; a.tilt = .62 + 1.15 * Math.pow(q, 1.4); a.fling.k = .85 - .3 * q; a.fling.leg = .55 * q; a.tiltV = 0; }, k => k);   // 난간에 허리가 걸려 상체부터 뒤로 넘어간다
    // 난간 너머를 내려다본다: 달빛 부서지는 강으로 작아지는 몸
    { const ab = b.stage.abyss(xr, -4.2); b.stage.floor.visible = b.stage.sh.visible = false; b.slowT = 0; b.scale = 1; a.fling.sway = 1; a.fling.d = V(.1, 1, .15).normalize(); a.fling.k = .45; a.fling.leg = .5; a.tilt = 1.5; b.sfx('whoosh');
      // 멀어지는 얼굴과 뻗은 손: 떨어지는 사람을 바로 위에서 본다
      a.express(1, 3, 1); a.fling.reach = 1; b.after(.02, () => { a.fling && (a.fling.reach = 0); b.tween(.3, k => { if (a.fling) a.fling.reach = Math.max(0, k * 1.6 - .6); }, k => k * k * (3 - 2 * k)).catch(() => {}); }); a.edge.value = .45; a.aim = m0 - .5; a.x = xr; a.z = -3.5; a.y = -3.1; e.root.visible = false; a.play('fall', 0, .7, .2); a.update(0); const hd = new THREE.Vector3().setFromMatrixPosition(a.bone.Head.matrixWorld), lh = new THREE.Vector3().setFromMatrixPosition(a.bone.LeftHand.matrixWorld).lerp(hd, .6); b.shotSpec = null; b.shot({ yaw: .1, pitch: 1.12, tx: lh.x, ty: hd.y - .5, tz: lh.z, dist: P ? 2.1 : 1.7, fov: P ? 40 : 34, cut: true, roll: -.12 }, 1); b.camT.roll = .06;
      { const ty0 = b.camT.ty; b.fy = k => { b.camT.ty = b.camS.ty = ty0 - .2 - .8 * k; }; } await b.tween(.6, k => { a.y = -3.3 - 1.2 * k; b.fy(k); { const h = a.bone.Hips.matrixWorld.elements, H = a.bone.Head.matrixWorld.elements; b.camT.tx += ((h[12] + H[12]) / 2 - b.camT.tx) * .2; b.camT.tz += ((h[14] + H[14]) / 2 - b.camT.tz) * .2; b.camS.tx = b.camT.tx; b.camS.tz = b.camT.tz; } a.aim = m0 - .5 + .3 * k; a.tilt = 1.5 + .35 * k; a.fling.k = .45 + .3 * k; a.fling.leg = .5 - .9 * k; a.tiltV = 0; }, k => k * (.6 + .4 * k));
      b.shotSpec = null; b.shot({ yaw: .3, pitch: .4, tx: xr + .12, ty: -8.55, tz: -4.15, dist: P ? 5.4 : 4.2, fov: P ? 44 : 36, cut: true, roll: .1 }, 1); b.camT.roll = -.08;
      await b.tween(.62, k => { a.y = (P ? -7.1 : -7.5) - (P ? 2.2 : 1.8) * Math.pow(k, 1.2); a.x = xr + (P ? .34 - .14 * k : .2 * k); a.z = -3.42 - .73 * k; a.aim = m0 - 1.1 + 2.4 * k; a.tilt = 1.85 + .3 * k; a.fling.leg = -.4 + 1.1 * Math.sin(k * 3.1); a.fling.k = .75; a.tiltV = 0; }, k => k); a.root.visible = false;
      const w = V(xr + .2, -9.3, -4.15); { const U = ab.material.uniforms.uR.value; U.set(w.x - ab.position.x, w.z - ab.position.z, 0); b.rtween(2.4, k => { U.z = 2.4 * k; }, k => k).catch(() => {}); } b.flows.splash(V(w.x, -9.38, w.z), { h: 2.5, r: .5, ttl: 1.2 }); b.parts.burst(w, 80, { speed: 1.5, color: [.62, .72, .86, .7], size: .045, ttl: 1.15, grav: 7.5, drag: .4, up: 5.6, tile: TILE.drop, stretch: .01 }); b.parts.burst(w, 60, { speed: .8, color: [.7, .79, .9, .7], size: .036, ttl: 1.2, grav: 7.5, drag: .3, up: 6.6, tile: TILE.dot, stretch: .006 }); b.parts.burst(w, 36, { speed: 1.5, color: [.62, .71, .85, .4], size: .7, ttl: 1.15, grav: .7, drag: 2.6, up: 1.5, jit: .35, tile: TILE.smoke, grow: 1.6 }); b.shake(.06); b.sfx('thud'); await b.real(1.0); ab.visible = false; b.stage.floor.visible = b.stage.sh.visible = true; }
    b.stage.fog.visible = true; a.dash = false; a.fling = null;
    // 내려다보는 사형. 부서진 난간 너머로 달
    if (e.au) e.au.want = e.au.k = 0; e.play('stand', 0, 1, .6); e.deep = 1; e.express(0, 0); e.root.visible = true; b.warp(e, xr + .55); e.z = -1.35; e.aim = 0; e.nod = .3; b.scale = 1; b.slowT = 0; b.P.hushT = .45; e.kx = e.kv = 0; e.update(0);
    b.frame('faceB', { cut: true, k: 1, w: .7, hgt: .56, yaw: -.72, pitch: P ? 0 : -.12, clear: false }); await b.real(1.1); e.aim = -1.2; e.nod = .5; e.update(0); b.shotSpec = null; b.shot({ yaw: -.3, pitch: -.02, tx: xr + (P ? .42 : .3), ty: .72, tz: -1.5, dist: P ? 4 : 3.1, fov: 34, cut: true, roll: 0 }, 1); b.camSpin = -.05; b.camT.dist = P ? 3.5 : 2.7; await b.real(1.8); b.P.hushT = 0; b.cine(false);
  },

  async hyun(b, a, e) {
    await b.intro('연무진', '백리현', { short: true }); b.cine(true);
    const ax = a.x, ex = e.x, G = .54; b.warp(a, ax - G); b.warp(e, ex + G); b.stage.prints(-6.2, a.x - .06, a.z); b.stage.prints(6.2, e.x + .06, e.z); b.move(a, ax, 1.5).catch(() => {}); b.move(e, ex, 1.5).catch(() => {}); for (const [t, k] of [[.85, 0], [1.4, .5]]) b.after(t, () => { b.stage.prints(ax - G * (1 - k) - .06, ax - G * (.5 - k) - .04, a.z); b.stage.prints(ex + G * (1 - k) + .06, ex + G * (.5 - k) + .04, e.z); });   // 천천히 다가서며 새 발자국이 찍힌다
    b.caption('눈밭에 두 사람의 발자국만 남았다.', 2.4);
    b.shotSpec = null; b.shot({ yaw: b.portrait ? 1.12 : .3, pitch: b.portrait ? .42 : .62, tx: (ax + ex) / 2 + (b.portrait ? .3 : .22), ty: b.portrait ? .3 : .36, tz: 0, dist: b.portrait ? 7.3 : 4.35, fov: 34, cut: true, roll: 0 }, .8); b.camT.pitch = .34; b.camT.dist *= .86; await b.real(1.5); glowUp(b, e); e.play('charge', .2, 1.15); b.frame('heroB', { cut: true, k: 1.2 }); await b.real(1.2); b.toIdle(e, .25);
    // 먼저 예전처럼 받아 내려다 밀린다 → 비우기로 한다
    await b.flow([
      [e, a, { clip: 'cross', res: 'block', cam: 'wide', speed: 1.3 }],
      [e, a, { clip: 'double', res: ['block', 'block'], cam: 'wideR', speed: 1.4 }],
      [e, a, { clip: 'cleave', res: 'hit', heavy: true, cam: 'low', speed: 1.3, tail: 0.5, onHit: () => b.crack(X(a), 0, 1.4) }]]);
    b.caption('받는 것도, 맞서는 것도 힘이다. 힘으로는 이길 수 없다.', 2.8); await b.wait(0.3); await b.reset();
    b.detail(a, 'mist'); b.petals(V(X(a) + .5 * a.face, 1.25), 14, { v: .25, r: .5, h: .3, up: -.2, ttl: 4, size: .045, grav: .22 }); a.express(2, 1.3); await b.breath({ dur: 1.8, stand: false, text: '…비운다. 눈이 얹히면 놓던, 그 매화 가지처럼.' });
    const ghost = () => { a.trailT = .4; b.petals(V(X(a), .6), 12, { v: .7, ttl: 1.8, size: .05 }); };
    glowUp(b, e); await b.glare(e, 0, .6); b.apart(e, a, 2.7);
    // 뛰어 찌르는 창 밑으로 굴러 빠져나가 자리가 뒤바뀐다
    await b.attack(e, a, { clip: 'leap', res: 'dodge', dodge: 'roll', fly: true, cam: 'low', camO: { cut: true, ty: .17, hgt: 3.0, pitch: .085 }, speed: 1.2, name: '白虹貫日', sub: '백홍관일', keep: true, tail: .55, aim: () => V(X(e) + e.face * 1.6, .66, 0), onHit: () => { lance(b, e, a, 'over'); ghost(); b.nameEnd = Math.min(b.nameEnd, b.rt + .02); } });   /* 빛줄기가 글씨를 지나가던 것 */
    b.toIdle(e, .3); b.toIdle(a, .3); b.frame('wide', { cut: true }); await b.swap(.36);
    await b.flow([
      [e, a, { clip: 'sweep', res: 'dodge', dodge: 'weave', cam: 'wideR', speed: 1.35, tail: 0.18, onHit: ghost }],
      [a, e, { clip: 'cross', res: 'hit', cam: 'chaseA', camO: { cut: true }, speed: 1.35, tail: 0.3 }]]);
    b.frame('wide', { k: 4 }); b.toIdle(a, .25); b.caption('검이 닿지 않는다.', 2.2); await b.reset(0.3); glowUp(b, e);
    await b.flow([
      [e, a, { clip: 'twin', res: ['dodge', 'dodge'], dodge: ['weave', 'hop'], cam: 'wideR', camO: { cut: true, zoom: 1.08 }, speed: 1.4, tail: 0.18, onHit: ghost }],
      [a, e, { clip: 'rising', res: 'hit', cam: 'low', camO: { hgt: 1.55, ty: .52 }, speed: 1.35, tail: 0.3 }]]);
    b.caption('십 할의 내공이, 허공만 가른다.', 2.2); await b.reset(0.3); glowUp(b, e); e.express(0, 1.6, 1); b.frame('faceB', { cut: true, k: 1.5, w: .38, hgt: .3, yaw: 1.0 * e.face, pitch: -.02, tx: X(e) - e.face * .04, dty: .05, clear: false }); await b.real(.8);
    await b.attack(e, a, { clip: 'lunge', from: .4, speed: 1.45, res: 'dodge', dodge: 'side', cam: 'otsA', camO: { cut: true }, keep: true, tail: 0.2, aim: () => V(X(a) + e.face * .5, .4, -.4), onHit: () => { lance(b, e, a, 'side'); ghost(); } });
    await b.reset(.2); await b.cutin(a, 'sad', .65); b.title('落梅無聲', '낙매무성');
    await passCut(b, a, e); if (e.au) e.au.want = 0; e.play('gut', .1, .8); e.kv += a.face * 2.1; e.nod = -.3; b.after(.62, () => { if (e.curName === 'gut') e.cur.setEffectiveTimeScale(.12); e.kneel(.2, .5); });   /* 배를 감싸 쥐고 버티다가 무릎이 꺾인다. 고꾸라지는 동작(stagger)은 머리카락 뭉치만 보였다 */ a.rmK = 0; a.play('stand', .5);
    // 검이 손을 떠나 눈밭에 꽂힌다
    const d = a.face, sx = X(e) + d * .42, drop = b.disarm(e, sx, -.42, { t: .95, h: .75, n: 2 }).catch(() => {}); b.slow(.5, 1.5); b.frame('wideR', { k: 5, cut: true }); b.wait(.3).then(() => b.turn(e, .7)).catch(() => {}); await b.wait(.8);   // 비틀거리다 무진 쪽으로 돌아선다. 놓친 검은 두 사람 사이, 한 걸음 뒤로 떨어진다
    b.shotSpec = null; b.shot({ yaw: .34 * d, pitch: .1, tx: b.portrait ? (sx + X(e)) / 2 + d * .06 : sx + d * .09, ty: b.portrait ? .36 : .235, tz: -.4, dist: b.portrait ? 3 : 1.2, fov: 30, cut: true, roll: 0 }, 1); b.camSpin = .06; await drop; e.nod = 0; e.kneel(1, .55); b.scale = 1; b.slowT = 0; await b.real(.85);
    // 꿇은 사형의 목에 반 토막 검 끝이 닿는다
    a.lh = 1; a.deep = e.deep = 1; a.warped = true; a.x = X(e) + d * .6; a.kx = 0; a.face = -d; a.aim = 0; a.play('spin', 0, 1, 1.12); a.z = .2; e.kx = e.kv = 0; e.play('hit', 0, .5, .45); e.meet = { at: () => V(X(e) - e.face * .1, .04, .3), a: .01, b: .2, tip: true, hold: true }; b.frame('wide', { cut: true, k: 1.4, zoom: .95 }); await b.wait(.2); a.cur.paused = true; a.meet = { at: () => neckOf(e, a).add(V(a.face * -.005, .03, .06)), a: .25, b: .2, tip: true, hold: true, lim: 1.1 }; e.nod = .42; b.after(.3, () => b.tween(.45, k => { e.nod = .42 - .62 * k; }).catch(() => {})); e.express(1, 9, 1); b.dustSnow(X(e));   /* 숙인 채로 칼을 받고 나서 고개를 든다 */
    a.trem = .55; await b.real(.95); { const n = neckOf(e, a), g = (n.x - a.tip.x) * a.face; if (Math.abs(g) < .45) a.x += a.face * (g + .01); }   /* 반 토막이라 닿지 않던 칼끝을 목 앞까지 */ b.frame('neck', { cut: true, k: 1, w: b.portrait ? 1.3 : 1.0, hgt: .8, ty: .76, yaw: .12 * a.face });   /* 옆에서: 손, 칼날, 목이 한 줄에 놓인다. 등 뒤에서 찍으면 주먹이 턱을 가려 주먹질처럼 보였다 */ b.flat(a); await b.real(1.05); e.lookZ = 1.6; e.gz = 1; /* 옆얼굴로는 굳은 표정이 안 읽힌다: 고개를 화면 쪽으로 돌려 두 눈이 보이게 */ b.frame('faceB', { cut: true, k: 1, w: b.portrait ? .34 : .37, hgt: .37, fov: b.portrait ? 26 : 22, yaw: .36 * e.face, pitch: .08, tx: X(e) + e.face * (b.portrait ? .05 : .08), dty: -.02, clear: false, dof: () => headOf(e) }); b.P.dof = 1; await b.real(1);
    a.express(1, 2, .6); b.frame('closeA', { cut: true, k: 1, w: 1.05, hgt: .7, yaw: -.12 * a.face, pitch: .0, tx: X(a) + a.face * .26, clear: false }); await b.real(1.2); a.trem = 0; b.cine(false);
  },

  async final(b, a, e) {
    await b.intro('연무진', '남궁혁'); b.cine(true); glowUp(b, e, .8);
    const steam = b.fighters && setSteam(b, e);
    b.caption('걸음마다 눈이 녹아 김이 오른다. 내공 이 갑자.', 2.8); b.frame('heroB', { k: 1.2, cut: true }); await b.real(1.0);
    await b.cutin(e, 'smk', .55); b.apart(e, a, 2.6);
    await b.flow([
      [e, a, { clip: 'broad', res: 'dodge', dodge: 'hop', fly: true, cam: 'otsA', camO: { cut: true, ty: .72, pitch: -.09, hgt: 1.8 }, name: '覇天罡氣', sub: '패천강기', speed: 1.05, tail: 0.3, onHit: () => { b.frame('low', { cut: true, k: 3, yaw: -.42, hgt: 1.78, ty: .66 });   /* 내려찍고 몸이 돌아가 등이 보이던 쪽 대신 앞쪽에서 본다 */ crush(b, e, 5); } }],
      [a, e, { clip: 'cross', res: 'block', cam: 'wideR', speed: 1.35 }],
      [a, e, { clip: 'chop', res: 'block', cam: 'chaseA', camO: { cut: true }, speed: 1.4 }],
      [e, a, { clip: 'cleave', res: 'dodge', dodge: 'duck', cam: 'wideR', speed: 1.2, tail: 0.2, onHit: () => crush(b, e, 2) }]]);
    await b.attack(a, e, { clip: 'cleave', res: 'block', repel: true, heavy: true, cam: 'wide', keep: true, tail: 0.3, speed: 1.35, onHit: () => b.after(.16, () => { if (!b.dead) handCut(b, a); }) });
    b.caption('베이지 않는다. 강기가 벽처럼 서 있다.', 1.5); b.toIdle(e, 0.3); glowUp(b, e, 1);
    await b.wait(0.2);
    await b.flow([
      [e, a, { clip: 'chop', res: 'block', heavy: true, cam: 'wideR', speed: 1.2, onHit: () => crush(b, e, 3) }],
      [e, a, { clip: 'cleave', res: 'hit', hurt: 'heavy', heavy: true, finish: true, cam: 'low', speed: 1.2, tail: 0.62, onHit: () => { crush(b, e, 4); a.kv += e.face * 6.5;   /* 눈밭을 파며 밀려나 한쪽 무릎으로 버틴다. 예전에는 몸만 젖혔다가 곧바로 자세를 잡아 자막이 헛말처럼 들렸다 */
        for (let i = 0; i < 9; i++) b.after(.05 + i * .055, () => { if (!b.dead) b.dustSnow(X(a), 12, a.z); }); b.after(.3, () => { if (b.dead) return; a.kneel(1, .26); b.shake(.03); b.sfx('thud'); }); } }]]);
    a.express(1, 2.4, .8); b.frame('hero', { cut: true, k: 1, yaw: .62 * a.face, pitch: -.02, w: 1.2, hgt: 1.12, ty: .46, clear: false }); b.caption('힘으로는 이 갑자를 넘을 수 없다.', 2.2); a.deep = 1; await b.wait(.35); { const x0 = e.x, y0 = a.x; b.tween(.8, k => { const s = k * k * (3 - 2 * k); e.x = x0 - e.face * 1.15 * s; a.x = y0 - a.face * .22 * s; }); b.toIdle(e, .7); }   /* 맹주는 칼을 거두며 물러선다. 가까이 선 채로 자세를 되돌리면 칼이 무릎 꿇은 몸을 지나갔다 */ await b.wait(.95); a.deep = 0; a.kneel(0, .5); await b.wait(.35); await b.reset();
    b.detail(a, 'rise'); await b.breath({ dur: 2.1, stand: false, text: '…숨을 센다. 하나. 둘. 셋.' });
    const ghost = () => { a.trailT = .4; };
    await b.flow([
      [e, a, { clip: 'twin', res: ['dodge', 'dodge'], dodge: ['weave', 'duck'], cam: 'wide', speed: 1.3, tail: 0.2, onHit: () => { crush(b, e, 2); ghost(); } }],
      [a, e, { clip: 'whirl', res: 'hit', cam: 'low', camO: { cut: true, pitch: -.16, ty: .5 }, speed: 1.4, tail: 0.2 }],
      [e, a, { clip: 'sweep', res: 'dodge', dodge: 'side', cam: 'top', camO: { cut: true, zoom: b.portrait ? 1.3 : .86, pitch: b.portrait ? .62 : .5, ty: .46 }, speed: 1.3, tail: 0.18, onHit: () => { crush(b, e, 3); ghost(); } }]]);
    await b.reset(.15); b.title('落梅無聲', '낙매무성', 'left');
    await passCut(b, a, e, { wait: .42, hold: .55, fin: 'snow' }); e.play('heavy', .08, 1); e.kv += a.face * 2; if (e.au) e.au.want = .3;
    b.name.classList.remove('on'); b.nameEnd = 0; b.frame('wideR', { k: 5, cut: true }); b.caption('"이, 이놈이…!"', 1.8); await b.wait(0.9);
    // 서로 자리를 바꿔 다시 마주 선다
    b.toIdle(a, .3); await b.wait(.25);
    // 마지막 한 수: 맹주가 내공을 끌어모으고, 무진은 숨 한 번을 기다린다
    { const m = (X(a) + X(e)) / 2 * .4, s = Math.sign(X(a) - X(e)) || 1; a.face = -s; e.face = s; a.aim = e.aim = 0; b.warp(a, m + s * 1.05); b.warp(e, m - s * 1.05); a.play('idleG', 0); e.play('idleC', 0); a.update(0); e.update(0); }   // 돌아서는 순간은 얼굴 컷 뒤에 숨긴다. 자세를 먼저 셈해야 얼굴 자리가 맞는다(세로에서 빈 하늘이 잡혔다)
    glowUp(b, e, 1.25); b.frame('faceB', { k: 1.2, cut: true, w: .6, hgt: .56 }); b.caption('맹주가 이 갑자의 내공을 남김없이 끌어올린다.', 2.6); e.play('charge', 0.2, 0.9); e.gather = true; e.express(0, 3, .9); b.stage.gust += 1.5; await b.real(1.1);
    b.frame('wide', { k: 2, cut: true, zoom: 1.12, pitch: -.06 }); for (let i = 0; i < 6; i++) b.after(i * .16, () => { if (b.dead) return; const s = i % 2 ? 1 : -1; if (i < 2) b.flows.coil(V(X(e), 0, e.z), RED, { r: .40 + i * .2, h: 1.75 - i * .5, ttl: 1.35, turn: 1 }); else b.flows.rift(V(X(e) + s * .3, 0, -.25 - R() * .4), s, RED, { len: 1.1 + R() * .5, h: .3 + R() * .14, ttl: 1 }); b.crack(X(e) + s * .3 * i, -.1, 1.3); b.shake(.03 + i * .008); b.sfx('thud'); }); await b.real(1.5);
    b.flows.drop(); const ex = e.x; b.warp(e, ex + e.face * -1.5); b.frame('hero', { k: 2.5, cut: true, yaw: .35 * a.face }); a.play('focus', 0.3); await b.breath({ dur: 2.0, text: '눈 속에 이름은 없다. 다 내쉰다.' });
    e.gather = false; steam.off = true; if (e.au) { e.au.want = 0; } await b.cutin(a, 'blink', .7); if (e.au) e.au.k = 0; b.flows.drop(); b.parts.clearAdd();
    // 눈이 멎고 색이 빠진다. 먹선 한 줄
    b.warp(e, ex); b.frame('wide', { cut: true, zoom: 1.05 }); b.slow(.015, 99); b.ink(true, V(X(a), .7)); b.title('雪裏無名', '설리무명', 'ink'); b.sfx('wind'); await b.real(1.35);
    const dir = a.face, x1 = X(e) + dir * 1.02, x0 = a.x; b.scale = 1; b.slowT = 0; a.rmK = 0; a.play('chop', .05, 1.6, .2); a.trailT = .3; b.sfx('slash'); a.dash = true;
    await b.tween(.24, k => { a.x = x0 + (x1 - x0) * k; a.z = .36 * Math.sin(k * Math.PI); });
    a.dash = false; a.clearGhosts(); const p = V(X(e), .72, .3); b.slow(.02, 99); b.cuts(p, 1, { ink: true, color: 0x050505, s: 7, roll: -.22, ttl: .09 }); await b.real(1.25);   // 정적. 먹선만 남는다
    b.ink(false); b.scale = 1; b.slowT = 0; b.impactCut(2); b.breakSword(e, .4, { stick: [X(e) - dir * .85, .42] }); b.sfx('snap'); b.sfx('qi'); if (e.au) e.au.want = 0; e.au = null; e.play('stagger', 0.1, 0.36); a.play('stand', .4);
    b.impact(p, { big: true, ring: true, tint: SKY, dir }); b.shake(0.09); b.sfx('hit'); b.sfx('thud'); b.frame('wideR', Object.assign({ cut: true, k: 3, yaw: e.face * (b.portrait ? .8 : .3), spin: 0 }, b.portrait ? { tx: (X(a) + X(e)) / 2 + e.face * .22, zoom: .94 } : {})); b.slow(.3, 1.4);   /* 무너지는 사람의 얼굴 쪽에서 본다 */
    b.petals(V(X(e), .1), 90, { tile: TILE.snow, color: [1, 1, 1, .95], v: 2.6, r: 1.1, size: .045, ttl: 3, up: 1.3, grav: 1.1 });
    e.express(1, 2.4); await b.wait(.62); const kx = X(e);   // 무릎이 눈에 닿는다
    e.kneel(1, .5); e.nod = -.42; if (e.cur) e.cur.setEffectiveTimeScale(2.6);   /* 가장 깊이 굽는 자세는 빨리 지나간다: 고개가 몸 뒤로 사라지던 것 */ await b.wait(.5); b.scale = 1; b.slowT = 0; e.meet = { at: () => V(X(e) + e.face * .34, .02, .2), a: .4, b: .3, tip: true, hold: true, lim: .9 }; b.dustSnow(kx, 46); b.sfx('thud'); b.shake(.05); b.punch(8); await b.real(.75);
    b.shotSpec = null; b.shot({ yaw: .3, pitch: .1, tx: kx - dir * .85, ty: .15, tz: .4, dist: 1.25, fov: 30, cut: true, roll: 0 }, 1); b.camSpin = .06; await b.real(.8);   // 눈에 꽂힌 도의 끝
    b.face(a, { k: 1, w: .5, hgt: .44 }); e.root.visible = false; a.express(2, .5); b.puff(a, 12); await b.real(1.15); e.root.visible = true;   // 얼굴 뒤로 꿇은 사람의 등이 검은 덩어리로 걸리던 것
    a.face = -dir; a.aim = 0; a.trn = 0; a.play('stand', 0, 1, .6); a.x = X(a); a.kx = a.kv = 0; e.nod = -.3; b.frame('wide', { cut: true, k: 1, zoom: 1.0 }); b.frame('wide', { k: .8, cut: false, zoom: .84 }); a.deep = 1; b.tween(1.2, k => { a.nod = .16 * k; }).catch(() => {}); await b.real(1.7); b.cine(false);
  },
};
// 맹주 발밑의 눈이 녹아 김이 오른다
function setSteam(b, e) { const s = { off: false }; const go = () => { if (b.dead || s.off || e.down) return; b.parts.spawn([X(e) + (R() - .5) * .8, .06, -.4 - R() * .4], [(R() - .5) * .1, .2 + R() * .16, -.05], [1, .94, .92, .2], .17, 1.0, 0, .6, 0, { tile: TILE.smoke, grow: 1.9 }); if (R() < .5) b.parts.spawn([X(e) + (R() - .5) * .6, .03, .12 + R() * .1], [(R() - .5) * .2, .05, .05], [1, .95, .93, .16], .07, .45, 0, .6, 0, { tile: TILE.smoke, grow: 1.4 }); b.after(.12, go); }; go(); return s; }

// 화면에 나오는 글의 번역(한국어 원문 → 언어별). battle.js 의 tx()가 쓴다.
export const TR = {
  en: {
      "\"백리현—!!\"": "\"Baekri Hyeon—!!\"",
      "\"이, 이놈이…!\"": "\"You... you little...!\"",
      "…비운다. 눈이 얹히면 놓던, 그 매화 가지처럼.": "...Empty. Like the plum branch that lets its snow go.",
      "…숨을 센다. 하나. 둘. 셋.": "...Count your breaths. One. Two. Three.",
      "건너뛰기": "Skip",
      "걸음마다 눈이 녹아 김이 오른다. 내공 이 갑자.": "Snow melts to steam with every step. A hundred and twenty years of inner energy.",
      "검을 댄 손목부터 어깨까지 저려 온다.": "From wrist to shoulder, my arm goes numb.",
      "검이 닿지 않는다.": "The blade never reaches me.",
      "검이 부러졌다. 아버지의 검이.": "The sword broke. My father's sword.",
      "낙매무성": "Falling Plum, No Sound",
      "남궁혁": "Namgung Hyeok",
      "눈 속에 이름은 없다. 다 내쉰다.": "In the snow there are no names. Breathe all the way out.",
      "눈밭에 두 사람의 발자국만 남았다.": "Two sets of footprints in the snow. No one else's.",
      "늦었다. 숨이 찼다.": "Too late. I ran out of air.",
      "둘.": "Two.",
      "맞서는 것도 힘이다.": "Meeting it is force, too.",
      "맹주가 이 갑자의 내공을 남김없이 끌어올린다.": "The Alliance Leader draws up all hundred and twenty years of it.",
      "무림맹주": "Leader of the Martial Alliance",
      "무명 산골의 제자": "Pupil of a Nameless Mountain",
      "받는 것도, 맞서는 것도 힘이다. 힘으로는 이길 수 없다.": "Holding back is force. Meeting it is force. Force cannot win this.",
      "받아 내는 것은 힘이다.": "Holding it back is force.",
      "받아 낼 수 있는 무게가 아니었다.": "It was not a weight anyone could hold back.",
      "받지 않는다. 맞서지 않는다. 그저, 놓는다.": "Don't hold it back. Don't meet it. Just let go.",
      "백리현": "Baekri Hyeon",
      "백홍관일": "White Rainbow Pierces the Sun",
      "베이지 않는다. 강기가 벽처럼 서 있다.": "It won't cut. His inner energy stands like a wall.",
      "복면의 자객": "The Masked Assassin",
      "복면이 대숲 너머로 몸을 뺀다.": "The mask slips away beyond the bamboo.",
      "사형의 검에는 빈틈이 없다. 숨이 들고 나는 그 사이만 빼면.": "My brother's sword has no openings. Except between one breath and the next.",
      "설리무명": "Nameless in the Snow",
      "수백 개의 눈이 비무대로 모인다.": "Hundreds of eyes turn to the stage.",
      "숨": "breath",
      "숨으로 받아 낸다. 스승에게 배운 대로.": "Take it with breath, the way Teacher taught.",
      "숨을 고르는 중…": "Steadying the breath…",
      "숨이 다 나갔을 때, 딱 그때 벤다.": "Cut when your breath is all the way out. Exactly then.",
      "십 할의 내공이, 허공만 가른다.": "All his inner energy, cutting only air.",
      "연무진": "Yeon Mujin",
      "이르다. 힘이 들어갔다.": "Too early. I tensed up.",
      "이름 없는 검": "The Sword Without a Name",
      "청운문 대사형": "First Disciple of Cheongun",
      "청풍불진": "Clear Wind Sweeps the Dust",
      "팔 년 전 그 밤과 같은 복면. 손이 떨린다.": "The same mask as that night eight years ago. My hands shake.",
      "패천강기": "Heaven-Conquering Qi",
      "하나, 둘, 셋. 길게 내쉰다.": "One, two, three. A long breath out.",
      "하나.": "One.",
      "흑의인": "Man in Black",
      "힘으로는 이 갑자를 넘을 수 없다.": "Force alone cannot overcome a hundred and twenty years."
  },
};
