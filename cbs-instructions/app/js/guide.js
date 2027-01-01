// Builds the guide (doc) from a model, and draws it as a CBS-branded PDF (US Letter landscape),
// matching CBS-Button-Build-v1.0.pdf.
import { rainbowPainter } from './rainbow.js?v=20270101145005';
import { key, color, partNumber } from './ldraw.js?v=20270101145005';
import { Renderer3D } from './render3d.js?v=20270101145005';
import { stepPages, cellBoxes, firstLines, sharedFront, readLayout } from './steplayout.js?v=20270101145005';
import { embedPicture, pngBytes } from './pdfpics.js?v=20270101145005';
import { commonSwap, findSwaps, showsSwaps, sizeTips, swapLine } from './swaps.js?v=20270101145005';
import { renderKidPDF } from './kid.js?v=20270101145005';
import { aboutBlocks, bigSpecs, creditCovers, shownAbout, linkText, linkURL, linkWords, printedURL, shownSpecs, skillLine, timeLine } from './about.js?v=20270101145005';
import { drawQR, linkSpot } from './qr.js?v=20270101145005';

const { PDFDocument, rgb } = window.PDFLib;

export const BRAND = () => ({
  org: 'Central Brick Society',
  tagline: localStorage.getItem('brand.tagline') || 'Where all builders belong',
  address: localStorage.getItem('brand.address') || '461 Central Ave, Highland Park, IL',
  website: localStorage.getItem('brand.website') || 'centralbricksociety.com',
  disclaimer: 'LEGO® is a trademark of the LEGO Group, which does not sponsor, authorize or endorse this guide.',
});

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
export const fileName = (d) => `CBS-${(d.title.match(/[A-Za-z0-9]+/g) || ['Build']).join('-')}-Build-v${d.version}.pdf`;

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

// ---------- PDF ----------
const W = 792, H = 612;
const C = { ink: rgb(0x15 / 255, 0x19 / 255, 0x22 / 255), gold: rgb(0xd4 / 255, 0xad / 255, 0x5a / 255), blue: rgb(0x92 / 255, 0xad / 255, 0xbe / 255),
  muted: rgb(0x83 / 255, 0x8c / 255, 0x99 / 255), stepGray: rgb(0x8c / 255, 0x91 / 255, 0x99 / 255), line: rgb(0xda / 255, 0xdd / 255, 0xe1 / 255),
  dotOff: rgb(0xe3 / 255, 0xe5 / 255, 0xe8 / 255), body: rgb(0x1e / 255, 0x25 / 255, 0x30 / 255), white: rgb(1, 1, 1), off: rgb(0.94, 0.94, 0.94) };

let FONTBYTES = null, LOGO = null;
async function assets() {
  if (!FONTBYTES) {
    const names = { display: 'BarlowCondensed-ExtraBold', demi: 'BarlowCondensed-Bold', text: 'Barlow-Regular', medium: 'Barlow-Medium', bold: 'Barlow-SemiBold' };
    FONTBYTES = {};
    for (const [k, n] of Object.entries(names)) FONTBYTES[k] = await (await fetch(`fonts/${n}.ttf`)).arrayBuffer();
  }
  if (!LOGO) {
    // the dark roundel turned into dark ink on white, like the printed guides
    const img = new Image(); img.src = 'assets/cbs-logo-primary.png'; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const id = x.getImageData(0, 0, c.width, c.height); const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3] / 255; if (!a) continue;
      const lum = (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255 / a;
      const ink = Math.min(1, Math.max(0, (lum - 0.2) / 0.35)) * a;
      d[i] = 21; d[i + 1] = 25; d[i + 2] = 34; d[i + 3] = 255 * ink;
    }
    x.putImageData(id, 0, 0);
    LOGO = pngBytes(c);
  }
}

/** Renders the guide. `sourcePdfBytes` is set for PDF-made guides (pictures are cropped from it). */
export async function renderPDF(d, pics, sourcePdfBytes = null) {
  await assets();
  if (d.kid) return renderKidPDF(d, pics, sourcePdfBytes, { logo: LOGO, smallPrint: BRAND().disclaimer, scale: 1.12, font: (p) => { p.registerFontkit(window.fontkit); return p.embedFont(FONTBYTES.bold, { subset: true }); } });
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(window.fontkit);
  const F = {};
  for (const [k, v] of Object.entries(FONTBYTES)) F[k] = await pdf.embedFont(v, { subset: true });
  const logo = await embedPicture(pdf, LOGO);
  const brand = BRAND();
  pdf.setTitle(`${d.title} - Build Instructions`); pdf.setAuthor(brand.org); pdf.setCreator('CBS Instructions');
  const src = sourcePdfBytes ? await PDFDocument.load(sourcePdfBytes) : null;
  const imgCache = new Map();
  let page = null, pageNo = 0;

  const Y = (y, h = 0) => H - y - h;
  const fill = (x, y, w, h, c) => page.drawRectangle({ x, y: Y(y, h), width: w, height: h, color: c });
  const wrap = (s, font, size, width) => {
    const out = [];
    for (const para of String(s).split('\n')) {
      let line = '';
      for (const word of para.split(/\s+/)) {
        const t = line ? line + ' ' + word : word;
        if (font.widthOfTextAtSize(t, size) > width && line) { out.push(line); line = word; } else line = t;
      }
      out.push(line);
    }
    return out;
  };
  const text = (s, x, y, w, font, size, c, { align = 'left', gap = 0, kern = 0, maxLines = 99 } = {}) => {
    if (!s) return 0;
    const lines = wrap(s, font, size, w).slice(0, maxLines);
    const lh = size * 1.22 + gap;
    lines.forEach((l, i) => {
      const tw = font.widthOfTextAtSize(l, size) + kern * Math.max(0, l.length - 1);
      const tx = align === 'right' ? x + w - tw : align === 'center' ? x + (w - tw) / 2 : x;
      if (kern) { let cx = tx; for (const ch of l) { page.drawText(ch, { x: cx, y: Y(y + size * 0.95 + i * lh), size, font, color: c }); cx += font.widthOfTextAtSize(ch, size) + kern; } }
      else page.drawText(l, { x: tx, y: Y(y + size * 0.95 + i * lh), size, font, color: c });
    });
    return lines.length * lh;
  };
  const dot = (p, x, y, r = 3.25) => page.drawCircle({ x, y: Y(y), size: r, color: rgb(...ideaRGB(p)), borderColor: C.muted, borderWidth: 0.5 });
  /** The colour line of a part. In a one-colour guide: a dot and "Try Red". */
  const colorText = (p, x, y, w, size) => { if (!p.color) return 0; const i = isIdea(d, p) ? 9 : 0; if (i) dot(p, x + 3, y + size * 0.66, 2.75); return text(colorLabel(d, p), x + i, y, w - i, F.text, size, C.muted); };
  const round = (x, y, w, h, r, fillC, stroke, bw = 0.75) => {
    const p = `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
    page.drawSvgPath(p, { x: 0, y: H, color: fillC || undefined, borderColor: stroke || undefined, borderWidth: stroke ? bw : 0 });
  };
  /** Draws a picture fitted into a box (top-left coords). */
  const picture = async (pic, x, y, w, h, { bottom = false, maxScale = 6 } = {}) => {
    if (!pic) return;
    if (pic.kind === 'img') {
      let im = imgCache.get(pic.id);
      if (!im) { const bytes = await pics.png(pic.id); if (!bytes) return; im = await embedPicture(pdf, bytes); imgCache.set(pic.id, im); }
      const s = Math.min(w / im.width, h / im.height, maxScale);
      const iw = im.width * s, ih = im.height * s;
      page.drawImage(im, { x: x + (w - iw) / 2, y: Y(bottom ? y + h - ih : y + (h - ih) / 2, ih), width: iw, height: ih });
    } else if (pic.kind === 'page' && src) {
      const sp = src.getPage(pic.page); const { width: pw, height: ph } = sp.getSize();
      const bb = { left: pic.box.x * pw, right: (pic.box.x + pic.box.w) * pw, top: (1 - pic.box.y) * ph, bottom: (1 - pic.box.y - pic.box.h) * ph };
      const ep = await pdf.embedPage(sp, bb);
      const s = Math.min(w / ep.width, h / ep.height, maxScale);
      const iw = ep.width * s, ih = ep.height * s;
      page.drawPage(ep, { x: x + (w - iw) / 2, y: Y(bottom ? y + h - ih : y + (h - ih) / 2, ih), width: iw, height: ih });
    }
  };
  const begin = (dark = false) => { page = pdf.addPage([W, H]); pageNo++; fill(0, 0, W, H, dark ? C.ink : C.white); };
  const footer = () => {
    fill(0, 588, W, 24, C.ink); fill(0, 587, W, 1.3, C.gold);
    text(brand.org.toUpperCase(), 36, 596, 300, F.demi, 6.6, C.white, { kern: 0.15 });
    text(`${d.title}  ·  v${d.version}  ·  ${d.date}  ·  ${pageNo}`, 300, 595.5, 456, F.text, 6.8, C.off, { align: 'right' });
  };
  const heading = (t, sub, x = 40, w = 650) => { text(t.toUpperCase(), x, 34, w, F.display, 26, C.ink); fill(x, 64.5, 46, 3.4, C.gold); text(sub, x, 75, w, F.text, 8, C.muted); };
  const logoAt = (cx, cy, r) => {
    page.drawCircle({ x: cx, y: Y(cy), size: r, color: rgb(0.98, 0.98, 0.98) });
    const s = (r * 2) / logo.width; page.drawImage(logo, { x: cx - r, y: Y(cy) - (logo.height * s) / 2, width: r * 2, height: logo.height * s });
  };
  const partIcon = async (p, x, y, w, h) => {
    if (p.pic) return picture(p.pic, x, y, w, h, { maxScale: 3 });
    const c = colorRGB(p.color); const s = Math.min(w, h) * 0.8;
    round(x + (w - s) / 2, y + h / 2 - s * 0.35, s, s * 0.7, 3, rgb(...c), rgb(...c.map((v) => v * 0.65)), 0.6);
  };
  const partCard = async (p, x, yy, ih, noteLines) => {
    await partIcon(p, x, yy, 90, ih);
    let ty = yy + ih + 8;
    const tick = d.partTicks ? 17 : 0;
    if (tick) round(x, ty + 0.5, 12, 12, 2.5, C.white, C.ink, 1);
    ty += text(`${p.qty}x`, x + tick, ty, 110 - tick, F.bold, 10.5, C.ink) + 1;
    ty += text(p.name, x, ty, 112, F.medium, 6.6, C.ink, { maxLines: 2 }) + 1;
    ty += colorText(p, x, ty, 112, 6.1);
    if (p.number) ty += text('#' + p.number, x, ty, 112, F.text, 6.1, C.muted);
    if (swapLine(d, p)) ty += text(swapLine(d, p), x, ty, 114, F.medium, 6.1, C.ink, { maxLines: 1 });
    if (p.note) text(p.note, x, ty, 112, F.text, 6.1, C.muted, { maxLines: noteLines });
  };
  const steps = d.steps;
  const plabel = piecesLabel(d), slabel = `${steps.length} step${steps.length === 1 ? '' : 's'}`;

  // cover
  begin(); fill(0, 0, 250, H, C.ink); logoAt(125, 108, 62);
  const th = text(d.title.toUpperCase(), 40, 205, 190, F.display, d.title.length > 14 ? 34 : 46, C.white, { gap: -6 });
  const ry = 205 + th + 8; fill(40, ry, 46, 3.6, C.gold);
  let y = ry + 18;
  text('BUILD INSTRUCTIONS', 40, y, 200, F.demi, 10.5, C.blue, { kern: 0.2 }); y += 17;
  text(`${plabel} · ${slabel}`, 40, y, 200, F.text, 8, C.off);
  if (d.series) { y += 13; text(d.series, 40, y, 200, F.text, 8, C.off); }
  y += 22;
  for (const s of [skillLine(d), timeLine(d)].filter(Boolean)) y += text(s.toUpperCase(), 40, y, 200, F.demi, 11.5, C.gold, { kern: 0.3 }) + (s === skillLine(d) && timeLine(d) ? 4 : 9);
  for (const line of creditCovers(d)) { if (y >= 540) break; const h = text(line, 40, y, 195, F.medium, 9.5, C.white, { gap: 1.5 }), to = printedURL(d, line); if (to) linkSpot(pdf, page, to, 40, y, 195, h); y += h + 5; } // who it is by, under the title
  text(`v${d.version}  ·  ${d.date}`, 40, 565, 200, F.text, 6.8, C.muted);
  const note = colorBanner(d);
  await picture(d.hero, 290, 40, 470, note ? 456 : 530);
  if (note) {
    fill(250, 516, W - 250, 96, C.gold);
    text(colorHeading(d), 262, 523, W - 274, F.display, 42, C.ink, { align: 'center' }); text(note, 262, 577, W - 274, F.medium, 13, C.ink, { align: 'center' });
  }
  const noteBox = (x, yy, w) => { // beside a parts list
    if (!note) return;
    round(x, yy, w, 58, 8, C.gold);
    text(colorHeading(d), x + 8, yy + 5, w - 16, F.display, 26, C.ink, { align: 'center' }); text(note, x + 8, yy + 38, w - 16, F.medium, 8.8, C.ink, { align: 'center' });
  };

  // about (with the parts list beside it when that is short: see sharedFront)
  const shared = sharedFront(d);
  if (d.includeAbout && (shownAbout(d).length || shownSpecs(d).length)) {
    begin(); heading('About this build', [`Version ${d.version.split('.')[0]}`, plabel, slabel].join('  ·  '), 40, shared ? 320 : 650);
    y = 133;
    const nc = bigSpecs(d).length; let sn = 0;
    for (const s of shownSpecs(d).slice(0, 8)) {
      if (sn++ < nc) { text(s.label.toUpperCase(), 40, y + 4, 68, F.text, 6.4, C.muted, { kern: 1.1 }); const h = text(s.value, 111, y, 210, F.medium, 11.5, C.ink), to = printedURL(d, s.value); if (to) linkSpot(pdf, page, to, 111, y, 210, h); y += Math.max(21, h + 8); continue; } // the credits are larger than the model's facts
      text(s.label.toUpperCase(), 40, y + 1.5, 68, F.text, 5.8, C.muted, { kern: 1.6 }); const h = text(s.value, 111, y, 210, F.text, 8.3, C.body); y += Math.max(16, h + 5); }
    y += shownSpecs(d).length ? 14 : 0;
    for (const b of aboutBlocks(d)) { const p = b.text; if (b.heading) { y += text(p.toUpperCase(), 40, y + 7, 280, F.text, 5.8, C.muted, { kern: 1.6 }) + 14; continue; } y += text(p, 40, y, 280, F.text, 8.6, C.body, { gap: 2.5 }) + 7; if (y > 560) break; }
    if (!shared) await picture(d.hero, 390, 100, 366, 450);
    else {
      if (note && y < 500) { noteBox(40, y + 6, 310); y += 72; }
      if (y < 440) await picture(d.hero, 40, y + 8, 300, 560 - y);
      heading('Parts list', 'BrickLink part numbers  ·  all parts New', 400, 356);
      const list = [...d.parts, ...d.extraParts], tight = list.length > 9;
      for (const [n, p] of list.entries()) await partCard(p, 400 + (n % 3) * 121, 112 + Math.floor(n / 3) * (tight ? 116 : 150), tight ? 44 : 62, tight ? 1 : 4);
    }
    footer();
  }
  // parts list
  const all = [...d.parts, ...d.extraParts];
  if (d.includeParts && all.length && !shared) {
    for (let i = 0; i < all.length; i += 18) {
      begin(); heading(i ? 'Parts list (continued)' : 'Parts list', `${plabel}  ·  BrickLink part numbers  ·  all parts New`); noteBox(396, 28, 356);
      for (const [n, p] of all.slice(i, i + 18).entries()) {
        await partCard(p, 40 + (n % 6) * 118.5, 118 + Math.floor(n / 6) * 150, 62, 4);
      }
      footer();
    }
  }
  const infoAt = async (after) => { for (const p of d.infoPages.filter((x) => (after === -1 ? x.afterStep <= 0 : x.afterStep === after))) await infoPage(p); };
  const infoPage = async (p) => {
    begin(); heading(p.heading || 'Notes', p.subtitle || '');
    if (!p.text) await picture(p.pic, 40, 100, 716, 475);
    else { text(p.text, 40, 104, p.pic ? 260 : 600, F.text, 8.8, C.body, { gap: 2.5 }); if (p.pic) await picture(p.pic, 330, 100, 426, 475); }
    footer();
  };
  await infoAt(-1);
  // steps: several to a page by default (Settings → Steps per page; a guide can choose its own)
  d.stepPages = {};
  const progress = (i) => {
      const n = steps.length;
      if (n > 32) {
        text(`STEP ${i + 1} OF ${n}`, 556, 36, 200, F.demi, 8, C.stepGray, { align: 'right', kern: 0.6 });
        round(636, 50, 120, 3.5, 1.75, C.dotOff); round(636, 50, Math.max(3.5, 120 * (i + 1) / n), 3.5, 1.75, C.gold);
      } else if (n > 1) {
        const dd = 6.4, gap = 12.2, sx = 756 - dd - (n - 1) * gap;
        for (let k = 0; k < n; k++) page.drawCircle({ x: sx + k * gap + dd / 2, y: Y(36.6 + dd / 2), size: dd / 2, color: k <= i ? C.gold : C.dotOff });
      }
  };
  const singleStep = async (s) => {
      text(String(s.number), 37, 38, 300, F.display, 66, C.ink);
      text((s.title || '').toUpperCase(), 40, 111, 230, F.demi, 10.5, C.stepGray, { kern: 0.15 });
      y = 134;
      if (s.parts.length) {
        const cols = s.parts.length > 3 ? 2 : 1, list = s.parts.slice(0, 12);
        const rows = Math.ceil(list.length / cols), rowH = cols === 1 ? (list.length === 1 ? 58 : 46) : 42, ch = rows * rowH + 8;
        round(40, y, 235, ch, 7, C.white, C.line, 0.7);
        fill(41, y, 233, 3.2, C.gold);
        for (const [k, p] of list.entries()) {
          const cx = 48 + (k % cols) * 114, cy = y + 7 + Math.floor(k / cols) * rowH, iw = cols === 1 ? 58 : 36;
          await partIcon(p, cx + 3, cy + 4, iw, rowH - 10);
          const tx = cx + iw + (cols === 1 ? 21 : 8), tw = cols === 1 ? 140 : 66;
          let ty = cy + (cols === 1 && list.length === 1 ? 13 : 6);
          ty += text(`${p.qty}x`, tx, ty, tw, F.bold, cols === 1 ? 10.5 : 9, C.ink);
          ty += text(p.name, tx, ty, tw, F.medium, 6.4, C.ink, { maxLines: 2 });
          colorText(p, tx, ty + 0.5, tw, 6);
        }
        y += ch + 16;
      }
      if (s.text) y += text(s.text, 40, y, 235, F.text, 9.4, C.body, { gap: 3 }) + 14;
      if (s.badge) { round(40, y, 150, 19.5, 9.75, C.blue); text(s.badge.toUpperCase(), 52, y + 6.3, 140, F.medium, 5.6, C.ink, { kern: 0.2 }); y += 32; }
      // a fix accepted from the build check: say what changed, right on the page
      for (const [head, list] of [['CHANGED', d.showChanges !== false ? s.changes || [] : []], ['SIZE TIP', sizeTips(d, s)]]) if (list.length) {
        const notes = list.slice(0, 3);
        const lines = notes.reduce((n, t) => n + wrap(t, F.text, 7.6, 211).length, 0);
        const h = 22 + lines * 10.5 + (notes.length - 1) * 4;
        round(40, y, 235, h, 6, rgb(0.99, 0.965, 0.89), C.gold, 1);
        text(head, 52, y + 7, 200, F.demi, 7.5, rgb(0.6, 0.45, 0.12), { kern: 0.6 });
        let ny = y + 18;
        for (const t of notes) ny += text(t, 52, ny, 211, F.text, 7.6, C.body) + 4;
        y += h + 12;
      }
      const co = (s.callouts || [])[0];
      if (co && y < 400) { if (co.caption) text(co.caption, 40, 413, 200, F.text, 6.1, C.muted); round(40, 427, 206, 150, 8, C.white, C.gold, 1.2); await picture(co.pic, 50, 437, 186, 130, { maxScale: 4 }); }
      await picture(s.pic, 305, 62, 451, 512);
  };
  // one step in a slot of a multi-step page: number + title, a strip of parts, the picture, then the words
  const tile = async (s, b) => {
    const wide = b.w > 600, small = b.h < 300 && !wide, slim = small && b.w < 240, pad = 12, iw = wide ? 230 : b.w - 2 * pad; // a wide slot has its picture beside the words
    round(b.x, b.y, b.w, b.h, 8, C.white, C.line, 0.7);
    page.drawSvgPath(`M ${b.x + 1.2} ${b.y + 3} Q ${b.x + 3.1} ${b.y} ${b.x + 8} ${b.y} L ${b.x + b.w - 8} ${b.y} Q ${b.x + b.w - 3.1} ${b.y} ${b.x + b.w - 1.2} ${b.y + 3} Z`, { x: 0, y: H, color: C.gold }); // follows the card's round corners
    const ns = small ? 28 : 36;
    text(String(s.number), b.x + pad, b.y + 9, 80, F.display, ns, C.ink);
    const nw = F.display.widthOfTextAtSize(String(s.number), ns) + 8;
    // short slots: up to 4 kinds of parts sit on the number row, which leaves the picture much bigger
    const inline = small && s.parts.length > 0 && s.parts.length * 50 <= iw - nw - (slim ? 40 : 96);
    text((s.title || '').toUpperCase(), b.x + pad + nw, b.y + 9 + ns * 0.42, iw - nw - (inline ? s.parts.length * 50 + 8 : 0), F.demi, 8, C.stepGray, { kern: 0.15, maxLines: 2 });
    let y = b.y + 15 + ns;
    if (s.parts.length) {
      const cw = 50, per = inline ? s.parts.length : Math.max(1, Math.floor(iw / cw)), rows = small ? 1 : 2;
      const px = inline ? b.x + b.w - pad - s.parts.length * cw : b.x + pad; if (inline) y = b.y + 9;
      const shown = s.parts.slice(0, per * rows - (s.parts.length > per * rows ? 1 : 0));
      for (const [k, p] of shown.entries()) {
        const cx = px + (k % per) * cw, cy = y + Math.floor(k / per) * 44;
        await partIcon(p, cx + 2, cy, cw - 6, 28); if (isIdea(d, p)) dot(p, cx + 9, cy + 35.5);
        text(`${p.qty}x`, cx, cy + 30, cw - 2, F.bold, 8, C.ink, { align: 'center' });
      }
      if (shown.length < s.parts.length) {
        const k = shown.length, cx = b.x + pad + (k % per) * cw, cy = y + Math.floor(k / per) * 44;
        text(`+${s.parts.length - shown.length} more`, cx, cy + 12, cw, F.medium, 7, C.muted, { align: 'center' });
      }
      y += Math.ceil(Math.min(s.parts.length, shown.length + (shown.length < s.parts.length ? 1 : 0)) / per) * 44 + 4;
      if (!inline) { fill(b.x + pad, y, iw, 0.6, C.line); y += 6; }
    }
    // words along the bottom: the step text, then any "Changed" note and badge
    const tl = s.text ? firstLines(wrap(s.text, F.text, 7.6, iw), slim ? 3 : small ? 2 : wide ? 5 : 4) : [];
    const notes = [...(d.showChanges !== false ? (s.changes || []).slice(0, 2).map((t) => 'CHANGED: ' + t) : []), ...sizeTips(d, s).slice(0, 2).map((t) => 'SIZE TIP: ' + t)];
    const nl = notes.map((t) => firstLines(wrap(t, F.text, 7, iw), 2));
    const textH = tl.length * 11.3 + nl.reduce((k, l) => k + l.length * 10, 0) + (s.badge ? 16 : 0);
    const bottom = b.y + b.h - pad;
    if (wide) await picture(s.pic, b.x + iw + 28, b.y + 14, b.w - iw - 40, b.h - 26);
    else await picture(s.pic, b.x + pad, y, iw, Math.max(40, bottom - textH - y - (textH ? 6 : 0)));
    let ty = wide ? Math.min(y, bottom - textH) : bottom - textH;
    if (s.badge) { round(b.x + pad, ty, Math.min(iw, 130), 13, 6.5, C.blue); text(s.badge.toUpperCase(), b.x + pad + 8, ty + 3.8, 120, F.medium, 5.4, C.ink, { kern: 0.2 }); ty += 16; }
    if (tl.length) ty += text(tl.join('\n'), b.x + pad, ty, iw, F.text, 7.6, C.body, { gap: 2 });
    for (const l of nl) ty += text(l.join('\n'), b.x + pad, ty, iw, F.text, 7, rgb(0.6, 0.45, 0.12));
  };
  // Finished in the free slot after the last step
  const finishedTile = async (b) => {
    round(b.x, b.y, b.w, b.h, 8, C.white, C.line, 0.7);
    const url = linkURL(d), wide = b.w > 600, q = !url ? 0 : wide ? Math.min(96, b.h - 120) : Math.max(44, Math.min(76, b.h * 0.28, (b.w - 24) * 0.42));
    const tw = wide ? 230 : url ? b.w - 36 - q : b.w - 24; // in a narrow slot the code sits at the top right, beside the words
    text('FINISHED', b.x + 12, b.y + 11, tw, F.display, tw < 84 ? 15 : 22, C.ink); fill(b.x + 12, b.y + 37, 40, 3, C.gold);
    const th = text(d.finishedTagline || 'Nice work. Time to show it off.', b.x + 12, b.y + 46, tw, F.text, 8, C.muted, { maxLines: 2 });
    let top = 54 + th;
    if (url) {
      if (wide) drawQR(pdf, page, url, b.x + 12, b.y + top + 6, q, C.ink); else drawQR(pdf, page, url, b.x + b.w - 12 - q, b.y + 12, q, C.ink);
      top += text(linkWords(d), b.x + 12, b.y + (wide ? top + q + 14 : top - 4), tw, F.bold, 8, C.ink, { maxLines: 2 });
      top = Math.max(top, q + 22);
    }
    if (b.w > 600) await picture(d.hero, b.x + 258, b.y + 12, b.w - 270, b.h - 24);
    else await picture(d.hero, b.x + 12, b.y + top, b.w - 24, b.h - 12 - top);
  };
  const layout = stepPages(d);
  for (const pg of layout) {
    begin();
    for (const i of pg.steps) if (steps[i].modelStep) d.stepPages[steps[i].modelStep] = pageNo;
    progress(pg.steps[pg.steps.length - 1]);
    if (pg.cells === 1) await singleStep(steps[pg.steps[0]]);
    else { const boxes = cellBoxes(pg.cells, 58, 578, pg); for (const [k, i] of pg.steps.entries()) await tile(steps[i], boxes[k]); if (pg.finished) await finishedTile(boxes[pg.steps.length]); }
    footer();
    await infoAt(steps[pg.steps[pg.steps.length - 1]].number);
  }
  // info pages placed after the last step (rebrickable.js and the Mac app draw these too)
  const lastStep = steps.length ? steps[steps.length - 1].number : 0;
  for (const p of d.infoPages.filter((x) => x.afterStep > Math.max(0, lastStep))) await infoPage(p);
  // finished + back
  if (d.includeFinished && !layout.some((p) => p.finished)) {
    begin(); heading('Finished', d.finishedTagline || 'Nice work. Time to show it off.');
    await picture(d.hero, 40, 100, linkURL(d) ? 580 : 716, 445);
    if (linkURL(d)) {
      drawQR(pdf, page, linkURL(d), 644, 392, 112, C.ink);
      const th = text(linkWords(d), 630, 514, 140, F.bold, 9.5, C.ink, { align: 'center', maxLines: 2 });
      if (linkText(d).length <= 36) text(linkText(d), 630, 516 + th, 140, F.text, 6.4, C.muted, { align: 'center', maxLines: 1 });
    }
    text(`${brand.org}  ·  ${brand.address}  ·  ${brand.tagline.toLowerCase()}`, 40, 557, 716, F.text, 6.4, C.muted, { align: 'center' });
    footer();
  }
  begin(true); logoAt(396, 246, 80);
  text(brand.tagline.toUpperCase(), 96, 342, 600, F.display, 13.5, C.gold, { align: 'center' });
  text(`${brand.address}  ·  ${brand.website}`, 96, 367, 600, F.text, 7.6, C.off, { align: 'center' });
  text(brand.disclaimer, 96, 576, 600, F.text, 5.4, C.muted, { align: 'center' });
  return pdf.save();
}

const SWATCH = { black: '#1B2A34', white: '#F4F4F4', red: '#C91A09', blue: '#0055BF', yellow: '#F2CD37', green: '#237841', orange: '#FE8A18', tan: '#E4CD9E',
  'light bluish gray': '#A0A5A9', 'dark bluish gray': '#6C6E68', 'dark blue': '#0A3463', 'dark red': '#720E0F', 'reddish brown': '#582A12', 'pearl gold': '#AA7F2E' };
function colorRGB(name) {
  const k = (name || '').toLowerCase();
  const h = SWATCH[k] || Object.entries(SWATCH).sort((a, b) => b[0].length - a[0].length).find(([n]) => k.includes(n))?.[1] || '#C9CED4';
  const v = parseInt(h.slice(1), 16); return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}
