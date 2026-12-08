// LDraw / Stud.io reading: files, colours, part geometry, studs.
// Coordinates stay in LDraw units (LDU): -Y is up, 20 LDU = 1 stud, 8 LDU = 1 plate.

export const key = (n) => n.replace(/\\/g, '/').toLowerCase().trim();

// ---- 4x4 matrices, column-major arrays of 16 (like three.js) ----
export const M = {
  ident: () => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1],
  // LDraw "1" line: x y z a b c d e f g h i  ->  rows (a b c x)(d e f y)(g h i z)
  fromLine: (n) => [n[3],n[6],n[9],0, n[4],n[7],n[10],0, n[5],n[8],n[11],0, n[0],n[1],n[2],1],
  mul(a, b) {
    const o = new Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3];
    }
    return o;
  },
  pt: (m, p) => [m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12], m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13], m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]],
  dir: (m, p) => [m[0]*p[0]+m[4]*p[1]+m[8]*p[2], m[1]*p[0]+m[5]*p[1]+m[9]*p[2], m[2]*p[0]+m[6]*p[1]+m[10]*p[2]],
  transpose3(m) { return [m[0],m[4],m[8],0, m[1],m[5],m[9],0, m[2],m[6],m[10],0, 0,0,0,1]; },
  eq: (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9),
};

// ---- colours ----
let COLORS = {};
export async function loadColors(url = 'assets/colors.json') {
  COLORS = await (await fetch(url)).json();
}
const hex = (h) => { const v = parseInt((h || '#999999').slice(1), 16); return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255]; };
/** The whole colour table: { ldrawCode: { n: name, c: '#rgb', a: alpha, b: BrickLink id } }. */
export const allColors = () => COLORS || {};
export function color(code) {
  if (code === 16) code = 71;   // "inherit" with nothing to inherit: Studio's default gray
  const c = COLORS[String(code)];
  if (c) {
    const rgb = hex(c.c);
    return { code, name: c.n, rgb, edge: c.e ? hex(c.e) : rgb.map((x) => x * 0.45), alpha: c.a ?? 1, bl: c.b ?? null };
  }
  if (code >= 0x2000000) { const rgb = hex('#' + (code & 0xffffff).toString(16).padStart(6, '0')); return { code, name: 'Custom', rgb, edge: rgb.map((x) => x * 0.5), alpha: 1 }; }
  return { code, name: `Colour ${code}`, rgb: [0.6, 0.6, 0.6], edge: [0.3, 0.3, 0.3], alpha: 1 };
}

// ---- parsing ----
// Stud.io writes -1 for "inherit" (LDraw 16) and -2 for "edge" (24)
const ccode = (s) => { const c = parseInt(s, 10); return c === -1 ? 16 : c === -2 ? 24 : c; };

export function parse(text, name) {
  const f = { name, title: '', lines: [], refRaw: [] };
  for (const raw of text.split(/\r\n|\r|\n/)) {
    const line = raw.replace(/^﻿/, '').trim();
    if (!line) continue;
    const t = line.split(/\s+/);
    switch (t[0]) {
      case '0': {
        const body = t.slice(1).join(' ');
        if (!f.title && body && !body.startsWith('FILE') && !body.startsWith('!') && !body.startsWith('Name:')) f.title = body;
        const u = body.toUpperCase();
        if (u === 'STEP' || u.startsWith('ROTSTEP')) f.lines.push({ t: 'step' });
        else f.lines.push({ t: 'meta', s: body });
        break;
      }
      case '1': {
        if (t.length < 15) break;
        const n = t.slice(2, 14).map(Number);
        if (n.some(isNaN)) break;
        f.lines.push({ t: 'ref', c: ccode(t[1]), m: M.fromLine(n), file: t.slice(14).join(' ') });
        f.refRaw.push(line);
        break;
      }
      case '2': { const n = t.slice(2, 8).map(Number); if (n.length === 6) f.lines.push({ t: 'edge', c: ccode(t[1]), a: n.slice(0, 3), b: n.slice(3) }); break; }
      case '3': { const n = t.slice(2, 11).map(Number); if (n.length === 9) f.lines.push({ t: 'tri', c: ccode(t[1]), v: [n.slice(0, 3), n.slice(3, 6), n.slice(6)] }); break; }
      case '4': { const n = t.slice(2, 14).map(Number); if (n.length === 12) f.lines.push({ t: 'quad', c: ccode(t[1]), v: [n.slice(0, 3), n.slice(3, 6), n.slice(6, 9), n.slice(9)] }); break; }
    }
  }
  return f;
}

/** MPD text -> [[name, body], ...]; a plain .ldr becomes one file. */
export function splitMPD(text, defaultName) {
  const out = []; let cur = null; let buf = [];
  for (const line of text.split(/\r\n|\r|\n/)) {
    const t = line.replace(/^﻿/, '').trim();
    if (t.startsWith('0 FILE ')) { if (cur !== null) out.push([cur, buf.join('\n')]); cur = t.slice(7).trim(); buf = []; }
    else if (t.startsWith('0 NOFILE') || t.startsWith('0 !DATA')) { if (cur !== null) out.push([cur, buf.join('\n')]); cur = null; buf = []; }
    else { if (cur === null && out.length === 0 && t) cur = defaultName; buf.push(line); }
  }
  if (cur !== null) out.push([cur, buf.join('\n')]);
  return out;
}

// ---- library ----
export class Library {
  constructor() {
    this.embedded = new Map();     // key -> text (from the model / model2.ldr)
    this.folder = new Map();       // key (relative to parts/ or p/) -> File, from a picked LDraw folder
    this.parsed = new Map();
    this.meshes = new Map();
    this.studCache = new Map();
    this.missing = new Set();
    this.alias = new Map();         // old part number -> the one Studio's embedded shapes use
  }
  addEmbedded(files) { for (const [n, t] of files) if (!this.embedded.has(key(n))) this.embedded.set(key(n), t); }
  /** Files from <input webkitdirectory> pointed at an LDraw folder. */
  addFolder(fileList) {
    for (const f of fileList) {
      const p = (f.webkitRelativePath || f.name).replace(/\\/g, '/');
      const m = p.match(/(?:^|\/)(?:parts|p|LEGO|UnOfficial\/parts|UnOfficial\/p)\/(.+)$/i);
      if (m && !this.folder.has(key(m[1]))) this.folder.set(key(m[1]), f);
    }
  }
  get hasFolder() { return this.folder.size > 0; }

  /** LDraw primitives (studs, cylinders, the 48/ hi-res set) bundled with the app, loaded once when needed.
   *  From the LDraw Parts Library (ldraw.org), CC BY 2.0. */
  async primitive(k) {
    if (!Library.prims) {
      Library.prims = (async () => { try { return await JSZip.loadAsync(await (await fetch('assets/ldraw-p.zip')).arrayBuffer()); } catch { return null; } })();
    }
    const z = await Library.prims; if (!z) return null;
    const f = z.file(k) || z.file(k.replace(/^p\//, ''));
    return f ? f.async('string') : null;
  }

  /** Loads everything a model needs (async, because folder files are read on demand). */
  async preload(names) {
    const todo = [...names]; const seen = new Set();
    while (todo.length) {
      const n0 = todo.pop(); const n = this.alias.get(key(n0)) || n0; const k = key(n);
      if (seen.has(k)) continue; seen.add(k);
      let f = this.parsed.get(k);
      if (!f) {
        let text = this.embedded.get(k);
        if (text == null && this.folder.has(k)) text = await this.folder.get(k).text();
        if (text == null) text = await this.primitive(k);
        if (text == null) { this.missing.add(n); continue; }
        f = parse(text, n); this.parsed.set(k, f);
      }
      for (const l of f.lines) if (l.t === 'ref') todo.push(l.file);
    }
  }
  file(n) { const k = key(n); return this.parsed.get(this.alias.has(k) ? key(this.alias.get(k)) : k) || null; }

  /** Triangles and edges of a part in its own space; colour 16 = part colour, 24 = its edge colour. */
  mesh(n, depth = 0) {
    const k = key(this.alias.get(key(n)) || n);
    if (this.meshes.has(k)) return this.meshes.get(k);
    const out = { tris: [], edges: [] };
    const f = this.file(n);
    if (f && depth < 24) {
      for (const l of f.lines) {
        if (l.t === 'tri') out.tris.push([l.c, ...l.v]);
        else if (l.t === 'quad') { out.tris.push([l.c, l.v[0], l.v[1], l.v[2]]); out.tris.push([l.c, l.v[0], l.v[2], l.v[3]]); }
        else if (l.t === 'edge') out.edges.push([l.c, l.a, l.b]);
        else if (l.t === 'ref') {
          const sub = this.mesh(l.file, depth + 1);
          for (const t of sub.tris) out.tris.push([t[0] === 16 ? l.c : t[0], M.pt(l.m, t[1]), M.pt(l.m, t[2]), M.pt(l.m, t[3])]);
          for (const e of sub.edges) out.edges.push([e[0], M.pt(l.m, e[1]), M.pt(l.m, e[2])]);
        }
      }
    }
    this.meshes.set(k, out);
    return out;
  }

  /** Bounding box of a part in its own space. */
  partBox(n) {
    const k = 'box:' + key(n);
    if (this.meshes.has(k)) return this.meshes.get(k);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const t of this.mesh(n).tris) for (const v of t.slice(1)) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], v[i]); hi[i] = Math.max(hi[i], v[i]); }
    const b = lo[0] === Infinity ? { lo: [-10, -10, -10], hi: [10, 10, 10] } : { lo, hi };
    this.meshes.set(k, b);
    return b;
  }

  /** Male studs (stud*.dat except the stud3/stud4 tubes underneath): base point + outward direction. */
  studs(n, depth = 0) {
    const k = key(n);
    if (this.studCache.has(k)) return this.studCache.get(k);
    const out = [];
    const f = this.file(n);
    if (f && depth < 12) {
      for (const l of f.lines) {
        if (l.t !== 'ref') continue;
        const base = key(l.file).split('/').pop();
        if (base.startsWith('stud') && !/^stud(3|4|line)/.test(base)) {
          out.push({ p: [l.m[12], l.m[13], l.m[14]], d: norm(M.dir(l.m, [0, -1, 0])) });
        } else {
          for (const s of this.studs(l.file, depth + 1)) out.push({ p: M.pt(l.m, s.p), d: norm(M.dir(l.m, s.d)) });
        }
      }
    }
    this.studCache.set(k, out);
    return out;
  }

  /** BrickLink item number: Studio's note in the part file, else the LDraw number. */
  blNumber(n) {
    const f = this.file(n);
    const m = f && f.lines.find((l) => l.t === 'meta' && l.s.startsWith('BL_Item_No '));
    return m ? m.s.slice(11).trim() : partNumber(n);
  }

  partName(n) {
    const f = this.file(n);
    if (!f) return n.replace(/\.dat$/i, '');
    if (/^~Moved to/i.test(f.title)) { const r = f.lines.find((l) => l.t === 'ref'); if (r) return this.partName(r.file); }
    const t = f.title.replace(/^[~_=| ]+/, '').replace(/\s+/g, ' ').trim();
    return t || n;
  }
}

export const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };

export function partNumber(file) {
  return file.replace(/\\/g, '/').split('/').pop().replace(/\.dat$/i, '');
}
