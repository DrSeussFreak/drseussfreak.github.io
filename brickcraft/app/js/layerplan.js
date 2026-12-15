// Top-down plan of one layer, front edge at the bottom. Matches the PDF instructions (SculptPdf.kt):
// each new part is one clear piece (its own shade, a gap and a dark outline, studs, its number), the layer underneath
// is faded, a green dot marks a stud spot that clips onto the layer below, and a red ring marks one with nothing under it.
// Sloped tops show a lighter face with an arrow; inverted slopes show stripes where they slope away underneath.

const LINK = '#16a34a';
const WARN = '#e11d48';

/** Reading order: back row first, then left to right, so numbers run like text. */
export function numbered(bricks, layer) {
  return bricks.filter((b) => b.y === layer).sort((a, b) => (b.z + b.sz) - (a.z + a.sz) || a.x - b.x);
}

function rgb(hex) { return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]; }
function css(c) { return `rgb(${c[0]},${c[1]},${c[2]})`; }
function mix(a, b, t) { return a.map((v, i) => Math.round(v * (1 - t) + b[i] * t)); }

function touching(a, b) {
  const ox = a.x < b.x + b.sx && b.x < a.x + a.sx; const oz = a.z < b.z + b.sz && b.z < a.z + a.sz;
  return (ox && (a.z + a.sz === b.z || b.z + b.sz === a.z)) || (oz && (a.x + a.sx === b.x || b.x + b.sx === a.x));
}

/** Shade per part so neighbours of one colour never look like one block: base, lighter, darker, lighter still. */
export function planShades(list) {
  const shade = [];
  list.forEach((b, i) => { const used = new Set(); for (let j = 0; j < i; j++) if (touching(b, list[j])) used.add(shade[j]); shade.push([0, 1, 2, 3].find((k) => !used.has(k)) ?? i % 4); });
  return shade;
}

function tone(c, k) { return k === 1 ? mix(c, [255, 255, 255], 0.22) : k === 2 ? mix(c, [0, 0, 0], 0.2) : k === 3 ? mix(c, [255, 255, 255], 0.4) : c; }

export function drawLayerPlan(canvas, model, bricks, layer, colorOf, { background = '#ffffff', ink = '#1e293b', finish = [] } = {}) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const cssW = canvas.clientWidth || 800;
  const W = model.width; const D = model.depth;
  const pad = 16; const label = 22;
  const s = Math.max(4, Math.min(34, (cssW - pad * 2) / W, ((window.innerHeight || 800) * 0.62 - pad * 2 - label) / D));
  const cssH = Math.round(D * s + pad * 2 + label);
  canvas.style.height = `${cssH}px`;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bg = rgb(parseInt(background.replace('#', ''), 16) || 0xffffff);
  ctx.fillStyle = css(bg);
  ctx.fillRect(0, 0, cssW, cssH);
  const ox = (cssW - W * s) / 2; const oy = pad;
  const X = (x) => ox + x * s;
  const Y = (z) => oy + (D - 1 - z) * s; // top edge of row z
  const occupied = new Set(bricks.filter((b) => b.y <= layer - 1 && b.y + (b.h ?? 1) - 1 >= layer - 1).flatMap((b) => {
    const cells = [];
    for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) cells.push((b.z + dz) * W + b.x + dx);
    return cells;
  }));
  const supported = (x, z) => layer === 0 || occupied.has(z * W + x);

  // Footprint grid.
  ctx.strokeStyle = css(mix(bg, [128, 128, 128], 0.15));
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x++) { ctx.beginPath(); ctx.moveTo(X(x), oy); ctx.lineTo(X(x), oy + D * s); ctx.stroke(); }
  for (let z = 0; z <= D; z++) { ctx.beginPath(); ctx.moveTo(ox, oy + z * s); ctx.lineTo(ox + W * s, oy + z * s); ctx.stroke(); }

  const stud = (cx, cy, r, fill, edge) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = Math.max(0.6, s / 30); ctx.strokeStyle = edge; ctx.stroke();
  };
  const isNotch = (b, dx, dz) => b.notch && b.notch[0] === b.x + dx && b.notch[1] === b.z + dz;
  const inWedge = (b, dx, dz) => b.wedge && b.x + dx >= b.wedge.x && b.x + dx < b.wedge.x + b.wedge.sx && b.z + dz >= b.wedge.z && b.z + dz < b.wedge.z + b.wedge.sz;
  // One part: every covered cell filled, inset where the next cell is not the same part, outlined on those sides.
  const piece = (b, fill, edge, width, inset) => {
    const same = (dx, dz) => dx >= 0 && dz >= 0 && dx < b.sx && dz < b.sz && !isNotch(b, dx, dz);
    ctx.lineWidth = width; ctx.strokeStyle = edge;
    for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) {
      if (!same(dx, dz)) continue;
      const l = same(dx - 1, dz) ? 0 : inset; const rt = same(dx + 1, dz) ? 0 : inset;
      const tp = same(dx, dz + 1) ? 0 : inset; const bt = same(dx, dz - 1) ? 0 : inset;
      const x0 = X(b.x + dx) + l; const y0 = Y(b.z + dz) + tp; const x1 = X(b.x + dx) + s - rt; const y1 = Y(b.z + dz) + s - bt;
      ctx.fillStyle = fill; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      ctx.beginPath();
      if (l) { ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); }
      if (rt) { ctx.moveTo(x1, y0); ctx.lineTo(x1, y1); }
      if (tp) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); }
      if (bt) { ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); }
      ctx.stroke();
    }
  };

  // The layer you build on, plus tall bricks that already reach through this one, faded.
  const below = bricks.filter((b) => b.y < layer && b.y + (b.h ?? 1) - 1 >= layer - 1);
  for (const b of below) {
    const c = mix(rgb(colorOf(b.color)), bg, 0.72);
    piece(b, css(c), css(mix(c, [0, 0, 0], 0.25)), 1, 0);
    for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) {
      if (s >= 7 && !isNotch(b, dx, dz) && !(inWedge(b, dx, dz) && !b.wedge.inv)) stud(X(b.x + dx) + s / 2, Y(b.z + dz) + s / 2, s * 0.27, css(c), css(mix(c, [0, 0, 0], 0.2)));
    }
  }

  // New parts.
  const list = numbered(bricks, layer);
  const shade = planShades(list);
  const gap = Math.max(1.5, s * 0.07);
  list.forEach((b, n) => {
    const base = rgb(colorOf(b.color));
    const c = tone(base, shade[n]); const edge = css(mix(base, [0, 0, 0], 0.7));
    const x0 = X(b.x); const y0 = Y(b.z + b.sz - 1);
    piece(b, css(c), edge, Math.max(1.2, s / 14), gap);
    for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) {
      if (isNotch(b, dx, dz)) continue;
      const px = X(b.x + dx); const py = Y(b.z + dz);
      const cx = px + s / 2; const cy = py + s / 2;
      const w = inWedge(b, dx, dz);
      if (w && !b.wedge.inv) {
        // Sloped top: a lighter face and an arrow pointing down the slope (screen y runs against z).
        ctx.fillStyle = css(mix(c, [255, 255, 255], 0.3)); ctx.fillRect(px + gap, py + gap, s - gap * 2, s - gap * 2);
        const hw = b.halves?.find((h) => b.x + dx >= h.x && b.x + dx < h.x + h.sx && b.z + dz >= h.z && b.z + dz < h.z + h.sz) ?? b.wedge;
        const ux = hw.dx, uy = -hw.dz, r = s * 0.32;
        ctx.beginPath();
        ctx.moveTo(cx + ux * r, cy + uy * r);
        ctx.lineTo(cx - ux * r * 0.6 - uy * r * 0.7, cy - uy * r * 0.6 + ux * r * 0.7);
        ctx.lineTo(cx - ux * r * 0.6 + uy * r * 0.7, cy - uy * r * 0.6 - ux * r * 0.7);
        ctx.closePath();
        ctx.fillStyle = edge; ctx.fill();
        continue;
      }
      if (w) {
        // Slopes away underneath (inverted slope): stripes, and no red ring, it is meant to overhang.
        ctx.save(); ctx.beginPath(); ctx.rect(px + gap, py + gap, s - gap * 2, s - gap * 2); ctx.clip();
        ctx.strokeStyle = css(mix(base, [0, 0, 0], 0.7)); ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1, s / 18);
        ctx.beginPath(); for (let t = -s; t < s; t += s / 4) { ctx.moveTo(px + t, py + s); ctx.lineTo(px + t + s, py); } ctx.stroke();
        ctx.restore();
      }
      if (s >= 7) stud(cx, cy, s * 0.27, css(mix(c, [255, 255, 255], 0.25)), css(mix(c, [0, 0, 0], 0.4)));
      if (supported(b.x + dx, b.z + dz)) {
        if (layer > 0) { ctx.beginPath(); ctx.arc(cx, cy, Math.max(1.5, s * 0.1), 0, Math.PI * 2); ctx.fillStyle = LINK; ctx.fill(); }
      } else if (!w) {
        ctx.beginPath(); ctx.arc(cx, cy, s * 0.36, 0, Math.PI * 2); ctx.lineWidth = Math.max(1.5, s / 14); ctx.strokeStyle = WARN; ctx.stroke();
      }
    }
    if (s >= 14) {
      const tx = x0 + (b.sx * s) / 2; const ty = y0 + (b.sz * s) / 2;
      const text = String(n + 1);
      ctx.font = `700 ${Math.max(9, Math.min(13, s * 0.42))}px system-ui, sans-serif`;
      const w = ctx.measureText(text).width + 8;
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(tx - w / 2, ty - 7, w, 14, 7); else ctx.rect(tx - w / 2, ty - 7, w, 14); ctx.fill();
      ctx.fillStyle = '#111318';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, tx, ty + 0.5);
    }
  });

  // Finishing: tiles on top show as a smooth square; side studs (SNOT) show a white bar on each tiled side.
  for (const t of finish.filter((f) => f.y === layer)) {
    if (t.facing === 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(X(t.x) + s * 0.12, Y(t.z + t.sz - 1) + s * 0.12, t.sx * s - s * 0.24, t.sz * s - s * 0.24);
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.5;
      ctx.strokeRect(X(t.x) + s * 0.12, Y(t.z + t.sz - 1) + s * 0.12, t.sx * s - s * 0.24, t.sz * s - s * 0.24);
    } else {
      const x0 = X(t.x); const y0 = Y(t.z); const w = Math.max(3, s * 0.16);
      ctx.fillStyle = '#ffffff';
      if (t.facing === 1) ctx.fillRect(x0, y0 + s - w, s, w);
      if (t.facing === 2) ctx.fillRect(x0, y0, s, w);
      if (t.facing === 4) ctx.fillRect(x0, y0, w, s);
      if (t.facing === 8) ctx.fillRect(x0 + s - w, y0, w, s);
    }
  }

  ctx.fillStyle = ink;
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('FRONT', ox + (W * s) / 2, oy + D * s + 16);
  return list;
}
