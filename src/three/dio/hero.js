// Hero vignette of the clay diorama: Khoa typing at his desk (the "work" station), the props
// around him, the floor book stacks and the clay cat.
import * as THREE from 'three';
import { C, css, rr, boltPath, txt, lines } from './kit.js';

export const HERO = { x: 1.55, z: 1.55, yaw: 0.1, s: 0.88 };
const DESK_Y = 1.78;   // desk top surface
const TZ = -0.25;      // torso centre (character faces -z, towards the desk)
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
const BONE = css(C.bone);

// ---------- main monitor: the editor he types into ----------
const KW = '#e5924f', FN = '#7fb4e6', ID = '#ece7dc', OP = '#9aa3b2', CM = '#6f7a8a', OK = '#8cc474';
const CODE = [
  [['const ', KW], ['buildApp', FN], [' = ', OP], ['async ', KW], ['() => {', OP]],
  [['  const ', KW], ['ideas', ID], [' = ', OP], ['await ', KW], ['gatherIdeas', FN], ['();', OP]],
  [['  const ', KW], ['code', ID], [' = ', OP], ['await ', KW], ['writeCode', FN], ['(ideas);', OP]],
  [['  return ', KW], ['deploy', FN], ['(code);', OP]],
  [['};', OP]],
  [],
  [['// ship it', CM]],
];
export const CODE_CHARS = CODE.reduce((n, l) => n + l.reduce((m, t) => m + t[0].length, 0), 0);
/** Draws the editor with the first `typed` characters visible. Canvas is 640×400. */
export function drawCode(tx, typed, blink) {
  const x = tx.ctx, W = 640, H = 400;
  x.fillStyle = '#161a22'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#1f242e'; x.fillRect(0, 0, W, 38);
  ['#e0604a', '#e6b450', OK].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(22 + i * 20, 19, 6, 0, 7); x.fill(); });
  txt(x, 'project', 96, 20, { s: 15, w: 600, a: 'left', c: '#7f8898' });
  txt(x, 'awesome-app', 168, 20, { s: 15, w: 700, a: 'left', c: '#d5d9e0' });
  x.fillStyle = '#1a1f29'; x.fillRect(512, 38, 128, H - 38 - 34);
  txt(x, 'TODO', 526, 70, { s: 15, a: 'left', c: '#7f8898' });
  ['Plan', 'Code', 'Test', 'Deploy'].forEach((s, i) => {
    const y = 104 + i * 34;
    x.fillStyle = OK; rr(x, 526, y - 10, 20, 20, 5); x.fill();
    x.strokeStyle = '#161a22'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(531, y); x.lineTo(535, y + 4); x.lineTo(542, y - 5); x.stroke();
    txt(x, s, 554, y + 1, { s: 16, w: 600, a: 'left', c: '#d5d9e0' });
  });
  x.fillStyle = '#1f242e'; x.fillRect(0, H - 34, W, 34);
  x.fillStyle = OK; x.beginPath(); x.arc(470, H - 17, 5, 0, 7); x.fill();
  txt(x, 'All systems ready', 484, H - 16, { s: 14, w: 600, a: 'left', c: '#a3abb8' });
  x.font = `600 20px ${MONO}`; x.textAlign = 'left'; x.textBaseline = 'middle';
  const cw = x.measureText('m').width;
  let left = typed, cx = 52, cy = 78;
  CODE.forEach((ln, i) => {
    const y = 78 + i * 38;
    x.fillStyle = '#4a5261'; x.fillText(String(i + 1), 18, y);
    let px = 52;
    for (const [s, c] of ln) {
      if (left <= 0) break;
      const part = s.slice(0, left); left -= s.length;
      x.fillStyle = c; x.fillText(part, px, y);
      px += part.length * cw;
      cx = px; cy = y;
    }
  });
  if (blink) { x.fillStyle = ID; x.fillRect(cx + 2, cy - 13, 3, 26); }
  tx.t.needsUpdate = true;
}

// ---------- portrait monitor: a terminal that never changes ----------
const HASH = '#e6b450';
const TERM = [
  [['~/khoa/portfolio ', FN], ['main', OK]],
  [['$ ', OK], ['git log --oneline', ID]],
  [['a1f3c9e ', HASH], ['feat: dev den', OP]],
  [['7be02d4 ', HASH], ['fix: orbit clamps', OP]],
  [['3c9d1aa ', HASH], ['perf: merge meshes', OP]],
  [],
  [['$ ', OK], ['npm test', ID]],
  [[' ✓ ', OK], ['sections  12 passed', OP]],
  [[' ✓ ', OK], ['diorama    8 passed', OP]],
  [],
  [['$ ', OK], ['npm run build', ID]],
  [['✓ built in 2.41s', OK]],
  [['$ ', OK], ['▌', ID]],
];
function drawTerm(x, W, H) {
  x.fillStyle = '#12151b'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#1f242e'; x.fillRect(0, 0, W, 7);
  txt(x, 'zsh', W / 2, 3.8, { s: 3.6, w: 600, c: '#7f8898' });
  x.font = `600 3.9px ${MONO}`; x.textAlign = 'left'; x.textBaseline = 'middle';
  TERM.forEach((ln, i) => {
    let px = 5;
    for (const [s, c] of ln) { x.fillStyle = c; x.fillText(s, px, 15 + i * 7.6); px += x.measureText(s).width; }
  });
}
function drawKeys(x, W, H) {
  x.fillStyle = '#1d1f24'; rr(x, 0, 0, W, H, 2.5); x.fill();
  const rows = [14, 14, 13, 12], kh = (H - 5) / 5;
  rows.forEach((n, r) => {
    const kw = (W - 5) / n;
    for (let c = 0; c < n; c++) {
      const edge = c === 0 || c === n - 1;
      x.fillStyle = r === 0 && c === 0 ? css(C.rust) : r === 2 && c === n - 1 ? css(C.ochre) : edge ? '#6a707a' : BONE;
      rr(x, 2.5 + c * kw + 0.5, 2.5 + r * kh + 0.5, kw - 1, kh - 1, 1.2); x.fill();
    }
  });
  const kw = (W - 5) / 14, y = 2.5 + 4 * kh + 0.5;
  x.fillStyle = '#6a707a';
  for (const c of [0, 1, 2, 10, 11, 12, 13]) { rr(x, 2.5 + c * kw + 0.5, y, kw - 1, kh - 1, 1.2); x.fill(); }
  x.fillStyle = BONE; rr(x, 2.5 + 3 * kw + 0.5, y, kw * 7 - 1, kh - 1, 1.2); x.fill();
}

/**
 * Clay hair: chunky tapered locks swept over a sphere (centre c, radius R) and merged into one geometry.
 * A lock runs from direction `a` to `b`, each [azimuth, elevation] (azimuth 0 = face, elevation π/2 = crown);
 * `r` is its half-width, `lift` how far the tip stands off the scalp, `bend` bows it sideways.
 */
function hairGeo(c, R, locks) {
  const SEG = 16, RING = 14, THICK = 0.78, pos = [], idx = [];
  const v = () => new THREE.Vector3();
  const d0 = v(), d1 = v(), dm = v(), e = v(), p = v(), p1 = v(), tan = v(), bin = v();
  const dir = (q, o) => o.set(Math.cos(q[1]) * Math.sin(q[0]), Math.sin(q[1]), Math.cos(q[1]) * Math.cos(q[0]));
  // half-width along the lock: slim root tucked under its neighbours, full belly, tapered round tip
  const prof = (t) => (t < 0.36 ? 0.4 + 0.6 * Math.sin((Math.PI / 2) * t / 0.36) : Math.pow(Math.max(0, 1 - ((t - 0.36) / 0.64) ** 2), 0.85));
  for (const lk of locks) {
    dir(lk.a, d0); dir(lk.b, d1);
    dm.addVectors(d0, d1).normalize();
    bin.crossVectors(d0, d1).normalize();
    dm.addScaledVector(bin, (lk.bend ?? 0) * d0.angleTo(d1) * 0.5).normalize();
    const centre = (t, o) => {
      const u = 1 - t;
      e.set(0, 0, 0).addScaledVector(d0, u * u).addScaledVector(dm, 2 * u * t).addScaledVector(d1, t * t).normalize();
      return o.copy(c).addScaledVector(e, R + lk.r * THICK * prof(t) * 0.3 + (lk.lift ?? 0) * t * t);
    };
    const base = pos.length / 3;
    for (let i = 0; i < SEG; i++) {
      const t = 1 - (1 - i / SEG) ** 1.5, w = lk.r * prof(t);
      centre(Math.min(1, t + 0.01), p1); centre(Math.max(0, t - 0.01), tan); tan.subVectors(p1, tan).normalize();
      centre(t, p);
      e.addScaledVector(tan, -e.dot(tan)).normalize(); // outward normal of the lock, e is still the scalp direction at t
      bin.crossVectors(tan, e);
      for (let j = 0; j < RING; j++) {
        const f = (j / RING) * Math.PI * 2, cw = Math.cos(f) * w, sh = Math.sin(f) * w * THICK;
        pos.push(p.x + bin.x * cw + e.x * sh, p.y + bin.y * cw + e.y * sh, p.z + bin.z * cw + e.z * sh);
      }
    }
    centre(0, p); pos.push(p.x, p.y, p.z);
    centre(1, p); pos.push(p.x, p.y, p.z);
    const root = base + SEG * RING, tip = root + 1;
    for (let j = 0; j < RING; j++) {
      const j1 = (j + 1) % RING;
      for (let i = 0; i < SEG - 1; i++) {
        const a = base + i * RING + j, b = base + (i + 1) * RING + j, a1 = base + i * RING + j1, b1 = base + (i + 1) * RING + j1;
        idx.push(a, b, a1, a1, b, b1);
      }
      idx.push(root, base + j, base + j1, base + (SEG - 1) * RING + j, tip, base + (SEG - 1) * RING + j1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Elbow of a two-bone limb from shoulder S to target T, bent towards `pole`. */
function elbow(S, T, l1, l2, pole) {
  const d = T.clone().sub(S), L = Math.min(d.length(), l1 + l2 - 1e-3), dir = d.normalize();
  const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  return S.clone().addScaledVector(dir, a).addScaledVector(perp, h);
}

/** Chibi skull (face towards +z) with a squarer jaw: widened below the cheekbones in front of the ears, flatter under the chin. */
function headGeo(R) {
  const WS = 64, g = new THREE.SphereGeometry(R, WS, 44), p = g.attributes.position;
  const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < p.count; i++) {
    const v = p.getY(i) / R, jaw = ss(0.05, -0.5, v) * ss(-0.25, 0.25, p.getZ(i) / R) * 0.13, d = Math.max(0, -0.5 - v);
    p.setXYZ(i, p.getX(i) * (1 + jaw), (v + 0.56 * d * d) * R, p.getZ(i) * (1 + jaw * 0.6));
  }
  g.computeVertexNormals();
  // the two edges of the wrap share positions: give them one normal so no seam shows
  const n = g.attributes.normal;
  for (let a = 0; a < n.count; a += WS + 1) {
    const b = a + WS, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l);
  }
  return g;
}

export function buildHero(k, root) {
  const { RB, CYL, SPH, CAPS, CONE, TORUS, LATHE, PLANE, DISC, SLAB, CARD, M, mesh, grp, rod, tube, decal, blob, G } = k;
  const out = { steam: [] };
  const camYaw = Math.PI / 4; // default view direction; props with a face or label turn towards it
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // navy rug under the whole vignette, bone border and zigzag bands woven in
  k.setTag('decor');
  const HS = HERO.s;
  {
    const rw = 5.7 * HS, rd = 4.3 * HS;
    const rug = grp(root, HERO.x - HS * (0.3 * Math.cos(HERO.yaw) + 0.75 * Math.sin(HERO.yaw)), 0.035, HERO.z + HS * (0.3 * Math.sin(HERO.yaw) - 0.75 * Math.cos(HERO.yaw)), [0, HERO.yaw, 0]);
    mesh(SLAB(rw, rd, 0.1, 0.04, 0.012), M(C.navyD, { r: 0.97 }), rug, 0, 0, 0, { cast: false });
    decal(rug, rw, rd, (x, W, H) => {
      x.strokeStyle = 'rgba(226,220,205,0.8)'; x.lineJoin = 'miter';
      x.lineWidth = 2.6; x.strokeRect(11, 11, W - 22, H - 22);
      x.lineWidth = 1.2; x.strokeRect(17, 17, W - 34, H - 34);
      for (const y of [32, H - 32]) {
        x.lineWidth = 2.2; x.beginPath();
        const n = Math.round((W - 60) / 22), step = (W - 60) / n;
        for (let i = 0; i <= n; i++) x.lineTo(30 + i * step, y + (i % 2 ? -8 : 8));
        x.stroke();
      }
      x.strokeStyle = css(C.rust); x.lineWidth = 2;
      for (const y of [47, H - 47]) { x.beginPath(); x.moveTo(26, y); x.lineTo(W - 26, y); x.stroke(); }
    }, { flat: true, y: 0.002 });
  }

  k.setTag('work');
  // the station unit keeps scale 1 for the hover pulse; the vignette inside it is sized against the door and shelves
  const unit = grp(root, HERO.x, 0, HERO.z, [0, HERO.yaw, 0]);
  G.work.unit = unit;
  const W = grp(unit);
  W.scale.setScalar(HS);
  const wood = M(C.walnut, { r: 0.68 }), steel = M(C.steel, { r: 0.62 }), black = M(C.ink, { r: 0.5 });

  // =====================================================================
  // DESK + SIDE TABLE: walnut tops on square steel frames
  // =====================================================================
  const DX = 0.25, DZ = -1.45;
  mesh(RB(3.3, 0.12, 1.6, 0.03), wood, W, DX, DESK_Y - 0.06, DZ);
  mesh(RB(3.0, 0.07, 1.34, 0.015), steel, W, DX, DESK_Y - 0.155, DZ);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) mesh(RB(0.09, DESK_Y - 0.19, 0.09, 0.015), steel, W, DX + sx * 1.455, (DESK_Y - 0.19) / 2, DZ + sz * 0.625);
    mesh(RB(0.06, 0.06, 1.25, 0.012), steel, W, DX + sx * 1.455, 0.3, DZ);
  }
  blob(W, DX, DZ, 3.9, 2.2, 0.2, 0.045);
  const SX = -2.05, SZ = -0.9, SY = 1.2; // side table stands forward of the desk edge, clear of his head from the default view
  mesh(RB(1.3, 0.1, 1.15, 0.025), wood, W, SX, SY - 0.05, SZ);
  mesh(RB(1.12, 0.06, 0.97, 0.012), steel, W, SX, SY - 0.13, SZ);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(RB(0.08, SY - 0.16, 0.08, 0.012), steel, W, SX + sx * 0.52, (SY - 0.16) / 2, SZ + sz * 0.445);
  blob(W, SX, SZ, 1.7, 1.6, 0.2, 0.045);

  // books + pencil cup + mug on the side table
  {
    const BR = 0.42;
    const st = grp(W, SX - 0.02, SY, SZ + 0.04, [0, BR, 0]);
    k.book(st, { w: 0.9, h: 0.19, d: 0.64, color: C.navy, label: 'System Design', y: 0, rot: -0.05 });
    k.book(st, { w: 0.86, h: 0.19, d: 0.62, color: C.olive, label: 'Clean Code', y: 0.19, rot: 0.06 });
    const top = 0.38, face = camYaw - HERO.yaw - BR;
    const cup = grp(st, -0.2, top, -0.06, [0, face, 0]);
    mesh(LATHE('pcup', [[0, 0], [0.135, 0], [0.145, 0.012], [0.15, 0.3], [0.13, 0.3], [0.125, 0.05], [0, 0.05]]), M(C.steelL, { r: 0.55, metal: 0.2 }), cup);
    [[C.ochre, -0.05, 0.02, 0.2, -0.14], [C.ink, 0.04, -0.03, -0.16, 0.1], [C.rust, 0.0, 0.05, 0.05, 0.22]].forEach(([c, px, pz, rz, rx]) => {
      const p = grp(cup, px, 0.06, pz, [rx, 0, rz]);
      mesh(CYL(0.024, 0.024, 0.4, 10), M(c, { r: 0.6 }), p, 0, 0.2, 0);
      mesh(CONE(0.024, 0.07, 10), M(C.oak), p, 0, 0.435, 0);
      mesh(CONE(0.009, 0.026, 8), M(C.ink), p, 0, 0.457, 0, { cast: false });
    });
    const mg = grp(st, 0.22, top, 0.1, [0, face, 0]);
    const enamel = M(C.steel, { r: 0.5 });
    mesh(LATHE('mug', [[0, 0], [0.11, 0], [0.122, 0.012], [0.13, 0.25], [0.115, 0.25], [0.105, 0.04], [0, 0.04]]), enamel, mg);
    mesh(CYL(0.112, 0.112, 0.012, 24), M(0x4a2f20, { r: 0.35 }), mg, 0, 0.215, 0, { cast: false });
    mesh(TORUS(0.07, 0.024, Math.PI * 1.1, 10, 20), enamel, mg, -0.118, 0.13, 0, { rot: [0, 0, Math.PI / 2 - 0.15] });
    const arc = 1.5, cg = new THREE.CylinderGeometry(0.129, 0.123, 0.2, 20, 1, true, -arc / 2, arc);
    k.disposables.push(cg);
    decal(mg, 0.19, 0.2, (x, W_, H) => { lines(x, ['Focus', 'Build', 'Repeat'], W_ / 2, H / 2, 5.4, { s: 5, c: BONE }); }, { geo: cg, y: 0.13, ppu: 600 });
    out.steam.push(mg.localToWorld(V(0, 0.34, 0)));
  }

  // =====================================================================
  // WORKSTATION (he sits slightly turned at the desk; chair, body, keyboard and main monitor share that turn)
  // =====================================================================
  const CG = grp(W, -0.15, 0, 0, [0, -0.3, 0]);
  const LP = grp(CG, 0.3, DESK_Y, -1.3, [0, 0.25, 0]);
  {
    // felt desk mat, mechanical keyboard, mouse
    mesh(RB(1.56, 0.014, 0.56, 0.006, 1), M(C.slate, { r: 0.97 }), LP, 0.1, 0.007, 0.04, { cast: false });
    mesh(RB(0.98, 0.07, 0.36, 0.02), black, LP, 0, 0.049, 0.02);
    decal(LP, 0.92, 0.3, drawKeys, { flat: true, y: 0.0845, z: 0.02, opaque: true, r: 0.6, ppu: 420 });
    mesh(SPH(0.075, 16, 12), black, LP, 0.68, 0.04, 0.08, { sc: [0.82, 0.5, 1.3] });
    // main monitor on a stand
    mesh(RB(0.5, 0.03, 0.3, 0.012), steel, LP, 0, 0.015, -0.58);
    mesh(RB(0.1, 0.5, 0.05, 0.015), steel, LP, 0, 0.26, -0.62);
    const head = grp(LP, 0, 0.68, -0.52, [-0.07, 0, 0]);
    mesh(RB(1.5, 0.96, 0.055, 0.022), black, head);
    const tx = k.canvasTex(640, 400);
    const sm = k.glowMat('screen', { map: tx.t, r: 0.7, color: 0x0c0d12 }); // self-lit: nearly no diffuse, so lamps leave no hotspot on it
    sm.polygonOffset = true; sm.polygonOffsetFactor = -2; sm.polygonOffsetUnits = -2;
    const scr = mesh(PLANE(1.42, 0.8875), sm, head, 0, 0, 0.0285, { cast: false });
    out.screen = tx;
    out.screenPos = scr.localToWorld(V(0, 0, 0.5));
  }

  // portrait monitor on an arm, headphones, notebook + pen, sticky note, desk lamp
  {
    const mon = grp(W, 1.56, DESK_Y, -2.06, [0, -0.22, 0]);
    mesh(RB(0.3, 0.035, 0.2, 0.012), steel, mon, 0, 0.0175, 0);
    mesh(CYL(0.032, 0.032, 0.9, 14), steel, mon, 0, 0.47, 0);
    rod(mon, [0, 0.9, 0], [0, 0.96, 0.14], 0.03, steel);
    const pan = grp(mon, 0, 0.96, 0.17, [-0.05, 0, 0]);
    mesh(RB(0.2, 0.2, 0.05, 0.02), steel, pan, 0, 0, -0.03);
    mesh(RB(0.8, 1.34, 0.05, 0.02), black, pan);
    decal(pan, 0.72, 1.26, drawTerm, { z: 0.0265, opaque: true, glow: 'screen', color: 0x0c0d12, r: 0.7, ppu: 500 });

    const hp = grp(W, 1.62, DESK_Y, -1.66, [0, 0.5, 0]);
    for (const s of [-1, 1]) {
      mesh(CYL(0.125, 0.135, 0.08, 24), black, hp, s * 0.18, 0.04, 0);
      mesh(CYL(0.085, 0.085, 0.014, 20), M(C.steelL, { r: 0.6 }), hp, s * 0.18, 0.085, 0, { cast: false });
    }
    mesh(TORUS(0.18, 0.026, Math.PI, 10, 28), black, hp, 0, 0.045, 0, { rot: [-Math.PI / 2, 0, 0], sc: [1, 1.3, 1] });

    const nb = grp(W, 1.62, DESK_Y, -1.08, [0, 0.2, 0]);
    mesh(RB(0.52, 0.055, 0.7, 0.016), black, nb, 0, 0.0275, 0);
    mesh(RB(0.5, 0.04, 0.68, 0.012, 2), M(C.paper, { r: 0.95 }), nb, 0.012, 0.024, 0, { cast: false });
    mesh(RB(0.03, 0.058, 0.705, 0.008, 1), M(C.rust), nb, 0.16, 0.0285, 0, { cast: false });
    decal(nb, 0.36, 0.56, (x, W_, H) => {
      lines(x, ['DISCIPLINE', 'TODAY', 'FREEDOM', 'TOMORROW'], W_ / 2, H * 0.4, 7.6, { s: 5.6, c: BONE, max: W_ - 3 });
      boltPath(x, W_ / 2, H * 0.8, 3.4); x.fillStyle = css(C.ochre); x.fill();
    }, { flat: true, x: -0.07, y: 0.057, ppu: 520 });
    const pen = grp(nb, 0.215, 0.083, 0.03, [0, Math.PI / 2 - 0.06, 0]);
    mesh(CAPS(0.024, 0.4, 6, 12), M(C.steelL, { r: 0.4, metal: 0.3 }), pen, 0, 0, 0, { rot: [0, 0, Math.PI / 2] });
    mesh(CYL(0.025, 0.025, 0.03, 12), M(C.brass, { r: 0.3, metal: 0.5 }), pen, 0.1, 0, 0, { rot: [0, 0, Math.PI / 2], cast: false });

    const sn = grp(W, 1.45, DESK_Y - 0.26, DZ + 0.815, [0.1, 0.08, 0.05]);
    mesh(RB(0.42, 0.42, 0.012, 0.005, 1), M(C.sticky, { r: 0.9 }), sn, 0, 0, 0);
    decal(sn, 0.42, 0.42, (x, W_, H) => {
      lines(x, ['ONE STEP', 'AT A TIME'], W_ / 2, H * 0.4, 8.6, { s: 6.6, c: '#4f4217' });
      txt(x, '</>', W_ / 2, H * 0.76, { s: 7, c: css(C.rustD) });
    }, { z: 0.008, ppu: 520 });

    const dl = grp(W, -0.95, DESK_Y, -1.95);
    mesh(CYL(0.17, 0.19, 0.04, 24), steel, dl, 0, 0.02, 0);
    tube(dl, [[0, 0.04, 0], [-0.04, 0.5, 0.02], [0.08, 0.86, 0.1], [0.3, 0.98, 0.26]], 0.025, steel, { seg: 28 });
    const hd = grp(dl, 0.42, 0.88, 0.33, [-0.5, 0, 0.75]);
    mesh(LATHE('dlampO', [[0.2, -0.01], [0.19, 0], [0.09, 0.17], [0.04, 0.19]]), steel, hd);
    mesh(LATHE('dlampI', [[0.04, 0.17], [0.07, 0.15], [0.17, -0.01], [0.2, -0.01]]), k.glowMat('shade', { color: 0xf3dfb8, emissive: 0xffbe6e, r: 0.7, gain: 0.7 }), hd, 0, 0, 0, { cast: false });
    mesh(SPH(0.065, 12, 8), k.glowMat('bulb', { color: 0xfff1d2, emissive: 0xffc878, gain: 1.4 }), hd, 0, 0.06, 0, { cast: false });
    out.deskLampPos = hd.localToWorld(V(0, -0.25, 0));
  }

  // =====================================================================
  // CHAIR: slate task chair on a black five-star base
  // =====================================================================
  {
    const ch = grp(CG, 0, 0, -0.1);
    const fab = M(C.slate, { r: 0.92 });
    mesh(RB(1.04, 0.18, 0.98, 0.06), fab, ch, 0, 0.9, 0);
    mesh(RB(0.42, 0.1, 0.42, 0.03), black, ch, 0, 0.77, 0);
    mesh(CYL(0.065, 0.065, 0.52, 16), steel, ch, 0, 0.5, 0);
    mesh(CYL(0.11, 0.12, 0.12, 20), black, ch, 0, 0.23, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.31, px = Math.cos(a) * 0.56, pz = Math.sin(a) * 0.56;
      rod(ch, [0, 0.22, 0], [px, 0.15, pz], 0.045, black);
      mesh(SPH(0.078, 14, 10), black, ch, px, 0.078, pz);
    }
    blob(W, -0.15, -0.1, 1.7, 1.7, 0.26, 0.045);
    tube(ch, [[0, 0.84, 0.3], [0, 0.88, 0.51], [0, 1.2, 0.57], [0, 1.55, 0.51]], 0.05, black, { seg: 24 });
    const back = grp(ch, 0, 1.82, 0.45, [0.09, 0, 0]);
    mesh(CARD(1.0, 1.02, 0.16, 0.15, 0.045), fab, back);
    for (const s of [-1, 1]) mesh(RB(0.05, 0.84, 0.02, 0.008), M(C.rust, { r: 0.85 }), back, s * 0.3, 0, 0.072, { cast: false });
  }

  // =====================================================================
  // CHARACTER: chibi Khoa, navy hoodie, short textured hair with a fade, round glasses
  // =====================================================================
  const hood = M(C.hoodie, { r: 0.92 }), hoodD = M(C.hoodieD, { r: 0.92 }), skin = M(C.skin, { r: 0.72 }), pants = M(C.jeans, { r: 0.9 });
  const T = grp(CG, 0, 1.0, TZ, [-0.06, 0, 0]);
  out.torso = T;
  // broad through the shoulders, straight down to the hem
  mesh(LATHE('torso', [[0, 0], [0.3, 0], [0.41, 0.06], [0.445, 0.2], [0.45, 0.45], [0.465, 0.7], [0.455, 0.9], [0.37, 1.05], [0.2, 1.13], [0, 1.15]], 48), hood, T, 0, 0, 0, { sc: [1.1, 1, 0.84] });
  mesh(TORUS(0.425, 0.058, Math.PI * 2, 10, 48), hoodD, T, 0, 0.11, 0, { rot: [Math.PI / 2, 0, 0], sc: [1.1, 0.84, 1] });
  // hood resting on the upper back + collar
  mesh(SPH(0.3, 24, 18), hood, T, 0, 0.98, 0.26, { sc: [1.3, 0.72, 0.72] });
  mesh(SPH(0.22, 20, 14), hood, T, 0, 0.8, 0.335, { sc: [1.15, 0.8, 0.54] });
  mesh(TORUS(0.24, 0.08, Math.PI * 2, 12, 36), hood, T, 0, 1.1, 0.02, { rot: [Math.PI / 2 + 0.22, 0, 0], sc: [1, 0.9, 1] });
  mesh(CYL(0.17, 0.18, 0.22, 18), skin, T, 0, 1.16, -0.02);

  // legs: dark jeans, chunky sneakers
  for (const s of [-1, 1]) {
    rod(CG, [s * 0.21, 1.19, TZ + 0.02], [s * 0.24, 1.19, TZ - 0.72], 0.19, pants);
    rod(CG, [s * 0.24, 1.14, TZ - 0.75], [s * 0.24, 0.36, TZ - 0.69], 0.16, pants);
    mesh(CYL(0.13, 0.13, 0.1, 16), M(C.bone, { r: 0.9 }), CG, s * 0.24, 0.3, TZ - 0.69);
    const sh = grp(CG, s * 0.24, 0, TZ - 0.8, [0, s * -0.1, 0]);
    mesh(RB(0.35, 0.11, 0.66, 0.04), M(C.sole, { r: 0.8 }), sh, 0, 0.055, 0);
    mesh(RB(0.31, 0.19, 0.58, 0.09), M(C.shoe, { r: 0.75 }), sh, 0, 0.18, 0.01);
    mesh(SPH(0.15, 18, 12), M(C.shoe, { r: 0.75 }), sh, 0, 0.17, -0.18, { sc: [1.02, 0.78, 1.1] });
    mesh(RB(0.2, 0.12, 0.04, 0.015), M(C.rust, { r: 0.8 }), sh, 0, 0.2, 0.295, { cast: false });
    for (const lz of [-0.1, -0.02]) mesh(CAPS(0.014, 0.12, 4, 8), M(C.steelL, { r: 0.8 }), sh, 0, 0.278, lz, { rot: [0, 0, Math.PI / 2], cast: false });
    blob(CG, s * 0.24, TZ - 0.8, 0.62, 0.95, 0.22, 0.046);
  }

  // arms: shoulders → IK elbow → wrists resting on the keyboard
  out.hands = [];
  for (const s of [-1, 1]) {
    const tgt = CG.worldToLocal(LP.localToWorld(V(s * 0.27, 0.155, 0.13)));
    const wrist = tgt.clone().add(V(s * 0.03, 0.035, 0.12));
    const S = V(s * 0.5, 2.0, TZ - 0.07);
    const E = elbow(S, wrist, 0.46, 0.48, V(s * 1, -0.18, 0.25));
    mesh(SPH(0.19, 18, 14), hood, CG, S.x, S.y, S.z);
    rod(CG, S.toArray(), E.toArray(), 0.158, hood);
    rod(CG, E.toArray(), wrist.toArray(), 0.14, hood);
    const cuffDir = wrist.clone().sub(E).normalize();
    rod(CG, wrist.clone().addScaledVector(cuffDir, -0.05).toArray(), wrist.clone().addScaledVector(cuffDir, 0.03).toArray(), 0.153, hoodD);
    const h = grp(CG, tgt.x, tgt.y, tgt.z, [0, 0.2 + s * 0.12, 0]);
    mesh(SPH(0.12, 18, 14), skin, h, 0, 0, 0, { sc: [1.05, 0.62, 1.25] });
    mesh(SPH(0.05, 12, 10), skin, h, -s * 0.11, -0.01, -0.03, { sc: [1, 0.8, 1.3] });
    for (let f = 0; f < 4; f++) mesh(CAPS(0.031, 0.06, 4, 8), skin, h, (f - 1.5) * 0.058, -0.015, -0.145, { rot: [Math.PI / 2 - 0.25, 0, 0] });
    out.hands.push({ g: h, y: tgt.y });
  }

  // head
  const H = grp(T, 0, 1.63, -0.02, [-0.1, -0.38, 0]);
  H.scale.setScalar(0.9);
  out.head = H;
  const HEAD = [1, 0.93, 0.97];
  const F = grp(H, 0, 0, 0, [0, Math.PI, 0]); // authored facing +z
  const skull = headGeo(0.6);
  k.disposables.push(skull);
  mesh(skull, skin, F, 0, 0, 0, { sc: HEAD });
  {
    const ink = M(C.hair, { r: 0.6 }), rim = M(C.ink, { r: 0.45 }), skinD = M(C.skinD, { r: 0.72 });
    for (const s of [-1, 1]) {
      mesh(SPH(0.043, 14, 10), ink, F, s * 0.21, 0.055, 0.553, { sc: [1, 1.2, 0.5], cast: false });
      rod(F, [s * 0.095, 0.262, 0.55], [s * 0.31, 0.258, 0.488], 0.03, ink, { cast: false });
      mesh(SPH(0.125, 16, 12), skin, F, s * 0.585, -0.03, -0.02, { sc: [0.5, 1, 0.82] });
      mesh(SPH(0.07, 12, 10), skinD, F, s * 0.618, -0.03, -0.01, { sc: [0.3, 0.9, 0.7], cast: false });
      // round glasses
      mesh(TORUS(0.158, 0.024, Math.PI * 2, 10, 40), rim, F, s * 0.215, 0.035, 0.588, { rot: [0, s * 0.3, 0] });
      mesh(DISC(0.15, 28), M(0xdcecf6, { r: 0.08, o: 0.14, k: 'lens' }), F, s * 0.215, 0.035, 0.586, { rot: [0, s * 0.3, 0], cast: false });
      rod(F, [s * 0.365, 0.05, 0.545], [s * 0.6, 0.08, 0.04], 0.017, rim, { cast: false });
    }
    rod(F, [-0.065, 0.07, 0.615], [0.065, 0.07, 0.615], 0.018, rim, { cast: false });
    mesh(SPH(0.042, 12, 10), skinD, F, 0, -0.075, 0.585, { sc: [1, 1.1, 1], cast: false });
    mesh(TORUS(0.075, 0.014, Math.PI * 0.42, 8, 16), ink, F, 0, -0.115, 0.598, { rot: [0.2, 0, Math.PI * 1.29], cast: false });

    // hair: faded sides and nape under a darker top, short chunky locks pushed up into a quiff
    const hair = new THREE.MeshPhysicalMaterial({ color: C.hair, roughness: 0.55, sheen: 0.7, sheenRoughness: 0.5, sheenColor: 0x54463f });
    k.disposables.push(hair); G.work.mats.add(hair);
    // a cap is the part of a head-shaped shell above a plane tilted back by `tilt`: high over the forehead, low on the nape
    const cap = (grow, reach, tilt, m) => {
      const g = new THREE.SphereGeometry(0.6, 56, 28, 0, Math.PI * 2, 0, reach);
      k.disposables.push(g);
      const shell = grp(F);
      shell.scale.set(HEAD[0] * grow, HEAD[1] * grow, HEAD[2] * grow);
      mesh(g, m, shell, 0, 0, 0, { rot: [-tilt, 0, 0] });
    };
    cap(1.018, 1.575, 0.725, M(C.fade, { r: 0.85 }));
    // short tufts in three rings around the crown whorl, each growing away from it with a slight swirl;
    // the ones aimed at the forehead stand up into the quiff
    const TILT = 0.42, REACH = 1.12;
    const at = (rho, phi) => {
      const sr = Math.sin(rho), cr = Math.cos(rho), f = sr * Math.cos(phi);
      const x = sr * Math.sin(phi), y = cr * Math.cos(TILT) + f * Math.sin(TILT), z = -cr * Math.sin(TILT) + f * Math.cos(TILT);
      return [Math.atan2(x, z), Math.asin(y)];
    };
    const locks = [];
    for (const [n, r0, r1, r, ph] of [[5, 0.1, 0.52, 0.125, 0.4], [9, 0.42, 0.86, 0.125, 0], [13, 0.74, REACH + 0.03, 0.115, 0.24]]) {
      for (let i = 0; i < n; i++) {
        const phi = ph + (i / n) * Math.PI * 2, front = Math.max(0, Math.cos(phi)) ** 2 * (r1 > 1 ? 1 : 0.35);
        locks.push({ a: at(r0, phi), b: at(r1 + front * 0.1, phi + 0.3), r: r * (1 + front * 0.25), lift: 0.045 + front * 0.13, bend: 0.3 });
      }
    }
    cap(1.055, REACH, TILT, hair);
    const hg = hairGeo(V(0, -0.03, 0), 0.6, locks);
    k.disposables.push(hg);
    mesh(hg, hair, F);
  }
  // label anchor: just above the hair
  out.anchor = H.localToWorld(V(0, 0, 0));
  out.anchor.y += 0.84 * HS;
  k.proxy('work', W, 3.4, 2.0, 1.7, DX, 1.0, DZ);

  // =====================================================================
  // FLOOR STACKS + PLANTS (decor)
  // =====================================================================
  k.setTag('decor');
  const stack = (px, pz, ry, items) => {
    const g = grp(root, px, 0.035, pz, [0, ry, 0]);
    let y = 0;
    items.forEach(([label, color, w, rot], i) => { k.book(g, { w, h: 0.25, d: 0.8, color, label, y, rot, x: (i - 1) * 0.02 }); y += 0.25; });
    blob(root, px, pz, 1.7, 1.4, 0.24, 0.04);
  };
  stack(-1.5, 2.85, camYaw - 0.22, [['GROWTH', C.rust, 1.12, 0.05], ['CONSISTENCY', C.navy, 1.08, -0.07], ['FOCUS', C.olive, 1.02, 0.1]]);
  stack(4.0, 1.55, camYaw + 0.2, [['IMPROVE', C.slate, 1.1, -0.06], ['LEARN', C.forest, 1.04, 0.08], ['BUILD', C.ochre, 1.0, -0.04]]);
  k.plant(root, 4.35, 0, 0.35, 1.75, { rot: camYaw, seed: 5, leaves: 6, tall: 0.48 });
  blob(root, 4.35, 0.35, 0.95, 0.95, 0.22, 0.012);
  k.plant(root, 3.55, 0.035, 2.6, 1.15, { rot: camYaw + 0.3, seed: 8, leaves: 5, tall: 0.36 });
  blob(root, 3.55, 2.6, 0.6, 0.6, 0.2, 0.04);

  // =====================================================================
  // CAT (clickable, own tag)
  // =====================================================================
  {
    const CX = 2.75, CZ = 3.75;
    mesh(LATHE('pouf', [[0, 0], [0.5, 0], [0.6, 0.05], [0.62, 0.12], [0.56, 0.19], [0.3, 0.2], [0, 0.17]]), M(C.olive, { r: 0.95 }), root, CX, 0, CZ);
    blob(root, CX, CZ, 1.7, 1.7, 0.22, 0.012);
    k.setTag('cat');
    const cg = grp(root, CX, 0.17, CZ, [0, camYaw + 0.25, 0]);
    G.cat.unit = cg;
    const gin = M(C.ginger, { r: 0.85 }), ginD = M(C.gingerD, { r: 0.85 }), wht = M(C.bone, { r: 0.85 }), ink = M(C.ink, { r: 0.35 }), nose = M(C.nose, { r: 0.7 });
    // pear-shaped seated body: cream bib, tucked front paws, haunches and hind feet
    const body = grp(cg, 0, 0, 0);
    mesh(LATHE('catbody', [[0, 0], [0.3, 0.02], [0.375, 0.15], [0.345, 0.34], [0.25, 0.5], [0.16, 0.58], [0, 0.6]], 36), gin, body, 0, 0, 0, { sc: [1, 1, 0.92] });
    mesh(SPH(0.22, 20, 14), wht, body, 0, 0.3, 0.23, { sc: [0.72, 1, 0.45] });
    for (const s of [-1, 1]) {
      mesh(SPH(0.085, 14, 10), wht, body, s * 0.105, 0.06, 0.32, { sc: [1, 0.8, 1.3] });
      mesh(SPH(0.14, 16, 12), gin, body, s * 0.3, 0.1, 0.08, { sc: [0.78, 0.72, 1.25] });
      mesh(SPH(0.07, 12, 10), wht, body, s * 0.33, 0.05, 0.27, { sc: [1, 0.75, 1.3] });
    }
    for (const [sy, sr] of [[0.4, 0.29], [0.31, 0.34]]) mesh(TORUS(sr, 0.024, Math.PI * 0.7, 6, 18), ginD, body, 0, sy, -0.02, { rot: [Math.PI / 2, 0, Math.PI * 1.15], sc: [1, 0.92, 1], cast: false });
    const tail = grp(cg, 0, 0, 0);
    tube(tail, [[-0.08, 0.1, -0.3], [0.26, 0.08, -0.36], [0.48, 0.08, -0.08], [0.46, 0.09, 0.22], [0.3, 0.1, 0.4]], 0.075, gin, { seg: 28 });
    mesh(SPH(0.082, 14, 10), wht, tail, 0.29, 0.1, 0.405);
    // big round head with wide cheeks, soft ears and a short cream muzzle
    const head = grp(cg, 0, 0.8, 0.06);
    mesh(SPH(0.33, 32, 24), gin, head, 0, 0, 0, { sc: [1.14, 0.9, 0.96] });
    const ear = LATHE('catear', [[0.15, 0], [0.135, 0.07], [0.09, 0.16], [0.04, 0.215], [0, 0.23]], 20);
    for (const s of [-1, 1]) {
      mesh(SPH(0.16, 18, 14), gin, head, s * 0.2, -0.085, 0.09, { sc: [1, 0.8, 0.95] });
      mesh(ear, gin, head, s * 0.23, 0.19, -0.02, { rot: [0, 0, -s * 0.42], sc: [1, 1, 0.6] });
      mesh(ear, ginD, head, s * 0.226, 0.2, 0.04, { rot: [0, 0, -s * 0.42], sc: [0.6, 0.66, 0.3], cast: false });
      mesh(SPH(0.1, 16, 12), wht, head, s * 0.068, -0.095, 0.3, { sc: [1, 0.8, 0.62], cast: false });
    }
    mesh(SPH(0.06, 12, 10), wht, head, 0, -0.165, 0.265, { sc: [1.1, 0.7, 0.7], cast: false });
    mesh(SPH(0.032, 10, 8), nose, head, 0, -0.05, 0.357, { sc: [1.25, 0.8, 0.8], cast: false });
    for (let i = -1; i <= 1; i++) rod(head, [i * 0.075, 0.235, 0.2], [i * 0.082, 0.29, 0.07], 0.022, ginD, { cast: false });
    const open = [], shut = [];
    for (const s of [-1, 1]) {
      open.push(mesh(SPH(0.055, 14, 10), ink, head, s * 0.14, 0.02, 0.292, { sc: [1, 1.22, 0.5], cast: false }));
      open.push(mesh(SPH(0.018, 8, 6), wht, head, s * 0.14 - 0.02, 0.05, 0.32, { cast: false }));
      const sh = mesh(TORUS(0.05, 0.013, Math.PI * 0.8, 6, 14), ink, head, s * 0.14, 0.0, 0.298, { rot: [0, s * 0.3, Math.PI * 0.1], cast: false });
      sh.visible = false; shut.push(sh);
    }
    mesh(TORUS(0.2, 0.028, Math.PI * 2, 8, 28), M(C.navy, { r: 0.7 }), cg, 0, 0.6, 0.02, { rot: [Math.PI / 2, 0, 0], sc: [1, 0.92, 1], cast: false });
    mesh(SPH(0.042, 10, 8), M(C.brass, { r: 0.3, metal: 0.5 }), cg, 0, 0.568, 0.215, { cast: false });
    out.cat = { g: cg, head, tail, body, open, shut, y: 0.17 };
  }
  return out;
}
