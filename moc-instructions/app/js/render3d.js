// Draws LDraw parts with three.js in the Button guide's look:
// new parts full colour with a gold outline, earlier parts faded, thin dark edges.
import * as THREE from '../vendor/three.module.js?v=20270101145005';
import { M, color } from './ldraw.js?v=20270101145005';

const VIEW = new THREE.Vector3(0.62, 0.55, 0.95).normalize();   // scene space: +Y up, model front faces +Z
const GOLD = [212, 173, 89];

// One drawing surface for the whole app, as large as the largest picture so far: setting one up (and its shaders) is slow on phones.
let shared = null;
function screen() {
  if (shared && !shared.getContext().isContextLost()) return shared;
  materials.clear();
  shared = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: true, preserveDrawingBuffer: true, alpha: false });
  shared.debug.checkShaderErrors = false; // asking for them makes the phone wait
  shared.setPixelRatio(1); shared.setSize(1300, 1300, false); shared.setScissorTest(true);
  shared.outputColorSpace = THREE.SRGBColorSpace;
  return shared;
}
/** Materials are kept between pictures: dropping them would drop their shaders too. */
const materials = new Map();
const material = (k, make) => { if (!materials.has(k)) materials.set(k, make()); return materials.get(k); };

export class Renderer3D {
  constructor(build) {
    this.b = build;
    this.gl = screen(); this.canvas = this.gl.domElement;
  }

  // LDraw -> scene: (x, -y, -z)
  static toScene(v) { return [v[0], -v[1], -v[2]]; }

  geometry(p, faded, flat) {
    const mesh = this.b.lib.mesh(p.file);
    if (!mesh.tris.length) return null;
    const pc = p.color === 16 ? 71 : p.color;
    const groups = new Map(), byCode = new Map(); // byCode: the same color number always lands in the same group
    for (const t of mesh.tris) {
      const a = Renderer3D.toScene(M.pt(p.m, t[1])), b = Renderer3D.toScene(M.pt(p.m, t[2])), c = Renderer3D.toScene(M.pt(p.m, t[3]));
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const len = Math.hypot(...n); if (len < 1e-6) continue;
      n = n.map((x) => x / len);
      if (n[0] * VIEW.x + n[1] * VIEW.y + n[2] * VIEW.z < 0) n = n.map((x) => -x);
      let g = byCode.get(t[0]);
      if (!g) {
      let col;
      if (flat != null) col = flat ? [1, 1, 1] : [0, 0, 0];
      else {
        const code = t[0] === 16 ? pc : t[0] === 24 ? -1 : t[0];
        col = code === -1 ? color(pc).edge : color(code).rgb;
        if (faded) col = col.map((x, i) => x * 0.28 + 0.72 * [0.97, 0.95, 0.95][i]);
      }
      const k = col.map((x) => Math.round(x * 255)).join();
      if (!groups.has(k)) groups.set(k, { pos: [], nor: [], col });
      g = groups.get(k); byCode.set(t[0], g);
      }
      g.pos.push(...a, ...b, ...c); g.nor.push(...n, ...n, ...n);
    }
    const alpha = color(pc).alpha;
    const out = new THREE.Group();
    for (const g of groups.values()) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(g.pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.nor, 3));
      const c = new THREE.Color().setRGB(g.col[0], g.col[1], g.col[2], THREE.SRGBColorSpace);
      const see = alpha < 1 && !faded, opacity = Math.max(alpha, 0.55);
      const mat = flat != null ? material(`flat ${g.col}`, () => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }))
        : material(`lit ${g.col} ${see} ${opacity}`, () => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, transparent: see, opacity }));
      out.add(new THREE.Mesh(geo, mat));
    }
    if (flat == null && mesh.edges.length) {
      const pos = [];
      for (const e of mesh.edges) pos.push(...Renderer3D.toScene(M.pt(p.m, e[1])), ...Renderer3D.toScene(M.pt(p.m, e[2])));
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      const lum = color(pc).rgb.reduce((s, x, i) => s + x * [0.3, 0.59, 0.11][i], 0);
      const lc = faded ? 0xc7c7c7 : lum < 0.2 ? 0x616161 : 0x1f1f1f;
      out.add(new THREE.LineSegments(geo, material(`line ${lc}`, () => new THREE.LineBasicMaterial({ color: lc }))));
    }
    return out;
  }

  sceneBounds(parts) {
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const p of parts) {
      const b = this.b.box(p);
      for (const x of [b.lo[0], b.hi[0]]) for (const y of [b.lo[1], b.hi[1]]) for (const z of [b.lo[2], b.hi[2]]) {
        const v = Renderer3D.toScene([x, y, z]);
        for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], v[i]); hi[i] = Math.max(hi[i], v[i]); }
      }
    }
    if (lo[0] === Infinity) return { lo: [0, 0, 0], hi: [0, 0, 0] };
    return { lo, hi };
  }

  camera(frame, aspect) {
    const { lo, hi } = this.sceneBounds(frame);
    const centre = new THREE.Vector3((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2);
    const right = new THREE.Vector3(0, 1, 0).cross(VIEW).normalize(), up = VIEW.clone().cross(right);
    let mx = 1, my = 1;
    for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) {
      const d = new THREE.Vector3(x, y, z).sub(centre);
      mx = Math.max(mx, Math.abs(d.dot(right))); my = Math.max(my, Math.abs(d.dot(up)));
    }
    const h = Math.max(my, mx / aspect) * 1.08;
    const cam = new THREE.OrthographicCamera(-h * aspect, h * aspect, h, -h, 1, 100000);
    cam.position.copy(centre).addScaledVector(VIEW, 5000);
    cam.up.set(0, 1, 0); cam.lookAt(centre);
    return cam;
  }

  scene(items, mask) {
    const s = new THREE.Scene();
    s.background = new THREE.Color(mask ? 0x000000 : 0xffffff);
    for (const it of items) {
      const g = mask ? this.geometry(it.part, false, it.highlight) : this.geometry(it.part, it.faded, null);
      if (g) s.add(g);
    }
    if (!mask) {
      s.add(new THREE.AmbientLight(0xffffff, 1.9));
      const key = new THREE.DirectionalLight(0xffffff, 1.25);
      key.position.set(-0.35, 0.9, 0.6); s.add(key);
    }
    return s;
  }

  /** Draws a scene in the bottom left corner of the shared surface. */
  draw(scene, cam, w, h) {
    const size = this.gl.getSize(new THREE.Vector2());
    if (size.x < w || size.y < h) this.gl.setSize(Math.max(size.x, w), Math.max(size.y, h), false);
    this.gl.setViewport(0, 0, w, h); this.gl.setScissor(0, 0, w, h);
    this.gl.render(scene, cam);
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  }

  snap(scene, cam, w, h) {
    this.draw(scene, cam, w, h);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d', { willReadFrequently: true }).drawImage(this.canvas, 0, this.canvas.height - h, w, h, 0, 0, w, h); // its pixels are read next
    return c;
  }

  /** items: [{part, faded, highlight}] -> canvas */
  render(items, frame, w = 1200, h = 1200, outline = false, bold = false) {
    const cam = this.camera(frame.length ? frame : items.map((i) => i.part), w / h);
    const base = this.snap(this.scene(items, false), cam, w, h);
    if (!outline || !items.some((i) => i.highlight)) return base;
    this.draw(this.scene(items, true), cam, w, h);
    const ctx = this.gl.getContext(), md = new Uint32Array(w * h);
    ctx.readPixels(0, 0, w, h, ctx.RGBA, ctx.UNSIGNED_BYTE, new Uint8Array(md.buffer)); // rows come bottom first
    const r = bold ? Math.round(w / 110) : Math.max(3, Math.round(w / 260)), ink = bold ? [255, 184, 0] : GOLD; // bold: easy to spot for a child
    // where the new parts are; only that area is worked on
    const on = new Uint8Array(w * h); let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) { const row = (h - 1 - y) * w, to = y * w; for (let x = 0; x < w; x++) if ((md[row + x] & 255) > 128) { on[to + x] = 1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    if (x1 < 0) return base;
    x0 = Math.max(0, x0 - r); y0 = Math.max(0, y0 - r); x1 = Math.min(w - 1, x1 + r); y1 = Math.min(h - 1, y1 + r);
    // grown by r pixels each way: across, then down, counting what is inside the sliding window
    const tmp = new Uint8Array(w * h), dil = new Uint8Array(w * h);
    for (let y = y0; y <= y1; y++) { const at = y * w; let n = 0; for (let x = x0; x < Math.min(w, x0 + r); x++) n += on[at + x];
      for (let x = x0; x <= x1; x++) { if (x + r < w) n += on[at + x + r]; if (x - r - 1 >= x0) n -= on[at + x - r - 1]; if (n) tmp[at + x] = 1; } }
    for (let x = x0; x <= x1; x++) { let n = 0; for (let y = y0; y < Math.min(h, y0 + r); y++) n += tmp[y * w + x];
      for (let y = y0; y <= y1; y++) { if (y + r < h) n += tmp[(y + r) * w + x]; if (y - r - 1 >= y0) n -= tmp[(y - r - 1) * w + x]; if (n) dil[y * w + x] = 1; } }
    const bctx = base.getContext('2d'), bw = x1 - x0 + 1, bh = y1 - y0 + 1, img = bctx.getImageData(x0, y0, bw, bh), d = img.data;
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const k = (y + y0) * w + x + x0; if (dil[k] && !on[k]) { const i = (y * bw + x) * 4; d[i] = ink[0]; d[i + 1] = ink[1]; d[i + 2] = ink[2]; } }
    bctx.putImageData(img, x0, y0);
    return base;
  }
}
