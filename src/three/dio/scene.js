// Room shell (concrete platform + steel-framed glass walls) and the five wall-side stations of the clay diorama.
import * as THREE from 'three';
import { C, css, hash, rr, boltPath, inkOn, txt, lines } from './kit.js';
import { companies, lab } from '../../data';

export const WL = 5.05;      // wall centre line: x = -WL and z = -WL
export const RC = 1.3;       // radius of the rounded glass corner
export const WALL_H = 4.3;
export const XE = 4.75;      // where each wall ends on the open sides
const SPINES = [C.navy, C.olive, C.rust, C.slate, C.ochre, C.forest, C.bone, C.navyL, C.walnutD];
const BONE = css(C.bone);

export function buildRoom(k, root) {
  const { RB, CYL, SPH, CAPS, CONE, TORUS, LATHE, SLAB, CARD, BOLT3, M, mesh, grp, rod, tube, decal, blob, G } = k;
  const out = { steam: [], floaters: [], captions: [] };

  // =====================================================================
  // PLATFORM: charcoal plinth, poured-concrete floor with slab joints
  // =====================================================================
  k.setTag('decor');
  mesh(SLAB(11.1, 11.1, 1.75, 0.6, 0.08), M(C.plinth, { r: 0.82 }), root, 0, -0.05, 0, { cast: false });
  mesh(SLAB(10.3, 10.3, 1.4, 0.12, 0.03), M(C.concrete, { r: 0.92 }), root, 0, 0, 0, { cast: false });
  decal(root, 10.2, 10.2, (x, W, H) => {
    rr(x, 6, 6, W - 12, H - 12, 134); x.clip();
    x.strokeStyle = 'rgba(60,58,54,0.13)'; x.lineWidth = 2.4;
    for (const v of [W / 2 - 170, W / 2 + 170]) { x.beginPath(); x.moveTo(v, 0); x.lineTo(v, H); x.moveTo(0, v); x.lineTo(W, v); x.stroke(); }
  }, { flat: true, y: 0.002, ppu: 100 });
  {
    const m = new THREE.MeshBasicMaterial({ map: k.blobTex, color: 0x4a4d55, transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false });
    k.disposables.push(m);
    const sh = new THREE.Mesh(k.FLAT(1, 1), m);
    sh.scale.set(18.5, 1, 18.5); sh.position.set(0.4, -1.15, 0.4); sh.renderOrder = -1;
    root.add(sh);
    out.groundShadow = m;
  }

  // =====================================================================
  // GLASS WALLS: two clear panels joined by a rounded corner, matte steel rails and posts
  // =====================================================================
  {
    const gt = k.canvasTex(256, 256), x = gt.ctx;
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(255,255,255,0.46)'); g.addColorStop(0.2, 'rgba(255,255,255,0.19)'); g.addColorStop(0.7, 'rgba(255,255,255,0.2)'); g.addColorStop(1, 'rgba(255,255,255,0.5)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.save(); x.translate(128, 128); x.rotate(-0.42);
    for (const [px, w, a] of [[-150, 34, 0.34], [-96, 10, 0.24], [18, 46, 0.3], [84, 8, 0.2], [150, 26, 0.26]]) {
      const s = x.createLinearGradient(px, 0, px + w, 0);
      s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(0.5, `rgba(255,255,255,${a})`); s.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = s; x.fillRect(px, -260, w, 520);
    }
    x.restore();
    gt.t.wrapS = THREE.RepeatWrapping; gt.t.needsUpdate = true;
    const gm = new THREE.MeshStandardMaterial({ map: gt.t, color: 0xffffff, transparent: true, roughness: 0.1, metalness: 0, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.4 });
    k.disposables.push(gm);
    out.glass = gm;
    const gh = WALL_H - 0.12, gy = 0.12 + gh / 2, len = XE + WL - RC, mid = (XE - (WL - RC)) / 2;
    const uvScale = (geo, s) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * s); return geo; };
    const pg = uvScale(new THREE.PlaneGeometry(len, gh), len / 4.2);
    const cg = uvScale(new THREE.CylinderGeometry(RC, RC, gh, 28, 1, true, Math.PI, Math.PI / 2), (RC * Math.PI) / 2 / 4.2);
    k.disposables.push(pg, cg);
    const add = (geo, px, pz, ry) => { const me = new THREE.Mesh(geo, gm); me.position.set(px, gy, pz); me.rotation.y = ry; me.renderOrder = 3; root.add(me); };
    add(pg, mid, -WL, 0);
    add(pg, -WL, mid, Math.PI / 2);
    add(cg, -(WL - RC), -(WL - RC), 0);

    // sky seen through the glass at dusk and night: it lives on panels hugging the walls, so it never
    // spills past the room onto the page around it
    const skyT = k.canvasTex(4, 128);
    {
      const sg = skyT.ctx.createLinearGradient(0, 0, 0, 128);
      sg.addColorStop(0, '#6a6a6a'); sg.addColorStop(0.55, '#b4b4b4'); sg.addColorStop(1, '#ffffff');
      skyT.ctx.fillStyle = sg; skyT.ctx.fillRect(0, 0, 4, 128); skyT.t.needsUpdate = true;
    }
    const starT = k.canvasTex(512, 512);
    {
      const sx = starT.ctx;
      for (let i = 0; i < 64; i++) {
        const py = 14 + hash(i * 5.7) ** 1.5 * 400;
        sx.globalAlpha = (0.5 + 0.5 * hash(i * 1.3)) * (1 - py / 520);
        sx.fillStyle = i % 6 ? '#ffffff' : '#ffe9b8';
        sx.beginPath(); sx.arc(8 + hash(i * 3.1) * 496, py, 1.3 + hash(i * 2.2) * 2.2, 0, 7); sx.fill();
      }
      starT.t.wrapS = THREE.RepeatWrapping; starT.t.needsUpdate = true;
    }
    // single-sided, facing into the room: seen from outside the glass (the camera orbits 360°) they cull away
    const skyOpt = { transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.FrontSide };
    out.sky = new THREE.MeshBasicMaterial({ map: skyT.t, ...skyOpt });
    out.stars = new THREE.MeshBasicMaterial({ map: starT.t, ...skyOpt });
    k.disposables.push(out.sky, out.stars);
    // the corner cylinder's front faces point outwards; flip its winding so it faces the room like the planes
    const cgIn = cg.clone(), ix = cgIn.index.array;
    for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
    k.disposables.push(cgIn);
    const behind = (m, off, order) => {
      const s = (RC + off) / RC;
      for (const [geo, px, pz, ry, sc] of [[pg, mid, -WL - off, 0, 1], [pg, -WL - off, mid, Math.PI / 2, 1], [cgIn, -(WL - RC), -(WL - RC), 0, s]]) {
        const me = new THREE.Mesh(geo, m);
        me.position.set(px, gy, pz); me.rotation.y = ry; me.scale.set(sc, 1, sc); me.renderOrder = order;
        root.add(me);
      }
    };
    behind(out.sky, 0.03, -6);
    behind(out.stars, 0.02, -5);

    // rails follow the same footprint
    const c = WL - RC;
    const path = (y, off = 0) => {
      const wl = WL - off, kap = (RC - off) * 0.5523, p = new THREE.CurvePath();
      p.add(new THREE.LineCurve3(new THREE.Vector3(XE, y, -wl), new THREE.Vector3(-c, y, -wl)));
      p.add(new THREE.CubicBezierCurve3(new THREE.Vector3(-c, y, -wl), new THREE.Vector3(-c - kap, y, -wl), new THREE.Vector3(-wl, y, -c - kap), new THREE.Vector3(-wl, y, -c)));
      p.add(new THREE.LineCurve3(new THREE.Vector3(-wl, y, -c), new THREE.Vector3(-wl, y, XE)));
      return p;
    };
    const frame = M(C.steel, { r: 0.62 });
    const rail = (y, r) => { const g2 = new THREE.TubeGeometry(path(y), 160, r, 12, false); k.disposables.push(g2); mesh(g2, frame, root); };
    rail(WALL_H, 0.075);
    rail(0.1, 0.1);
    const post = (px, pz, r) => rod(root, [px, 0.05, pz], [px, WALL_H, pz], r, frame);
    post(XE, -WL, 0.095); post(-WL, XE, 0.095);
    for (const v of [-c, 1.45]) { post(v, -WL, 0.05); post(-WL, v, 0.05); }
    mesh(CYL(0.13, 0.13, 0.07, 20), frame, root, XE, WALL_H + 0.06, -WL);
    mesh(CYL(0.13, 0.13, 0.07, 20), frame, root, -WL, WALL_H + 0.06, XE);

    // linear LED: a slim matte-black aluminium channel tucked under the top rail with a warm-white
    // diffuser along its underside (architectural cove light instead of a bulb garland)
    const ledTube = (y, off, r, mat) => {
      const g2 = new THREE.TubeGeometry(path(y, off), 160, r, 10, false);
      k.disposables.push(g2);
      mesh(g2, mat, root, 0, 0, 0, { cast: false });
    };
    ledTube(WALL_H - 0.13, 0.1, 0.05, M(C.ink, { r: 0.55 }));
    ledTube(WALL_H - 0.175, 0.13, 0.026, k.glowMat('bulb', { color: 0xfff0d6, emissive: 0xffc98a, r: 0.3, gain: 1.5 }));
  }

  // =====================================================================
  // EXPERIENCE: steel-and-walnut bookcase, one labelled volume per company
  // =====================================================================
  {
    k.setTag('experience');
    const E = grp(root, -4.5, 0, -0.2);
    G.experience.unit = E;
    const steel = M(C.steel, { r: 0.62 }), wood = M(C.walnut, { r: 0.7 });
    mesh(RB(0.72, 0.12, 2.62, 0.02), steel, E, 0, 0.06, 0);
    for (const s of [-1, 1]) mesh(RB(0.8, 2.44, 0.07, 0.02), steel, E, 0, 1.32, s * 1.33);
    mesh(RB(0.88, 0.1, 2.86, 0.025), wood, E, 0, 2.585, 0);
    const rows = [0.17, 0.97, 1.77];
    for (const y of rows) mesh(RB(0.78, 0.08, 2.6, 0.018), wood, E, 0, y, 0);
    mesh(RB(0.05, 2.36, 2.6, 0.015), M(C.walnutD, { r: 0.8 }), E, -0.365, 1.36, 0);
    blob(root, -4.4, -0.2, 1.7, 3.5, 0.2);
    const y0 = rows.map((y) => y + 0.04);

    // middle shelf: the companies, newest on the left as seen from the room
    const n = companies.length, t = Math.min(0.34, 2.0 / n);
    companies.forEach((co, i) => {
      k.bookUp(E, { t: t - 0.02, hgt: 0.6 + 0.05 * hash(i * 3.3), dep: 0.56, color: new THREE.Color(co.color).multiplyScalar(0.55).getHex(), label: co.name.replace(' Technology', ''), x: 0.06, y: y0[1], z: 1.08 - t / 2 - i * t });
    });
    mesh(RB(0.3, 0.42, 0.04, 0.012), steel, E, 0.06, y0[1] + 0.21, 1.08 - n * t - 0.05);
    k.plant(E, 0.08, y0[1], -0.9, 0.95, { rot: Math.PI / 2, seed: 2, leaves: 6 });
    // top shelf: assorted spines + a leaning one
    let z = 1.12, i = 0;
    while (z > -0.42) {
      const tt = 0.1 + 0.09 * hash(i * 5.1);
      k.bookUp(E, { t: tt, hgt: 0.44 + 0.2 * hash(i * 2.7), dep: 0.5, color: SPINES[(i * 4 + 1) % SPINES.length], band: 1 + (i % 2), x: 0.04, y: y0[2], z: z - tt / 2 });
      z -= tt + 0.012; i++;
    }
    const leanG = grp(E, 0.04, y0[2], z - 0.2, [0.3, 0, 0]);
    k.bookUp(leanG, { t: 0.14, hgt: 0.56, dep: 0.5, color: C.forest, band: 1 });
    // little trophy for the years
    mesh(CYL(0.1, 0.12, 0.06, 20), steel, E, 0.06, y0[2] + 0.03, -0.92);
    mesh(LATHE('cup', [[0, 0], [0.03, 0], [0.03, 0.1], [0.1, 0.16], [0.13, 0.3], [0.12, 0.32], [0, 0.2]]), M(C.brass, { r: 0.35, metal: 0.3 }), E, 0.06, y0[2] + 0.06, -0.92);
    // bottom shelf: storage bins and big flat volumes
    for (const s of [0, 1]) {
      const bz = 0.82 - s * 0.74;
      mesh(RB(0.58, 0.5, 0.66, 0.03), M(s ? C.olive : C.slate, { r: 0.9 }), E, 0.04, y0[0] + 0.25, bz);
      mesh(RB(0.02, 0.12, 0.26, 0.008), M(C.brass, { r: 0.4, metal: 0.3 }), E, 0.335, y0[0] + 0.32, bz, { cast: false });
    }
    k.book(E, { w: 0.9, h: 0.17, d: 0.56, color: C.rust, x: 0.04, y: y0[0], z: -0.7, rot: Math.PI / 2 });
    k.book(E, { w: 0.84, h: 0.15, d: 0.54, color: C.ochre, x: 0.03, y: y0[0] + 0.17, z: -0.72, rot: Math.PI / 2 + 0.06 });
    k.book(E, { w: 0.8, h: 0.14, d: 0.5, color: C.navy, x: 0.05, y: y0[0] + 0.32, z: -0.68, rot: Math.PI / 2 - 0.05 });
    // on top: plant, two books, a framed note
    k.plant(E, 0, 2.635, -0.95, 1.25, { rot: Math.PI / 2, seed: 1, leaves: 7, tall: 0.4 });
    k.book(E, { w: 0.8, h: 0.14, d: 0.56, color: C.navy, x: 0.02, y: 2.635, z: 0.72, rot: Math.PI / 2 + 0.1 });
    k.book(E, { w: 0.72, h: 0.13, d: 0.52, color: C.olive, x: 0.03, y: 2.775, z: 0.7, rot: Math.PI / 2 - 0.08 });
    {
      const f = grp(E, 0.05, 2.635, -0.1, [0, Math.PI / 2, 0]);
      const fr = grp(f, 0, 0, 0, [-0.16, 0, 0]);
      mesh(CARD(0.62, 0.46, 0.03, 0.06, 0.015), steel, fr, 0, 0.23, 0);
      decal(fr, 0.52, 0.36, (x, W, H) => {
        x.fillStyle = BONE; rr(x, 0, 0, W, H, 1.5); x.fill();
        txt(x, 'SINCE', W / 2, H * 0.3, { s: 7, c: '#7b766c' }); txt(x, '2018', W / 2, H * 0.66, { s: 15 });
      }, { y: 0.23, z: 0.032 });
    }
    k.proxy('experience', E, 0.95, 3.2, 2.9, 0, 1.6, 0);
  }

  // =====================================================================
  // LAB: display shelf with one model per side project
  // =====================================================================
  {
    k.setTag('lab');
    const L = grp(root, -4.5, 0, 2.85);
    G.lab.unit = L;
    const steel = M(C.steel, { r: 0.62 }), wood = M(C.walnut, { r: 0.7 });
    mesh(RB(0.76, 0.12, 2.5, 0.02), steel, L, 0, 0.06, 0);
    for (const s of [-1, 0, 1]) mesh(RB(0.84, 2.3, 0.06, 0.018), steel, L, 0, 1.3, s * 1.26);
    for (const y of [0.2, 1.3, 2.4]) mesh(RB(0.86, 0.09, 2.62, 0.02), wood, L, 0, y, 0);
    mesh(RB(0.05, 2.2, 2.5, 0.015), M(C.slate, { r: 0.85 }), L, -0.385, 1.3, 0);
    blob(root, -4.4, 2.85, 1.7, 3.3, 0.2);
    const cub = (col, row) => grp(L, 0.02, row ? 1.35 : 0.25, col ? -0.62 : 0.62); // col 0 = left as seen from the room

    // 1. Nobita's House 3D: a little two-storey house
    {
      const g = cub(0, 1);
      mesh(RB(0.6, 0.06, 0.92, 0.02), M(C.olive), g, 0, 0.03, 0);
      mesh(RB(0.42, 0.4, 0.62, 0.025), M(C.bone), g, -0.02, 0.26, 0);
      mesh(k.PRISM(0.58, 0.3, 0.72), M(C.rust), g, -0.02, 0.45, 0);
      mesh(RB(0.1, 0.2, 0.1, 0.015), M(C.concreteD), g, -0.08, 0.72, 0.18);
      mesh(RB(0.03, 0.24, 0.14, 0.01), M(C.walnutD), g, 0.2, 0.18, -0.12, { cast: false });
      for (const wz of [0.17, 0.02]) mesh(RB(0.03, 0.13, 0.11, 0.01), M(C.navy), g, 0.2, 0.3, wz, { cast: false });
      mesh(SPH(0.09, 14, 10), M(C.leaf), g, 0.2, 0.15, 0.38); rod(g, [0.2, 0.06, 0.38], [0.2, 0.1, 0.38], 0.015, M(C.soil));
    }
    // 2. Cities Diorama: towers on a round plinth
    {
      const g = cub(1, 1);
      mesh(CYL(0.4, 0.42, 0.08, 36), M(C.slate), g, 0, 0.04, 0);
      mesh(CYL(0.36, 0.36, 0.02, 36), M(C.concrete), g, 0, 0.09, 0, { cast: false });
      [[-0.1, 0.12, 0.16, 0.56, C.navy], [0.06, -0.14, 0.18, 0.42, C.rust], [-0.12, -0.12, 0.14, 0.3, C.ochre], [0.12, 0.1, 0.14, 0.34, C.slateL], [-0.02, 0.0, 0.12, 0.7, C.bone]].forEach(([px, pz, w, h, c]) => {
        mesh(RB(w, h, w, 0.018), M(c), g, px, 0.1 + h / 2, pz);
      });
      mesh(SPH(0.07, 12, 8), M(C.leaf), g, 0.2, 0.2, -0.2); rod(g, [0.2, 0.1, -0.2], [0.2, 0.14, -0.2], 0.012, M(C.soil));
    }
    // 3. Theta Movies: retro TV with a play button
    {
      const g = cub(0, 0);
      mesh(RB(0.4, 0.52, 0.72, 0.07), M(C.rust), g, 0, 0.38, 0);
      mesh(RB(0.06, 0.38, 0.5, 0.04), M(C.screen, { r: 0.3 }), g, 0.19, 0.4, 0.06);
      mesh(CYL(0.1, 0.1, 0.03, 3), M(C.bone), g, 0.225, 0.4, 0.06, { rot: [0, 0, -Math.PI / 2], sc: [1, 1, -1] });
      for (const ky of [0.5, 0.36]) mesh(SPH(0.03, 10, 8), M(C.bone), g, 0.2, ky, -0.26);
      for (const s of [-1, 1]) { mesh(CONE(0.05, 0.14, 12), steel, g, 0, 0.07, s * 0.22, { rot: [Math.PI, 0, 0] }); rod(g, [0, 0.62, 0], [0, 0.86, s * 0.2], 0.012, steel); mesh(SPH(0.03, 10, 8), M(C.ochre), g, 0, 0.88, s * 0.21); }
    }
    // 4. Nhà Xe Phát Đạt: a little coach
    {
      const g = cub(1, 0);
      mesh(RB(0.36, 0.38, 0.92, 0.07), M(C.ochre), g, 0, 0.3, 0);
      mesh(RB(0.37, 0.12, 0.8, 0.03), M(C.navyD, { r: 0.35 }), g, 0, 0.36, -0.02);
      mesh(RB(0.375, 0.04, 0.93, 0.012), M(C.bone), g, 0, 0.22, 0, { cast: false });
      for (const wz of [-0.28, 0.28]) for (const wx of [-0.16, 0.16]) mesh(CYL(0.09, 0.09, 0.07, 18), M(C.ink, { r: 0.6 }), g, wx, 0.09, wz, { rot: [0, 0, Math.PI / 2] });
      for (const wz of [-0.28, 0.28]) mesh(CYL(0.04, 0.04, 0.02, 12), M(C.bone), g, 0.2, 0.09, wz, { rot: [0, 0, Math.PI / 2], cast: false });
      mesh(SPH(0.03, 10, 8), M(C.bone, { r: 0.3 }), g, 0.12, 0.2, 0.46); mesh(SPH(0.03, 10, 8), M(C.bone, { r: 0.3 }), g, -0.12, 0.2, 0.46);
    }
    // on top: flask, beaker, rocket and the sign
    const T = 2.445;
    {
      const glass = M(0xe4f1f6, { r: 0.08, o: 0.38, side: THREE.DoubleSide, k: 'g' });
      const fl = grp(L, 0, T, 0.75);
      mesh(LATHE('flaskL', [[0, 0.01], [0.19, 0.01], [0.2, 0.04], [0.14, 0.2], [0, 0.2]]), M(0x62ad78, { r: 0.3 }), fl);
      mesh(LATHE('flask', [[0, 0], [0.2, 0], [0.22, 0.03], [0.08, 0.34], [0.07, 0.5], [0.09, 0.52]]), glass, fl, 0, 0, 0, { cast: false });
      for (const [bx, by, bz, br] of [[0.03, 0.26, 0.02, 0.03], [-0.03, 0.34, 0, 0.022], [0.01, 0.43, -0.01, 0.016]]) mesh(SPH(br, 10, 8), M(0x9fd4ad, { r: 0.3 }), fl, bx, by, bz, { cast: false });
      const bk = grp(L, 0.08, T, 0.25);
      mesh(CYL(0.11, 0.11, 0.14, 24), M(0xdb8f3c, { r: 0.3 }), bk, 0, 0.08, 0);
      mesh(CYL(0.125, 0.125, 0.3, 24, true), glass, bk, 0, 0.15, 0, { cast: false });
      const rk = grp(L, 0, T, -0.75);
      mesh(CYL(0.2, 0.22, 0.05, 24), steel, rk, 0, 0.025, 0);
      mesh(LATHE('rocket', [[0, 0.1], [0.1, 0.1], [0.14, 0.22], [0.15, 0.42], [0.11, 0.6], [0.05, 0.72], [0, 0.76]]), M(C.bone, { r: 0.5 }), rk);
      mesh(LATHE('rnose', [[0.118, 0.57], [0.05, 0.72], [0, 0.765]]), M(C.rust), rk, 0, 0.004, 0, { sc: [1.03, 1, 1.03] });
      mesh(SPH(0.05, 14, 10), M(C.navy, { r: 0.3 }), rk, 0.135, 0.42, 0, { sc: [0.5, 1, 1] });
      for (let f = 0; f < 3; f++) { const a = (f / 3) * Math.PI * 2 + 0.5; mesh(RB(0.16, 0.2, 0.04, 0.012), M(C.rust), rk, Math.cos(a) * 0.17, 0.17, Math.sin(a) * 0.17, { rot: [0, -a, -0.3] }); }
      mesh(CARD(0.92, 0.3, 0.05, 0.07, 0.018), M(C.navy), L, 0.36, T + 0.2, -0.02, { rot: [0, Math.PI / 2, 0] });
      decal(L, 0.92, 0.3, (x, W, H) => { txt(x, `THE LAB · ${lab.length}`, W / 2, H / 2 + 0.5, { s: 13, c: BONE, max: W * 0.84 }); }, { x: 0.397, y: T + 0.2, z: -0.02, rot: [0, Math.PI / 2, 0] });
      for (const s of [-1, 1]) rod(L, [0.36, T, -0.02 + s * 0.3], [0.36, T + 0.08, -0.02 + s * 0.3], 0.02, steel);
    }
    k.proxy('lab', L, 0.95, 3.3, 2.7, 0, 1.65, 0);
  }

  // =====================================================================
  // SKILLS: rolling whiteboard with a card per skill
  // =====================================================================
  {
    k.setTag('skills');
    const S = grp(root, -0.35, 0, -4.15, [0, 0.2, 0]);
    G.skills.unit = S;
    const BW = 2.9, BH = 2.0, BY = 2.5, LX = 1.36;
    const steel = M(C.steel, { r: 0.62 });
    for (const s of [-1, 1]) {
      rod(S, [s * LX, 0.16, -0.1], [s * LX, BY + BH / 2 - 0.1, -0.1], 0.045, steel);
      rod(S, [s * LX, 0.14, -0.42], [s * LX, 0.14, 0.42], 0.05, steel);
      for (const z of [-0.42, 0.42]) mesh(SPH(0.075, 14, 10), M(C.ink, { r: 0.5 }), S, s * LX, 0.075, z);
    }
    rod(S, [-LX, 0.62, -0.1], [LX, 0.62, -0.1], 0.035, steel);
    mesh(CARD(BW + 0.16, BH + 0.16, 0.06, 0.12, 0.025), steel, S, 0, BY, 0.04);
    blob(root, -0.35, -4.0, 3.6, 1.5, 0.18);
    const cols = [['Front-end', C.navy, ['React', 'TypeScript', 'React Native']], ['Back-end', C.forest, ['Node.js', 'NestJS', 'PostgreSQL']], ['Cloud & tools', C.rust, ['AWS', 'Docker', 'CI / CD']]];
    const W100 = BW * 100, H100 = BH * 100, colX = [52, 145, 238], rowY = [86, 126, 166], CW = 80, CH = 30;
    decal(S, BW, BH, (x, W, H) => {
      x.fillStyle = '#f6f5f1'; rr(x, 0, 0, W, H, 3); x.fill();
      txt(x, 'SKILLS & STACK', 16, 24, { s: 15, a: 'left' });
      x.strokeStyle = css(C.rust); x.lineWidth = 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(16, 37); x.lineTo(138, 37); x.stroke();
      txt(x, '7+ yrs', W - 18, 24, { s: 11, a: 'right', c: '#6f6c66' });
      boltPath(x, W - 72, 24, 6.5); x.fillStyle = css(C.ochre); x.fill();
      cols.forEach(([name, c], i) => {
        x.fillStyle = css(c); x.globalAlpha = 0.15; rr(x, colX[i] - 44, 50, 88, 140, 5); x.fill(); x.globalAlpha = 1;
        txt(x, name, colX[i], 64, { s: 9.5, c: '#4d4f55' });
      });
    }, { y: BY, z: 0.102, opaque: true });
    const shade = [C.bone, C.paper, C.bone];
    const cardColor = (c, i, j) => (j === 1 ? c : shade[(i + j) % 3]);
    cols.forEach(([, c], i) => rowY.forEach((ry, j) => {
      const tilt = (hash(i * 3 + j * 7.1) - 0.5) * 0.09;
      mesh(CARD(CW / 100, CH / 100, 0.035, 0.05, 0.014), M(cardColor(c, i, j), { r: 0.8 }), S, (colX[i] - W100 / 2) / 100, BY + (H100 / 2 - ry) / 100, 0.14, { rot: [0, 0, tilt] });
      mesh(SPH(0.03, 10, 8), M(j === 1 ? C.bone : c, { r: 0.4 }), S, (colX[i] - W100 / 2) / 100 - CW / 200 + 0.07, BY + (H100 / 2 - ry) / 100 + 0.07, 0.172, { cast: false });
    }));
    decal(S, BW, BH, (x) => {
      cols.forEach(([, c, names], i) => names.forEach((nm, j) => {
        const tilt = (hash(i * 3 + j * 7.1) - 0.5) * 0.09;
        x.save(); x.translate(colX[i], rowY[j]); x.rotate(-tilt);
        txt(x, nm, 3, 0.6, { s: 10.5, c: inkOn(cardColor(c, i, j)), max: CW - 16 });
        x.restore();
      }));
    }, { y: BY, z: 0.168, ppu: 320 });
    // tray, markers, eraser
    mesh(RB(1.7, 0.05, 0.16, 0.015), steel, S, 0, BY - BH / 2 - 0.12, 0.17);
    [[C.rust, -0.5], [C.navy, -0.22], [C.forest, 0.06]].forEach(([c, px]) => mesh(CAPS(0.028, 0.18, 4, 10), M(c, { r: 0.5 }), S, px, BY - BH / 2 - 0.065, 0.17, { rot: [0, 0, Math.PI / 2] }));
    mesh(RB(0.24, 0.07, 0.1, 0.018), M(C.slateL), S, 0.55, BY - BH / 2 - 0.06, 0.17);
    k.proxy('skills', S, 3.5, 3.7, 1.0, 0, 1.85, 0);
  }

  // =====================================================================
  // ABOUT: leather reading chair in the rounded corner
  // =====================================================================
  {
    k.setTag('about');
    const A = grp(root, -3.35, 0, -3.35, [0, Math.PI / 4, 0]);
    G.about.unit = A;
    const steel = M(C.steel, { r: 0.62 });
    mesh(CYL(1.5, 1.5, 0.035, 56), M(C.slate, { r: 0.97 }), A, 0, 0.018, 0.55, { cast: false });
    mesh(TORUS(1.22, 0.02, Math.PI * 2, 6, 64), M(C.slateL, { r: 0.95 }), A, 0, 0.034, 0.55, { rot: [Math.PI / 2, 0, 0], cast: false });
    const up = M(C.cognac, { r: 0.58 }), cu = M(C.cognacL, { r: 0.62 });
    const ch = grp(A, 0, 0, -0.05);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(CYL(0.05, 0.032, 0.2, 12), steel, ch, sx * 0.5, 0.1, sz * 0.42);
    mesh(RB(1.34, 0.44, 1.16, 0.11), up, ch, 0, 0.4, 0);
    mesh(RB(0.92, 0.24, 0.9, 0.07), cu, ch, 0, 0.68, 0.1);
    mesh(RB(1.34, 1.22, 0.42, 0.12), up, ch, 0, 1.08, -0.46, { rot: [-0.13, 0, 0] });
    for (const s of [-1, 1]) mesh(RB(0.32, 0.56, 1.12, 0.1), up, ch, s * 0.56, 0.82, 0.04);
    blob(A, 0, -0.05, 2.1, 1.9, 0.26, 0.04);
    // lumbar pillow with a bone stripe
    {
      const p = grp(ch, 0.12, 1.0, -0.14, [-0.3, 0.12, 0.06]);
      mesh(RB(0.52, 0.44, 0.17, 0.07), M(C.navy, { r: 0.92 }), p);
      mesh(RB(0.524, 0.07, 0.174, 0.03), M(C.bone, { r: 0.92 }), p, 0, 0.04, 0, { cast: false });
    }
    // open book left on the cushion
    {
      const b = grp(ch, -0.16, 0.81, 0.32, [0, 0.35, 0]);
      for (const s of [-1, 1]) {
        mesh(RB(0.24, 0.025, 0.34, 0.01), M(C.forest), b, s * 0.12, 0.012, 0, { rot: [0, 0, s * 0.14] });
        mesh(RB(0.22, 0.03, 0.31, 0.012), M(C.paper, { r: 0.95 }), b, s * 0.115, 0.036, 0, { rot: [0, 0, s * 0.14] });
      }
    }
    // the rust beanie, resting on the backrest
    {
      const b = grp(ch, -0.42, 1.72, -0.5, [0.1, 0.4, 0.22]);
      mesh(LATHE('beanie', [[0.24, 0], [0.25, 0.08], [0.23, 0.2], [0.17, 0.3], [0.08, 0.36], [0, 0.375]]), M(C.rust, { r: 0.95 }), b);
      mesh(TORUS(0.24, 0.058, Math.PI * 2, 10, 32), M(C.rustD, { r: 0.95 }), b, 0, 0.04, 0, { rot: [Math.PI / 2, 0, 0] });
    }
    // arc floor lamp: steel stem and dome, lit from inside
    {
      const lp = grp(A, -1.12, 0, -0.5);
      mesh(CYL(0.26, 0.3, 0.06, 28), steel, lp, 0, 0.03, 0);
      tube(lp, [[0, 0.06, 0], [0, 1.6, 0], [0.02, 2.5, 0.02], [0.22, 2.98, 0.14], [0.58, 3.02, 0.32], [0.74, 2.8, 0.4]], 0.032, steel, { seg: 48 });
      mesh(LATHE('shadeO', [[0.37, 0], [0.36, 0.02], [0.2, 0.34], [0.1, 0.38]]), steel, lp, 0.74, 2.38, 0.4);
      mesh(LATHE('shadeI', [[0.1, 0.36], [0.18, 0.31], [0.34, 0], [0.37, 0]]), k.glowMat('shade', { color: 0xf3dfb8, emissive: 0xffbe6e, r: 0.7 }), lp, 0.74, 2.38, 0.4, { cast: false });
      mesh(SPH(0.11, 14, 10), k.glowMat('bulb', { color: 0xfff1d2, emissive: 0xffc878, gain: 1.4 }), lp, 0.74, 2.44, 0.4, { cast: false });
      out.lampPos = lp.localToWorld(new THREE.Vector3(0.74, 2.3, 0.4));
    }
    // side table with a mug of coffee and a photo frame
    {
      const st = grp(A, 0.98, 0, 0.62);
      mesh(CYL(0.24, 0.26, 0.04, 24), steel, st, 0, 0.02, 0);
      rod(st, [0, 0.05, 0], [0, 0.74, 0], 0.03, steel);
      mesh(CYL(0.37, 0.37, 0.06, 32), M(C.walnut, { r: 0.7 }), st, 0, 0.805, 0);
      blob(A, 0.98, 0.62, 0.95, 0.95, 0.2, 0.04);
      const mg = grp(st, -0.08, 0.835, 0.1);
      mesh(CYL(0.085, 0.075, 0.15, 20), M(C.slateL, { r: 0.5 }), mg, 0, 0.075, 0);
      mesh(CYL(0.07, 0.07, 0.01, 20), M(0x5b3b27, { r: 0.4 }), mg, 0, 0.142, 0, { cast: false });
      mesh(TORUS(0.045, 0.015, Math.PI, 8, 16), M(C.slateL, { r: 0.5 }), mg, 0.085, 0.075, 0, { rot: [0, 0, -Math.PI / 2] });
      out.steam.push(mg.localToWorld(new THREE.Vector3(0, 0.2, 0)));
      const pf = grp(st, 0.12, 0.835, -0.12, [-0.18, -0.5, 0]);
      mesh(CARD(0.3, 0.36, 0.025, 0.05, 0.012), steel, pf, 0, 0.18, 0);
      decal(pf, 0.23, 0.29, (x, W, H) => {
        x.fillStyle = BONE; rr(x, 0, 0, W, H, 1); x.fill();
        x.fillStyle = css(C.gingerD); x.beginPath(); x.arc(W / 2, H * 0.55, 7, 0, 7); x.fill();
        x.beginPath(); x.moveTo(W / 2 - 7, H * 0.5); x.lineTo(W / 2 - 6, H * 0.5 - 9); x.lineTo(W / 2 - 1, H * 0.5 - 5); x.fill();
        x.beginPath(); x.moveTo(W / 2 + 7, H * 0.5); x.lineTo(W / 2 + 6, H * 0.5 - 9); x.lineTo(W / 2 + 1, H * 0.5 - 5); x.fill();
        x.fillStyle = css(C.ink); x.beginPath(); x.arc(W / 2 - 3, H * 0.54, 0.9, 0, 7); x.arc(W / 2 + 3, H * 0.54, 0.9, 0, 7); x.fill();
      }, { y: 0.18, z: 0.027 });
    }
    k.plant(A, -1.2, 0, 0.5, 1.9, { rot: -0.6, seed: 4, leaves: 7, tall: 0.5 });
    blob(A, -1.2, 0.5, 1.0, 1.0, 0.2, 0.04);
    k.book(A, { w: 0.74, h: 0.15, d: 0.54, color: C.navy, x: -0.72, y: 0.04, z: 1.42, rot: 0.3 });
    k.book(A, { w: 0.66, h: 0.13, d: 0.5, color: C.ochre, x: -0.74, y: 0.19, z: 1.4, rot: 0.05 });
    k.proxy('about', A, 2.7, 3.0, 2.4, 0, 1.5, 0.1);
  }

  // =====================================================================
  // CONTACT: front door, mailbox and doormat
  // =====================================================================
  {
    k.setTag('contact');
    const D = grp(root, 3.3, 0, -4.8);
    G.contact.unit = D;
    const fr = M(C.steel, { r: 0.62 }), leaf = M(C.forest, { r: 0.75 }), leafD = M(C.forestD, { r: 0.75 }), brass = M(C.brass, { r: 0.32, metal: 0.4 });
    for (const s of [-1, 1]) mesh(RB(0.16, 3.34, 0.24, 0.03), fr, D, s * 0.8, 1.67, 0);
    mesh(RB(1.8, 0.18, 0.26, 0.035), fr, D, 0, 3.37, 0);
    mesh(RB(1.5, 0.06, 0.34, 0.015), M(C.concreteD), D, 0, 0.03, 0.05);
    mesh(RB(1.42, 3.2, 0.11, 0.03), leaf, D, 0, 1.66, 0.02);
    mesh(RB(1.0, 1.0, 0.04, 0.02), leafD, D, 0, 0.82, 0.075, { cast: false });
    mesh(TORUS(0.33, 0.045, Math.PI * 2, 10, 36), brass, D, 0, 2.5, 0.085);
    mesh(k.DISC(0.31), M(0xcfe2ee, { r: 0.1 }), D, 0, 2.5, 0.082, { cast: false });
    for (const a of [0, Math.PI / 2]) mesh(RB(0.62, 0.03, 0.03, 0.01), brass, D, 0, 2.5, 0.09, { rot: [0, 0, a], cast: false });
    mesh(SPH(0.075, 16, 12), brass, D, 0.52, 1.6, 0.13);
    mesh(CYL(0.035, 0.035, 0.08, 12), brass, D, 0.52, 1.6, 0.09, { rot: [Math.PI / 2, 0, 0] });
    mesh(RB(0.56, 0.13, 0.03, 0.012), brass, D, -0.05, 1.62, 0.08);
    mesh(RB(0.42, 0.26, 0.02, 0.008), M(C.paper, { r: 0.9 }), D, -0.05, 1.7, 0.12, { rot: [-0.25, 0, 0.06] });
    mesh(CYL(0.038, 0.038, 0.012, 14), M(C.rust), D, -0.05, 1.725, 0.136, { rot: [Math.PI / 2 - 0.25, 0, 0], cast: false });
    // lamp above the door
    mesh(RB(0.3, 0.1, 0.2, 0.025), fr, D, 0, 3.7, 0.08);
    mesh(SPH(0.11, 16, 12), k.glowMat('bulb', { color: 0xfbe6bd, emissive: 0xffc272, gain: 1.4 }), D, 0, 3.6, 0.14, { cast: false });
    out.doorLampPos = new THREE.Vector3(3.3, 3.5, -4.4);
    // coir doormat
    mesh(SLAB(1.5, 0.82, 0.06, 0.05, 0.015), M(C.oak, { r: 0.98 }), D, 0, 0.05, 0.75, { cast: false });
    decal(D, 1.3, 0.6, (x, W, H) => { txt(x, 'HELLO', W / 2, H / 2 + 1, { s: 30, c: 'rgba(37,39,44,0.82)' }); }, { flat: true, y: 0.052, z: 0.75 });
    // mailbox on a post
    {
      const mb = grp(D, -1.35, 0, 0.6, [0, 0.35, 0]);
      const bl = M(C.navy, { r: 0.6 });
      mesh(CYL(0.16, 0.19, 0.05, 20), fr, mb, 0, 0.025, 0);
      rod(mb, [0, 0.05, 0], [0, 1.25, 0], 0.045, fr);
      mesh(RB(0.5, 0.26, 0.72, 0.02), bl, mb, 0, 1.43, 0);
      mesh(CYL(0.25, 0.25, 0.72, 28), bl, mb, 0, 1.56, 0, { rot: [Math.PI / 2, 0, 0] });
      mesh(CYL(0.2, 0.2, 0.02, 28), M(C.navyL, { r: 0.6 }), mb, 0, 1.56, 0.362, { rot: [Math.PI / 2, 0, 0], cast: false });
      mesh(RB(0.34, 0.03, 0.03, 0.01), M(C.screen, { r: 0.5 }), mb, 0, 1.6, 0.375, { cast: false });
      mesh(RB(0.3, 0.2, 0.02, 0.008), M(C.paper, { r: 0.9 }), mb, 0.02, 1.64, 0.4, { rot: [0.5, 0, 0.1] });
      mesh(CYL(0.032, 0.032, 0.012, 14), M(C.rust), mb, 0.02, 1.655, 0.418, { rot: [Math.PI / 2 + 0.5, 0, 0], cast: false });
      rod(mb, [0.27, 1.5, 0.1], [0.27, 1.92, 0.1], 0.02, fr);
      mesh(RB(0.03, 0.16, 0.24, 0.01), M(C.rust), mb, 0.27, 1.88, 0.0);
      blob(D, -1.35, 0.6, 0.7, 0.7, 0.2, 0.012);
    }
    k.plant(D, 1.22, 0, 0.5, 1.5, { rot: -0.3, seed: 6, leaves: 6, tall: 0.42 });
    blob(D, 1.22, 0.5, 0.8, 0.8, 0.2, 0.012);
    k.proxy('contact', D, 1.9, 3.8, 0.6, 0, 1.9, 0.1);
  }

  // =====================================================================
  // FLOATING CARDS + PLINTH CAPTIONS (decor)
  // =====================================================================
  k.setTag('decor');
  // captions are lettered on the plinth, one per open side, so they stay with the room at every orbit angle
  const caption = (text, w, px, pz, ry) => {
    out.captions.push(decal(root, w, 0.34, (x, W, H) => {
      txt(x, text, W / 2 - 16, H / 2 + 1, { s: 23, w: 700, c: 'rgba(236,231,220,0.86)', max: W - 60 });
      const end = W / 2 - 16 + x.measureText(text).width / 2;
      txt(x, '</>', end + 9, H / 2 + 1, { s: 17, a: 'left', c: '#e2874f' });
    }, { x: px, y: -0.35, z: pz, rot: [0, ry, 0], ppu: 190 }));
  };
  const floatCard = (pos, ry, text, icon) => {
    const g = grp(root, pos[0], pos[1], pos[2], [0, ry, 0]);
    const inner = grp(g, 0, 0, 0, [-0.1, 0, 0]);
    mesh(CARD(1.3, 1.3, 0.14, 0.16, 0.04), M(C.slate, { r: 0.74 }), inner);
    if (icon === 'bolt') mesh(BOLT3(0.2, 0.05), M(C.ochre, { r: 0.6 }), inner, 0, 0.26, 0.075);
    decal(inner, 1.3, 1.3, (x, W, H) => {
      if (icon === 'rocket') {
        x.save(); x.translate(W / 2, 38); x.rotate(0.7);
        x.fillStyle = '#f2a04e'; x.beginPath(); x.moveTo(-6, 16); x.quadraticCurveTo(0, 36, 6, 16); x.fill();
        x.fillStyle = css(C.rust); x.beginPath(); x.moveTo(-9, 6); x.lineTo(-18, 20); x.lineTo(-8, 16); x.fill(); x.beginPath(); x.moveTo(9, 6); x.lineTo(18, 20); x.lineTo(8, 16); x.fill();
        x.fillStyle = BONE; x.beginPath(); x.moveTo(0, -24); x.bezierCurveTo(14, -10, 11, 8, 8, 18); x.lineTo(-8, 18); x.bezierCurveTo(-11, 8, -14, -10, 0, -24); x.fill();
        x.fillStyle = css(C.rust); x.beginPath(); x.moveTo(0, -24); x.bezierCurveTo(6, -18, 8, -14, 8.6, -10); x.lineTo(-8.6, -10); x.bezierCurveTo(-8, -14, -6, -18, 0, -24); x.fill();
        x.fillStyle = css(C.navy); x.beginPath(); x.arc(0, 0, 4.6, 0, 7); x.fill();
        x.restore();
      }
      lines(x, text, W / 2, 92, 15.5, { s: 12.2, c: BONE, max: W - 22 });
    }, { z: 0.082 });
    const sh = blob(root, pos[0], pos[2], 1.5, 1.0, 0.13);
    out.floaters.push({ g, y: pos[1], ph: out.floaters.length * 2.1, sh });
  };
  floatCard([-0.55, 2.0, 3.5], Math.PI / 4 + 0.28, ['DISCIPLINE', 'BUILDS FREEDOM'], 'bolt');
  floatCard([4.55, 2.05, -1.25], Math.PI / 4 - 0.3, ['IDEAS', 'CODE IMPACT'], 'rocket');
  caption('Code. Create. Make a difference.', 4.9, -1.3, 5.553, 0);
  caption('Small steps every day', 3.5, 5.553, -0.75, Math.PI / 2);

  return out;
}
