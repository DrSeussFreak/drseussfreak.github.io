// Turns an instructions PDF into a guide without AI: reads the text layer and finds pictures.
import * as pdfjs from '../vendor/pdf.min.mjs?v=20270101145005';
import { newDoc } from './guide.js?v=20270101145005';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;

const NOISE = ['made with', 'studcraft', 'stud.io', 'bricklink studio', 'lego is a trademark', 'lego® is a trademark', 'does not sponsor', 'rebrickable.com', 'building instructions'];
const COLORS = ['light bluish gray', 'dark bluish gray', 'reddish brown', 'bright light yellow', 'bright light orange', 'medium azure', 'dark azure', 'pearl gold',
  'dark blue', 'dark red', 'dark green', 'dark tan', 'dark orange', 'dark purple', 'sand green', 'bright green', 'bright pink', 'medium nougat', 'light nougat',
  'trans-clear', 'black', 'white', 'red', 'blue', 'yellow', 'green', 'orange', 'tan', 'lime', 'purple', 'magenta', 'nougat', 'coral', 'lavender', 'brown'];

export async function loadPDF(bytes) { return pdfjs.getDocument({ data: bytes.slice(0) }).promise; }

async function pageInfo(pdf, i) {
  const page = await pdf.getPage(i + 1);
  const vp = page.getViewport({ scale: 1 });
  const tc = await page.getTextContent();
  // group text items into lines by their baseline
  const items = tc.items.filter((it) => it.str && it.str.trim()).map((it) => {
    const [x, y] = [it.transform[4], it.transform[5]];
    const h = Math.abs(it.transform[3]) || 8;
    return { s: it.str, x: x / vp.width, y: 1 - (y + h) / vp.height, w: it.width / vp.width, h: h / vp.height };
  });
  items.sort((a, b) => a.y - b.y || a.x - b.x);
  const lines = [];
  for (const it of items) {
    const l = lines.find((l) => Math.abs(l.y - it.y) < it.h * 0.4 && Math.abs(it.x - (l.x + l.w)) < 0.05);
    if (l) { l.text += (it.x - (l.x + l.w) > 0.004 ? ' ' : '') + it.s; l.w = Math.max(l.w, it.x + it.w - l.x); l.h = Math.max(l.h, it.h); }
    else lines.push({ text: it.s, x: it.x, y: it.y, w: it.w, h: it.h });
  }
  lines.forEach((l) => { l.text = l.text.replace(/\s+/g, ' ').trim(); });
  // picture detection on a small render
  const scale = 600 / Math.max(vp.width, vp.height);
  const v2 = page.getViewport({ scale });
  const c = document.createElement('canvas'); c.width = Math.round(v2.width); c.height = Math.round(v2.height);
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  await page.render({ canvasContext: ctx, viewport: v2, intent: 'print' }).promise;
  return { lines, items, canvas: c };
}

function pictures(info) {
  const { canvas: c, items } = info; const w = c.width, h = c.height;
  const d = c.getContext('2d').getImageData(0, 0, w, h).data;
  const cell = 4, gw = Math.ceil(w / cell), gh = Math.ceil(h / cell);
  const ink = new Uint8Array(gw * gh);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i] < 232 || d[i + 1] < 232 || d[i + 2] < 232) ink[((y / cell) | 0) * gw + ((x / cell) | 0)] = 1; }
  const white = (px, py) => { px = Math.min(w - 1, Math.max(0, px)); py = Math.min(h - 1, Math.max(0, py)); const i = (py * w + px) * 4; return d[i] > 225 && d[i + 1] > 225 && d[i + 2] > 225; };
  for (const t of items) {   // erase text sitting on paper
    const corners = [[t.x, t.y, -3, -3], [t.x + t.w, t.y, 3, -3], [t.x, t.y + t.h, -3, 3], [t.x + t.w, t.y + t.h, 3, 3]];
    if (corners.filter(([cx, cy, ox, oy]) => white(Math.round(cx * w) + ox, Math.round(cy * h) + oy)).length < 3) continue;
    const x0 = Math.max(0, Math.floor(t.x * gw) - 1), x1 = Math.min(gw - 1, Math.ceil((t.x + t.w) * gw) + 1);
    const y0 = Math.max(0, Math.floor(t.y * gh) - 2), y1 = Math.min(gh - 1, Math.ceil((t.y + t.h) * gh) + 2);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) ink[y * gw + x] = 0;
  }
  const cov = (y) => { let n = 0; for (let x = 0; x < gw; x++) n += ink[y * gw + x]; return n / gw; };
  for (const rows of [[...Array(gh).keys()], [...Array(gh).keys()].reverse()]) {   // header/footer bars
    let y0 = rows[0]; for (const y of rows.slice(0, gh / 12)) if (cov(y) > 0.05) { y0 = y; break; }
    if (cov(y0) <= 0.8) continue;
    for (const y of rows.slice(rows.indexOf(y0))) { if (cov(y) < 0.1) break; for (let x = 0; x < gw; x++) ink[y * gw + x] = 0; }
  }
  const r = 2, grown = new Uint8Array(gw * gh);
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (ink[y * gw + x]) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < gw && ny < gh) grown[ny * gw + nx] = 1; }
  const seen = new Uint8Array(gw * gh), boxes = [];
  for (let s = 0; s < gw * gh; s++) {
    if (!grown[s] || seen[s]) continue;
    const st = [s]; seen[s] = 1; let x0 = gw, y0 = gh, x1 = 0, y1 = 0, n = 0;
    while (st.length) {
      const q = st.pop(), x = q % gw, y = (q / gw) | 0;
      if (ink[q]) { n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue; const k = ny * gw + nx; if (grown[k] && !seen[k]) { seen[k] = 1; st.push(k); } }
    }
    if (!n) continue;
    const b = { x: x0 / gw, y: y0 / gh, w: (x1 - x0 + 1) / gw, h: (y1 - y0 + 1) / gh };
    if (b.w < 0.04 || b.h < 0.04 || b.w * b.h < 0.004) continue;
    if ((y0 === 0 || y1 >= gh - 1) && b.w > 0.85 && b.h < 0.2) continue;
    boxes.push(b);
  }
  const p = 0.008;
  return boxes.sort((a, b) => b.w * b.h - a.w * a.h).map((b) => ({ x: Math.max(0, b.x - p), y: Math.max(0, b.y - p), w: Math.min(1, b.w + 2 * p), h: Math.min(1, b.h + 2 * p) }));
}

const isNoise = (l, title) => { const s = l.toLowerCase(); return NOISE.some((n) => s.includes(n)) || /page \d+ of \d+/.test(s) || /^\d+\s*\/\s*\d+$/.test(s) || (title && s.startsWith(title.toLowerCase()) && s.length < title.length + 25); };
const stripFooter = (l, title) => {
  let t = l;
  if (title && t.toLowerCase().startsWith(title.toLowerCase())) { const m = t.slice(title.length).match(/^\s*[·|-]\s*v[\d.]+\s*/); if (m) t = t.slice(title.length + m[0].length); }
  return t.replace(/\s+\d+\s*\/\s*\d+$/, '').trim();
};
const cleanTitle = (t) => { let s = t.replace(/@\dx/g, '').replace(/\s*[-–:]?\s*(building|build)\s+instructions/i, '').replace(/\.(pdf|io|ldr)$/i, '').replace(/_/g, ' ').trim(); if (s === s.toLowerCase()) s = s.replace(/\b\w/g, (c) => c.toUpperCase()); return s; };
const findColor = (s) => { const low = s.toLowerCase(); for (const c of COLORS) { const i = low.search(new RegExp('\\b' + c.replace('-', '\\-') + '\\b')); if (i >= 0) return { c: s.slice(i, i + c.length).replace(/\b\w/g, (x) => x.toUpperCase()), i }; } return null; };

function inlineParts(text) {
  const out = [];
  const re = /(?<![\w@])(?:#\d+\s+)?(?:x(\d{1,4})|(\d{1,4})\s?x)\s+(.+?)(?=\s+(?:#\d+\s+)?x\d{1,4}\s|\s+#\d+\s+x|$)/g;
  for (const line of text.split('\n')) {
    if (isNoise(line, '')) continue;
    for (const m of line.matchAll(re)) {
      const q = parseInt(m[1] || m[2], 10); let rest = m[3].replace(/\$[\d.,]+/g, '').replace(/\((BL|LD)[^)]*\)/g, '');
      let number = ''; const nm = rest.match(/^\d{3,6}[a-z]{0,2}\d{0,3}\b/); if (nm) { number = nm[0]; rest = rest.slice(nm[0].length); }
      let col = ''; const fc = findColor(rest); if (fc) { col = fc.c; rest = rest.slice(0, fc.i); }
      const name = rest.replace(/^[\s,·–-]+|[\s,·–-]+$/g, '');
      if (name && name.length < 80 && q > 0 && !/^page\b/i.test(name)) out.push({ qty: q, name, color: col, number, pic: null, note: '' });
    }
  }
  return out;
}

function blockParts(lines, page, canvas) {
  const out = [], used = new Set();
  for (let k = 0; k < lines.length; k++) {
    const m = lines[k].text.match(/^(\d{1,4})\s?[x×]$/); if (!m || k + 1 >= lines.length) continue;
    const p = { qty: +m[1], name: lines[k + 1].text, color: '', number: '', pic: null, note: '' };
    let j = k + 2;
    if (j < lines.length && findColor(lines[j].text) && lines[j].text.length < 40) p.color = lines[j++].text;
    if (j < lines.length && /^#?\d{3,6}[a-z]{0,2}$/.test(lines[j].text)) p.number = lines[j++].text.replace('#', '');
    if (j < lines.length && /not lego|^metal/i.test(lines[j].text)) p.note = lines[j++].text;
    for (let u = k; u < j; u++) used.add(u);
    const q = lines[k], bottom = lines[j - 1].y + lines[j - 1].h, h = Math.max(bottom - q.y, 0.05);
    const area = { x: Math.max(0, q.x - 0.2), y: Math.max(0, q.y - h * 0.35), w: Math.min(q.x, 0.2) - 0.004, h: h * 1.7 };
    if (area.w > 0.02) { const t = trimStrict(canvas, area); if (t) p.pic = { kind: 'page', page, box: t }; }
    out.push(p); k = j - 1;
  }
  return { parts: out, used };
}

function trimStrict(c, a) {
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data;
  const x0 = Math.floor(a.x * w) + 2, x1 = Math.min(w, Math.floor((a.x + a.w) * w)) - 2, y0 = Math.floor(a.y * h) + 2, y1 = Math.min(h, Math.floor((a.y + a.h) * h)) - 2;
  let mx = w, my = h, Mx = -1, My = -1, n = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * w + x) * 4; if ((d[i] + d[i + 1] + d[i + 2]) / 3 < 205) { n++; mx = Math.min(mx, x); Mx = Math.max(Mx, x); my = Math.min(my, y); My = Math.max(My, y); } }
  if (n < 12 || Mx - mx < 3 || My - my < 3) return null;
  return { x: mx / w - 0.004, y: my / h - 0.004, w: (Mx - mx) / w + 0.008, h: (My - my) / h + 0.008 };
}

export async function docFromPDF(bytes, fileName, progress = () => {}) {
  const pdf = await loadPDF(bytes);
  const d = newDoc();
  const infos = [];
  for (let i = 0; i < pdf.numPages; i++) { progress(`Reading page ${i + 1} of ${pdf.numPages}…`); infos.push(await pageInfo(pdf, i)); }
  const first = infos[0].lines.map((l) => l.text);
  const rawTitle = first.find((l) => !isNoise(l, '') && l.length > 2) || fileName;
  d.title = cleanTitle(rawTitle) || cleanTitle(fileName);
  const vm = fileName.match(/v(\d+(\.\d+)?)/i); if (vm) d.version = vm[1].includes('.') ? vm[1] : vm[1] + '.0';
  const SPEC = ['size', 'dimensions', 'footprint', 'height', 'width', 'style', 'backing', 'base', 'colours', 'colors', 'difficulty', 'age', 'ages', 'build time', 'holds', 'capacity'];
  for (const l of first) { const low = l.toLowerCase(); const k = SPEC.find((k) => low.startsWith(k + ' ') || low.startsWith(k + ':')); if (k) { const v = l.slice(k.length).replace(/^[\s:]+/, ''); if (v && v.length < 80 && /\d/.test(v) && !SPEC.some((o) => o !== k && v.toLowerCase().startsWith(o + ' '))) d.specs.push({ label: k[0].toUpperCase() + k.slice(1), value: v }); } }
  let cur = '';
  for (const l of first.slice(1)) { if (isNoise(l, d.title)) continue; const sentence = l.length > 45 || (l.endsWith('.') && l.includes(' ')); if (!sentence) { if (cur) { d.about.push(cur); cur = ''; } continue; } cur += (cur ? ' ' : '') + l; if (l.endsWith('.') && l.length < 55) { d.about.push(cur); cur = ''; } }
  if (cur) d.about.push(cur);
  d.about = d.about.filter((p) => p.length > 40);
  const stepRe = /^\s*step\s+(\d+)\s*[:.\-–]?\s*(.*)$/i;
  const anyStepWords = infos.some((inf) => inf.lines.some((l) => stepRe.test(l.text)));
  let partsList = [], counter = 0;
  for (let i = 0; i < infos.length; i++) {
    const inf = infos[i];
    const lines = inf.lines.map((l) => ({ ...l, text: stripFooter(l.text, rawTitle) })).filter((l) => l.text && !isNoise(l.text, d.title));
    const ls = lines.map((l) => l.text);
    const pics = pictures(inf);
    if (i === 0 && infos.length > 2) { if (pics[0]) d.hero = { kind: 'page', page: 0, box: pics[0] }; continue; }
    const block = blockParts(lines, i, inf.canvas);
    if (/parts list|bill of materials|inventory|pieces list|part list/i.test(ls.slice(0, 2).join(' '))) {
      partsList.push(...(block.parts.length ? block.parts : inlineParts(ls.join('\n')))); continue;
    }
    let number = null, title = '', hIdx = -1;
    const si = ls.findIndex((l) => stepRe.test(l));
    if (si >= 0) { const m = ls[si].match(stepRe); number = +m[1]; title = m[2]; hIdx = si; }
    else if (!anyStepWords) {
      for (let k = 0; k < Math.min(3, ls.length); k++) {
        const m = ls[k].match(/^(\d{1,3})\s*([A-Za-z].{0,60})$/);
        if (m && !/^[x×]\b/.test(m[2])) { number = +m[1]; title = m[2].trim(); hIdx = k; break; }
        if (/^\d{1,3}$/.test(ls[k])) { number = +ls[k]; title = ls[k + 1] && !/^\d+\s?[x×]$/.test(ls[k + 1]) && ls[k + 1].length < 50 ? ls[k + 1] : ''; hIdx = k; break; }
      }
    }
    const cardBoxes = [...[...block.used].map((u) => lines[u]), ...block.parts.filter((p) => p.pic).map((p) => p.pic.box)];
    const ov = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    const imgs = pics.filter((p) => !cardBoxes.some((c) => ov(c, p)));
    if (number == null && (anyStepWords || counter > 0) && (imgs.length || ls.length) && (anyStepWords || !block.parts.length)) {
      d.infoPages.push({ heading: ls[0] || 'Notes', subtitle: ls.slice(1).find((l) => l.length > 20) || '', text: '', pic: imgs[0] ? { kind: 'page', page: i, box: imgs[0] } : null, afterStep: counter, sourcePage: i });
      continue;
    }
    if (!imgs.length && ls.length < 3) continue;
    counter++;
    const step = { number: number ?? counter, title, text: '', parts: block.parts, pic: imgs[0] ? { kind: 'page', page: i, box: imgs[0] } : { kind: 'page', page: i, box: { x: 0, y: 0, w: 1, h: 1 } }, callouts: [], badge: '', sourcePage: i };
    counter = step.number;
    const desc = [];
    const pi = ls.findIndex((l) => /^parts for|^parts needed|^you need/i.test(l));
    ls.forEach((l, k) => { if ((pi >= 0 && k >= pi) || k === hIdx || block.used.has(k) || (k === hIdx + 1 && l === title) || /^[\d\s]+$/.test(l) || l.length < 4) return; desc.push(l); });
    let t = desc.slice(0, 6).join(' '); if (t.length > 320) t = t.slice(0, 320) + '…'; if (t && !/[.!?…]$/.test(t)) t += '.';
    step.text = t;
    if (!step.parts.length && pi >= 0) step.parts = inlineParts(ls.slice(pi + 1).join('\n'));
    if (imgs[1] && imgs[1].w * imgs[1].h > imgs[0].w * imgs[0].h * 0.03) step.callouts.push({ pic: { kind: 'page', page: i, box: imgs[1] }, caption: 'Where this goes' });
    d.steps.push(step);
  }
  if (!d.hero) d.hero = d.steps[d.steps.length - 1]?.pic || null;
  if (partsList.length) d.parts = partsList;
  else { const m = new Map(); for (const s of d.steps) for (const p of s.parts) { const k = `${p.name}|${p.color}|${p.number}`; if (m.has(k)) m.get(k).qty += p.qty; else m.set(k, { ...p }); } d.parts = [...m.values()]; }
  const extra = /spring|magnet|screw|battery|string|elastic|not lego/i;
  d.extraParts = d.parts.filter((p) => extra.test(p.name + ' ' + p.note)); d.parts = d.parts.filter((p) => !extra.test(p.name + ' ' + p.note));
  if (!d.steps.length) for (let i = 0; i < infos.length; i++) d.steps.push({ number: i + 1, title: '', text: '', parts: [], pic: { kind: 'page', page: i, box: { x: 0, y: 0, w: 1, h: 1 } }, callouts: [], badge: '', sourcePage: i });
  return d;
}

/** A page picture as a PNG data URL for previews / AI. */
export async function pagePNG(bytes, i, longest = 1600) {
  const pdf = await loadPDF(bytes); const page = await pdf.getPage(i + 1);
  const vp = page.getViewport({ scale: 1 }); const v = page.getViewport({ scale: longest / Math.max(vp.width, vp.height) });
  const c = document.createElement('canvas'); c.width = v.width; c.height = v.height;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  await page.render({ canvasContext: x, viewport: v, intent: 'print' }).promise;
  return c;
}
