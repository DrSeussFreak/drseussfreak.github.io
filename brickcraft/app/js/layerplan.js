// Top-down plan of one layer, front edge at the bottom. Matches the PDF instructions (SculptPdf.kt):
// new parts are solid with studs and numbers, the layer underneath is faded with dashed seams,
// a green dot marks a stud spot that clips onto the layer below, and a red ring marks one with nothing under it.

const LINK = '#16a34a';
const WARN = '#e11d48';
const SEAM = '#2563eb';

/** Reading order: back row first, then left to right, so numbers run like text. */
export function numbered(bricks, layer) {
  return bricks.filter((b) => b.y === layer).sort((a, b) => (b.z + b.sz) - (a.z + a.sz) || a.x - b.x);
}

function rgb(hex) { return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]; }
function css(c) { return `rgb(${c[0]},${c[1]},${c[2]})`; }
function mix(a, b, t) { return a.map((v, i) => Math.round(v * (1 - t) + b[i] * t)); }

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
  ctx.strokeStyle = css(mix(bg, [128, 128, 128], 0.25));
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x++) { ctx.beginPath(); ctx.moveTo(X(x), oy); ctx.lineTo(X(x), oy + D * s); ctx.stroke(); }
  for (let z = 0; z <= D; z++) { ctx.beginPath(); ctx.moveTo(ox, oy + z * s); ctx.lineTo(ox + W * s, oy + z * s); ctx.stroke(); }

  const stud = (cx, cy, r, fill, edge) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = Math.max(0.6, s / 28); ctx.strokeStyle = edge; ctx.stroke();
  };

  // The layer underneath, faded, with its studs.
  // The layer you build on, plus tall bricks that already reach through this one.
  const below = bricks.filter((b) => b.y < layer && b.y + (b.h ?? 1) - 1 >= layer - 1);
  for (const b of below) {
    const c = mix(rgb(colorOf(b.color)), bg, 0.62);
    ctx.fillStyle = css(c);
    ctx.fillRect(X(b.x), Y(b.z + b.sz - 1), b.sx * s, b.sz * s);
    for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) {
      if (s >= 7) stud(X(b.x + dx) + s / 2, Y(b.z + dz) + s / 2, s * 0.3, css(c), css(mix(c, [0, 0, 0], 0.3)));
    }
  }

  // New parts.
  const list = numbered(bricks, layer);
  list.forEach((b, n) => {
    const c = rgb(colorOf(b.color));
    const x0 = X(b.x); const y0 = Y(b.z + b.sz - 1);
    ctx.fillStyle = css(c);
    const isNotch = (dx, dz) => b.notch && b.notch[0] === b.x + dx && b.notch[1] === b.z + dz;
    if (!b.notch) ctx.fillRect(x0, y0, b.sx * s, b.sz * s);
    else for (let dx = 0; dx < 2; dx++) for (let dz = 0; dz < 2; dz++) if (!isNotch(dx, dz)) ctx.fillRect(X(b.x + dx), Y(b.z + dz), s, s);
    for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) {
      if (isNotch(dx, dz)) continue;
      const cx = X(b.x + dx) + s / 2; const cy = Y(b.z + dz) + s / 2;
      if (b.wedge && b.x + dx >= b.wedge.x && b.x + dx < b.wedge.x + b.wedge.sx && b.z + dz >= b.wedge.z && b.z + dz < b.wedge.z + b.wedge.sz) {
        // Sloped half: no stud, an arrow pointing down the slope (screen y runs against z).
        const ux = b.wedge.dx, uy = -b.wedge.dz, r = s * 0.32;
        ctx.beginPath();
        ctx.moveTo(cx + ux * r, cy + uy * r);
        ctx.lineTo(cx - ux * r * 0.6 - uy * r * 0.7, cy - uy * r * 0.6 + ux * r * 0.7);
        ctx.lineTo(cx - ux * r * 0.6 + uy * r * 0.7, cy - uy * r * 0.6 - ux * r * 0.7);
        ctx.closePath();
        ctx.fillStyle = css(mix(c, [0, 0, 0], 0.35)); ctx.fill();
        continue;
      }
      if (s >= 7) stud(cx, cy, s * 0.3, css(mix(c, [255, 255, 255], 0.22)), css(mix(c, [0, 0, 0], 0.35)));
      if (supported(b.x + dx, b.z + dz)) {
        if (layer > 0) { ctx.beginPath(); ctx.arc(cx, cy, Math.max(1.5, s * 0.11), 0, Math.PI * 2); ctx.fillStyle = LINK; ctx.fill(); }
      } else {
        ctx.beginPath(); ctx.arc(cx, cy, s * 0.38, 0, Math.PI * 2); ctx.lineWidth = Math.max(1.5, s / 14); ctx.strokeStyle = WARN; ctx.stroke();
      }
    }
    ctx.lineWidth = Math.max(1.2, s / 12);
    ctx.strokeStyle = css(mix(c, [0, 0, 0], 0.62));
    ctx.strokeRect(x0 + 0.5, y0 + 0.5, b.sx * s - 1, b.sz * s - 1);
    if (s >= 14) {
      const tx = x0 + (b.sx * s) / 2; const ty = y0 + (b.sz * s) / 2;
      const text = String(n + 1);
      ctx.font = `700 ${Math.max(9, Math.min(13, s * 0.42))}px system-ui, sans-serif`;
      const w = ctx.measureText(text).width + 6;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(tx - w / 2, ty - 7, w, 14);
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

  // Seams of the layer underneath, on top, so it's clear which new parts lock them together.
  ctx.setLineDash([5, 3]);
  ctx.lineWidth = Math.max(1.5, s / 16);
  ctx.strokeStyle = SEAM;
  for (const b of below) ctx.strokeRect(X(b.x), Y(b.z + b.sz - 1), b.sx * s, b.sz * s);
  ctx.setLineDash([]);

  ctx.fillStyle = ink;
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('FRONT', ox + (W * s) / 2, oy + D * s + 16);
  return list;
}
