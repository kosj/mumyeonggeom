// 무명검 3D 전투. window.VNBattle = {play(id, ctx) → Promise<{flags}>, stop(), pause(bool)}
// ctx: {root, cfg:{arena,a,b}, bg:배경 그림, sfx(id), reduce, quick, away(), sound(), art(인물,표정) → {url, meta}(소개·컷인에 쓰는 2D 그림)}
import * as THREE from 'three';
import { Fighter, LOOK } from './fighter.js';
import { Particles, Bursts, Arcs, Flows, TILE } from './fx.js';
import { Stage, ARENA } from './stage3d.js';
import { Post } from './post.js';
import { SCRIPTS, TR } from './scripts.js';
import { loader } from './assets.js';

const BASE = 'b3d/';
const CHAR = {
  mj:  { model: 'mj', scale: 1.0,  idle: 'idleG', hem: 0.33, trail: 0x9fd8ff, locks: { at: [.005, .962, -.036], n: 20, len: .215, w: .0088, color: 0x1f1b1c, cord: 0xa8231c }, sword: { kind: 'jian', fine: true, len: 0.46, blade: 0xd8e2ec, guard: 0x6c6c72, plain: true, grip: 0x3a1512, tassel: 0x2c4f7a } },   // 아버지의 수수한 검: 쇠 코등이, 쪽빛 수술
  bh:  { model: 'bh', scale: 1.05, gold: true, idle: 'idleH', trail: 0xffd98a, sword: { kind: 'jian', fit: true, len: 0.53, blade: 0xf2ecde, guard: 0xc9a45c, grip: 0xece2cc, tassel: 0xf0e6d0 } },   // 금 장식에 흰 수술
  ng:  { model: 'ng', scale: 1.12, idle: 'idleC', dark: true, trail: 0xff3a1c, sword: { kind: 'dao', fit: true, len: 0.585, w: 0.036, blade: 0xc9c2ba, guard: 0x8e1e14, grip: 0x221410, tassel: null }, aura: 0xff3a1c },   // 맹주의 넓은 도(외날, 살짝 휨). 검 동작을 맨손으로 하면 어색하다
  mask: { model: 'mask', scale: 1.0, edge: .55, idle: 'idleC', trail: 0x9a6bff, dark: true, sword: { kind: 'jian', fit: true, len: 0.505, blade: 0x5b5668, guard: 0x2a2030, grip: 0x1a1420, tassel: 0x7a1420 } },   // 흑의인: 먹빛 검광
};
// 무진의 칼은 이야기를 따라 바뀐다: 배신 전투에서 부러지고(breakSword), 깨달음 수련은 매화 가지, 그 뒤는 반으로 다시 벼린 짧은 검.
// 동작의 닿는 자리(clip_table pos)는 0.44 칼로 쟀으므로 칼이 짧으면 reachK 만큼 손 쪽으로 당겨 더 다가선다
const REF_REACH = 0.44 + 0.097;   // 손에서 칼끝까지(칼날 + 칼날 뿌리까지)
CHAR.mjs = Object.assign({}, CHAR.mj, { sword: { kind: 'branch', len: 0.46, bare: true, bark: 0x5a4030 } });   // 첫 수련: 주워 온 나뭇가지
CHAR.mjb = Object.assign({}, CHAR.mj, { trail: 0xffc6d4, sword: { kind: 'branch', len: 0.5 } });
CHAR.mjh = Object.assign({}, CHAR.mj, { sword: Object.assign({}, CHAR.mj.sword, { len: 0.27 }), reachK: (0.27 + 0.097) / REF_REACH });
// 전투마다 무진이 든 것은 game.json 의 battles.<id>.a 로 고른다: awaken 'mjb', hyun·final 'mjh'
const TITLE = { mj: '무명 산골의 제자', mjh: '이름 없는 검', bh: '청운문 대사형', mask: '복면의 자객', ng: '무림맹주' };
const ease = { out: t => 1 - Math.pow(1 - t, 3), io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lin: t => t };
// 닿는 순간은 결과마다 다르다. 막을 때는 머리 위에서 칼이 맞물리지만(clip_table 의 hit), 맞을 때는 칼날이 가슴께를 지나는 때여야 한다.
// 예전에는 칼이 아직 머리 위에 있을 때 섬광·충격 컷·휘청임이 먼저 터졌다. [동작 시각, 공격자를 당겨 세울 거리]
const HIT_BODY = { cleave: [.672, .28], sweep: [.95, 0], lunge: [1.3, .16] };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const s_spin = (o, name) => o.spin !== undefined ? o.spin : ({ wide: 0.05, wideR: -0.05, low: 0.07, otsA: 0.05, otsB: -0.05, chaseA: 0.06, chaseB: -0.06 })[name] || 0;   // 구도를 잡은 뒤에도 천천히 돈다(라디안/초)
const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };

const CSS = `
.b3{position:absolute;inset:0;overflow:hidden;font-family:"Gowun Batang","Noto Serif KR",serif;color:#f4ecdc;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.b3 canvas{position:absolute;inset:0;width:100%;height:100%}
.b3 .bar{position:absolute;left:0;right:0;height:7.5%;background:#070605;z-index:3;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.b3 .bar.t{top:0;transform:translateY(-100%)}.b3 .bar.b{bottom:0;transform:translateY(100%)}
.b3.cine .bar{transform:none}
.b3 .cap{position:absolute;left:50%;bottom:calc(10% + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(860px,94%);text-wrap:balance;word-break:keep-all;box-sizing:border-box;padding:.45em 2.6em .5em;text-align:center;font-size:clamp(18px,3.1vh,27px);line-height:1.55;background:linear-gradient(90deg,transparent,rgba(8,7,6,.62) 18%,rgba(8,7,6,.62) 82%,transparent);text-shadow:0 2px 5px #000,0 0 12px #000;z-index:5;opacity:0;transition:opacity .35s;pointer-events:none}
.b3 .cap.on{opacity:1}
.b3 .name{position:absolute;right:7%;top:12%;z-index:5;display:flex;flex-direction:column;font-family:"Noto Serif KR",serif;font-weight:900;font-size:clamp(44px,9.5vh,96px);line-height:1.1;color:#f8f0e0;text-shadow:0 0 22px rgba(0,0,0,.95),3px 3px 0 rgba(0,0,0,.7);filter:url(#rough);pointer-events:none;opacity:0}
.b3 .name i{display:block;width:1.1em;height:1.1em;text-align:center;font-style:normal;opacity:0;transform:scale(2);filter:blur(12px)}
.b3 .name.sm{font-size:clamp(36px,7vh,72px)}.b3 .name.on{opacity:1}.b3 .name.on i{animation:b3stamp .34s cubic-bezier(.15,.9,.25,1) forwards}
.b3 .name small{position:absolute;right:calc(100% + 10px);top:6px;writing-mode:vertical-rl;font-family:"Gowun Batang","Noto Serif KR",serif;font-weight:700;font-size:clamp(24px,4.4vh,42px);line-height:1.12;letter-spacing:.06em;color:#fbf0d6;text-shadow:0 0 3px rgba(0,0,0,.95),0 2px 9px rgba(0,0,0,.95),0 0 20px rgba(0,0,0,.7);white-space:nowrap;opacity:0;transition:opacity .4s .5s}
.b3 .name.on small{opacity:1}
.b3 .name.left{right:auto;left:7%}.b3 .name.left small{right:auto;left:calc(100% + 10px)}
.b3 .name.red{color:#ffd9c8;text-shadow:0 0 22px rgba(120,10,0,.95),3px 3px 0 rgba(60,0,0,.8)}
.b3 .name.ink{color:#120e0b;text-shadow:0 0 5px rgba(247,240,224,.95),0 0 20px rgba(247,240,224,.9)}.b3 .name.ink small{color:#1b1511;text-shadow:0 0 4px rgba(247,240,224,.95),0 0 12px rgba(247,240,224,.9)}
@keyframes b3stamp{60%{opacity:1;filter:blur(0)}100%{opacity:1;transform:none;filter:blur(0)}}
.b3 .vs{position:absolute;inset:0;z-index:7;opacity:0;pointer-events:none;overflow:hidden;--c:#8fc7ff;--d:#ffd98a}
.b3 .vs.on{opacity:1}
.b3 .vs .half{position:absolute;inset:0;overflow:hidden;transition:transform .55s cubic-bezier(.7,0,.25,1)}
.b3 .vs .l{clip-path:polygon(0 0,57.2% 0,42.8% 100%,0 100%);background:radial-gradient(ellipse at 24% 46%,color-mix(in srgb,var(--c) 34%,#0d1016),#07080b 72%);transform:translateX(-104%)}
.b3 .vs .r{clip-path:polygon(57.6% 0,100% 0,100% 100%,43.2% 100%);background:radial-gradient(ellipse at 76% 46%,color-mix(in srgb,var(--d) 34%,#120d0a),#090706 72%);transform:translateX(104%)}
.b3 .vs.on .half{transform:none}
.b3 .vs.off .l{transform:translate(-26%,0);opacity:0}.b3 .vs.off .r{transform:translate(26%,0);opacity:0}.b3 .vs.off .half{transition:transform .5s cubic-bezier(.6,0,.9,.4),opacity .42s .06s}
.b3 .vs .half::before{content:"";position:absolute;inset:-20%;background:repeating-linear-gradient(97deg,transparent 0 26px,rgba(255,255,255,.05) 27px 29px,transparent 31px 74px,rgba(0,0,0,.28) 75px 80px);animation:b3run 1.1s linear infinite}
.b3 .vs .r::before{animation-direction:reverse}
@keyframes b3run{to{transform:translateX(74px)}}
.b3 .vs img{position:absolute;bottom:-58%;height:158%;width:auto;max-width:none;filter:drop-shadow(0 0 22px rgba(0,0,0,.9)) drop-shadow(0 0 2px rgba(255,255,255,.35));transition:transform 2.4s cubic-bezier(.1,.7,.2,1)}
.b3 .vs .l img{left:25%;transform:translateX(-64%)}.b3 .vs.on .l img{transform:translateX(-46%)}
.b3 .vs .r img{left:75%;transform:translateX(-36%)}.b3 .vs.on .r img{transform:translateX(-54%)}
.b3 .vs .r img.flip{transform:translateX(-36%) scaleX(-1)}.b3 .vs.on .r img.flip{transform:translateX(-54%) scaleX(-1)}
.b3 .vs .veil{position:absolute;inset:0;background:linear-gradient(0deg,rgba(4,4,6,.94),rgba(4,4,6,.66) 24%,rgba(4,4,6,.28) 38%,transparent 54%)}
.b3 .vs b{position:absolute;bottom:11%;font-family:"Nanum Brush Script",cursive;font-weight:400;font-size:clamp(52px,15vh,132px);line-height:1;color:#f8f0e0;text-shadow:0 0 26px #000,3px 4px 0 rgba(0,0,0,.65);opacity:0;white-space:nowrap}
.b3 .vs .l b{left:6%}.b3 .vs .r b{right:6%}
.b3 .vs i{position:absolute;bottom:calc(11% + clamp(56px,15.4vh,138px));font-style:normal;font-family:"Noto Serif KR",serif;font-size:clamp(12px,2.2vh,17px);letter-spacing:.22em;font-weight:600;color:#ecd9ac;text-shadow:0 0 8px #000,0 1px 3px #000;opacity:0;white-space:nowrap}
.b3 .vs .l i{left:6.4%}.b3 .vs .r i{right:6.4%}
.b3 .vs.on b,.b3 .vs.on i{animation:b3in .5s .32s cubic-bezier(.2,.9,.3,1) forwards}
.b3 .vs .slash{position:absolute;left:50%;top:-10%;width:clamp(5px,.9vh,10px);height:120%;background:linear-gradient(180deg,transparent,#fff 18%,#fff 82%,transparent);box-shadow:0 0 26px 7px rgba(255,240,214,.7);transform:translateX(-50%) rotate(var(--sl,14.4deg)) scaleY(0);transform-origin:50% 50%}
.b3 .vs.on .slash{animation:b3sl .26s .3s cubic-bezier(.3,0,.1,1) forwards}
@keyframes b3sl{to{transform:translateX(-50%) rotate(var(--sl,14.4deg)) scaleY(1)}}
.b3 .vs em{position:absolute;left:50%;top:50%;font-style:normal;font-family:"Noto Serif KR",serif;font-weight:900;font-size:clamp(30px,7.4vh,64px);line-height:1;color:#f7efe0;background:#a4231a;padding:.2em .26em;border-radius:3px;box-shadow:0 0 0 2px rgba(247,239,224,.75) inset,0 6px 26px rgba(0,0,0,.7);opacity:0;transform:translate(-50%,-50%) scale(2.6) rotate(-7deg)}
.b3 .vs.on em{animation:b3seal .3s .56s cubic-bezier(.2,.9,.3,1) forwards}
.b3 .vs.off em,.b3 .vs.off .slash{animation:none!important;opacity:0;transition:opacity .2s}
@keyframes b3seal{to{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(-7deg)}}
.b3 .band{position:absolute;left:-4%;right:-4%;top:50%;height:clamp(150px,34vh,340px);z-index:6;pointer-events:none;overflow:hidden;transform:translateY(-50%) skewY(-5deg) scaleY(0);opacity:0;transition:transform .2s cubic-bezier(.5,0,.8,.5),opacity .1s;--c:#8fc7ff;background:linear-gradient(90deg,#050507,color-mix(in srgb,var(--c) 26%,#0a0a0e) 40%,color-mix(in srgb,var(--c) 40%,#0a0a0e) 60%,#050507);border-top:3px solid color-mix(in srgb,var(--c) 70%,#fff);border-bottom:3px solid color-mix(in srgb,var(--c) 70%,#fff);box-shadow:0 0 40px rgba(0,0,0,.8)}
.b3 .band.on{transform:translateY(-50%) skewY(-5deg) scaleY(1);opacity:1;transition:transform .16s cubic-bezier(.2,.9,.3,1),opacity .04s}
.b3 .band::before{content:"";position:absolute;inset:0 -30%;background:repeating-linear-gradient(90deg,transparent 0 70px,rgba(255,255,255,.16) 100px 108px,transparent 130px 210px,rgba(0,0,0,.4) 230px 250px,transparent 260px 330px);animation:b3dash .24s linear infinite}
.b3 .band.rev::before{animation-direction:reverse}
@keyframes b3dash{to{transform:translateX(-330px)}}
.b3 .band .in{position:absolute;inset:0;transform:skewY(5deg)}
.b3 .band img{position:absolute;max-width:none;filter:contrast(1.06) drop-shadow(0 0 14px rgba(0,0,0,.8));transform:translateX(var(--from,90px));transition:transform .9s cubic-bezier(.05,.75,.15,1)}
.b3 .band.on img{transform:translateX(0)}
.b3 .band::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,5,7,.85),transparent 22%,transparent 78%,rgba(5,5,7,.85))}
@media (max-aspect-ratio:4/5){.b3 .vs .l{clip-path:polygon(0 0,100% 0,100% 43%,0 57%)}.b3 .vs .r{clip-path:polygon(0 57.6%,100% 43.6%,100% 100%,0 100%)}.b3 .vs .slash{--sl:90deg;display:none}.b3 .vs img{height:86%}.b3 .vs .l img{bottom:16%;left:62%}.b3 .vs .r img{bottom:-32%;left:36%}.b3 .vs .l b{bottom:57%;top:auto}.b3 .vs .l i{bottom:calc(57% + 66px)}.b3 .vs b{font-size:clamp(48px,9vh,84px)}.b3 .vs i{bottom:calc(11% + 78px);letter-spacing:.06em;max-width:84vw;white-space:normal;line-height:1.35;word-break:keep-all}.b3 .vs .r i{text-align:right}.b3 .band{height:26vh}}
@keyframes b3in{from{opacity:0;transform:translateY(24px) scale(1.2);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
.b3 .skip{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:9;font:inherit;font-size:13px;color:#e8d9bb;background:rgba(10,9,8,.55);border:1px solid rgba(201,164,92,.55);border-radius:2px;padding:7px 12px;cursor:pointer}
.b3 .load{position:absolute;inset:0;z-index:10;display:grid;place-items:center;background:#0a0908;font-family:"Nanum Brush Script",cursive;font-size:34px;color:#cbbfa6;transition:opacity .4s}
@media (max-aspect-ratio:4/5){.b3 .name,.b3 .name.left{flex-direction:row;left:0;right:0;justify-content:center;font-size:clamp(44px,min(16vw,8vh),84px);top:10.5%}.b3 .name small,.b3 .name.left small{writing-mode:horizontal-tb;top:calc(100% + 4px);left:0;right:0;text-align:center;white-space:normal;padding:0 6vw;font-size:clamp(18px,5vw,30px);line-height:1.25;text-wrap:balance}.b3 .cap{padding:.45em 1.4em .5em}.b3 .bar{height:7%}}
`;

const KEEP = { tier: undefined, dpr: undefined };   // 이 기기에 맞춰진 그리기 단계: 다음 전투는 여기서 시작한다
let R = null, POST = null;   // 한 번 만든 렌더러·모델·클립을 계속 쓴다
const tex2 = {}; const pic = u => tex2[u] || (tex2[u] = new THREE.TextureLoader().loadAsync(u).catch(() => { delete tex2[u]; const c = document.createElement('canvas'); c.width = c.height = 4; const g = c.getContext('2d'); g.fillStyle = '#777'; g.fillRect(0, 0, 4, 4); return new THREE.CanvasTexture(c); }));   // 배경·바닥 그림(없으면 회색으로라도 싸운다)
const floorOf = a => BASE + 'floor_' + (ARENA[a] || ARENA.arena).floor + '.webp';
const sideOf = a => BASE + 'side_' + (ARENA[a] ? a : 'arena') + '.webp';   // 양옆 풍경
const { model, texture, clips, face } = loader(BASE);
const cache = { clips: null };
// 전투가 나오기 전에 미리 받아 둔다(이야기 엔진이 같은 장·다음 장에 전투가 있으면 부른다)
function prefetch(cfg = {}) {
  const ids = [cfg.a || 'mj', cfg.b].filter(Boolean);
  return Promise.all([clips(), pic(floorOf(cfg.arena)), pic(sideOf(cfg.arena)), ...ids.flatMap(id => [model(CHAR[id].model), texture(CHAR[id].model), face(CHAR[id].model)])]).catch(() => {});
}
async function loadChar(id) {
  const c = CHAR[id], m = c.model;
  const [mod, tex, cl, fa] = await Promise.all([model(m), texture(m), clips(), face(m)]);
  cache.clips = cl;
  const f = new Fighter(mod, tex, { sword: c.sword || { len: 0.01 }, ghost: c.trail, face: fa, faceKey: m, locks: mod.hd ? null : c.locks, edge: c.edge || 0, dark: c.dark, hair: m === 'mask' ? 0 : mod.hd ? .45 : 1 });
  f.setClips(cl); f.id = id; f.conf = c; f.root.scale.setScalar(c.scale);
  if (!c.sword) f.sword.visible = false;
  return f;
}

class Battle {
  constructor(id, ctx) {
    this.dprCap = KEEP.dpr; this.id = id; this.ctx = ctx; this.lang = ctx.lang || 'ko'; this.dead = false; this.paused = false; this.t = 0; this.scale = 1; this.freeze = 0; this.waits = []; this.tweens = [];
    this.result = { flags: [] }; this.events = []; this.rt = 0; this.capEnd = 0; this.nameEnd = 0;
    this.shakeAmp = 0; this.camS = { yaw: 0, pitch: 0.08, dist: 3, tx: 0, ty: 0.52, tz: 0, fov: 34 }; this.camT = Object.assign({}, this.camS); this.camK = 4;
    this.punchF = 0; this.punchV = 0; this.camSpin = 0; this.shotSpec = null; this.camS.roll = this.camT.roll = 0; this.rollK = 0;
    this.fp = new THREE.Vector3(0, .6, 0); this.P = { rad: 0, ca: 0, lines: 0, linesT: 0, dark: 0, sA: 0, sT: 9, imp: [], ink: 0, inkT: 0, hush: 0, hushT: 0, fade: 0, fadeD: 1, dim: 1, dimT: 1, dof: 0, dofT: 0 };   // 후처리 상태
  }
  // ---- 화면
  build() {
    const root = this.ctx.root; root.textContent = '';
    if (!document.getElementById('b3css')) { const st = h('style'); st.id = 'b3css'; st.textContent = CSS; document.head.appendChild(st); }
    const el = this.el = h('div', 'b3'); root.appendChild(el);
    if (!R) { R = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' }); R.setClearColor(0x000000, 1); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; POST = new Post(R); }
    el.appendChild(R.domElement);
    this.cap = h('div', 'cap'); this.name = h('div', 'name'); this.vs = h('div', 'vs'); this.band = h('div', 'band'); this.loadEl = h('div', 'load', this.tx('숨을 고르는 중…'));
    const skip = this.skipBtn = h('button', 'skip', this.tx('건너뛰기')); skip.type = 'button'; skip.onclick = e => { e.stopPropagation(); this.finish(true); };
    [h('div', 'bar t'), h('div', 'bar b'), this.cap, this.band, this.name, this.vs, skip, this.loadEl].forEach(x => el.appendChild(x));
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(34, 1, 0.05, 60);
    const A = this.arena = ARENA[this.ctx.cfg.arena] || ARENA.arena;
    this.scene.add(new THREE.HemisphereLight(A.sky, A.gnd, A.amb)); const sun = this.sun = new THREE.DirectionalLight(A.sunC, A.sunI); this.sunD = new THREE.Vector3(...A.sun).normalize(); this.scene.add(sun, sun.target);
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -2.7, right: 2.7, top: 2.4, bottom: -2.2, near: .5, far: 12 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .012; sun.shadow.radius = 2.2;
    this.fill = new THREE.DirectionalLight(A.sky, this.sunD.z < 0 ? 1.15 : .35); this.scene.add(this.fill, this.fill.target);   // 역광 전장에서는 카메라 쪽에서 약하게 비춰 얼굴이 묻히지 않게
    this.pl = new THREE.PointLight(0xffffff, 0, 4, 1.6); this.scene.add(this.pl);   // 칼이 부딪는 순간의 빛
    LOOK.rim.value.set(...A.rim); LOOK.night.value = A.night ? 1 : 0; const u = POST.u; u.uImpT.value = A.imp || .42; u.uSh.value.set(...A.sh); u.uHi.value.set(...A.hi); u.uSat.value = A.sat; u.uCon.value = A.con; for (const k of ['uInk', 'uImp', 'uRad', 'uCA', 'uLines', 'uShockA', 'uHush', 'uFade', 'uDof']) u[k].value = 0;
    this.parts = new Particles(this.scene); this.bursts = new Bursts(this.scene); this.arcs = new Arcs(this.scene); this.flows = new Flows(this.scene); this.debris = [];
    this.fighters = [];
    this.onResize = () => this.resize(); addEventListener('resize', this.onResize);
    this.resize();
  }
  resize() {
    const w = this.el.clientWidth || 2, hh = this.el.clientHeight || 2, dpr = Math.min(window.devicePixelRatio || 1, w * hh > 1.2e6 ? 1.5 : 2, this.dprCap || 9);
    R.setPixelRatio(dpr); R.setSize(w, hh, false); this.cam.aspect = w / hh; this.cam.updateProjectionMatrix(); this.portrait = w / hh < 0.8; const T = this.tier = this.tier === undefined ? (window.__bTier !== undefined ? window.__bTier : KEEP.tier !== undefined ? KEEP.tier : 2) : this.tier;
    POST.size(w * dpr, hh * dpr, T > 1 ? 4 : 0); LOOK.px.value.set(1 / w, 1 / hh); LOOK.line.value = Math.max(.75, Math.min(w, hh) / 720 * 1.05);
    if (this.sun && this.sun.shadow.mapSize.x !== (T > 0 ? 1024 : 512)) { this.sun.shadow.mapSize.set(T > 0 ? 1024 : 512, T > 0 ? 1024 : 512); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } }
  }
  async addFighter(id, x, face) {
    const f = await loadChar(id); f.x = f.home = x; f.face = face; f.play(f.conf.idle, 0); f.idleName = f.conf.idle;
    const sh = new THREE.Mesh(this.bursts.plane, new THREE.MeshBasicMaterial({ map: this.bursts.tex.blob, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.scale.set(0.5, 0.34, 1); sh.position.y = 0.004; sh.renderOrder = -7; sh.material.opacity = .5; this.scene.add(sh); f.fsh = [0, 1].map(() => { const q = new THREE.Mesh(this.bursts.plane, sh.material.clone()); q.rotation.x = -Math.PI / 2; q.scale.set(.24, .15, 1); q.renderOrder = -6; this.scene.add(q); return q; }); f.shadow = sh;
    if (f.conf.aura) { f.shroud(0xff2a10, 0xff8a40, .5); f.au = this.flows.aura(f, f.conf.aura, 0x2a0206); f.au.want = .42; } else if (f.conf.gold) { f.shroud(0xff8a1a, 0xffd070, .3); f.au = this.flows.aura(f, 0xffc45a, 0x7a3a08); }
    if (f.locks && this.arena.night) f.locks.g.children.forEach(q => { if (q.material.color.getHex() === f.conf.locks.color) q.material.color.set(0x191a24); });
    this.scene.add(f.root); this.fighters.push(f); f.update(0); f.hipY = f.bone.Hips.matrixWorld.elements[13] / f.conf.scale; return f;
  }
  // ---- 시간: 전투 시계(느린 화면·멈춤 반영)로 기다린다
  wait(d) { return new Promise((res, rej) => this.waits.push({ at: this.t + d, res, rej })); }
  real(d) { return new Promise((res, rej) => { const o = { real: d, res, rej }; this.waits.push(o); }); }
  tween(d, fn, e = ease.out) { return new Promise((res, rej) => this.tweens.push({ t: 0, d: Math.max(0.001, d), fn, e, res, rej })); }
  rtween(d, fn, e = ease.lin) { return new Promise((res, rej) => this.tweens.push({ t: 0, d: Math.max(0.001, d), fn, e, res, rej, real: true })); }
  after(d, fn) { this.real(d).then(fn, () => {}); }
  // 칼날의 넓은 면이 화면을 보게 손목을 돌린다(모로 서면 칼이 실낱처럼 보였다). 멈춘 자세의 접사에만 쓴다
  flat(f) { const S = f.sword, Q = THREE.Quaternion, V = THREE.Vector3; f.root.updateMatrixWorld(true); const q = f.blade.getWorldQuaternion(new Q()), n = new V(1, 0, 0).applyQuaternion(q), z = new V(0, 0, 1).applyQuaternion(q), c = new V(Math.sin(this.camT.yaw), 0, Math.cos(this.camT.yaw)); c.addScaledVector(z, -c.dot(z)).normalize(); let a = Math.atan2(new V().crossVectors(n, c).dot(z), n.dot(c)); if (a > Math.PI / 2) a -= Math.PI; if (a < -Math.PI / 2) a += Math.PI; const l = new V(0, 0, 1).applyQuaternion(f.blade.quaternion); S.quaternion.multiply(new Q().setFromAxisAngle(l, a * .85)); f.root.updateMatrixWorld(true); }
  // 자막이 떠 있는 동안 화면을 조금 들어 올린다: 발과 다리가 자막 뒤로 들어가던 것
  capLift(rdt) { const on = this.capEnd !== 0 && this.cap.classList.contains('on') && this.shotSpec && !/^(face|close|neck)/.test(this.shotSpec[0]) ? 1 : 0, q = this.capS || 0; this.capS = q + (on - q) * (1 - Math.exp(-6 * rdt)); if (Math.abs(this.capS - (this.capV || 0)) < .004) return; this.capV = this.capS; const s = R.getSize(this._sz || (this._sz = new THREE.Vector2())); if (this.capS < .005) this.cam.clearViewOffset(); else this.cam.setViewOffset(s.x, s.y, 0, s.y * (this.portrait ? .03 : .062) * this.capS, s.x, s.y); }
  hitstop(d) { if (!this.ctx.reduce) this.freeze = Math.max(this.freeze, d); }
  slow(scale, d) { this.scale = scale; this.slowT = d; }
  shake(a) { if (!this.ctx.reduce) this.shakeAmp = Math.max(this.shakeAmp, a); }
  sfx(id) { try { this.ctx.sfx(id); } catch (e) {} }
  // ---- 카메라
  shot(o, k) { this.track = null; this.began = true; Object.assign(this.camT, o); if (k) this.camK = k; if (o.cut) { this.cutAt = this.rt; this.cutF = true; Object.assign(this.camS, this.camT); } }
  // 얼굴 컷: 선 자세로 먼저 바꾸고 자른다(전환 도중에 자르면 뒤통수나 숙인 머리가 잡혔다)
  face(f, o = {}) { if (f.frozen) f.frozen = false; f.play('stand', 0, 1, .6); f.aim = 0; f.meet = null; f.update(0); this.frame(f === this.fighters[1] ? 'faceB' : 'faceA', Object.assign({ cut: true }, o)); }
  frame(name, o = {}) {   // 미리 정한 구도. 세로 화면에서는 비스듬히 잡아 두 사람이 겹쳐 보이게 한다
    const a = this.fighters[0], b = this.fighters[1], mid = b ? (a.x + b.x) / 2 : a.x, span = b ? Math.abs(b.x - a.x) : 0, P = this.portrait; if (P) name = { otsA: 'wideR', chaseA: 'wideR', otsB: 'wide', chaseB: 'wide' }[name] || name;   // 세로로 좁은 화면에서 어깨 너머로 찍으면 앞사람 등이 다 가린다
    const S = {
      wide:   { yaw: P ? 0.96 : 0.12, pitch: 0.07, tx: mid, ty: 0.52, w: span + (P ? 1.15 : 0.8), hgt: 1.38 },
      wideR:  { yaw: P ? -0.96 : -0.3, pitch: 0.1, tx: mid, ty: 0.52, w: span + (P ? 1.15 : 0.8), hgt: 1.38 },
      low:    { yaw: P ? 0.92 : 0.35, pitch: -0.1, tx: mid, ty: 0.44, w: span + (P ? 1.1 : 0.6), hgt: 1.22 },
      top:    { yaw: 0.5, pitch: 0.75, tx: mid, ty: 0.3, w: span + 1.2, hgt: 2.0 },
      otsA:   { yaw: -1.15, pitch: 0.1, tx: mid + 0.1, ty: 0.6, w: span * 0.55 + 0.9, hgt: 1.25 },
      otsB:   { yaw: 1.15, pitch: 0.1, tx: mid - 0.1, ty: 0.6, w: span * 0.55 + 0.9, hgt: 1.25 },
      closeA: { yaw: 0.55, pitch: 0.02, tx: a.x + 0.06, ty: 0.8 * a.conf.scale, w: 0.62, hgt: 0.62 },
      faceA:  { yaw: 0.95 * a.face, pitch: -0.16, tx: a.x + a.kx + 0.05, ty: 0.88 * a.conf.scale, w: 0.42, hgt: 0.38 },
      faceB:  { yaw: 0.95 * (b ? b.face : -1), pitch: -0.16, tx: b ? b.x + b.kx - 0.05 : mid, ty: 0.88 * (b ? b.conf.scale : 1), w: 0.42, hgt: 0.38 },
      closeB: { yaw: -0.55, pitch: 0.02, tx: b ? b.x - 0.06 : mid, ty: 0.8 * (b ? b.conf.scale : 1), w: 0.62, hgt: 0.62 },
      solo:   { yaw: P ? 0.5 : 0.35, pitch: 0.08, tx: a.x, ty: 0.52, w: 1.5, hgt: 1.45 },
      chaseA: { yaw: -0.95, pitch: 0.02, tx: mid + 0.05, ty: 0.52, w: span * 0.6 + 0.8, hgt: 1.2 },   // 무진 어깨 너머 낮게
      chaseB: { yaw: 0.95, pitch: 0.02, tx: mid - 0.05, ty: 0.52, w: span * 0.6 + 0.8, hgt: 1.2 },
      soloB:  { yaw: -0.9, pitch: 0.22, tx: a.x, ty: 0.5, w: 1.5, hgt: 1.5 },
      hero:   { yaw: 0.25, pitch: -0.13, tx: a.x, ty: 0.56, w: 1.1, hgt: 1.22 },
      heroB:  { yaw: -0.25, pitch: -0.13, tx: b ? b.x : a.x, ty: 0.6, w: 1.1, hgt: 1.3 },
      neck:   { yaw: -0.5 * a.face, pitch: 0.04, tx: (b ? b.x + b.kx : mid) - 0.2 * a.face, ty: 0.84 * (b ? b.conf.scale : 1), w: 0.74, hgt: 0.46 },   // 목 앞에 멈춘 칼끝: 옆에서 크게
      crane:  { yaw: 0.0, pitch: 0.42, tx: mid, ty: 0.35, w: span + 2.2, hgt: 2.6 },
    }[name] || {};
    this.shotSpec = [name, Object.assign({}, o)]; this.camSpin = s_spin(o, name);
    if (/^(face|close)/.test(name)) { const f = /B$/.test(name) ? b : a; if (f) { const v = this.faceView(f, o.off); S.yaw = v[0]; S.pitch = v[1]; if (o.cut === undefined && Math.abs(v[0] - this.camS.yaw) > .75) S.cut = true; } }
    const s = Object.assign({}, S, o), fov = s.fov || 34, vf = fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * this.cam.aspect);
    const wNeed = (s.w || 2) * (0.35 + 0.65 * Math.abs(Math.cos(s.yaw))) , dist = Math.max(wNeed / (2 * Math.tan(hf)), (s.hgt || 1.4) / (2 * Math.tan(vf)));
    // 얼굴·상반신 구도: 칼이나 팔, 상대 몸이 얼굴을 가리지 않는 쪽으로 비켜 찍는다
    if (/^(face|close|hero)/.test(name) && o.clear !== false) { const f = /B$/.test(name) ? b : a; if (f) { const off = this.clearYaw(f, s.yaw, s.pitch, dist); s.yaw += off; this.shotSpec[1].dy = off; } }
    // 카메라가 크게 돌아야 하면 돌지 않고 끊어 붙인다: 천천히 돌면 인물 몸을 뚫고 지나가며 화면이 등판으로 가려졌다
    const two = /^(wide|low|ots|chase|top)/.test(name), wc = two && this.warpCut; if (two) this.warpCut = false;   // 가려진 사이 자리를 옮겼으면 다음 두 사람 구도는 끊어 잡는다
    const cut = s.cut !== undefined ? s.cut : wc || Math.abs(s.yaw - this.camS.yaw) > 0.75 || two && this.camS.dist < 1.7;   // 접사에서 두 사람 구도로는 끊어 붙인다(물러나는 동안 상대가 가장자리에서 잘렸다)
    this.shot({ yaw: s.yaw, pitch: s.pitch, tx: s.tx, ty: s.ty, tz: s.tz !== undefined ? s.tz : /^(face|close)/.test(name) ? ((/B$/.test(name) && b) || a).z : 0, dist: dist * (P ? Math.max(0.9, s.zoom || 1) : (s.zoom || 1)), fov, cut, roll: s.roll || 0 }, s.k || 4);
    if (cut && /^(wide|low|ots|chase|face|close)/.test(name)) { this.follow(0); Object.assign(this.camS, this.camT); }   // 끊는 순간부터 두 사람이 다 들어온 구도로 시작한다(뒤늦게 따라가면 한 사람이 가장자리에서 잘렸다)
  }
  // 얼굴이 향한 쪽에서 비스듬히 본다: 자세에 따라 고개가 돌아가 있어 정해진 각도로 찍으면 뒤통수가 잡혔다. [돌림, 높이]
  faceView(f, off = .55) {
    const e = f.bone.Head.matrixWorld.elements, l = Math.hypot(e[8], e[9], e[10]) || 1, y = Math.atan2(e[8], e[10]), c = [y - off, y + off].map(q => Math.atan2(Math.sin(q), Math.cos(q))), yaw = Math.abs(c[0]) < Math.abs(c[1]) ? c[0] : c[1];
    return [clamp(yaw, -1.25, 1.25), clamp(Math.asin(clamp(e[9] / l, -1, 1)) * .75, -.42, .12)];
  }
  clearYaw(f, yaw, pitch, dist) {
    const V3 = THREE.Vector3, at = (q, n) => new V3().setFromMatrixPosition(q.bone[n].matrixWorld), H = at(f, 'Head').add(new V3(0, .05 * f.conf.scale, 0)), segs = [];
    for (const q of this.fighters) {
      if (q.conf.sword && q.sword.visible) segs.push([q.sword.getWorldPosition(new V3()), q.tip, .035]);
      for (const s of ['Left', 'Right']) segs.push([at(q, s + 'Arm'), at(q, s + 'ForeArm'), .05], [at(q, s + 'ForeArm'), at(q, s + 'Hand'), .06]);
      if (q !== f) segs.push([at(q, 'Hips'), at(q, 'Head').add(new V3(0, .08, 0)), .17]);
    }
    let best = 0, bp = 1e9; for (const off of [0, .25, -.25, .5, -.5, .8, -.8]) {
      const y = yaw + off, D = new V3(Math.sin(y) * Math.cos(pitch), Math.sin(pitch), Math.cos(y) * Math.cos(pitch)), C = H.clone().addScaledVector(D, dist); let pen = Math.abs(off) * .06 + Math.max(0, Math.abs(y) - 1.35) * .5;
      for (const [p, q, r] of segs) for (let i = 0; i <= 8; i++) { const v = p.clone().lerp(q, i / 8).sub(C), a = -v.dot(D); if (a < .05 || a > dist - .06) continue; const l = Math.sqrt(Math.max(0, v.lengthSq() - a * a)) * dist / a; pen += Math.max(0, .13 * f.conf.scale + r * dist / a - l) * .5; }
      if (pen < bp - 1e-4) { bp = pen; best = off; }
    }
    return best;
  }
  // 구도는 그대로 두고 두 사람을 계속 따라간다(위치·거리·도약 높이). 예전에는 구도를 잡은 순간의 자리에 멈춰 있어 인물이 화면 밖으로 밀렸다
  follow(rdt = 0) {
    if (this.nameEnd && this.shotSpec && /^(face|neck)/.test(this.shotSpec[0])) this.nameEnd = Math.min(this.nameEnd, this.rt);   // 얼굴을 크게 잡으면 이름을 거둔다
    this.nmK = (this.nmK || 0) + ((this.nameEnd && !this.portrait && !(this.shotSpec && this.shotSpec[1].zoom < 1 && !this.shotSpec[1].nm) ? 1 : 0) - (this.nmK || 0)) * (1 - Math.exp(-7 * rdt));
    const sp = this.shotSpec; if (!sp || !this.fighters.length) return; const [name, o] = sp, ots = /^ots|^chase/.test(name), base = { wide: 0.8, wideR: 0.8, low: 0.6 }[name];
    if (/^(face|close)/.test(name)) {   // 얼굴 구도는 실제 머리뼈를 따라간다: 자세가 낮아지면 얼굴이 화면 밑으로 빠졌다
      const f = /B$/.test(name) ? this.fighters[1] : this.fighters[0]; if (!f) return; const e = f.bone.Head.matrixWorld.elements, close = name[0] === 'c', v = this.faceView(f, o.off); if (o.yaw === undefined) this.camT.yaw = v[0] + (o.dy || 0); if (o.pitch === undefined) this.camT.pitch = v[1];
      if (o.tx === undefined) this.camT.tx = e[12] + f.face * (close ? .05 : .035); if (o.ty === undefined) this.camT.ty = e[13] + (close ? -.06 : .01) * f.conf.scale + (o.dty || 0); this.camT.tz = f.z; this.camFast = 8; return; }
    if (!ots && !base) { if (name === 'top') { const q = (this.nameS || 0) * .42 * this.nmK; this.camT.tx += q - (sp.nq || 0); sp.nq = q; } if (this.fighters.length === 1) this.camT.tx = this.fighters[0].x + (o.dx || 0); return; }
    const a = this.fighters[0], b = this.fighters[1], X = f => f.x + f.kx, mid = b ? (X(a) + X(b)) / 2 : X(a), span = b ? Math.min(3.4, Math.abs(X(b) - X(a))) : 0, P = this.portrait, T = this.camT;
    this.hiK = (this.hiK || 0) + ((this.rt < (this.hiT || 0) ? 1 : 0) - (this.hiK || 0)) * (1 - Math.exp(-(rdt || .1) * 9));   // 머리 위에서 칼을 막을 때만 칼끝까지 담는다
    let hip = 0, top = 0; this.fighters.forEach(f => { hip = Math.max(hip, f.bone.Hips.matrixWorld.elements[13] / f.conf.scale); const hy = f.bone.Head.matrixWorld.elements[13] + .2 * f.conf.scale; top = Math.max(top, hy, f.sword.visible ? Math.min(f.tip.y, hy + .16) : 0); }); top = Math.max(top, (this.hiY || 0) * this.hiK); const lift = Math.max(0, hip - 0.55);
    T.tx = mid + (ots ? (/A$/.test(name) ? 0.07 : -0.07) : 0) + (this.nameS || 0) * .34 * this.nmK; T.ty = (o.ty || (ots ? 0.52 : name === 'low' ? 0.44 : 0.5)) + (P ? .15 : 0) + lift * 0.75; this.camFast = lift > 0.02 ? 9 : 0;
    const w = (ots ? span * 0.6 + 0.8 : span + (P ? 0.7 : base)) + (.5 + .45 * clamp(span - 1.6, 0, 1)) * this.nmK, hg0 = (ots ? 1.36 : name === 'low' ? 1.4 : 1.5) + lift * 1.5, zm = P ? Math.max(0.9, o.zoom || 1) : o.zoom || 1, over = top + hg0 * .12 - (T.ty + hg0 * zm / 2), hg = hg0 + (zm > .8 ? Math.max(0, over) * 1.1 : 0), vf = T.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * this.cam.aspect);
    if (zm > .8 && over > 0) T.ty += over * .45;
    T.dist = Math.max(w * (0.35 + 0.65 * Math.abs(Math.cos(T.yaw))) / (2 * Math.tan(hf)), hg / (2 * Math.tan(vf))) * (P ? Math.max(0.9, o.zoom || 1) : o.zoom || 1);
    // 비스듬히 보면 가까운 사람이 폭 계산보다 바깥에 찍힌다: 그 카메라로 실제로 비춰 보고, 넘치면 옮기거나 물러난다
    if (b && !ots && o.fit !== false && a.root.visible && b.root.visible) for (let i = 0; i < 3; i++) {
      const tn = Math.tan(hf), cy = Math.cos(T.yaw), sy = Math.sin(T.yaw), cp = Math.cos(T.pitch), lim = P ? .93 : .88; let lo = 9, hi = -9;
      for (const f of [a, b]) for (const n of ['Head', 'Hips']) { const e = f.bone[n].matrixWorld.elements, x = e[12] - T.tx, y = e[13] - T.ty, z = e[14] - T.tz, r = x * cy - z * sy, d = Math.max(.4, T.dist - (x * sy * cp + y * Math.sin(T.pitch) + z * cy * cp)), pd = (P ? .27 : .17) * f.conf.scale; lo = Math.min(lo, (r - pd) / (d * tn)); hi = Math.max(hi, (r + pd) / (d * tn)); }
      if (hi - lo > 2 * lim) T.dist *= Math.min(1.35, (hi - lo) / (2 * lim)); const s = (hi - lo > 2 * lim ? (hi + lo) / 2 : Math.max(0, hi - lim) - Math.max(0, -lim - lo)); if (Math.abs(s) < .004) break; T.tx += s * T.dist * tn / Math.max(.45, cy); }
  }
  punch(v) { if (!this.ctx.reduce) this.punchV -= v; }   // 닿는 순간 화면이 훅 당겨졌다 돌아온다
  // 실제 걸음: 동작이 앞으로 나간 만큼(rm) 인물을 옮긴다. rmK = 거리 맞추기 배율(공격이 닿는 자리에 서도록), rmGap = 상대와 이보다 가까워지지 않게
  drive(f) {
    const a = f.cur, m = a && a.getClip().meta; if (!m || !m.rm) { f.rmA = null; return; }
    const at = t => { const q = clamp(t * m.fps, 0, m.rm.length - 1), i = Math.floor(q), j = Math.min(m.rm.length - 1, i + 1); return m.rm[i] + (m.rm[j] - m.rm[i]) * (q - i); };
    const v = at(a.time); if (f.rmA !== a) { f.rmA = a; f.rmV = at(f.at0 || 0); }   // 튕겨 나올 때는 동작이 거꾸로 돈다: 처음부터 다시 도는 것으로 여기면 걸음이 통째로 다시 더해졌다
    let d = v - f.rmV; if (m.loop === 1 && d < -0.5) d += m.rm[m.rm.length - 1]; f.rmV = v; d *= f.conf.scale * (f.rmK === undefined ? 1 : f.rmK);
    const o = this.fighters.find(q => q !== f);
    if (o && f.rmGap && d > 0) { const gap = (o.x + o.kx - f.x - f.kx) * f.face; if (gap > 0) d = Math.min(d, Math.max(0, gap - f.rmGap)); }
    f.x += f.face * d;
  }
  // ---- 연출 조각
  tx(s) { return (s && this.lang !== 'ko' && (TR[this.lang] || {})[s]) || s; }   // 안무에 쓴 한국어 글을 고른 언어로
  caption(t, d = 2.2) { t = this.tx(t); this.cap.textContent = t || ''; this.cap.classList.toggle('on', !!t); this.capEnd = t && d ? this.rt + d : 0; this.capT0 = this.rt; }
  title(big, small, cls = '') {
    this.caption(''); this.nameS = /left/.test(cls) ? -1 : 1; this.name.className = 'name ' + cls; this.name.innerHTML = [...big].map((c, i) => '<i style="animation-delay:' + (i * 0.11).toFixed(2) + 's">' + c + '</i>').join('') + (small ? '<small></small>' : '');
    if (small) this.name.querySelector('small').textContent = this.tx(small);
    void this.name.offsetWidth; this.name.classList.add('on'); this.sfx('brush');
    this.nameEnd = this.rt + 2.3; this.nmT0 = this.rt; if (this.rt - (this.cutAt || -9) < .05 && this.shotSpec && !this.portrait) { this.nmK = 1; this.follow(0); Object.assign(this.camS, this.camT); }   // 화면을 막 끊었으면 처음부터 비켜선 구도로
  }
  // 초식 이름은 사람이 없는 쪽에 쓴다: 뜬 직후와 화면을 끊은 직후에 두 사람의 머리·팔·골반을 비춰 보고 빈 쪽으로 옮긴다. 양쪽 다 걸리면 작게 쓰고, 읽을 만큼 보인 뒤에 겹치면 거둔다
  placeName() {
    if (!this.nameEnd || this.portrait || /ink/.test(this.name.className)) return; const age = this.rt - this.nmT0, fresh = age < .15 || this.rt - (this.cutAt || -9) < .06; if (!fresh && age < 1.15) return;
    const W = this.cam.aspect, fs = clamp(.095 * 720, 44, 96) / 720, n = this.name.querySelectorAll('i').length, w = fs * 1.1 + .075, h = fs * 1.21 * n, v = this._nv || (this._nv = new THREE.Vector3());
    const hit = s => { let c = 0; const x0 = s > 0 ? W * .93 - w : W * .07, x1 = x0 + w; for (const f of this.fighters) { if (!f.root.visible) continue; for (const k of ['Head', 'Neck', 'Spine1', 'Hips', 'LeftForeArm', 'LeftHand', 'RightForeArm', 'RightHand']) { const e = f.bone[k].matrixWorld.elements; v.set(e[12], e[13] + (k === 'Head' ? .08 * f.conf.scale : 0), e[14]); const d = v.distanceTo(this.cam.position); v.project(this.cam); if (v.z > 1) continue; const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2, r = (/^(Left|Right)/.test(k) ? .06 : .11) * f.conf.scale / (2 * d * Math.tan(this.cam.fov * Math.PI / 360)); if (x + r > x0 && x - r < x1 && y + r > .12 && y - r < .12 + h) c += k === 'Head' ? 3 : 1; } } return c; };
    const cur = this.nameS || 1, a = hit(cur); if (!fresh) { if (a > 1) this.nameEnd = Math.min(this.nameEnd, this.rt); return; } const o = a ? hit(-cur) : 0;
    if (a && o < a) { this.nameS = -cur; this.name.classList.toggle('left', this.nameS < 0); this.name.classList.toggle('sm', o > 0); } else this.name.classList.toggle('sm', a > 0);
  }
  // 화면 전체를 하얗게 덮지 않는다: 아주 짧게 밝아졌다 돌아오는 정도(0.3 이하)
  flashNow(a = 0.8, d = 0.25, color = '#fff') { const P = this.P; P.fade = Math.min(.3, a * (this.ctx.reduce ? .12 : .34)); P.fadeD = d; POST.u.uFadeC.value.set(...new THREE.Color(color).convertLinearToSRGB().toArray()); }
  speed(on, dark) { if (this.ctx.reduce) return; this.P.linesT = on ? (dark ? .85 : .6) : 0; if (on) this.P.dark = dark ? 1 : 0; }
  focus(p) { this.fp.copy(p); }
  zoomBlur(v) { if (!this.ctx.reduce) this.P.rad = Math.max(this.P.rad, v); }
  shock(p, a = .02) { if (this.ctx.reduce) return; this.focus(p); this.P.sA = Math.min(a * .4, .008); this.P.sT = 0; }   // 얕고 넓게: 좁고 센 고리는 지나가며 칼날을 활처럼 휘게 했다
  impactCut(n = 2) { if (!this.ctx.reduce && !this.ctx.quick) this.P.imp = n > 1 ? [[1, .05], [2, .05]] : [[1, .055]]; }   // 충격 컷 한두 장(큰 마무리에만)
  ink(on, p) { this.P.inkT = on ? 1 : 0; if (p) this.focus(p); if (on) this.P.ink = Math.max(this.P.ink, .001); this.P.inkP = this.fp.clone(); }   // 수묵으로 번진다
  cine(on) { this.el.classList.toggle('cine', !!on); }
  // 맞은 자리: 별빛 + 속도 방향 불티 + 먹 방울 + 그 자리의 빛. 크게 맞으면 충격파·먼지·바닥 금까지
  impact(p, o = {}) {
    const tint = new THREE.Color(o.tint || 0xffe2b0), rgb = tint.clone().convertLinearToSRGB().toArray(), B = this.bursts, q = this.parts, big = !!o.big, dir = o.dir || 0, snow = this.arena.fx === 'snow'; this.focus(p);
    const sp = p.clone(); sp.x -= dir * (o.guard ? 0 : .15); if (!o.guard) { const f = this.fighters.reduce((m, q) => !m || Math.abs(q.x + q.kx - p.x) < Math.abs(m.x + m.kx - p.x) ? q : m, null); if (f) { const hy = f.bone.Head.matrixWorld.elements[13] + .05; if (Math.abs(sp.y - hy) < .2) sp.y = hy - .22 * f.conf.scale; } }   // 섬광이 맞는 사람의 얼굴을 덮지 않게 가슴 높이로
    // 베기·막기·찌르기·내공을 다르게 보인다: 별 모양 섬광은 크게 맞을 때만. 예전에는 부딪칠 때마다 같은 별이 떴다
    const poke = /^(lunge|thrust|combo)$/.test(o.clip || ''); if (!o.quiet && !big) {
      if (o.guard) B.add('flare', p, { s0: .1, s1: o.kind === 'slide' ? .16 : .22, ttl: .08, color: 0xffe2b0, glow: 1.1, a: .6, front: true });   // 가볍게 막으면 불티만
      else if (poke) { B.add('cut', sp, { s0: .3, s1: .8, sx: 2.2, ttl: .16, color: tint, glow: 1.9, roll: (Math.random() - .5) * .16, front: true, thin: .5 }); B.add('flare', sp, { s0: .14, s1: .24, ttl: .1, color: tint, glow: 1, a: .6, front: true }); }
      else { const rl = (o.roll === undefined ? (Math.random() < .5 ? -1 : 1) * (.45 + Math.random() * .5) : o.roll); B.add('cut', sp, { s0: .3, s1: .62, sx: 1.3, ttl: .16, color: tint, glow: 1.9, roll: rl, front: true, thin: .75 }); this.after(.05, () => { if (!this.dead) B.add('cut', sp, { s0: .2, s1: .5, sx: 1.4, ttl: .16, color: 0xffffff, glow: 1.4, roll: rl + .12, front: true, thin: .45 }); }); }
    } else if (!o.quiet) { B.add('star', sp, { s0: o.guard ? .2 : big ? .3 : .2, s1: o.guard ? .4 : big ? .52 : .42, ttl: .1, color: o.guard ? 0xffd488 : tint, glow: big ? 1.3 : 1.2, front: true, follow: o.follow }); B.add('flare', sp, { s0: big ? .3 : .24, s1: big ? .46 : .38, ttl: .1, color: tint, glow: .7, a: .4, front: true }); } else B.add('cut', p, { s0: .3, s1: .62, sx: 4.6, ttl: .24, color: tint, glow: 1.5, roll: -.42, thin: .85 });   // 소리 없는 초식(낙매무성)에는 별빛 대신 가는 금 하나
    if (o.guard) {   // 쇠와 쇠: 주황 불티가 쏟아지고 가로로 긴 섬광
      if (big) B.add('cut', p, { s0: .5, s1: 1.25, ttl: .13, color: 0xfff0cc, glow: 1.7, roll: (o.roll || 0) + (Math.random() - .5) * .5, front: true, thin: .6 });
      else if (o.kind === 'slide' && o.att) {   // 흘려 막기: 빛 한 점이 들어온 칼날을 타고 끝으로 미끄러진다
        const A = o.att, v = new THREE.Vector3(), u0 = clamp(p.clone().sub(A.base).dot(v.copy(A.tip).sub(A.base)) / (v.lengthSq() || 1), 0, .8); for (let i = 0; i < 7; i++) this.after(i * .02, () => { if (this.dead) return; const w = A.base.clone().lerp(A.tip, u0 + (1 - u0) * i / 6), s = A.base.clone().project(this.cam), e = A.tip.clone().project(this.cam); B.add('cut', w, { s0: .16, s1: .26 - i * .014, ttl: .07, color: i < 2 ? 0xffffff : 0xffdca0, glow: 1.9, roll: Math.atan2(e.y - s.y, (e.x - s.x) * this.cam.aspect), front: true, thin: .5 }); q.burst(w, 3, { speed: 1.3, color: [1, .76, .4, 1], size: .013, ttl: .3, grav: 6, drag: 1, up: .3, tile: TILE.spark, stretch: .05, add: 1, glow: 4, dir: [dir * 1.3, .1, 0] }); }); }
      q.burst(p, big ? 54 : o.kind === 'slide' ? 10 : 34, { speed: big ? 3.6 : 2.7, color: [1, .72, .34, 1], size: .02, ttl: .42, grav: 7, drag: 1.2, up: .9, tile: TILE.spark, stretch: .05, add: 1, glow: 5, dir: [dir * .9, .5, 0] }); q.burst(p, 10, { speed: 1.1, color: [1, .5, .18, 1], size: .022, ttl: .9, grav: 2.4, drag: 1.6, tile: TILE.dot, add: 1, glow: 4 });
    } else {
      q.burst(p, big ? 46 : poke ? 16 : 26, { speed: big ? 4.2 : poke ? 4.4 : 2.8, color: [rgb[0] * .5 + .5, rgb[1] * .5 + .5, rgb[2] * .5 + .5, 1], size: .022, ttl: .3, grav: 3, drag: 2.6, up: .8, tile: TILE.spark, stretch: .07, add: 1, glow: 3.4, dir: [dir * (poke ? 3.6 : 1.8), poke ? .1 : .4, 0] });
      if (o.ink !== false) { const lo = p.clone(); lo.y -= .16; q.burst(lo, big ? 16 : 11, { speed: big ? 2.2 : 1.6, color: [.05, .03, .04, .96], size: .04, ttl: .7, grav: 6.5, drag: .8, tile: TILE.drop, stretch: .035, up: .6, dir: [dir * 1.7, .25, -.7] }); { const bk = lo.clone(); bk.z = Math.min(bk.z, 0) - .24; B.add('splat', bk, { s0: .12, s1: big ? .9 : .5, ttl: big ? .34 : .3, a: .5, follow: o.follow }); /* 먹은 맞은 사람의 등 뒤로 번진다(옷에 도장처럼 찍히던 것) */ } }   // 먹이 얼굴을 덮지 않게 가슴 아래, 카메라 반대쪽으로. 먹 방울은 맞았을 때만(막을 때 검은 점이 허공에 튀었다)
    }
    this.pl.position.copy(p).add(new THREE.Vector3(0, .1, .35)); this.pl.color.set(o.guard ? 0xffc27a : tint); this.pl.intensity = big ? 1.7 : 1.0; this.stage.light(p, rgb, big ? 2.4 : 1.2);
    if (big) {
      const g = new THREE.Vector3(p.x, .012, p.z); this.shock(p, .022); this.zoomBlur(.03); this.P.ca = Math.max(this.P.ca, .012); this.stage.gust += dir * .9;
      if (o.ring !== false) B.add('ring', g, { s0: .3, s1: 3.4, ttl: .55, color: tint, glow: 1.3, a: .8 });
      this.after(.03, () => { if (!this.dead) q.burst(this.behind(g, .55), 20, { speed: 1.4, color: this.dustC(.5, .26), size: .2, ttl: .85, grav: -.15, drag: 2.6, up: .25, tile: TILE.smoke, grow: 1.9 }); });   /* 연기는 발 뒤에서: 카메라가 끊긴 다음 프레임의 방향으로 */ q.burst(g, snow ? 26 : 12, { speed: 2.1, color: snow ? [1, 1, 1, .95] : [.42, .36, .32, 1], size: .04, ttl: .8, grav: 6, drag: .6, up: 1.5, tile: snow ? TILE.snow : TILE.shard, spin: 9 });
    } else this.P.ca = Math.max(this.P.ca, .005);
  }
  // 베인 금 여러 줄: 지나간 뒤 늦게 벌어지는 상처(낙매무성), 수묵 화면에서는 먹선(ink)
  cuts(p, n, o = {}) { const y0 = Math.random() * 3; for (let i = 0; i < n; i++) this.after(i * (o.gap || .05), () => { if (this.dead) return; const q = p.clone().add(new THREE.Vector3((Math.random() - .5) * (o.h === 0 ? 0 : .16), (Math.random() - .5) * (o.h === undefined ? .42 : o.h), .05)); this.bursts.add(o.ink ? 'gash' : 'cut', q, { s0: .3, s1: (o.s || 1.7) * (.75 + Math.random() * .5), ttl: o.ttl || .3, color: o.color === undefined ? 0xffffff : o.color, glow: o.glow || 2.4, roll: o.roll === undefined ? y0 + i * 2.1 : o.roll, thin: .75, front: o.front === undefined ? true : o.front, follow: o.follow }); if (i % 2 === 0) this.sfx('slash'); }); }
  petals(p, n, o = {}) { const T = o.tile === undefined ? TILE.petal : o.tile, c = o.color || [1, .72, .8, 1], R = Math.random; for (let i = 0; i < n; i++) { const a = R() * 6.283, r = (o.r || .5) * Math.sqrt(R()), v = (o.v || 1) * (.4 + R()); this.parts.spawn([p.x + Math.cos(a) * r, p.y + (R() - .3) * (o.h || .8), p.z + Math.sin(a) * r * .8], [Math.cos(a) * v + (o.dx || 0), (R() * .9 + .1) * v * (o.up === undefined ? .8 : o.up), Math.sin(a) * v * .6], [c[0], c[1] + (R() - .5) * .14, c[2], c[3]], (o.size || .055) * (.7 + R() * .7), (o.ttl || 2) * (.7 + R() * .6), o.grav === undefined ? .5 : o.grav, o.drag === undefined ? 1.5 : o.drag, .4, { tile: T, spin: (R() - .5) * 8, flip: 2 + R() * 4, glow: o.glow || 1 }); } }
  smoke(p, n = 40, c = [.30, .36, .42, .35]) { this.parts.burst(p, n, { speed: 1.1, color: c, size: .6, ttl: 1.3, grav: -.12, drag: 2, up: .5, tile: TILE.smoke, grow: 1.5, jit: .3 }); }
  crack(x, z = 0, s = 1.6) { const snow = this.arena.fx === 'snow', K = this.bursts.items.filter(q => (q.kind === 'crack' || q.kind === 'dent') && !q.out); while (K.length > 1) { const q = K.shift(); q.out = true; q.hold = 0; q.a *= .8; q.t = 0; q.ttl = .5; q.s0 = q.s1; } this.bursts.add(snow ? 'dent' : 'crack', new THREE.Vector3(x, .006, z), snow ? { s0: s * .5, s1: s * .92, ttl: 4.2, hold: .3, a: .85 } : { s0: s * .55, s1: s, ttl: 9, hold: .7, a: .8 });   /* 한 화면에 둘까지만: 겹치면 마른 가지가 널린 것처럼 보였다 */ this.parts.burst(new THREE.Vector3(x, .04, z), 16, { speed: 2.2, color: [.36, .32, .3, 1], size: .055, ttl: .9, grav: 7, drag: .4, up: 1.7, tile: TILE.shard, spin: 10, jit: s * .4 }); }
  behind(p, d) { const c = this.cam.position, x = p.x - c.x, z = p.z - c.z, l = Math.hypot(x, z) || 1; return new THREE.Vector3(p.x + x / l * d, p.y, p.z + z / l * d); }   // 카메라에서 볼 때 그 자리보다 d 만큼 뒤
  backZ(f) { return f.bone && f.bone.LeftFoot ? Math.min(f.z || 0, f.bone.LeftFoot.matrixWorld.elements[14], f.bone.RightFoot.matrixWorld.elements[14]) : (f.z || 0); }   // 두 발 가운데 더 뒤쪽 발의 깊이
  dustC(a, b) { const k = this.arena.fx; return k === 'snow' ? [1, 1, 1, a] : this.arena.night ? [.36, .42, .54, b * .8] : [.62, .56, .5, b]; }   // 먼지 빛깔: 밤에는 푸른 잿빛(베이지색 덩어리가 허공에 떠 보였다)
  dust(f, n = 10) { const snow = this.arena.fx === 'snow', p = new THREE.Vector3(f.x + (f.kx || 0), .04, f.z), q = p.clone(); q.z = this.backZ(f) - .16; this.parts.burst(q, n, { speed: .8, color: this.dustC(.26, .2), size: .14, ttl: .75, grav: -.1, drag: 2.4, up: .35, tile: TILE.smoke, grow: 1.8 }); if (snow) this.parts.burst(p, n, { speed: 1.1, color: [1, 1, 1, .95], size: .028, ttl: .6, grav: 5, drag: .6, up: 1.4, tile: TILE.snow }); }
  dustSnow(x, n = 30, z = 0) { const p = new THREE.Vector3(x, .03, z), snow = this.arena.fx === 'snow'; this.parts.burst(p, n, { speed: 1.5, color: snow ? [1, 1, 1, .95] : [.6, .55, .5, 1], size: .034, ttl: .9, grav: 4.5, drag: .8, up: 1.5, jit: .16, tile: snow ? TILE.snow : TILE.shard, spin: 6 }); p.z = Math.min(z, ...this.fighters.map(f => Math.abs(f.x + f.kx - x) < .8 ? this.backZ(f) : z)) - .22; this.parts.burst(p, 10, { speed: .7, color: [1, 1, 1, .3], size: .26, ttl: 1.1, grav: -.1, drag: 2, up: .3, jit: .2, tile: TILE.smoke, grow: 1.7 }); }
  aura(f, color = [1, 0.3, 0.15, 0.9], n = 4) { for (let i = 0; i < n; i++) this.parts.spawn([f.x + f.kx + (Math.random() - .5) * 0.5, Math.random() * 0.5, f.z + (Math.random() - .5) * 0.4], [(Math.random() - .5) * .2, 0.7 + Math.random() * 1.2, 0], color, 0.02 + Math.random() * 0.03, 0.9, -0.3, 0.4, 0, { tile: TILE.spark, stretch: .06, add: 1, glow: 3.2 }); }
  // 숨: 입가에서 흰 김이 풀린다(추운 전장)
  puff(f, n = 8) { const h = new THREE.Vector3().setFromMatrixPosition(f.bone.Head.matrixWorld); for (let i = 0; i < n; i++) this.after(i * .05, () => this.dead || this.parts.spawn([h.x + f.face * .09, h.y + .035, h.z + .02], [f.face * (.35 + Math.random() * .25), .05 + Math.random() * .06, (Math.random() - .5) * .08], this.arena.breath || [1, 1, 1, .13], .05, .8, -.05, 1.6, 0, { tile: TILE.smoke, grow: 4 })); }
  mid(a, b, y = 0.62) { return new THREE.Vector3((a.x + a.kx + b.x + b.kx) / 2, y, 0.02); }
  // 칼이 몸을 지나가 보이지 않게: 옆에서 본 화면에서 상대 칼날이 몸 앞면을 넘어 들어오면 그만큼 물러선다(맞는 순간과 연출로 고정한 때는 뺀다). 두 골반이 한자리에 겹쳐도 벌린다
  clear(dt) {
    const F = this.fighters; if (F.length < 2 || this.sepT > this.t || this.noSep || F.some(f => f.down || f.frozen || f.dash || f.kn > .001 || !f.root.visible || f.curName === 'roll' || f.y > .25)) { this.sepV = 0; return; }
    const E = (f, n) => f.bone[n].matrixWorld.elements; let need = 0;
    for (const [g, f] of [F, [F[1], F[0]]]) { if (!g.sword.visible) continue;
      const s = f.conf.scale, dir = Math.sign(f.x + f.kx - g.x - g.kx) || g.face, a = g.base, b = g.tip, ch = [['LeftFoot', 'LeftLeg', .05], ['RightFoot', 'RightLeg', .05], ['LeftLeg', 'Hips', .07], ['RightLeg', 'Hips', .07], ['Hips', 'Neck', .1], ['Neck', 'Head', .09]];
      for (let i = 0; i <= 12; i++) { const k = i / 12, x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k;
        for (const [p, q, r] of ch) { const u = E(f, p), v = E(f, q), h = v[13] - u[13]; if (Math.abs(h) < .02) continue; const m = (y - u[13]) / h; if (m < -.05 || m > (q === 'Head' ? 1.5 : 1.05)) continue; const c = u[12] + (v[12] - u[12]) * m, d = (x - c) * dir + r * s; if (d > need && d < .8) need = d; } } }
    const h0 = E(F[0], 'Hips'), h1 = E(F[1], 'Hips'); need = Math.max(need, .62 - Math.abs(h0[12] - h1[12]));
    this.sepV = (this.sepV || 0) + ((need > 0 ? Math.min(4.2, need * 15 + .6) : 0) - (this.sepV || 0)) * (1 - Math.exp(-dt * 30)); if (this.sepV < .01) return;
    const S = Math.sign(F[1].x + F[1].kx - F[0].x - F[0].kx) || 1, m = this.sepV * dt, w = F[0].swing && !F[1].swing ? .15 : F[1].swing && !F[0].swing ? .85 : .5; F[0].x -= S * m * w; F[1].x += S * m * (1 - w);   // 휘두르는 쪽은 덜, 피하는 쪽이 더 물러난다
  }
  toIdle(f, fade = 0.3) { if (f.down) return; f.play(f.idleName, fade); }
  move(f, x, d = 0.4, e = ease.io) { const x0 = f.x; return this.tween(d, k => { f.x = x0 + (x - x0) * k; }, e); }
  async run(f, x, speed = 3.2) { const d = Math.abs(x - f.x) / speed; f.play('dash', 0.14, speed / 3.4); f.rmK = 0; f.trailT = d * 0.6; await this.move(f, x, d, ease.lin); this.dust(f, 6); this.toIdle(f, 0.18); }
  // 공격 한 번: 다가가며 휘두르고, 닿는 순간 결과(맞음·막힘·피함·멈춤)를 낸다
  async attack(att, def, o = {}) {
    const clip = cache.clips[o.clip || 'slash'], sk = o.skip || 0, hits0 = (o.hits || clip.meta.hit).length ? (o.hits || clip.meta.hit.slice(sk)) : [0.5], sp = o.speed || 1.15;
    const res = Array.isArray(o.res) ? o.res : hits0.map(() => o.res || 'hit'), HB = HIT_BODY[o.clip], hits = hits0.map((t, i) => HB && !o.hits && def && res[i] === 'hit' ? HB[0] : t);
    // 닿는 순간의 칼끝(맨손은 손) 위치에서, 공격자가 설 거리와 몸을 틀 각도를 구한다: 칼날이 상대 몸을 지나가게
    const P = (clip.meta.pos || []).slice(sk), sc = att.conf.scale, armed = !!att.conf.sword;
    const stance = i => {
      const q = P[Math.min(i, P.length - 1)], r = res[i] || 'hit'; if (!q) return { d: 0.6 * sc, a: 0 };
      const k = att.conf.reachK || 1, x = (armed ? q[3] + (q[0] - q[3]) * k : q[3]) * sc, z = (armed ? q[5] + (q[2] - q[5]) * k : q[5]) * sc;   // 짧은 칼은 손 쪽으로 당긴 자리
      // 맨손(장풍)은 닿지 않는 거리에서 친다: 두 몸이 겹쳐 보이지 않게
      return { d: armed ? Math.max(r === "hit" ? 0.72 : 0.56 * sc, Math.hypot(x, z) + (r === "hit" ? -0.04 - (HB ? HB[1] : 0) : r === 'block' ? 0.14 : r === 'stop' ? 0.12 : (o.dodge === 'duck' ? .14 : .26) + (o.gap || 0))) : Math.max(0.82 * sc, Math.hypot(x, z) + 0.5), a: Math.atan2(z, x) };
    };
    const auto = def && o.from === undefined && !o.fly && !/^(broad|charge|combo)$/.test(o.clip || 'slash') ? Math.max(0, hits[0] - .5 * sp) : 0, fr = Math.min(o.from || auto, hits0[0] - .3), M = clip.meta, rmAt = t => M.rm ? M.rm[clamp(Math.round(t * M.fps), 0, M.rm.length - 1)] * sc : 0;
    // 닿는 순간 서 있어야 할 자리까지: 동작에 걸음이 있으면 걸음 폭을 0.55~1.6배로 맞추고, 남는 거리만 살짝 민다(발이 미끄러지지 않게)
    const step = (i, d) => {
      if (!def) return; const st = stance(i), x1 = o.still ? att.x : def.x + att.face * (i ? 0 : give) - att.face * st.d, a0 = att.aim, D = (x1 - att.x) * att.face, w = rmAt(hits[i]) - rmAt(i ? hits[i - 1] : fr);
      const K = w > 0.12 ? clamp(D / w, 0.55, 1.6) : 0, E = D - w * K; let was = 0; att.rmK = K; att.rmGap = 0;
      this.tween(Math.max(0.05, d), k => { att.x += att.face * E * (k - was); was = k; att.aim = a0 + (st.a - a0) * k; }, ease.io).catch(() => {}); };
    // 기다리는 쪽의 발: 칼이 오는 동안 반 걸음 물러난다(제자리에 굳어 맞기를 기다리던 것). 발은 feet() 가 번갈아 옮긴다
    const wind = (hits[0] - fr) / sp, give = def && !o.still && !def.down && !def.frozen && !def.busy && wind > .3 && !o.noGive && Math.abs(def.x) < 2.6 ? (res[0] === 'hit' ? .34 : .28) : 0;
    // 멀면 달려 들어간다(경공): 동작의 걸음으로 못 미치는 거리만큼 실제 달리기로
    const need = def && !o.still ? (def.x - att.face * stance(0).d - att.x) * att.face : 0, far = Math.max(0, need - (rmAt(hits[0]) - rmAt(fr)) * 1.3 - 0.25);
    const lead = def && !o.still ? Math.max(0, 0.3 - hits[0] / sp, far > 0.15 ? clamp(far / 3.2, 0.16, 0.55) : 0) : 0;
    if (this.capEnd) this.capEnd = Math.min(this.capEnd, Math.max(this.rt + .15, this.capT0 + 1.7));   // 다음 합이 시작되면 앞 글은 거둔다(읽을 만큼은 두고)
    if (def && res[0] === 'hit' && !def.busy && !def.down && !def.frozen && !/^(idle|stand|focus)/.test(def.curName)) this.toIdle(def, .3);   // 헛친 자세로 굳어 맞기를 기다리지 않는다: 칼을 거두며 몸을 세우다 맞는다
    if (o.cam) this.frame(o.cam, this.portrait && def && res.includes('dodge') && !/hop|roll/.test(String(o.dodge)) && /^(wideR|low)$/.test(o.cam) && !(o.camO && o.camO.yaw !== undefined) ? Object.assign({}, o.camO, { yaw: .95 * (def.x < att.x ? 1 : -1) }) : o.camO);   // 세로 화면: 앞으로 비켜서는 사람이 상대를 가리지 않는 쪽에서 본다
    if (far > 0.15) { att.play('dash', 0.1, 1.15); att.rmK = 0; att.trailT = lead + 0.05; this.sfx('whoosh'); const x0 = att.x; this.dust(att, 6); await this.tween(lead, k => { att.x = x0 + att.face * far * k; }, ease.lin); }
    else if (lead) await this.wait(lead);
    this.sepT = def && res[0] === 'hit' ? this.t + (hits[0] - fr) / sp + .3 : 0; const t0 = this.t - fr / sp; att.swing = true; att.play(o.clip || 'slash', far > 0.15 ? 0.2 : 0.22, sp, fr);   // from: 긴 준비 동작의 앞을 건너뛴다(상대가 서서 기다려 주지 않게). t0 는 동작 시각 0 의 때
     att.busy = true; if (o.heavy || o.fly || o.name || o.finish) att.express(0, hits[hits.length - 1] / sp + .5); else if (def) att.express(0, hits[0] / sp + .2, .55); if (def) step(0, (hits[0] - fr) / sp * 0.96); else { att.rmK = 1; att.rmGap = 0; }
    if (o.fly) { att.trailT = (hits[0] - fr) / sp; this.sfx('whoosh'); this.dust(att, 12); this.zoomBlur(.02); } this.events.push([this.rt, 'attack', o.clip || 'slash', this.fighters.indexOf(att)]);
    if (give) { const g0 = Math.min(.42, wind * .8); this.after(Math.max(0, wind * .12), () => { if (def.down || def.frozen || this.dead) return; let was = 0; this.tween(g0, k => { def.x += att.face * give * (k - was); was = k; }, ease.io).catch(() => {}); }); }
    if (def && res[0] === 'hit' && !def.down && !def.frozen && def.conf.sword && def.sword.visible && (wind > .38 || o.late)) this.wait(Math.max(.02, wind - .3)).then(() => { if (!def.down && !def.frozen && !def.swing && def.kn < .01) { def.play((this.nLate = (this.nLate || 0) + 1) % 2 ? 'parry' : 'guard', .16, .5); def.rmK = .4; } }, () => {});   // late: 준비가 짧아도 막는 시늉을 넣는다. 막으려고 칼을 들지만 한 박자 늦는다
    if (def && !def.down && !def.frozen && wind > .4 && !o.still) { const q = (this.nWt = (this.nWt || 0) + 1) % 3, on = () => !this.dead && !def.down && !def.frozen && !def.swing && def.kn < .01; this.after(wind * .1, () => { if (on()) def.twV = att.face * (q ? 2.4 : -2); }); this.after(wind * .42, () => { if (on()) { def.sqV = q === 1 ? 1.7 : 1.2; if (q !== 2) this.dust(def, 2); } }); }   // 기다리는 몸짓 셋을 돌려 쓴다: 어깨를 감고, 반 걸음 물러난 발에 무게를 싣는다
    if (def && !def.down && !def.frozen && def.conf.sword) def.rdT = 1;   // 상대가 칼을 드는 동안 받는 쪽도 무릎을 낮추고 칼끝으로 좇는다(예전에는 닿기 직전까지 선 자세로 굳어 있었다)
    // 받는 동작을 앞당겨 걸고 앞 절반은 천천히 끌다가, 닿는 순간에 맞춰 제 빠르기로 튄다
    const brace = async (i, name, gs, room, fade, go) => {
      const h = cache.clips[name].meta.hit[0], need = h / gs, end = t0 + hits[i] / sp, want = Math.min(Math.max(0, Math.min(room / sp, end - this.t)), need + .4), a = h * .42, slow = want - (h - a) / gs, early = want > need + .04 && slow > .03;
      if (end - want > this.t) await this.wait(end - want - this.t); const A = def.play(name, early ? .3 : fade, early ? a / slow : gs); if (!early) { go(); return; }
      this.wait(slow).then(() => { if (def.cur === A && !A.paused) { A.setEffectiveTimeScale(gs); go(); } }, () => {}); };
    const until = async s => { const d = t0 + s / sp - this.t; if (d > 0) await this.wait(d); };
    { let y = 0, last = 0; P.forEach((q, i) => { if (res[i] === 'block' && q[1] > .8 && i < hits.length) { y = Math.max(y, q[1] * sc + .3); last = hits[i]; } }); if (y && armed) { this.hiY = y; this.hiT = this.rt + Math.max(0, t0 + last / sp - this.t) + .3; } }   // 머리 위에서 막을 합은 미리 물러나 두 칼이 만나는 자리를 담는다
    if (o.name) this.title(o.name, o.sub, att === this.fighters[0] ? '' : 'left red');
    for (let i = 0; i < hits.length; i++) {
      const r = res[i] || 'hit', last = i === hits.length - 1, big = last && o.heavy;
      const room = hits[i] - (i ? hits[i - 1] : 0) - 0.04;   // 받는 동작이 앞 타격보다 먼저 시작하지 않게
      if (def && r === 'block') { this.nPar = (this.nPar || 0) + 1; const hy = (P[Math.min(i, P.length - 1)] || [0, .9])[1], hi = hy > .8 || big && hy > .6, g = o.guard || (hi ? ['guard', 'sink'] : ['parry', 'lean'])[(def.nBl = (def.nBl || 0) + 1) % 2 ? 0 : 1], gs = g === 'sink' ? 1.25 : 1.15; await brace(i, g, gs, room, .2, () => {}); def.rmK = 1; if (armed && def.conf.sword) def.meet = { at: () => [att.base, att.tip], a: Math.max(.06, (hits[i] / sp - (this.t - t0))), b: .3, lim: .75 }; }
      else if (def && r === 'dodge') {
        const dn = Array.isArray(o.dodge) ? o.dodge[i % o.dodge.length] : o.dodge || ['duck', 'side', 'weave'][this.nDg = ((this.nDg || 0) + 1) % 3], ds = o.dspeed || 1.2;
        def.rmK = dn === 'hop' ? o.hopK || 0.8 : 1; def.rmGap = dn === 'roll' ? 0 : 0.8; await brace(i, dn, ds, room, .17, () => { this.sfx('whoosh'); this.dust(def, 5);
        if (dn === 'roll' || dn === 'hop') def.trailT = 0.45;
        if (dn === 'roll') this.tween(0.22, k => { def.z = 1.05 * k; }, ease.io).catch(() => {}); });
        if (dn !== 'roll' && dn !== 'hop') { const bk = dn === 'duck' ? .12 : .2, z1 = dn === 'duck' ? .2 : .46, tw = .24; this.wait(Math.max(0, t0 + (hits[i] - .1) / sp - tw - this.t)).then(() => { let was = 0; const z0 = def.z; return this.tween(tw, k => { def.x += att.face * bk * (k - was); was = k; def.z = z0 + (z1 - z0) * k; }, ease.io); }).catch(() => {}); } }   // 칼이 닿기 0.1초 전에 이미 비켜서 있다
      if (def && r === 'dodge' && def.curName === 'duck') this.wait(Math.max(0, t0 + (hits[i] - .14) / sp - this.t)).then(() => { if (def.curName === 'duck') def.sqV = 3; }, () => {});   // 칼이 지나가는 순간 한 번 더 깊이 숙인다
      if (armed && !o.noArc) { await until(hits[i] - 0.26); this.arc(att, o.clip || 'slash', hits[i], r); }   // 검광: 휘두르기 시작부터 칼끝을 따라 자란다
      await until(hits[i] - 0.16); this.sfx('slash');   // 칼끝 꼬리(Trail)는 쓰지 않는다: 닿은 뒤 칼이 상대 몸을 지나가는 길까지 그려 상대 뒤 엉뚱한 곳에 색 기둥·V자가 찍혔다. 휘두른 길은 slash()의 검기가 닿는 순간까지 그린다
      if (o.aim && i === hits.length - 1) this.wait(Math.max(0, t0 + (hits[i] - .15) / sp - this.t)).then(() => { att.meet = { at: () => o.aim(), a: .15 / sp, b: .5, tip: true, lim: 1.5 }; }, () => {});   // 칼끝을 겨눈다(뻗어 나가는 빛과 칼날이 한 줄이 되게)
      att.hitCap = [o.clip || 'slash', hits[i]]; await until(hits[i]); att.hitCap = null;   // 닿는 자세를 지나친 그림이 한 장 나갔다가 되돌아가지 않게, 닿는 순간에서 묶어 둔다
      // 닿는 자세는 한순간이라 프레임이 어긋나면 지나가 버린다: 동작 시각을 닿는 순간에 맞춘 뒤 멈춘다(히트스톱이 이 자세를 잡는다)
      if (att.curName === (o.clip || 'slash')) { att.cur.time = Math.min(hits[i], clip.duration); att.update(0); }
      att.rmK = last ? 0.55 : att.rmK; att.rmGap = def ? (r === 'hit' ? 0.62 : 0.85) : 0; if (o.fly) { this.dust(att, 16); this.crack(att.x + att.kx + att.face * .25, att.z, 1.25); this.bursts.add('ring', new THREE.Vector3(att.x + att.kx, 0.012, 0), { s0: 0.3, s1: 2.6, ttl: 0.45, color: att.conf.trail, glow: 1.2, a: 0.7 }); this.shake(0.05); this.sfx('thud'); }
      if (def) def.rdT = 0; if (o.fly) { att.trailT = 0; att.ghosts.forEach(G => { G.ttl = Math.min(G.ttl, G.t + .05); }); }   /* 내려앉은 뒤에도 공중의 잔상이 찢어진 비닐처럼 걸려 있었다 */ if (r === 'hit' || r === 'stop') this.sepT = this.t + (r === 'stop' ? 99 : .3); this.events.push([this.rt, def ? r : 'air', o.clip || 'slash', this.fighters.indexOf(att)]);
      // (검광은 위에서 휘두르기 시작할 때 이미 걸었다: 막히면 닿는 순간에서 멈추고, 맞거나 빗나가면 조금 더 가다 사라진다)   // 막히면 닿은 자리에서, 아니면 조금 뒤에서 끊는다(검기가 바닥까지 쓸고 가지 않게)
      if (!def || r === 'air') { this.shake(0.012); }
      else if (r === 'hit') {
        const p = this.contact(att, def, 'hit');
        { const L = big ? ['jolt', 'heavy', 'gut'] : ['reel', 'hit', 'jolt']; let h = o.hurt || (big && o.down ? 'fall' : L[(def.nHu = (def.nHu === undefined ? -1 : def.nHu) + 1) % 3]); if (!o.hurt && h === def.lastHu) h = L[++def.nHu % 3]; def.lastHu = h; def.play(h, 0.05, big ? (h === 'heavy' || h === 'fall' ? 1 : .95) : 1.25, .05); def.kx += att.face * (big ? .05 : .035); def.tilt += big ? .13 : .09;   /* 닿는 그 그림에서 이미 밀려 있게 */ const A = att.cur, nx = last ? 0 : hits[i + 1]; if (!o.fly && att.curName === (o.clip || 'slash')) { A.setEffectiveTimeScale(sp * .25); this.wait(.07).then(() => { if (att.cur !== A || A.paused) return; const left = nx ? t0 + nx / sp - this.t : 0; A.setEffectiveTimeScale(left > .05 ? Math.max(.1, (nx - A.time) / left) : sp); }, () => {}); }   /* 칼이 몸에 잠깐 걸린다 */ } def.rmK = 1; this.punch(big ? 26 : 13); if (big && o.down) def.down = true;
        def.kv += att.face * (big ? 5.6 : o.hurt ? 4.2 : 3.5); def.tiltV += big ? 3.2 : 1.8; def.snap(att.face, big ? 1 : .8);
        this.impact(p, { big, clip: o.clip, dome: !!o.finish, tint: att.conf.trail, dir: att.face, follow: def }); def.flash.value.w = big ? .4 : .25; def.express(1, big ? 1.5 : .9); if (def.conf.model === 'mask') def.flash.value.set(.4, .6, 1, def.flash.value.w * .55); else def.flash.value.set(1, 1, 1, def.flash.value.w); if (o.finish) this.impactCut(2); this.fxCheck(att, p, 'hit'); this.hitstop(o.finish ? 0.2 : big ? 0.13 : 0.07); if (big && !o.noslow) this.after(0.12, () => { if (this.scale === 1) this.slow(0.38, 0.32); }); this.shake(big ? 0.07 : 0.03); this.rollK += att.face * (big ? .05 : .02);
        this.sfx('hit'); if (big) { this.sfx('thud'); this.speed(true); this.after(0.26, () => this.speed(false)); }
      } else if (r === 'block') {
        def.update(0); const p = this.contact(att, def, 'block');
        def.kv += att.face * (o.heavy ? 3.1 : 1.9); att.kv -= att.face * 0.9; def.tiltV += o.heavy ? 1.3 : .7; def.sqV = o.heavy ? 2.7 : 1.7; def.twV = att.face * (o.heavy ? 5 : 3); this.dust(def, o.heavy ? 9 : 4); if (o.heavy) def.express(0, .9);
        // 막힌 칼은 지나가지 않는다: 칼이 물린 채 버티다가(brace) 튕겨 난 칼을 따라 어깨가 돌아간다(recoil·fling. 예전에는 휘두르기를 거꾸로 돌려 되감기처럼 보였다). 마지막 타격이면 그대로 거두고, 뒤에 타격이 더 있으면 튕긴 자세에서 다음 휘두르기로 이어 붙인다
        if (o.breaks && att.curName === o.clip) { att.cur.setEffectiveTimeScale(sp * .03); }   // 부러질 때까지 물린 채 누른다. 놓아 주는 것은 안무(snapBlade)가 한다
        else if (o.fly && !o.repel && att.curName === o.clip) { const A = att.cur; A.setEffectiveTimeScale(sp * .05); this.wait(.2).then(() => { if (att.cur !== A || A.paused) return; if (last) { att.swing = false; att.play(att.idleName, .42); } else A.setEffectiveTimeScale(sp); }, () => {}); }   // 뛰어내려 친 칼은 되감지 않는다(몸이 도로 떠오른다): 버티다가 일어선다
        else if (!o.repel && att.curName === (o.clip || 'slash')) { const A = att.cur, brace = o.heavy ? .16 : .09, back = o.heavy ? .3 : .24, bn = (att.nBo = (att.nBo || 0) + 1) % 2 ? 'recoil' : 'fling', nx = last ? 9 : (hits[i + 1] - hits[i]) / sp; let B = null; const own = () => att.cur === (B || A) && !att.cur.paused; A.setEffectiveTimeScale(sp * .05);
          this.wait(brace).then(() => { if (!own()) return; att.kv -= att.face * (o.heavy ? 1.3 : .8); if (nx < .45) { A.setEffectiveTimeScale(sp); return; } B = att.play(bn, o.heavy ? .12 : .15, o.heavy ? 1.1 : .9); att.tiltV -= o.heavy ? 1.2 : .7; }, () => {});
          this.wait(brace + back + (last ? .16 : 0)).then(() => { if (!B || !own()) return;
            if (last) { att.swing = false; att.play(att.idleName, .4); return; }
            const at = hits[i] + (brace + back) * sp + .16, left = t0 + hits[i + 1] / sp - this.t; if (left > .2 && at < hits[i + 1] - .15) att.play(o.clip, .2, (hits[i + 1] - at) / left, at); else att.play(o.clip, .12, sp, Math.max(0, hits[i + 1] - left * sp)); }, () => {}); }
        if (o.breaks) { this.parts.burst(p, 40, { speed: 3, color: [1, .72, .34, 1], size: .016, ttl: .4, grav: 6, drag: 1.4, up: .8, tile: TILE.spark, stretch: .05, add: 1, glow: 5 }); this.stage.light(p, [1, .8, .5], 2); } else this.impact(p, { guard: true, kind: o.heavy ? 'heavy' : /^(parry|lean)$/.test(def.curName) ? 'slide' : 'light', att, dir: att.face, big: o.heavy, tint: 0xffc890 }); this.fxCheck(att, p, 'block'); this.hitstop(o.heavy ? 0.09 : 0.05); this.punch(o.heavy ? 18 : 9); this.shake(o.heavy ? 0.055 : 0.026); this.rollK -= att.face * (o.heavy ? .035 : .015); this.sfx(i % 2 ? 'clash2' : 'clash');
        if (o.repel) { att.play('heavy', 0.06, 1); att.kv -= att.face * 3.2; this.flows.dome(new THREE.Vector3(def.x, 0, 0), def.conf.trail, { s0: .5, s1: 1.5, ttl: .42 }); this.bursts.add('ring', new THREE.Vector3(def.x, 0.012, 0), { s0: 0.4, s1: 3.6, ttl: 0.6, color: def.conf.trail, a: 0.8 }); this.shock(p, .03); this.sfx('thud'); }
      } else if (r === 'dodge') { this.shake(0.01); this.wait(o.fly ? 0 : .22).then(() => { const z0 = def.z; return this.tween(0.45, k => { def.z = z0 * (1 - k); }, ease.io); }).catch(() => {}); }   // 헛친 칼이 다 지나간 뒤에 제자리로
      else if (r === 'stop') { this.hitstop(0.12); this.sfx('clash2'); this.stage.gust += att.face * 1.1; const tp = att.tip.clone(); this.shock(tp, .014); this.bursts.add('flare', tp, { s0: .1, s1: .26, ttl: .4, color: att.conf.trail, glow: 1.5, front: true }); this.bursts.add('ring', new THREE.Vector3(tp.x, .012, tp.z), { s0: .3, s1: 2.6, ttl: .6, color: att.conf.trail, a: .5 }); att.cur.paused = true; att.frozen = true; def.express(1, 9); }
      if (last && r !== 'stop' && r !== 'block') att.swing = false;
      if (o.onHit) o.onHit(i, r);
      if (!last && res[i + 1] === 'hit') this.sepT = t0 + hits[i + 1] / sp + .3; if (!last && r !== 'stop') step(i + 1, (hits[i + 1] - hits[i]) / sp * 0.7);
    }
    if (o.hold) { await this.wait(o.hold); }
    else await until(Math.min(clip.duration - 0.25, hits[hits.length - 1] + Math.max(o.clip === 'broad' ? .42 : o.clip === 'leap' ? .5 : 0, o.tail === undefined ? 0.55 : o.tail)));
    att.busy = false; if (!att.frozen) att.swing = false;
    if (!o.keep) { if (!att.frozen) { this.toIdle(att, 0.36); this.unaim(att, 0.4); } if (def && !def.down) this.toIdle(def, 0.36); }
  }
  // 검광: 휘두르는 동작을 닿는 순간 앞 0.26초 ~ 뒤 0.12초로 1/240초씩 돌려 보며 칼끝과 칼날 70% 지점을 인물(root) 좌표로 잰다.
  // 그리기(fx.js Arcs)는 매 프레임 지금 동작 시각까지만 보여 주므로 칼끝 바로 뒤를 따라 자라고, 인물이 움직이거나 돌아도 같이 간다.
  arc(f, clipName, hit, res) {
    const a = f.cur; if (!a || f.curName !== clipName || !f.conf.sword) return;
    const d = a.getClip().duration, h0 = a.time, st = 1 / 240, pts = [], inv = new THREE.Matrix4(), V3 = THREE.Vector3;
    f.root.updateMatrixWorld(true); inv.copy(f.root.matrixWorld).invert(); f.sampling = true; const tip0 = f.tip.clone();
    for (let t = Math.max(0, hit - 0.26); t <= Math.min(d, hit + 0.12) + 1e-6; t += st) {
      a.time = t; f.sampleIt = f.it.t + (t - h0) / (a.getEffectiveTimeScale() || 1); f.update(0);
      const root = new V3(0, 0, f.swordLen / 2).applyMatrix4(f.blade.matrixWorld);   // 칼날 뿌리
      pts.push({ t, o: f.tip.clone().lerp(root, -0.12).applyMatrix4(inv), i: root.lerp(f.tip, 0.3).applyMatrix4(inv) });
    }
    a.time = h0; f.sampling = false; f.sampleIt = undefined; f.update(0);   // 되돌린 자세에는 전환 오프셋도 다시 얹는다
    this.events.push([this.rt, 'slash', +tip0.distanceTo(f.tip).toFixed(3), this.fighters.indexOf(f), clipName]);   // 검사용: 돌려 본 뒤 자세가 제자리로 돌아왔나
    if (pts.length < 3) return;
    const stop = res === 'block' || res === 'stop' ? hit : res === 'hit' ? hit + 0.05 : hit + 0.1;   // 막히면 닿는 데서 멈춤, 맞으면 거의 바로, 빗나가면 조금 더
    this.arcs.add(f, clipName, pts, { def: res && res !== 'air' ? this.fighters.find(q => q !== f) : null, veil: res === 'hit' ? .5 : .16, stop, color: f.conf.trail, tail: 0.17, a: 1, glow: f.conf.glow || 1, dark: f.conf.dark });
  }
  // 타격 이펙트 자리: 공격자의 칼날(맨손이면 손)이 실제로 닿은 곳. 막으면 두 칼이 만나는 곳, 맞으면 칼날이 지나간 높이의 몸 앞면.
  // 예전에는 두 사람 사이 가슴 높이에 고정해, 칼이 머리나 다리 쪽을 지날 때 엉뚱한 허공에 불꽃·먹이 찍혔다
  contact(att, def, r) {
    const V3 = THREE.Vector3, sc = def.conf.scale, armed = !!att.conf.sword;
    const A = armed ? att.base.clone() : att.bone.RightHand.getWorldPosition(new V3()), B = armed ? att.tip.clone() : A.clone();
    const bx = def.x + def.kx, useBlade = r === 'block' && def.conf.sword && def.sword.visible, C = def.base, D = def.tip, CD = useBlade ? D.clone().sub(C) : null;
    let best = null, bd = 1e9;
    for (let s = 0; s <= 16; s++) {
      const p = A.clone().lerp(B, s / 16);
      const q = useBlade ? C.clone().addScaledVector(CD, clamp(p.clone().sub(C).dot(CD) / (CD.lengthSq() || 1), 0, 1)) : new V3(bx, clamp(p.y, 0.3 * sc, 1.45 * sc), def.z);
      const d = useBlade ? p.distanceTo(q) : Math.hypot(p.x - q.x, p.z - q.z) + Math.abs(p.y - q.y) * 2;
      if (d < bd) { bd = d; best = [p, q]; }
    }
    const [p, q] = best;
    if (r === 'block') { const o = q.clone().sub(p).multiplyScalar(useBlade ? 0.25 : 0).clampLength(0, 0.12); return p.clone().add(o); }           // 막으면 들어온 칼날 위, 막는 칼 쪽으로 조금(두 칼이 딱 맞물리지 않아 가운데는 허공이 된다)
    { const h0 = def.bone.Hips.getWorldPosition(new V3()), h1 = def.bone.Head.getWorldPosition(new V3()), T = h1.clone().sub(h0); let bp = null, bq = null, m = 1e9; for (let s = 0; s <= 24; s++) { const u = A.clone().lerp(B, s / 24), w = h0.clone().addScaledVector(T, clamp(u.clone().sub(h0).dot(T) / T.lengthSq(), 0, 1)), d = u.distanceTo(w); if (d < m) { m = d; bp = u; bq = w; } }
      if (bp) { const o = bp.clone().sub(bq).clampLength(0, Math.max(.12 * sc, m - .12)); o.z = Math.max(o.z, -.05 * sc); return bq.clone().add(o); } }   // 칼날과 몸통(골반~머리)이 가장 가까운 곳: 예전에는 몸 가운데 축만 보아 허공이나 등 뒤에 찍혔다
    const front = bx - att.face * 0.1 * sc;                                      // 몸 앞면(공격자 쪽)
    const x = att.face > 0 ? Math.max(Math.min(p.x, bx), front) : Math.min(Math.max(p.x, bx), front);
    return new V3(x, q.y, def.z + clamp(p.z - def.z, -0.12, 0.12));
  }
  fxCheck(att, p, kind) {   // 검사용: 이펙트가 칼날(맨손은 손)에서 얼마나 떨어졌나
    const A = att.conf.sword ? att.base : att.bone.RightHand.getWorldPosition(new THREE.Vector3()), B = att.conf.sword ? att.tip : A;
    const ab = B.clone().sub(A), t = clamp(p.clone().sub(A).dot(ab) / (ab.lengthSq() || 1), 0, 1);
    this.events.push([this.rt, 'fx', +p.distanceTo(A.clone().addScaledVector(ab, t)).toFixed(3), kind]);
  }
  // 칼이 부러진다: 칼날을 반 토막으로 바꾸고 떨어져 나간 칼끝을 공중으로 날린다
  breakSword(f, frac = 0.48, o) {
    const r = f.breakSword(frac); if (!r) return;
    const m = new THREE.Mesh(r.geo, r.mat); r.matrix.decompose(m.position, m.quaternion, m.scale);
    m.castShadow = true; const ol = new THREE.Mesh(r.geo, new THREE.MeshBasicMaterial({ color: 0x120e0b, side: THREE.BackSide })); ol.scale.setScalar(1.06); m.add(ol);
    this.scene.add(m); if (o && o.stick) { this.stick(m, o.stick[0], o.stick[1], { len: .16, h: .7, t: 1.0, n: 3 }).catch(() => {}); this.events.push([this.rt, 'break', f.id]); return; }
    // 내리친 힘에 밀려 부러진 사람 뒤쪽 위로 튀어 오른다(상대 얼굴 쪽으로 날아가지 않게)
    this.debris.push({ m, v: new THREE.Vector3(-f.face * (0.9 + Math.random() * 0.4), 2.9 + Math.random() * 0.5, 0.35 + Math.random() * 0.3), w: new THREE.Vector3(9 + Math.random() * 6, (Math.random() - 0.5) * 6, 7 + Math.random() * 5) });
    this.parts.burst(m.position, 40, { speed: 3.4, color: [1, .9, .7, 1], size: .02, ttl: .7, grav: 6, drag: .8, tile: TILE.spark, stretch: .05, add: 1, glow: 4 }); this.parts.burst(m.position, 14, { speed: 2.2, color: [.85, .9, 1, 1], size: .035, ttl: 1.3, grav: 6, drag: .3, tile: TILE.shard, spin: 14, glow: 1.6 });
    this.events.push([this.rt, 'break', f.id]);
  }
  // 칼날에 번지는 금: 부러질 자리에 붙인 얇은 판 두 장. grow(1~3)마다 가지가 는다
  crackBlade(f) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d'), tx = new THREE.CanvasTexture(c), mt = new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, color: new THREE.Color(2.4, 2.1, 1.7) }), G = new THREE.Group();
    for (const s of [-1, 1]) { const q = new THREE.PlaneGeometry(.14, .05); q.rotateY(Math.PI / 2); const m = new THREE.Mesh(q, mt); m.position.set(s * .0062, 0, f.swordLen * .02); m.renderOrder = 8; G.add(m); } f.blade.add(G);
    const L = [[[128, 4], [120, 26], [136, 44], [122, 66], [132, 92]], [[136, 44], [160, 38], [178, 50], [204, 42]], [[122, 66], [98, 60], [84, 70], [56, 62]], [[120, 26], [100, 18], [86, 26]], [[178, 50], [190, 70], [214, 74]], [[84, 70], [70, 84]]];
    return { grow(n) { g.clearRect(0, 0, 256, 96); g.lineJoin = 'round'; for (const [w, a] of [[5, .16], [1.7, .85]]) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = w; L.slice(0, n * 2).forEach(l => { g.beginPath(); l.forEach(p => g.lineTo(p[0], p[1])); g.stroke(); }); } tx.needsUpdate = true; }, off() { G.removeFromParent(); tx.dispose(); mt.dispose(); } };
  }
  // 손을 떠난 칼(또는 부러진 칼끝)이 돌며 날아가 눈밭에 거꾸로 꽂혀 떤다. m 의 칼끝은 −z 쪽
  stick(m, x, z, o = {}) {
    m.traverse(q => { if (q.isMesh) q.castShadow = true; }); this.debris.push({ m, rest: true }); const p0 = m.position.clone(), q0 = m.quaternion.clone(), len = o.len || .3, d = new THREE.Vector3(o.lean === undefined ? .28 : o.lean, -1, .12).normalize(), q1 = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), d), p1 = new THREE.Vector3(x, 0, z).addScaledVector(d, -len * .72), S = new THREE.Quaternion(), ax = new THREE.Vector3(0, 0, 1), dir = Math.sign(x - p0.x) || 1;
    return this.tween(o.t || .8, k => { m.position.lerpVectors(p0, p1, k); m.position.y += 4 * (o.h || .55) * k * (1 - k); m.quaternion.copy(q0).slerp(q1, k).premultiply(S.setFromAxisAngle(ax, -dir * (o.n || 2) * 6.2832 * (1 - k))); }, ease.lin).then(() => {
      const p = new THREE.Vector3(x, .02, z), snow = this.arena.fx === 'snow'; this.mound(x, z, snow); this.sfx('clash2'); this.sfx('thud'); this.shake(.02); this.parts.burst(p, 26, { speed: 1.5, color: snow ? [1, 1, 1, .95] : [.5, .44, .38, 1], size: .032, ttl: .8, grav: 5, drag: .6, up: 1.8, tile: snow ? TILE.snow : TILE.shard, spin: 8 }); this.parts.burst(p, 6, { speed: .6, color: snow ? [1, 1, 1, .5] : [.6, .55, .5, .3], size: .2, ttl: .9, grav: -.1, drag: 2, up: .3, tile: TILE.smoke, grow: 1.6 });
      const P = m.position.clone(); this.tween(.9, k => { const a = Math.sin(k * 60) * .07 * (1 - k) * (1 - k); m.quaternion.copy(q1).premultiply(S.setFromAxisAngle(ax, a)); m.position.copy(P); }, ease.lin).catch(() => {}); });
  }
  mound(x, z, snow) {   // 칼이 꽂히며 밀려 올라온 눈(흙)더미와 닿은 자리 그림자
    const g = new THREE.SphereGeometry(1, 18, 9, 0, 6.2832, 0, 1.5708), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getZ(i), P.getX(i)), k = 1 + .16 * Math.sin(a * 3 + 1) + .1 * Math.sin(a * 7); P.setXYZ(i, P.getX(i) * k, P.getY(i) * (.62 - .3 * Math.pow(Math.max(0, P.getY(i)), 4)) * (1 + .22 * Math.sin(a * 5 + 2) * (1 - P.getY(i))), P.getZ(i) * k); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: snow ? 0xf1f5fb : 0x6d5f55, emissive: snow ? 0x2a3140 : 0 })); m.position.set(x, -.006, z); m.scale.set(.11, .062, .085); m.receiveShadow = true; m.castShadow = true; this.scene.add(m); this.debris.push({ m, rest: true });
    for (const [a, d, s] of [[.4, .13, .034], [2.2, .15, .026], [3.6, .12, .04], [5.1, .16, .022], [1.3, .19, .016], [4.4, .2, .018]]) { const c = new THREE.Mesh(g, m.material); c.position.set(x + Math.cos(a) * d, -.003, z + Math.sin(a) * d * .75); c.scale.set(s, s * .8, s * .85); c.rotation.y = a * 2; c.castShadow = c.receiveShadow = true; this.scene.add(c); this.debris.push({ m: c, rest: true }); }   // 튀어나온 덩이
    const s = new THREE.Mesh(this.bursts.plane, new THREE.MeshBasicMaterial({ map: this.bursts.tex.blob, transparent: true, depthWrite: false, opacity: .5 })); s.rotation.x = -Math.PI / 2; s.scale.set(.4, .26, 1); s.position.set(x + .03, .004, z); s.renderOrder = -6; this.scene.add(s); this.debris.push({ m: s, rest: true });
  }
  // 두 사람을 벌려 세운다(화면이 끊기는 사이에만 쓴다): 뛰어드는 초식이 제자리 뜀이 되지 않게
  apart(f, g, d = 2.7) { this.warpCut = true; const s = Math.sign(f.x - g.x) || -1, m = (f.x + g.x) / 2 * .4; for (const [q, x] of [[f, m + s * d / 2], [g, m - s * d / 2]]) { this.warp(q, x); q.z = 0; q.aim = 0; } }
  // 자리가 뒤바뀐 두 사람이 다시 마주 돌아선다
  swap(d = .34) { return Promise.all(this.fighters.map(f => { f.face = -f.face; f.trn = 0; const s = f.face > 0 ? 1 : -1; f.aim = s * Math.PI; return this.tween(d, k => { f.aim = s * Math.PI * (1 - k); }, ease.io); })); }
  // 숨 고르는 사이의 딴 그림: 칼끝(tip) · 발밑(feet) · 옆얼굴과 입김(mist). 매번 같은 얼굴 컷이 되풀이되던 것을 바꾼다
  detail(f, kind, o = {}) {
    if (f.frozen) f.frozen = false; f.meet = null; f.aim = 0; this.shotSpec = null; const s = f.conf.scale, sgn = f.face, P = this.portrait; let S;
    if (kind === 'feet') { f.play('stand', 0, 1, .6); f.update(0); S = { yaw: .5 * sgn, pitch: .02, tx: f.x + f.kx + sgn * .1, ty: .15, tz: f.z, dist: P ? 1.7 : 1.35, fov: 32 }; this.after(.25, () => { if (!this.dead) { f.play(f.idleName, .5); this.dust(f, 5); } }); }
    else if (kind === 'stub') {   // 반 토막 난 칼과 그것을 보는 얼굴
      f.kx = f.kv = f.tilt = f.tiltV = 0; f.play(f.idleName, 0, 1, .3); f.nod = .1; f.update(0);   /* 밀려난 자리에서 되돌아오는 동안 화면 가장자리로 흘러갔다 */ const t = f.tip, e = f.bone.Head.matrixWorld.elements, dx = t.x - e[12], dz = t.z - e[14], l = Math.hypot(dx, dz) || 1; S = { yaw: Math.atan2(dx, dz) - .22 * sgn, pitch: -.02, tx: (t.x * .5 + e[12] * .5), ty: (t.y + e[13]) / 2 + .02, tz: (t.z + e[14]) / 2, dist: l * .5 + (P ? .95 : .72), fov: P ? 46 : 40 }; f.trem = .9; this.after(1.5, () => { f.trem = 0; f.nod = 0; }); }
    else if (kind === 'back') {   // 어깨 너머로 상대를 본다
      f.play(f.idleName, 0, 1, .3); f.update(0); const q = this.fighters.find(z => z !== f), x0 = f.x + f.kx, gx = q ? q.x + q.kx : x0 + sgn * 2, C = [x0 - sgn * (P ? 1.7 : 1.0), .95, f.z + (P ? .24 : .32)], T = [x0 + (gx - x0) * .85, .66, f.z - (P ? .1 : .34)], d = [C[0] - T[0], C[1] - T[1], C[2] - T[2]], l = Math.hypot(...d);
      S = { yaw: Math.atan2(d[0], d[2]), pitch: Math.asin(d[1] / l), tx: T[0], ty: T[1], tz: T[2], dist: l, fov: P ? 40 : 30 }; this.shot(Object.assign(S, { cut: true, roll: 0 }, o), 1); this.camT.fov *= .93; this.camSpin = 0; return; }
    else if (kind === 'branch') {   // 늘어뜨린 가지 끝에서 꽃잎이 하나씩 놓여난다
      f.play('stand', 0, 1, .6); f.update(0); const t = f.tip.clone(), h = f.sword.getWorldPosition(new THREE.Vector3()); S = { yaw: .62 * sgn, pitch: .1, tx: t.x * .45 + h.x * .55, ty: t.y * .45 + h.y * .55 + .06, tz: t.z * .45 + h.z * .55, dist: P ? 1.35 : 1.0, fov: 34 };
      for (let i = 0; i < 9; i++) this.after(.15 + i * .2, () => { if (this.dead) return; const p = f.tip.clone().lerp(h, Math.random() * .6); this.petals(p, 2, { v: .12, ttl: 2.6, r: .03, h: .04, size: .05, grav: .2, up: 0 }); }); }
    else if (kind === 'rise') {   // 발밑의 눈에서 얼굴까지 천천히 올라간다
      f.play('stand', 0, 1, .6); f.update(0); const e = f.bone.Head.matrixWorld.elements; const fx = (f.bone.LeftFoot.matrixWorld.elements[12] + f.bone.RightFoot.matrixWorld.elements[12]) / 2; S = { yaw: .55 * sgn, pitch: .02, tx: fx + sgn * (P ? .02 : .1), ty: .12, tz: f.z, dist: P ? 1.5 : 1.15, fov: 30 }; this.after(.35, () => { if (!this.dead && !this.shotSpec) { this.camK = 3.2; this.camT.ty = e[13] + .045; this.camT.tx = e[12] + sgn * (P ? .05 : .16); } }); }
    else if (kind === 'tip') { f.play(f.idleName, 0, 1, .3); f.update(0); const t = f.tip, e = f.bone.Head.matrixWorld.elements, dx = t.x - e[12], dz = t.z - e[14], l = Math.hypot(dx, dz) || 1; S = { yaw: Math.atan2(dx, dz) - .62 * sgn, pitch: .02, tx: (t.x + e[12]) / 2, ty: (t.y + e[13]) / 2 + .03, tz: (t.z + e[14]) / 2, dist: l * .5 + (P ? 1 : .6), fov: P ? 44 : 40 }; f.trem = 1; this.after(1.1, () => { f.trem = .25; }); this.after(1.8, () => { f.trem = 0; }); }
    else { f.play('stand', 0, 1, .6); f.nod = 0; f.update(0); const e = f.bone.Head.matrixWorld.elements; S = { yaw: .5 * sgn, pitch: -.06, tx: e[12] + sgn * (P ? .06 : .2), ty: e[13] + .01 * s, tz: f.z, dist: P ? 1.3 : 1.0, fov: 30 }; f.nod = -.16; this.after(1.6, () => { f.nod = 0; }); }
    this.shot(Object.assign(S, { cut: true, roll: 0 }, o), 1.2); this.camT.dist *= .9; this.camSpin = .035 * sgn;
  }
  // 쥔 칼을 놓친다: 손의 칼을 숨기고 같은 자리에서 똑같은 칼을 날린다
  disarm(f, x, z, o) {
    f.root.updateMatrixWorld(true); const m = f.sword.clone(); f.sword.matrixWorld.decompose(m.position, m.quaternion, m.scale); this.scene.add(m); f.sword.visible = false; this.events.push([this.rt, 'disarm', f.id]); return this.stick(m, x, z, Object.assign({ len: f.swordLen + .05 }, o));
  }
  // 바닥에 떨어지는 작은 패(가짜 흑월패): 초승달이 오른쪽으로 기운다
  token(x, y, z) {
    const W = 384, H = 528, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), R = Math.random; g.fillStyle = '#2a211d'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 170; i++) { g.strokeStyle = i % 2 ? `rgba(120,94,74,${.06 + R() * .16})` : `rgba(0,0,0,${.1 + R() * .3})`; g.lineWidth = .6 + R() * 2.4; const y0 = R() * H; g.beginPath(); g.moveTo(0, y0); g.bezierCurveTo(W * .3, y0 + (R() - .5) * 26, W * .7, y0 + (R() - .5) * 26, W, y0 + (R() - .5) * 20); g.stroke(); }
    const line = (o, w, a) => { g.lineWidth = w; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeRect(o + 2, o + 3, W - 2 * o, H - 2 * o); g.strokeStyle = a; g.strokeRect(o, o, W - 2 * o, H - 2 * o); }; line(26, 11, '#a58a52'); line(46, 3, '#7d683e');
    for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { g.save(); g.translate(sx ? W - 58 : 58, sy ? H - 58 : 58); g.scale(sx ? -1 : 1, sy ? -1 : 1); g.strokeStyle = '#8f7847'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 40); g.lineTo(0, 0); g.lineTo(40, 0); g.moveTo(14, 40); g.lineTo(14, 14); g.lineTo(40, 14); g.stroke(); g.restore(); }
    const moon = (dx, dy, f) => { g.fillStyle = f; g.beginPath(); g.arc(W / 2 + dx, H / 2 + dy, 102, -Math.PI * .62, Math.PI * .72); g.arc(W / 2 - 42 + dx, H / 2 - 16 + dy, 92, Math.PI * .6, -Math.PI * .5, true); g.fill(); }; moon(4, 6, 'rgba(0,0,0,.65)'); moon(0, 0, '#e9dfbd'); g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(60,40,30,${R() * .16})`; g.fillRect(R() * W, R() * H, 2 + R() * 30, 1 + R() * 2); } g.globalCompositeOperation = 'source-over';
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const side = new THREE.MeshLambertMaterial({ color: 0x3a2c26, emissive: 0x0c0a09 }), face = new THREE.MeshLambertMaterial({ map: t, emissive: 0x15120e }), m = new THREE.Mesh(new THREE.BoxGeometry(.075, .012, .104), [side, side, face, face, side, side]); m.castShadow = true; m.position.set(x, y, z); this.scene.add(m); const pt = this.stage.patch(m); this.scene.add(...pt.o);
    this.debris.push({ m, sync: pt.sync, flat: true, v: new THREE.Vector3(-.25, .7, .55), w: new THREE.Vector3(7, 3, 9) }); return m;
  }
  breakRail(x) {   // 난간이 부서져 바깥으로 쏟아진다
    const R1 = Math.random; for (let i = 0; i < 8; i++) this.after(i * .06, () => { if (!this.dead) { this.stage.light(new THREE.Vector3(x, .7, -2.2), [.62, .78, 1], 4.5 - i * .5); this.pl.position.set(x, .9, -1.7); this.pl.color.set(0xa8c8ff); this.pl.intensity = 5 - i * .5; } });
    this.stage.breakRail(x).forEach(m => { this.scene.add(m); this.debris.push({ m, fall: true, v: new THREE.Vector3((R1() < .5 ? -1 : 1) * (.7 + R1() * 1.5), 1 + R1() * 1.8, -1.2 - R1() * 1.6), w: new THREE.Vector3((R1() - .5) * 14, (R1() - .5) * 8, (R1() - .5) * 14) }); });
    const p = new THREE.Vector3(x, .3, -2.5); this.parts.burst(p, 34, { speed: 2.2, color: [.36, .27, .22, 1], size: .05, ttl: 1, grav: 6, drag: .5, up: 1.2, tile: TILE.shard, spin: 12, jit: .5 }); this.parts.burst(p, 5, { speed: .9, color: [.5, .5, .6, .3], size: .24, ttl: 1, grav: -.1, drag: 2, tile: TILE.smoke, grow: 1.6, jit: .4 }); this.sfx('snap'); this.sfx('thud'); this.shake(.09);
  }
  // 둘로 갈라지는 잎·눈송이 한 장(접사용): 왼쪽 반과 오른쪽 반을 따로 둔다
  halves(kind, p, s, o = {}) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.translate(128, 128); g.lineCap = 'round';
    if (kind === 'flake') {   // 얼음 결정: 비치는 얇은 판 위에 가는 결. 두꺼운 흰 획이면 스티커처럼 보였다
      c.width = c.height = 512; g.translate(256, 256); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; const arm = f => { for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); f(i); } };
      { const q = g.createRadialGradient(-12, -16, 4, 0, 0, 112); q.addColorStop(0, 'rgba(226,240,255,.62)'); q.addColorStop(.45, 'rgba(170,202,240,.34)'); q.addColorStop(1, 'rgba(190,216,248,.18)'); g.fillStyle = q; }
      arm(() => { g.beginPath(); g.moveTo(-9, -8); g.lineTo(-7, -30); g.lineTo(-24, -52); g.lineTo(-19, -64); g.lineTo(-6, -56); g.lineTo(-5, -74); g.lineTo(-15, -90); g.lineTo(0, -112); g.lineTo(15, -90); g.lineTo(5, -74); g.lineTo(6, -56); g.lineTo(19, -64); g.lineTo(24, -52); g.lineTo(7, -30); g.lineTo(9, -8); g.closePath(); g.fill(); g.strokeStyle = 'rgba(214,232,255,.5)'; g.lineWidth = 1.3; g.stroke(); });
      arm(i => { const a = [.95, .7, .5, .45, .6, .85][i]; g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 1.9; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -106); for (const [y, l] of [[-30, 26], [-46, 15], [-72, 17], [-86, 9]]) { g.moveTo(0, y); g.lineTo(-l * .72, y - l * .8); g.moveTo(0, y); g.lineTo(l * .72, y - l * .8); } g.stroke(); });
      for (const [r, a, w] of [[30, .5, 1.4], [17, .9, 1.8]]) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 6; i++) g.lineTo(Math.sin(i * Math.PI / 3) * r, Math.cos(i * Math.PI / 3) * r); g.stroke(); }
      for (const [x, y, r] of [[-7, -98, 3.4], [16, -36, 2.4], [-52, 20, 2.6]]) { const q = g.createRadialGradient(x, y, 0, x, y, r * 2.4); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - 9, y - 9, 18, 18); } }
    else { const q = g.createRadialGradient(0, 40, 10, 0, 0, 130); q.addColorStop(0, '#f6b04a'); q.addColorStop(.55, '#e2662a'); q.addColorStop(1, '#a8301c'); g.fillStyle = q; g.beginPath(); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .62, l = [58, 88, 104, 120, 104, 88, 58][i], P = (d, k) => g.lineTo(Math.cos(a + d) * l * k, Math.sin(a + d) * l * k + 22); P(-.24, .38); P(-.13, .7); P(-.1, .62); P(-.05, .86); P(0, 1); P(.05, .84); P(.1, .64); P(.14, .72); } g.lineTo(6, 34); g.lineTo(7, 118); g.lineTo(-5, 118); g.lineTo(-6, 34); g.fill(); g.strokeStyle = 'rgba(110,34,12,.6)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .62, l = [40, 66, 80, 96, 80, 66, 40][i]; g.beginPath(); g.moveTo(0, 32); g.lineTo(Math.cos(a) * l, Math.sin(a) * l + 22); g.stroke(); } }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; const G = new THREE.Group(), Q = new THREE.Group(), H = []; G.add(Q); G.position.copy(p); G.rotation.y = o.yaw || 0; G.scale.setScalar(s); Q.rotation.z = o.ang || 0;
    for (const d of [-1, 1]) { const e = new THREE.PlaneGeometry(.5, 1), uv = e.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, uv.getX(i) * .5 + (d > 0 ? .5 : 0)); e.translate(d * .25, 0, 0); const m = new THREE.Mesh(e, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: .04, depthWrite: true, side: THREE.DoubleSide, color: o.color || 0xffffff })); m.renderOrder = 7; m.frustumCulled = false; Q.add(m); H.push([m, d]); }
    this.scene.add(G); this.debris.push({ m: G, rest: true }); let cut = false; const self = this;
    return { G, fall(h, d) { self.tween(d, k => { if (cut) return; G.position.y = p.y + h * (1 - k); G.position.x = p.x + Math.sin(k * 5 + 1) * .012; Q.rotation.y = Math.sin(k * 4) * .3 * (1 - k); }, k => k).catch(() => {}); },
      go(d, fn) { cut = true; self.tween(d, k => fn(k, G), k => k).catch(() => {}); },
      split(d) { cut = true; G.position.copy(p); Q.rotation.y = 0; self.tween(d, k => { const e = 1 - (1 - k) * (1 - k); for (const [m, s] of H) { m.position.set(s * .5 * e, (s > 0 ? .1 : -.06) * e, .1 * s * e); m.rotation.z = -s * .38 * e; m.rotation.y = s * .8 * k; } G.position.y = p.y - .1 * k * k; }, k => k).catch(() => {}); }, hide() { G.visible = false; } };
  }
  strikePoint(f, clip, i = 0) { const q = (cache.clips[clip].meta.pos || [])[i] || [0.6, 0.8, 0], sc = f.conf.scale; const M = cache.clips[clip].meta, r = M.rm ? M.rm[Math.round((M.hit[i] || 0) * M.fps)] * sc : 0; return new THREE.Vector3(f.x + f.face * (q[0] * sc + r), q[1] * sc, f.z + f.face * q[2] * sc); }   // 그 동작에서 칼끝이 지나갈 자리
  warp(f, x) { f.x = x; f.kx = 0; f.kv = 0; f.warped = true; }   // 화면이 가려진 사이 자리를 옮긴다
  async turn(f, d = .45) { const a0 = f.aim, s = f.face; await this.tween(d, k => { f.aim = a0 * (1 - k) - s * Math.PI * k; }, ease.io); f.face = -f.face; f.aim = 0; f.update(0); }   // 카메라 쪽을 지나며 돌아선다
  unaim(f, d = 0.3) { const a0 = f.aim; if (a0) this.tween(d, k => { f.aim = a0 * (1 - k); }).catch(() => {}); }
  // 다음 합을 위해 자세를 푼다. 예전에는 둘 다 처음 자리로 미끄러져 돌아가 합이 끊겼다: 이제는 너무 붙었거나 벌어졌을 때만, 필요한 만큼만 간격을 맞춘다
  async reset(d = 0.4) {
    const F = this.fighters.filter(f => !f.down), mv = [];
    this.fighters.forEach(f => { if (f.frozen) f.frozen = false; f.swing = false; this.unaim(f, d); if (Math.abs(f.z) > 0.01) { const z0 = f.z; mv.push(this.tween(d, k => { f.z = z0 * (1 - k); }, ease.io)); } });
    F.forEach(f => this.toIdle(f, 0.3));
    if (F.length === 2) {
      const [A, B] = F, s = Math.sign(B.x - A.x) || 1, gap = Math.abs(B.x + B.kx - A.x - A.kx), want = clamp(gap, 1.7, 2.3), mid = (A.x + B.x) / 2 * 0.6;   // 가운데로 조금씩 돌아와 화면에서 벗어나지 않게
      for (const [f, x] of [[A, mid - s * want / 2], [B, mid + s * want / 2]]) if (Math.abs(x - f.x) > 0.05) mv.push(this.move(f, x, clamp(Math.abs(x - f.x) / 1.4, 0.25, d + 0.15)));
    } else if (F.length === 1 && Math.abs(F[0].x - F[0].home) > 0.05) mv.push(this.move(F[0], F[0].home, d));
    await Promise.all(mv);
  }
  // ---- 숨 한 번: 화면이 느려지고 가장자리가 어두워진다. 예전의 줄어드는 고리는 눌러야 하는 버튼처럼 보이고 싸움을 끊어서 뺐다
  async breath(o = {}) {
    if (this.ctx.quick) return;
    const dur = Math.max((o.dur || 1.0) * 0.72, o.text ? 1.55 : 0); if (o.text) this.caption(o.text, dur + .3);   // 글이 있으면 읽을 만큼 머물고, 다음 합이 시작되기 전에 거둔다
    this.P.hushT = 1; this.sfx('breath'); this.scale = 0.22; this.slowT = 99; const br = this.fighters[0]; if (br) { if (o.stand !== false && this.fighters.length > 1 && br.curName !== 'stand') { br.play('stand', .45); this.unaim(br, .5); } this.focus(new THREE.Vector3(br.x + br.kx, .85, 0)); this.puff(br, 10); this.after(.25, () => { if (!this.dead) br.express(2, Math.max(.3, dur - .75)); }); this.after(dur - .28, () => { if (!this.dead) br.express(0, .7, .55); }); }   // 눈을 감았다가, 숨이 끝날 때 뜬다
    try { await this.real(dur); } finally { this.P.hushT = 0; this.scale = 1; this.slowT = 0; }
  }
  // 쉬지 않고 이어지는 합: 한 사람이 거두기 전에 다음 공격이 들어간다. list = [[공격자, 받는 이, 공격 옵션], …]
  async flow(list) { for (const [x, y, o] of list) await this.attack(x, y, Object.assign({ keep: true, tail: 0.2 }, o)); }
  // ---- 시작과 끝
  // 대결 화면: 두 폭이 양옆에서 밀려 들어와 사선으로 맞붙고, 칼자국이 그 사이를 가른 뒤 갈라지며 전장이 드러난다
  async intro(a, b, ex = {}) {
    const v = this.vs, F = this.fighters, art = this.ctx.art || (() => null), hex = c => '#' + new THREE.Color(c).getHexString(); v.innerHTML = '';
    const side = (cls, nm, f, ex) => { const d = h('div', 'half ' + cls), A = f && art(f.conf.art || f.conf.model, ex); if (A) { const im = h('img'); im.alt = ''; im.src = A.url; if (A.flip) im.className = 'flip'; d.appendChild(im); } d.appendChild(h('div', 'veil')); if (TITLE[f && f.id]) d.appendChild(h('i', '', this.tx(TITLE[f.id]))); d.appendChild(h('b', '', this.tx(nm))); v.appendChild(d); };
    v.style.setProperty('--c', '#5b8fc4'); v.style.setProperty('--d', F[1] ? hex(F[1].conf.vs || F[1].conf.trail) : '#c9a45c'); side('l', a, F[0], ex.l || 'ser'); side('r', b, F[1], ex.r || 'ang'); v.appendChild(h('div', 'slash')); v.style.setProperty('--sl', (Math.atan(.144 * this.el.clientWidth / this.el.clientHeight) * 57.2958).toFixed(2) + 'deg'); v.appendChild(h('em', '', '對'));
    await Promise.all([...v.querySelectorAll('img')].map(i => i.decode ? Promise.race([i.decode().catch(() => {}), this.real(1.2)]) : 0));
    void v.offsetWidth; v.classList.add('on'); this.sfx('whoosh'); this.after(.3, () => this.sfx('slash')); this.after(.56, () => this.sfx('clash2')); await this.real(this.ctx.reduce ? 1.2 : ex.short ? 1.15 : 1.9);
    this.frame('crane', { cut: true }); this.frame('wide', { k: 2.6, cut: false }); v.classList.add('off'); this.sfx('draw'); await this.real(.5); v.classList.remove('on', 'off'); v.innerHTML = '';
  }
  // 눈매 컷인: 이름난 초식을 쓰기 직전, 화면을 가로지르는 띠에 그 사람의 눈을 크게 비춘다. 그동안 전투는 아주 느리게 흐른다
  // 눈빛: 그림을 덧대는 대신 전장 안의 얼굴로 바싹 다가간다(cutin 과 번갈아 쓴다)
  async glare(f, ex = 0, d = .6) {
    if (this.ctx.quick) return; this.caption(''); const sc = this.scale; if (ex !== 2) { f.blink = 2; f.ex.value.z = 0; } f.express(ex, d + .3, .95); f.ex.value.setComponent(ex, .95);   /* 시간이 거의 멎어 표정이 떠오르지 못했다: 곧바로 바꾼다 */ this.face(f, { k: 1, w: .4, hgt: .24, dty: .012, off: .42, pitch: -.1, roll: -.07 * f.face, cut: true }); const d0 = this.camT.dist, fw = f.ex.value.w; f.ex.value.w = .02; this.rtween(d + .1, u => { this.camT.dist = d0 * (1.08 - .16 * u); }).catch(() => {}); this.camK = 5; this.scale = .1; this.slowT = 99; this.sfx('whoosh');
    try { await this.real(d); } finally { this.scale = sc === .1 ? 1 : sc; this.slowT = 0; f.ex.value.w = fw; }
  }
  async cutin(f, ex, d = .62) {
    if (this.ctx.quick) return; const A = this.ctx.art && this.ctx.art(f.conf.art || f.conf.model, ex), B = this.band; if (!A || !A.meta || !A.meta.eye) return;
    const [ex0, ey, ew, eh] = A.meta.eye, im = h('img'), box = h('div', 'in'), W = this.el.clientWidth * 1.08, rev = f.face < 0; im.alt = ''; im.src = A.url; B.innerHTML = ''; box.appendChild(im); B.appendChild(box); B.style.setProperty('--c', '#' + new THREE.Color(f.conf.vs || f.conf.trail).getHexString()); B.classList.toggle('rev', rev); im.style.setProperty('--from', (rev ? '-' : '') + '14%');
    await (im.decode ? Promise.race([im.decode().catch(() => {}), this.real(.5)]) : 0); const H = B.offsetHeight, iw = Math.max(H * 5.6, Math.min(W * 2.2, H * 8.6)), ih = iw * im.naturalHeight / (im.naturalWidth || 1); im.style.width = iw + 'px'; im.style.left = W * (rev ? .56 : .44) - (ex0 + ew / 2) * iw + 'px'; im.style.top = H * .5 - (ey + eh * .42) * ih + 'px'; void B.offsetWidth;
    this.caption(''); const sc = this.scale; this.scale = .06; this.slowT = 99; B.classList.add('on'); this.sfx('whoosh'); try { await this.real(this.ctx.reduce ? d * .8 : d); } finally { B.classList.remove('on'); this.scale = sc === .06 ? 1 : sc; this.slowT = 0; }
  }
  loop(now) {
    if (this.dead) return; this.raf = requestAnimationFrame(t => this.loop(t));
    if (window.__bManual) return;      // 검사 도구가 tick()을 직접 부른다
    if (!this.ready) { this.last = now; return; }   // 모델·그림을 받는 동안에는 돌리지 않는다(전장이 아직 없다)
    const fast = window.__bFast || 0, real = (now - (this.last || now)) / 1000, rdt = Math.min(fast ? 0.5 : 0.05, real) * (fast || 1); this.last = now;
    if (this.paused || (this.ctx.away && this.ctx.away())) return;
    this.tick(rdt);
    // 느린 기기: 1.5초 평균 프레임이 24ms(약 42fps)보다 길면 그리는 해상도를 한 단계 낮춘다(2 → 1.5 → 1.25 → 1). 빠른 기기는 그대로
    this.wall = (this.wall || 0) + Math.min(real, 1);
    if (!fast && this.wall > 0.9) {   // 실제 시간으로 센다(게임 시계는 느린 기기에서 함께 느려져 조절이 8초 넘게 늦었다)
      const P = this.pf || (this.pf = { t: 0, n: 0 }); P.t += Math.min(real, 0.25); P.n++;   // 실제 걸린 시간(한 번 크게 멈춘 것만으로 낮추지 않게 0.25초까지만 센다)
      if (P.t > (P.t / P.n > 0.05 ? 0.7 : 1.5)) {
        const cur = R.getPixelRatio();
        if (P.t / P.n > 0.024 && this.tier > 0) { this.tier = P.t / P.n > 0.05 ? 0 : this.tier - 1; this.resize(); this.events.push([this.rt, 'tier', this.tier]); }   // 먼저 다듬기(계단 없애기·그림자 크기 → 빛 번짐)를 줄이고
        else if (P.t / P.n > (cur > 1.01 ? 0.024 : 0.04) && cur > .76) { this.dprCap = P.t / P.n > 0.05 ? (cur > 1.01 ? 1 : .75) : cur > 1.5 ? 1.5 : cur > 1.25 ? 1.25 : cur > 1.01 ? 1 : .75; this.resize(); this.events.push([this.rt, 'dpr', this.dprCap]); }
        KEEP.tier = this.tier; KEEP.dpr = this.dprCap; this.pf = { t: 0, n: 0 };
      }
    }
  }
  tick(rdt, draw = true) {
    if (this.dead) return; this.rt += rdt;
    if (this.capEnd && this.rt >= this.capEnd) { this.capEnd = 0; this.cap.classList.remove('on'); }
    if (this.nameEnd && this.rt >= this.nameEnd) { this.nameEnd = 0; this.name.classList.remove('on'); }
    // 실제 시간으로 기다리는 것
    for (let i = this.waits.length - 1; i >= 0; i--) { const w = this.waits[i]; if (w.real !== undefined) { w.real -= rdt; if (w.real <= 0) { this.waits.splice(i, 1); w.res(); } } }
    if (this.slowT > 0) { this.slowT -= rdt; if (this.slowT <= 0) this.scale = 1; }
    let dt = rdt * this.scale; if (this.freeze > 0) { this.freeze -= rdt; dt = 0; }
    this.t += dt;
    for (let i = this.waits.length - 1; i >= 0; i--) { const w = this.waits[i]; if (w.at !== undefined && this.t >= w.at) { this.waits.splice(i, 1); w.res(); } }
    for (let i = this.tweens.length - 1; i >= 0; i--) { const w = this.tweens[i]; w.t += w.real ? rdt : dt; const k = Math.min(1, w.t / w.d); w.fn(w.e(k)); if (k >= 1) { this.tweens.splice(i, 1); w.res(); } }
    this.fighters.forEach((f, i) => { f.foe = this.fighters[1 - i] || null; });
    for (const f of this.fighters) {
      if (dt > 0) this.drive(f); f.calm = (this.P.hushT > .01 || f.deep) && this.freeze <= 0 ? 1 : 0; f.lt = f.calm ? Math.max(dt, rdt * .8) : dt; f.update(dt); f.lt = undefined;   // lt: 접사(숨 고르기) 동안 화면은 느려도 숨·눈꺼풀·머리카락은 제 빠르기로 움직인다
      if (f.trailT > 0 && dt > 0) { f.trailT -= dt; f.gT = (f.gT || 0) - dt; if (f.gT <= 0 && !this.ctx.reduce) { const h = f.bone.Hips.matrixWorld.elements, g = f.gp || (f.gp = [9e9, 0, 0]); if (Math.hypot(h[12] - g[0], h[13] - g[1], h[14] - g[2]) > (h[13] > .75 * f.conf.scale ? .34 : .15)) { g[0] = h[12]; g[1] = h[13]; g[2] = h[14]; f.gT = 0.045; f.ghost(this.scene); } } }
      f.shadow.position.set(f.x + f.kx, 0.004, f.z); f.shadow.visible = f.y > -.05 && f.z > -2.4; f.fsh.forEach((q, i) => { const e = f.bone[i ? 'RightFoot' : 'LeftFoot'].matrixWorld.elements, T = f.bone[i ? 'RightToeBase' : 'LeftToeBase'], t = T ? T.matrixWorld.elements : e, s = f.conf.scale, h = Math.min(e[13] - .075 * s, t[13] - .026 * s), dx = t[12] - e[12], dz = t[14] - e[14], l = Math.hypot(dx, dz) || 1; q.position.set(e[12] + dx * .75, .005, e[14] + dz * .75); q.rotation.z = -Math.atan2(dz, dx); q.scale.set((.24 + l * 1.1) * s, .19 * s, 1); q.material.opacity = .92 * clamp(1 - Math.max(0, h) / .14, 0, 1); q.visible = f.shadow.visible && f.root.visible && q.material.opacity > .02; });   // 발밑 그림자: 디딘 발이 바닥에 붙어 보이게
      f.windX = this.stage.wind.value;
      if (f.conf.aura && f.au && f.au.want > .1 && !f.down && Math.random() < 0.5 && dt > 0) this.aura(f, [1, 0.32, 0.16, 0.8], 1); if (f.au && f.down) f.au.want = 0; if (f.flash.value.w > 0) { f.flash.value.w *= Math.exp(-17 * rdt); if (f.flash.value.w < .02) f.flash.value.w = 0; }   // 번쩍임은 히트스톱 동안에도 가라앉는다
     
      if (f.gather && dt > 0) for (let k = 0; k < 2; k++) this.aura(f, [1, 0.25, 0.1, 0.95], 1);
    }
    if (dt > 0) this.clear(dt); this.ambient(dt);
    if (this.stage.fog) this.stage.fog.material.uniforms.uN.value = this.camS.dist; this.stage.update(dt, rdt); this.parts.update(dt, 0.12 + this.stage.wind.value * 1.6); this.bursts.update(dt || rdt * .6, this.cam); this.arcs.update(dt, rdt); this.flows.update(dt || rdt * .15, this.cam); this.pl.intensity *= Math.exp(-11 * rdt);
    for (const d of this.debris) {   // 부러져 날아간 칼끝: 돌며 떨어져 바닥에 눕는다
      if (d.rest || !dt) continue;
      d.v.y -= 9.8 * dt; d.m.position.addScaledVector(d.v, dt); d.m.rotation.x += d.w.x * dt; d.m.rotation.y += d.w.y * dt; d.m.rotation.z += d.w.z * dt;
      if (d.m.position.y < 0.02 && d.v.y < 0 && !d.fall) {
        if (d.bounce) { d.rest = true; d.m.position.y = 0.012; d.m.rotation.set(0, d.flat ? .35 : d.m.rotation.y, 0); if (!d.flat) { d.m.rotateZ(Math.PI / 2); d.m.rotateX(Math.PI / 2); } this.dust({ x: d.m.position.x, z: d.m.position.z }, 5); }
        else { d.bounce = true; d.v.multiplyScalar(0.35); d.v.y = Math.abs(d.v.y) * 0.4 + 0.6; d.w.multiplyScalar(0.5); this.sfx('clash'); }
      }
      if (d.sync) d.sync();
    }
    // 카메라: 목표 구도로 부드럽게, 흔들림은 금방 가라앉게
    this.follow(rdt); this.camT.yaw += this.camSpin * rdt;
    if (this.track) { const p = this.track(), q = 1 - Math.exp(-14 * rdt); for (const n of 'xyz') { this.camT['t' + n] = p[n]; this.camS['t' + n] += (p[n] - this.camS['t' + n]) * q; } }   // 움직이는 한 점(부러지는 칼)을 붙들고 찍는다
    let edge = 0; if (this.shotSpec && /^(wide|low|ots|chase)/.test(this.shotSpec[0]) && this.fighters.length > 1) { const v = this._ev || (this._ev = new THREE.Vector3()); for (const f of this.fighters) if (f.root.visible) edge = Math.max(edge, Math.abs(v.setFromMatrixPosition(f.bone.Head.matrixWorld).project(this.cam).x)); }   // 한 사람이 화면 가장자리에 걸리면 카메라가 서둘러 따라잡는다
    const c = this.camS, T = this.camT, k = 1 - Math.exp(-Math.max(this.camK, this.camFast || 0, edge > .8 && edge < 2 ? 4 + (edge - .8) * 40 : 0) * rdt);
    for (const key of ['yaw', 'pitch', 'dist', 'tx', 'ty', 'tz', 'fov', 'roll']) c[key] += (T[key] - c[key]) * k;
    this.shakeAmp *= Math.exp(-13 * rdt); this.punchV += (-260 * this.punchF - 26 * this.punchV) * rdt; this.punchF += this.punchV * rdt;
    const hh = this.ctx.reduce ? 0 : 0.006, ht = this.rt, hx = (Math.sin(ht * 1.1) + Math.sin(ht * 2.3 + 1)) * hh, hy = (Math.sin(ht * 1.4 + 2) + Math.sin(ht * 2.9)) * hh * 0.6;   // 손에 든 카메라처럼 아주 조금
    const sx = (Math.random() - .5) * this.shakeAmp + hx, sy = (Math.random() - .5) * this.shakeAmp + hy;
    this.cam.position.set(c.tx + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist + sx, Math.max(c.ty + Math.sin(c.pitch) * c.dist, c.ty > 0 ? Math.min(.62, c.dist * .1) : -99) + sy, c.tz + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist);
    this.cam.lookAt(c.tx + sx, c.ty + sy, c.tz); this.rollK *= Math.exp(-7 * rdt); this.cam.rotateZ(c.roll + (this.ctx.reduce ? 0 : this.rollK + (Math.random() - .5) * this.shakeAmp * .35));
    this.capLift(rdt); const fv = c.fov + clamp(this.punchF, -5, 3) + (this.capS || 0) * 1.1; if (Math.abs(this.cam.fov - fv) > 0.01) { this.cam.fov = fv; this.cam.updateProjectionMatrix(); }
    this.cam.updateMatrixWorld(); this.placeName(); this.post(rdt, c); if (draw) this.draw();
  }
  draw() {
    // 그림자 상자는 두 사람 가운데를 따라간다
    const F = this.fighters, mx = F.length ? F.reduce((q, f) => q + f.x + f.kx, 0) / F.length : 0; this.sun.target.position.set(mx, .5, 0); this.sun.position.copy(this.sunD).multiplyScalar(6).add(this.sun.target.position);
    { const fc = this.shotSpec && /^(face|neck)/.test(this.shotSpec[0]) ? 1 : 0; this.faceK = (this.faceK || 0) + (fc - (this.faceK || 0)) * .25; this.faceW = (this.faceW === undefined ? 1 : this.faceW) + ((this.shotSpec && /B$/.test(this.shotSpec[0]) && this.fighters[1] && this.fighters[1].conf.gold ? .3 : 1) - (this.faceW === undefined ? 1 : this.faceW)) * .25; this.fill.intensity = (this.sunD.z < 0 ? 1.15 : .35) + (this.arena.faceL || .35) * this.faceK * this.faceW; }   // 얼굴 컷에서는 카메라 쪽 빛을 조금 더한다
    this.fill.position.copy(this.cam.position); this.fill.target.position.set(this.camS.tx, .7, 0); const rd = LOOK.rimDir.value.copy(this.sunD); rd.y *= .6; rd.transformDirection(this.cam.matrixWorldInverse); rd.z = -.55; if (Math.abs(rd.x) < .35) rd.x = rd.x < 0 ? -.35 : .35; rd.normalize();
    POST.render(this.scene, this.cam, this.tier > 0);
  }
  post(rdt, c) {   // 후처리 값은 실제 시간으로 움직인다(히트스톱 동안에도 번지고 가라앉게)
    const P = this.P, u = POST.u, dk = (k, r) => P[k] *= Math.exp(-r * rdt), v = this._pv || (this._pv = new THREE.Vector3()), to = (k, t, r) => { P[k] += (t - P[k]) * (1 - Math.exp(-r * rdt)); };
    v.copy(this.fp).project(this.cam); const cx = clamp(v.x * .5 + .5, .1, .9), cy = clamp(v.y * .5 + .5, .1, .9); u.uC.value.set(cx, cy);
    dk('rad', 9); dk('ca', 10); to('lines', P.linesT, 16); to('hush', P.hushT, 7); P.sT += rdt; P.fade = Math.max(0, P.fade - rdt / P.fadeD * .3); to('dim', P.dimT, 5);
    if (P.imp.length) { P.imp[0][1] -= rdt; if (P.imp[0][1] <= 0) P.imp.shift(); } u.uImp.value = P.imp.length ? P.imp[0][0] : 0;
    for (const f of this.fighters) { const F = f.flash.value; if (P.imp.length) { if (!f._fl) f._fl = F.clone(); F.set(0, 0, 0, 2); } else if (f._fl) { F.copy(f._fl); F.w = 0; f._fl = null; } }   // 충격 컷 동안 사람은 새까만 실루엣(어두운 대숲·흰옷에서 형체가 사라지던 것)
    P.ink += clamp(P.inkT - P.ink, -rdt / .7, rdt / .55); if (P.inkP) { v.copy(P.inkP).project(this.cam); u.uInkC.value.set(clamp(v.x * .5 + .5, 0, 1), clamp(v.y * .5 + .5, 0, 1)); }
    const sh = P.sT < .55 ? P.sA * (1 - P.sT / .55) : 0; u.uShockA.value = sh; u.uShock.value.set(cx, cy, .15 + P.sT * 1.9);
    const sq = this.shotSpec, sf = sq && /^face/.test(sq[0]) && this.fighters[/B$/.test(sq[0]) ? 1 : 0], sd = sq && (sq[1].dof || sf && (() => (this._fv || (this._fv = new THREE.Vector3())).setFromMatrixPosition(sf.bone.Head.matrixWorld))); if (sd) this.focus(sd()); to('dof', this.shotSpec ? (sd ? 1 : 0) : P.dofT || 0, this.cutF ? 1e4 : 14); this.cutF = false;   /* 화면을 끊으면 앞 접사의 흐림이 남지 않게 바로 맞춘다 */ u.uZ.value.z = Math.max(.1, -v.copy(this.fp).applyMatrix4(this.cam.matrixWorldInverse).z); u.uZ.value.w = sd ? .16 : .07;   // 얼굴 접사(dof): 앞에 걸린 손과 뒤 배경이 흐려진다
     u.uDof.value = this.ctx.reduce || P.dof < .02 ? 0 : P.dof; u.uRad.value = P.rad; u.uCA.value = P.ca; u.uLines.value = P.lines < .01 ? 0 : P.lines; u.uDark.value = P.dark; u.uHush.value = P.hush; u.uInk.value = P.ink; u.uFade.value = P.fade; u.uT.value = this.rt % 97;
    const B = this.stage.bgU; B.uBias.value = clamp((2.6 - c.dist) * 1.7, 0, 3.4); B.uMul.value.setScalar(P.dim); this.stage.gU.uTint.value.set(...this.arena.tint).multiplyScalar(P.dim);   // 가까이 잡으면 배경이 흐려진다
  }
  ambient(dt) {
    const k = this.arena.fx; if (k === 'none' || !dt) return;
    this.ambT = (this.ambT || 0) + dt; const rate = (k === 'snow' ? 0.022 : k === 'fly' ? 0.13 : 0.075) * (this.tier > 0 ? 1 : 2), R = Math.random, W = this.stage.wind.value;
    while (this.ambT > rate) {
      this.ambT -= rate; const x = this.camS.tx + (R() - .5) * 6.4 - W * 3, z = -3.4 + R() * 5.2;
      if (k === 'snow') this.parts.spawn([x, 2.6, z], [W * .8, -0.36 - R() * 0.26, 0], [1, 1, 1, 0.95], 0.02 + R() * R() * 0.05, 8, 0, 0, 1, { tile: TILE.snow });
      else if (k === 'petal') this.parts.spawn([x, 2.4, z], [0.24 + W, -0.3 - R() * .12, 0], [1, 0.74 + R() * .12, 0.8, 1], 0.045 + R() * .025, 8, 0, 0, 1, { tile: TILE.petal, spin: (R() - .5) * 5, flip: 2 + R() * 3 });
      else if (k === 'leaf') this.parts.spawn([x, 2.4, z], [0.4 + W, -0.34 - R() * .14, 0], [.86 + R() * .1, .34 + R() * .26, .12, 1], 0.06 + R() * .04, 8, 0, 0, 1, { tile: TILE.maple, spin: (R() - .5) * 4, flip: 1.5 + R() * 3 });
      else if (k === 'fly') { this.parts.spawn([x, 0.2 + R() * 1.5, z], [(R() - .5) * 0.16, (R() - .5) * 0.08, 0], [0.75, 1, 0.42, 1], 0.03, 4, 0, 0, 1, { add: 1, glow: 3.4 }); if (R() < .4) this.parts.spawn([x, 2.4, z], [.12, -.3, 0], [.36, .55, .42, .95], .07, 8, 0, 0, 1, { tile: TILE.bamboo, spin: (R() - .5) * 3, flip: 2 + R() * 2 }); }
    }
  }
  async start() {
    this.build(); this.raf = requestAnimationFrame(t => this.loop(t));
    const cfg = this.ctx.cfg;
    const [, plate, floor, side] = await Promise.all([prefetch(cfg), pic(this.ctx.bg), pic(floorOf(cfg.arena)), pic(sideOf(cfg.arena))]); if (this.dead) return this.result; this.stage = new Stage(this.scene, cfg.arena, plate, floor, side); this.stage.group.updateMatrixWorld(true);   // 두 사람의 모델·그림·모션을 한꺼번에 받는다(순서는 아래에서 지킨다: fighters[0]이 무진)
    const a = await this.addFighter(cfg.a || 'mj', cfg.b ? -1.05 : 0, 1);
    const b = cfg.b ? await this.addFighter(cfg.b, 1.05, -1) : null;
    if (this.dead) return this.result;
    // 셰이더를 불러오는 화면 뒤에서 미리 컴파일하고 한 번 그려 둔다: 첫 검광·첫 타격·첫 프레임에 휴대폰이 0.1~0.3초 멈추던 것
    const cool = this.flows.warm(), warm = [...this.arcs.warm(), ...this.bursts.warm()].map(m => { const w = new THREE.Mesh(this.bursts.plane, m); w.frustumCulled = false; w.position.set(0, -5, 0); this.scene.add(w); return w; });
    try { if (R.compileAsync) await R.compileAsync(this.scene, this.cam); else R.compile(this.scene, this.cam); } catch (e) { R.compile(this.scene, this.cam); }
    this.cam.updateMatrixWorld(); this.draw(); warm.forEach(w => this.scene.remove(w)); cool();
    if (this.dead) return this.result;
    this.ready = true; this.loadEl.style.opacity = 0; setTimeout(() => this.loadEl.remove(), 420);
    this.frame(b ? 'wide' : 'solo', { cut: true });
    try { await SCRIPTS[this.id](this, a, b); await this.real(0.2); }
    catch (e) { if (e !== 'stop') console.error('battle script', e); }
    return this.result;
  }
  finish(skipped) { if (this.done) return; this.done = true; if (skipped && SCRIPTS[this.id].flags) this.result.flags = SCRIPTS[this.id].flags(this); this.kill(); this.onEnd && this.onEnd(); }
  kill() {
    if (this.dead) return; this.dead = true; cancelAnimationFrame(this.raf);
    this.waits.splice(0).forEach(w => w.rej('stop')); this.tweens.splice(0).forEach(w => w.rej('stop')); 
    removeEventListener('resize', this.onResize);
    this.fighters.forEach(f => { f.mixer.stopAllAction(); if (f.shell) f.shell.material.dispose(); if (f.lining) f.lining.material.dispose(); f.mesh.geometry.dispose(); f.subs.forEach(q => q.dispose()); f.mat.dispose(); f.outline.material.dispose(); });
    this.parts.dispose(); this.bursts.clear(); this.arcs.clear(); this.flows.clear(); if (this.stage) this.stage.dispose(); if (this.sun && this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } this.debris.forEach(d => { this.scene.remove(d.m); if (d.m.geometry) d.m.geometry.dispose(); }); this.debris.length = 0;
  }
}

let current = null;
window.VNBattle = {
  play(id, ctx) {
    if (current) current.kill();
    const b = current = new Battle(id, ctx);
    if (!SCRIPTS[id]) return Promise.resolve({ flags: [] });
    return new Promise(res => {
      let ended = false; const end = () => { if (ended) return; ended = true; if (current === b) current = null; b.kill(); res(b.result); };
      b.onEnd = () => { if (ctx.wipe && !b.ctx.quick) ctx.wipe(end); else end(); };
      b.start().then(() => { if (!b.done) { b.done = true; b.onEnd(); } }).catch(e => { console.error(e); end(); });
    });
  },
  prefetch,
  stop() { if (current) { current.kill(); current = null; } },
  pause(p) { if (current) current.paused = !!p; },
  get current() { return current; },
  get renderer() { return R; },   // 검사 도구용(그리기 호출 수·삼각형 수)
};
