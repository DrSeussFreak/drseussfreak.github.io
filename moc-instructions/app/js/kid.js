// The kid-friendly guide: steps of a few pieces, one a page or a few side by side, big pictures, very short sentences, a star to colour in.
// The same pages are drawn by Sources/KidGuide.swift on the Mac.
import { kidWords, swapLine } from './swaps.js?v=20270101141514';
import { colorBanner, colorHeading, colorLabel, ideaRGB, isIdea } from './guide.js?v=20270101141514';
import { embedPicture } from './pdfpics.js?v=20270101141514';
import { creditLine, creditSpecs, linkURL, linkWords, noteParas, skillLine, timeLine } from './about.js?v=20270101141514';
import { drawQR } from './qr.js?v=20270101141514';
import { kidGroups } from './steplayout.js?v=20270101141514';
import { stampPages } from './edition.js?v=20270101141514';
const { PDFDocument, rgb } = window.PDFLib;

const W = 792, H = 612, PARTS = 12;
const hex = (v) => rgb(((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255);
const tint = (v) => rgb(...[16, 8, 0].map((s) => 1 - (1 - ((v >> s) & 255) / 255) * 0.13));
const COLORS = [0xD9362B, 0xE8801A, 0x2F9146, 0x2675C2, 0x7C4DB5]; // red, orange, green, blue, purple
const YELLOW = hex(0xFFD23F), INK = hex(0x1B2130), MUTED = hex(0x6A7280), LINE = hex(0xD5DAE1), WHITE = rgb(1, 1, 1);

const NAMED = { black: 0x1B2A34, white: 0xF4F4F4, red: 0xC91A09, blue: 0x0055BF, yellow: 0xF2CD37, green: 0x237841, orange: 0xFE8A18, tan: 0xE4CD9E, brown: 0x582A12, purple: 0x81007B, pink: 0xE4ADC8,
  'light bluish gray': 0xA0A5A9, 'dark bluish gray': 0x6C6E68, 'dark blue': 0x0A3463, 'dark red': 0x720E0F, 'pearl gold': 0xAA7F2E };
const named = (s) => { const k = String(s || '').toLowerCase(); return hex(NAMED[k] ?? Object.entries(NAMED).sort((a, b) => b[0].length - a[0].length).find(([n]) => k.includes(n))?.[1] ?? 0xC9CED4); };

export function kidPages(d) {
  const all = d.parts.length + d.extraParts.length;
  return 1 + (d.includeAbout ? 1 : 0) + (d.includeAbout && noteParas(d).length ? 1 : 0) + (d.includeParts ? Math.ceil(all / PARTS) : 0) + d.infoPages.length + kidGroups(d).length + (d.includeFinished ? 1 : 0);
}

/** theme.font(pdf) embeds the lettering; theme.logo (picture bytes) goes on the cover, theme.smallPrint on the last page. */
export async function renderKidPDF(d, pics, srcBytes, theme) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`${d.title} - Kid-friendly instructions`);
  const F = await theme.font(pdf), logo = theme.logo ? await embedPicture(pdf, theme.logo) : null, up = theme.scale || 1;
  const src = srcBytes ? await PDFDocument.load(srcBytes) : null, cache = new Map();
  let page = null, n = 0;
  const safe = theme.safe || ((s) => String(s ?? ''));
  const width = (s, z) => F.widthOfTextAtSize(s, z);
  const wrap = (s, z, w) => safe(s).split('\n').flatMap((para) => {
    const out = []; let l = '';
    for (const word of para.split(/\s+/)) { const t = l ? l + ' ' + word : word; if (l && width(t, z) > w) { out.push(l); l = word; } else l = t; }
    return [...out, l];
  });
  const text = (s, x, y, w, size, c = INK, { center = false, gap = 2, maxH = 1000 } = {}) => {
    if (!s) return 0;
    const z = size * up, lh = size * 1.2 + gap; let lines = wrap(s, z, w); const most = Math.max(1, Math.floor((maxH + gap + 1) / lh));
    if (lines.length > most) { lines = lines.slice(0, most); lines[most - 1] = lines[most - 1].replace(/[\s.,]*$/, '') + '...'; }
    lines.forEach((l, i) => page.drawText(l, { x: center ? x + (w - width(l, z)) / 2 : x, y: H - y - size * 0.92 - i * lh, size: z, font: F, color: c }));
    return lines.length * lh;
  };
  const title = (s, x, y, w, size, c = INK, center = true) => { // one line, as big as fits
    let z = size; while (z > 16 && width(safe(s), z * up) > w - 4) z--;
    text(s, x, y + (size - z) / 2, w, z, c, { center, maxH: z * 1.4 });
  };
  const box = (x, y, w, h, r, fill, stroke, lw = 2) => {
    const o = { x: 0, y: H }; if (fill) o.color = fill; if (stroke) { o.borderColor = stroke; o.borderWidth = lw; }
    page.drawSvgPath(`M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`, o);
  };
  const circle = (x, y, r, c, stroke) => page.drawCircle({ x, y: H - y, size: r, color: c, ...(stroke ? { borderColor: stroke, borderWidth: 0.7 } : {}) });
  const star = (x, y, r, c, stroke, lw = 2) => {
    const pts = [...Array(10)].map((_, k) => { const a = k * Math.PI / 5, q = k % 2 ? r * 0.48 : r; return `${(x + q * Math.sin(a)).toFixed(2)} ${(y - q * Math.cos(a)).toFixed(2)}`; });
    page.drawSvgPath(`M ${pts.join(' L ')} Z`, { x: 0, y: H, color: c, borderColor: stroke, borderWidth: lw });
  };
  const bricks = () => { for (let k = 0; k < 8; k++) { const x = k * 99, c = hex(COLORS[k % 5]); for (const s of [18, 57]) box(x + s, 574, 24, 12, 3, c); box(x + 1, 581, 97, 40, 4, c); } };
  const begin = (bg) => { page = pdf.addPage([W, H]); n++; page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: bg }); };
  const pic = async (p, x, y, w, h, most = 20) => {
    if (!p) return;
    if (p.kind === 'img') {
      let im = cache.get(p.id); if (!im) { const by = await pics.png(p.id); if (!by) return; im = await embedPicture(pdf, by); cache.set(p.id, im); }
      const s = Math.min(w / im.width, h / im.height, most), iw = im.width * s, ih = im.height * s;
      page.drawImage(im, { x: x + (w - iw) / 2, y: H - y - (h + ih) / 2, width: iw, height: ih });
    } else if (p.kind === 'page' && src) {
      const sp = src.getPage(p.page), { width: pw, height: ph } = sp.getSize();
      const ep = await pdf.embedPage(sp, { left: p.box.x * pw, right: (p.box.x + p.box.w) * pw, top: (1 - p.box.y) * ph, bottom: (1 - p.box.y - p.box.h) * ph });
      const s = Math.min(w / ep.width, h / ep.height, most), iw = ep.width * s, ih = ep.height * s;
      page.drawPage(ep, { x: x + (w - iw) / 2, y: H - y - (h + ih) / 2, width: iw, height: ih });
    }
  };
  const partPic = async (p, x, y, w, h) => { // a brick in the part's colour when there is no picture
    if (p.pic) return pic(p.pic, x, y, w, h);
    const s = Math.min(w, h) * 0.8, c = named(p.color); x += (w - s) / 2; y += h / 2 - s * 0.2;
    for (const k of [0.16, 0.6]) box(x + s * k, y - s * 0.14, s * 0.24, s * 0.2, 2, c, MUTED, 0.6);
    box(x, y, s, s * 0.6, 3, c, MUTED, 0.6);
  };
  const note = !!colorBanner(d), steps = d.steps, C = COLORS.map(hex);

  // cover
  begin(tint(COLORS[3]));
  if (logo) { circle(72, 66, 42, rgb(0.98, 0.98, 0.98)); const lh = 84 * logo.height / logo.width; page.drawImage(logo, { x: 30, y: H - 66 - lh / 2, width: 84, height: lh }); }
  const tx0 = logo ? 126 : 40; title(d.title, tx0, 26, W - 2 * tx0, 56);
  const sub = [creditLine(d) || 'Let\u2019s build it!', skillLine(d), timeLine(d)].filter(Boolean).join('  \u00b7  ');
  text(sub, 126, 96, 540, creditSpecs(d).length > 1 || sub.length > 44 ? 13 : 20, C[3], { center: true, maxH: 34 });
  box(140, 134, 512, note ? 324 : 366, 22, WHITE, C[3], 3); await pic(d.hero, 158, 148, 476, note ? 296 : 338);
  if (note) { box(170, 470, 452, 38, 19, YELLOW); title(colorHeading(d) + '!', 186, 475, 420, 23); }
  text('Builder:', 190, 527, 100, 19); box(282, 547, 320, 2, 1, INK); bricks();

  // how it works
  if (d.includeAbout) {
    begin(tint(COLORS[2])); title('Here\u2019s how!', 40, 26, 712, 46);
    const words = ['Find the pieces.', d.fromModel ? 'Put them where you see the gold lines.' : 'Make yours look like the picture.', 'Color in the star when you\u2019re done!'];
    const s = steps.find((x, i) => i > 0 && x.parts.length) || steps[0];
    for (let k = 0; k < 3; k++) {
      const x = 40 + k * 244;
      box(x, 116, 224, 312, 20, WHITE, C[k], 3); circle(x + 34, 150, 22, C[k]); text(String(k + 1), x + 12, 135, 44, 26, WHITE, { center: true });
      if (s && k === 0) { const ps = s.parts.slice(0, 2); for (const [j, p] of ps.entries()) await partPic(p, x + 62, 146 + j * 88, 112, ps.length === 1 ? 170 : 80); }
      if (s && k === 1) await pic(s.pic, x + 14, 178, 196, 154);
      if (k === 2) star(x + 112, 252, 62, YELLOW, C[k], 4);
      text(words[k], x + 14, 344, 196, 18, INK, { center: true });
    }
    box(40, 448, 712, 106, 16, WHITE, LINE, 1.5); text('For grown-ups', 60, 460, 660, 17, C[3]);
    text('Small parts can be a choking hazard. Not for children under 3.\nSort the pieces together first, and lend a hand when a piece is hard to push on.', 60, 486, 672, 13, INK, { gap: 4 });
    bricks();
  }

  // the other notes, on a page of their own
  if (d.includeAbout && noteParas(d).length) {
    begin(tint(COLORS[0])); title('Good to know!', 40, 26, 712, 46);
    box(40, 116, 712, 438, 20, WHITE, C[0], 3); text(noteParas(d).join('\n\n'), 70, 142, 652, 19, INK, { gap: 6, maxH: 388 }); bricks();
  }

  // pieces
  const all = [...d.parts, ...d.extraParts];
  if (d.includeParts) for (let i = 0; i < all.length; i += PARTS) {
    begin(tint(COLORS[1])); title(i ? 'More pieces!' : 'Get your pieces ready!', 40, 18, 712, 40);
    text('Check off each one when you find it.' + (d.oneColor || d.colorNote ? ' Use any colors you like!' : ''), 40, 68, 712, 14, MUTED, { center: true });
    for (const [k, p] of all.slice(i, i + PARTS).entries()) {
      const x = 36 + (k % 4) * 182, y = 98 + Math.floor(k / 4) * 156;
      box(x, y, 174, 148, 14, WHITE, LINE, 1.5); await partPic(p, x + 14, y + 12, 112, 80);
      box(x + 138, y + 12, 24, 24, 5, WHITE, C[1], 2.2); text(String(p.qty), x + 12, y + 98, 60, 32, C[1]);
      const tx = x + (p.qty > 99 ? 72 : p.qty > 9 ? 56 : 40), idea = isIdea(d, p) ? 13 : 0;
      if (idea) circle(tx + 5, y + 106, 4.5, rgb(...ideaRGB(p)), MUTED);
      title(colorLabel(d, p), tx + idea, y + 99, x + 168 - tx - idea, 12, INK, false);
      text(p.name + (swapLine(d, p) ? '\n' + swapLine(d, p) : ''), tx, y + 116, x + 168 - tx, 8, MUTED, { gap: 0, maxH: 28 });
    }
    bricks();
  }
  const info = async (p) => {
    begin(tint(COLORS[4])); title(p.heading || 'Good to know', 40, 24, 712, 36); box(36, 86, 720, 474, 18, WHITE, C[4], 2.5);
    if (!p.text) await pic(p.pic, 54, 100, 684, 446);
    else { text(p.text, 56, 104, p.pic ? 280 : 680, 12, INK, { gap: 4, maxH: 440 }); if (p.pic) await pic(p.pic, 352, 100, 388, 446); }
    bricks();
  };
  for (const p of d.infoPages.filter((x) => x.afterStep <= 0)) await info(p);

  // steps
  d.stepPages = {};
  const cell = async (s, i, x, y, w, h) => {
    const c = C[i % 5], tall = h > 300, r = tall ? 26 : 19;
    box(x, y, w, h, 16, WHITE, c, 2.5);
    circle(x + 10 + r, y + 10 + r, r, c); title(String(s.number), x + 12, y + 10 + r - r * 0.72, 2 * r - 4, r * 1.2, WHITE);
    const cols = Math.min(3, Math.max(1, s.parts.length)), rows = Math.ceil(s.parts.length / 3), rowH = tall ? 54 : 40;
    const px = x + 2 * r + 20, slot = Math.min(tall ? 110 : 90, (x + w - 8 - px) / cols);
    for (const [k, p] of s.parts.entries()) {
      const ax = px + (k % 3) * slot, ay = y + 9 + Math.floor(k / 3) * rowH, tx = ax + slot * 0.6;
      await partPic(p, ax, ay, slot * 0.56, rowH - 4);
      text(String(p.qty), tx, ay + (tall ? 8 : 6), slot * 0.42, tall ? 24 : 18, INK, { maxH: 30 });
      if (isIdea(d, p)) circle(tx + 5, ay + rowH - 8, 3.5, rgb(...ideaRGB(p)), MUTED);
    }
    let t = y + 14 + Math.max(2 * r, rows * rowH);
    const own = s.autoTitle && s.title !== s.autoTitle ? s.title : '';
    if (own) { title(own, x + 10, t, w - 20, tall ? 15 : 12, c, false); t += tall ? 21 : 16; }
    if (s.badge) { box(x + 10, t, w - 20, tall ? 24 : 17, tall ? 12 : 8.5, YELLOW); title(s.badge, x + 16, t + 2, w - 32, tall ? 15 : 10.5); t += tall ? 29 : 20; }
    t += text(kidWords(d, s), x + 10, t, w - 20, !tall ? 11 : w > 300 ? 16 : 14, INK, { maxH: tall ? 130 : 48 }) + 5;
    const sr = tall ? 21 : 15, ph = y + h - 9 - t, under = ph > w - 20; // the star goes under a high picture, beside a wide one
    await pic(s.pic, x + 10, t, w - 20 - (under ? 0 : 2 * sr + 4), ph - (under ? 2 * sr + 4 : 0));
    star(x + w - 11 - sr, y + h - 11 - sr, sr, WHITE, c, tall ? 2.6 : 2.2);
  };
  for (const g of kidGroups(d)) {
    const i = g[0], s = steps[i], c = C[i % 5], N = steps.length, end = g[g.length - 1];
    if (g.length > 1) { // a few steps side by side, each with its own pieces, picture and star
      const cols = g.length === 4 ? 2 : Math.min(g.length, 3), rows = g.length > 3 ? 2 : 1, w = (732 - 12 * (cols - 1)) / cols, h = (524 - 12 * (rows - 1)) / rows;
      begin(tint(COLORS[i % 5]));
      for (const [j, k] of g.entries()) { if (steps[k].modelStep) d.stepPages[steps[k].modelStep] = n; await cell(steps[k], k, 30 + (j % cols) * (w + 12), 24 + Math.floor(j / cols) * (h + 12), w, h); }
      title(`${i + 1}-${end + 1} of ${N}`, 30, 563, 112, 16, INK, false);
      box(146, 563, 414, 18, 9, WHITE); box(146, 563, Math.max(18, 414 * (end + 1) / N), 18, 9, c);
      title(i === 0 ? 'Let\u2019s go!' : end === N - 1 ? 'Last steps!' : N > 5 && g.includes(Math.floor(N / 2)) ? 'Halfway there!' : 'Color the stars!', 572, 562, 190, 17, c);
      for (const p of d.infoPages.filter((q) => q.afterStep === steps[end].number)) await info(p);
      continue;
    }
    begin(tint(COLORS[i % 5])); if (s.modelStep) d.stepPages[s.modelStep] = n;
    circle(76, 72, 46, c); title(String(s.number), 34, 41, 84, 52, WHITE);
    const own = s.autoTitle && s.title !== s.autoTitle ? s.title : '';
    text(own || (i === 0 ? 'Let\u2019s go!' : i === N - 1 ? 'Last step!' : N > 5 && i === Math.floor(N / 2) ? 'Halfway there!' : ''), 134, 48, 152, 22, c, { maxH: 58 });
    let y = 134;
    if (s.parts.length) {
      const two = s.parts.length > 3, most = two ? 8 : 3, rowH = two ? 62 : 80;
      const shown = s.parts.slice(0, s.parts.length > most ? most - 1 : most), more = s.parts.length - shown.length;
      const rows = two ? Math.floor((shown.length + (more ? 1 : 0) + 1) / 2) : shown.length;
      box(30, y, 254, rows * rowH + 40, 16, WHITE, c, 2.5); text('Find:', 46, y + 10, 200, 16, c);
      for (const [k, p] of shown.entries()) {
        const x = 42 + (two ? (k % 2) * 120 : 0), ty = y + 32 + (two ? Math.floor(k / 2) : k) * rowH;
        await partPic(p, x, ty, two ? 62 : 120, rowH - 10);
        const tx = x + (two ? 68 : 134); text(String(p.qty), tx, ty + (two ? 8 : 12), 60, two ? 24 : 38);
        if (isIdea(d, p)) circle(tx + (two ? 40 : 66), ty + (two ? 24 : 36), two ? 5 : 8, rgb(...ideaRGB(p)), MUTED);
      }
      if (more) text(`+${more} more`, 42 + (shown.length % 2) * 120, y + 50 + Math.floor(shown.length / 2) * rowH, 110, 13, MUTED);
      y += rows * rowH + 54;
    }
    if (s.badge) { box(30, y, 254, 32, 16, YELLOW); title(s.badge, 42, y + 5, 230, 18); y += 44; }
    const co = y < 380 ? (s.callouts || [])[0] : null;
    text(kidWords(d, s), 34, y, 248, kidWords(d, s).length > 150 ? 13 : 18, INK, { gap: 4, maxH: (co ? 412 : 536) - y });
    if (co) { box(30, 418, 254, 122, 14, WHITE, c, 2); await pic(co.pic, 40, 426, 234, 106, 4); }
    box(300, 28, 464, 512, 22, WHITE, c, 3); await pic(s.pic, 316, 44, 432, 480);
    // how far along, and a star to colour in
    text(`${i + 1} of ${N}`, 34, 562, 94, 17); box(128, 563, 452, 18, 9, WHITE); box(128, 563, Math.max(18, 452 * (i + 1) / N), 18, 9, c);
    text('Color the star!', 592, 565, 116, 13, INK, { center: true }); star(736, 573, 27, WHITE, c, 3);
    for (const p of d.infoPages.filter((q) => q.afterStep === s.number)) await info(p);
  }
  const last = steps.length ? steps[steps.length - 1].number : 0;
  for (const p of d.infoPages.filter((x) => x.afterStep > Math.max(0, last))) await info(p);

  // finished
  if (d.includeFinished) {
    begin(tint(COLORS[1])); title('You did it!', 40, 20, 712, 66, C[0]);
    text(d.finishedTagline || 'High five! Show everyone what you made.', 90, 104, 612, 18, INK, { center: true, maxH: 26 });
    box(186, 142, 420, 328, 22, WHITE, YELLOW, 5); await pic(d.hero, 204, 156, 384, 300);
    for (const [k, [x, y, r]] of [[100, 200, 40], [66, 310, 28], [120, 402, 34], [692, 200, 40], [726, 310, 28], [672, 402, 34]].entries()) if (k < 3 || !linkURL(d)) star(x, y, r, YELLOW, C[k % 5], 3);
    if (linkURL(d)) { // in place of the stars on the right
      box(628, 216, 136, 180, 14, WHITE, YELLOW, 3); drawQR(pdf, page, linkURL(d), 644, 232, 104, rgb(0, 0, 0));
      text(linkWords(d), 636, 346, 120, 13, INK, { center: true, maxH: 40 });
    }
    text('Super Builder:', 96, 500, 160, 19); box(246, 520, 260, 2, 1, INK); text('Date:', 524, 500, 70, 19); box(582, 520, 116, 2, 1, INK);
    if (theme.smallPrint) text(theme.smallPrint, 96, 556, 600, 5.6, MUTED, { center: true });
    bricks();
  }
  stampPages(pdf, F, rgb);
  return pdf.save();
}
