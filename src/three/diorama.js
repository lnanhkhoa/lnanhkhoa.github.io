// KhoaOS diorama: a clay dev den on a concrete platform behind steel-framed glass walls,
// used as the desktop wallpaper. Orbitable orthographic camera, six clickable stations,
// a typing chibi and a clay cat. Scene content lives in ./dio/*.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { IDS, clamp, ease, makeKit } from './dio/kit.js';
import { buildRoom, WALL_H, WL, PH, PR } from './dio/scene.js';
import { buildHero, drawCode, CODE_CHARS } from './dio/hero.js';

const col = (h) => new THREE.Color(h);

// ---------- time of day presets ----------
const mk = (p) => ({
  sunC: col(p.sunC), sunI: p.sunI, sunPos: new THREE.Vector3(...p.sunPos), fillC: col(p.fillC), fillI: p.fillI,
  hemiS: col(p.hemiS), hemiG: col(p.hemiG), hemiI: p.hemiI, env: p.env, lamp: p.lamp, scr: p.scr, expo: p.expo ?? 1,
  haloC: col(p.haloC), haloA: p.haloA, skyC: col(p.skyC ?? 0x14234a), skyA: p.skyA ?? 0, starA: p.starA, glassC: col(p.glassC), shadowA: p.shadowA,
});
const PRESETS = {
  day: mk({ sunC: 0xfff4e6, sunI: 2.7, sunPos: [-5, 11, 7], fillC: 0xeef1ff, fillI: 0.45, hemiS: 0xffffff, hemiG: 0xd9d4cc, hemiI: 0.68, env: 0.5,
    lamp: 0, scr: 0.6, haloC: 0xffffff, haloA: 0.45, starA: 0, glassC: 0xbcd7ee, shadowA: 0.32 }),
  dawn: mk({ sunC: 0xffdcba, sunI: 2.4, sunPos: [8, 6.5, 6], fillC: 0xdfe6f2, fillI: 0.42, hemiS: 0xf0e9e2, hemiG: 0xcfc2b2, hemiI: 0.62, env: 0.45,
    lamp: 0.25, scr: 0.6, haloC: 0xffe9cf, haloA: 0.5, starA: 0, glassC: 0xf3ede4, shadowA: 0.3 }),
  dusk: mk({ sunC: 0xffab6e, sunI: 2.2, sunPos: [-9, 5.5, 3], fillC: 0xb9c6de, fillI: 0.5, hemiS: 0xd5d6e0, hemiG: 0xc9a488, hemiI: 0.72, env: 0.45,
    lamp: 0.65, scr: 0.8, haloC: 0xe6a878, haloA: 0.28, skyC: 0x51648e, skyA: 0.55, starA: 0.3, glassC: 0xdfe5ee, shadowA: 0.26 }),
  night: mk({ sunC: 0xa6bdf0, sunI: 1.1, sunPos: [-4, 9, 6], fillC: 0x8aa2d8, fillI: 0.28, hemiS: 0x7f95c6, hemiG: 0x424a5c, hemiI: 0.8, env: 0.32,
    lamp: 1, scr: 1, expo: 1.08, haloC: 0x10193a, haloA: 0, skyC: 0x14234a, skyA: 0.96, starA: 1, glassC: 0x9db4dc, shadowA: 0.18 }),
};
function resolveTod(t) {
  if (t && t !== 'auto' && PRESETS[t]) return t;
  // 'auto' follows Ho Chi Minh City time, like the site's auto theme
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date()));
  if (h >= 5 && h < 8) return 'dawn';
  if (h >= 8 && h < 17) return 'day';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}
function clonePreset(p) { const o = {}; for (const k in p) o[k] = p[k].clone ? p[k].clone() : p[k]; return o; }
function copyPreset(src, dst) { for (const k in src) { if (src[k].copy) dst[k].copy(src[k]); else dst[k] = src[k]; } }
function mixPreset(a, b, u, out) {
  for (const k in a) {
    if (typeof a[k] === 'number') out[k] = a[k] + (b[k] - a[k]) * u;
    else if (a[k].isColor) out[k].lerpColors(a[k], b[k], u);
    else out[k].lerpVectors(a[k], b[k], u);
  }
}

export async function createDiorama(host, opts = {}) {
  const o = { insetLeft: 0, insetTop: 0, insetBottom: 0, reducedMotion: false, timeOfDay: 'auto', ...opts };
  // The host is positioned by the page's CSS (.wall, .m-dio > .host). Its computed style is not read here:
  // WebKit reports `static` for everything while a stylesheet is still loading, and forcing `relative`
  // then would override the real rule and collapse the host for good.

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;touch-action:none;';
  canvas.setAttribute('aria-label', '3D room. Drag to rotate, scroll or pinch to zoom. Arrow keys rotate, plus and minus zoom, 0 resets.');
  canvas.tabIndex = -1;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    throw new Error('WebGL unavailable: ' + (e && e.message));
  }
  if (!renderer.getContext()) throw new Error('WebGL unavailable');
  // book spines, cards and the screen are drawn once to canvases: wait briefly for the UI font
  if (document.fonts && document.fonts.load) {
    await Promise.race([
      Promise.all(['600', '700', '800'].map((w) => document.fonts.load(`${w} 16px Manrope`))),
      new Promise((r) => setTimeout(r, 900)),
    ]).catch(() => {});
  }
  host.prepend(canvas);

  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const maxPixelRatio = coarsePointer ? 1.5 : 2;
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 220);
  const DEFAULT_ZOOM = 1;
  camera.zoom = DEFAULT_ZOOM;
  const ELEV = (38 * Math.PI) / 180;
  const CAM_DIR = new THREE.Vector3(Math.cos(ELEV) * Math.SQRT1_2, Math.sin(ELEV), Math.cos(ELEV) * Math.SQRT1_2);
  const CAM_BASE = CAM_DIR.clone().multiplyScalar(60);
  camera.position.copy(CAM_BASE);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld(true);
  const CAM_R = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const CAM_U = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  const uOf = (p) => p.x * CAM_R.x + p.y * CAM_R.y + p.z * CAM_R.z;
  const vOf = (p) => p.x * CAM_U.x + p.y * CAM_U.y + p.z * CAM_U.z;

  // ---------- environment + lights: one soft key, generous fill (studio look) ----------
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmrem.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  roomEnv.traverse((n) => { if (n.geometry) n.geometry.dispose(); if (n.material) n.material.dispose(); });
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.9);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.3);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -8.6, right: 8.6, top: 8.6, bottom: -8.6, near: 2, far: 70 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 4.5;
  key.target.position.set(0, 1, 0);
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0xffffff, 0.4);
  fill.position.set(9, 7, 4);
  scene.add(fill);
  const lampLight = new THREE.PointLight(0xffd09a, 0, 9, 1.5);
  const deskLight = new THREE.PointLight(0xffcf94, 0, 6, 1.5);
  const doorLight = new THREE.PointLight(0xffca8a, 0, 5.5, 1.6);
  const screenLight = new THREE.PointLight(0xa9c6ff, 0, 4, 1.6);
  scene.add(lampLight, deskLight, doorLight, screenLight);

  // ---------- content ----------
  const k = makeKit(renderer.capabilities.getMaxAnisotropy());
  const G = k.G;
  const root = new THREE.Group();
  scene.add(root);
  const room = buildRoom(k, root);
  const hero = buildHero(k, root);
  lampLight.position.copy(room.lampPos);
  deskLight.position.copy(hero.deskLampPos);
  doorLight.position.copy(room.doorLampPos);
  screenLight.position.copy(hero.screenPos);
  // everything that never moves on its own is merged per material: same picture, a fraction of the draw calls
  k.bake(root,
    new Set([hero.torso, hero.head, hero.cat.g, hero.cat.head, hero.cat.tail, hero.cat.body, ...hero.hands.map((h) => h.g), ...room.floaters.map((f) => f.g), ...Object.values(G).map((g) => g.unit)]),
    new Set([...hero.cat.open, ...hero.cat.shut, ...room.floaters.map((f) => f.sh)]));
  // the cat hops, so it is picked through its live (merged) meshes rather than the frozen originals
  G.cat.pick.length = 0;
  G.cat.unit.traverse((n) => { if (n.isMesh) G.cat.pick.push(n); });
  // hover glow: every station material lifts towards a brighter shade of itself, capped so pale paper does not blow out
  for (const id of IDS) for (const m of G[id].mats) {
    m.emissive.copy(m.color).multiplyScalar(0.5).addScalar(0.012);
    const peak = Math.max(m.emissive.r, m.emissive.g, m.emissive.b);
    if (peak > 0.14) m.emissive.multiplyScalar(0.14 / peak);
    m.emissiveIntensity = 0;
  }

  // soft daylight glow behind the room; the night sky itself lives on panels behind the glass (see buildRoom)
  const mkSprite = (tex, color, opacity = 0) => {
    const sm = new THREE.SpriteMaterial({ map: tex.t, color, transparent: true, depthWrite: false, toneMapped: false, opacity });
    k.disposables.push(sm);
    const sp = new THREE.Sprite(sm);
    scene.add(sp);
    return sp;
  };
  const haloT = k.canvasTex(256, 256);
  {
    const x = haloT.ctx, g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.9)'); g.addColorStop(0.78, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); haloT.t.needsUpdate = true;
  }
  const moonT = k.canvasTex(128, 128);
  {
    const x = moonT.ctx;
    x.fillStyle = '#fbf3d6'; x.beginPath(); x.arc(60, 66, 46, 0, 7); x.fill();
    x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(80, 52, 40, 0, 7); x.fill();
    x.globalCompositeOperation = 'source-over';
    moonT.t.needsUpdate = true;
  }
  const halo = mkSprite(haloT, 0xffffff); halo.scale.set(27, 21, 1); halo.renderOrder = -7;
  // the moon hangs just outside the back glass, above the whiteboard
  const moon = mkSprite(moonT, 0xffffff); moon.scale.set(0.9, 0.9, 1); moon.position.set(0.2, 3.34, -WL - 0.5); moon.renderOrder = -4;
  // It shows only while the camera looks in through the back glass: side-on it would hang in mid-air beside the wall.
  const moonSeen = () => moon.material.opacity > 0.01 && camera.position.z > 0.12 * CAM_BASE.length();
  const BACK = new THREE.Vector3(0, 1.4, 0);

  // particles: steam over the mugs, amber sparkles over the cat
  const puffT = k.canvasTex(64, 64);
  {
    const g = puffT.ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    puffT.ctx.fillStyle = g; puffT.ctx.fillRect(0, 0, 64, 64); puffT.t.needsUpdate = true;
  }
  const sparkT = k.canvasTex(64, 64);
  {
    const x = sparkT.ctx;
    x.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? 9 : 27; x.lineTo(32 + Math.sin(a) * r, 32 - Math.cos(a) * r); }
    x.closePath(); x.fillStyle = '#ffc24d'; x.fill(); x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = '#fff1cf'; x.stroke();
    sparkT.t.needsUpdate = true;
  }
  const steamSrc = hero.steam.concat(room.steam);
  const steam = [];
  for (let s = 0; s < steamSrc.length; s++) for (let i = 0; i < 3; i++) { const sp = mkSprite(puffT, 0xffffff); sp.visible = false; sp.renderOrder = 5; steam.push({ sp, src: steamSrc[s], ph: i / 3, spd: 0.45 + i * 0.04 }); }
  const sparks = [];
  for (let i = 0; i < 4; i++) { const sp = mkSprite(sparkT, 0xffffff); sp.visible = false; sp.renderOrder = 6; sparks.push({ sp, t: -1, d: 0, ox: 0, ph: 0 }); }

  // =====================================================================
  // TIME OF DAY
  // =====================================================================
  let todName = resolveTod(o.timeOfDay);
  const cur = clonePreset(PRESETS[todName]);
  let todFrom = null, todTo = null, todU = 1;
  let shadowDirty = true;
  const sunDir = new THREE.Vector3();
  function applyCur() {
    const P = cur;
    sunDir.copy(P.sunPos).normalize();
    key.position.copy(key.target.position).addScaledVector(sunDir, 30);
    key.color.copy(P.sunC); key.intensity = P.sunI;
    fill.color.copy(P.fillC); fill.intensity = P.fillI;
    hemi.color.copy(P.hemiS); hemi.groundColor.copy(P.hemiG); hemi.intensity = P.hemiI;
    scene.environmentIntensity = P.env;
    renderer.toneMappingExposure = P.expo;
    lampLight.intensity = P.lamp * 21;
    deskLight.intensity = P.lamp * 9;
    doorLight.intensity = P.lamp * 7;
    screenLight.intensity = P.lamp * 3.5;
    for (const g of k.glow) {
      if (g.kind === 'screen') g.mat.emissiveIntensity = 0.8 + P.scr * 0.3;
      else if (g.kind === 'bulb') g.mat.emissiveIntensity = P.lamp * 2.4 * g.gain;
      else if (g.kind === 'shade') g.mat.emissiveIntensity = P.lamp * 1.15 * g.gain;
    }
    room.glass.color.copy(P.glassC);
    room.groundShadow.opacity = P.shadowA;
    halo.material.color.copy(P.haloC); halo.material.opacity = P.haloA; halo.visible = P.haloA > 0.01;
    room.sky.color.copy(P.skyC); room.sky.opacity = P.skyA; room.sky.visible = P.skyA > 0.01;
    room.stars.opacity = P.starA; room.stars.visible = P.starA > 0.01;
    moon.material.opacity = P.starA; moon.visible = moonSeen();
    shadowDirty = true;
  }
  applyCur();
  function setTod(t, instant) {
    const next = resolveTod(t);
    if (next === todName && todU >= 1) return;
    todName = next;
    todFrom = clonePreset(cur); todTo = PRESETS[next]; todU = 0;
    if (instant || o.reducedMotion) { copyPreset(todTo, cur); todTo = null; todU = 1; applyCur(); }
    requestRender();
  }

  // =====================================================================
  // IDLE MOTION: typing, breathing, floating cards, steam, cat
  // =====================================================================
  drawCode(hero.screen, CODE_CHARS, true);
  let typed = CODE_CHARS, typePause = 2.5, drawnTyped = CODE_CHARS, drawnBlink = true;
  const headRot = hero.head.rotation.clone();
  function updateChar(dt, t) {
    let typing = false;
    if (typePause > 0) { typePause -= dt; if (typePause <= 0 && typed >= CODE_CHARS) typed = 0; }
    else { typed += dt * 13; typing = true; if (typed >= CODE_CHARS) { typed = CODE_CHARS; typePause = 3.2; } }
    const blink = typing || Math.floor(t * 2) % 2 === 0, n = Math.floor(typed);
    if (n !== drawnTyped || blink !== drawnBlink) { drawCode(hero.screen, n, blink); drawnTyped = n; drawnBlink = blink; }
    for (let i = 0; i < hero.hands.length; i++) { const h = hero.hands[i]; h.g.position.y = h.y + (typing ? Math.max(0, Math.sin(t * 13 + i * 2.1)) * 0.022 : 0); }
    hero.torso.scale.y = 1 + Math.sin(t * 1.7) * 0.006;
    hero.head.rotation.x = headRot.x + Math.sin(t * 0.8) * 0.025;
    hero.head.rotation.y = headRot.y + Math.sin(t * 0.37) * 0.06;
  }
  function updateFloaters(t) {
    for (const f of room.floaters) {
      const s = Math.sin(t * 0.9 + f.ph);
      f.g.position.y = f.y + s * 0.07; f.g.rotation.z = Math.sin(t * 0.6 + f.ph) * 0.035;
      f.sh.scale.set(1.5 - s * 0.1, 1, 1.0 - s * 0.07);
    }
  }
  function updateSteam(t) {
    for (const p of steam) {
      const u = (t * p.spd * 0.5 + p.ph) % 1;
      p.sp.visible = true;
      p.sp.position.set(p.src.x + Math.sin(u * 6 + p.ph * 9) * 0.05, p.src.y + u * 0.55, p.src.z);
      const sc = 0.14 + u * 0.24; p.sp.scale.set(sc, sc, 1);
      p.sp.material.opacity = 0.5 * Math.sin(u * Math.PI);
    }
  }
  const cat = hero.cat;
  const CAT = { react: -1, blink: 0, nextBlink: 2.5, sparksDue: 0, spawn: 0 };
  function catReact() { if (CAT.react >= 0) return; CAT.react = 0; CAT.sparksDue = 3; CAT.spawn = 0; }
  const _hp = new THREE.Vector3();
  function spawnSpark() {
    const h = sparks.find((x) => x.t < 0) || sparks[0];
    h.t = 0; h.d = 1.5 + Math.random() * 0.3; h.ox = (Math.random() - 0.5) * 0.4; h.ph = Math.random() * 6;
    h.sp.visible = true;
  }
  function updateCat(dt, t, idle) {
    let happy = false;
    if (CAT.react >= 0) {
      CAT.react += dt;
      const u = CAT.react / 1.5;
      const hop = u < 0.45 ? Math.sin((u / 0.45) * Math.PI) : u < 0.75 ? Math.sin(((u - 0.45) / 0.3) * Math.PI) * 0.35 : 0;
      cat.g.position.y = cat.y + hop * 0.36;
      const sq = u < 0.08 ? 1 - u * 1.6 : 1 + hop * 0.08;
      cat.g.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
      cat.head.rotation.z = Math.sin(u * Math.PI * 3) * 0.16;
      happy = true;
      CAT.spawn -= dt;
      if (CAT.sparksDue > 0 && CAT.spawn <= 0) { spawnSpark(); CAT.sparksDue--; CAT.spawn = 0.22; }
      if (u >= 1) { CAT.react = -1; cat.g.position.y = cat.y; cat.g.scale.set(1, 1, 1); }
    }
    if (idle) {
      cat.tail.rotation.y = Math.sin(t * 1.3) * 0.11;
      cat.body.scale.y = 1 + Math.sin(t * 1.9) * 0.012;
      if (CAT.react < 0) { cat.head.rotation.z = Math.sin(t * 0.5) * 0.06; cat.head.rotation.y = Math.sin(t * 0.31) * 0.22; }
      CAT.nextBlink -= dt; if (CAT.nextBlink < 0) { CAT.blink = 0.13; CAT.nextBlink = 2.5 + Math.random() * 4; }
      if (CAT.blink > 0) CAT.blink -= dt;
    }
    const shut = happy || CAT.blink > 0;
    for (const e of cat.open) e.visible = !shut;
    for (const e of cat.shut) e.visible = shut;
  }
  function updateSparks(dt) {
    let any = false;
    for (const h of sparks) {
      if (h.t < 0) continue;
      h.t += dt;
      const u = h.t / h.d;
      if (u >= 1) { h.t = -1; h.sp.visible = false; continue; }
      any = true;
      cat.head.getWorldPosition(_hp);
      h.sp.position.set(_hp.x + h.ox + Math.sin(u * 5 + h.ph) * 0.08, _hp.y + 0.45 + u * 1.1, _hp.z + h.ox * 0.5);
      const sc = 0.2 + 0.16 * Math.sin(Math.min(1, u * 3) * Math.PI * 0.5); h.sp.scale.set(sc, sc, 1);
      h.sp.material.opacity = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
    }
    return any;
  }
  const sparksActive = () => { for (const h of sparks) if (h.t >= 0) return true; return false; };

  // =====================================================================
  // CAMERA FIT + ANCHORS
  // =====================================================================
  let W_ = 1, H_ = 1, inset = Math.max(0, o.insetLeft || 0);
  const P = PH - PR * (1 - Math.SQRT1_2); // outermost point of the plinth's rounded corners, per axis
  const roomPts = [new THREE.Vector3(P, -0.65, P), new THREE.Vector3(P, 0, -P), new THREE.Vector3(-P, 0, P), new THREE.Vector3(-WL, WALL_H + 0.2, -WL),
    new THREE.Vector3(WL, WALL_H + 0.2, -WL), new THREE.Vector3(-WL, WALL_H + 0.2, WL)];
  const bboxOf = (pts) => { let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const p of pts) { const u = uOf(p), v = vOf(p); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } return { u0, u1, v0, v1 }; };
  const roomB = bboxOf(roomPts);
  // label anchors (world space), just above each station
  const ANCH = {
    work: hero.anchor, experience: new THREE.Vector3(-4.45, 3.3, -0.2), skills: new THREE.Vector3(-0.35, 3.72, -4.1),
    lab: new THREE.Vector3(-4.45, 3.45, 2.85), about: new THREE.Vector3(-3.7, 3.2, -3.7), contact: new THREE.Vector3(3.3, 3.95, -4.75),
  };
  // tight framing (small hosts): the anchors, the floor in front of the desk and the cat's pouf
  cat.g.updateWorldMatrix(true, false);
  const catFront = cat.g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0.45, -0.17, 0.45));
  const anchorB = bboxOf(Object.values(ANCH).concat([new THREE.Vector3(1.6, 0, 3.4), new THREE.Vector3(4.4, 0, 1.6), new THREE.Vector3(-1.5, 0, 3.4), catFront]));
  const anchors = IDS.map((id) => ({ id, x: -9999, y: -9999, visible: false }));
  let anchorsEmitted = false;
  const controls = new OrbitControls(camera, canvas);
  controls.enabled = false;
  controls.enablePan = false;
  controls.minZoom = 0.7;
  controls.maxZoom = 3.2;
  // Orbit stays close to the default 3/4 view: at grazing elevations or near side-on azimuths the
  // square platform projects to a thin, skewed parallelogram and the room reads as warped.
  controls.minPolarAngle = Math.PI / 2 - (50 * Math.PI) / 180;
  controls.maxPolarAngle = Math.PI / 2 - (28 * Math.PI) / 180;
  // Full 360° orbit: the sky panels behind the glass are single-sided and the moon hides when the
  // camera is outside the back wall, so the room stays readable from every side.
  controls.minAzimuthAngle = -Infinity;
  controls.maxAzimuthAngle = Infinity;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.8;
  const orbitOffset = new THREE.Vector3();
  const orbitAngles = new THREE.Spherical();
  let fitScale = 1, shiftU = 0, shiftV = 0, projectedZoom = camera.zoom;
  function updateProjection() {
    // Keep the orbit target centred in the space beside the sidebar, at every zoom.
    const u = shiftU / camera.zoom, v = shiftV / camera.zoom;
    camera.left = -W_ / 2 / fitScale + u; camera.right = W_ / 2 / fitScale + u;
    camera.top = H_ / 2 / fitScale + v; camera.bottom = -H_ / 2 / fitScale + v;
    camera.updateProjectionMatrix();
    projectedZoom = camera.zoom;
  }
  function placeBackdrop() {
    orbitOffset.subVectors(camera.position, controls.target).normalize();
    halo.position.copy(BACK).addScaledVector(orbitOffset, -45);
    moon.visible = moonSeen();
  }
  function fit() {
    let s, cu, cv, cx, cy;
    const tight = W_ < 520;
    if (!tight) {
      const aw = Math.max(80, W_ - inset);
      const ue = roomB.u1 - roomB.u0, ve = roomB.v1 - roomB.v0;
      // the room fills the free area between the page chrome above (menu bar) and below (hint, view controls)
      const top = o.insetTop + 12, avail = Math.max(80, H_ - top - o.insetBottom - 6);
      s = Math.min((0.93 * aw) / ue, avail / ve);
      cu = (roomB.u0 + roomB.u1) / 2; cv = (roomB.v0 + roomB.v1) / 2; cx = inset + aw / 2; cy = top + avail / 2;
    } else {
      const ue = anchorB.u1 - anchorB.u0, ve = anchorB.v1 - anchorB.v0;
      s = Math.min((W_ - 24) / ue, (H_ - 70) / ve);
      cu = (anchorB.u0 + anchorB.u1) / 2; cv = (anchorB.v0 + anchorB.v1) / 2; cx = W_ / 2;
      const top = 62 + (H_ - 70 - ve * s) / 2; // a 48px label hangs 12px above its anchor
      cy = top + (ve * s) / 2;
    }
    // Pivot on the platform's vertical axis at about desk height so rotation spins the room in place
    // instead of swinging it; the projection offset lands the framed bbox centre beside the sidebar.
    const PIVOT_Y = 1;
    fitScale = s; shiftU = cu + (W_ / 2 - cx) / s; shiftV = cv - PIVOT_Y * CAM_U.y + (cy - H_ / 2) / s;
    orbitOffset.subVectors(camera.position, controls.target);
    controls.target.set(0, PIVOT_Y, 0);
    camera.position.copy(controls.target).add(orbitOffset);
    updateProjection();
    controls.update();
    camera.updateMatrixWorld(true);
    placeBackdrop();
    for (const c of room.captions) c.visible = !tight; // the plinth sides are cropped in the tight framing
    anchorsEmitted = false;
  }
  function rotateBy(azimuth, polar = 0) {
    if (!interactive) return;
    orbitOffset.subVectors(camera.position, controls.target);
    orbitAngles.setFromVector3(orbitOffset);
    orbitAngles.theta = clamp(orbitAngles.theta + azimuth, controls.minAzimuthAngle, controls.maxAzimuthAngle);
    orbitAngles.phi = clamp(orbitAngles.phi + polar, controls.minPolarAngle, controls.maxPolarAngle);
    camera.position.copy(controls.target).add(orbitOffset.setFromSpherical(orbitAngles));
    controls.update();
  }
  function zoomBy(factor) {
    if (!interactive) return;
    camera.zoom = clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom);
    viewChanged();
  }
  function resetView() {
    if (!interactive) return;
    camera.position.copy(controls.target).add(CAM_BASE);
    camera.zoom = DEFAULT_ZOOM;
    controls.update();
    viewChanged();
  }
  const _pv = new THREE.Vector3();
  // approximate label boxes (CSS px) used to keep neighbouring labels apart; the DOM owns the real ones
  const LABEL_W = { work: 126, experience: 186, skills: 124, lab: 130, about: 136, contact: 132 }, LABEL_H = 52;
  const ax = new Float32Array(IDS.length), ay = new Float32Array(IDS.length), av = new Uint8Array(IDS.length), ord = new Uint8Array(IDS.length);
  const lowestFirst = (a, b) => ay[b] - ay[a];
  function emitAnchors() {
    // a label sits above its anchor: below minY it would run under the menu bar (or off the card), so it is hidden
    const tight = W_ < 520, half = tight ? 24 : 80, minY = tight ? 60 : 92;
    for (let i = 0; i < anchors.length; i++) {
      const id = anchors[i].id, g = G[id].unit, sc = g.scale.x;
      _pv.copy(ANCH[id]);
      if (sc !== 1) _pv.sub(g.position).multiplyScalar(sc).add(g.position);
      _pv.project(camera);
      ax[i] = (_pv.x * 0.5 + 0.5) * W_; ay[i] = (-_pv.y * 0.5 + 0.5) * H_;
      // Labels are centred on the anchor: hide one before it slides under the sidebar or off-screen.
      av[i] = ax[i] > inset + half && ax[i] < W_ - half && ay[i] > minY && ay[i] < H_ - 4 ? 1 : 0;
    }
    // Keep neighbouring labels apart. Two one-way sweeps, so a label squeezed between two others cannot bounce:
    // bottom-up, each label is lifted clear of those below it (never past the top limit); then top-down,
    // whatever still collides is pushed below the label above it.
    const n = anchors.length, h = tight ? 48 : LABEL_H;
    for (let i = 0; i < n; i++) ord[i] = i;
    ord.sort(lowestFirst);
    for (let dir = -1; dir <= 1; dir += 2) {
      for (let a = dir < 0 ? 1 : n - 2; a >= 0 && a < n; a -= dir) {
        const i = ord[a];
        if (!av[i]) continue;
        for (let b = a + dir; b >= 0 && b < n; b += dir) {
          const j = ord[b];
          if (!av[j] || Math.abs(ax[i] - ax[j]) >= (tight ? 48 : (LABEL_W[anchors[i].id] + LABEL_W[anchors[j].id]) / 2 + 6)) continue;
          if (dir < 0) { if (ay[j] - ay[i] < h) ay[i] = Math.max(minY, ay[j] - h); }
          else if (ay[i] - ay[j] < h) ay[i] = ay[j] + h;
        }
      }
    }
    let changed = !anchorsEmitted;
    for (let i = 0; i < anchors.length; i++) {
      const out = anchors[i], visible = av[i] === 1;
      if (Math.abs(ax[i] - out.x) > 0.4 || Math.abs(ay[i] - out.y) > 0.4 || visible !== out.visible) changed = true;
      out.x = ax[i]; out.y = ay[i]; out.visible = visible;
    }
    if (changed) { anchorsEmitted = true; o.onAnchors && o.onAnchors(anchors); }
  }

  // =====================================================================
  // LOOP: render on demand, parked when nothing moves
  // =====================================================================
  let raf = 0, disposed = false, interactive = false, sceneVisible = true, lastT = 0, lastRender = 0, lastShadow = 0, tIdle = 0, renderedOnce = false;
  let hovered = null, forced = null, hoverCat = false, pointerX = 0, pointerY = 0, pointerPending = false, viewDirty = true;
  const idleOn = () => interactive && !o.reducedMotion;
  function requestRender() { if (!raf && !disposed && sceneVisible && !document.hidden) raf = requestAnimationFrame(frame); }
  const hoverState = {};
  for (const id of IDS) hoverState[id] = 0;
  const hoverTarget = (id) => (hovered === id || forced === id ? 1 : 0);
  const hoverBusy = () => { for (const id of IDS) if (Math.abs(hoverState[id] - hoverTarget(id)) > 0.001) return true; return false; };

  function frame(now) {
    raf = 0;
    if (disposed || !sceneVisible || document.hidden) return;
    if (!lastT) lastT = now - 16;
    const idle0 = idleOn();
    const reacting = CAT.react >= 0 || sparksActive();
    const pendingBusy = viewDirty || pointerPending || todTo || todU < 1 || reacting || hoverBusy();
    // idle motion is gentle: 30 fps is enough unless something else needs the frame
    if (!pendingBusy && renderedOnce && idle0 && now - lastRender < 29) { requestRender(); return; }
    const dt = Math.min((now - lastT) / 1000, 0.1);
    lastT = now; lastRender = now;
    let busy = false;
    if (pointerPending) { pointerPending = false; setHover(pickAt(pointerX, pointerY)); }
    if (todTo) {
      todU = Math.min(1, todU + dt / 0.9);
      mixPreset(todFrom, todTo, ease(todU), cur);
      applyCur();
      if (todU >= 1) todTo = null;
      busy = true;
    }
    for (const id of IDS) {
      const tgt = hoverTarget(id);
      if (Math.abs(hoverState[id] - tgt) > 0.001) {
        hoverState[id] += Math.sign(tgt - hoverState[id]) * Math.min(Math.abs(tgt - hoverState[id]), dt * 8);
        const e = ease(hoverState[id]);
        const g = G[id];
        g.unit.scale.setScalar(1 + 0.03 * e);
        for (const m of g.mats) m.emissiveIntensity = e;
        busy = true; shadowDirty = true;
      }
    }
    let idle = false;
    if (idle0) {
      idle = true; tIdle += dt;
      updateChar(dt, tIdle);
      updateFloaters(tIdle);
      updateSteam(tIdle);
      updateCat(dt, tIdle, true);
      updateSparks(dt);
      shadowDirty = true;
    } else if (reacting) {
      // a click on the cat while the idle loop is parked (reduced motion)
      updateCat(dt, tIdle, false);
      updateSparks(dt);
      busy = true; shadowDirty = true;
    }
    if (shadowDirty && (now - lastShadow >= 32 || !idle0)) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; lastShadow = now; }
    renderer.render(scene, camera);
    viewDirty = false;
    renderedOnce = true;
    emitAnchors();
    if (busy || idle || shadowDirty) requestRender();
  }

  // ---------- picking ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const allPick = IDS.flatMap((id) => G[id].pick).concat(G.cat.pick);
  const allProxy = IDS.flatMap((id) => G[id].proxies);
  const hits = [];
  function pickAt(cx, cy) {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return null;
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    hits.length = 0;
    ray.intersectObjects(allPick, false, hits);
    if (!hits.length) ray.intersectObjects(allProxy, false, hits);
    return hits.length ? hits[0].object.userData.id : null;
  }
  let down = null, moved = false;
  function setHover(id) {
    const isCat = id === 'cat';
    const st = isCat ? null : id;
    if (st === hovered && isCat === hoverCat) return;
    const prev = hovered;
    hovered = st; hoverCat = isCat;
    canvas.style.cursor = down ? 'grabbing' : id ? 'pointer' : 'grab';
    if (prev !== st) o.onHover && o.onHover(st);
    requestRender();
  }
  function viewChanged() {
    if (projectedZoom !== camera.zoom) updateProjection();
    camera.updateMatrixWorld(true);
    placeBackdrop();
    viewDirty = true; anchorsEmitted = false; pointerPending = false;
    setHover(null);
    requestRender();
  }
  controls.addEventListener('change', viewChanged);
  const onMove = (e) => {
    if (!interactive) return;
    if (down) { if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) moved = true; return; }
    if (e.pointerType === 'touch') return;
    pointerX = e.clientX; pointerY = e.clientY; pointerPending = true;
    requestRender();
  };
  const onDown = (e) => {
    if (!interactive) return;
    pointerPending = false;
    if (down) { moved = true; return; } // A pinch must never become a station click.
    down = { id: e.pointerId, x: e.clientX, y: e.clientY }; moved = false;
    canvas.style.cursor = 'grabbing';
    canvas.focus({ preventScroll: true });
  };
  const onUp = (e) => {
    if (!interactive || !down) { down = null; return; }
    if (e.pointerId !== down.id) return;
    const was = moved || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6;
    down = null;
    if (!was && e.button <= 0) {
      const id = pickAt(e.clientX, e.clientY);
      if (id === 'cat') { catReact(); requestRender(); }
      else if (id) o.onSelect && o.onSelect(id);
    }
    if (e.pointerType !== 'touch') setHover(pickAt(e.clientX, e.clientY));
  };
  const onLeave = () => { pointerPending = false; setHover(null); };
  const onCancel = () => { down = null; moved = true; onLeave(); };
  const onKey = (e) => {
    if (!interactive || e.ctrlKey || e.metaKey || e.altKey) return;
    const step = Math.PI / 12;
    switch (e.key) {
      case 'ArrowLeft': rotateBy(-step); break;
      case 'ArrowRight': rotateBy(step); break;
      case 'ArrowUp': rotateBy(0, -step); break;
      case 'ArrowDown': rotateBy(0, step); break;
      case '+': case '=': zoomBy(1.15); break;
      case '-': zoomBy(1 / 1.15); break;
      case '0': case 'Home': resetView(); break;
      default: return;
    }
    e.preventDefault();
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onCancel);
  canvas.addEventListener('lostpointercapture', onCancel);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('keydown', onKey);

  function syncVisibility() {
    if (document.hidden || !sceneVisible) { cancelAnimationFrame(raf); raf = 0; }
    else { lastT = 0; requestRender(); }
  }
  document.addEventListener('visibilitychange', syncVisibility);
  const visibilityObserver = new IntersectionObserver(([entry]) => { sceneVisible = entry.isIntersecting; syncVisibility(); });
  visibilityObserver.observe(host);

  function measure() {
    const r = host.getBoundingClientRect();
    W_ = Math.max(1, Math.round(r.width)); H_ = Math.max(1, Math.round(r.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    renderer.setSize(W_, H_, false);
    fit();
    requestRender();
  }
  const ro = new ResizeObserver(measure);
  ro.observe(host);
  measure();
  // first frame synchronously so the wallpaper is never blank
  cancelAnimationFrame(raf); raf = 0;
  renderer.shadowMap.needsUpdate = true;
  frame(performance.now());

  return {
    setInteractive(v) {
      v = !!v;
      if (v === interactive) return;
      interactive = v;
      controls.enabled = v;
      canvas.tabIndex = v ? 0 : -1;
      canvas.style.cursor = v ? 'grab' : '';
      canvas.style.pointerEvents = v ? 'auto' : 'none';
      if (!v) { pointerPending = false; down = null; setHover(null); }
      else lastT = 0;
      requestRender();
    },
    setInsetLeft(px) { inset = Math.max(0, px || 0); fit(); requestRender(); },
    setTimeOfDay(t) { o.timeOfDay = t; setTod(t, false); },
    highlight(id) { forced = IDS.includes(id) ? id : null; requestRender(); },
    rotateBy,
    zoomBy,
    resetView,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf); raf = 0;
      ro.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onCancel);
      canvas.removeEventListener('lostpointercapture', onCancel);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('keydown', onKey);
      controls.removeEventListener('change', viewChanged);
      controls.dispose();
      scene.traverse((n) => { if (n.isInstancedMesh) n.dispose(); });
      k.dispose();
      key.shadow.map && key.shadow.map.dispose();
      envTarget.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
