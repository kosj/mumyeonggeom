// 전투별 안무. b = Battle, a = 무진, e = 상대. 조작은 없다: 숨 한 번(breath)은 화면이 느려지는 박자로만 쓰고, 고민은 자막으로 흘린다.
// 이름난 초식은 저마다 다른 그림을 가진다: 청풍불진 = 바람 띠와 잎, 백홍관일 = 하늘을 꿰는 금빛 창, 낙매무성 = 지나간 뒤 늦게 터지는 꽃잎,
// 패천강기 = 땅에서 솟는 붉은 기둥, 설리무명 = 멎은 눈과 수묵 화면
import * as THREE from 'three';
import { TILE } from './fx.js';
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), X = f => f.x + f.kx, R = Math.random;
const GOLD = 0xffc45a, RED = 0xff4a2a, SKY = 0x9fe0ff, ROSE = 0xffb6c8;

// ---- 초식마다의 그림
const wind = (b, a, e, o = {}) => {   // 청풍불진: 휘두른 뒤로 바람이 감겨 나가고 잎이 쓸려 간다
  const x0 = X(a) - a.face * .3, x1 = (e ? X(e) : X(a)) + a.face * (o.far || 1.6), leaf = b.arena.fx === 'petal' ? TILE.petal : b.arena.fx === 'fly' ? TILE.bamboo : TILE.maple, col = { [TILE.petal]: [1, .76, .84, 1], [TILE.bamboo]: [.42, .66, .46, 1], [TILE.maple]: [.95, .48, .16, 1] }[leaf];
  b.flows.wind(x0, x1, o.y || .68, SKY, { n: 5, r: .46, w: .13, ttl: .85 }); b.stage.gust += a.face * 1.6;
  b.petals(V((x0 + x1) / 2, .4), 34, { tile: leaf, color: col, r: .9, v: 1.1, dx: a.face * 2.6, size: .062, ttl: 1.9, grav: .7, drag: 1.1 });
};
const lance = (b, e, a) => {   // 백홍관일: 칼끝에서 금빛 창이 상대 너머까지 꿰뚫는다
  const p0 = V(X(e) + e.face * .3, .68), p1 = V(X(e) + e.face * 3.6, .62); b.flows.lance(p0, p1, GOLD, { w: .85, ttl: .6 }); b.sfx('qi'); b.shock(p0, .022); b.stage.light(p0, [1, .72, .3], 2.6); b.pl.position.set(X(a), .8, .4); b.pl.color.set(GOLD); b.pl.intensity = 3;
  for (let i = 0; i < 26; i++) b.parts.spawn([p0.x + (p1.x - p0.x) * R(), .66 + (R() - .5) * .2, (R() - .5) * .3], [e.face * (2 + R() * 3), (R() - .5) * .8, 0], [1, .8, .42, 1], .02, .5, 0, 1.6, 0, { tile: TILE.spark, stretch: .09, add: 1, glow: 4 });
};
const crush = (b, f, n = 4, dir) => {   // 패천강기: 내리친 자리에서 바닥이 갈라지며 기둥이 줄지어 솟는다
  const x = f.tip.x, d = dir || f.face; b.crack(x, 0, 2); b.shake(.08); b.sfx('thud'); if (n > 2) b.sfx('qi'); b.bursts.add('ring', V(x, .012), { s0: .4, s1: 4.2, ttl: .6, color: RED, a: .85, glow: 1.4 });
  for (let i = 0; i < n; i++) b.after(i * .055, () => { if (b.dead) return; const p = V(x + d * i * .46, 0, (i % 2 ? .22 : -.18)); b.flows.pillar(p, RED, { h: 1.7 + R() * .8, w: .62 + i * .08, ttl: .62 }); if (i % 2) b.crack(p.x, p.z, 1.1); b.parts.burst(p, 9, { speed: 1.6, color: [1, .36, .16, 1], size: .026, ttl: .8, grav: -.6, drag: 1.2, up: 2.2, tile: TILE.spark, stretch: .06, add: 1, glow: 4 }); b.shake(.04); });
};
const glowUp = (b, e, k = 1) => { b.sfx('gather'); if (e.au) e.au.want = k; for (let i = 0; i < 16; i++) b.aura(e, e.conf.aura ? [1, .3, .15, .9] : [1, .82, .42, .9], 1); };
// 낙매무성: 소리 없이 지나간다. 한 박자 뒤, 지나간 자리에서 금이 벌어지고 꽃잎이 터진다
const passCut = async (b, a, e, o = {}) => {
  b.P.hushT = 1; b.petals(V(X(a), .7), 26, { v: .5, ttl: 3, size: .05, color: [1, .8, .86, 1] }); a.play('focus', .18); b.frame('wide', { k: 7, zoom: .92 }); await b.real(o.wait || .42);
  const x0 = a.x, x1 = e.x + e.kx + a.face * 1.02, z0 = a.z; a.play('lunge', .05, 1.5, .9); a.rmK = 0; a.trailT = .5; b.sfx('whoosh'); b.speed(true, true); b.zoomBlur(.03); a.z = z0; a.dash = true;
  await b.tween(.2, k => { a.x = x0 + (x1 - x0) * k; a.z = .34 * Math.sin(k * Math.PI); });
  a.dash = false; b.speed(false); a.kv = a.face * 1.2; b.slow(.12, 9); e.cur.paused = true; await b.real(o.hold || .6);   // 정적: 아무 일도 없었던 것 같다
  b.scale = 1; b.slowT = 0; b.P.hushT = 0; e.cur.paused = false; const p = V(X(e), .72, .06); b.cuts(p, o.n || 6, { color: ROSE, follow: e, gap: .045 }); await b.real(.24);
  b.sfx('qi'); if (o.big !== false) b.impactCut(2); b.impact(p, { big: true, tint: ROSE, dir: a.face, follow: e }); b.petals(p, 70, { v: 2.4, ttl: 2.8, r: .2, size: .07, grav: .45 }); b.flows.dome(p, ROSE, { s0: .2, s1: 1.6, ttl: .5 }); b.sfx('hit'); b.sfx('thud'); b.shake(.07); b.hitstop(.16); b.punch(22); e.flash.value.w = .8;
};
const split = (b, p, o) => {   // 낙엽·눈송이가 둘로 갈라진다
  b.hitstop(0.12); b.shock(p, .012); b.cuts(p, 1, { s: .7, roll: .5, ttl: .4 });
  for (const s of [-1, 1]) b.parts.spawn([p.x, p.y, p.z], [0.3 * s, 0.28, 0.1 * s], o.col, o.size || .09, 2.6, 0.7, 0.6, 0, { tile: o.tile, spin: 3 * s, flip: 2 });
  b.parts.burst(p, 10, { speed: 1, color: [1, 1, 1, .9], size: .02, ttl: 0.5, grav: 1, drag: 1, tile: TILE.spark, stretch: .05, add: 1, glow: 2 });
};
const solo = async (b, a, o) => {
  a.idleName = 'focus'; a.x = -1.7; b.frame('crane', { cut: true, w: 3.2, hgt: 2.9 }); b.cine(true); b.frame('soloB', { k: .8, cut: false });
  b.after(.4, () => b.caption(o.open, 3.2)); { const q = b.run(a, -.1, 1.5); a.trailT = 0; await q; } a.play('stand', .35); await b.real(.35); b.puff(a, 8); b.frame('faceA', { cut: true, k: 1 }); await b.real(1.1); a.play('focus', .4);
  const clips = ['chop', 'whirl', 'lunge'], cams = ['solo', 'soloB', 'hero'];
  for (let i = 0; i < 3; i++) {
    b.frame(cams[i], { k: 2.5, cut: i === 0 });
    const p = b.strikePoint(a, clips[i]);
    const tgt = b.parts.spawn([p.x, p.y + 0.4, p.z], [0, -0.22, 0], o.col, o.size || .09, 4, 0, 0, 0, { tile: o.tile, spin: 1.5, flip: 1 });
    await b.breath({ dur: 1.0 - i * 0.12 });
    b.parts.kill(tgt); if (o.slow || i === 2) b.slow(0.5, 1.2);
    await b.attack(a, null, { clip: clips[i], res: 'air', speed: 1.2, tail: 0.6, fly: i === 1, keep: i === 2, onHit: () => { split(b, p, o); b.sfx('clash2'); if (i === 2) o.last(p); } });
    if (i < 2) { b.caption(o.lines[i], 2); a.face = 1; if (Math.abs(a.x) > 0.9) await b.move(a, -.2, .5); }
    await b.wait(0.12);
  }
  b.frame('hero', { k: 1.6, zoom: 0.9 }); b.title(o.big, o.sub); await b.wait(2.4); b.cine(false);
};

export const SCRIPTS = {
  train: (b, a) => solo(b, a, { open: '숨이 다 나갔을 때, 딱 그때 벤다.', lines: ['하나.', '둘.'], col: [0.95, 0.46, 0.16, 1], tile: TILE.maple, size: .12, big: '淸風拂塵', sub: '청풍불진', last: () => wind(b, a, null, { far: 2.6 }) }),
  awaken: (b, a) => solo(b, a, { open: '받지 않는다. 맞서지 않는다. 그저, 놓는다.', lines: ['버티지 않는다.', '눈이 얹히면, 놓는다.'], col: [1, 1, 1, 1], tile: TILE.snow, big: '落梅無聲', sub: '낙매무성', slow: true, last: p => { b.petals(p, 60, { v: 1.7, ttl: 3.2, r: .3, size: .065, grav: .35 }); b.flows.dome(V(a.x, .1), ROSE, { s0: .4, s1: 2.4, ttl: .8 }); b.P.hushT = 1; b.after(1.3, () => { b.P.hushT = 0; }); } }),

  async bamboo(b, a, e) {
    await b.intro('연무진', '흑의인'); b.cine(true);
    const fell = (n = 3, y = .8) => { const c = b.stage.cutBamboo(X(e), y, n); c.forEach((p, i) => b.after(i * .05, () => { b.cuts(p, 1, { s: 1.1, roll: .3, ttl: .35, color: 0xcfe6ff }); b.petals(p, 8, { tile: TILE.bamboo, color: [.4, .62, .44, 1], v: 1.2, size: .07, ttl: 2.4 }); })); if (c.length) b.sfx('bamboo'); };
    b.caption('팔 년 전 그 밤과 같은 복면. 손이 떨린다.', 2.4); b.frame('faceA', { cut: true, k: 1 }); await b.real(1.1); b.frame('low', { cut: true });
    // 복면이 뛰어올라 내려찍는다 → 물러서며 피하고, 헛나간 칼에 대나무가 베여 넘어간다
    await b.flow([
      [e, a, { clip: 'leap', res: 'dodge', dodge: 'hop', fly: true, cam: 'low', speed: 1.1, onHit: () => fell(3, .9) }],
      [e, a, { clip: 'cross', res: 'dodge', dodge: 'duck', cam: 'wide', speed: 1.2, onHit: () => fell(2, .62) }],
      [e, a, { clip: 'cleave', res: 'block', cam: 'chaseA', speed: 1.2, tail: 0.25 }]]);
    b.frame('faceA', { k: 3, cut: true }); await b.breath({ dur: 1.2, text: '하나, 둘, 셋. 길게 내쉰다.' });
    await b.flow([
      [a, e, { clip: 'chop', res: 'block', cam: 'low', speed: 1.25 }],
      [e, a, { clip: 'cross', res: 'dodge', dodge: 'weave', speed: 1.25, tail: 0.02 }]]);
    await b.cutin(a, 'ser', .6);
    await b.attack(a, e, { clip: 'lunge', res: 'hit', speed: 1.3, cam: 'wide', name: '淸風拂塵', sub: '청풍불진', tail: 0.45, keep: true, onHit: () => wind(b, a, e) });
    await b.reset(0.3);
    await b.flow([
      [e, a, { clip: 'twin', res: ['block', 'dodge'], dodge: 'side', cam: 'chaseB', speed: 1.35, tail: 0.02 }],
      [a, e, { clip: 'cross', res: 'block', cam: 'low', speed: 1.3 }]]);
    await b.attack(a, e, { clip: 'rising', res: 'hit', heavy: true, finish: true, cam: 'wideR', speed: 1.3, onHit: () => fell(2, 1.1) });
    b.caption('복면이 대숲 너머로 몸을 뺀다.', 2.4); b.frame('wide', { k: 2.4 }); await b.wait(0.35);
    b.smoke(V(X(e), .35)); b.sfx('whoosh'); e.trailT = 1; e.face = 1; b.shotSpec = null; await b.run(e, 4.2, 3.6); await b.wait(0.3); b.cine(false);
  },

  async spar(b, a, e) {
    await b.intro('연무진', '백리현'); b.cine(true);
    b.caption('"내공은 삼 할만 쓰마. 마음껏 들어오너라."', 2.6); b.frame('heroB', { cut: true, k: 1.2 }); await b.real(1.3); b.frame('wide', { cut: true });
    // 무진이 먼저 들어간다: 막고, 흘리고, 되받아치는 합이 끊기지 않는다
    await b.flow([
      [a, e, { clip: 'cross', res: 'block', cam: 'wide', speed: 1.2 }],
      [a, e, { clip: 'chop', res: 'block', speed: 1.25 }],
      [e, a, { clip: 'cleave', res: 'dodge', dodge: 'side', cam: 'chaseA', speed: 1.25, tail: 0.02 }],
      [a, e, { clip: 'cross', res: 'dodge', dodge: 'duck', speed: 1.3, tail: 0.02 }],
      [e, a, { clip: 'chop', res: 'block', cam: 'low', speed: 1.3, tail: 0.3 }]]);
    b.caption('사형의 검에는 빈틈이 없다. 숨이 들고 나는 그 사이만 빼면.', 3); await b.reset(0.35);
    b.frame('faceA', { k: 3, cut: true }); await b.breath({ dur: 1.15 });
    await b.flow([
      [a, e, { clip: 'leap', res: 'block', fly: true, heavy: true, cam: 'low', speed: 1.15 }],
      [e, a, { clip: 'cross', res: 'dodge', dodge: 'weave', cam: 'wideR', speed: 1.3, tail: 0.02 }],
      [a, e, { clip: 'twin', res: ['block', 'block'], cam: 'chaseB', speed: 1.4, tail: 0.02 }]]);
    await b.cutin(e, 's', .55); glowUp(b, e, .8);
    await b.attack(e, a, { clip: 'lunge', res: 'dodge', dodge: 'side', cam: 'wideR', name: '白虹貫日', sub: '백홍관일', speed: 1.3, tail: 0.1, keep: true, onHit: () => { lance(b, e, a); b.petals(V(X(a), .5), 40, { dx: e.face * 2.4, v: 1.2 }); } });
    if (e.au) e.au.want = 0; await b.reset(.25); b.frame('faceA', { k: 3, cut: true }); await b.breath({ dur: 0.9 });
    // 사형의 검은 허공을 가르고, 무진의 검은 목 한 치 앞에서 멎는다
    await b.attack(e, a, { clip: 'cleave', res: 'dodge', dodge: 'duck', cam: 'wideR', speed: 1.3, tail: 0.12, keep: true });
    b.slow(.6, .5); e.play('hit', .3, .55);
    await b.attack(a, e, { clip: 'spin', res: 'stop', cam: 'wide', camO: { k: 6, zoom: 0.62, ty: 0.7 }, name: '淸風拂塵', sub: '청풍불진', hold: 0.3, keep: true, speed: 1.5, onHit: () => { e.cur.paused = true; wind(b, a, e, { far: 2.4, y: .8 }); } });
    b.caption('검 끝이, 목 한 치 앞에서 멈췄다.', 3); b.frame('faceB', { k: 1.4, w: .8, hgt: .62, tx: X(e) - .16, ty: .84, zoom: 1.1 }); await b.real(2.6); b.cine(false);
  },

  async betray(b, a, e) {
    await b.intro('연무진', '백리현'); b.cine(true);
    b.caption('"백리현—!!"', 1.6); await b.cutin(a, 'cry', .7);
    await b.flow([
      [a, e, { clip: 'leap', res: 'block', fly: true, heavy: true, cam: 'low', speed: 1.2 }],
      [a, e, { clip: 'cleave', res: 'block', cam: 'chaseB', speed: 1.4, tail: 0.02 }],
      [a, e, { clip: 'cross', res: 'dodge', dodge: 'side', speed: 1.4, tail: 0.02 }]]);
    await b.attack(a, e, { clip: 'chop', speed: 1.4, res: 'block', heavy: true, repel: true, cam: 'wide' });
    b.caption('삼 할이 아니었다. 검을 댄 손목부터 어깨까지 얼어붙는다.', 3); await b.wait(0.3); await b.reset();
    glowUp(b, e); e.play('charge', .2, 1.1); b.frame('heroB', { cut: true, k: 1 }); await b.real(1.0); b.toIdle(e, .3);
    b.frame('faceA', { k: 3, cut: true }); await b.breath({ dur: 1.2, text: '숨으로 받아 낸다. 스승에게 배운 대로.' });
    await b.cutin(e, 'smk', .65);
    await b.flow([
      [e, a, { clip: 'leap', res: 'block', fly: true, heavy: true, cam: 'low', name: '白虹貫日', sub: '백홍관일', speed: 1.2, onHit: () => { lance(b, e, a); b.crack(X(a), 0, 1.9); b.caption('받아 낼 수 있는 무게가 아니었다.', 2.4); } }],
      [e, a, { clip: 'cross', res: 'hit', cam: 'chaseA', speed: 1.3, tail: 0.05 }],
      [e, a, { clip: 'cleave', res: 'hit', heavy: true, noslow: true, finish: true, cam: 'wide', speed: 1.25, tail: 0.5,
        onHit: () => { b.breakSword(a, 0.48); b.sfx('snap'); b.slow(0.16, 1.6); /* 아버지의 검이 반으로 부러지고 칼끝이 날아간다 */ } }]]);
    b.caption('검이 부러졌다. 아버지의 검이.', 2.8); b.P.hushT = .8; b.frame('faceA', { k: 1.5, cut: true, w: .6, hgt: .5 }); await b.wait(1.0); b.P.hushT = 0; await b.reset(0.15);
    await b.attack(e, a, { clip: 'lunge', res: 'hit', heavy: true, down: true, finish: true, cam: 'wideR', keep: true, tail: 0.8, speed: 1.3, onHit: () => lance(b, e, a) });
    b.frame('wide', { k: 1.6, zoom: 0.9 }); e.play('stand', 0.6); b.unaim(e, 0.6); if (e.au) e.au.want = 0;
    b.caption('"숨으로 치는 검이라. 허나 강호는 내공이다, 무진아."', 3); await b.real(2.8); b.cine(false);
  },

  async hyun(b, a, e) {
    await b.intro('연무진', '백리현'); b.cine(true);
    b.caption('"이번엔 십 할로 간다."', 2); glowUp(b, e); b.frame('heroB', { cut: true, k: 1.2 }); await b.real(1.3);
    // 먼저 예전처럼 받아 내려다 밀린다 → 비우기로 한다
    await b.flow([
      [e, a, { clip: 'cross', res: 'block', cam: 'wide', speed: 1.3 }],
      [e, a, { clip: 'chop', res: 'block', cam: 'chaseA', speed: 1.35 }],
      [e, a, { clip: 'cleave', res: 'hit', heavy: true, cam: 'low', speed: 1.3, tail: 0.5, onHit: () => b.crack(X(a), 0, 1.4) }]]);
    b.caption('받는 것도, 맞서는 것도 힘이다. 힘으로는 이길 수 없다.', 2.8); await b.wait(0.3); await b.reset();
    b.frame('faceA', { k: 3, cut: true }); await b.breath({ dur: 1.5, text: '…비운다. 스승의 매화 가지를 떠올린다.' });
    const ghost = () => { a.trailT = .4; b.petals(V(X(a), .6), 12, { v: .7, ttl: 1.8, size: .05 }); };
    glowUp(b, e); await b.cutin(e, 'ang', .55);
    await b.flow([
      [e, a, { clip: 'leap', res: 'dodge', dodge: 'hop', fly: true, cam: 'low', speed: 1.2, name: '白虹貫日', sub: '백홍관일', onHit: () => { lance(b, e, a); ghost(); } }],
      [e, a, { clip: 'cross', res: 'dodge', dodge: 'weave', cam: 'wideR', speed: 1.35, tail: 0.0, onHit: ghost }],
      [a, e, { clip: 'cross', res: 'hit', cam: 'chaseB', speed: 1.35, tail: 0.3 }]]);
    b.caption('검이 닿지 않는다.', 2.2); await b.reset(0.3); glowUp(b, e);
    await b.flow([
      [e, a, { clip: 'twin', res: ['dodge', 'dodge'], dodge: ['duck', 'side'], cam: 'chaseA', speed: 1.45, tail: 0.0, onHit: ghost }],
      [a, e, { clip: 'rising', res: 'hit', cam: 'wide', speed: 1.35, tail: 0.3 }]]);
    b.caption('십 할의 내공이, 허공만 가른다.', 2.2); await b.reset(0.3); glowUp(b, e); b.frame('faceB', { cut: true, k: 1.5 }); await b.real(.8);
    await b.attack(e, a, { clip: 'lunge', speed: 1.45, res: 'dodge', dodge: 'side', cam: 'wideR', keep: true, tail: 0.1, onHit: () => { lance(b, e, a); ghost(); } });
    await b.reset(.2); await b.cutin(a, 'ser', .7); b.title('落梅無聲', '낙매무성');
    await passCut(b, a, e); e.down = true; if (e.au) e.au.want = 0; e.play('fall', .1, .9); a.rmK = 0; a.play('stand', .5);
    b.slow(.35, 1.1); b.frame('wideR', { k: 5, cut: true }); await b.real(1.3); e.sword.visible = false;   // 쓰러지며 검을 놓친다
    b.frame('wide', { k: 1.5, zoom: 0.85 }); b.caption('사형의 검이 눈 위에 떨어졌다.', 3); await b.real(2.6); b.cine(false);
  },

  async final(b, a, e) {
    await b.intro('연무진', '남궁혁'); b.cine(true); glowUp(b, e, .8);
    const steam = b.fighters && setSteam(b, e);
    b.caption('걸음마다 눈이 녹아 김이 오른다. 내공 이 갑자.', 2.8); b.frame('heroB', { k: 1.2, cut: true }); await b.real(1.0);
    await b.cutin(e, 'smk', .55);
    await b.flow([
      [e, a, { clip: 'leap', res: 'dodge', dodge: 'hop', fly: true, cam: 'low', name: '覇天罡氣', sub: '패천강기', speed: 1.1, tail: 0.15, onHit: () => crush(b, e, 5) }],
      [a, e, { clip: 'cross', res: 'block', cam: 'chaseA', speed: 1.35 }],
      [a, e, { clip: 'chop', res: 'block', speed: 1.4 }],
      [e, a, { clip: 'cleave', res: 'dodge', dodge: 'duck', cam: 'wideR', speed: 1.2, tail: 0.02, onHit: () => crush(b, e, 2) }]]);
    await b.attack(a, e, { clip: 'cleave', res: 'block', repel: true, heavy: true, cam: 'wide', keep: true, tail: 0.3, speed: 1.35 });
    b.flows.dome(V(X(e), .1), RED, { s0: .6, s1: 1.5, ttl: .9 }); b.caption('베이지 않는다. 강기가 벽처럼 서 있다.', 2.4); b.toIdle(e, 0.3); glowUp(b, e, 1);
    await b.wait(0.2);
    await b.flow([
      [e, a, { clip: 'chop', res: 'block', heavy: true, cam: 'chaseA', speed: 1.2, onHit: () => crush(b, e, 3) }],
      [e, a, { clip: 'cleave', res: 'hit', heavy: true, finish: true, cam: 'low', speed: 1.2, tail: 0.5, onHit: () => crush(b, e, 5) }]]);
    b.caption('힘으로는 이 갑자를 넘을 수 없다.', 2.6); await b.wait(0.35); await b.reset();
    b.frame('faceA', { k: 3, cut: true }); await b.breath({ dur: 1.5, text: '…숨을 센다. 하나. 둘. 셋.' });
    const ghost = () => { a.trailT = .4; };
    await b.flow([
      [e, a, { clip: 'twin', res: ['dodge', 'dodge'], dodge: ['weave', 'duck'], cam: 'wideR', speed: 1.3, tail: 0.02, onHit: () => { crush(b, e, 2); ghost(); } }],
      [a, e, { clip: 'cross', res: 'hit', cam: 'chaseB', speed: 1.4, tail: 0.02 }],
      [e, a, { clip: 'chop', res: 'dodge', dodge: 'side', cam: 'low', speed: 1.3, tail: 0.0, onHit: () => { crush(b, e, 3); ghost(); } }]]);
    await b.reset(.15); await b.cutin(a, 'ang', .55); b.title('落梅無聲', '낙매무성');
    await passCut(b, a, e, { wait: .3, hold: .45, n: 5 }); e.play('heavy', .08, 1); e.kv += a.face * 2; if (e.au) e.au.want = .3;
    b.frame('wideR', { k: 5, cut: true }); b.caption('"이, 이놈이…!"', 1.8); await b.wait(0.9);
    // 서로 자리를 바꿔 다시 마주 선다
    a.face = -a.face; e.face = -e.face; a.aim = e.aim = 0; await b.reset(.5);
    // 마지막 한 수: 맹주가 내공을 끌어모으고, 무진은 숨 한 번을 기다린다
    glowUp(b, e, 1.25); b.frame('faceB', { k: 1.2, cut: true, w: .6, hgt: .56 }); b.caption('맹주가 이 갑자의 내공을 남김없이 끌어올린다.', 2.6); e.play('charge', 0.2, 0.9); e.gather = true; b.stage.gust += 1.5; await b.real(1.1);
    b.frame('wide', { k: 2, cut: true, zoom: 1.12, pitch: -.06 }); for (let i = 0; i < 6; i++) b.after(i * .16, () => { if (b.dead) return; const s = i % 2 ? 1 : -1; b.flows.pillar(V(X(e) + s * (.35 + i * .13), 0, -.3 - R() * .5), RED, { h: 2.6, w: .8, ttl: 1 }); b.crack(X(e) + s * .3 * i, -.1, 1.3); b.shake(.03 + i * .008); b.sfx('thud'); }); await b.real(1.5);
    b.frame('hero', { k: 2.5, cut: true, yaw: -.3 }); a.play('focus', 0.3); await b.breath({ dur: 2.0, text: '눈 속에 이름은 없다. 다 내쉰다.' });
    e.gather = false; steam.off = true; await b.cutin(a, 'ser', .75);
    // 눈이 멎고 색이 빠진다. 먹선 한 줄
    b.frame('wide', { cut: true, zoom: 1.05 }); b.slow(.015, 99); b.ink(true, V(X(a), .7)); b.title('雪裏無名', '설리무명'); b.sfx('wind'); await b.real(1.35);
    const dir = a.face, x1 = X(e) + dir * 1.02, x0 = a.x; b.scale = 1; b.slowT = 0; a.rmK = 0; a.play('chop', .05, 1.6, .2); a.trailT = .3; b.sfx('slash'); a.dash = true;
    await b.tween(.24, k => { a.x = x0 + (x1 - x0) * k; a.z = .36 * Math.sin(k * Math.PI); });
    a.dash = false; const p = V(X(e), .72, .3); b.slow(.02, 99); b.cuts(p, 1, { ink: true, color: 0x050505, s: 7, roll: -.22, ttl: .09 }); await b.real(1.25);   // 정적. 먹선만 남는다
    b.ink(false); b.scale = 1; b.slowT = 0; b.impactCut(2); b.breakSword(e, .4); b.sfx('snap'); b.sfx('qi'); if (e.au) e.au.want = 0; e.au = null; e.play('stagger', 0.1, 0.7); a.play('stand', .4);
    b.impact(p, { big: true, ring: true, tint: SKY, dir }); b.flows.dome(p, 0xffffff, { s0: .3, s1: 3.4, ttl: .8 }); b.shake(0.09); b.sfx('hit'); b.sfx('thud'); b.frame('wideR', { cut: true, k: 3 }); b.slow(.3, 1.4);
    b.petals(V(X(e), .1), 90, { tile: TILE.snow, color: [1, 1, 1, .95], v: 2.6, r: 1.1, size: .045, ttl: 3, up: 1.3, grav: 1.1 });
    await b.wait(1.1); e.cur.paused = true; b.frame('wide', { k: 1.1, zoom: .92 });
    b.caption('이 갑자의 내공이, 숨 한 번에 베였다.', 3.2); await b.real(3.2); b.cine(false);
  },
};
// 맹주 발밑의 눈이 녹아 김이 오른다
function setSteam(b, e) { const s = { off: false }; const go = () => { if (b.dead || s.off || e.down) return; b.parts.spawn([X(e) + (R() - .5) * .5, .06, (R() - .5) * .3], [(R() - .5) * .1, .35 + R() * .3, 0], [1, .94, .92, .22], .16, 1.4, 0, .6, 0, { tile: TILE.smoke, grow: 2 }); b.after(.12, go); }; go(); return s; }

// 화면에 나오는 글의 번역(한국어 원문 → 언어별). battle.js 의 tx()가 쓴다.
export const TR = {
  en: {
      "\"내공은 삼 할만 쓰마. 마음껏 들어오너라.\"": "\"I'll use only thirty percent. Come at me with everything.\"",
      "\"백리현—!!\"": "\"Baekri Hyeon—!!\"",
      "\"숨으로 치는 검이라. 허나 강호는 내공이다, 무진아.\"": "\"A sword that strikes with breath. But the martial world runs on inner energy, Mujin.\"",
      "\"이, 이놈이…!\"": "\"You... you little...!\"",
      "\"이번엔 십 할로 간다.\"": "\"This time, I hold nothing back.\"",
      "…비운다. 스승의 매화 가지를 떠올린다.": "...Empty yourself. Remember Master's plum branch.",
      "…숨을 센다. 하나. 둘. 셋.": "...Count your breaths. One. Two. Three.",
      "걸음마다 눈이 녹아 김이 오른다. 내공 이 갑자.": "Snow melts to steam with every step. Two cycles of inner energy.",
      "검 끝이, 목 한 치 앞에서 멈췄다.": "The blade stopped an inch from his throat.",
      "검이 닿지 않는다.": "The blade never reaches me.",
      "검이 부러졌다. 아버지의 검이.": "The sword broke. My father's sword.",
      "낙매무성": "Falling Plum, No Sound",
      "남궁혁": "Namgung Hyeok",
      "눈 속에 이름은 없다. 다 내쉰다.": "In the snow there are no names. Breathe all the way out.",
      "눈이 얹히면, 놓는다.": "When the snow settles, let go.",
      "둘.": "Two.",
      "맹주가 이 갑자의 내공을 남김없이 끌어올린다.": "The Alliance Leader draws up every drop of two cycles of inner energy.",
      "받는 것도, 맞서는 것도 힘이다. 힘으로는 이길 수 없다.": "Withstanding is force. Meeting it is force. Force cannot win this.",
      "받아 낼 수 있는 무게가 아니었다.": "It was not a weight anyone could withstand.",
      "받지 않는다. 맞서지 않는다. 그저, 놓는다.": "Don't withstand it. Don't meet it. Just let go.",
      "백리현": "Baekri Hyeon",
      "백홍관일": "White Rainbow Pierces the Sun",
      "버티지 않는다.": "Don't hold on.",
      "베이지 않는다. 강기가 벽처럼 서 있다.": "It won't cut. His qi stands like a wall.",
      "복면이 대숲 너머로 몸을 뺀다.": "The mask slips away beyond the bamboo.",
      "사형의 검에는 빈틈이 없다. 숨이 들고 나는 그 사이만 빼면.": "My brother's sword has no openings. Except between one breath and the next.",
      "사형의 검이 눈 위에 떨어졌다.": "My brother's sword fell into the snow.",
      "삼 할이 아니었다. 검을 댄 손목부터 어깨까지 얼어붙는다.": "That was not thirty percent. From wrist to shoulder, my arm goes numb.",
      "설리무명": "Nameless in the Snow",
      "숨으로 받아 낸다. 스승에게 배운 대로.": "Take it with breath, the way Master taught.",
      "숨이 다 나갔을 때, 딱 그때 벤다.": "Cut when your breath is all the way out. Exactly then.",
      "십 할의 내공이, 허공만 가른다.": "All his inner energy, cutting only air.",
      "연무진": "Yeon Mujin",
      "이 갑자의 내공이, 숨 한 번에 베였다.": "Two cycles of inner energy, cut through in a single breath.",
      "청풍불진": "Clear Wind Sweeps the Dust",
      "팔 년 전 그 밤과 같은 복면. 손이 떨린다.": "The same mask as that night eight years ago. My hands shake.",
      "패천강기": "Heaven-Conquering Qi",
      "하나, 둘, 셋. 길게 내쉰다.": "One, two, three. A long breath out.",
      "하나.": "One.",
      "흑의인": "Man in Black",
      "무명 산골의 제자": "Pupil of a Nameless Mountain",
      "이름 없는 검": "The Sword Without a Name",
      "청운문 대사형": "First Disciple of Cheongun",
      "복면의 자객": "The Masked Assassin",
      "무림맹주": "Lord of the Martial Alliance",
      "힘으로는 이 갑자를 넘을 수 없다.": "Force alone cannot overcome two cycles of inner energy.",
      "숨": "breath",
      "건너뛰기": "Skip",
      "숨을 고르는 중…": "Steadying the breath…"
  },
};
