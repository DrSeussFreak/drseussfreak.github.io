// BrickCraft web UI. All text from files, AI, or the engine is written with textContent.
import * as helpers from './engine.js';
import { PROVIDERS, PROVIDER_IDS, createTransport } from './ai.js';
import { UserError, redact, validateImageBytes } from './security.js';
import { SCENE_LIMITS, paintScene } from './drawing.js';
import { KeyStore, MIN_PASSPHRASE, clearVault, decryptKeys, encryptKeys, readVault, writeVault } from './vault.js';
import { createViewer, decodeModel } from './viewer3d.js';
import { createViewFiller, missingSides } from './ai3d.js';
import { SAMPLES } from './samples.js';
import { createLibrary, friendly } from './library.js';
import { createAccount, authMessage } from './account.js';
import { createBestKv } from './secure-store.js';
import { fromB64 } from './secure-format.js';

const $ = (id) => document.getElementById(id);
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'text') node.textContent = v;
    else if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  node.append(...children.filter(Boolean));
  return node;
}
const money = (v) => `$${Number(v).toFixed(2)}`;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* blocked storage is fine */ } },
};
const vaultStorage = { getItem: (k) => store.get(k), setItem: (k, v) => store.set(k, v), removeItem: (k) => { try { localStorage.removeItem(k); } catch { /* fine */ } } };

/* ---------- status ---------- */
let statusTimer;
function notify(message, isError = false, ms = isError ? 9000 : 3500) {
  const box = $('status');
  box.textContent = message;
  box.classList.toggle('error', isError);
  box.hidden = false;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { box.hidden = true; }, ms);
}

/* ---------- worker ---------- */
const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
const waiting = new Map();
let nextCall = 1;
worker.onmessage = ({ data }) => {
  const entry = waiting.get(data.id);
  if (!entry) return;
  waiting.delete(data.id);
  if (data.ok) entry.resolve(data.value); else entry.reject(new UserError('BrickCraft could not finish that.'));
};
worker.onerror = () => {
  for (const entry of waiting.values()) entry.reject(new UserError('The 3D engine stopped. Reload the page.'));
  waiting.clear();
};
function callWorker(type, payload, transfer = []) {
  return new Promise((resolve, reject) => {
    const id = nextCall++;
    waiting.set(id, { resolve, reject });
    worker.postMessage({ id, type, payload }, transfer);
  });
}

/* ---------- state ---------- */
const SIDES = ['FRONT', 'BACK', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM'];
const SIDE_HINT = {
  FRONT: 'Facing the front', BACK: 'From behind', LEFT: 'From the left (front on the right)', RIGHT: 'From the right (front on the left)',
  TOP: 'From above (front at the bottom)', BOTTOM: 'From below (front at the top)',
};
const WORK_SIDE = 640;
// Saved and AI photos are the same PNG as the engine sees, so a reopened project rebuilds exactly.
const AI_SIDE = WORK_SIDE;
const state = { colors: new Map(), palettes: [], views: new Map(), model: null, bricks: [], step: 1, pickSide: null, building: 0, sample: null };

/* ---------- theme ---------- */
const THEMES = ['auto', 'light', 'dark'];
function applyTheme(theme) {
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', theme);
  $('themeBtn').textContent = `Theme: ${theme[0].toUpperCase()}${theme.slice(1)}`;
  $('themeBtn').dataset.theme = theme;
  viewer?.draw();
  stepViewer?.draw();
}
const stageColor = () => getComputedStyle(document.documentElement).getPropertyValue('--stage').trim() || '#e3dec9';

/* ---------- viewers ---------- */
const colorOf = (id) => state.colors.get(id)?.hex ?? 0xa0a5a9;
let viewer = null;
let stepViewer = null;

/* ---------- tabs ---------- */
const TABS = ['studio', 'parts', 'guide', 'export', 'ai', 'library'];
function showTab(name) {
  for (const t of TABS) {
    $(`tab-${t}`).hidden = t !== name;
    $(`tabbtn-${t}`).setAttribute('aria-selected', String(t === name));
  }
  if (name === 'guide') renderStep();
  if (name === 'studio') viewer.draw();
  if (name === 'library') library?.render();
  window.scrollTo({ top: 0 });
}

/* ---------- photos ---------- */
async function decodeToView(bytes, side, { fromAi = false, mirror = false, rotate = 0 } = {}) {
  const info = validateImageBytes(bytes);
  const blob = new Blob([bytes], { type: info.type });
  let bitmap;
  try { bitmap = await createImageBitmap(blob); } catch { throw new UserError("BrickCraft couldn't read that image."); }
  const fit = (max) => { const s = Math.min(1, max / Math.max(bitmap.width, bitmap.height)); return [Math.max(1, Math.round(bitmap.width * s)), Math.max(1, Math.round(bitmap.height * s))]; };
  const [w, h] = fit(WORK_SIDE);
  const work = document.createElement('canvas');
  work.width = w; work.height = h;
  const ctx = work.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bitmap, 0, 0, w, h);
  const rgba = ctx.getImageData(0, 0, w, h).data;
  const argb = new Int32Array(w * h);
  for (let i = 0, p = 0; i < argb.length; i++, p += 4) argb[i] = (rgba[p + 3] << 24) | (rgba[p] << 16) | (rgba[p + 1] << 8) | rgba[p + 2];
  const [aw, ah] = fit(AI_SIDE);
  const small = document.createElement('canvas');
  small.width = aw; small.height = ah;
  small.getContext('2d').drawImage(bitmap, 0, 0, aw, ah);
  bitmap.close();
  const png = await new Promise((resolve) => small.toBlob(resolve, 'image/png'));
  const b64 = await new Promise((resolve) => { const r = new FileReader(); r.onload = () => resolve(String(r.result).split(',')[1] ?? ''); r.readAsDataURL(png); });
  const old = state.views.get(side);
  if (old) URL.revokeObjectURL(old.url);
  state.views.set(side, { side, width: w, height: h, argb, url: URL.createObjectURL(blob), b64, mirror, rotate, fromAi });
}

async function addFile(file, side) {
  if (!file) return;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    await decodeToView(bytes, side);
    if (state.sample) { state.sample = null; library?.detach(); }
    renderViews();
    rebuild();
  } catch (e) {
    notify(e instanceof UserError ? e.message : "BrickCraft couldn't open that image.", true);
  }
}

function renderViews() {
  $('views').replaceChildren(...SIDES.map((side) => {
    const v = state.views.get(side);
    const tile = el('div', { class: `view-tile${v ? ' has' : ''}`, 'data-side': side });
    const label = el('div', { class: 'view-label' }, el('strong', { text: side[0] + side.slice(1).toLowerCase() }), v?.fromAi ? el('span', { class: 'pill', text: 'AI' }) : null);
    if (v) {
      const img = el('img', { src: v.url, alt: `${side.toLowerCase()} photo` });
      img.style.transform = `rotate(${v.rotate * 90}deg) scaleX(${v.mirror ? -1 : 1})`;
      tile.append(label, el('button', { class: 'view-thumb', type: 'button', title: 'Replace photo', onclick: () => pick(side) }, img),
        el('div', { class: 'view-actions' },
          el('button', { class: 'icon-btn', type: 'button', title: 'Turn 90°', 'aria-label': `Turn ${side.toLowerCase()} photo`, text: '⟳', onclick: () => { v.rotate = (v.rotate + 1) % 4; renderViews(); rebuild(); } }),
          el('button', { class: 'icon-btn', type: 'button', title: 'Flip', 'aria-label': `Flip ${side.toLowerCase()} photo`, text: '⇋', onclick: () => { v.mirror = !v.mirror; renderViews(); rebuild(); } }),
          el('button', { class: 'icon-btn', type: 'button', title: 'Remove', 'aria-label': `Remove ${side.toLowerCase()} photo`, text: '✕', onclick: () => { URL.revokeObjectURL(v.url); state.views.delete(side); renderViews(); rebuild(); } })));
    } else {
      tile.append(label, el('button', { class: 'view-add', type: 'button', onclick: () => pick(side) }, el('span', { text: '+' }), el('small', { text: SIDE_HINT[side] })));
    }
    tile.addEventListener('dragover', (e) => { e.preventDefault(); tile.classList.add('over'); });
    tile.addEventListener('dragleave', () => tile.classList.remove('over'));
    tile.addEventListener('drop', (e) => { e.preventDefault(); tile.classList.remove('over'); addFile(e.dataTransfer?.files?.[0], side); });
    return tile;
  }));
  $('saveBtn').disabled = Boolean(state.sample) || state.views.size === 0;
  const missing = missingSides([...state.views.keys()]);
  $('fillViews').disabled = state.views.size === 0 || missing.length === 0;
  $('fillHint').textContent = state.views.size === 0 ? 'Add a photo first.'
    : missing.length === 0 ? 'Front, side, and top are covered.'
      : `AI would draw: ${missing.map((s) => s.toLowerCase()).join(', ')}. The AI's guess is only as good as your photos.`;
}

function pick(side) {
  state.pickSide = side;
  $('viewFile').value = '';
  $('viewFile').click();
}

/* ---------- build ---------- */
function readConfig() {
  return {
    longest: Number($('longest').value), unit: $('unit').value, palette: $('palette').value, hollow: $('hollow').checked,
    tolerance: Number($('tolerance').value), depth: Number($('depth').value), clean: $('clean').checked,
  };
}

let rebuildTimer;
function rebuild() {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(runBuild, 120);
}

async function runBuild() {
  const ticket = ++state.building;
  if (state.views.size === 0) {
    state.model = null; state.bricks = [];
    showModel();
    return;
  }
  $('busy').hidden = false;
  try {
    const views = [...state.views.values()].map((v) => ({ side: v.side, width: v.width, height: v.height, argb: v.argb.slice().buffer, mirror: v.mirror, rotate: v.rotate }));
    const json = await callWorker('sculpt', { views, config: readConfig() }, views.map((v) => v.argb));
    if (ticket !== state.building) return;
    const model = JSON.parse(json);
    if (model.error) {
      state.model = null; state.bricks = [];
      showModel();
      notify(model.error, true);
      return;
    }
    state.model = model;
    state.bricks = decodeModel(model);
    state.step = 1;
    showModel();
    if (state.quietBuild) state.quietBuild = false; else library?.changed();
  } catch (e) {
    if (ticket === state.building) notify(e instanceof UserError ? e.message : 'The build failed.', true);
  } finally {
    if (ticket === state.building) $('busy').hidden = true;
  }
}

function showModel() {
  const m = state.model;
  viewer.setModel(m);
  $('emptyViewer').hidden = Boolean(m);
  for (const id of ['viewFront', 'viewSide', 'viewTop', 'viewIso']) $(id).disabled = !m;
  if (!m) {
    $('stats').replaceChildren();
    $('notes').replaceChildren();
    $('parts').replaceChildren();
    $('partsSummary').textContent = 'Build a model first.';
    renderExports();
    return;
  }
  const mm = (v) => (v >= 100 ? `${(v / 10).toFixed(1)} cm` : `${Math.round(v)} mm`);
  const stat = (label, value) => el('div', { class: 'stat' }, el('small', { text: label }), el('strong', { text: value }));
  $('stats').replaceChildren(
    stat('Studs (wide × deep)', `${m.width} × ${m.depth}`),
    stat('Height', `${m.layers} ${m.unit === 'PLATE' ? 'plates' : 'bricks'}`),
    stat('Real size (W × D × H)', `${mm(m.width * 8)} × ${mm(m.depth * 8)} × ${mm(m.layers * m.layerMm)}`),
    stat('Parts', m.pieces.toLocaleString()),
    stat('Pick a Brick', money(m.pab)),
    stat('BrickLink', money(m.bl)),
  );
  $('notes').replaceChildren(...m.notes.map((n) => el('li', { text: n.text })));
  renderParts();
  renderExports();
}

function swatch(id) {
  const c = state.colors.get(id);
  const s = el('span', { class: 'swatch', title: c?.name ?? '' });
  s.style.background = c ? c.css : '#999';
  return s;
}

function partRows(lines) {
  return lines.map((p) => el('div', { class: 'bom-row' },
    swatch(p.color),
    el('span', { text: `${p.qty}×` }),
    el('span', { text: `${p.title} (${p.part})` }),
    el('span', { text: state.colors.get(p.color)?.name ?? `Color ${p.color}` }),
    p.pab !== undefined ? el('span', { class: 'hint', text: `${money(p.pab)} · ${money(p.bl)}` }) : el('span')));
}

function renderParts() {
  const m = state.model;
  $('partsSummary').textContent = `${m.pieces.toLocaleString()} parts in ${m.parts.length} lots. Estimated ${money(m.pab)} from Pick a Brick or ${money(m.bl)} on BrickLink.`;
  $('parts').replaceChildren(...partRows(m.parts));
}

/* ---------- guide ---------- */
function renderStep() {
  const m = state.model;
  if (!m) {
    stepViewer.setModel(null);
    $('stepTitle').textContent = 'Build guide';
    $('stepCount').textContent = '';
    $('stepParts').replaceChildren(el('p', { class: 'hint', text: 'Build a model first.' }));
    return;
  }
  const step = Math.min(Math.max(1, state.step), m.layers);
  state.step = step;
  const layer = step - 1;
  $('stepRange').max = String(m.layers);
  $('stepRange').value = String(step);
  $('stepTitle').textContent = `Layer ${step}`;
  $('stepCount').textContent = `${step} of ${m.layers}`;
  stepViewer.setModel(m, { maxLayer: layer, current: layer });
  const here = state.bricks.filter((b) => b.y === layer);
  const floating = here.filter((b) => b.floating).length;
  const groups = new Map();
  for (const b of here) {
    const key = `${b.part}-${b.color}`;
    groups.set(key, (groups.get(key) ?? { part: b.part, color: b.color, qty: 0 }));
    groups.get(key).qty++;
  }
  const partInfo = new Map(m.parts.map((p) => [p.part, p.title]));
  const PART_IDS = ['3001', '3002', '3003', '3008', '3009', '3010', '3622', '3004', '3005', '3020', '3021', '3022', '3460', '3666', '3710', '3623', '3023', '3024'];
  const lines = [...groups.values()].map((g) => ({ part: PART_IDS[g.part], title: partInfo.get(PART_IDS[g.part]) ?? PART_IDS[g.part], color: g.color, qty: g.qty }))
    .sort((a, b) => b.qty - a.qty);
  $('stepParts').replaceChildren(
    el('p', { class: 'hint', text: `${here.length} parts in this layer.${floating ? ` ${floating} need support from below (outlined in red) until the layer above locks them in.` : ''}` }),
    ...partRows(lines));
  $('prevStep').disabled = step <= 1;
  $('nextStep').disabled = step >= m.layers;
}

/* ---------- export ---------- */
const EXPORTS = [
  { kind: 'STUDIO_IO', title: 'BrickLink Studio (.io)' },
  { kind: 'LDRAW', title: 'LDraw model (.ldr)' },
  { kind: 'BRICKLINK_XML', title: 'BrickLink wanted list (.xml)' },
  { kind: 'PARTS_CSV', title: 'Parts list (.csv)' },
  { kind: 'PREVIEW_PNG', title: 'Preview picture (.png)' },
];
function renderExports() {
  $('exports').replaceChildren(...EXPORTS.map((x) => el('button', { class: 'btn ghost', type: 'button', text: x.title, disabled: state.model ? null : '', onclick: () => download(x.kind) })));
  for (const b of $('exports').querySelectorAll('button')) b.disabled = !state.model;
}

async function download(kind) {
  if (!state.model) return;
  try {
    const { name, bytes } = await callWorker('export', { kind, title: $('exportTitle').value.trim() || 'BrickCraft Model' });
    const types = { STUDIO_IO: 'application/octet-stream', LDRAW: 'text/plain', BRICKLINK_XML: 'application/xml', PARTS_CSV: 'text/csv', PREVIEW_PNG: 'image/png' };
    const url = URL.createObjectURL(new Blob([bytes], { type: types[kind] }));
    const a = el('a', { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    notify(`Saved ${name}.`);
  } catch (e) {
    notify(e instanceof UserError ? e.message : 'Export failed.', true);
  }
}

/* ---------- AI ---------- */
const keys = new KeyStore();
const enabled = new Set();
const modelInputs = {};
const settings = {
  keys,
  get claudeModel() { return modelInputs.claude?.value ?? ''; },
  get openAiModel() { return modelInputs.openai?.value ?? ''; },
};
const call = createTransport({ fetchImpl: (...args) => window.fetch(...args), keys });

async function renderScene(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = SCENE_LIMITS.canvas;
  canvas.height = SCENE_LIMITS.canvas;
  paintScene(canvas.getContext('2d'), scene);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new UserError('The AI drawing could not be painted.');
  return new Uint8Array(await blob.arrayBuffer());
}
const filler = createViewFiller({ call, helpers, renderScene });

function aiOrder() {
  const order = $('aiOrder').value.split(',').filter((p) => PROVIDER_IDS.includes(p));
  return order.filter((p) => enabled.has(p));
}

/** Asks before every Claude call, as the user's settings require. */
function confirmClaude(side) {
  const dialog = $('claudeAsk');
  $('claudeAskText').textContent = `Gemini couldn't draw the ${side.toLowerCase()} side${keys.has('gemini') && enabled.has('gemini') ? '' : ' (no Gemini key is on)'}. Send your photos to Claude to draw it? This uses your Claude account.`;
  return new Promise((resolve) => {
    const done = (answer) => { $('claudeYes').onclick = null; $('claudeNo').onclick = null; dialog.close(); resolve(answer); };
    $('claudeYes').onclick = () => done(true);
    $('claudeNo').onclick = () => done(false);
    dialog.oncancel = () => done(false);
    dialog.showModal();
  });
}

async function fillViews() {
  const missing = missingSides([...state.views.keys()]);
  if (missing.length === 0) return;
  if (aiOrder().length === 0) { notify('Turn on an AI and add its key on the AI tab first.', true); showTab('ai'); return; }
  const photos = [...state.views.values()].filter((v) => !v.fromAi).map((v) => ({ side: v.side, type: 'image/png', b64: v.b64 }));
  if (photos.length === 0) { notify('Add at least one real photo first.', true); return; }
  $('fillViews').disabled = true;
  try {
    for (const side of missing) {
      $('fillHint').textContent = `Asking AI to draw the ${side.toLowerCase()} side…`;
      try {
        const { bytes, provider } = await filler.fill(side, photos, settings, aiOrder(), confirmClaude);
        await decodeToView(bytes, side, { fromAi: true });
        renderViews();
        rebuild();
        notify(`${PROVIDERS[provider].title} drew the ${side.toLowerCase()} side. Check it looks right; remove it if not.`);
      } catch (e) {
        notify(redact(e.message || 'The AI request failed.', keys.values()).slice(0, 400), true, 14000);
        break;
      }
    }
  } finally {
    renderViews();
  }
}

function refreshKeyField(id) {
  const has = keys.has(id);
  const input = $(`key-${id}`);
  input.value = '';
  input.placeholder = has ? 'Key held in memory' : `Paste ${PROVIDERS[id].title} API key`;
  $(`keystate-${id}`).textContent = has ? 'Key ready' : 'No key';
  $(`keystate-${id}`).className = has ? 'pill pass' : 'pill';
}

function buildProviders() {
  $('providers').replaceChildren(...PROVIDER_IDS.map((id) => {
    const toggle = el('input', { type: 'checkbox', id: `enable-${id}`, onchange: (e) => { if (e.target.checked) enabled.add(id); else enabled.delete(id); } });
    const input = el('input', { type: 'password', id: `key-${id}`, autocomplete: 'off', spellcheck: 'false', autocapitalize: 'off', 'aria-label': `${PROVIDERS[id].title} API key` });
    const commit = () => {
      if (!input.value) return;
      keys.set(id, input.value);
      enabled.add(id);
      toggle.checked = true;
      refreshKeyField(id);
    };
    input.addEventListener('change', commit);
    input.addEventListener('blur', commit);
    const box = el('div', { class: 'provider' },
      el('div', { class: 'row-between' }, el('label', { class: 'switch' }, toggle, el('span', { text: PROVIDERS[id].title })), el('span', { id: `keystate-${id}`, class: 'pill', text: 'No key' })),
      input);
    if (id !== 'gemini') {
      const model = el('input', { type: 'text', id: `model-${id}`, value: helpers.defaultModel(id), spellcheck: 'false', autocapitalize: 'off', maxlength: '80', 'aria-label': `${PROVIDERS[id].title} model` });
      modelInputs[id] = model;
      box.append(el('label', { class: 'field' }, 'Model', model));
    }
    return box;
  }));
  PROVIDER_IDS.forEach(refreshKeyField);
}

const vaultMessage = (text) => { $('vaultStatus').textContent = text; };
const refreshVaultButtons = () => { $('unlockVault').disabled = !readVault(vaultStorage); };

async function saveVault() {
  const phrase = $('passphrase').value;
  if (phrase.length < MIN_PASSPHRASE) { vaultMessage(`Use a passphrase of at least ${MIN_PASSPHRASE} characters.`); return; }
  if (keys.providers().length === 0) { vaultMessage('Add a key first.'); return; }
  vaultMessage('Encrypting…');
  try {
    writeVault(vaultStorage, await encryptKeys(keys.snapshot(), phrase));
    $('passphrase').value = '';
    vaultMessage('Keys are encrypted and remembered on this device.');
  } catch {
    vaultMessage('This browser could not save encrypted keys.');
  }
  refreshVaultButtons();
}

async function unlockVault() {
  const record = readVault(vaultStorage);
  if (!record) { vaultMessage('No saved keys on this device.'); return; }
  vaultMessage('Unlocking…');
  try {
    const saved = await decryptKeys(record, $('passphrase').value);
    keys.load(saved);
    for (const id of Object.keys(saved)) { enabled.add(id); $(`enable-${id}`).checked = true; }
    PROVIDER_IDS.forEach(refreshKeyField);
    $('passphrase').value = '';
    vaultMessage('Keys unlocked for this tab.');
  } catch {
    vaultMessage('Wrong passphrase, or the saved keys were changed.');
  }
}

function forgetKeys() {
  keys.clear();
  enabled.clear();
  clearVault(vaultStorage);
  $('passphrase').value = '';
  for (const id of PROVIDER_IDS) { $(`enable-${id}`).checked = false; refreshKeyField(id); }
  refreshVaultButtons();
  vaultMessage('Keys forgotten on this device.');
}

/* ---------- samples ---------- */
async function loadSample(sample) {
  for (const v of state.views.values()) URL.revokeObjectURL(v.url);
  state.views.clear();
  for (const [side, draw] of Object.entries(sample.views)) {
    const canvas = document.createElement('canvas');
    canvas.width = 480; canvas.height = 480;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 480, 480);
    draw(ctx);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    await decodeToView(new Uint8Array(await blob.arrayBuffer()), side);
  }
  state.sample = sample.id;
  library?.detach();
  $('exportTitle').value = sample.title;
  $('modelTitle').textContent = sample.title;
  renderViews();
  rebuild();
}

/* ---------- account and library ---------- */
let library = null;

function snapshotNow() {
  if (state.sample || state.views.size === 0) return null;
  const m = state.model;
  return {
    notes: '',
    settings: readConfig(),
    views: SIDES.filter((s) => state.views.has(s)).map((s) => { const v = state.views.get(s); return { side: s, mirror: v.mirror, rotate: v.rotate, fromAi: v.fromAi, image: { mime: 'image/png', data: v.b64 } }; }),
    stats: m ? { width: m.width, depth: m.depth, layers: m.layers, pieces: m.pieces, pab: m.pab, bl: m.bl } : null,
  };
}

async function applyProject(data) {
  try {
    for (const v of state.views.values()) URL.revokeObjectURL(v.url);
    state.views.clear();
    for (const v of data.views) {
      if (!v.image) continue;
      const bytes = fromB64(v.image.data);
      if (!bytes) return false;
      await decodeToView(bytes, v.side, { fromAi: v.fromAi, mirror: v.mirror, rotate: v.rotate });
    }
    const c = data.settings;
    $('longest').value = String(c.longest); $('unit').value = c.unit; $('palette').value = c.palette; $('hollow').checked = c.hollow;
    $('tolerance').value = String(c.tolerance); $('depth').value = String(c.depth); $('clean').checked = c.clean;
    for (const id of ['longest', 'tolerance', 'depth']) $(id).dispatchEvent(new Event('input'));
    state.sample = null;
    state.quietBuild = true;
    $('modelTitle').textContent = data.meta.title;
    $('exportTitle').value = data.meta.title;
    renderViews();
    rebuild();
    showTab('studio');
    return true;
  } catch {
    return false;
  }
}

function onSaveState({ name, text, error }) {
  $('saveState').textContent = text;
  $('saveState').classList.toggle('error', error);
  if (name) $('modelTitle').textContent = name;
  $('saveBtn').disabled = Boolean(state.sample) || state.views.size === 0;
  $('saveBtn').textContent = name ? 'Save as…' : 'Save…';
}

function askSave() {
  if (state.sample) { notify("Samples aren't saved. Add your own photos to make something you can save.", true); return; }
  if (!library.ready) { notify('Connect Google Drive in the Library tab first.', true); showTab('library'); return; }
  const dialog = $('saveAsk');
  $('saveName').value = library.name ?? ($('modelTitle').textContent === '3D model' ? '' : $('modelTitle').textContent);
  $('saveError').hidden = true;
  const done = () => { $('saveYes').onclick = null; $('saveNo').onclick = null; dialog.close(); };
  $('saveNo').onclick = done;
  $('saveYes').onclick = async () => {
    $('saveYes').disabled = true;
    try { await library.saveAs($('saveName').value); done(); notify(`Saved “${library.name}”.`); } catch (e) { $('saveError').textContent = friendly(e); $('saveError').hidden = false; } finally { $('saveYes').disabled = false; }
  };
  dialog.showModal();
  $('saveName').focus();
}

function newModel() {
  for (const v of state.views.values()) URL.revokeObjectURL(v.url);
  state.views.clear();
  state.sample = null;
  library.detach();
  $('modelTitle').textContent = '3D model';
  $('exportTitle').value = 'BrickCraft Model';
  renderViews();
  rebuild();
}

function setupAccount() {
  const show = (user) => {
    $('signInBtn').hidden = Boolean(user);
    $('accountInfo').hidden = !user;
    if (user) { $('accountName').textContent = user.name; $('accountEmail').textContent = user.email; $('accountAvatar').textContent = user.initial; }
  };
  const account = createAccount({ storage: window.localStorage ? { getItem: (k) => store.get(k), setItem: (k, v) => store.set(k, v), removeItem: (k) => vaultStorage.removeItem(k) } : null, onUser: show });
  $('signInBtn').addEventListener('click', async () => {
    try { await account.signIn(); } catch (e) { notify(authMessage(e), true); }
  });
  $('signOutBtn').addEventListener('click', async () => { await account.signOut().catch(() => {}); show(null); });
  if (account.hasSessionHint()) account.prepare().catch(() => {});
}

/* ---------- start ---------- */
async function start() {
  applyTheme(THEMES.includes(store.get('brickcraft.theme')) ? store.get('brickcraft.theme') : 'auto');
  viewer = createViewer($('viewer'), { colorOf, background: stageColor });
  stepViewer = createViewer($('stepCanvas'), { colorOf, background: stageColor });
  const catalog = JSON.parse(await callWorker('catalog'));
  for (const c of [...catalog.colors, ...catalog.setColors]) {
    state.colors.set(c.id, { name: c.name, hex: (c.r << 16) | (c.g << 8) | c.b, css: `rgb(${c.r},${c.g},${c.b})` });
  }
  $('palette').replaceChildren(...catalog.palettes.map((p) => el('option', { value: p.id, text: p.title })));
  const outputs = { longest: (v) => `${v}`, tolerance: (v) => `${v}`, depth: (v) => `${Math.round(v * 100)}% of width` };
  for (const [id, fmt] of Object.entries(outputs)) {
    const update = () => { $(`${id}Out`).textContent = fmt(Number($(id).value)); };
    $(id).addEventListener('input', () => { update(); rebuild(); });
    update();
  }
  for (const id of ['unit', 'palette', 'hollow', 'clean']) $(id).addEventListener('change', rebuild);

  for (const t of TABS) $(`tabbtn-${t}`).addEventListener('click', () => showTab(t));
  $('themeBtn').addEventListener('click', () => {
    const next = THEMES[(THEMES.indexOf($('themeBtn').dataset.theme) + 1) % THEMES.length];
    applyTheme(next);
    store.set('brickcraft.theme', next);
  });
  $('viewFile').addEventListener('change', (e) => addFile(e.target.files?.[0], state.pickSide ?? 'FRONT'));
  $('fillViews').addEventListener('click', fillViews);
  $('viewFront').addEventListener('click', () => viewer.preset('front'));
  $('viewSide').addEventListener('click', () => viewer.preset('side'));
  $('viewTop').addEventListener('click', () => viewer.preset('top'));
  $('viewIso').addEventListener('click', () => viewer.preset('iso'));
  $('spin').addEventListener('change', (e) => viewer.spin(e.target.checked));
  $('prevStep').addEventListener('click', () => { state.step--; renderStep(); });
  $('nextStep').addEventListener('click', () => { state.step++; renderStep(); });
  $('stepRange').addEventListener('input', (e) => { state.step = Number(e.target.value); renderStep(); });
  $('saveVault').addEventListener('click', saveVault);
  $('unlockVault').addEventListener('click', unlockVault);
  $('forgetKeys').addEventListener('click', forgetKeys);
  $('aiOrder').value = store.get('brickcraft.aiOrder') ?? 'gemini,claude,openai';
  if (!$('aiOrder').value) $('aiOrder').value = 'gemini,claude,openai';
  $('aiOrder').addEventListener('change', () => store.set('brickcraft.aiOrder', $('aiOrder').value));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { viewer.draw(); stepViewer.draw(); });
  window.addEventListener('pagehide', () => { keys.clear(); enabled.clear(); });

  $('samples').replaceChildren(...SAMPLES.map((s) => el('button', { class: 'btn ghost', type: 'button', text: s.title, onclick: () => loadSample(s).catch(() => notify("Couldn't load that sample.", true)) })));
  buildProviders();
  refreshVaultButtons();
  setupAccount();
  library = createLibrary({ host: $('libraryPanel'), el, kv: await createBestKv(), notify, snapshot: async () => snapshotNow(), applyProject, isSample: () => Boolean(state.sample), onSaveState });
  $('saveBtn').addEventListener('click', askSave);
  $('newBtn').addEventListener('click', newModel);
  renderViews();
  showModel();
  renderExports();
}

start().catch(() => notify('BrickCraft could not start. Reload the page.', true));
