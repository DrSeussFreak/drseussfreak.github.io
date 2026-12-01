// The cut-out editor: shows the photo with the outline BrickCraft found, and lets the user fix it with a magic lasso
// (a freehand loop that snaps to the object's edges and can then be adjusted by dragging its points) or a magic wand
// (tap an area to add or remove it). AI outline is an optional extra. Returns a PNG with a clear background.

const MAX_SIDE = 900;

/** Colour edge strength per pixel (0..255-ish), from a 3x3 Sobel on each channel, strongest channel wins. */
export function edgeMap(rgba, w, h) {
  const out = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let best = 0;
      for (let c = 0; c < 3; c++) {
        const p = (yy, xx) => rgba[(yy * w + xx) * 4 + c];
        const gx = p(y - 1, x + 1) + 2 * p(y, x + 1) + p(y + 1, x + 1) - p(y - 1, x - 1) - 2 * p(y, x - 1) - p(y + 1, x - 1);
        const gy = p(y + 1, x - 1) + 2 * p(y + 1, x) + p(y + 1, x + 1) - p(y - 1, x - 1) - 2 * p(y - 1, x) - p(y - 1, x + 1);
        const m = Math.abs(gx) + Math.abs(gy);
        if (m > best) best = m;
      }
      out[y * w + x] = best / 8;
    }
  }
  return out;
}

/** Moves a point to the strongest nearby edge (within `radius`), unless nothing nearby is an edge. */
export function snapPoint(edges, w, h, x, y, radius) {
  let bx = x; let by = y; let best = -1;
  const cx = Math.round(x); const cy = Math.round(y);
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const xx = cx + dx; const yy = cy + dy;
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
      const d = Math.hypot(dx, dy);
      if (d > radius) continue;
      const score = edges[yy * w + xx] - d * 1.5;
      if (score > best) { best = score; bx = xx; by = yy; }
    }
  }
  return best >= 18 ? [bx, by] : [x, y];
}

/** Evenly spaced points along a freehand path, every `step` pixels. */
export function resample(path, step) {
  if (path.length < 2) return path.slice();
  const out = [path[0]];
  let carry = 0;
  for (let i = 1; i < path.length; i++) {
    let [ax, ay] = path[i - 1]; const [bx, by] = path[i];
    let seg = Math.hypot(bx - ax, by - ay);
    while (carry + seg >= step) {
      const t = (step - carry) / seg;
      ax += (bx - ax) * t; ay += (by - ay) * t;
      out.push([ax, ay]);
      seg = Math.hypot(bx - ax, by - ay);
      carry = 0;
    }
    carry += seg;
  }
  return out;
}

/** Pixels connected to (x, y) whose colour is within `tol` of that pixel's colour. */
export function wandRegion(rgba, w, h, x, y, tol) {
  const out = new Uint8Array(w * h);
  const s = (y * w + x) * 4;
  const r0 = rgba[s]; const g0 = rgba[s + 1]; const b0 = rgba[s + 2];
  const stack = [y * w + x];
  out[y * w + x] = 1;
  const t2 = tol * tol * 3;
  while (stack.length) {
    const i = stack.pop(); const px = i % w;
    const visit = (j) => {
      if (out[j]) return;
      const q = j * 4; const dr = rgba[q] - r0; const dg = rgba[q + 1] - g0; const db = rgba[q + 2] - b0;
      if (dr * dr + dg * dg + db * db <= t2) { out[j] = 1; stack.push(j); }
    };
    if (px > 0) visit(i - 1);
    if (px < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i + w < w * h) visit(i + w);
  }
  return out;
}

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v != null) e.setAttribute(k, v);
  }
  e.append(...kids.filter(Boolean));
  return e;
};

/**
 * Opens the editor over `source` (an ImageBitmap or canvas). `start` is a mask (1 = object) at the editor's size or null;
 * `autoMask(rgba, w, h)` gives BrickCraft's own outline; `aiOutline(canvas)` (optional) resolves to a mask or throws.
 * Resolves to { png: Uint8Array, mask, w, h } or null when cancelled.
 */
export function openCropEditor({ source, title, start = null, autoMask, aiOutline = null }) {
  const s = Math.min(1, MAX_SIDE / Math.max(source.width, source.height));
  const w = Math.max(1, Math.round(source.width * s)); const h = Math.max(1, Math.round(source.height * s));
  const base = document.createElement('canvas'); base.width = w; base.height = h;
  const bctx = base.getContext('2d', { willReadFrequently: true });
  bctx.drawImage(source, 0, 0, w, h);
  const rgba = bctx.getImageData(0, 0, w, h).data;
  // Transparent pixels show as white, like the backdrop the photo will be judged against.
  const view = document.createElement('canvas'); view.width = w; view.height = h;
  const vctx = view.getContext('2d');
  vctx.fillStyle = '#fff'; vctx.fillRect(0, 0, w, h); vctx.drawImage(base, 0, 0);
  const edges = edgeMap(rgba, w, h);
  const auto = () => autoMask(rgba, w, h);
  let mask = start && start.length === w * h ? Uint8Array.from(start) : auto();
  const undo = [];
  const push = () => { undo.push(Uint8Array.from(mask)); if (undo.length > 30) undo.shift(); };

  let tool = 'lasso'; // lasso | wand
  let mode = 'keep'; // keep | add | remove (wand uses add/remove)
  let path = null; // freehand points while drawing
  let poly = null; // adjustable lasso points
  let drag = -1;
  let tol = 30;

  const canvas = el('canvas', { class: 'crop-canvas', width: w, height: h, 'aria-label': 'Photo with the cut-out outline' });
  const ctx = canvas.getContext('2d');
  const overlay = document.createElement('canvas'); overlay.width = w; overlay.height = h;
  const octx = overlay.getContext('2d');
  const hint = el('p', { class: 'hint crop-hint' });
  const status = el('span', { class: 'crop-status' });

  function paintOverlay() {
    const img = octx.createImageData(w, h); const d = img.data;
    for (let i = 0; i < w * h; i++) {
      const p = i * 4;
      if (!mask[i]) { d[p] = 12; d[p + 1] = 14; d[p + 2] = 28; d[p + 3] = 170; continue; }
      const x = i % w;
      const edge = (x > 0 && !mask[i - 1]) || (x < w - 1 && !mask[i + 1]) || (i >= w && !mask[i - w]) || (i + w < w * h && !mask[i + w]);
      if (edge) { d[p] = 255; d[p + 1] = 70; d[p + 2] = 110; d[p + 3] = 255; }
    }
    octx.putImageData(img, 0, 0);
  }
  const scale = () => canvas.getBoundingClientRect().width / w || 1;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(view, 0, 0);
    ctx.drawImage(overlay, 0, 0);
    const k = 1 / scale();
    const pts = path ?? poly;
    if (pts && pts.length > 1) {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (const [x, y] of pts.slice(1)) ctx.lineTo(x, y);
      if (poly) ctx.closePath();
      ctx.lineWidth = 2.5 * k; ctx.strokeStyle = '#ffd23f'; ctx.setLineDash(poly ? [] : [6 * k, 4 * k]); ctx.stroke(); ctx.setLineDash([]);
      if (poly) {
        ctx.fillStyle = 'rgba(255,210,63,0.15)'; ctx.fill();
        for (const [x, y] of poly) { ctx.beginPath(); ctx.arc(x, y, 6 * k, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2 * k; ctx.strokeStyle = '#e5484d'; ctx.stroke(); }
      }
    }
  }
  function refresh() { paintOverlay(); draw(); syncUi(); }

  const pos = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (w / r.width), (e.clientY - r.top) * (h / r.height)]; };
  const nearHandle = ([x, y]) => { const lim = 14 / scale(); let best = -1; let bd = lim; poly?.forEach(([px, py], i) => { const d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = i; } }); return best; };
  const radius = Math.max(4, Math.round(Math.max(w, h) / 90));

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    const p = pos(e);
    if (tool === 'wand') {
      const x = Math.min(w - 1, Math.max(0, Math.floor(p[0]))); const y = Math.min(h - 1, Math.max(0, Math.floor(p[1])));
      const region = wandRegion(rgba, w, h, x, y, tol);
      push();
      const on = mode !== 'remove';
      for (let i = 0; i < w * h; i++) if (region[i]) mask[i] = on ? 1 : 0;
      refresh();
      return;
    }
    if (poly) { drag = nearHandle(p); if (drag >= 0) return; }
    poly = null; path = [p]; draw(); syncUi();
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = pos(e);
    if (drag >= 0 && poly) { poly[drag] = p; draw(); return; }
    if (!path) return;
    const last = path[path.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) * scale() >= 3) { path.push(p); draw(); }
  });
  const finish = () => {
    if (drag >= 0 && poly) { poly[drag] = snapPoint(edges, w, h, poly[drag][0], poly[drag][1], radius); drag = -1; draw(); return; }
    if (!path) return;
    const pts = path; path = null;
    if (pts.length < 4) { draw(); syncUi(); return; }
    const step = Math.max(10, Math.round(Math.max(w, h) / 30));
    poly = resample([...pts, pts[0]], step).map(([x, y]) => snapPoint(edges, w, h, x, y, radius));
    if (poly.length > 3 && Math.hypot(poly[0][0] - poly.at(-1)[0], poly[0][1] - poly.at(-1)[1]) < step / 2) poly.pop();
    draw(); syncUi();
  };
  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', finish);

  function applyLasso() {
    if (!poly || poly.length < 3) return;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const cx = c.getContext('2d', { willReadFrequently: true });
    cx.beginPath(); cx.moveTo(poly[0][0], poly[0][1]); for (const [x, y] of poly.slice(1)) cx.lineTo(x, y); cx.closePath();
    cx.fillStyle = '#000'; cx.fill();
    const a = cx.getImageData(0, 0, w, h).data;
    push();
    for (let i = 0; i < w * h; i++) {
      const inside = a[i * 4 + 3] > 127;
      if (mode === 'keep') mask[i] = inside ? 1 : 0;
      else if (mode === 'add' && inside) mask[i] = 1;
      else if (mode === 'remove' && inside) mask[i] = 0;
    }
    poly = null;
    refresh();
  }

  const btn = (text, onclick, cls = 'btn ghost') => el('button', { type: 'button', class: cls, text, onclick });
  const toolBtns = { lasso: btn('Magic lasso', () => { tool = 'lasso'; if (mode !== 'keep' && mode !== 'add' && mode !== 'remove') mode = 'keep'; syncUi(); }), wand: btn('Magic wand', () => { tool = 'wand'; poly = null; path = null; if (mode === 'keep') mode = 'add'; draw(); syncUi(); }) };
  const modeBtns = { keep: btn('Keep only inside', () => { mode = 'keep'; syncUi(); }), add: btn('Add', () => { mode = 'add'; syncUi(); }), remove: btn('Remove', () => { mode = 'remove'; syncUi(); }) };
  const applyBtn = btn('Apply lasso', applyLasso, 'btn');
  const discardBtn = btn('Discard lasso', () => { poly = null; draw(); syncUi(); });
  const tolInput = el('input', { type: 'range', min: '5', max: '90', value: String(tol), 'aria-label': 'Wand tolerance', oninput: (e) => { tol = Number(e.target.value); } });
  const tolField = el('label', { class: 'crop-tol' }, 'Wand tolerance ', tolInput);
  const undoBtn = btn('Undo', () => { if (undo.length) { mask = undo.pop(); poly = null; refresh(); } });
  const autoBtn = btn('Start over', () => { push(); mask = auto(); poly = null; refresh(); });
  const allBtn = btn('Whole photo', () => { push(); mask = new Uint8Array(w * h).fill(1); poly = null; refresh(); });
  const aiBtn = aiOutline ? btn('AI outline', async () => {
    aiBtn.disabled = true; status.textContent = 'Asking AI for an outline…';
    try { const m = await aiOutline(base, w, h); push(); mask = m; poly = null; status.textContent = ''; refresh(); } catch (e) { status.textContent = `AI outline didn't work: ${e.message || 'unknown error'}`; } finally { aiBtn.disabled = false; }
  }) : null;

  function syncUi() {
    for (const [k, b] of Object.entries(toolBtns)) b.setAttribute('aria-pressed', String(tool === k));
    for (const [k, b] of Object.entries(modeBtns)) { b.setAttribute('aria-pressed', String(mode === k)); b.hidden = tool === 'wand' && k === 'keep'; }
    applyBtn.hidden = discardBtn.hidden = !poly;
    tolField.hidden = tool !== 'wand';
    undoBtn.disabled = undo.length === 0;
    hint.textContent = tool === 'wand'
      ? `Tap an area to ${mode === 'remove' ? 'remove it from' : 'add it to'} the cut-out. Raise the tolerance to take in more similar colours.`
      : poly ? 'Drag any point to adjust the border (it snaps to the nearest edge), then Apply.'
        : `Draw a loop around ${mode === 'keep' ? 'the object' : mode === 'add' ? 'a part to add' : 'a part to remove'}. It snaps to the object's edges.`;
  }

  const dialog = el('dialog', { class: 'crop-dialog', 'aria-label': title },
    el('div', { class: 'crop-head' }, el('h2', { text: title }), status),
    el('div', { class: 'crop-tools' },
      el('div', { class: 'seg' }, toolBtns.lasso, toolBtns.wand),
      el('div', { class: 'seg' }, modeBtns.keep, modeBtns.add, modeBtns.remove),
      tolField, applyBtn, discardBtn),
    el('div', { class: 'crop-stage' }, canvas),
    hint,
    el('div', { class: 'btn-row crop-foot' }, undoBtn, autoBtn, allBtn, aiBtn));
  return new Promise((resolve) => {
    const done = (result) => { dialog.close(); dialog.remove(); resolve(result); };
    const cancel = btn('Cancel', () => done(null));
    const use = btn('Use this cut-out', () => {
      let minX = w; let minY = h; let maxX = -1; let maxY = -1;
      for (let i = 0; i < w * h; i++) if (mask[i]) { const x = i % w; const y = (i / w) | 0; if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
      if (maxX < 0) { status.textContent = 'Nothing is selected yet.'; return; }
      const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.03);
      const x0 = Math.max(0, minX - pad); const y0 = Math.max(0, minY - pad);
      const cw = Math.min(w, maxX + pad + 1) - x0; const ch = Math.min(h, maxY + pad + 1) - y0;
      const out = document.createElement('canvas'); out.width = cw; out.height = ch;
      const c2 = out.getContext('2d', { willReadFrequently: true });
      const img = bctx.getImageData(x0, y0, cw, ch);
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (!mask[(y + y0) * w + x + x0]) img.data[(y * cw + x) * 4 + 3] = 0;
      c2.putImageData(img, 0, 0);
      out.toBlob(async (blob) => done(blob ? { png: new Uint8Array(await blob.arrayBuffer()), mask: Uint8Array.from(mask), w, h } : null), 'image/png');
    }, 'btn');
    dialog.querySelector('.crop-foot').append(el('span', { class: 'spacer' }), cancel, use);
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); done(null); });
    document.body.append(dialog);
    dialog.showModal();
    refresh();
    window.addEventListener('resize', draw, { once: false });
  });
}
