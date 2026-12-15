// A small orthographic brick renderer on a 2D canvas: exposed faces only, drawn back to front.
// World units are studs. x right, y up, z from the front toward the back (same as the Kotlin engine).

const STRIDE = 8; // x, y, z, sizeX, sizeZ, colorId, floating, part

/** Finishing tiles: { x, y, z, sx, sz, color, facing (0 = on top, else a side bit), part }. */
export function decodeFinish(model) {
  const f = model.finish ?? [];
  const out = [];
  for (let i = 0; i < f.length; i += STRIDE) out.push({ x: f[i], y: f[i + 1], z: f[i + 2], sx: f[i + 3], sz: f[i + 4], color: f[i + 5], facing: f[i + 6] & 255, turn: (f[i + 6] >> 8) & 3, part: f[i + 7] });
  return out;
}

export function decodeModel(model) {
  const b = model.bricks;
  const round = new Set(model.round ?? []);
  const corner = new Set(model.corner ?? []);
  const slope = new Set(model.slope ?? []);
  const curved = new Set(model.curved ?? []);
  const inverted = new Set(model.inverted ?? []);
  const cone = new Set(model.cone ?? []);
  const dome = new Set(model.dome ?? []);
  const arch = new Set(model.arch ?? []);
  const round2 = new Set(model.round2 ?? []);
  const slope33 = new Set(model.slope33 ?? []);
  const onPlate = new Set(model.onPlate ?? []);
  const list = [];
  for (let i = 0; i < b.length; i += STRIDE) {
    list.push({ id: i / STRIDE, x: b[i], y: b[i + 1], z: b[i + 2], sx: b[i + 3], sz: b[i + 4], color: b[i + 5], floating: (b[i + 6] & 1) === 1, facing: (b[i + 6] >> 1) & 15, h: ((b[i + 6] >> 5) & 7) + 1, part: b[i + 7], round: round.has(b[i + 7]), turn: (b[i + 6] >> 8) & 3 });
    const br = list[list.length - 1];
    if (round.has(br.part)) br.column = [br.x, br.z];
    br.cone = cone.has(br.part);
    br.dome = dome.has(br.part);
    // An arch: every cell but the two end legs is open underneath, under a curve.
    if (arch.has(br.part)) {
      const alongX = br.sx >= br.sz;
      br.arch = { alongX };
      br.archGap = (cx, cz) => (alongX ? cx > br.x && cx < br.x + br.sx - 1 : cz > br.z && cz < br.z + br.sz - 1);
    }
    const bigK = model.roundK?.[br.part] ?? 0;
    br.cs = bigK || (round2.has(br.part) ? 2 : 1); // a 2x2, 4x4 or 6x6 round part is one column across its footprint
    if (bigK) {
      const dist = (a, b) => Math.hypot(a + 0.5 - br.x - bigK / 2, b + 0.5 - br.z - bigK / 2);
      br.covers = (a, b) => dist(a, b) <= bigK / 2 - 0.05; // the corners outside the circle stay empty
      br.stud = (a, b) => dist(a, b) <= bigK / 2 - 0.4; // a 6x6 has no studs on the cells its curve cuts
    }
    if (corner.has(br.part) && br.sx === 2) {
      // 2x2 round corner: an empty inner cell, and a rounded outer cell drawn as a column.
      const rx = br.turn & 1 ? 1 : -1, rz = br.turn & 2 ? 1 : -1;
      br.notch = [br.x + (rx > 0 ? 0 : 1), br.z + (rz > 0 ? 0 : 1)];
      br.column = [br.notch[0] + rx, br.notch[1] + rz];
    }
    const ck = model.cutK?.[br.part] ?? 0;
    if (ck > 0) {
      // Cut-corner wedge plate: the corner pointing (rx, rz) is cut along a diagonal; cells past it are empty.
      const rx = br.turn & 1 ? 1 : -1, rz = br.turn & 2 ? 1 : -1;
      const cx = rx > 0 ? br.x + br.sx - 1 : br.x, cz = rz > 0 ? br.z + br.sz - 1 : br.z;
      const e = (a, b) => Math.abs(a - cx) + Math.abs(b - cz);
      br.cut = { k: ck, rx, rz };
      br.covers = (a, b) => e(a, b) > ck - 3;
      br.cutHalf = (a, b) => e(a, b) === ck - 2;
    }
    if (model.wing?.includes(br.part)) {
      // Wing 2x2 plate: turn bits 0-1 give the cut column's side, bit 2 the way it widens.
      const [ox, oz] = [[1, 0], [-1, 0], [0, 1], [0, -1]][br.turn & 3];
      const sg = br.turn & 4 ? 1 : -1, [ax, az] = ox !== 0 ? [0, sg] : [sg, 0];
      const col = (a, b) => (ox > 0 ? a === br.x + 1 : ox < 0 ? a === br.x : oz > 0 ? b === br.z + 1 : b === br.z);
      const wide = (a, b) => (ax > 0 ? a === br.x + 1 : ax < 0 ? a === br.x : az > 0 ? b === br.z + 1 : b === br.z);
      br.wingDir = { ox, oz, ax, az };
      br.covers = (a, b) => !(col(a, b) && !wide(a, b));
      br.cutHalf = (a, b) => a >= br.x && a < br.x + 2 && b >= br.z && b < br.z + 2 && col(a, b) && wide(a, b);
      br.wingInner = (a, b, nx, nz) => a >= br.x && a < br.x + 2 && b >= br.z && b < br.z + 2 && !col(a, b) && !wide(a, b) && nx === ox && nz === oz;
    }
    if (model.halfDisc?.includes(br.part)) {
      // Half-round plate: a half disc of radius 4 around the middle of its flat side; turn says where the round side points.
      const [dx, dz] = [[1, 0], [-1, 0], [0, 1], [0, -1]][br.turn & 3];
      const hx = dx > 0 ? br.x : dx < 0 ? br.x + br.sx : br.x + br.sx / 2, hz = dz > 0 ? br.z : dz < 0 ? br.z + br.sz : br.z + br.sz / 2;
      br.half = { dx, dz, hx, hz };
      br.covers = (a, b) => Math.hypot(a + 0.5 - hx, b + 0.5 - hz) <= 4 - 0.05;
    }
    const k = model.quarterK?.[br.part] ?? 0;
    if (k > 0) {
      // Round-corner plate/brick: a quarter disc of radius k around its square inner corner.
      const rx = br.turn & 1 ? 1 : -1, rz = br.turn & 2 ? 1 : -1;
      const icx = rx > 0 ? br.x : br.x + br.sx, icz = rz > 0 ? br.z : br.z + br.sz;
      br.quarter = { k, rx, rz, icx, icz };
      br.covers = (cx, cz) => Math.hypot(cx + 0.5 - icx, cz + 0.5 - icz) <= k - 0.05;
    }
    if (slope.has(br.part)) {
      // 45° slope: turn 0 +x, 1 -x, 2 +z, 3 -z is the way the sloped (studless) cell points.
      // The studless cells: the sloped row, or every cell of a curved slope; drawn with a profile instead of cubes.
      const [dx, dz] = [[1, 0], [-1, 0], [0, 1], [0, -1]][br.turn];
      // A curved inverted slope curves only its outer cell, like a 45° one.
      const c = curved.has(br.part) && !inverted.has(br.part);
      // A 33° slope has two sloped rows after its stud row; a 45° slope one.
      const k = model.slopeDepth?.[br.part] ?? (slope33.has(br.part) ? 2 : 1);
      const x = c || dx <= 0 ? br.x : br.x + br.sx - k, z = c || dz <= 0 ? br.z : br.z + br.sz - k;
      // Inverted slopes: the same wedge upside down (studded flat top, sloped underneath).
      br.wedge = { x, z, sx: c || dx === 0 ? br.sx : k, sz: c || dz === 0 ? br.sz : k, dx, dz, curved: curved.has(br.part), onPlate: onPlate.has(br.part), inv: inverted.has(br.part) };
      // A double slope (roof ridge) is drawn as two 45° halves sloping away from each other.
      if (model.ridge?.includes(br.part)) {
        const half = (hx, hz, sx, sz, ex, ez) => ({ x: hx, z: hz, sx, sz, dx: ex, dz: ez, curved: false, onPlate: false, inv: false });
        br.halves = br.turn < 2 ? [half(br.x, br.z, 1, br.sz, -1, 0), half(br.x + 1, br.z, 1, br.sz, 1, 0)] : [half(br.x, br.z, br.sx, 1, 0, -1), half(br.x, br.z + 1, br.sx, 1, 0, 1)];
      }
    }
  }
  return list;
}

const DIRS = [
  { n: [1, 0, 0], a: [0, 0, 1], b: [0, 1, 0] },
  { n: [-1, 0, 0], a: [0, 0, 1], b: [0, 1, 0] },
  { n: [0, 1, 0], a: [1, 0, 0], b: [0, 0, 1] },
  { n: [0, -1, 0], a: [1, 0, 0], b: [0, 0, 1] },
  { n: [0, 0, 1], a: [1, 0, 0], b: [0, 1, 0] },
  { n: [0, 0, -1], a: [1, 0, 0], b: [0, 1, 0] },
];

/** Exposed faces for the bricks at or below `maxLayer`. */
function buildFaces(model, bricks, maxLayer) {
  const { width: W, layers: H, depth: D } = model;
  const owner = new Int32Array(W * H * D).fill(-1);
  const idx = (x, y, z) => (y * D + z) * W + x;
  for (const br of bricks) {
    if (br.y > maxLayer) continue;
    for (let dy = 0; dy < br.h && br.y + dy <= maxLayer; dy++) for (let dz = 0; dz < br.sz; dz++) for (let dx = 0; dx < br.sx; dx++) if ((!br.notch || br.notch[0] !== br.x + dx || br.notch[1] !== br.z + dz) && (!br.covers || br.covers(br.x + dx, br.z + dz))) owner[idx(br.x + dx, br.y + dy, br.z + dz)] = br.id;
  }
  const at = (x, y, z) => (x < 0 || y < 0 || z < 0 || x >= W || y >= H || z >= D ? -1 : owner[idx(x, y, z)]);
  // Cells a part fills only partly (a slope's sloped cell, an inverted slope's hollow underside, a round column, a
  // curved plate): they don't hide the face of a full cell beside them, or the preview shows holes past the slope.
  const partial = new Uint8Array(W * H * D);
  for (const br of bricks) {
    if (br.y > maxLayer) continue;
    const whole = !!(br.quarter || br.half);
    for (let dy = 0; dy < br.h && br.y + dy <= maxLayer; dy++) for (let dz = 0; dz < br.sz; dz++) for (let dx = 0; dx < br.sx; dx++) {
      const x = br.x + dx; const z = br.z + dz; const wg = br.wedge; const col = br.column;
      const part = whole || (wg && x >= wg.x && x < wg.x + wg.sx && z >= wg.z && z < wg.z + wg.sz) || br.cutHalf?.(x, z) || br.archGap?.(x, z) || (col && x >= col[0] && x < col[0] + br.cs && z >= col[1] && z < col[1] + br.cs);
      if (part && owner[idx(x, br.y + dy, z)] === br.id) partial[idx(x, br.y + dy, z)] = 1;
    }
  }
  const faces = [];
  for (let y = 0; y <= Math.min(maxLayer, H - 1); y++) for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) {
    const id = owner[idx(x, y, z)];
    const col = bricks[id]?.column;
    if (id < 0 || (col && x >= col[0] && x < col[0] + bricks[id].cs && z >= col[1] && z < col[1] + bricks[id].cs)) continue; // round cells are drawn as columns
    const wg = bricks[id]?.wedge;
    const inWedge = wg && x >= wg.x && x < wg.x + wg.sx && z >= wg.z && z < wg.z + wg.sz;
    if (inWedge && !wg.inv) continue; // sloped cells are drawn as wedges
    const quarter = !!(bricks[id]?.quarter || bricks[id]?.half);
    if (bricks[id]?.cutHalf?.(x, z)) continue; // cut wedge cells are drawn as triangles
    const gap = bricks[id]?.archGap?.(x, z);
    for (let d = 0; d < 6; d++) {
      // An arch's open cells keep only their studded top; the curve and its sides are drawn separately.
      if (gap && d !== 2) continue;
      // An inverted slope's sloped cell keeps only its flat studded top as a grid face.
      if (inWedge && d !== 2) continue;
      // Quarter discs are drawn whole as curves; only their bottom stays a grid face.
      if (quarter && d !== 3) continue;
      const { n, a, b } = DIRS[d];
      if (bricks[id]?.wingInner?.(x, z, n[0], n[2])) continue; // inside a wing plate's cut column
      const next = at(x + n[0], y + n[1], z + n[2]);
      // A square cell under a curved part shows past the curve: keep its top.
      // So does a cell under a cut wedge cell (the cut shows half of its top).
      const halfAbove = d === 2 && next >= 0 && bricks[next]?.cutHalf?.(x, z) && !bricks[id]?.cutHalf?.(x, z);
      const roundAbove = d === 2 && next >= 0 && bricks[next]?.cs >= 4 && bricks[id]?.cs !== bricks[next]?.cs; // a big round part doesn't fill its square
      const seeThrough = next >= 0 && next !== id && partial[idx(x + n[0], y + n[1], z + n[2])] && !partial[idx(x, y, z)];
      if (next >= 0 && !seeThrough && !(d === 2 && (bricks[next]?.quarter || bricks[next]?.half) && !quarter) && !halfAbove && !roundAbove) continue;
      // Edge flags: draw an outline only where the neighbouring face belongs to another brick.
      const same = (o) => at(x + o[0], y + o[1], z + o[2]) === id && at(x + o[0] + n[0], y + o[1] + n[1], z + o[2] + n[2]) < 0;
      const edges = [!same([-a[0], -a[1], -a[2]]), !same(a), !same([-b[0], -b[1], -b[2]]), !same(b)];
      faces.push({ x, y, z, d, id, edges });
    }
  }
  return faces;
}

export function createViewer(canvas, { colorOf, background = () => '#e3dec9' }) {
  const ctx = canvas.getContext('2d');
  const view = { yaw: -0.6, pitch: 0.45, zoom: 1 };
  let model = null;
  let bricks = [];
  let tiled = new Set();
  let byId = [];
  let faces = [];
  let layerLimit = Infinity;
  let currentLayer = -1;
  let spinning = false;
  let frame = 0;

  function setModel(m, { maxLayer = Infinity, current = -1 } = {}) {
    model = m;
    bricks = m ? decodeModel(m) : [];
    tiled = new Set();
    if (m) for (const t of decodeFinish(m)) if (t.facing === 0) for (let dx = 0; dx < t.sx; dx++) for (let dz = 0; dz < t.sz; dz++) tiled.add(`${t.x + dx},${t.y},${t.z + dz}`);
    byId = bricks;
    layerLimit = maxLayer;
    currentLayer = current;
    faces = m ? buildFaces(m, bricks, maxLayer) : [];
    draw();
  }

  function setLayer(maxLayer, current) {
    if (!model) return;
    layerLimit = maxLayer;
    currentLayer = current;
    faces = buildFaces(model, bricks, maxLayer);
    draw();
  }

  const shade = (hex, f, mix = 0, bg = [0, 0, 0]) => {
    const r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255;
    const c = [r, g, b].map((v, i) => Math.round(Math.min(255, v * f) * (1 - mix) + bg[i] * mix));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  };

  function draw() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = canvas.clientWidth || canvas.width;
    const cssH = canvas.clientHeight || canvas.height;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = background();
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!model || faces.length === 0) return;
    const hs = model.layerMm / 8;
    // Over a base plate, layer 0 is a plate (a third of a layer) and everything above it sits that much lower.
    const ly = (y) => (!model.baseLayer ? y : y <= 1 ? y / 3 : y - 2 / 3);
    const { width: W, depth: D } = model;
    const H = ly(model.layers);
    const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    const rot = (x, y, z) => {
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      return [x1, y * cp + z1 * sp, -y * sp + z1 * cp];
    };
    const radius = Math.hypot(W, H * hs, D) / 2 || 1;
    const scale = (Math.min(canvas.width, canvas.height) / (2 * radius)) * 0.92 * view.zoom;
    const ox = canvas.width / 2, oy = canvas.height / 2;
    const toScreen = (x, y, z) => {
      const p = rot(x - W / 2, ly(y) * hs - (H * hs) / 2, z - D / 2);
      return [ox + p[0] * scale, oy - p[1] * scale, p[2]];
    };
    const light = (() => { const l = [-0.35, 0.75, -0.55]; const m = Math.hypot(...l); return l.map((v) => v / m); })();
    const normals = DIRS.map(({ n }) => rot(n[0], n[1], n[2]));
    const list = [];
    for (const f of faces) {
      const nr = normals[f.d];
      if (nr[2] > 1e-6) continue; // faces pointing away
      const { n, a, b } = DIRS[f.d];
      const base = [f.x + (n[0] > 0 ? 1 : 0), f.y + (n[1] > 0 ? 1 : 0), f.z + (n[2] > 0 ? 1 : 0)];
      const corner = (i, j) => toScreen(base[0] + a[0] * i + b[0] * j, base[1] + a[1] * i + b[1] * j, base[2] + a[2] * i + b[2] * j);
      const pts = [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)];
      const depth = (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4;
      list.push({ f, pts, depth, nr, brick: byId[f.id] });
    }
    // Round parts: an eight-sided column instead of a cube.
    for (const br of byId) {
      if (!br.column || br.y > layerLimit) continue;
      const cs = br.cs, sides = 8 * cs, r0 = cs * 0.5 - 0.02;
      const ang = Array.from({ length: sides + 1 }, (_, k) => (k + 0.5) * 2 * Math.PI / sides);
      const cx = br.column[0] + cs * 0.5, cz = br.column[1] + cs * 0.5, y0 = br.y, y1 = br.y + br.h;
      // A dome rises straight a little, then curves in to its stud; a cone narrows straight to its stud.
      const rTop = cs === 2 ? 0.3 : 0.2;
      const rings = br.dome
        ? [[y0, r0], [y0 + 0.25, r0], ...[1, 2, 3, 4].map((k) => { const t = (k * Math.PI) / 8; return [y0 + 0.25 + 0.75 * Math.sin(t), Math.max(rTop, r0 * Math.cos(t))]; })]
        : [[y0, r0], [y1, br.cone ? rTop : r0]];
      const pt = (a, y, r = rings[rings.length - 1][1]) => toScreen(cx + r * Math.cos(a), y, cz + r * Math.sin(a));
      for (let i = 0; i + 1 < rings.length; i++) {
        const [ya, ra] = rings[i], [yb, rb] = rings[i + 1];
        const tilt = Math.atan2(ra - rb, (yb - ya) * hs);
        for (let k = 0; k < sides; k++) {
          const mid = (ang[k] + ang[k + 1]) / 2;
          const nr = rot(Math.cos(mid) * Math.cos(tilt), Math.sin(tilt), Math.sin(mid) * Math.cos(tilt));
          if (nr[2] > 1e-6) continue;
          const pts = [pt(ang[k], ya, ra), pt(ang[k + 1], ya, ra), pt(ang[k + 1], yb, rb), pt(ang[k], yb, rb)];
          list.push({ f: null, pts, depth: pts.reduce((s, p) => s + p[2], 0) / 4, nr, brick: br });
        }
      }
      const up = normals[2];
      if (up[2] <= 1e-6) {
        const pts = ang.slice(0, sides).map((a) => pt(a, y1));
        // A 2x2 round part has four studs; a 1x1's single stud is drawn with the top.
        const studs = cs >= 2 && !br.cone ? Array.from({ length: cs * cs }, (_, k) => [br.column[0] + (k % cs), br.column[1] + Math.floor(k / cs)]).filter(([a, b]) => (!br.covers || br.covers(a, b)) && (!br.stud || br.stud(a, b))) : undefined;
        list.push({ f: null, top: true, pts, studs, depth: pts.reduce((s, p) => s + p[2], 0) / sides - 1e-3, nr: up, brick: br });
      }
    }
    // Half-round plates: a half disc around the middle of the flat side.
    for (const br of byId) {
      const hd = br.half;
      if (!hd || br.y > layerLimit) continue;
      const y0 = br.y, y1 = br.y + br.h, seg = 32, ax0 = -hd.dz, az0 = hd.dx;
      const arc = Array.from({ length: seg + 1 }, (_, i) => { const t = (i * Math.PI) / seg; return [hd.hx + 4 * (ax0 * Math.cos(t) + hd.dx * Math.sin(t)), hd.hz + 4 * (az0 * Math.cos(t) + hd.dz * Math.sin(t))]; });
      for (let i = 0; i < seg; i++) {
        const [ax, az] = arc[i], [bx, bz] = arc[i + 1];
        const mx = (ax + bx) / 2 - hd.hx, mz = (az + bz) / 2 - hd.hz, m = Math.hypot(mx, mz);
        const nr = rot(mx / m, 0, mz / m);
        if (nr[2] > 1e-6) continue;
        const pts = [toScreen(ax, y0, az), toScreen(bx, y0, bz), toScreen(bx, y1, bz), toScreen(ax, y1, az)];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((s, p) => s + p[2], 0) / 4, nr, brick: br });
      }
      const nf = rot(-hd.dx, 0, -hd.dz);
      if (nf[2] <= 1e-6) {
        const [sx0, sz0] = arc[0], [ex, ez] = arc[seg];
        const pts = [toScreen(sx0, y0, sz0), toScreen(ex, y0, ez), toScreen(ex, y1, ez), toScreen(sx0, y1, sz0)];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((s, p) => s + p[2], 0) / 4 + 0.02, nr: nf, brick: br });
      }
      const up = normals[2];
      if (up[2] <= 1e-6) {
        const pts = arc.map(([x, z]) => toScreen(x, y1, z));
        const studs = [];
        for (let dz = 0; dz < br.sz; dz++) for (let dx = 0; dx < br.sx; dx++) if (Math.hypot(br.x + dx + 0.5 - hd.hx, br.z + dz + 0.5 - hd.hz) <= 3.6) studs.push([br.x + dx, br.z + dz]);
        list.push({ f: null, top: true, studs, pts, depth: pts.reduce((s, p) => s + p[2], 0) / pts.length - 1e-3, nr: up, brick: br });
      }
    }
    // Round-corner plates and bricks: a quarter disc of radius k around its square inner corner.
    for (const br of byId) {
      const q = br.quarter;
      if (!q || br.y > layerLimit) continue;
      const y0 = br.y, y1 = br.y + br.h, seg = 4 * q.k;
      const arc = Array.from({ length: seg + 1 }, (_, i) => { const t = (i * Math.PI) / 2 / seg; return [q.icx + q.rx * q.k * Math.cos(t), q.icz + q.rz * q.k * Math.sin(t)]; });
      for (let i = 0; i < seg; i++) {
        const [ax, az] = arc[i], [bx, bz] = arc[i + 1];
        const mx = (ax + bx) / 2 - q.icx, mz = (az + bz) / 2 - q.icz, m = Math.hypot(mx, mz);
        const nr = rot(mx / m, 0, mz / m);
        if (nr[2] > 1e-6) continue;
        const pts = [toScreen(ax, y0, az), toScreen(bx, y0, bz), toScreen(bx, y1, bz), toScreen(ax, y1, az)];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((s, p) => s + p[2], 0) / 4, nr, brick: br });
      }
      // The two straight sides.
      for (const [sx, sz] of [[1, 0], [0, 1]]) {
        const nr = rot(-q.rx * sz, 0, -q.rz * sx);
        if (nr[2] > 1e-6) continue;
        const ex = q.icx + q.rx * q.k * sx, ez = q.icz + q.rz * q.k * sz;
        const pts = [toScreen(q.icx, y0, q.icz), toScreen(ex, y0, ez), toScreen(ex, y1, ez), toScreen(q.icx, y1, q.icz)];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((s, p) => s + p[2], 0) / 4 + 0.02, nr, brick: br });
      }
      const up = normals[2];
      if (up[2] <= 1e-6) {
        const pts = [toScreen(q.icx, y1, q.icz), ...arc.map(([x, z]) => toScreen(x, y1, z))];
        const studs = [];
        for (let dz = 0; dz < br.sz; dz++) for (let dx = 0; dx < br.sx; dx++) if (br.covers(br.x + dx, br.z + dz)) studs.push([br.x + dx, br.z + dz]);
        list.push({ f: null, top: true, studs, pts, depth: pts.reduce((s, p) => s + p[2], 0) / pts.length - 1e-3, nr: up, brick: br });
      }
    }
    // Slopes: the sloped cell is a wedge, from the top at the stud side down to a low lip on the outer side.
    for (const br of byId) {
      if (br.y > layerLimit) continue;
      for (const wg of br.halves ?? (br.wedge ? [br.wedge] : [])) {
      const y0 = br.y, y1 = br.y + br.h, yl = y0 + (wg.onPlate ? 0.36 : 0.17) * br.h; // a long curved slope is a full brick tall with a low lip
      const L = wg.dx !== 0 ? wg.sx : wg.sz, V = wg.dx !== 0 ? wg.sz : wg.sx;
      const P = (u, v, y) => {
        const x = wg.dx > 0 ? wg.x + u : wg.dx < 0 ? wg.x + L - u : wg.x + v;
        const z = wg.dz > 0 ? wg.z + u : wg.dz < 0 ? wg.z + L - u : wg.z + v;
        return toScreen(x, wg.inv ? y0 + y1 - y : y, z);
      };
      const across = wg.dx !== 0 ? [0, 0, 1] : [1, 0, 0];
      // Profile: straight for 45° slopes, a quarter curve for curved ones.
      const n = wg.curved ? 6 : 1;
      const prof = Array.from({ length: n + 1 }, (_, k) => { const t = k / n; return [t * L, wg.curved ? yl + (y1 - yl) * Math.sqrt(1 - t * t) : y1 + (yl - y1) * t]; });
      const polys = [];
      for (let k = 0; k < n; k++) {
        const [u0, h0] = prof[k], [u1, h1] = prof[k + 1];
        const rise = (h0 - h1) * hs, run = u1 - u0, m = Math.hypot(rise, run);
        polys.push([[P(u0, 0, h0), P(u0, V, h0), P(u1, V, h1), P(u1, 0, h1)], [wg.dx * rise / m, run / m, wg.dz * rise / m]]);
      }
      polys.push([[P(L, 0, y0), P(L, V, y0), P(L, V, yl), P(L, 0, yl)], [wg.dx, 0, wg.dz]]);
      const side = (v) => [P(0, v, y0), P(L, v, y0), ...prof.slice().reverse().map(([u, h]) => P(u, v, h))];
      polys.push([side(0), across.map((q) => -q)], [side(V), across]);
      if (wg.curved && !wg.inv) polys.push([[P(0, 0, y0), P(0, V, y0), P(0, V, y1), P(0, 0, y1)], [-wg.dx, 0, -wg.dz]]);
      for (const [pts, n] of polys) {
        const nr = rot(n[0], wg.inv ? -n[1] : n[1], n[2]);
        if (nr[2] > 1e-6) continue;
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((s, p) => s + p[2], 0) / pts.length, nr, brick: br });
      }
      }
    }
    // Cut-corner wedge plates: each cut cell is a triangle (its outer corner cut off) with a diagonal side.
    for (const br of byId) {
      if (!br.cut || br.y > layerLimit) continue;
      const { rx, rz } = br.cut;
      const y0 = br.y, y1 = br.y + br.h;
      for (let cz = br.z; cz < br.z + br.sz; cz++) for (let cx = br.x; cx < br.x + br.sx; cx++) {
        if (!br.cutHalf(cx, cz)) continue;
        const ox = rx > 0 ? cx + 1 : cx, oz = rz > 0 ? cz + 1 : cz, ix = rx > 0 ? cx : cx + 1, iz = rz > 0 ? cz : cz + 1;
        const up = normals[2];
        if (up[2] <= 1e-6) {
          const pts = [toScreen(ox, y1, iz), toScreen(ix, y1, iz), toScreen(ix, y1, oz)];
          list.push({ f: null, wedge: true, pts, depth: pts.reduce((q, p) => q + p[2], 0) / 3 - 1e-3, nr: up, brick: br });
        }
        const nr = rot(rx / Math.SQRT2, 0, rz / Math.SQRT2);
        if (nr[2] <= 1e-6) {
          const pts = [toScreen(ox, y0, iz), toScreen(ix, y0, oz), toScreen(ix, y1, oz), toScreen(ox, y1, iz)];
          list.push({ f: null, wedge: true, pts, depth: pts.reduce((q, p) => q + p[2], 0) / 4, nr, brick: br });
        }
      }
    }
    // Wing plates: the cut column is a triangle from the narrow end's inner corner to the wide end's outer corner.
    for (const br of byId) {
      const wd = br.wingDir;
      if (!wd || br.y > layerLimit) continue;
      const { ox, oz, ax, az } = wd, y0 = br.y, y1 = br.y + br.h, alongX = ox === 0;
      const e = (alongX ? br.z : br.x) + 1;
      const outer = alongX ? (oz > 0 ? br.z + 2 : br.z) : (ox > 0 ? br.x + 2 : br.x);
      const sa = alongX ? ax : az, base = alongX ? br.x : br.z;
      const nEnd = sa > 0 ? base : base + 2, mEnd = sa > 0 ? base + 2 : base;
      const P = (u, v) => (alongX ? [u, v] : [v, u]);
      const p0 = P(nEnd, e), p1 = P(mEnd, outer), p2 = P(mEnd, e);
      const up = normals[2];
      if (up[2] <= 1e-6) {
        const pts = [toScreen(p0[0], y1, p0[1]), toScreen(p1[0], y1, p1[1]), toScreen(p2[0], y1, p2[1])];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((q, p) => q + p[2], 0) / 3 - 1e-3, nr: up, brick: br });
      }
      let nx = p1[1] - p0[1], nz = -(p1[0] - p0[0]);
      if (nx * ox + nz * oz < 0) { nx = -nx; nz = -nz; }
      const nl = Math.hypot(nx, nz), nr = rot(nx / nl, 0, nz / nl);
      if (nr[2] <= 1e-6) {
        const pts = [toScreen(p0[0], y0, p0[1]), toScreen(p1[0], y0, p1[1]), toScreen(p1[0], y1, p1[1]), toScreen(p0[0], y1, p0[1])];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((q, p) => q + p[2], 0) / 4, nr, brick: br });
      }
      const wx = br.x + (ox > 0 ? 1 : 0) + (ax > 0 ? 1 : 0), wz = br.z + (oz > 0 ? 1 : 0) + (az > 0 ? 1 : 0);
      const ne = rot(ax, 0, az);
      const past = byId.some((o) => o && o.y <= br.y && br.y < o.y + o.h && (o.covers ? o.covers(wx + ax, wz + az) : wx + ax >= o.x && wx + ax < o.x + o.sx && wz + az >= o.z && wz + az < o.z + o.sz));
      if (ne[2] <= 1e-6 && !past) {
        const pts = [toScreen(p2[0], y0, p2[1]), toScreen(p1[0], y0, p1[1]), toScreen(p1[0], y1, p1[1]), toScreen(p2[0], y1, p2[1])];
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((q, p) => q + p[2], 0) / 4, nr: ne, brick: br });
      }
    }
    // Arches: the sides over the opening follow the curve, and the curve's underside is drawn as a strip.
    for (const br of byId) {
      if (!br.arch || br.y > layerLimit) continue;
      const alongX = br.arch.alongX;
      const g0 = 1, g1 = (alongX ? br.sx : br.sz) - 1;
      const y0 = br.y, y1 = y0 + br.h, ya = y0 + (br.h > 1 ? 1.67 : 0.68), top = y1 - 1;
      const P = (u, v, y) => (alongX ? toScreen(br.x + u, y, br.z + v) : toScreen(br.x + v, y, br.z + u));
      const n = 10;
      const curve = Array.from({ length: n + 1 }, (_, k) => { const u = g0 + ((g1 - g0) * k) / n; const t = (2 * u - g0 - g1) / (g1 - g0); return [u, y0 + (ya - y0) * Math.sqrt(Math.max(0, 1 - t * t))]; });
      const polys = [];
      const mid = (alongX ? br.x : br.z) + Math.floor((g0 + g1) / 2);
      for (const v of [0, 1]) {
        const s = v === 0 ? -1 : 1;
        // A side against another part (an arch beside it in a thick wall) is hidden.
        const cx = alongX ? mid : br.x + s, cz = alongX ? br.z + s : mid;
        if (byId.some((o) => o !== br && o.y <= top && o.y + o.h > top && cx >= o.x && cx < o.x + o.sx && cz >= o.z && cz < o.z + o.sz)) continue;
        const pts = [...curve.map(([u, h]) => P(u, v, h)), P(g1, v, y1), P(g0, v, y1)];
        polys.push([pts, alongX ? [0, 0, s] : [s, 0, 0]]);
      }
      for (let k = 0; k < n; k++) {
        const [u0, h0] = curve[k], [u1, h1] = curve[k + 1];
        const rise = (h1 - h0) * hs, run = u1 - u0, m = Math.hypot(rise, run);
        const nu = rise / m, ny = -run / m;
        polys.push([[P(u0, 0, h0), P(u0, 1, h0), P(u1, 1, h1), P(u1, 0, h1)], alongX ? [nu, ny, 0] : [0, ny, nu]]);
      }
      for (const [pts, nn] of polys) {
        const nr = rot(nn[0], nn[1], nn[2]);
        if (nr[2] > 1e-6) continue;
        list.push({ f: null, wedge: true, pts, depth: pts.reduce((q, p) => q + p[2], 0) / pts.length, nr, brick: br });
      }
    }
    list.sort((p, q) => q.depth - p.depth);
    const studR = scale * 0.3;
    const studR0 = studR;
    const bgRgb = (() => { const m = /#(..)(..)(..)/.exec(background()); return m ? [1, 2, 3].map((i) => parseInt(m[i], 16)) : [227, 222, 201]; })();
    ctx.lineJoin = 'round';
    for (const { f, pts, nr, brick, top, wedge, studs } of list) {
      const lit = Math.max(0, nr[0] * light[0] + nr[1] * light[1] + nr[2] * light[2]);
      const fade = currentLayer >= 0 && brick.y < currentLayer ? 0.55 : 0;
      const hex = colorOf(brick.color);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      // Gentle shading, so colors on screen stay close to the real brick colors.
      ctx.fillStyle = shade(hex, 0.78 + 0.3 * lit, fade, bgRgb);
      ctx.fill();
      if (!f) {
        if (wedge) {
          ctx.strokeStyle = currentLayer >= 0 && brick.floating && brick.y === currentLayer ? '#e11d48' : shade(hex, 0.45, fade, bgRgb);
          ctx.lineWidth = Math.max(0.6, Math.min(2, scale / 18));
          ctx.stroke();
          continue;
        }
        if (!top) continue;
        ctx.strokeStyle = currentLayer >= 0 && brick.floating && brick.y === currentLayer ? '#e11d48' : shade(hex, 0.45, fade, bgRgb);
        ctx.lineWidth = Math.max(0.6, Math.min(2, scale / 18));
        ctx.stroke();
        const ty = brick.y + brick.h - 1;
        if (studs) {
          if (studR > 2.2 && nr[2] < -0.15) for (const [sx, sz] of studs) if (!tiled.has(`${sx},${ty},${sz}`)) {
            const c = toScreen(sx + 0.5, ty + 1, sz + 0.5);
            const upc = toScreen(sx + 0.5, ty + 1 + 0.21 / hs, sz + 0.5);
            ctx.fillStyle = shade(hex, 0.7, fade, bgRgb);
            ctx.beginPath(); ctx.ellipse(c[0], c[1], studR, Math.max(0.5, Math.abs(nr[2]) * studR), 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = shade(hex, 1.15, fade, bgRgb);
            ctx.beginPath(); ctx.ellipse(upc[0], upc[1], studR, Math.max(0.5, Math.abs(nr[2]) * studR), 0, 0, Math.PI * 2); ctx.fill();
          }
          continue;
        }
        const [kx, kz] = brick.column;
        if (studR > 2.2 && nr[2] < -0.15 && brick.round && !tiled.has(`${kx},${ty},${kz}`)) {
          const studR = brick.cone ? studR0 * 0.55 : studR0;
          const half = (brick.cs ?? 1) * 0.5; // a 2x2 cone's one stud sits at its centre
          const c = toScreen(kx + half, ty + 1, kz + half);
          const upc = toScreen(kx + half, ty + 1 + 0.21 / hs, kz + half);
          ctx.fillStyle = shade(hex, 0.7, fade, bgRgb);
          ctx.beginPath(); ctx.ellipse(c[0], c[1], studR, Math.max(0.5, Math.abs(nr[2]) * studR), 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = shade(hex, 1.15, fade, bgRgb);
          ctx.beginPath(); ctx.ellipse(upc[0], upc[1], studR, Math.max(0.5, Math.abs(nr[2]) * studR), 0, 0, Math.PI * 2); ctx.fill();
        }
        continue;
      }
      // Outline: edges 0..3 are (-a), (+a), (-b), (+b) -> corner pairs.
      const pairs = [[3, 0], [1, 2], [0, 1], [2, 3]];
      ctx.strokeStyle = currentLayer >= 0 && brick.floating && brick.y === currentLayer ? '#e11d48' : shade(hex, 0.45, fade, bgRgb);
      ctx.lineWidth = Math.max(0.6, Math.min(2, scale / 18));
      ctx.beginPath();
      pairs.forEach(([p, q], k) => {
        if (!f.edges[k]) return;
        ctx.moveTo(pts[p][0], pts[p][1]);
        ctx.lineTo(pts[q][0], pts[q][1]);
      });
      ctx.stroke();
      if (f.d === 2 && studR > 2.2 && nr[2] < -0.15 && !tiled.has(`${f.x},${f.y},${f.z}`)) {
        const c = toScreen(f.x + 0.5, f.y + 1, f.z + 0.5);
        const up = toScreen(f.x + 0.5, f.y + 1 + 0.21 / hs, f.z + 0.5);
        ctx.fillStyle = shade(hex, 0.7, fade, bgRgb);
        ctx.beginPath(); ctx.ellipse(c[0], c[1], studR, Math.max(0.5, Math.abs(-nr[2]) * studR), 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = shade(hex, 1.15, fade, bgRgb);
        ctx.beginPath(); ctx.ellipse(up[0], up[1], studR, Math.max(0.5, Math.abs(-nr[2]) * studR), 0, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function spinLoop() {
    if (!spinning) return;
    view.yaw += 0.012;
    draw();
    frame = requestAnimationFrame(spinLoop);
  }

  let drag = null;
  const pointers = new Map();
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    drag = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch, dist: null, zoom: view.zoom };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || !pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size === 2) {
      const [p, q] = [...pointers.values()];
      const dist = Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (drag.dist === null) drag.dist = dist;
      view.zoom = Math.min(6, Math.max(0.3, drag.zoom * (dist / drag.dist)));
    } else {
      view.yaw = drag.yaw + (e.clientX - drag.x) * 0.01;
      view.pitch = Math.min(1.55, Math.max(-1.55, drag.pitch + (e.clientY - drag.y) * 0.01));
    }
    draw();
  });
  const end = (e) => { pointers.delete(e.pointerId); if (pointers.size === 0) drag = null; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    view.zoom = Math.min(6, Math.max(0.3, view.zoom * Math.exp(-e.deltaY * 0.0015)));
    draw();
  }, { passive: false });
  window.addEventListener('resize', () => draw());

  return {
    setModel,
    setLayer,
    draw,
    preset(name) {
      const p = { front: [0, 0], side: [Math.PI / 2, 0], top: [0, Math.PI / 2 - 0.0001], iso: [-0.6, 0.45] }[name];
      if (!p) return;
      [view.yaw, view.pitch] = p;
      view.zoom = 1;
      draw();
    },
    spin(on) {
      spinning = on;
      cancelAnimationFrame(frame);
      if (on) spinLoop();
    },
    get view() { return { ...view }; },
  };
}
