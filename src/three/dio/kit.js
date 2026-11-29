// Construction kit for the clay diorama: cached geometries and materials, mesh helpers,
// canvas-text decals and the station registry used for picking and hover highlights.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const IDS = ['lab', 'work', 'experience', 'skills', 'about', 'contact'];
export const FONT = '"Manrope", ui-rounded, "SF Pro Rounded", system-ui, sans-serif';
export const hash = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const ease = (t) => t * t * (3 - 2 * t);

// Dev-den palette: walnut and oak, matte charcoal steel, concrete, navy / olive / forest and one rust accent.
export const C = {
  concrete: 0xc8c5be, concreteD: 0xaeaca6, plinth: 0x565a62,
  walnut: 0x80563a, walnutD: 0x62412b, oak: 0xc39a6b,
  steel: 0x383b42, steelL: 0x5f656f, slate: 0x4b515c, slateL: 0x828a95,
  navy: 0x2e426b, navyD: 0x243352, navyL: 0x4a6394, olive: 0x737b4c, forest: 0x2f5a47, forestD: 0x254838,
  rust: 0xbb5a2e, rustD: 0x99441f, ochre: 0xcb9b3f, cognac: 0x94593a, cognacL: 0xa56944,
  bone: 0xece7dc, paper: 0xf7f4ec, ink: 0x25272c, brass: 0xc7a052, screen: 0x14171d, sticky: 0xf0cf5c,
  hoodie: 0x30456f, hoodieD: 0x26375a, hair: 0x241f1f, fade: 0x4a3f3b, skin: 0xe9bf9a, skinD: 0xcf9d79, jeans: 0x2b303b, shoe: 0xefece5, sole: 0xfbfaf6,
  leaf: 0x5f9a62, leafD: 0x457a50, soil: 0x5a4334, ginger: 0xf1ad6c, gingerD: 0xdd8f4b, nose: 0xc98470,
};
export const css = (h) => '#' + h.toString(16).padStart(6, '0');
const LIGHT_INK = 'rgba(240,235,224,0.94)', DARK_INK = 'rgba(37,39,44,0.88)';
/** Lettering colour that reads on a clay colour: bone on dark, ink on light. */
export const inkOn = (h) => (((h >> 16) & 255) * 0.3 + ((h >> 8) & 255) * 0.59 + (h & 255) * 0.11 < 150 ? LIGHT_INK : DARK_INK);

// ---------- canvas drawing helpers (decals) ----------
export function rr(x, px, py, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r);
  x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath();
}
const BOLT = [[0.25, -1], [-0.55, 0.14], [-0.04, 0.14], [-0.3, 1], [0.55, -0.22], [0.04, -0.22]];
/** Lightning bolt, about 2s tall, centred on (cx, cy). */
export function boltPath(x, cx, cy, s) {
  x.beginPath();
  BOLT.forEach(([px, py], i) => (i ? x.lineTo(cx + px * s, cy + py * s) : x.moveTo(cx + px * s, cy + py * s)));
  x.closePath();
}
/** Single text run; `max` shrinks the font until the run fits that width. */
export function txt(x, s, px, py, o = {}) {
  let size = o.s ?? 12;
  const set = () => { x.font = `${o.w ?? 800} ${size}px ${o.f ?? FONT}`; };
  set();
  if (o.max) while (size > 4 && x.measureText(s).width > o.max) { size -= 0.5; set(); }
  x.fillStyle = o.c ?? DARK_INK; x.textAlign = o.a ?? 'center'; x.textBaseline = o.b ?? 'middle';
  x.fillText(s, px, py);
}
export function lines(x, arr, cx, cy, lh, o = {}) {
  const y0 = cy - ((arr.length - 1) * lh) / 2;
  arr.forEach((s, i) => txt(x, s, cx, y0 + i * lh, o));
}

export function makeKit(maxAniso = 4) {
  const geos = new Map();
  const mats = new Map();
  const disposables = [];
  const textures = [];
  const glow = []; // { mat, kind, gain } driven by the time-of-day preset
  const G = {};
  for (const id of IDS) G[id] = { unit: null, mats: new Set(), pick: [], proxies: [] };
  G.cat = { unit: null, mats: new Set(), pick: [], proxies: [] };
  let tag = 'decor';
  const K = (...a) => a.map((v) => (typeof v === 'number' ? +v.toFixed(4) : v)).join('_');
  const geo = (k, f) => { let g = geos.get(k); if (!g) { g = f(); geos.set(k, g); } return g; };

  // ---------- geometry cache ----------
  const RB = (w, h, d, r, s = 4) => {
    const rr_ = Math.min(r ?? Math.min(w, h, d) * 0.3, Math.min(w, h, d) * 0.499);
    return geo('rb' + K(w, h, d, rr_, s), () => new RoundedBoxGeometry(w, h, d, s, rr_));
  };
  const BOX = (w, h, d) => geo('bx' + K(w, h, d), () => new THREE.BoxGeometry(w, h, d));
  const CYL = (rt, rb, h, seg = 28, open = false) => geo('cy' + K(rt, rb, h, seg, open), () => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open));
  const SPH = (r, ws = 28, hs = 20) => geo('sp' + K(r, ws, hs), () => new THREE.SphereGeometry(r, ws, hs));
  const CAPS = (r, len, cs = 8, rs = 20) => geo('ca' + K(r, len, cs, rs), () => new THREE.CapsuleGeometry(r, len, cs, rs));
  const CONE = (r, h, seg = 24) => geo('co' + K(r, h, seg), () => new THREE.ConeGeometry(r, h, seg));
  const TORUS = (R, t, arc = Math.PI * 2, rs = 12, ts = 40) => geo('to' + K(R, t, arc, rs, ts), () => new THREE.TorusGeometry(R, t, rs, ts, arc));
  const LATHE = (key, pts, seg = 40) => geo('la' + key, () => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg));
  const PLANE = (w, h) => geo('pl' + K(w, h), () => new THREE.PlaneGeometry(w, h));
  const FLAT = (w, h) => geo('fl' + K(w, h), () => { const g = new THREE.PlaneGeometry(w, h); g.rotateX(-Math.PI / 2); return g; });
  const DISC = (r, seg = 40) => geo('di' + K(r, seg), () => new THREE.CircleGeometry(r, seg));
  const rrShape = (w, h, r) => {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  };
  /** Rounded-rectangle slab lying flat: footprint w (x) × d (z), top face at y = 0, bevelled rim. */
  const SLAB = (w, d, r, th, bevel = 0.04) => geo('sl' + K(w, d, r, th, bevel), () => {
    const g = new THREE.ExtrudeGeometry(rrShape(w - bevel * 2, d - bevel * 2, Math.max(0.01, r - bevel)), { depth: Math.max(0.001, th - bevel * 2), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 20 });
    g.rotateX(-Math.PI / 2); g.translate(0, -(th - bevel), 0);
    return g;
  });
  /** Upright rounded card in the XY plane, centred, thickness along z. */
  const CARD = (w, h, r, th, bevel = 0.03) => geo('cd' + K(w, h, r, th, bevel), () => {
    const g = new THREE.ExtrudeGeometry(rrShape(w - bevel * 2, h - bevel * 2, Math.max(0.01, r - bevel)), { depth: Math.max(0.001, th - bevel * 2), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 16 });
    g.translate(0, 0, -(th - bevel * 2) / 2);
    return g;
  });
  /** Triangular prism: base w (x), height h (y), length len (z); base centred on the origin. */
  const PRISM = (w, h, len, bevel = 0.02) => geo('pm' + K(w, h, len, bevel), () => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: len - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3 });
    g.translate(0, 0, -(len - bevel * 2) / 2);
    return g;
  });
  /** Extruded lightning bolt, about 2s tall, facing +z. */
  const BOLT3 = (s, th = 0.03) => geo('bo' + K(s, th), () => {
    const h = new THREE.Shape();
    BOLT.forEach(([px, py], i) => (i ? h.lineTo(px * s, -py * s) : h.moveTo(px * s, -py * s)));
    const b = Math.min(th * 0.4, s * 0.08);
    return new THREE.ExtrudeGeometry(h, { depth: th, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2 });
  });

  // ---------- materials ----------
  function M(hex, p = {}) {
    const k = `${tag}|${hex}|${p.r ?? ''}|${p.o ?? ''}|${p.k ?? ''}|${p.metal ?? ''}`;
    let m = mats.get(k);
    if (!m) {
      m = new THREE.MeshStandardMaterial({ color: hex, roughness: p.r ?? 0.78, metalness: p.metal ?? 0 });
      if (p.o != null) { m.transparent = true; m.opacity = p.o; m.depthWrite = false; }
      if (p.side) m.side = p.side;
      mats.set(k, m);
      disposables.push(m);
      if (G[tag]) G[tag].mats.add(m);
    }
    return m;
  }
  function glowMat(kind, p = {}) {
    const m = new THREE.MeshStandardMaterial({ color: p.color ?? 0xffffff, roughness: p.r ?? 0.5, metalness: 0, emissive: p.emissive ?? 0xffffff, emissiveIntensity: 0 });
    if (p.map) { m.map = p.map; m.emissiveMap = p.map; m.emissive = new THREE.Color(0xffffff); }
    disposables.push(m);
    glow.push({ mat: m, kind, gain: p.gain ?? 1 });
    return m;
  }

  // ---------- mesh helpers ----------
  function mesh(g, m, parent, x = 0, y = 0, z = 0, opt = {}) {
    const me = new THREE.Mesh(g, m);
    me.position.set(x, y, z);
    me.castShadow = opt.cast !== false;
    me.receiveShadow = opt.recv !== false;
    if (opt.rot) me.rotation.set(opt.rot[0], opt.rot[1], opt.rot[2]);
    if (opt.sc) me.scale.set(opt.sc[0], opt.sc[1], opt.sc[2]);
    if (G[tag] && opt.pick !== false) { me.userData.id = tag; G[tag].pick.push(me); }
    parent.add(me);
    return me;
  }
  function grp(parent, x = 0, y = 0, z = 0, rot) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    if (rot) g.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(g);
    return g;
  }
  const UP = new THREE.Vector3(0, 1, 0), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3();
  /** Round-ended limb between two points given in the parent's space. */
  function rod(parent, a, b, r, m, opt) {
    _a.set(a[0], a[1], a[2]); _b.set(b[0], b[1], b[2]); _d.subVectors(_b, _a);
    const len = Math.round(_d.length() * 50) / 50;
    const me = mesh(CAPS(r, Math.max(0.001, len), 6, 16), m, parent, 0, 0, 0, opt);
    me.position.copy(_a).addScaledVector(_d, 0.5);
    me.quaternion.setFromUnitVectors(UP, _d.normalize());
    return me;
  }
  /** Smooth tube through points (parent space) with rounded ends. */
  function tube(parent, pts, r, m, opt = {}) {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const g = new THREE.TubeGeometry(curve, opt.seg ?? pts.length * 8, r, 12, false);
    disposables.push(g);
    const me = mesh(g, m, parent, 0, 0, 0, opt);
    if (opt.caps !== false) {
      mesh(SPH(r, 14, 10), m, parent, ...pts[0], opt);
      mesh(SPH(r, 14, 10), m, parent, ...pts[pts.length - 1], opt);
    }
    return me;
  }
  function proxy(id, parent, w, h, d, x, y, z) {
    const me = new THREE.Mesh(BOX(w, h, d), proxyMat);
    me.position.set(x, y, z);
    me.visible = false;
    me.userData.id = id;
    parent.add(me);
    G[id].proxies.push(me);
    return me;
  }
  const proxyMat = new THREE.MeshBasicMaterial();
  disposables.push(proxyMat);

  // ---------- canvas textures + decals ----------
  function canvasTex(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    textures.push(t);
    return { c, ctx: c.getContext('2d'), t };
  }
  /**
   * Flat picture drawn once on a canvas. `draw(ctx, W, H)` works in centi-units (1 world unit = 100).
   * Transparent by default (labels on coloured clay); `opaque` for screens and boards.
   */
  function decal(parent, w, h, draw, o = {}) {
    const ppu = o.ppu ?? 300;
    let cw = w * ppu, ch = h * ppu;
    const lim = Math.min(1, 1024 / Math.max(cw, ch));
    cw = Math.max(16, Math.round(cw * lim)); ch = Math.max(16, Math.round(ch * lim));
    const tx = canvasTex(cw, ch);
    tx.W = w * 100; tx.H = h * 100;
    tx.ctx.scale(cw / tx.W, ch / tx.H);
    draw(tx.ctx, tx.W, tx.H);
    tx.t.needsUpdate = true;
    let m;
    if (o.glow) m = glowMat(o.glow, { map: tx.t, r: o.r ?? 0.35, gain: o.gain, color: o.color });
    else {
      m = new THREE.MeshStandardMaterial({ map: tx.t, roughness: o.r ?? 0.85, metalness: 0, transparent: !o.opaque, depthWrite: !!o.opaque });
      disposables.push(m);
    }
    m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2;
    const me = new THREE.Mesh(o.geo ?? (o.flat ? FLAT(w, h) : PLANE(w, h)), m);
    me.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
    if (o.rot) me.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
    me.castShadow = false; me.receiveShadow = true;
    me.renderOrder = 2;
    if (o.opaque && G[tag] && o.pick !== false) { me.userData.id = tag; G[tag].pick.push(me); }
    parent.add(me);
    me.userData.tex = tx;
    return me;
  }

  // soft radial blob: fake contact shadow / ambient occlusion under props
  const blobT = canvasTex(64, 64);
  {
    const g = blobT.ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.5, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    blobT.ctx.fillStyle = g; blobT.ctx.fillRect(0, 0, 64, 64); blobT.t.needsUpdate = true;
  }
  const blobMats = new Map();
  function blob(parent, x, z, w, d, a = 0.22, y = 0.012, rot = 0) {
    let m = blobMats.get(a);
    if (!m) { m = new THREE.MeshBasicMaterial({ map: blobT.t, color: 0x3d3833, transparent: true, opacity: a, depthWrite: false, toneMapped: false }); blobMats.set(a, m); disposables.push(m); }
    const me = new THREE.Mesh(FLAT(1, 1), m);
    me.scale.set(w, 1, d); me.position.set(x, y, z); me.rotation.y = rot; me.renderOrder = 1;
    parent.add(me);
    return me;
  }

  // ---------- small shared props ----------
  /** Snake plant in a straight concrete planter. Origin at the planter base. */
  function plant(parent, x, y, z, s = 1, o = {}) {
    const g = grp(parent, x, y, z, [0, o.rot ?? 0, 0]);
    g.scale.setScalar(s);
    mesh(LATHE('planter', [[0, 0], [0.165, 0], [0.18, 0.012], [0.212, 0.288], [0.2, 0.3], [0.178, 0.3], [0.172, 0.26], [0, 0.26]]), M(o.pot ?? C.concreteD, { r: 0.9 }), g);
    mesh(CYL(0.172, 0.172, 0.02, 24), M(C.soil, { r: 0.95 }), g, 0, 0.265, 0, { cast: false });
    const leaves = o.leaves ?? 5, lm = M(C.leaf, { r: 0.7 }), ld = M(C.leafD, { r: 0.7 });
    for (let i = 0; i < leaves; i++) {
      const a = (i / leaves) * Math.PI * 2 + (o.seed ?? 0), tall = o.tall ?? 0.34;
      const len = tall * (0.75 + 0.35 * hash(i * 3.1 + (o.seed ?? 0))), lean = 0.32 + 0.3 * hash(i * 7.3);
      const lg = grp(g, Math.cos(a) * 0.045, 0.27, Math.sin(a) * 0.045, [0, -a, 0]);
      const leaf = grp(lg, 0, 0, 0, [0, 0, -lean]);
      mesh(SPH(0.1, 16, 12), i % 2 ? ld : lm, leaf, 0, len * 0.55, 0, { sc: [0.72, len / 0.2, 0.3] });
    }
    return g;
  }
  /**
   * Hardcover lying flat: spine length w (x), thickness h (y), depth d (z), labelled spine on +z.
   * Origin at the centre of the bottom face.
   */
  function book(parent, o) {
    const { w = 0.95, h = 0.16, d = 0.7, color = C.navy } = o;
    const g = grp(parent, o.x ?? 0, o.y ?? 0, o.z ?? 0, [0, o.rot ?? 0, 0]);
    mesh(RB(w, h, d, 0.02, 3), M(color, { r: 0.72 }), g, 0, h / 2, 0);
    mesh(RB(w + 0.014, h * 0.62, d, 0.014, 2), M(C.paper, { r: 0.9 }), g, 0, h / 2, -0.03);
    if (o.label) {
      decal(g, w * 0.9, h * 0.8, (x, W, H) => {
        txt(x, o.label, W / 2, H / 2 + 0.4, { s: H * 0.56, w: 800, c: inkOn(color), max: W * 0.94 });
      }, { z: d / 2 + 0.002, y: h / 2, ppu: 420 });
    }
    return g;
  }
  /** Hardcover standing on a shelf: thickness t (z), height hgt (y), depth dep (x), labelled spine on +x. */
  function bookUp(parent, o) {
    const { t = 0.14, hgt = 0.6, dep = 0.5, color = C.navy } = o;
    const g = grp(parent, o.x ?? 0, o.y ?? 0, o.z ?? 0, [0, 0, o.lean ?? 0]);
    mesh(RB(dep, hgt, t, 0.018, 3), M(color, { r: 0.72 }), g, 0, hgt / 2, 0);
    mesh(RB(dep, hgt + 0.012, t * 0.6, 0.012, 2), M(C.paper, { r: 0.9 }), g, -0.03, hgt / 2, 0);
    if (o.label) {
      decal(g, t * 0.84, hgt * 0.86, (x, W, H) => {
        x.translate(W / 2, H / 2); x.rotate(Math.PI / 2);
        txt(x, o.label, 0, 0.3, { s: W * 0.5, w: 800, c: inkOn(color), max: H * 0.94 });
      }, { x: dep / 2 + 0.002, y: hgt / 2, rot: [0, Math.PI / 2, 0], ppu: 420 });
    } else if (o.band) {
      mesh(RB(0.012, hgt * 0.1, t * 0.86, 0.004, 1), M(C.bone, { r: 0.8 }), g, dep / 2, hgt * (o.band === 2 ? 0.3 : 0.74), 0, { cast: false });
    }
    return g;
  }

  /**
   * Collapses static meshes into one mesh per (moving ancestor, material, shadow flags, station):
   * the same picture with far fewer draw calls. `dynamic` holds the groups animated at runtime,
   * `keep` the meshes that must stay separate objects. The originals leave the scene graph but keep
   * their world matrices, so they remain cheap, precise ray-cast targets for station picking.
   */
  function bake(root, dynamic, keep) {
    root.updateMatrixWorld(true);
    const groups = new Map(), inv = new THREE.Matrix4(), m = new THREE.Matrix4();
    root.traverse((n) => {
      if (!n.isMesh || n.isInstancedMesh || !n.visible || n.children.length || keep.has(n)) return;
      let a = n.parent;
      while (a !== root && !dynamic.has(a)) a = a.parent;
      const key = [a.id, n.material.id, n.castShadow, n.receiveShadow, n.renderOrder, n.userData.id ?? '', !!n.geometry.attributes.uv].join('|');
      let e = groups.get(key);
      if (!e) groups.set(key, (e = { anchor: a, list: [] }));
      e.list.push(n);
    });
    for (const { anchor, list } of groups.values()) {
      if (list.length < 2) continue;
      inv.copy(anchor.matrixWorld).invert();
      const parts = list.map((n) => {
        const g = n.geometry.clone();
        for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
        if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
        m.multiplyMatrices(inv, n.matrixWorld);
        g.applyMatrix4(m);
        if (m.determinant() < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 2]; ix[i + 2] = t; } } // mirrored part: restore the winding
        return g;
      });
      const merged = mergeGeometries(parts, false);
      for (const g of parts) g.dispose();
      if (!merged) continue;
      disposables.push(merged);
      const first = list[0], me = new THREE.Mesh(merged, first.material);
      me.castShadow = first.castShadow; me.receiveShadow = first.receiveShadow; me.renderOrder = first.renderOrder;
      if (first.userData.id) me.userData.id = first.userData.id;
      anchor.add(me);
      for (const n of list) n.removeFromParent();
    }
  }

  function dispose() {
    geos.forEach((g) => g.dispose());
    disposables.forEach((d) => d.dispose && d.dispose());
    textures.forEach((t) => t.dispose());
  }

  return {
    G, glow, disposables,
    setTag: (t) => { tag = t; },
    RB, BOX, CYL, SPH, CAPS, CONE, TORUS, LATHE, PLANE, FLAT, DISC, SLAB, CARD, BOLT3, PRISM,
    M, glowMat, mesh, grp, rod, tube, proxy, canvasTex, decal, blob, blobTex: blobT.t, plant, book, bookUp, bake, dispose,
  };
}
