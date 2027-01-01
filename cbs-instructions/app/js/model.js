// Model build: steps, sub-assemblies, clean-up, step sizes, build check. Mirrors the Mac app.
import { key, M, parse, splitMPD, Library, color, partNumber } from './ldraw.js?v=20270101135125';

let uid = 0;
const newId = () => 'p' + (++uid) + '_' + Math.random().toString(36).slice(2, 7);

export const STYLES = {
  junior: { name: 'Junior (4+)', maxParts: 3, maxKinds: 2, mergeUpTo: 2, mosaicRow: 8 },
  standard: { name: 'Standard (8+)', maxParts: 8, maxKinds: 4, mergeUpTo: 3, mosaicRow: 16 },
  expert: { name: 'Expert (14+)', maxParts: 14, maxKinds: 6, mergeUpTo: 6, mosaicRow: 24 },
};

/** Reads .io (zip) / .ldr / .mpd text. Returns { main, geometry, zip }. */
export async function readModelFile(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'io') {
    const buf = await file.arrayBuffer();
    let zip;
    // newer Studio files are password-protected (with Studio's public password); JSZip can't read those
    try { zip = await JSZip.loadAsync(buf); }
    catch { try { zip = await decryptStudio(buf); } catch { throw new Error('This .io file could not be opened.'); } }
    const mf = zip.file('model.ldr');
    if (!mf) throw new Error('This .io has no model.ldr inside. Export it from Studio as .ldr and open that.');
    const main = await mf.async('string');
    const g = zip.file('model2.ldr');
    return { main, geometry: g ? await g.async('string') : null, zip, buf };
  }
  return { main: await file.text(), geometry: null, zip: null };
}

// ---- Studio's password-protected .io files (traditional PKWARE "ZipCrypto") ----
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc1 = (c, b) => (CRC[(c ^ b) & 0xff] ^ (c >>> 8)) >>> 0;
async function inflateRaw(bytes) {
  const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(s).arrayBuffer());
}
/** Reads every entry of an encrypted Studio .io into a fresh (unencrypted) JSZip. */
async function decryptStudio(buf, password = 'soho0909') {
  const v = new DataView(buf), u8 = new Uint8Array(buf);
  let eocd = -1; for (let i = buf.byteLength - 22; i >= 0; i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('This .io file could not be opened as a zip.');
  const count = v.getUint16(eocd + 10, true); let p = v.getUint32(eocd + 16, true);
  const out = new JSZip();
  for (let k = 0; k < count; k++) {
    const flags = v.getUint16(p + 8, true), method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true);
    const nlen = v.getUint16(p + 28, true), xlen = v.getUint16(p + 30, true), clen = v.getUint16(p + 32, true), loff = v.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nlen));
    p += 46 + nlen + xlen + clen;
    const start = loff + 30 + v.getUint16(loff + 26, true) + v.getUint16(loff + 28, true);
    let data = u8.slice(start, start + csize);
    if (flags & 1) {
      let k0 = 305419896, k1 = 591751049, k2 = 878082192;
      const upd = (c) => { k0 = crc1(k0, c); k1 = (Math.imul((k1 + (k0 & 0xff)) >>> 0, 134775813) + 1) >>> 0; k2 = crc1(k2, k1 >>> 24); };
      for (const ch of password) upd(ch.charCodeAt(0));
      for (let i = 0; i < data.length; i++) { const t = (k2 | 2) & 0xffff; const c = data[i] ^ ((Math.imul(t, t ^ 1) >>> 8) & 0xff); data[i] = c; upd(c); }
      data = data.subarray(12);   // the 12-byte encryption header
    }
    if (method === 8) data = await inflateRaw(data); else if (method !== 0) continue;
    if (!name.endsWith('/')) out.file(name, data);
  }
  return out;
}

const kindKey = (p) => `${p.file.toLowerCase()}|${p.color}`;

export class ModelBuild {
  static async load(file, lib = new Library(), styleName = 'standard') {
    const b = new ModelBuild();
    b.file = file; b.lib = lib;
    const r = await readModelFile(file);
    b.raw = r;
    const files = splitMPD(r.main, file.name);
    if (!files.length) throw new Error('The model file is empty.');
    b.mainName = files[0][0];
    lib.addEmbedded(files);
    if (r.geometry) {
      const geo = splitMPD(r.geometry, 'geometry.ldr');
      lib.addEmbedded(geo);
      // Studio may store a part under its newer number (6141 -> 4073): line the two copies up
      const g = new Map(geo.map(([n, t]) => [key(n.replace(/\.io$/i, '')), parse(t, n)]));
      for (const [n, t] of files) {
        const gf = g.get(key(n.replace(/\.io$/i, ''))) || (n === files[0][0] ? g.get(key(geo[0][0].replace(/\.io$/i, ''))) : null);
        if (!gf) continue;
        const mine = parse(t, n).lines.filter((l) => l.t === 'ref'), theirs = gf.lines.filter((l) => l.t === 'ref');
        if (mine.length !== theirs.length) continue;
        mine.forEach((l, i) => { const a = key(l.file), b2 = key(theirs[i].file); if (a !== b2 && !lib.embedded.has(a) && lib.embedded.has(b2)) lib.alias.set(a, theirs[i].file); });
      }
    }
    b.models = new Map(files.map(([n, t]) => [key(n), parse(t, n)]));
    const mf = b.models.get(key(b.mainName));
    const nameLine = mf.lines.find((l) => l.t === 'meta' && l.s.startsWith('Name:'));
    b.title = (nameLine ? nameLine.s.slice(5).trim() : file.name.replace(/\.[^.]+$/, '')).replace(/\.(ldr|io|mpd)$/i, '');
    // load every part the model uses
    const refs = new Set();
    for (const f of b.models.values()) for (const l of f.lines) if (l.t === 'ref' && !b.models.has(key(l.file))) refs.add(l.file);
    await lib.preload(refs);
    b.notes = [];
    if (lib.missing.size) b.notes.push(`${lib.missing.size} part shape${lib.missing.size === 1 ? ' is' : 's are'} missing (${[...lib.missing].slice(0, 3).join(', ')}). For .ldr files, choose your LDraw folder in Settings.`);
    b.build(STYLES[styleName] || null);
    return b;
  }

  isModel(f) { return this.models.has(key(f)) && key(f) !== key(this.mainName); }

  rawSteps(name) {
    const f = this.models.get(key(name)); if (!f) return [];
    const out = [{ parts: [], subs: [], subIdx: [], title: '', text: '', layout: '' }];
    let k = 0;
    for (const l of f.lines) {
      const cur = out[out.length - 1];
      if (l.t === 'step') out.push({ parts: [], subs: [], subIdx: [], title: '', text: '', layout: '' });
      else if (l.t === 'ref') {
        if (this.isModel(l.file)) { cur.subs.push({ file: l.file, m: l.m, c: l.c }); cur.subIdx.push(k); }
        else cur.parts.push({ id: newId(), file: l.file, color: l.c, m: l.m, src: k });
        k++;
      } else if (l.t === 'meta') {
        if (l.s.startsWith('!CBS TITLE ')) cur.title = l.s.slice(11);
        if (l.s.startsWith('!CBS LAYOUT ')) cur.layout = l.s.slice(12);
        if (l.s.startsWith('!CBS TEXT ')) cur.text = l.s.slice(10);
      }
    }
    return out.filter((s) => s.parts.length || s.subs.length);
  }

  /** Where each model first sits in the finished build: every copy of a sub-assembly shares these places, so a rainbow gives one colour to one line of the file. */
  placeFirst() {
    this.firstAt = new Map([[key(this.mainName), M.ident()]]);
    const place = (name, w, depth) => { if (depth > 12) return; for (const s of this.rawSteps(name)) for (const sb of s.subs) if (!this.firstAt.has(key(sb.file))) { const x = M.mul(w, sb.m); this.firstAt.set(key(sb.file), x); place(sb.file, x, depth + 1); } };
    place(this.mainName, M.ident(), 0);
  }
  homeOf(p, name) { const w = M.mul(this.firstAt?.get(key(name)) || M.ident(), p.m); return [w[12], w[13], w[14]]; }

  flatten(name, m, c, depth = 0) {
    if (depth > 12) return [];
    const out = [];
    for (const s of this.rawSteps(name)) {
      for (const p of s.parts) out.push({ id: newId(), file: p.file, color: p.color === 16 ? c : p.color, m: M.mul(m, p.m), src: p.src, home: this.homeOf(p, name) });
      for (const sb of s.subs) out.push(...this.flatten(sb.file, M.mul(m, sb.m), sb.c === 16 ? c : sb.c, depth + 1));
    }
    return out;
  }

  build(style) {
    this.steps = []; this.subParts = new Map(); this.rot = new Map(); this.boxes = new Map();
    this.placeFirst();
    this.allParts = this.flatten(this.mainName, M.ident(), 71);
    const seen = new Set();
    const emit = (name, count, depth) => {
      for (const s of this.rawSteps(name)) {
        const here = [];
        for (const sb of s.subs) { const e = here.find((h) => key(h.name) === key(sb.file)); if (e) e.count++; else here.push({ name: sb.file, count: 1 }); }
        for (const h of here) if (!seen.has(key(h.name)) && depth < 6) {
          seen.add(key(h.name));
          this.subParts.set(key(h.name), this.flatten(h.name, M.ident(), 16));
          emit(h.name, h.count, depth + 1);
        }
        this.steps.push({ id: newId(), parts: s.parts.map((p) => ({ ...p, home: this.homeOf(p, name) })), owner: name, subCount: count, addsSub: here, subRefs: s.subIdx, savedTitle: s.title, savedText: s.text, savedLayout: s.layout, label: '' });
      }
    };
    emit(this.mainName, 1, 0);
    const mainSteps = this.steps.filter((s) => key(s.owner) === key(this.mainName));
    if (mainSteps.length === 1 && !mainSteps[0].parts.length && mainSteps[0].addsSub.length === 1 && mainSteps[0].addsSub[0].count === 1) {
      this.steps = this.steps.filter((s) => key(s.owner) !== key(this.mainName));
      this.wrapper = mainSteps[0].addsSub[0].name;
    }
    this.cleanUp(style);
    this.originalIds = this.steps.map((s) => s.id).join();
  }

  // ---- geometry ----
  box(p) {
    if (this.boxes.has(p.id)) return this.boxes.get(p.id);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    // the part's own points, not the corners of a box round it: a tilted box reaches further than the part does
    for (const v of this.lib.partPoints(p.file)) {
      const w = M.pt(p.m, v);
      for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], w[i]); hi[i] = Math.max(hi[i], w[i]); }
    }
    if (lo[0] === Infinity) { const o = M.pt(p.m, [0, 0, 0]); for (let i = 0; i < 3; i++) { lo[i] = o[i] - 10; hi[i] = o[i] + 10; } } // no shape
    const r = { lo, hi }; this.boxes.set(p.id, r); return r;
  }

  /** Rotation that turns this model upright (studs up = LDraw -Y). */
  rotation(owner) {
    const k = key(owner);
    if (this.rot.has(k)) return this.rot.get(k);
    const parts = k === key(this.mainName) ? this.allParts : (this.subParts.get(k) || this.steps.filter((s) => key(s.owner) === k).flatMap((s) => s.parts));
    const votes = new Map();
    for (const p of parts) {
      const u = M.dir(p.m, [0, -1, 0]).map((v) => Math.round(v));
      if (Math.abs(u[0]) + Math.abs(u[1]) + Math.abs(u[2]) === 1) { const s = u.join(); votes.set(s, (votes.get(s) || 0) + 1); }
    }
    // a tie goes to the way the file already stands, then to a fixed order (the same as on the Mac)
    const most = Math.max(0, ...votes.values());
    const best = ['0,-1,0', '0,1,0', '1,0,0', '-1,0,0', '0,0,1', '0,0,-1'].find((s) => votes.get(s) === most) || '0,-1,0';
    const u = best.split(',').map(Number);
    const R = rotateTo(u, [0, -1, 0]);
    this.rot.set(k, R);
    return R;
  }

  rbox(p, R) {
    const b = this.box(p);
    if (M.eq(R, M.ident())) return b;
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const x of [b.lo[0], b.hi[0]]) for (const y of [b.lo[1], b.hi[1]]) for (const z of [b.lo[2], b.hi[2]]) {
      const w = M.pt(R, [x, y, z]);
      for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], w[i]); hi[i] = Math.max(hi[i], w[i]); }
    }
    return { lo, hi };
  }

  // ---- clean-up ----
  /** "0 !CBS STEPS <steps> <parts>": this app saved the steps, so sizing them again would change what the user left.
   *  If the numbers don't match, the model was edited elsewhere and is sized as usual. */
  stepsAsSaved() {
    const l = this.models.get(key(this.mainName))?.lines.find((x) => x.t === 'meta' && /^![A-Z]{3} STEPS /.test(x.s));
    return !!l && l.s.trim().split(/\s+/).slice(2).join() === [this.steps.length, this.steps.flatMap((s) => s.parts).length].join();
  }

  cleanUp(style) {
    const asSaved = this.stepsAsSaved();
    // 1. duplicates in the same spot (same model only)
    let removed = 0;
    const byOwner = new Map();
    for (const s of this.steps) {
      const prev = byOwner.get(key(s.owner)) || [];
      const kept = [];
      for (const p of s.parts) {
        const dup = [...prev, ...kept].some((q) => q.file.toLowerCase() === p.file.toLowerCase() &&
          Math.hypot(q.m[12] - p.m[12], q.m[13] - p.m[13], q.m[14] - p.m[14]) < 0.5 &&
          [0, 1, 2, 4, 5, 6].every((i) => Math.abs(q.m[i] - p.m[i]) < 0.01));
        if (dup) removed++; else kept.push(p);
      }
      s.parts = kept; byOwner.set(key(s.owner), [...prev, ...kept]);
    }
    if (removed) this.notes.push(`Removed ${removed} duplicate part${removed === 1 ? '' : 's'} stacked in the same spot.`);
    // 2. step sizes
    const mainSteps = this.steps.filter((s) => key(s.owner) === key(this.mainName));
    const noSteps = this.steps.length <= 1 && (mainSteps[0]?.parts.length || 0) > 1;
    const st = style || (noSteps ? STYLES.standard : null);
    if (asSaved) {
      this.notes.push('Steps kept as you saved them. To size them again, use Step size.');
    } else if (st) {
      const r = this.restep(st);
      if (noSteps) this.notes.push(`The model had no steps, so it's set out as ${this.steps.length} steps (${st.name}), bottom layer first.`);
      else if (r.split + r.merged) this.notes.push(`Steps sized for ${st.name}: ${[r.split && `split ${r.split} big step${r.split === 1 ? '' : 's'}`, r.merged && `merged ${r.merged} tiny one${r.merged === 1 ? '' : 's'}`].filter(Boolean).join(', ')}.`);
    } else {
      const r = this.restep({ name: 'Expert', maxParts: 20, maxKinds: 10, mergeUpTo: 0, mosaicRow: 24 });
      if (r.split) this.notes.push(`Split ${r.split} very big step${r.split === 1 ? '' : 's'} into smaller ones, bottom layer first.`);
    }
    // 3. build order
    const moved = asSaved ? 0 : this.fixOrder();
    if (moved) this.notes.push(`Moved ${moved} part${moved === 1 ? '' : 's'} to an earlier step: they sat underneath parts that were already built.`);
    this.steps = this.steps.filter((s) => s.parts.length || s.addsSub.length);
  }

  static isBelow(a, b) {
    const fp = a.lo[0] < b.hi[0] - 2 && b.lo[0] < a.hi[0] - 2 && a.lo[2] < b.hi[2] - 2 && b.lo[2] < a.hi[2] - 2;
    return fp && a.lo[1] >= b.hi[1] - 4.5 && a.hi[1] > b.hi[1] + 0.5;
  }

  orderProblems() {
    const out = [];
    this.steps.forEach((s, i) => {
      const R = this.rotation(s.owner);
      for (const p of s.parts) {
        const pb = this.rbox(p, R);
        outer: for (let j = 0; j < i; j++) {
          if (key(this.steps[j].owner) !== key(s.owner)) continue;
          for (const q of this.steps[j].parts) if (ModelBuild.isBelow(pb, this.rbox(q, R))) { out.push({ step: i, part: p, blockerStep: j, blocker: q }); break outer; }
        }
      }
    });
    return out;
  }

  fixOrder() {
    let moved = 0;
    for (let k = 0; k < 4; k++) {
      const pr = this.orderProblems(); if (!pr.length) break;
      for (const x of pr) {
        this.steps[x.step].parts = this.steps[x.step].parts.filter((p) => p.id !== x.part.id);
        this.steps[x.blockerStep].parts.push(x.part); moved++;
      }
    }
    this.steps = this.steps.filter((s) => s.parts.length || s.addsSub.length);
    return moved;
  }

  editWarnings() {
    return this.orderProblems().slice(0, 6).map((x) => `Check: step ${x.step + 1}'s ${this.lib.partName(x.part.file).toLowerCase()} goes under the ${this.lib.partName(x.blocker.file).toLowerCase()} from step ${x.blockerStep + 1}.`);
  }

  get structureChanged() { return this.steps.map((s) => s.id).join() !== this.originalIds; }

  // ---- step sizing ----
  level(p, R) { return Math.round(this.rbox(p, R).hi[1] / 8); }

  restep(st) {
    const out = []; let split = 0;
    for (const s of this.steps) {
      const kinds = new Set(s.parts.map(kindKey)).size;
      if (s.parts.length <= st.maxParts && kinds <= st.maxKinds) { out.push(s); continue; }
      const R = this.rotation(s.owner);
      const groups = new Map();
      for (const p of s.parts) { const l = this.level(p, R); if (!groups.has(l)) groups.set(l, []); groups.get(l).push(p); }
      const chunks = [];
      for (const l of [...groups.keys()].sort((a, b) => b - a)) {
        const layer = groups.get(l);
        if (this.isMosaic(layer, st)) chunks.push(...this.rowChunks(layer, R, st.mosaicRow));
        else chunks.push(...this.relabel(this.bisect(layer, R, st, ''), R));
      }
      if (chunks.length <= 1) { out.push(s); continue; }
      split++;
      chunks.forEach((c, n) => out.push({ id: newId(), parts: c.parts, owner: s.owner, subCount: s.subCount, label: c.label,
        addsSub: n === chunks.length - 1 ? s.addsSub : [], subRefs: n === chunks.length - 1 ? s.subRefs : [], savedTitle: '', savedText: '' }));
    }
    let merged = 0;
    if (st.mergeUpTo > 1) {
      let i = 0;
      while (i + 1 < out.length) {
        const a = out[i], b = out[i + 1], R = this.rotation(a.owner);
        const la = new Set(a.parts.map((p) => this.level(p, R))), lb = new Set(b.parts.map((p) => this.level(p, R)));
        const kinds = new Set([...a.parts, ...b.parts].map(kindKey)).size;
        if (key(a.owner) === key(b.owner) && !a.addsSub.length && !b.addsSub.length && a.parts.length && b.parts.length &&
            la.size === 1 && [...la][0] === [...lb][0] && lb.size === 1 && a.parts.length + b.parts.length <= st.mergeUpTo && kinds === 1) {
          a.parts.push(...b.parts); a.label = ''; out.splice(i + 1, 1); merged++;
        } else i++;
      }
    }
    this.steps = out;
    if (split + merged) this.fixOrder();
    return { split, merged };
  }

  isMosaic(layer, st) {
    if (layer.length <= st.maxParts || layer.length < 24) return false;
    return layer.filter((p) => this.lib.partName(p.file).includes('1 x 1')).length / layer.length >= 0.8;
  }

  rowChunks(layer, R, max) {
    const rows = new Map();
    for (const p of layer) { const r = Math.floor(this.rbox(p, R).lo[2] / 20); if (!rows.has(r)) rows.set(r, []); rows.get(r).push(p); }
    const keys = [...rows.keys()].sort((a, b) => a - b); const base = keys[0];
    const out = []; let cur = [], first = 0, last = 0;
    const flush = () => { if (cur.length) { out.push({ parts: cur, label: first === last ? `row ${first}` : `rows ${first}-${last}` }); cur = []; } };
    for (const k of keys) {
      const r = rows.get(k).sort((a, b) => this.rbox(a, R).lo[0] - this.rbox(b, R).lo[0]); const no = k - base + 1;
      if (r.length > max) {
        flush(); const n = Math.ceil(r.length / max), size = Math.ceil(r.length / n);
        for (let i = 0; i < n; i++) out.push({ parts: r.slice(i * size, (i + 1) * size), label: `row ${no}, ${n === 2 ? (i ? 'right half' : 'left half') : `part ${i + 1} of ${n}`}` });
        continue;
      }
      if (cur.length + r.length > max) flush();
      if (!cur.length) first = no;
      cur.push(...r); last = no;
    }
    flush();
    return out;
  }

  bisect(parts, R, st, label, depth = 0) {
    const kinds = new Set(parts.map(kindKey)).size;
    if ((parts.length <= st.maxParts && kinds <= st.maxKinds) || parts.length < 2 || depth > 8) return [{ parts, label }];
    const c = (p) => { const b = this.rbox(p, R); return [(b.lo[0] + b.hi[0]) / 2, (b.lo[2] + b.hi[2]) / 2]; };
    const cs = parts.map(c);
    const spanX = Math.max(...cs.map((v) => v[0])) - Math.min(...cs.map((v) => v[0]));
    const spanZ = Math.max(...cs.map((v) => v[1])) - Math.min(...cs.map((v) => v[1]));
    const useZ = spanZ >= spanX;
    const sorted = [...parts].sort((a, b) => useZ ? c(b)[1] - c(a)[1] : c(a)[0] - c(b)[0]);
    let cut = Math.floor(sorted.length / 2);
    const kf = (p) => Math.round((useZ ? c(p)[1] : c(p)[0]) / 10);
    while (cut < sorted.length - 1 && cut > 0 && kf(sorted[cut]) === kf(sorted[cut - 1]) && sorted.length > 3) cut++;
    if (cut >= sorted.length) cut = Math.floor(sorted.length / 2);
    const [na, nb] = useZ ? ['back', 'front'] : ['left', 'right'];
    return [...this.bisect(sorted.slice(0, cut), R, st, na, depth + 1), ...this.bisect(sorted.slice(cut), R, st, nb, depth + 1)];
  }

  relabel(chunks, R) {
    if (chunks.length <= 1) return chunks.map((x) => ({ parts: x.parts, label: '' }));
    if (chunks.length > 4) return chunks.map((x, i) => ({ parts: x.parts, label: `section ${i + 1} of ${chunks.length}` }));
    const centre = (ps) => { let x = 0, z = 0; for (const p of ps) { const b = this.rbox(p, R); x += (b.lo[0] + b.hi[0]) / 2; z += (b.lo[2] + b.hi[2]) / 2; } return [x / ps.length, z / ps.length]; };
    const all = centre(chunks.flatMap((x) => x.parts));
    const cs = chunks.map((x) => { const v = centre(x.parts); return [v[0] - all[0], v[1] - all[1]]; });
    const useX = cs.some((d) => Math.abs(d[0]) > 3), useZ = cs.some((d) => Math.abs(d[1]) > 3);
    const labels = cs.map((d) => [useZ && (d[1] > 0 ? 'back' : 'front'), useX && (d[0] < 0 ? 'left' : 'right')].filter(Boolean).join(' '));
    if (new Set(labels).size < labels.length) return chunks.map((x, i) => ({ parts: x.parts, label: `section ${i + 1} of ${chunks.length}` }));
    return chunks.map((x, i) => ({ parts: x.parts, label: labels[i] }));
  }

  /** The flattened parts of a sub-assembly where it sits in its parent. */
  placedSubParts(owner, sub) {
    const f = this.models.get(key(owner)); if (!f) return [];
    const out = [];
    for (const l of f.lines) if (l.t === 'ref' && key(l.file) === key(sub)) {
      for (const p of this.subParts.get(key(sub)) || []) out.push({ id: newId(), file: p.file, color: p.color === 16 ? (l.c === 16 ? 71 : l.c) : p.color, m: M.mul(l.m, p.m), src: -1, home: p.home });
    }
    return out;
  }

  // ---- build check ----
  check(ignored = new Set()) {
    const issues = [];
    const owners = [...new Set(this.steps.map((s) => key(s.owner)))];
    for (const ok of owners) {
      const ownerName = this.steps.find((s) => key(s.owner) === ok).owner;
      const R = this.rotation(ownerName);
      const ctx = [];
      const studsOf = (p) => this.lib.studs(p.file).map((s) => ({ p: M.pt(R, M.pt(p.m, s.p)), d: M.dir(R, M.dir(p.m, s.d)) }));
      this.steps.forEach((st, si) => {
        if (key(st.owner) !== ok) return;
        for (const p of st.parts) ctx.push({ part: p, box: this.rbox(p, R), studs: studsOf(p), step: si + 1, checkable: true });
        for (const s of st.addsSub) for (const q of this.placedSubParts(st.owner, s.name)) ctx.push({ part: q, box: this.rbox(q, R), studs: studsOf(q), step: si + 1, checkable: false, group: si });
      });
      if (ctx.length < 2) continue;
      const top = (c) => { const ups = c.studs.filter((s) => s.d[1] < -0.9).map((s) => s.p[1]); return ups.length ? Math.min(...ups) : c.box.lo[1]; };
      const n = ctx.length, held = new Array(n).fill(0), links = ctx.map(() => new Set());
      for (let a = 0; a < n; a++) for (const s of ctx[a].studs) {
        for (let c = 0; c < n; c++) {
          if (c === a) continue;
          const bb = ctx[c].box;
          if (s.p[0] < bb.lo[0] - 1 || s.p[0] > bb.hi[0] + 1 || s.p[1] < bb.lo[1] - 2 || s.p[1] > bb.hi[1] + 2 || s.p[2] < bb.lo[2] - 1 || s.p[2] > bb.hi[2] + 1) continue;
          if (receives(bb, s.p, s.d)) { held[a]++; held[c]++; links[a].add(c); links[c].add(a); break; }
        }
      }
      // pins, bars and clips pushed into another part (a flame in a candle) hold it too
      for (let a = 0; a < n; a++) {
        if (links[a].size) continue;
        const A = ctx[a].box;
        for (let c = 0; c < n; c++) {
          if (c === a) continue; const B = ctx[c].box;
          const o = [0, 1, 2].map((i) => Math.min(A.hi[i], B.hi[i]) - Math.max(A.lo[i], B.lo[i]));
          if (o[0] > 1 && o[2] > 1 && o[1] > 4.5) { held[a]++; held[c]++; links[a].add(c); links[c].add(a); break; }
        }
      }
      const parent = ctx.map((_, i) => i);
      const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
      const union = (a, c) => { const ra = find(a), rc = find(c); if (ra !== rc) parent[ra] = rc; };
      const groups = new Map();
      ctx.forEach((c, i) => { if (c.group != null) { if (groups.has(c.group)) union(i, groups.get(c.group)); else groups.set(c.group, i); } });
      for (let a = 0; a < n; a++) for (const c of links[a]) union(a, c);
      const label = (c) => `${color(c.part.color).name.toLowerCase()} ${this.lib.partName(c.part.file).toLowerCase()}`;
      const local = (v) => M.dir(M.transpose3(R), v);
      const ground = Math.max(...ctx.map((c) => c.box.hi[1]));
      for (let a = 0; a < n; a++) {
        const c = ctx[a]; if (!c.checkable) continue;
        const base = { owner: ok, src: c.part.src, step: c.step };
        if (!links[a].size) {
          const fixes = []; let kind = 'floating';
          let msg = `Step ${c.step}: the ${label(c)} isn't attached to anything.`;
          const og = offGrid(c, ctx, a, top);
          const gb = og ? null : gapBelow(c, ctx, a, top);
          if (og) {
            kind = 'offGrid';
            const half = Math.abs(Math.abs(og.dx) - 10) < 0.01 || Math.abs(Math.abs(og.dz) - 10) < 0.01;
            msg = `Step ${c.step}: the ${label(c)} sits on the ${label(ctx[og.o])} but ${half ? 'half a stud off its studs.' : `off its studs (by ${fmt(og.dx)}, ${fmt(og.dz)} LDU).`}`;
            fixes.push({ action: 'move', label: 'Snap onto the studs', delta: local([og.dx, 0, og.dz]) });
          } else if (gb && gb.gap > 0.5) {
            kind = 'gap';
            msg = `Step ${c.step}: the ${label(c)} hovers ${fmt(gb.gap)} LDU above the ${label(ctx[gb.o])}.`;
            fixes.push({ action: 'move', label: 'Drop it onto the studs', delta: local([0, gb.gap, 0]) });
          } else if (c.box.hi[1] >= ground - 0.6) {
            msg = `Step ${c.step}: the ${label(c)} stands on the table on its own, not connected to the model.`;
          }
          fixes.push({ action: 'remove', label: 'Remove this part' });
          issues.push({ kind, severity: 'error', ...base, message: msg, fixes });
          continue;
        }
        if (held[a] === 1 && c.studs.length >= 2 && !this.lib.partName(c.part.file).toLowerCase().includes('round')) {
          issues.push({ kind: 'weak', severity: 'warning', ...base, message: `Step ${c.step}: the ${label(c)} is held by only one stud, so it can turn or come loose.`, fixes: [] });
        }
      }
      const comp = new Map();
      for (let a = 0; a < n; a++) { const r = find(a); if (!comp.has(r)) comp.set(r, []); comp.get(r).push(a); }
      if (comp.size > 1) {
        const main = [...comp.entries()].sort((x, y) => y[1].length - x[1].length)[0][0];
        for (const [r, mem] of comp) {
          if (r === main || mem.length < 2) continue;
          const f = mem.filter((i) => ctx[i].checkable).sort((x, y) => ctx[x].step - ctx[y].step)[0]; if (f == null) continue;
          issues.push({ kind: 'separate', severity: 'error', owner: ok, src: ctx[f].part.src, step: ctx[f].step, message: `${mem.length} parts starting with the ${label(ctx[f])} (step ${ctx[f].step}) hold together but don't connect to the rest of the model.`, fixes: [] });
        }
      }
      for (let a = 0; a < n; a++) for (let c = a + 1; c < n; c++) {
        if (!ctx[a].checkable || !ctx[c].checkable || ctx[a].part.file.toLowerCase() !== ctx[c].part.file.toLowerCase()) continue;
        const pa = ctx[a].part.m, pc = ctx[c].part.m;
        const d = Math.hypot(pa[12] - pc[12], pa[13] - pc[13], pa[14] - pc[14]);
        if (d > 0.5 && d < 4) issues.push({ kind: 'overlap', severity: 'error', owner: ok, src: ctx[c].part.src, step: ctx[c].step, message: `Step ${ctx[c].step}: two ${this.lib.partName(ctx[c].part.file).toLowerCase()} pieces are stuck into each other.`, fixes: [{ action: 'remove', label: 'Remove the extra one' }] });
      }
    }
    return issues.map((i) => ({ ...i, id: `${i.kind}|${i.owner}|${i.src}` })).filter((i) => !ignored.has(i.id));
  }

  apply(fix, issue) {
    if (fix.action === 'recolor') {   // every piece of that part in that colour, anywhere in the model
      let n = 0;
      for (const s of this.steps) s.parts = s.parts.map((p) => (key(p.file) === fix.file && p.color === fix.from ? (n++, { ...p, color: fix.color, id: newId(), edited: true, recolored: true }) : p));
      return n > 0;
    }
    for (const s of this.steps) {
      if (key(s.owner) !== issue.owner) continue;
      const j = s.parts.findIndex((p) => p.src === issue.src); if (j < 0) continue;
      if (fix.action === 'remove') s.parts.splice(j, 1);
      else { const p = { ...s.parts[j], m: [...s.parts[j].m], id: newId(), edited: true }; p.m[12] += fix.delta[0]; p.m[13] += fix.delta[1]; p.m[14] += fix.delta[2]; s.parts[j] = p; }
      return true;
    }
    return false;
  }
}

export function receives(b, p, d) {
  const a = [Math.abs(d[0]), Math.abs(d[1]), Math.abs(d[2])]; const m = Math.max(...a); if (m < 0.9) return false;
  const k = a.indexOf(m); const face = d[k] > 0 ? b.lo[k] : b.hi[k];
  if (Math.abs(face - p[k]) > 1.5) return false;
  for (let j = 0; j < 3; j++) if (j !== k && (p[j] < b.lo[j] + 2 || p[j] > b.hi[j] - 2)) return false;
  return true;
}

function offGrid(c, all, me, top) {
  for (let o = 0; o < all.length; o++) {
    if (o === me) continue; const x = all[o];
    if (Math.abs(c.box.hi[1] - top(x)) >= 1.5) continue;
    const ox = Math.min(c.box.hi[0], x.box.hi[0]) - Math.max(c.box.lo[0], x.box.lo[0]);
    const oz = Math.min(c.box.hi[2], x.box.hi[2]) - Math.max(c.box.lo[2], x.box.lo[2]);
    if (ox <= 4 || oz <= 4) continue;
    const s = x.studs.find((s) => s.d[1] < -0.9); if (!s) continue;
    const snap = (v, ref) => { let f = (v - (ref - 10)) % 20; if (f < 0) f += 20; return f < 10 ? -f : 20 - f; };
    let dx = snap(c.box.lo[0], s.p[0]), dz = snap(c.box.lo[2], s.p[2]);
    const mid = [(x.box.lo[0] + x.box.hi[0]) / 2, (x.box.lo[2] + x.box.hi[2]) / 2], meC = [(c.box.lo[0] + c.box.hi[0]) / 2, (c.box.lo[2] + c.box.hi[2]) / 2];
    if (Math.abs(Math.abs(dx) - 10) < 0.01) dx = mid[0] >= meC[0] ? 10 : -10;
    if (Math.abs(Math.abs(dz) - 10) < 0.01) dz = mid[1] >= meC[1] ? 10 : -10;
    if ((Math.abs(dx) > 0.5 || Math.abs(dz) > 0.5) && Math.abs(dx) <= 10 && Math.abs(dz) <= 10) return { o, dx, dz };
  }
  return null;
}

function gapBelow(c, all, me, top) {
  let best = null;
  for (let o = 0; o < all.length; o++) {
    if (o === me) continue; const x = all[o];
    const ox = Math.min(c.box.hi[0], x.box.hi[0]) - Math.max(c.box.lo[0], x.box.lo[0]);
    const oz = Math.min(c.box.hi[2], x.box.hi[2]) - Math.max(c.box.lo[2], x.box.lo[2]);
    if (ox <= 4 || oz <= 4 || top(x) < c.box.hi[1] - 0.5) continue;
    const gap = top(x) - c.box.hi[1];
    if (gap < 48 && (!best || gap < best.gap)) best = { o, gap };
  }
  return best;
}

const fmt = (v) => (Math.abs(v - Math.round(v)) < 1e-6 ? String(Math.round(v)) : v.toFixed(1));

/** Rotation matrix taking unit axis vector u onto v. */
function rotateTo(u, v) {
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  if (dot > 0.999) return M.ident();
  if (dot < -0.999) return [1, 0, 0, 0, 0, -1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1];
  const a = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const s = Math.hypot(...a), c = dot; const k = a.map((x) => x / s);
  const [x, y, z] = k, t = 1 - c;
  // column-major
  return [t*x*x + c, t*x*y + s*z, t*x*z - s*y, 0,
          t*x*y - s*z, t*y*y + c, t*y*z + s*x, 0,
          t*x*z + s*y, t*y*z - s*x, t*z*z + c, 0, 0, 0, 0, 1].map((v) => Math.round(v * 1e9) / 1e9);
}

export { partNumber, color };
