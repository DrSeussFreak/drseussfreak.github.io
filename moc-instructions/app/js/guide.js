// Builds the guide (doc) from a model. rebrickable.js draws it.
import { pngBytes } from './pdfpics.js?v=20270101145005';
import { rainbowPainter } from './rainbow.js?v=20270101145005';
import { commonSwap, findSwaps, showsSwaps } from './swaps.js?v=20270101145005';
import { readLayout } from './steplayout.js?v=20270101145005';
import { key, color, partNumber } from './ldraw.js?v=20270101145005';
import { Renderer3D } from './render3d.js?v=20270101145005';

export const today = () => new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

export function newDoc() {
  return { title: 'Untitled Build', series: '', version: '1.0', date: today(), about: [], specs: [], hero: null,
    finishedTagline: '', parts: [], extraParts: [], steps: [], infoPages: [],
    includeAbout: true, includeParts: true, includeFinished: true, usedAI: '' };
}

export const pieceCount = (d) => d.parts.reduce((s, p) => s + p.qty, 0);
export function piecesLabel(d) {
  const n = pieceCount(d), e = d.extraParts.reduce((s, p) => s + p.qty, 0);
  return `${n} piece${n === 1 ? '' : 's'}` + (e ? ` + ${e} extra${e === 1 ? '' : 's'}` : '');
}

// ---------- pictures: canvases kept as PNG bytes ----------
export class Pictures {
  constructor() { this.map = new Map(); this.n = 0; }
  /** Trims white space off a canvas and stores it. */
  add(canvas, pad = 8) {
    const t = canvas.ready ? canvas : trim(canvas, pad);
    const id = 'img' + (++this.n);
    this.map.set(id, { canvas: t });
    return { kind: 'img', id };
  }
  async png(id) {
    const e = this.map.get(id); if (!e) return null;
    if (!e.png) e.png = e.canvas.png ||= pngBytes(e.canvas);
    return e.png;
  }
  url(id) { const e = this.map.get(id); return e ? e.canvas.toDataURL('image/png') : ''; }
}

export function trim(c, pad = 8) {
  const ctx = c.getContext('2d'); const { width: w, height: h } = c;
  const d = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    const i = (y * w + x) * 4;
    if (d[i] < 245 || d[i + 1] < 245 || d[i + 2] < 245) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return c;
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
  const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
  o.getContext('2d', { willReadFrequently: true }).drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
  return o;
}

// ---------- model -> doc ----------
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export function prettyName(s) {
  let n = s.replace(/\.(ldr|dat|mpd|io)$/i, '').replace(/^cbs[\s_-]+/i, '').replace(/[\s_-]+v\d+(\.\d+)?$/i, '');
  n = n.replace(/[_-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (n === n.toLowerCase()) n = n.replace(/\b\w/g, (c) => c.toUpperCase());
  return n || s;
}
function simpleName(name) {
  let n = name.toLowerCase().replace(/\s+(with|without|w\/)\b.*$/, '').replace(/\s*\(.*?\)/g, '').replace('macaroni', '');
  let noun, desc;
  const c = n.indexOf(',');
  if (c >= 0) { noun = n.slice(0, c); desc = n.slice(c + 1); } else { const w = n.split(' '); noun = w[0]; desc = w.slice(1).join(' '); }
  return { desc: desc.replace(/\s+/g, ' ').trim(), noun: noun.trim() };
}
const plural = (w) => /(s|x|ch)$/.test(w) ? w + 'es' : /[^e]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
// "Pick your own colors": every part drawn light bluish gray, or just the banner (the same words are in Sources/Model.swift)
export const ANY_COLORS = 'Any you like', colorHeading = (d) => (!showsSwaps(d) ? 'PICK YOUR OWN COLORS' : d.oneColor || d.colorNote ? 'MAKE IT YOURS' : 'SWAP THE SIZES');
export const colorBanner = (d) => (showsSwaps(d) ? (d.oneColor ? 'Pick any colors, and swap sizes where a step says so.'
  : d.colorNote ? 'Any colors you like, and shorter pieces where a step says so.' : 'No long piece? Use two shorter ones where a step says so.')
  : d.oneColor ? 'The gray is a stand-in. Try our color ideas or pick your own.'
  : d.colorNote && d.allGray ? 'The gray is a stand-in. Build it in any colors you like.'
  : d.colorNote ? 'The colors shown are just one idea. Build it in any colors you like.' : '');
/** In a one-colour guide the design's own colour is an idea: a dot of that colour and "Try Red". */
export const isIdea = (d, p) => !!(d.oneColor && p.color && p.color !== 'Sub-assembly');
export const colorLabel = (d, p) => (isIdea(d, p) ? `Try ${p.color}` : p.color);
export const ideaRGB = (p) => color(p.ldrawColor).rgb;
/** What the Colours line of the About page says for these parts. */
export const colorLine = (parts, ideas = false) => (ideas ? `${ANY_COLORS}. Ideas: ` : '') + [...new Set(parts.map((p) => p.color))].slice(0, 8).join(', ');
/** The words of a kid-friendly step (the same as KidGuide.text on the Mac): "Find these 3 pieces. Put them where you see the gold lines." */
export function kidText(n, subs, start) {
  const get = !subs ? '' : subs === 1 ? 'Get the part you built. ' : `Get the ${subs} parts you built. `;
  if (subs && !n) return get + `Put ${subs === 1 ? 'it' : 'them'} ` + (start ? 'down like in the picture.' : 'where you see the gold lines.');
  const find = get + (n === 1 ? 'Find this piece. ' : `Find these ${n} pieces. `), one = n === 1 && !subs;
  if (start) return find + (one ? 'Put it down like in the picture.' : 'Put them together like the picture.');
  return find + `Put ${one ? 'it' : 'them'} where you see the gold lines.`;
}
/** With `ideas` (a one-colour guide) the colours are suggestions: "Add two 2 x 2 bricks (try orange) and the 1 x 1 plate (try red)." */
export function stepText(parts, sub, count, ideas = false) {
  if (!parts.length) return '';
  const hues = [...new Set(parts.map((p) => p.color.toLowerCase()))].filter((c) => c !== 'sub-assembly');
  const bits = parts.slice(0, 4).map((p) => {
    const n = WORDS[p.qty] || String(p.qty);
    if (p.color === 'Sub-assembly') return p.qty === 1 ? `the ${p.name.toLowerCase()} you just built` : `the ${n} ${p.name.toLowerCase()} pieces you just built`;
    const { desc, noun } = simpleName(p.name);
    const thing = [desc, p.qty === 1 ? noun : plural(noun)].filter(Boolean).join(' ');
    const what = !ideas ? `${p.color.toLowerCase()} ${thing}` : hues.length === 1 ? thing : `${thing} (try ${p.color.toLowerCase()})`;
    return p.qty === 1 ? `the ${what}` : `${n} ${what}`;
  });
  let s = 'Add ' + (bits.length === 1 ? bits[0] : bits.slice(0, -1).join(', ') + ' and ' + bits[bits.length - 1]);
  if (parts.length > 4) s += ', plus the other new pieces shown';
  s += '.';
  if (ideas && hues.length === 1) s += ` Color idea: ${hues[0]}.`;
  if (sub && count > 1) s += ` Build ${WORDS[count] || count} of these.`;
  return s[0].toUpperCase() + s.slice(1);
}

function stepTitle(b, s, index) {
  const isWrapper = b.wrapper && key(b.wrapper) === key(s.owner);
  if (key(s.owner) !== key(b.mainName) && !isWrapper) return prettyName(s.owner);
  if (s.addsSub.length && !s.parts.length) return `Add the ${prettyName(s.addsSub[0].name).toLowerCase()}`;
  if (index === 0) return 'Base';
  const R = b.rotation(s.owner);
  const scope = isWrapper ? (b.subParts.get(key(s.owner)) || []) : b.allParts;
  const levels = [...new Set(scope.map((p) => b.level(p, R)))].sort((x, y) => y - x);
  const lv = new Set(s.parts.map((p) => b.level(p, R)));
  if (lv.size === 1) {
    const l = [...lv][0]; let t = `Layer ${levels.indexOf(l) + 1}`;
    if (s.label) return t + ': ' + s.label;
    const layer = scope.filter((p) => b.level(p, R) === l);
    if (s.parts.length < layer.length && layer.length > 1) {
      const centre = (ps) => { let x = 0, z = 0; for (const p of ps) { const bb = b.rbox(p, R); x += (bb.lo[0] + bb.hi[0]) / 2; z += (bb.lo[2] + bb.hi[2]) / 2; } return [x / ps.length, z / ps.length]; };
      const a = centre(s.parts), c = centre(layer), d = [a[0] - c[0], a[1] - c[1]];
      if (Math.max(Math.abs(d[0]), Math.abs(d[1])) > 3) t += Math.abs(d[1]) >= Math.abs(d[0]) ? (d[1] < 0 ? ': front' : ': back') : (d[0] < 0 ? ': left' : ': right');
    }
    return t;
  }
  const kinds = new Set(s.parts.map((p) => b.lib.partName(p.file).split(' ')[0]));
  if (kinds.size === 1) { const k = [...kinds][0]; return k.endsWith('s') ? k : k + 's'; }
  return 'Build up';
}

/** Pictures already drawn for a model, newest last: a choice that is undone, or that changes no drawing, costs nothing. */
const drawn = new WeakMap(), KEEP = 120e6; // bytes
function keeper(r, lib) {
  if (!drawn.has(lib)) drawn.set(lib, { map: new Map(), bytes: 0 });
  const c = drawn.get(lib);
  return (items, frame, w, h, outline = false, bold = false) => {
    const { lo, hi } = r.sceneBounds(frame);
    const k = [w, h, outline, bold, lo, hi, ...items.map((i) => `${i.part.file}|${i.part.color}|${i.faded ? 1 : 0}${i.highlight ? 1 : 0}|${i.part.m}`)].join(';');
    let pic = c.map.get(k);
    if (pic) c.map.delete(k); else { pic = trim(r.render(items, frame, w, h, outline, bold)); pic.ready = true; c.bytes += pic.width * pic.height * 4; }
    c.map.set(k, pic);
    for (const [old, p] of c.map) { if (c.bytes < KEEP || p === pic) break; c.map.delete(old); c.bytes -= p.width * p.height * 4; }
    return pic;
  };
}

/** Draws every picture and assembles the guide for a model build. */
export async function docFromModel(b, pics, progress = () => {}, { oneColor = false, gray = false, rainbow = null, keepBlack = false, kid = false } = {}) {
  const paint = rainbow ? rainbowPainter(b, rainbow, keepBlack) : null; // a rainbow goes the same way as gray: the drawings and the lists change, the model stays as it is
  if (paint) oneColor = gray = false;
  if (gray) oneColor = false;
  const r = new Renderer3D(b), draw = keeper(r, b.lib);
  const d = newDoc();
  d.fromModel = true;
  d.title = prettyName(b.title);
  const vm = b.file.name.match(/v(\d+(\.\d+)?)/i); if (vm) d.version = vm[1].includes('.') ? vm[1] : vm[1] + '.0';
  const tick = () => new Promise((res) => setTimeout(res, 0));
  const shade = (ps) => (paint ? ps.map((p) => ({ ...p, color: paint(p) })) : oneColor || gray ? ps.map((p) => ({ ...p, color: 71 })) : ps); // only the drawings change, never the model
  const counted = (ps) => (gray || paint ? shade(ps) : ps); // everything gray: the lists count by shape alone (the other gray keeps a line for every color)
  if (gray) d.allGray = true;
  if (paint) { d.rainbow = rainbow; if (keepBlack) d.rainbowKeepBlack = true; }
  if (oneColor) d.oneColor = true;
  if (kid) d.kid = true;
  const all = shade(b.allParts);
  progress('Drawing the finished model…'); await tick();
  d.hero = pics.add(draw(all.map((p) => ({ part: p, faded: false, highlight: false })), all, 1300, 1300));
  const iconCache = new Map();
  const icon = (p) => {
    const k = `${p.file.toLowerCase()}|${p.color}`;
    if (!iconCache.has(k)) {
      const q = { ...shade([p])[0], id: 'icon:' + k, m: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] };
      iconCache.set(k, pics.add(draw([{ part: q, faded: false, highlight: false }], [q], 300, 300)));
    }
    return iconCache.get(k);
  };
  const lot = (p, qty) => { const c = color(p.color); return { qty, name: b.lib.partName(p.file), color: c.name, number: partNumber(p.file), pic: icon(p), note: '', ldrawColor: p.color === 16 ? 71 : p.color, blNumber: b.lib.blNumber(p.file), blColor: c.bl }; };
  const count = (list) => { const m = new Map(); for (const p of list) { const k = `${p.file.toLowerCase()}|${p.color}`; if (m.has(k)) m.get(k)[1]++; else m.set(k, [p, 1]); } return [...m.values()]; };
  const tips = findSwaps(b, gray, paint), loose = counted(b.steps.flatMap((s) => s.parts)), low = (p) => p.file.toLowerCase();
  d.parts = count(counted(b.allParts)).map(([p, n]) => ({ ...lot(p, n), ...commonSwap(loose.filter((q) => low(q) === low(p) && (q.color === p.color || q.color === 16)).map((q) => tips.get(q.id))) })).sort((x, y) => (x.color < y.color ? -1 : x.color > y.color ? 1 : x.name.localeCompare(y.name, 'en', { numeric: true })));
  const built = new Map(), subIcon = new Map();
  for (let n = 0; n < b.steps.length; n++) {
    const s = b.steps[n];
    progress(`Drawing step ${n + 1} of ${b.steps.length}…`); await tick();
    const ok = key(s.owner), isMain = ok === key(b.mainName);
    const before = built.get(ok) || [];
    const subParts = shade(s.addsSub.flatMap((x) => b.placedSubParts(s.owner, x.name)));
    const nw = [...shade(s.parts), ...subParts];
    const frame = isMain ? all : (b.subParts.get(ok) || [...before, ...nw]);
    const R = b.rotation(s.owner);
    const up = (ps) => ps.map((p) => ({ ...p, id: p.id + ':u', m: mul(R, p.m) }));
    const img = draw([...up(before).map((p) => ({ part: p, faded: true, highlight: false })), ...up(nw).map((p) => ({ part: p, faded: false, highlight: true }))], up(frame), 1200, 1200, true, kid);
    built.set(ok, [...before, ...nw]);
    const card = count(counted(s.parts)).map(([p, q]) => ({ ...lot(p, q), ...commonSwap(counted(s.parts).filter((x) => low(x) === low(p) && x.color === p.color).map((x) => tips.get(x.id))) }));
    for (const x of s.addsSub) {
      const k = key(x.name);
      if (!subIcon.has(k) && b.subParts.get(k)) { const ps = b.subParts.get(k).map((p) => ({ ...p, color: paint ? paint(p) : oneColor || gray || p.color === 16 ? 71 : p.color })); subIcon.set(k, pics.add(draw(ps.map((p) => ({ part: p, faded: false, highlight: false })), ps, 400, 400))); }
      card.push({ qty: x.count, name: prettyName(x.name), color: 'Sub-assembly', number: '', pic: subIcon.get(k) || null, note: '' });
    }
    const autoTitle = stepTitle(b, s, n), autoText = kid ? kidText(s.parts.length, s.addsSub.reduce((a, x) => a + x.count, 0), !before.length) : stepText(card, !isMain, s.subCount, oneColor);
    d.steps.push({ number: n + 1, title: s.savedTitle || autoTitle, text: s.savedText || autoText, autoTitle, autoText,
      parts: card, pic: pics.add(img), callouts: [], badge: !isMain && s.subCount > 1 ? `Build ${s.subCount}x` : '', modelStep: s.id, ...readLayout(s.savedLayout) });
  }
  const sb = r.sceneBounds(all.map((p) => ({ ...p, id: p.id + ':s', m: mul(b.rotation(b.wrapper || b.mainName), p.m) })));
  const w = (sb.hi[0] - sb.lo[0]) / 20, dd = (sb.hi[2] - sb.lo[2]) / 20, h = (sb.hi[1] - sb.lo[1]) * 0.04;
  d.specs = [{ label: 'Base', value: `${Math.round(w)} x ${Math.round(dd)} studs (${(w * 0.8).toFixed(1)} x ${(dd * 0.8).toFixed(1)} cm)` }, { label: 'Height', value: `${h.toFixed(1)} cm` }];
  if (d.parts.length) d.specs.push({ label: 'Colours', value: colorLine(d.parts, oneColor) });
  d.about = [`${d.title} is built from ${pieceCount(d)} pieces in ${d.steps.length} steps.`, 'In each step, the new pieces are outlined in gold and everything you have already built is shown faded.'];
  return d;
}

function mul(a, b) {
  const o = new Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
}
