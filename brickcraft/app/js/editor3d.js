// Layer-by-layer editor. Edits are cell changes on top of the carved model (index -> color, 0 = empty),
// sent to the engine as "w,h,d;index:color,..." so the build, parts list, guide and exports all follow them.

export function decodeCells(model) {
  const out = new Int32Array(model.width * model.layers * model.depth);
  let at = 0;
  for (let i = 0; i < model.cells.length; i += 2) { out.fill(model.cells[i], at, at + model.cells[i + 1]); at += model.cells[i + 1]; }
  return out;
}

export function encodeEdits(dims, changes) {
  return `${dims.width},${dims.layers},${dims.depth};${[...changes.entries()].sort((a, b) => a[0] - b[0]).map(([i, c]) => `${i}:${c}`).join(',')}`;
}

export function decodeEdits(text) {
  const m = /^(\d{1,3}),(\d{1,3}),(\d{1,3});([\d:,]*)$/.exec(String(text ?? ''));
  if (!m) return null;
  const changes = new Map();
  for (const item of m[4].split(',').filter(Boolean)) { const [i, c] = item.split(':').map(Number); if (Number.isInteger(i) && Number.isInteger(c)) changes.set(i, c); }
  return { width: +m[1], layers: +m[2], depth: +m[3], changes };
}

/**
 * `getModel()` returns the current model; `onChange(editsText)` asks for a rebuild.
 * `colors` is the catalog (id -> {name, hex, css}); `palette()` lists ids to offer first.
 */
export function createEditor({ el, host, getModel, getEdits = () => '', colors, palette, onChange, notify }) {
  let layer = 0; let tool = 'paint'; let current = null; let dims = null;
  let changes = new Map(); const undo = []; const redo = [];
  let cells = null; let painting = null;

  const canvas = el('canvas', { class: 'plan edit-canvas', role: 'img', 'aria-label': 'Layer to edit, seen from above. Click or drag on cells.' });
  const layerRange = el('input', { type: 'range', min: '1', max: '1', value: '1', 'aria-label': 'Layer to edit' });
  const layerLabel = el('strong');
  const swatches = el('div', { class: 'edit-swatches', role: 'radiogroup', 'aria-label': 'Color' });
  const status = el('p', { class: 'hint' });
  const toolButtons = {};
  const TOOLS = [['paint', 'Paint'], ['add', 'Add'], ['erase', 'Erase'], ['pick', 'Pick color']];

  function sameDims(m) { return dims && m && dims.width === m.width && dims.layers === m.layers && dims.depth === m.depth; }

  function load(model, text) {
    const parsed = decodeEdits(text);
    dims = model ? { width: model.width, layers: model.layers, depth: model.depth } : null;
    changes = parsed && model && parsed.width === model.width && parsed.layers === model.layers && parsed.depth === model.depth ? parsed.changes : new Map();
    undo.length = 0; redo.length = 0;
  }

  function apply(index, color) {
    if (!painting) painting = new Map();
    const before = changes.has(index) ? changes.get(index) : undefined;
    if (!painting.has(index)) painting.set(index, before);
    changes.set(index, color);
    cells[index] = color;
  }

  function finishStroke() {
    if (!painting || painting.size === 0) { painting = null; return; }
    undo.push(painting); redo.length = 0; painting = null;
    onChange(encodeEdits(dims, changes));
    render();
  }

  function step(from, to) {
    const batch = from.pop();
    if (!batch) return;
    const back = new Map();
    for (const [i, prev] of batch) { back.set(i, changes.has(i) ? changes.get(i) : undefined); if (prev === undefined) changes.delete(i); else changes.set(i, prev); }
    to.push(back);
    onChange(encodeEdits(dims, changes));
  }

  function cellAt(ev) {
    const m = getModel(); if (!m) return null;
    const r = canvas.getBoundingClientRect();
    const s = Number(canvas.dataset.cell); const ox = Number(canvas.dataset.ox); const oy = Number(canvas.dataset.oy);
    const x = Math.floor((ev.clientX - r.left - ox) / s);
    const zRow = Math.floor((ev.clientY - r.top - oy) / s);
    const z = m.depth - 1 - zRow;
    if (x < 0 || z < 0 || x >= m.width || z >= m.depth) return null;
    return (layer * m.depth + z) * m.width + x;
  }

  function use(ev) {
    const i = cellAt(ev); if (i === null) return;
    const has = cells[i] !== 0;
    if (tool === 'pick') { if (has) { current = cells[i]; tool = 'paint'; render(); } return; }
    if (tool === 'erase') { if (has) apply(i, 0); }
    else if (tool === 'paint') { if (has && current && cells[i] !== current) apply(i, current); }
    else if (tool === 'add') { if (!has && current) apply(i, current); }
    draw();
  }

  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); painting = new Map(); use(e); });
  canvas.addEventListener('pointermove', (e) => { if (painting) use(e); });
  const end = () => finishStroke();
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  function draw() {
    const m = getModel();
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = canvas.clientWidth || 600;
    if (!m) { canvas.width = cssW * dpr; canvas.height = 80 * dpr; ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
    const pad = 10;
    const s = Math.max(6, Math.min(30, (cssW - pad * 2) / m.width, ((window.innerHeight || 800) * 0.55) / m.depth));
    const cssH = m.depth * s + pad * 2;
    canvas.style.height = `${cssH}px`;
    canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ox = (cssW - m.width * s) / 2; const oy = pad;
    Object.assign(canvas.dataset, { cell: String(s), ox: String(ox), oy: String(oy) });
    const styles = getComputedStyle(document.documentElement);
    ctx.fillStyle = styles.getPropertyValue('--surface').trim() || '#fff';
    ctx.fillRect(0, 0, cssW, cssH);
    const idx = (x, y, z) => (y * m.depth + z) * m.width + x;
    for (let z = 0; z < m.depth; z++) for (let x = 0; x < m.width; x++) {
      const px = ox + x * s; const py = oy + (m.depth - 1 - z) * s;
      const c = cells[idx(x, layer, z)];
      const below = layer > 0 ? cells[idx(x, layer - 1, z)] : 0;
      if (c) {
        ctx.fillStyle = colors.get(c)?.css ?? '#999';
        ctx.fillRect(px, py, s, s);
        if (s >= 10) { ctx.beginPath(); ctx.arc(px + s / 2, py + s / 2, s * 0.3, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.stroke(); }
        if (changes.has(idx(x, layer, z))) { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(px + 1, py + 1, Math.max(3, s * 0.18), Math.max(3, s * 0.18)); }
      } else if (below) {
        ctx.fillStyle = colors.get(below)?.css ?? '#999';
        ctx.globalAlpha = 0.22; ctx.fillRect(px, py, s, s); ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = 'rgba(128,128,128,.35)'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
    }
    ctx.fillStyle = styles.getPropertyValue('--muted').trim() || '#666';
    ctx.font = '700 10px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FRONT', ox + (m.width * s) / 2, oy + m.depth * s + 9);
  }

  function render() {
    const m = getModel();
    if (!m) { host.replaceChildren(el('p', { class: 'hint', text: 'Build a model first, then edit it here.' })); return; }
    if (!sameDims(m)) load(m, getEdits());
    cells = decodeCells(m);
    layer = Math.min(layer, m.layers - 1);
    layerRange.max = String(m.layers); layerRange.value = String(layer + 1);
    layerLabel.textContent = `Layer ${layer + 1} of ${m.layers}`;
    const ids = [...new Set([...palette(), ...cells.filter(Boolean)])];
    if (!current || !ids.includes(current)) current = cells.find(Boolean) || ids[0];
    swatches.replaceChildren(...ids.map((id) => {
      const b = el('button', { type: 'button', class: `edit-swatch${id === current ? ' on' : ''}`, role: 'radio', 'aria-checked': String(id === current), title: colors.get(id)?.name ?? String(id), 'aria-label': colors.get(id)?.name ?? String(id), onclick: () => { current = id; if (tool === 'erase' || tool === 'pick') tool = 'paint'; render(); } });
      b.style.background = colors.get(id)?.css ?? '#999';
      return b;
    }));
    for (const [t] of TOOLS) toolButtons[t].classList.toggle('on', t === tool);
    status.textContent = `${changes.size} cell${changes.size === 1 ? '' : 's'} changed. ${tool === 'add' ? 'Click empty cells to add bricks.' : tool === 'erase' ? 'Click cells to remove them.' : tool === 'pick' ? 'Click a cell to use its color.' : `Painting with ${colors.get(current)?.name ?? 'this color'}.`}`;
    draw();
  }

  const toolbar = el('div', { class: 'btn-row edit-tools' }, ...TOOLS.map(([t, label]) => (toolButtons[t] = el('button', { type: 'button', class: 'btn ghost', text: label, onclick: () => { tool = t; render(); } }))),
    el('button', { type: 'button', class: 'btn ghost', text: 'Undo', onclick: () => { step(undo, redo); } }),
    el('button', { type: 'button', class: 'btn ghost', text: 'Redo', onclick: () => { step(redo, undo); } }),
    el('button', { type: 'button', class: 'btn ghost', text: 'Reset edits', onclick: () => { if (!changes.size) return; undo.push(new Map([...changes.keys()].map((i) => [i, changes.get(i)]))); changes = new Map(); redo.length = 0; onChange(encodeEdits(dims, changes)); notify('Edits cleared. Undo brings them back.'); } }));
  const nav = el('div', { class: 'stepper' },
    el('button', { type: 'button', class: 'btn ghost', text: 'Down', onclick: () => { layer = Math.max(0, layer - 1); render(); } }),
    layerRange,
    el('button', { type: 'button', class: 'btn ghost', text: 'Up', onclick: () => { const m = getModel(); layer = Math.min((m?.layers ?? 1) - 1, layer + 1); render(); } }));
  layerRange.addEventListener('input', () => { layer = Number(layerRange.value) - 1; render(); });

  host.replaceChildren(layerLabel, nav, toolbar, swatches, canvas, status);
  window.addEventListener('resize', () => { if (host.offsetParent) draw(); });

  return {
    render,
    /** Called with the saved edits text when a project opens, and with '' for a new model. */
    load(model, text) { load(model, text); },
    get text() { return dims && changes.size ? encodeEdits(dims, changes) : ''; },
    /** Replaces all edits at once (an AI edit) as one Undo step. Returns false when the size doesn't match. */
    replace(model, text) {
      const parsed = decodeEdits(text);
      if (!model || !parsed || parsed.width !== model.width || parsed.layers !== model.layers || parsed.depth !== model.depth) return false;
      if (!sameDims(model)) load(model, getEdits());
      const batch = new Map();
      for (const i of new Set([...changes.keys(), ...parsed.changes.keys()])) batch.set(i, changes.has(i) ? changes.get(i) : undefined);
      changes = parsed.changes; undo.push(batch); redo.length = 0;
      onChange(encodeEdits(dims, changes));
      return true;
    },
    undo() { step(undo, redo); },
    redo() { step(redo, undo); },
    reset() { if (!changes.size) return; undo.push(new Map([...changes.keys()].map((i) => [i, changes.get(i)]))); changes = new Map(); redo.length = 0; onChange(encodeEdits(dims, changes)); },
    get canUndo() { return undo.length > 0; },
    get canRedo() { return redo.length > 0; },

  };
}
