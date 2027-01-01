// The Rebrickable upload pack (same shape as the Mac app and the hand-made Rebrickable/v1 folders):
// plain instructions PDF, Rebrickable CSV, BrickLink wanted list, 5:4 picture, README, model copy.
import { colorBanner, colorHeading, colorLabel, ideaRGB, isIdea } from './guide.js?v=20270101142724';
import { pieceCount } from './guide.js?v=20270101142724';
import { aboutBlocks, creditCovers, creditLine, linkText, linkURL, linkWords, printedURL, shownAbout, skillLine, timeLine } from './about.js?v=20270101142724';
import { drawQR, linkSpot } from './qr.js?v=20270101142724';
import { stepPages, cellBoxes, firstLines } from './steplayout.js?v=20270101142724';
import { embedPicture } from './pdfpics.js?v=20270101142724';
import { sizeTips, swapLine } from './swaps.js?v=20270101142724';
import { kidPages, renderKidPDF } from './kid.js?v=20270101142724';

const { PDFDocument, StandardFonts, rgb } = window.PDFLib;
const W = 792, H = 612;
const RED = rgb(0.75, 0.16, 0.2), INK = rgb(0.12, 0.12, 0.12), MUTED = rgb(0.42, 0.42, 0.42), LINE = rgb(0.85, 0.85, 0.85);

export const slug = (t) => (t.toLowerCase().match(/[a-z0-9]+/g) || ['build']).join('-');
export const major = (v) => (String(v).split('.')[0] || '1');
// Helvetica (built into PDFs) only knows Latin-1-ish characters
const safe = (s) => String(s ?? '').replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/[^\x20-\x7E\xA0-\xFF·×]/g, '');

export function totalPages(d) {
  if (d.kid) return kidPages(d);
  const all = [...d.parts, ...d.extraParts];
  const steps = stepPages(d);
  return 1 + (d.includeParts && all.length ? Math.ceil(all.length / 15) : 0) + d.infoPages.length + steps.length + (d.includeFinished && !steps.some((p) => p.finished) ? 1 : 0);
}

export async function renderRebrickablePDF(d, pics, srcBytes) {
  if (d.kid) return renderKidPDF(d, pics, srcBytes, { safe, font: (p) => p.embedFont(StandardFonts.HelveticaBold) });
  const pdf = await PDFDocument.create();
  const F = await pdf.embedFont(StandardFonts.Helvetica), B = await pdf.embedFont(StandardFonts.HelveticaBold);
  const src = srcBytes ? await PDFDocument.load(srcBytes) : null;
  const cache = new Map();
  const total = totalPages(d), mj = major(d.version);
  let page = null, n = 0;
  const Y = (y, h = 0) => H - y - h;
  const wrap = (s, f, size, w) => { const out = []; let line = ''; for (const word of safe(s).split(/\s+/)) { const t = line ? line + ' ' + word : word; if (f.widthOfTextAtSize(t, size) > w && line) { out.push(line); line = word; } else line = t; } out.push(line); return out; };
  const text = (s, x, y, w, f, size, c, { right = false, gap = 2, max = 99 } = {}) => {
    if (!s) return 0; const lines = wrap(s, f, size, w).slice(0, max); const lh = size * 1.2 + gap;
    lines.forEach((l, i) => page.drawText(l, { x: right ? x + w - f.widthOfTextAtSize(l, size) : x, y: Y(y + size * 0.9 + i * lh), size, font: f, color: c }));
    return lines.length * lh;
  };
  const dot = (p, x, y, r = 3.25) => page.drawCircle({ x, y: Y(y), size: r, color: rgb(...ideaRGB(p)), borderColor: MUTED, borderWidth: 0.5 });
  /** The colour line of a part. In a one-colour guide: a dot and "Try Red". */
  const colorText = (p, x, y, w, size) => { if (!p.color) return 0; const i = isIdea(d, p) ? 9 : 0; if (i) dot(p, x + 3, y + size * 0.62, 2.75); return text(colorLabel(d, p), x + i, y, w - i, F, size, MUTED); };
  const box = (x, y, w, h, r, stroke = LINE) => page.drawSvgPath(`M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`, { x: 0, y: H, borderColor: stroke, borderWidth: 0.8 });
  const pic = async (p, x, y, w, h, maxScale = 6) => {
    if (!p) return;
    if (p.kind === 'img') {
      let im = cache.get(p.id); if (!im) { const by = await pics.png(p.id); if (!by) return; im = await embedPicture(pdf, by); cache.set(p.id, im); }
      const s = Math.min(w / im.width, h / im.height, maxScale); const iw = im.width * s, ih = im.height * s;
      page.drawImage(im, { x: x + (w - iw) / 2, y: Y(y + (h - ih) / 2, ih), width: iw, height: ih });
    } else if (p.kind === 'page' && src) {
      const sp = src.getPage(p.page); const { width: pw, height: ph } = sp.getSize();
      const ep = await pdf.embedPage(sp, { left: p.box.x * pw, right: (p.box.x + p.box.w) * pw, top: (1 - p.box.y) * ph, bottom: (1 - p.box.y - p.box.h) * ph });
      const s = Math.min(w / ep.width, h / ep.height, maxScale); const iw = ep.width * s, ih = ep.height * s;
      page.drawPage(ep, { x: x + (w - iw) / 2, y: Y(y + (h - ih) / 2, ih), width: iw, height: ih });
    }
  };
  const begin = () => { page = pdf.addPage([W, H]); n++; };
  const end = () => { text(`${d.title}  ·  v${mj}`, 28, 588, 400, F, 7, MUTED); text(`${n} / ${total}`, 556, 588, 210, F, 7, MUTED, { right: true }); };
  const notGold = (p) => !/outlined in gold/i.test(p);

  const note = colorBanner(d), WHITE = rgb(1, 1, 1);
  const mid = (s, x, y, w, f, size) => text(s, x + (w - f.widthOfTextAtSize(s, size)) / 2, y, w, f, size, WHITE);
  // cover
  begin(); page.drawRectangle({ x: 0, y: H - 7, width: W, height: 7, color: RED });
  let y = 40; y += text(d.title, 40, y, 470, B, 29, INK) + 2;
  y += text(`Building instructions  ·  version ${mj}`, 40, y, 400, F, 11, MUTED) + 8;
  for (const line of creditCovers(d).slice(0, 7)) { const h = text(line, 40, y, 250, B, 12, INK), to = printedURL(d, line); if (to) linkSpot(pdf, page, to, 40, y, 250, h); y += h + 4; } // who it is by, under the title
  for (const s of [skillLine(d), timeLine(d)].filter(Boolean)) y += text(s, 40, y, 250, B, 12, RED) + 4;
  y = Math.max(140, y + 14);
  for (const [l, v] of [['Pieces', String(pieceCount(d))], ...(d.specs || []).filter((s) => !/piece/i.test(s.label)).map((s) => [s.label, s.value])].slice(0, 8)) {
    text(l, 40, y, 80, B, 9, INK); y += Math.max(19, text(v, 112, y, 200, F, 9, INK) + 6);
  }
  y += 14;
  for (const b of aboutBlocks(d).filter((x) => notGold(x.text))) { const p = b.text; if (b.heading) { y += text(p, 40, y + 6, 270, B, 9, INK) + 12; continue; } y += text(p, 40, y, 270, F, 8.5, INK, { gap: 3 }) + 9; if (y > (note ? 500 : 560)) break; }
  await pic(d.hero, 300, 70, 460, note ? 432 : 500);
  if (note) { page.drawRectangle({ x: 0, y: Y(514, 66), width: W, height: 66, color: RED }); mid(colorHeading(d), 40, 521, 712, B, 29); mid(note, 40, 556, 712, F, 12.5); }
  end();

  // parts
  const all = [...d.parts, ...d.extraParts];
  if (d.includeParts && all.length) for (let i = 0; i < all.length; i += 15) {
    begin(); text(i ? 'Parts list (continued)' : 'Parts list', 40, 34, 500, B, 18, INK); text(`${pieceCount(d)} pieces  ·  BrickLink part numbers`, 40, 58, 330, F, 8.5, MUTED);
    if (note) {
      page.drawSvgPath('M 388 26 L 740 26 Q 748 26 748 34 L 748 72 Q 748 80 740 80 L 388 80 Q 380 80 380 72 L 380 34 Q 380 26 388 26 Z', { x: 0, y: H, color: RED });
      mid(colorHeading(d), 390, 33, 348, B, 20); mid(note, 390, 58, 348, F, 9.5);
    }
    for (const [k, p] of all.slice(i, i + 15).entries()) {
      const x = 40 + (k % 3) * 240, yy = 94 + Math.floor(k / 3) * 92;
      box(x, yy, 228, 80, 8); await pic(p.pic, x + 8, yy + 8, 82, 64, 3);
      if (d.partTicks) box(x + 204, yy + 9, 15, 15, 3, INK);
      let ty = yy + 13;
      ty += text(`${p.qty}x`, x + 100, ty, 120, B, 12, INK) + 2;
      ty += text(p.name, x + 100, ty, 122, F, 7, INK, { max: 2 }) + 1;
      ty += colorText(p, x + 100, ty, 122, 7);
      const num = p.blNumber || p.number; if (num) ty += text('#' + num, x + 100, ty, 122, F, 7, MUTED);
      text(swapLine(d, p), x + 100, ty, 124, F, 6.6, INK, { max: 1 });
    }
    end();
  }
  const info = async (p) => { begin(); text(p.heading || 'Notes', 40, 34, 600, B, 20, INK); text(p.subtitle, 40, 60, 700, F, 9, MUTED); if (!p.text) await pic(p.pic, 40, 90, 712, 480); else { text(p.text, 40, 94, p.pic ? 260 : 600, F, 9, INK, { gap: 3 }); await pic(p.pic, 320, 90, 432, 480); } end(); };
  for (const p of d.infoPages.filter((x) => x.afterStep <= 0)) await info(p);
  d.stepPages = {};
  const singleStep = async (s) => {
    text(String(s.number), 36, 26, 200, B, 40, INK);
    text(s.title, 36 + B.widthOfTextAtSize(String(s.number), 40) + 8, 40, 400, F, 12, MUTED);
    y = 90;
    if (s.parts.length) {
      const list = s.parts.slice(0, 8), rh = 56, h = list.length * rh + 12; box(32, y, 196, h, 10);
      for (const [k, p] of list.entries()) {
        const ry = y + 8 + k * rh; await pic(p.pic, 40, ry + 2, 70, rh - 8, 3);
        let ty = ry + 8; ty += text(`${p.qty}x`, 118, ty, 100, B, 11, INK) + 1; ty += text(p.name, 118, ty, 104, F, 6.6, INK, { max: 2 }); colorText(p, 118, ty, 104, 6.6);
      }
      y += h + 14;
    }
    if (s.text) y += text(s.text, 36, y, 196, F, 8.4, INK, { gap: 3 }) + 12;
    for (const [head, list] of [['CHANGED', d.showChanges !== false ? s.changes || [] : []], ['SIZE TIP', sizeTips(d, s)]]) if (list.length) {   // a fix accepted from the build check
      const notes = list.slice(0, 3); const lines = notes.reduce((k, t) => k + wrap(t, F, 7.4, 176).length, 0);
      const h = 20 + lines * 10 + (notes.length - 1) * 4; box(32, y, 196, h, 6);
      text(head, 42, y + 6, 160, B, 7, RED); let ny = y + 17;
      for (const t of notes) ny += text(t, 42, ny, 176, F, 7.4, INK) + 4;
      y += h + 12;
    }
    const co = (s.callouts || [])[0];
    if (co && y < 420) { if (co.caption) text(co.caption, 36, 432, 196, F, 7, MUTED); box(32, 446, 196, 128, 8); await pic(co.pic, 40, 454, 180, 112, 4); }
    await pic(s.pic, 250, 70, 506, 500);
  };
  // one step in a slot of a multi-step page (several a page is the default: Settings → Steps per page)
  const tile = async (s, b) => {
    const wide = b.w > 600, small = b.h < 300 && !wide, slim = small && b.w < 240, pad = 12, iw = wide ? 230 : b.w - 2 * pad; // a wide slot has its picture beside the words
    box(b.x, b.y, b.w, b.h, 8);
    const ns = small ? 24 : 30;
    text(String(s.number), b.x + pad, b.y + 10, 80, B, ns, INK);
    const nw = B.widthOfTextAtSize(String(s.number), ns) + 8;
    // short slots: up to 4 kinds of parts sit on the number row, which leaves the picture much bigger
    const inline = small && s.parts.length > 0 && s.parts.length * 50 <= iw - nw - (slim ? 40 : 96);
    text(s.title, b.x + pad + nw, b.y + 10 + ns * 0.35, iw - nw - (inline ? s.parts.length * 50 + 8 : 0), F, 9, MUTED, { max: 2 });
    let y = b.y + 18 + ns;
    if (s.parts.length) {
      const cw = 50, per = inline ? s.parts.length : Math.max(1, Math.floor(iw / cw)), rows = small ? 1 : 2;
      const px = inline ? b.x + b.w - pad - s.parts.length * cw : b.x + pad; if (inline) y = b.y + 9;
      const shown = s.parts.slice(0, per * rows - (s.parts.length > per * rows ? 1 : 0));
      for (const [k, p] of shown.entries()) {
        const cx = px + (k % per) * cw, cy = y + Math.floor(k / per) * 44;
        await pic(p.pic, cx + 2, cy, cw - 6, 28, 3); if (isIdea(d, p)) dot(p, cx + 9, cy + 35.5);
        const q = `${p.qty}x`; text(q, cx + (cw - 2 - B.widthOfTextAtSize(q, 8)) / 2, cy + 30, cw, B, 8, INK);
      }
      const more = s.parts.length - shown.length;
      if (more) { const k = shown.length; text(`+${more} more`, b.x + pad + (k % per) * cw + 4, y + Math.floor(k / per) * 44 + 12, cw, F, 7, MUTED); }
      y += Math.ceil((shown.length + (more ? 1 : 0)) / per) * 44 + 4;
      if (!inline) { page.drawLine({ start: { x: b.x + pad, y: Y(y) }, end: { x: b.x + pad + iw, y: Y(y) }, thickness: 0.6, color: LINE }); y += 6; }
    }
    const tl = s.text ? firstLines(wrap(s.text, F, 7.6, iw), slim ? 3 : small ? 2 : wide ? 5 : 4) : [];
    const notes = [...(d.showChanges !== false ? (s.changes || []).slice(0, 2).map((t) => 'CHANGED: ' + t) : []), ...sizeTips(d, s).slice(0, 2).map((t) => 'SIZE TIP: ' + t)];
    const nl = notes.map((t) => firstLines(wrap(t, F, 7, iw), 2));
    const textH = tl.length * 11.1 + nl.reduce((k, l) => k + l.length * 10.4, 0) + (s.badge ? 12 : 0);
    const bottom = b.y + b.h - pad;
    if (wide) await pic(s.pic, b.x + iw + 28, b.y + 12, b.w - iw - 40, b.h - 24);
    else await pic(s.pic, b.x + pad, y, iw, Math.max(40, bottom - textH - y - (textH ? 6 : 0)));
    let ty = wide ? Math.min(y, bottom - textH) : bottom - textH;
    if (s.badge) ty += text(s.badge, b.x + pad, ty, iw, B, 7, INK, { max: 1 });
    for (const l of tl) ty += text(l, b.x + pad, ty, iw, F, 7.6, INK, { max: 1 });
    for (const l of nl) for (const x of l) ty += text(x, b.x + pad, ty, iw, F, 7, RED, { max: 1 });
  };
  const finishedTile = async (b) => {   // Finished in the free slot after the last step
    box(b.x, b.y, b.w, b.h, 8);
    const url = linkURL(d), wide = b.w > 600, q = !url ? 0 : wide ? Math.min(96, b.h - 120) : Math.max(44, Math.min(76, b.h * 0.28, (b.w - 24) * 0.42));
    const tw = wide ? 230 : url ? b.w - 36 - q : b.w - 24; // in a narrow slot the code sits at the top right, beside the words
    text('Finished', b.x + 12, b.y + 12, tw, B, tw < 84 ? 13 : 18, INK);
    const th = text(d.finishedTagline || 'Nice work.', b.x + 12, b.y + 36, tw, F, 9, MUTED, { max: 2 });
    let top = 44 + th;
    if (url) {
      if (wide) drawQR(pdf, page, url, b.x + 12, b.y + top + 6, q, INK); else drawQR(pdf, page, url, b.x + b.w - 12 - q, b.y + 12, q, INK);
      top += text(linkWords(d), b.x + 12, b.y + (wide ? top + q + 14 : top - 4), tw, B, 8, INK, { max: 2 });
      top = Math.max(top, q + 22);
    }
    if (b.w > 600) await pic(d.hero, b.x + 258, b.y + 12, b.w - 270, b.h - 24);
    else await pic(d.hero, b.x + 12, b.y + top, b.w - 24, b.h - 12 - top);
  };
  const layout = stepPages(d);
  for (const pg of layout) {
    begin();
    for (const i of pg.steps) if (d.steps[i].modelStep) d.stepPages[d.steps[i].modelStep] = n;
    if (pg.cells === 1) await singleStep(d.steps[pg.steps[0]]);
    else { const boxes = cellBoxes(pg.cells, 30, 574, pg); for (const [k, i] of pg.steps.entries()) await tile(d.steps[i], boxes[k]); if (pg.finished) await finishedTile(boxes[pg.steps.length]); }
    end();
    const lastNo = d.steps[pg.steps[pg.steps.length - 1]].number;
    for (const p of d.infoPages.filter((x) => x.afterStep === lastNo)) await info(p);
  }
  const last = d.steps.length ? d.steps[d.steps.length - 1].number : 0;
  for (const p of d.infoPages.filter((x) => x.afterStep > last)) await info(p);
  if (d.includeFinished && !layout.some((p) => p.finished)) { begin(); text('Finished', 40, 34, 500, B, 20, INK); text(d.finishedTagline || 'Nice work.', 40, 60, 700, F, 9, MUTED); await pic(d.hero, 40, 90, linkURL(d) ? 576 : 712, 480);
    if (linkURL(d)) {
      const center = (s, y, f, size, c) => text(s, 626 + Math.max(0, (140 - f.widthOfTextAtSize(s, size)) / 2), y, 140, f, size, c, { max: 2 });
      drawQR(pdf, page, linkURL(d), 640, 400, 112, INK);
      const th = center(linkWords(d), 522, B, 10, INK);
      if (linkText(d).length <= 36) center(linkText(d), 525 + th, F, 6.6, MUTED);
    }
    end(); }
  return pdf.save();
}

/** Builds the whole pack as a zip (Blob). */
export async function rebrickablePack(d, pics, srcBytes, modelFile) {
  const zip = new JSZip(); const base = `${slug(d.title)}-v${major(d.version)}`; const files = [];
  zip.file(`${base}-instructions.pdf`, await renderRebrickablePDF(d, pics, srcBytes));
  files.push([`${base}-instructions.pdf`, `${totalPages(d)}-page illustrated build guide`]);
  if (modelFile) {
    const ext = modelFile.name.split('.').pop().toLowerCase();
    zip.file(`${base}.${ext}`, await modelFile.arrayBuffer());
    files.push([`${base}.${ext}`, ext === 'io' ? 'BrickLink Studio model' : 'LDraw model with build steps']);
  }
  const lego = [...d.parts, ...d.extraParts].filter((p) => !/not lego/i.test(p.note || '')).sort((a, b) => b.qty - a.qty);
  if (lego.length) {
    zip.file(`${base}-parts-rebrickable.csv`, 'Part,Color,Quantity\n' + lego.map((p) => `${p.number},${p.ldrawColor ?? ''},${p.qty}`).join('\n') + '\n');
    files.push([`${base}-parts-rebrickable.csv`, 'Parts list (Part, Color, Quantity; Rebrickable colour IDs)']);
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    zip.file(`${base}-parts-bricklink.xml`, '<INVENTORY>\n' + lego.map((p) => `  <ITEM><ITEMTYPE>P</ITEMTYPE><ITEMID>${esc(p.blNumber || p.number)}</ITEMID>${p.blColor != null ? `<COLOR>${p.blColor}</COLOR>` : ''}<MINQTY>${p.qty}</MINQTY><CONDITION>N</CONDITION></ITEM>`).join('\n') + '\n</INVENTORY>\n');
    files.push([`${base}-parts-bricklink.xml`, 'Same list as a BrickLink wanted list (all New)']);
  }
  if (d.hero?.kind === 'img') {
    const src = pics.map.get(d.hero.id)?.canvas;
    if (src) {
      const c = document.createElement('canvas'); c.width = 1350; c.height = 1080; const x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, 1350, 1080);
      const s = Math.min(1230 / src.width, 960 / src.height); x.drawImage(src, (1350 - src.width * s) / 2, (1080 - src.height * s) / 2, src.width * s, src.height * s);
      zip.file(`${base}-screenshot-5x4.png`, await new Promise((r) => c.toBlob(r, 'image/png')));
      files.push([`${base}-screenshot-5x4.png`, 'Main image (1350 x 1080, 5:4)']);
    }
  }
  const pieces = pieceCount(d), desc = shownAbout(d).filter((p) => !/outlined in gold/i.test(p)).join(' ');
  const stop = new Set(['the', 'a', 'an', 'of', 'and', 'with', 'for', 'cbs']);
  const tags = [...new Set([...(d.title.toLowerCase().match(/[a-z0-9]+/g) || []).filter((t) => t.length > 2 && !stop.has(t)), ...(d.series ? [d.series.toLowerCase()] : []), 'moc'])];
  const wdt = Math.max(...files.map((f) => f[0].length)) + 3;
  zip.file('README.txt', `${d.title} - v${major(d.version)}\n\nSuggested title: ${d.title}\nPieces: ${pieces}\n${creditLine(d) ? `Credits: ${creditLine(d)}\n` : ''}${skillLine(d) ? `${skillLine(d)}\n` : ''}${timeLine(d) ? `${timeLine(d)}\n` : ''}${linkURL(d) ? `Link: ${linkURL(d)}\n` : ''}\nSuggested description:\n${desc || `${d.title}, built from ${pieces} pieces in ${d.steps.length} steps.`}\n\nSuggested tags: ${tags.join(', ')}\n\nFiles\n` +
    files.map(([n, t]) => `- ${n.padEnd(wdt)}${t}`).join('\n') + '\n\nLEGO(R) is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this model.\n');
  return { blob: await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }), name: `${base}-rebrickable.zip` };
}

/** The CBS package: CBS guide + parts CSV + BrickLink list + 1600 x 1400 picture + model, like the design folders. */
export async function cbsPackage(d, pics, cbsPdfBytes, modelFile, guideName) {
  const zip = new JSZip(); let sl = slug(d.title); if (sl.startsWith('cbs-')) sl = sl.slice(4);
  const base = `cbs-${sl}-v${major(d.version)}`;
  zip.file(guideName, cbsPdfBytes);
  const lego = [...d.parts, ...d.extraParts].filter((p) => !/not lego/i.test(p.note || '')).sort((a, b) => b.qty - a.qty);
  if (lego.length) {
    const q = (s) => (/[",]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s ?? ''));
    zip.file(`${base}-parts.csv`, 'BrickLink ID,Part,Color,BrickLink color ID,Qty\n' + lego.map((p) => [p.blNumber || p.number, p.name, p.color, p.blColor ?? '', p.qty].map(q).join(',')).join('\n') + '\n');
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    zip.file(`${base}-bricklink.xml`, '<INVENTORY>\n' + lego.map((p) => `  <ITEM><ITEMTYPE>P</ITEMTYPE><ITEMID>${esc(p.blNumber || p.number)}</ITEMID>${p.blColor != null ? `<COLOR>${p.blColor}</COLOR>` : ''}<MINQTY>${p.qty}</MINQTY><CONDITION>N</CONDITION></ITEM>`).join('\n') + '\n</INVENTORY>\n');
  }
  const src = d.hero?.kind === 'img' ? pics.map.get(d.hero.id)?.canvas : null;
  if (src) {
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1400; const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, 1600, 1400);
    const s = Math.min(1480 / src.width, 1280 / src.height); x.drawImage(src, (1600 - src.width * s) / 2, (1400 - src.height * s) / 2, src.width * s, src.height * s);
    zip.file(`${base}-screenshot.png`, await new Promise((r) => c.toBlob(r, 'image/png')));
  }
  if (modelFile) zip.file(`${base}.${modelFile.name.split('.').pop().toLowerCase()}`, await modelFile.arrayBuffer());
  return { blob: await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }), name: `${base}-cbs-package.zip` };
}
