// BrickCraft web UI. All text from files, AI, or the engine is written with textContent.
import * as helpers from './engine.js?v=53c98654f6';
import { PROVIDERS, PROVIDER_IDS, createTransport } from './ai.js?v=53c98654f6';
import { UserError, redact, validateImageBytes } from './security.js?v=53c98654f6';
import { SCENE_LIMITS, paintScene } from './drawing.js?v=53c98654f6';
import { KeyStore, MIN_PASSPHRASE, clearVault, decryptKeys, encryptKeys, readVault, writeVault } from './vault.js?v=53c98654f6';
import { createViewer, decodeFinish, decodeModel } from './viewer3d.js?v=53c98654f6';
import { createViewFiller, missingSides } from './ai3d.js?v=53c98654f6';
import { CropPaused, createAiCropper } from './aicrop.js?v=53c98654f6';
import { openCropEditor } from './cropeditor.js?v=53c98654f6';
import { LEGACY_DEFAULTS, createModelCatalog, title as modelTitle } from './model-lists.js?v=53c98654f6';
import { SAMPLES } from './samples.js?v=53c98654f6';
import { drawLayerPlan } from './layerplan.js?v=53c98654f6';
import { createEditor } from './editor3d.js?v=53c98654f6';
import { PRICE_SOURCE, TrackerAuthError, createPriceChecker, renderGoogleButton } from './pricecheck.js?v=53c98654f6';
import { DRIVE_WEB_CLIENT_ID } from './drive-config.js?v=53c98654f6';
import { createKeyFinder, requestKeyToken, bearerGet } from './gemini-key.js?v=53c98654f6';
import { accountScope, cleanAi, createDeviceKeys } from './device-keys.js?v=53c98654f6';
import { createLibrary, friendly } from './library.js?v=53c98654f6';
import { createAccount, authMessage } from './account.js?v=53c98654f6';
import { createBestKv } from './secure-store.js?v=53c98654f6';
import { fromB64, randomId } from './secure-format.js?v=53c98654f6';
import { entryOf } from './shared-sync.js?v=53c98654f6';
import { FILE_NAME, VaultError, describePayload, openVault, passphraseProblem, sealVault, vaultTheme, webTheme } from './settings-vault.js?v=53c98654f6';
import { StaleBackupError, backupVault, fetchVault, listVaults, markVaultRestored, trashVaults } from './settings-drive.js?v=53c98654f6';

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
/** Only problems are shown. Things that worked stay quiet. */
function notify(message, isError = false, ms = 9000) {
  if (!isError) return;
  const box = $('status');
  box.textContent = message;
  box.classList.toggle('error', isError);
  box.hidden = false;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { box.hidden = true; }, ms);
}

/* ---------- worker ---------- */
const worker = new Worker(new URL('./worker.js?v=53c98654f6', import.meta.url), { type: 'module' });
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
let editViewer = null;
let editor = null;

/* ---------- tabs ---------- */
const TABS = ['studio', 'edit', 'parts', 'guide', 'export', 'ai', 'library'];
function showTab(name) {
  for (const t of TABS) {
    $(`tab-${t}`).hidden = t !== name;
    $(`tabbtn-${t}`).setAttribute('aria-selected', String(t === name));
  }
  if (name === 'guide') renderStep();
  if (name === 'studio') viewer.draw();
  if (name === 'library') { library?.render(); library?.quietConnect(); }
  if (name === 'edit') { editor?.render(); editViewer?.setModel(state.model); }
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

let cropsRunning = 0;
let cropPauseShown = false;
/** Gemini's cut-out replaces the photo when it arrives, unless the photo was changed meanwhile. */
async function backgroundCrop(bytes, side, original) {
  cropsRunning++;
  renderViews();
  let bitmap = null;
  try {
    bitmap = await createImageBitmap(new Blob([bytes]));
    const cut = await cropper.crop(bitmap, settings, cropOrder());
    if (state.views.get(side) === original) {
      await decodeToView(cut, side, { mirror: original.mirror, rotate: original.rotate });
      renderViews();
      rebuild();
    }
  } catch (e) {
    // Every AI in the order was tried; the built-in cut-out stays, with no error to dismiss.
  } finally {
    bitmap?.close();
    cropsRunning--;
    renderViews();
  }
}

const cropEditorOn = () => $('cropEditor').checked;

/** Keeps the untouched photo and the editor's outline on the view (this session only), so the cut-out can be re-edited. */
function keepSource(side, bytes, cut) {
  const v = state.views.get(side);
  if (v) { v.source = bytes; v.cut = cut ? { mask: cut.mask, w: cut.w, h: cut.h } : null; }
}

/** Opens the cut-out editor on `bytes`; resolves to { png, mask, w, h } or null when cancelled. */
async function editCutout(bytes, side, start) {
  let bitmap;
  try { bitmap = await createImageBitmap(new Blob([bytes])); } catch { throw new UserError("BrickCraft couldn't read that image."); }
  try {
    const tolerance = Number($('tolerance').value) || 48;
    return await openCropEditor({
      source: bitmap,
      title: `Cut out the ${side.toLowerCase()} photo`,
      start,
      autoMask: (rgba, w, h) => {
        const argb = new Int32Array(w * h);
        for (let i = 0, p = 0; i < argb.length; i++, p += 4) argb[i] = (rgba[p + 3] << 24) | (rgba[p] << 16) | (rgba[p + 1] << 8) | rgba[p + 2];
        return Uint8Array.from(helpers.autoMask(argb, w, h, tolerance));
      },
      aiOutline: keys.has('gemini') && enabled.has('gemini') ? (canvas, w, h) => { cropper.use(settings); return cropper.outline(canvas, w, h); } : null,
    });
  } finally { bitmap.close(); }
}

/** Re-opens the editor on a photo already added: from the untouched photo when this session has it. */
async function recut(side) {
  const v = state.views.get(side);
  if (!v) return;
  try {
    const bytes = v.source ?? fromB64(v.b64);
    const cut = await editCutout(bytes, side, v.source ? v.cut?.mask ?? null : null);
    if (!cut) return;
    const { mirror, rotate, source } = v;
    await decodeToView(cut.png, side, { mirror, rotate });
    keepSource(side, source ?? bytes, cut);
    renderViews();
    rebuild();
  } catch (e) {
    notify(e instanceof UserError ? e.message : "BrickCraft couldn't open the editor for that photo.", true);
  }
}

async function addFile(file, side) {
  if (!file) return;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    validateImageBytes(bytes);
    if (cropEditorOn()) {
      // The cut-out editor is the main way to separate the object; AI is a button inside it.
      const cut = await editCutout(bytes, side, null);
      await decodeToView(cut ? cut.png : bytes, side);
      keepSource(side, bytes, cut);
    } else {
      // No editor: the photo goes in straight away (built-in cut-out); AI crop, if on, replaces it in the background.
      await decodeToView(bytes, side);
      keepSource(side, bytes, null);
      if (aiCropOn()) backgroundCrop(bytes, side, state.views.get(side));
    }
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
          el('button', { class: 'icon-btn', type: 'button', title: 'Edit the cut-out', 'aria-label': `Edit the ${side.toLowerCase()} cut-out`, text: '✂', onclick: () => recut(side) }),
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
  $('fillHint').textContent = (cropsRunning ? `Gemini is cutting out ${cropsRunning} photo${cropsRunning > 1 ? 's' : ''}… you can keep adding photos. ` : '') + (state.views.size === 0 ? 'Add a photo first.'
    : missing.length === 0 ? 'Front, side, top and back are covered.'
      : `AI would draw: ${missing.map((s) => s.toLowerCase()).join(', ')}. The AI's guess is only as good as your photos.`);
}

function pick(side) {
  state.pickSide = side;
  $('viewFile').value = '';
  $('viewFile').click();
}

/* ---------- build ---------- */
function readConfig() {
  syncBricksOnly();
  return {
    longest: Number($('longest').value), unit: $('unit').value, palette: $('palette').value, hollow: $('hollow').checked,
    tolerance: Number($('tolerance').value), depth: Number($('depth').value), clean: $('clean').checked, guess: $('guess').value,
    shape: Number($('shape').value), snot: $('snot').checked, tileTop: $('tileTop').checked, edits: state.edits ?? '',
    roundCorners: $('roundCorners').checked,
    slopes: $('slopes').checked,
    curvedSlopes: $('curvedSlopes').checked,
    costs: state.livePrices ? (state.cheaper ? 'opt|' : '') + Object.entries(state.livePrices).map(([k, v]) => `${k}=${v}`).join(',') : '',
  };
}

/** Side studs and slopes work with bricks only: grey them out for other layers. */
function syncBricksOnly() {
  const bricks = $('unit').value === 'BRICK';
  for (const id of ['snot', 'slopes', 'curvedSlopes']) { $(id).disabled = !bricks; $(id).closest('label').classList.toggle('off', !bricks); }
  $('bricksOnlyHint').hidden = bricks;
}

let rebuildTimer;
function rebuild() {
  syncBricksOnly();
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
    const json = await callWorker('sculpt', { views, config: { ...readConfig(), roundColors: roundCatalog.get() } }, views.map((v) => v.argb));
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
  updateRefineCard();
  if (!$('tab-edit').hidden) { editor?.render(); editViewer?.setModel(m); }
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
    stat('Height', `${m.layers} ${m.unit === 'BRICK' ? 'bricks' : 'plates'}`),
    stat('Real size (W × D × H)', `${mm(m.width * 8)} × ${mm(m.depth * 8)} × ${mm(m.layers * m.layerMm)}`),
    stat('Parts', m.pieces.toLocaleString()),
    stat('Pick a Brick', money(m.pab)),
    stat('BrickLink', money(m.bl)),
  );
  // Only the first note shows; the rest sit behind "How it was built" so the preview isn't buried in text.
  const [first, ...rest] = m.notes;
  const items = first ? [el('li', { text: first.text })] : [];
  if (rest.length) {
    const more = document.createElement('details');
    const sum = document.createElement('summary'); sum.textContent = `How it was built (${rest.length} more)`;
    const ul = document.createElement('ul'); ul.replaceChildren(...rest.map((n) => el('li', { text: n.text })));
    more.append(sum, ul); items.push(more);
  }
  $('notes').replaceChildren(...items);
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
    p.pab !== undefined ? el('span', { class: 'hint', text: `${money(p.pab)} · ${money(p.bl)}${p.live ? ' live' : ''}` }) : el('span')));
}

function renderParts() {
  const m = state.model;
  const live = m.parts.filter((p) => p.live).length;
  $('partsSummary').textContent = `${m.pieces.toLocaleString()} parts in ${m.parts.length} lots. ${money(m.pab)} from Pick a Brick (estimate) or ${money(m.bl)} on BrickLink${live ? ` (live prices for ${live} of ${m.parts.length} lots)` : ' (estimate)'}.`;
  $('parts').replaceChildren(...partRows(m.parts));
}

/* ---------- guide ---------- */
// Part number and title by engine part ordinal, as the engine reports them with each model.
const partIdOf = (i) => state.model?.partInfo?.[i]?.id ?? String(i);
const partTitleOf = (i) => state.model?.partInfo?.[i]?.title ?? 'Part';

function renderStep() {
  const m = state.model;
  if (!m) {
    stepViewer.setModel(null);
    $('stepTitle').textContent = 'Build guide';
    $('stepCount').textContent = '';
    const tiles = new Map();
  for (const t of finish.filter((f) => f.y === layer)) {
    const key = `${t.part}-${t.color}-${t.facing === 0 ? 'top' : 'side'}`;
    if (!tiles.has(key)) tiles.set(key, { part: partIdOf(t.part), title: partTitleOf(t.part), color: t.color, qty: 0, where: t.facing === 16 ? 'under each curved slope (lay it first)' : t.facing === 32 ? 'on top of each curved inverted slope' : t.facing === 0 ? 'on top (smooth finish)' : 'clipped onto side studs' });
    tiles.get(key).qty++;
  }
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
  const styles = getComputedStyle(document.documentElement);
  const finish = decodeFinish(m);
  const list = drawLayerPlan($('planCanvas'), m, state.bricks, layer, colorOf, { finish, background: styles.getPropertyValue('--surface').trim() || '#ffffff', ink: styles.getPropertyValue('--ink').trim() || '#1e293b' });
  const below = new Set(state.bricks.filter((b) => b.y <= layer - 1 && b.y + b.h - 1 >= layer - 1).flatMap((b) => { const c = []; for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) c.push(`${b.x + dx},${b.z + dz}`); return c; }));
  // Parts with nothing at all under them can't be pressed on yet: they go on from underneath after the next layer.
  const cellsBelow = (y) => new Set(state.bricks.filter((b) => b.y <= y && b.y + b.h - 1 >= y).flatMap((b) => { const c = []; for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) c.push(`${b.x + dx},${b.z + dz}`); return c; }));
  const hangs = (b, under) => { for (let dx = 0; dx < b.sx; dx++) for (let dz = 0; dz < b.sz; dz++) if (under.has(`${b.x + dx},${b.z + dz}`)) return false; return true; };
  const hangNow = layer === 0 ? [] : list.map((b, i) => [b, i + 1]).filter(([b]) => hangs(b, below)).map(([, n]) => `#${n}`);
  const prevHang = layer < 2 ? 0 : state.bricks.filter((b) => b.y === layer - 1).filter((b) => hangs(b, cellsBelow(layer - 2))).length;
  const groups = new Map();
  list.forEach((b, i) => {
    const key = `${b.part}-${b.color}`;
    if (!groups.has(key)) groups.set(key, { part: partIdOf(b.part), title: partTitleOf(b.part), color: b.color, qty: 0, nums: [] });
    const g = groups.get(key); g.qty++; g.nums.push(i + 1);
  });
  $('stepIntro').textContent = layer === 0
    ? `Start on a flat surface or baseplate. Place ${list.length} parts as shown, front edge toward you.`
    : `Build on top of layer ${layer}. Press each part down onto the green-dot studs; red rings have nothing underneath yet.`
      + (hangNow.length ? ` Parts ${hangNow.join(', ')} have nothing to sit on yet: set them aside and press them on from underneath after the next layer.` : '')
      + (prevHang ? ` First press the ${prevHang} part${prevHang === 1 ? '' : 's'} you set aside from layer ${layer} onto the underside of this layer once it's built.` : '');
  const tiles = new Map();
  for (const t of finish.filter((f) => f.y === layer)) {
    const key = `${t.part}-${t.color}-${t.facing === 0 ? 'top' : 'side'}`;
    if (!tiles.has(key)) tiles.set(key, { part: partIdOf(t.part), title: partTitleOf(t.part), color: t.color, qty: 0, where: t.facing === 16 ? 'under each curved slope (lay it first)' : t.facing === 32 ? 'on top of each curved inverted slope' : t.facing === 0 ? 'on top (smooth finish)' : 'clipped onto side studs' });
    tiles.get(key).qty++;
  }
  $('stepParts').replaceChildren(
    el('p', { class: 'hint', text: `${list.length} parts in this layer.` }),
    ...[...groups.values()].sort((a, b) => a.nums[0] - b.nums[0]).map((g) => el('div', { class: 'step-row' },
      swatch(g.color),
      el('strong', { text: `${g.qty}×` }),
      el('span', {}, el('span', { text: `${g.title} (${g.part}) · ${state.colors.get(g.color)?.name ?? ''}` }), el('small', { text: ranges(g.nums) })))),
    ...(tiles.size ? [el('p', { class: 'hint', text: 'Then finish this layer:' })] : []),
    ...[...tiles.values()].map((g) => el('div', { class: 'step-row' }, swatch(g.color), el('strong', { text: `${g.qty}×` }),
      el('span', {}, el('span', { text: `${g.title} (${g.part}) · ${state.colors.get(g.color)?.name ?? ''}` }), el('small', { text: g.where })))));
  $('prevStep').disabled = step <= 1;
  $('nextStep').disabled = step >= m.layers;
}

/** "#1–#4, #7" from [1, 2, 3, 4, 7]. */
function ranges(nums) {
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    let j = i;
    while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
    out.push(j > i ? `#${nums[i]}–#${nums[j]}` : `#${nums[i]}`);
    i = j;
  }
  return out.join(', ');
}

/* ---------- export ---------- */
// The same choices as StudCraft's Export tab, for a 3D model.
const EXPORTS = [
  { group: 'Build', kind: 'INSTRUCTIONS_PDF', title: 'Building instructions (.pdf)', type: 'application/pdf', hint: 'Cover, parts list, and a page per layer with studs and connection points.' },
  { group: 'Build', kind: 'STUDIO_IO', title: 'BrickLink Studio (.io)', type: 'application/octet-stream', hint: 'Opens in Studio with one build step per layer.' },
  { group: 'Build', kind: 'LDRAW', title: 'LDraw model (.ldr)', type: 'text/plain', hint: 'For LDraw tools; one step per layer.' },
  { group: 'Build', kind: 'LDRAW_MPD', title: 'LDraw multi-part (.mpd)', type: 'text/plain', hint: 'Each layer is its own submodel.' },
  { group: 'Shop', kind: 'BRICKLINK_XML', title: 'BrickLink / Brick Owl wanted list (.xml)', type: 'application/xml', hint: 'Upload to BrickLink Wanted Lists or Brick Owl Wishlist import.' },
  { group: 'Shop', kind: 'PICK_A_BRICK_CSV', title: 'LEGO Pick a Brick list (.csv)', type: 'text/csv', hint: 'Design IDs, colors and quantities for Pick a Brick.' },
  { group: 'Shop', kind: 'REBRICKABLE_CSV', title: 'Rebrickable parts list (.csv)', type: 'text/csv', hint: 'Import into a Rebrickable custom list to compare stores.' },
  { group: 'Shop', kind: 'BRICKLINK_CSV', title: 'BrickLink / Brick Owl detailed list (.csv)', type: 'text/csv', hint: 'Color IDs and estimated prices.' },
  { group: 'Shop', kind: 'WEBRICK_CSV', title: 'Webrick bulk cart (.csv)', type: 'text/csv', hint: 'For the Webrick upload tool.' },
  { group: 'Shop', kind: 'PARTS_CSV', title: 'Parts list with prices (.csv)', type: 'text/csv', hint: 'A plain spreadsheet of every part.' },
  { group: 'Pictures', kind: 'PREVIEW_PNG', title: 'Preview picture (.png)', type: 'image/png', hint: 'A 3/4 view of the whole model.' },
  { group: 'Pictures', kind: 'SUMMARY_TXT', title: 'Build summary (.txt)', type: 'text/plain', hint: 'Size, cost, notes and parts in plain text.' },
];
function renderExports() {
  const groups = [...new Set(EXPORTS.map((x) => x.group))];
  $('exports').replaceChildren(...groups.map((g) => el('div', { class: 'export-group' }, el('h3', { text: g }),
    ...EXPORTS.filter((x) => x.group === g).map((x) => {
      const b = el('button', { class: 'btn ghost export-btn', type: 'button', onclick: () => download(x.kind) }, el('strong', { text: x.title }), el('small', { text: x.hint }));
      b.disabled = !state.model;
      return b;
    }))));
}

async function download(kind) {
  if (!state.model) return;
  try {
    const { name, bytes } = await callWorker('export', { kind, title: $('exportTitle').value.trim() || 'BrickCraft Model' });
    const type = EXPORTS.find((x) => x.kind === kind)?.type ?? 'application/octet-stream';
    const url = URL.createObjectURL(new Blob([bytes], { type }));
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
const call = createTransport({ fetchImpl: (...args) => window.fetch(...args), keys });
const catalog = createModelCatalog({ call, keys, storage: store, defaultModel: (p) => helpers.defaultModel(p) });
const settings = { keys, models: catalog };
const modelSnapshot = () => ({ gemini: catalog.choice('gemini'), claude: catalog.choice('claude'), openai: catalog.choice('openai') });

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
const cropper = createAiCropper({ call, helpers });
const cropOrder = () => aiOrder().filter((p) => p !== 'claude' && keys.has(p));
const aiCropOn = () => $('aiCrop').checked && cropOrder().length > 0;

const DEFAULT_AI_ORDER = 'gemini,openai,claude';
const AI_NAMES = { gemini: 'Gemini', openai: 'OpenAI', claude: 'Claude' };
/** Any order of the three AIs, each once; anything else is the default. */
function validAiOrder(o) {
  const list = String(o ?? '').split(',');
  return list.length === PROVIDER_IDS.length && PROVIDER_IDS.every((p) => list.includes(p)) ? list.join(',') : DEFAULT_AI_ORDER;
}
function setAiOrder(o, save = true) {
  $('aiOrder').value = validAiOrder(o);
  if (save) store.set('brickcraft.aiOrder', $('aiOrder').value);
  const list = $('aiOrder').value.split(',');
  $('aiOrderList').replaceChildren(...list.map((p, i) => {
    const move = (by) => { const l = [...list]; [l[i], l[i + by]] = [l[i + by], l[i]]; setAiOrder(l.join(',')); persistAi(); };
    const up = el('button', { text: 'Move up' }); up.type = 'button'; up.className = 'link'; up.disabled = i === 0; up.onclick = () => move(-1);
    const down = el('button', { text: 'Move down' }); down.type = 'button'; down.className = 'link'; down.disabled = i === list.length - 1; down.onclick = () => move(1);
    const li = el('li', { text: AI_NAMES[p] ?? p }); li.append(' ', up, ' ', down); return li;
  }));
}

function aiOrder() {
  const order = $('aiOrder').value.split(',').filter((p) => PROVIDER_IDS.includes(p));
  return order.filter((p) => enabled.has(p));
}

/** Asks before every Claude call, as the user's settings require. */
function confirmClaude(side) {
  const dialog = $('claudeAsk');
  $('claudeAskText').textContent = `Use Claude to draw the ${side.toLowerCase()} side? This uses your Claude account.`;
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

/* Refine this build with AI: the AI's boxes become editor changes, so Undo, Redo and Reset work as for hand edits. */

function updateRefineCard() {
  $('refineCard').hidden = !state.model;
  $('refineUndo').disabled = !editor?.canUndo;
  $('refineRedo').disabled = !editor?.canRedo;
  $('refineReset').disabled = !state.edits;
  $('refineHistory').textContent = (state.buildHistory ??= []).length ? `Changes so far: ${(state.buildHistory ??= []).join(' → ')}` : '';
}

function forgetBuildHistory() { (state.buildHistory ??= []).length = 0; $('refineHint').textContent = ''; updateRefineCard(); }

function confirmClaudeForEdit() {
  const dialog = $('claudeAsk');
  $('claudeAskText').textContent = 'Use Claude to make this change? It gets the build as text and your request. This uses your Claude account.';
  return new Promise((resolve) => {
    const done = (answer) => { $('claudeYes').onclick = null; $('claudeNo').onclick = null; dialog.close(); resolve(answer); };
    $('claudeYes').onclick = () => done(true);
    $('claudeNo').onclick = () => done(false);
    dialog.oncancel = () => done(false);
    dialog.showModal();
  });
}

async function refineBuild() {
  const text = $('refineText').value.trim();
  if (text.length < 3 || !state.model || $('refineBtn').disabled) return;
  if (aiOrder().length === 0) { notify('Turn on an AI and add its key in Settings first.', true); showTab('ai'); return; }
  const palette = $('palette').value;
  const ready = await callWorker('refinePrompt', { text, palette });
  const asked = JSON.parse(ready.json);
  if (asked.error) { notify(asked.error, true); return; }
  const { system } = ready;
  const model = state.model;
  const before = state.edits ?? '';
  $('refineBtn').disabled = true;
  $('refineHint').textContent = 'Asking the AI to change the build…';
  try {
    const { value } = await filler.askText(system, asked.prompt, settings, aiOrder(), confirmClaudeForEdit, async (reply) => {
      const out = JSON.parse(await callWorker('refineApply', { reply, palette, edits: before }));
      if (out.error) throw new Error(out.error);
      return out;
    });
    if (value.changed === 0) { $('refineHint').textContent = 'The AI made no change. Try saying it another way.'; return; }
    if (state.model !== model || !editor.replace(model, value.edits)) { $('refineHint').textContent = 'The build changed while the AI worked. Try again.'; return; }
    (state.buildHistory ??= []).push(text);
    $('refineText').value = '';
    $('refineHint').textContent = `${value.note} (${value.changed} cells changed)`;
  } catch (e) {
    $('refineHint').textContent = '';
    notify(redact(e.message || 'The AI request failed.', keys.values()).slice(0, 400), true, 14000);
  } finally {
    $('refineBtn').disabled = false;
    updateRefineCard();
  }
}

async function createFromDescription() {
  const text = $('describeText').value.trim();
  if (text.length < 3) { notify('Describe what to build first.', true); return; }
  if (aiOrder().length === 0) { notify('Turn on an AI and add its key in Settings first.', true); showTab('ai'); return; }
  if (state.views.size && !state.sample && !window.confirm('Replace the current photos with AI drawings?')) return;
  for (const v of state.views.values()) URL.revokeObjectURL(v.url);
  state.views.clear();
  state.sample = null;
  library.detach();
  renderViews();
  $('describeBtn').disabled = true;
  try {
    // The front comes from the words alone; the side and top are drawn from that front so the three agree.
    for (const side of ['FRONT', 'LEFT', 'TOP', 'BACK']) {
      $('describeHint').textContent = `Drawing the ${side.toLowerCase()}…`;
      const photos = side === 'FRONT' ? [] : [{ side: 'FRONT', type: 'image/png', b64: state.views.get('FRONT').b64 }];
      const { bytes, provider } = await filler.fill(side, photos, settings, aiOrder(), confirmClaude, text);
      await decodeToView(bytes, side, { fromAi: true });
      renderViews();
      rebuild();
      $('describeHint').textContent = `${PROVIDERS[provider].title} drew the ${side.toLowerCase()}.`;
    }
    $('modelTitle').textContent = text.slice(0, 60);
    $('exportTitle').value = text.slice(0, 60);
    $('describeHint').textContent = '';
  } catch (e) {
    $('describeHint').textContent = '';
    notify(redact(e.message || 'The AI request failed.', keys.values()).slice(0, 400), true, 14000);
  } finally {
    $('describeBtn').disabled = false;
  }
}

function refreshKeyField(id) {
  const has = keys.has(id);
  const input = $(`key-${id}`);
  input.value = '';
  input.placeholder = has ? 'Key held in memory' : `Paste ${PROVIDERS[id].title} API key`;
  $(`keystate-${id}`).textContent = has ? 'Key ready' : 'No key';
  $(`keystate-${id}`).className = has ? 'pill pass' : 'pill';
  $(`modelstate-${id}`).textContent = '';
  renderModels(id);
  if (has) catalog.refresh(id).catch(() => {});
}

/** The model dropdown: Recommended first, then the models this key can use, newest first. */
function renderModels(id) {
  const select = $(`model-${id}`);
  const has = keys.has(id);
  const choice = catalog.choice(id);
  const listed = catalog.list(id);
  const options = has
    ? [el('option', { value: '', text: `Recommended — ${catalog.recommended(id)}` }), ...listed.map((m) => el('option', { value: m.id, text: modelTitle(m) }))]
    : [el('option', { value: '', text: 'Add a key first' })];
  // A saved pick stays selectable before the first list arrives.
  if (has && choice && !listed.some((m) => m.id === choice)) options.push(el('option', { value: choice, text: choice }));
  select.replaceChildren(...options);
  select.value = has ? choice : '';
  select.disabled = !has;
  $(`modelrefresh-${id}`).disabled = !has;
}

/** Where the user makes or copies a key. Same pages as Provider.keyPage on the Mac and phone. */
const KEY_PAGES = { gemini: 'https://aistudio.google.com/apikey', claude: 'https://console.anthropic.com/settings/keys', openai: 'https://platform.openai.com/api-keys' };

/** Catches a key pasted in the wrong box, or a saved password the browser filled in. Same rules as the Mac app. */
function keyProblem(id, key) {
  const shape = { gemini: /^(AIza[0-9A-Za-z_-]{30,}|AQ\.[0-9A-Za-z_-]{30,})$/, claude: /^sk-ant-[0-9A-Za-z_-]{20,}$/, openai: /^sk-[0-9A-Za-z_-]{20,}$/ }[id];
  if (shape.test(key)) return '';
  if (id !== 'claude' && /^sk-ant-/.test(key)) return 'That is a Claude key';
  if (id !== 'gemini' && /^(AIza|AQ\.)/.test(key)) return 'That is a Gemini key';
  if (id === 'gemini' && /^sk-/.test(key)) return 'That is an OpenAI key';
  const own = id === 'gemini' ? (key.startsWith('AQ.') ? 'AQ.' : 'AIza') : id === 'claude' ? 'sk-ant-' : 'sk-';
  // Only the first few characters and the length are shown, never the key.
  const bad = Array.from(key).find((c) => !/[A-Za-z0-9_.-]/.test(c));
  if (!key) return 'Paste a key first';
  if (key.startsWith(own) && bad) return `Key has a stray character (U+${bad.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')})`;
  if (key.startsWith(own)) return `Key looks cut short (${key.length} characters)`;
  return `Not a ${PROVIDERS[id].title} key: it starts with "${key.slice(0, 4)}", ${PROVIDERS[id].title} keys start with ${id === 'gemini' ? 'AIza or AQ.' : own}`;
}

/** Removes what copying from a page or password manager can add: spaces, line breaks, invisible characters, quotes. */
const cleanKey = (raw) => String(raw ?? '').replace(/[\s\u200B-\u200F\u2060\uFEFF\u00AD]/g, '').replace(/^["'`“”‘’<>]+|["'`“”‘’<>]+$/g, '');

function buildProviders() {
  $('providers').replaceChildren(...PROVIDER_IDS.map((id) => {
    const toggle = el('input', { type: 'checkbox', id: `enable-${id}`, onchange: (e) => { if (e.target.checked) enabled.add(id); else enabled.delete(id); persistAi(); } });
    // new-password plus the password-manager opt-outs keep the browser from filling a saved password in here.
    const input = el('input', { type: 'password', id: `key-${id}`, name: `brickcraft-${id}-api-key`, autocomplete: 'new-password', 'data-1p-ignore': '', 'data-lpignore': 'true', 'data-bwignore': '', spellcheck: 'false', autocapitalize: 'off', 'aria-label': `${PROVIDERS[id].title} API key` });
    const commit = () => {
      if (!input.value) return;
      const key = cleanKey(input.value);
      const problem = keyProblem(id, key);
      if (problem) { input.value = ''; $(`keystate-${id}`).textContent = problem; $(`keystate-${id}`).className = 'pill fail'; return; }
      keys.set(id, key);
      enabled.add(id);
      toggle.checked = true;
      refreshKeyField(id);
      persistAi();
    };
    input.addEventListener('change', commit);
    input.addEventListener('blur', commit);
    const checkBtn = el('button', { type: 'button', class: 'btn ghost', text: 'Check', onclick: async () => {
      if (!keys.has(id)) { $(`keystate-${id}`).textContent = 'No key'; return; }
      checkBtn.disabled = true; $(`keystate-${id}`).textContent = 'Checking…';
      try {
        const r = await filler.check(id);
        $(`keystate-${id}`).textContent = r === 'ok' ? 'Key works' : r === 'rejected' ? 'Key rejected' : `Couldn't check (${r})`;
        $(`keystate-${id}`).className = r === 'ok' ? 'pill pass' : 'pill fail';
      } catch (e) { $(`keystate-${id}`).textContent = 'Couldn\'t reach it'; $(`keystate-${id}`).className = 'pill fail'; }
      checkBtn.disabled = false;
    } });
    const box = el('div', { class: 'provider' },
      el('div', { class: 'row-between' }, el('label', { class: 'switch' }, toggle, el('span', { text: PROVIDERS[id].title })), el('span', { class: 'row-gap' }, el('a', { href: KEY_PAGES[id], target: '_blank', rel: 'noopener noreferrer', class: 'hint', text: `Get ${/^[AEIOU]/.test(PROVIDERS[id].title) ? "an" : "a"} ${PROVIDERS[id].title} key` }), el('span', { id: `keystate-${id}`, class: 'pill', text: 'No key' }))),
      el('div', { class: 'key-row' }, input, checkBtn));
    const select = el('select', { id: `model-${id}`, 'aria-label': `${PROVIDERS[id].title} model`, onchange: (e) => { catalog.choose(id, e.target.value); persistAi(); } });
    const refresh = el('button', { type: 'button', class: 'btn ghost', id: `modelrefresh-${id}`, text: 'Refresh list', onclick: async () => {
      refresh.disabled = true;
      $(`modelstate-${id}`).textContent = '';
      $(`modelstate-${id}`).textContent = (await catalog.refresh(id, true).catch(() => "Couldn't refresh the list.")) ?? '';
      refresh.disabled = !keys.has(id);
    } });
    box.append(el('label', { class: 'field' }, 'Model', el('div', { class: 'key-row' }, select, refresh)),
      el('p', { class: 'hint', id: `modelstate-${id}`, role: 'status' }));
    if (id === 'gemini') {
      // Get my key from Google: one-off read-only Google Cloud access, never stored.
      const state = (t, cls = 'pill') => { $(`keystate-${id}`).textContent = t; $(`keystate-${id}`).className = cls; };
      const pick = el('select', { id: 'cloudkeys', 'aria-label': 'Your Google Cloud API keys', hidden: true });
      const use = el('button', { type: 'button', class: 'btn ghost', text: 'Use this key', hidden: true });
      let finder = null; let found = [];
      const save = async (k) => {
        state('Reading the key…');
        try { input.value = await finder.read(k); commit(); pick.hidden = true; use.hidden = true; }
        catch (e) { state(e.message || "Couldn't read the key.", 'pill fail'); }
      };
      use.addEventListener('click', () => { const k = found[Number(pick.value)]; if (k) save(k); });
      const fetchBtn = el('button', { type: 'button', class: 'btn ghost', text: 'Get my key from Google', onclick: async () => {
        fetchBtn.disabled = true; state('Waiting for Google…');
        try {
          finder = createKeyFinder(bearerGet(await requestKeyToken(DRIVE_WEB_CLIENT_ID)));
          found = await finder.list();
          const gemini = found.filter((k) => k.gemini);
          if (gemini.length === 1) await save(gemini[0]);
          else {
            pick.replaceChildren(...found.map((k, i) => el('option', { value: String(i), text: `${k.label} — ${k.project}${k.gemini ? ' (Gemini)' : ''}` })));
            pick.hidden = false; use.hidden = false; state('Pick a key');
          }
        } catch (e) { state(e.message || "Couldn't get the key.", 'pill fail'); }
        fetchBtn.disabled = false;
      } });
      box.append(el('div', { class: 'key-row' }, fetchBtn, pick, use));
    }
    if (id === 'gemini') box.append(el('p', { class: 'hint', text: "Used when Gemini describes a drawing. For pictures, BrickCraft picks Gemini's newest image model itself." }));
    return box;
  }));
  PROVIDER_IDS.forEach(refreshKeyField);
  catalog.onChange(renderModels);
  // Lists refresh daily: checked hourly and when you come back to the page.
  setInterval(() => catalog.refreshAll().catch(() => {}), 60 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) catalog.refreshAll().catch(() => {}); });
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
    persistAi();
  } catch {
    vaultMessage('Wrong passphrase, or the saved keys were changed.');
  }
}

function forgetKeys() {
  if (session.scope) deviceKeys?.clear(session.scope).catch(() => {});
  keys.clear();
  enabled.clear();
  clearVault(vaultStorage);
  $('passphrase').value = '';
  for (const id of PROVIDER_IDS) { $(`enable-${id}`).checked = false; refreshKeyField(id); }
  refreshVaultButtons();
  vaultMessage('Keys forgotten on this device. A copy in your encrypted Library (if any) is kept.');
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
  state.edits = ''; forgetBuildHistory();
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
    settings: (({ costs, ...rest }) => rest)(readConfig()),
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
    $('tolerance').value = String(c.tolerance); $('depth').value = String(c.depth); $('clean').checked = c.clean; $('guess').value = c.guess ?? 'SOFT';
    $('shape').value = String(c.shape ?? 0); $('snot').checked = Boolean(c.snot); $('tileTop').checked = Boolean(c.tileTop); $('roundCorners').checked = Boolean(c.roundCorners); $('slopes').checked = Boolean(c.slopes); $('curvedSlopes').checked = Boolean(c.curvedSlopes);
    state.edits = c.edits ?? ''; forgetBuildHistory();
    for (const id of ['longest', 'tolerance', 'depth', 'shape']) $(id).dispatchEvent(new Event('input'));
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
  state.edits = ''; forgetBuildHistory();
  applySettings(readDefaults());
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
    onUserChanged(user).catch(() => {});
  };
  const account = createAccount({ storage: window.localStorage ? { getItem: (k) => store.get(k), setItem: (k, v) => store.set(k, v), removeItem: (k) => vaultStorage.removeItem(k) } : null, onUser: show });
  $('signInBtn').addEventListener('click', async () => {
    try { await account.signIn(); } catch (e) { notify(authMessage(e), true); }
  });
  $('signOutBtn').addEventListener('click', async () => {
    await account.signOut().catch(() => {});
    // Signing out takes this account's keys out of the page; they stay encrypted on the device for next time.
    keys.clear(); enabled.clear();
    for (const id of PROVIDER_IDS) { $(`enable-${id}`).checked = false; refreshKeyField(id); }
    show(null);
  });
  if (account.hasSessionHint()) account.prepare().catch(() => {});
}

/* ---------- build defaults ---------- */
const DEFAULTS_KEY = 'brickcraft.buildDefaults';
const FACTORY = Object.freeze({ longest: 24, unit: 'BRICK', palette: 'OFFICIAL_ACTIVE', hollow: false, tolerance: 48, depth: 0.35, clean: true, guess: 'SOFT', shape: 0, snot: false, tileTop: false, roundCorners: false, slopes: false, curvedSlopes: false });

function readDefaults() {
  try {
    const d = JSON.parse(store.get(DEFAULTS_KEY) ?? 'null');
    if (!d || typeof d !== 'object') return { ...FACTORY };
    return {
      longest: Number.isInteger(d.longest) && d.longest >= 6 && d.longest <= 64 ? d.longest : FACTORY.longest,
      unit: ['BRICK', 'PLATE', 'MIXED'].includes(d.unit) ? d.unit : FACTORY.unit,
      palette: typeof d.palette === 'string' && /^[A-Z_]{1,40}$/.test(d.palette) ? d.palette : FACTORY.palette,
      hollow: typeof d.hollow === 'boolean' ? d.hollow : FACTORY.hollow,
      tolerance: Number.isInteger(d.tolerance) && d.tolerance >= 8 && d.tolerance <= 140 ? d.tolerance : FACTORY.tolerance,
      depth: typeof d.depth === 'number' && d.depth >= 0.1 && d.depth <= 1.5 ? d.depth : FACTORY.depth,
      clean: typeof d.clean === 'boolean' ? d.clean : FACTORY.clean,
      guess: ['BOXY', 'SOFT', 'ROUND'].includes(d.guess) ? d.guess : FACTORY.guess,
      shape: Number.isInteger(d.shape) && d.shape >= -3 && d.shape <= 3 ? d.shape : 0, snot: d.snot === true, tileTop: d.tileTop === true, roundCorners: d.roundCorners === true, slopes: d.slopes === true, curvedSlopes: d.curvedSlopes === true,
    };
  } catch { return { ...FACTORY }; }
}

function applySettings(c) {
  $('longest').value = String(c.longest); $('unit').value = c.unit;
  if ([...$('palette').options].some((o) => o.value === c.palette)) $('palette').value = c.palette;
  $('hollow').checked = c.hollow; $('tolerance').value = String(c.tolerance); $('depth').value = String(c.depth); $('clean').checked = c.clean; $('guess').value = c.guess ?? 'SOFT';
  $('shape').value = String(c.shape ?? 0); $('snot').checked = Boolean(c.snot); $('tileTop').checked = Boolean(c.tileTop); $('roundCorners').checked = Boolean(c.roundCorners); $('slopes').checked = Boolean(c.slopes); $('curvedSlopes').checked = Boolean(c.curvedSlopes);
  for (const id of ['longest', 'tolerance', 'depth', 'shape']) $(id).dispatchEvent(new Event('input'));
}

function describeDefaults() {
  const d = readDefaults();
  const palette = $('palette').querySelector(`option[value="${d.palette}"]`)?.textContent ?? d.palette;
  $('defaultsText').textContent = `${d.longest} studs, ${{ BRICK: 'bricks', PLATE: 'plates', MIXED: 'bricks and plates' }[d.unit]}, ${palette}, ${d.guess.toLowerCase()} shape guess${d.hollow ? ', hollow' : ''}.`;
}

/* ---------- encrypted settings backup ---------- */
const backupMessage = (t) => { $('backupStatus').textContent = t; };
const driveBackupError = (e) => (e?.kind === 'offline' ? 'You appear to be offline. Nothing was changed.' : e?.kind === 'auth' ? 'Google Drive access was not granted. Nothing was changed.' : friendly(e));
let staleBackup = null; let pendingRestore = null; let pendingDelete = null;

function sealSettings(passphrase) {
  const theme = vaultTheme($('themeBtn').dataset.theme);
  const d = readDefaults();
  return sealVault({
    createdAt: new Date().toISOString().replace(/\.\d+Z$/, 'Z'),
    createdBy: 'web',
    ai: { enabledProviders: [...enabled], keys: keys.snapshot(), models: { claude: catalog.choice('claude'), openai: catalog.choice('openai') } },
    preferences: { ...(theme ? { themeMode: theme } : {}), aiOrder: $('aiOrder').value,
      buildLongest: d.longest, buildUnit: d.unit, buildPalette: d.palette, buildHollow: d.hollow, buildTolerance: d.tolerance, buildDepth: d.depth, buildClean: d.clean, buildGuess: d.guess },
  }, passphrase);
}

async function backupToDrive(replace = false) {
  const a = $('backupPassphrase'); const b = $('backupPassphrase2');
  let bytes = replace ? staleBackup?.bytes : null;
  if (!replace) {
    staleBackup = null; $('backupStale').hidden = true;
    const problem = passphraseProblem(a.value, b.value);
    if (problem) { backupMessage(problem); return; }
  }
  $('backupDrive').disabled = true;
  try {
    // Google's window must open from this click, so connect before the slow encryption.
    const session = await library.driveSession();
    if (!bytes) { backupMessage('Encrypting…'); bytes = new TextEncoder().encode(await sealSettings(a.value)); }
    a.value = ''; b.value = '';
    backupMessage('Uploading encrypted backup…');
    await backupVault({ ...session, bytes, replace });
    staleBackup = null; $('backupStale').hidden = true;
    backupMessage(`Encrypted settings saved to App Backups / BrickCraft / ${FILE_NAME}.`);
  } catch (e) {
    if (e instanceof StaleBackupError) {
      a.value = ''; b.value = '';
      staleBackup = { bytes };
      const when = e.file.modifiedTime ? new Date(e.file.modifiedTime).toLocaleString() : 'another device';
      $('backupStaleText').textContent = `Google Drive has a settings backup this browser hasn't seen (${when}). Restore it first, or replace it with this browser's settings.`;
      $('backupStale').hidden = false;
      backupMessage('Nothing was uploaded.');
    } else backupMessage(driveBackupError(e));
  } finally {
    $('backupDrive').disabled = false;
  }
}

async function restoreFromDrive() {
  const phrase = $('backupPassphrase');
  if (!phrase.value) { backupMessage('Type the backup passphrase first.'); return; }
  $('restoreDrive').disabled = true;
  backupMessage('Connecting to Google Drive…');
  try {
    const session = await library.driveSession();
    backupMessage('Downloading encrypted backup…');
    const found = await fetchVault(session);
    if (!found) { backupMessage('No settings backup was found in Google Drive.'); return; }
    backupMessage('Decrypting…');
    const payload = await openVault(found.bytes, phrase.value);
    const { replaced } = describePayload(payload);
    const p = payload.preferences ?? {};
    if (p.aiOrder) replaced.push('AI order');
    if (p.buildLongest !== undefined) replaced.push('Build defaults');
    if (!replaced.length) { backupMessage('This backup has nothing this browser can restore.'); return; }
    pendingRestore = { payload, phrase: phrase.value, session, file: found.file };
    phrase.value = ''; $('backupPassphrase2').value = '';
    $('restoreItems').replaceChildren(...replaced.map((item) => el('li', { text: item })));
    $('restoreReview').hidden = false;
    backupMessage('Review what will be replaced.');
  } catch (e) {
    backupMessage(e instanceof VaultError ? e.message : driveBackupError(e));
  } finally {
    $('restoreDrive').disabled = false;
  }
}

async function confirmRestore() {
  if (!pendingRestore) return;
  const { payload, phrase, session, file } = pendingRestore;
  try {
    const incoming = Object.fromEntries(Object.entries(payload.keys).filter(([, v]) => v));
    if ($('restoreRemember').checked) writeVault(vaultStorage, await encryptKeys({ ...keys.snapshot(), ...incoming }, phrase));
    keys.load(incoming);
    if (payload.enabledProviders) { enabled.clear(); for (const id of payload.enabledProviders) enabled.add(id); }
    for (const id of PROVIDER_IDS) $(`enable-${id}`).checked = enabled.has(id);
    // A backup leaves Recommended out, so only real picks are restored.
    for (const id of ['claude', 'openai']) {
      const m = payload.models[id];
      if (m && m !== LEGACY_DEFAULTS[id]) catalog.choose(id, m);
    }
    const p = payload.preferences ?? {};
    const theme = webTheme(p.themeMode);
    if (theme) { applyTheme(theme); store.set('brickcraft.theme', theme); }
    if (typeof p.aiOrder === 'string' && validAiOrder(p.aiOrder) === p.aiOrder && !(p.aiOrder === 'gemini,claude,openai')) setAiOrder(p.aiOrder);
    if (p.buildLongest !== undefined) {
      store.set(DEFAULTS_KEY, JSON.stringify({ longest: p.buildLongest, unit: p.buildUnit, palette: p.buildPalette, hollow: p.buildHollow, tolerance: p.buildTolerance, depth: p.buildDepth, clean: p.buildClean, guess: p.buildGuess }));
      describeDefaults();
    }
    PROVIDER_IDS.forEach(refreshKeyField);
    refreshVaultButtons();
    await markVaultRestored(session.kv, file).catch(() => {});
    pendingRestore = null; $('restoreReview').hidden = true;
    backupMessage('Settings restored to this tab.');
    persistAi();
  } catch {
    backupMessage('This browser could not save the keys. Nothing was restored.');
  }
}

async function askDelete() {
  $('deleteConfirm').hidden = true;
  backupMessage('Connecting to Google Drive…');
  try {
    const session = await library.driveSession();
    const files = await listVaults(session);
    if (!files.length) { backupMessage('No settings backup was found in Google Drive.'); return; }
    pendingDelete = { session, files };
    $('deleteText').textContent = `Move your settings backup (${FILE_NAME}) to Google Drive's trash? You can restore it from Drive's trash for about 30 days.`;
    $('deleteConfirm').hidden = false;
    backupMessage('');
  } catch (e) { backupMessage(driveBackupError(e)); }
}

async function confirmDelete() {
  if (!pendingDelete) return;
  const { session, files } = pendingDelete;
  pendingDelete = null; $('deleteConfirm').hidden = true;
  const out = await trashVaults(session, files);
  backupMessage(out.failed.length ? `Moved ${out.moved}; ${out.failed.length} couldn't be moved.` : "Settings backup moved to Google Drive's trash.");
}

/* ---------- AI settings that follow your account ---------- */
const session = { user: null, scope: null, loadedAt: 0 };
let deviceKeys = null;
let persistTimer;

function aiSnapshot() {
  return { keys: keys.snapshot(), enabled: [...enabled], models: { ...modelSnapshot(), picked: true }, order: $('aiOrder').value, trackerUrl: checker.state().url };
}

function applyAi(ai) {
  const a = cleanAi(ai);
  if (!a) return;
  keys.load(Object.fromEntries(Object.entries(a.keys).filter(([p, k]) => !keyProblem(p, k))));
  enabled.clear();
  for (const p of a.enabled) if (keys.has(p)) enabled.add(p);
  for (const id of PROVIDER_IDS) { $(`enable-${id}`).checked = enabled.has(id); refreshKeyField(id); }
  for (const id of PROVIDER_IDS) if (a.models.picked || a.models[id]) catalog.choose(id, a.models[id]);
  // The old default (Claude second) is never brought back from a backup: the user's order is Gemini, OpenAI, Claude.
  if (a.order && validAiOrder(a.order) === a.order && a.order !== 'gemini,claude,openai') setAiOrder(a.order);
  if (a.trackerUrl && a.trackerUrl !== checker.state().url) { try { checker.setUrl(a.trackerUrl); } catch { /* invalid stays unset */ } renderTracker(); }
  session.loadedAt = Math.max(session.loadedAt, a.updatedAt);
}

/** Saves after any change: on this device for the signed-in account, and in the Library file when it is unlocked. */
function persistAi() {
  clearTimeout(persistTimer);
  persistTimer = setTimeout(async () => {
    const now = Date.now();
    session.loadedAt = now;
    if (session.scope) await deviceKeys.save(session.scope, { ...aiSnapshot(), updatedAt: now }).catch(() => {});
    await library?.savePrefs(aiSnapshot()).catch(() => {});
  }, 600);
}

async function onUserChanged(user) {
  session.user = user;
  // Signed in, keys load by themselves: the passphrase option is only for guests.
  document.querySelector('.vault').hidden = Boolean(user);
  session.scope = user ? await accountScope(user.uid) : null;
  if (!user || !deviceKeys) return;
  const saved = await deviceKeys.load(session.scope);
  if (saved && (Object.keys(saved.keys).length || saved.trackerUrl)) {
    applyAi(saved);
    const n = Object.keys(saved.keys).length;
    notify(n ? `Loaded your ${n === 1 ? 'AI key' : `${n} AI keys`}${saved.trackerUrl ? ' and price checker' : ''}.` : 'Loaded your price checker.');
  } else if (keys.providers().length || checker.state().url) {
    // First sign-in on this device with keys already typed: keep them for next time.
    persistAi();
  }
}

/** The Library file has newer AI settings (saved on another device). */
async function onLibraryPrefs(remote) {
  if (!remote || remote.updatedAt <= session.loadedAt) return;
  applyAi(remote);
  if (session.scope) await deviceKeys.save(session.scope, remote).catch(() => {});
  notify('Loaded your AI keys from your Library.');
}

/* ---------- live prices (Brick Checker) ---------- */
const checker = createPriceChecker({ storage: { getItem: (k) => store.get(k), setItem: (k, v) => store.set(k, v) } });
const priceMessage = (t) => { $('priceStatus').textContent = t; };

function renderTracker() {
  const st = checker.state();
  $('trackerUrl').value = st.url;
  $('trackerStatus').textContent = st.connected ? `Connected${st.email ? ` as ${st.email}` : ''}.` : st.url ? 'Not connected.' : 'Paste your Brick Checker URL, then Connect.';
  $('trackerForget').disabled = !st.url;
}

async function connectTracker() {
  try {
    checker.setUrl($('trackerUrl').value);
    $('trackerStatus').textContent = 'Checking Brick Checker…';
    const conf = await checker.config();
    if (!conf.signIn) throw new Error("This Brick Checker isn't set up for Google sign-in.");
    $('trackerStatus').textContent = 'Sign in with Google below to finish connecting.';
    const idToken = await renderGoogleButton($('trackerButton'), DRIVE_WEB_CLIENT_ID);
    $('trackerButton').replaceChildren();
    await checker.signIn(idToken);
    renderTracker();
    persistAi();
    notify('Brick Checker connected.');
  } catch (e) {
    $('trackerButton').replaceChildren();
    $('trackerStatus').textContent = e instanceof TrackerAuthError
      ? `Brick Checker refused this sign-in (${e.message}). Its EXTRA_CLIENT_IDS must include BrickCraft's Google client, and ALLOWED_EMAILS your address.`
      : e.message;
  }
}

/** Live prices for the given part numbers in every color the model uses. */
async function fetchPrices(partNumbers) {
  const colors = [...new Set(state.bricks.map((b) => b.color))];
  const keys = partNumbers.flatMap((p) => colors.map((c) => `${p}:${c}`));
  const out = await checker.prices(keys, (done, total) => priceMessage(`Getting live prices… ${done} of ${total}`));
  return out;
}

async function checkPrices(cheaper) {
  if (!state.model) return;
  if (!checker.state().connected) { notify('Connect Brick Checker in Settings first.', true); showTab('ai'); return; }
  $('checkPrices').disabled = true; $('makeCheaper').disabled = true;
  try {
    const before = state.model.bl;
    const parts = cheaper ? await callWorker('partNumbers', { unit: state.model.unit }) : [...new Set(state.model.parts.map((p) => p.part))];
    const { prices, failed } = await fetchPrices(parts);
    state.livePrices = { ...(state.livePrices ?? {}), ...prices };
    state.cheaper = cheaper || state.cheaper;
    await runBuild();
    const after = state.model.bl;
    const miss = failed.length ? ` ${failed.length} part/color combinations have no recent sales, so estimates were used.` : '';
    priceMessage(`${cheaper ? `Rebuilt with the cheapest parts per stud: ${money(after)} on BrickLink at live prices.` : `Live BrickLink total: ${money(after)} (the estimate was ${money(before)}).`}${miss} Prices from ${PRICE_SOURCE}.`);
    $('useEstimates').hidden = false;
    showTab('parts');
  } catch (e) {
    priceMessage(e instanceof TrackerAuthError ? 'Brick Checker needs you to sign in again (Settings).' : e.message);
    renderTracker();
  } finally {
    $('checkPrices').disabled = false; $('makeCheaper').disabled = false;
  }
}

function useEstimates() {
  state.livePrices = null; state.cheaper = false;
  $('useEstimates').hidden = true;
  priceMessage('Back to estimated prices and the standard layout.');
  rebuild();
}

function setupPrices() {
  renderTracker();
  $('trackerConnect').addEventListener('click', connectTracker);
  $('trackerForget').addEventListener('click', () => { checker.forget(); renderTracker(); notify('Brick Checker disconnected on this device.'); });
  $('checkPrices').addEventListener('click', () => checkPrices(false));
  $('makeCheaper').addEventListener('click', () => checkPrices(true));
  $('useEstimates').addEventListener('click', useEstimates);
}

/* ---------- model files ---------- */
const MODEL_FORMAT = 'brickcraft-model';
const MAX_MODEL_FILE = 30 * 1024 * 1024;

function saveModelFile() {
  const snap = snapshotNow();
  if (!snap) { notify(state.sample ? "Samples aren't saved. Add your own photos first." : 'Add a photo first.', true); return; }
  const title = library.name ?? ($('modelTitle').textContent === '3D model' ? 'BrickCraft Model' : $('modelTitle').textContent);
  const text = JSON.stringify({ format: MODEL_FORMAT, version: 1, title, savedAt: new Date().toISOString(), ...snap });
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const name = `${title.replace(/[^\w .-]+/g, '').trim().replace(/\s+/g, '_').slice(0, 60) || 'model'}.brickcraft`;
  const a = el('a', { href: url, download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
  notify(`Saved ${name}.`);
}

async function openModelFile(file) {
  if (!file) return;
  try {
    if (file.size > MAX_MODEL_FILE) throw new UserError('That file is too large to be a BrickCraft model.');
    let data;
    try { data = JSON.parse(await file.text()); } catch { throw new UserError("That isn't a BrickCraft model file."); }
    if (data?.format !== MODEL_FORMAT || data.version !== 1) throw new UserError("That isn't a BrickCraft model file, or it's from a newer version.");
    // The same checks as a Library save: known settings, known sides, PNG or JPEG photos within size limits.
    let entry;
    try { entry = entryOf({ project: randomId(), title: String(data.title ?? '').slice(0, 100), notes: '', settings: data.settings, views: data.views, stats: data.stats ?? null }, randomId(), Date.now(), 'file'); } catch { throw new UserError('That model file is damaged or was changed.'); }
    library.detach();
    const ok = await applyProject({ meta: entry.meta, settings: entry.snapshot.settings, views: entry.snapshot.views });
    if (!ok) throw new UserError("The photos in that file couldn't be opened.");
    notify(`Opened “${entry.meta.title || 'model'}”. Press Save to keep it in your Library.`);
  } catch (e) {
    notify(e instanceof UserError ? e.message : "BrickCraft couldn't open that file.", true);
  }
}

function setupSettings() {
  $('saveFile').addEventListener('click', saveModelFile);
  $('openFile').addEventListener('click', () => { $('modelFile').value = ''; $('modelFile').click(); });
  $('modelFile').addEventListener('change', (e) => openModelFile(e.target.files?.[0]));
  $('saveDefaults').addEventListener('click', () => { const { edits, costs, ...rest } = readConfig(); store.set(DEFAULTS_KEY, JSON.stringify(rest)); describeDefaults(); notify('Saved as the defaults for new models.'); });
  $('resetDefaults').addEventListener('click', () => { store.set(DEFAULTS_KEY, JSON.stringify(FACTORY)); describeDefaults(); notify('Defaults reset.'); });
  $('backupDrive').addEventListener('click', () => backupToDrive(false));
  $('replaceBackup').addEventListener('click', () => backupToDrive(true));
  $('keepBackup').addEventListener('click', () => { staleBackup = null; $('backupStale').hidden = true; backupMessage('Kept the backup in Drive.'); });
  $('restoreDrive').addEventListener('click', restoreFromDrive);
  $('confirmRestore').addEventListener('click', confirmRestore);
  $('cancelRestore').addEventListener('click', () => { pendingRestore = null; $('restoreReview').hidden = true; backupMessage('Nothing was restored.'); });
  $('deleteBackup').addEventListener('click', askDelete);
  $('confirmDelete').addEventListener('click', confirmDelete);
  $('cancelDelete').addEventListener('click', () => { pendingDelete = null; $('deleteConfirm').hidden = true; backupMessage(''); });
  applySettings(readDefaults());
  describeDefaults();
}

/* ---------- updates ---------- */
// Apps that keep this page open (the Android app, an installed web app) would otherwise run an old version for days.
const RUNNING_VERSION = document.querySelector('meta[name="brickcraft-version"]')?.content ?? '';
let updateTimer = null;
async function checkForUpdate() {
  if (!RUNNING_VERSION) return; // local preview
  let latest = '';
  try { latest = (await (await fetch(`version.txt?t=${Date.now()}`, { cache: 'no-store' })).text()).trim(); } catch { return; }
  if (!/^[0-9a-f]{10}$/.test(latest) || latest === RUNNING_VERSION) return;
  // Nothing open, or a saved model with no pending changes: reload quietly. Otherwise ask.
  const busy = state.views.size > 0 && !state.sample && !$('saveState').textContent.startsWith('Saved');
  if (!busy) { location.reload(); return; }
  $('updateBar').hidden = false;
}
function setupUpdates() {
  $('updateBtn').addEventListener('click', () => location.reload());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(); });
  window.addEventListener('focus', checkForUpdate);
  clearInterval(updateTimer);
  updateTimer = setInterval(checkForUpdate, 15 * 60 * 1000);
  setTimeout(checkForUpdate, 5000);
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
  const outputs = { shape: (v) => (v === 0 ? 'as photographed' : v < 0 ? `squarer ${-v}` : `rounder ${v}`), longest: (v) => `${v}`, tolerance: (v) => `${v}`, depth: (v) => `${Math.round(v * 100)}% of width` };
  for (const [id, fmt] of Object.entries(outputs)) {
    const update = () => { $(`${id}Out`).textContent = fmt(Number($(id).value)); };
    $(id).addEventListener('input', () => { update(); rebuild(); });
    update();
  }
  for (const id of ['unit', 'palette', 'hollow', 'clean', 'guess', 'snot', 'tileTop', 'roundCorners', 'slopes', 'curvedSlopes']) $(id).addEventListener('change', rebuild);
  setupRoundCatalog();

  for (const t of TABS) $(`tabbtn-${t}`).addEventListener('click', () => showTab(t));
  $('themeBtn').addEventListener('click', () => {
    const next = THEMES[(THEMES.indexOf($('themeBtn').dataset.theme) + 1) % THEMES.length];
    applyTheme(next);
    store.set('brickcraft.theme', next);
  });
  $('viewFile').addEventListener('change', (e) => addFile(e.target.files?.[0], state.pickSide ?? 'FRONT'));
  $('fillViews').addEventListener('click', fillViews);
  $('describeBtn').addEventListener('click', createFromDescription);
  $('refineBtn').addEventListener('click', refineBuild);
  $('refineText').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); refineBuild(); } });
  $('refineUndo').addEventListener('click', () => { editor.undo(); updateRefineCard(); });
  $('refineRedo').addEventListener('click', () => { editor.redo(); updateRefineCard(); });
  $('refineReset').addEventListener('click', () => { editor.reset(); $('refineHint').textContent = 'Back to the original build. Undo brings the changes back.'; updateRefineCard(); });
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
  // One-time move from the old default (Claude before OpenAI) to Gemini, OpenAI, Claude.
  let savedOrder = store.get('brickcraft.aiOrder');
  if (store.get('brickcraft.aiOrderV2') !== 'true') { if (!savedOrder || savedOrder === 'gemini,claude,openai') savedOrder = DEFAULT_AI_ORDER; store.set('brickcraft.aiOrderV2', 'true'); }
  setAiOrder(savedOrder);
  $('aiCrop').checked = store.get('brickcraft.aiCrop') === 'on';
  $('cropEditor').checked = store.get('brickcraft.cropEditor') !== 'off';
  $('cropEditor').addEventListener('change', () => store.set('brickcraft.cropEditor', $('cropEditor').checked ? 'on' : 'off'));
  $('aiCrop').addEventListener('change', () => store.set('brickcraft.aiCrop', $('aiCrop').checked ? 'on' : 'off'));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { viewer.draw(); stepViewer.draw(); });
  window.addEventListener('pagehide', () => { keys.clear(); enabled.clear(); });

  $('samples').replaceChildren(...SAMPLES.map((s) => el('button', { class: 'btn ghost', type: 'button', text: s.title, onclick: () => loadSample(s).catch(() => notify("Couldn't load that sample.", true)) })));
  buildProviders();
  refreshVaultButtons();
  const best = await createBestKv();
  deviceKeys = createDeviceKeys(best.kv);
  setupAccount();
  library = createLibrary({ host: $('libraryPanel'), el, kv: best.kv, notify, onPrefs: (p) => { onLibraryPrefs(p).catch(() => {}); }, snapshot: async () => snapshotNow(), applyProject, isSample: () => Boolean(state.sample), onSaveState });
  editViewer = createViewer($('editViewer'), { colorOf, background: stageColor });
  editor = createEditor({ el, host: $('editorHost'), getModel: () => state.model, getEdits: () => state.edits ?? '', colors: state.colors, notify,
    palette: () => [...new Set(state.model?.parts.map((p) => p.color) ?? [])],
    onChange: (text) => { state.edits = text; rebuild(); } });
  $('saveBtn').addEventListener('click', askSave);
  setupSettings();
  setupPrices();
  setupUpdates();
  $('newBtn').addEventListener('click', newModel);
  renderViews();
  showModel();
  renderExports();
}

start().catch(() => notify('BrickCraft could not start. Reload the page.', true));

/* ---------- part catalog (rounded edges) ---------- */
// The user's own Rebrickable elements.csv (or the .tar.gz holding it). Only the round parts' colours are kept, on this device.
const ROUND_KEY = 'brickcraft.roundColors';
const ROUND_RB = new Set(['3062b', '6141', '98138', '3063b', '79491', '25269', '3040b', '3039', '11477']);
const roundCatalog = {
  get() { try { const v = localStorage.getItem(ROUND_KEY) ?? ''; return /^[\w=,;]{0,20000}$/.test(v) ? v : ''; } catch { return ''; } },
  set(v) { try { localStorage.setItem(ROUND_KEY, v); } catch { /* storage full or blocked */ } },
};

/** Keeps the whole download on this device (IndexedDB) for later features, and lists its CSV files with row counts. */
async function keepCatalog(file) {
  const db = await new Promise((ok, no) => { const r = indexedDB.open('brickcraft-catalog', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  await new Promise((ok, no) => { const t = db.transaction('files', 'readwrite'); t.objectStore('files').put(file, 'rebrickable'); t.oncomplete = ok; t.onerror = () => no(t.error); });
  db.close();
}

function listCatalog(bytes) {
  const dec = new TextDecoder(); const out = [];
  for (let at = 0; at + 512 <= bytes.length;) {
    const head = bytes.subarray(at, at + 512);
    if (head.every((b) => b === 0)) break;
    const entry = dec.decode(head.subarray(0, 100)).split('\0')[0].split('/').pop();
    const size = parseInt(dec.decode(head.subarray(124, 136)).replace(/[\0 ]/g, ''), 8) || 0;
    if (entry.endsWith('.csv')) { let n = -1; const body = bytes.subarray(at + 512, at + 512 + size); for (let i = 0; i < body.length; i++) if (body[i] === 10) n++; out.push(`${entry} (${Math.max(n, 0).toLocaleString()} rows)`); }
    at += 512 + Math.ceil(size / 512) * 512;
  }
  return out;
}

async function readCatalogText(file) {
  const name = file.name.toLowerCase();
  if (!name.endsWith('.gz') && !name.endsWith('.tgz')) return file.text();
  const bytes = new Uint8Array(await new Response(file.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if (!name.endsWith('.tar.gz') && !name.endsWith('.tgz')) return new TextDecoder().decode(bytes);
  try { localStorage.setItem('brickcraft.catalogFiles', listCatalog(bytes).join('\n')); } catch { /* blocked */ }
  const dec = new TextDecoder();
  for (let at = 0; at + 512 <= bytes.length;) {
    const head = bytes.subarray(at, at + 512);
    if (head.every((b) => b === 0)) break;
    const entry = dec.decode(head.subarray(0, 100)).split('\0')[0].split('/').pop();
    const size = parseInt(dec.decode(head.subarray(124, 136)).replace(/[\0 ]/g, ''), 8) || 0;
    if (entry === 'elements.csv') return dec.decode(bytes.subarray(at + 512, at + 512 + size));
    at += 512 + Math.ceil(size / 512) * 512;
  }
  return '';
}

function roundStatus() {
  const v = roundCatalog.get();
  $('catalogStatus').textContent = v
    ? 'Catalog imported: ' + v.split(';').map((p) => `${p.split('=')[0]} in ${(p.split('=')[1] ?? '').split(',').filter(Boolean).length} colours`).join(', ') + '.'
    : "No catalog imported yet: rounded edges may use colours a round part isn't made in.";
  let kept = ''; try { kept = localStorage.getItem('brickcraft.catalogFiles') ?? ''; } catch { /* blocked */ }
  if (v && kept) $('catalogStatus').textContent += ' Kept: ' + kept.split('\n').join(', ') + '.';
}

function setupRoundCatalog() {
  roundStatus();
  $('catalogFile').addEventListener('change', async (e) => {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    $('catalogStatus').textContent = `Reading ${file.name}…`;
    try {
      const lines = (await readCatalogText(file)).split('\n');
      const head = (lines[0] ?? '').trim().split(',');
      const pi = head.indexOf('part_num'), ci = head.indexOf('color_id');
      if (pi < 0 || ci < 0) throw new UserError("That file has no elements.csv rows. Choose Rebrickable's elements.csv, or the archive with it.");
      const pairs = [];
      for (const line of lines) { const f = line.split(','); if (ROUND_RB.has(f[pi]) && /^\d+$/.test((f[ci] ?? '').trim())) pairs.push(`${f[pi]}:${f[ci].trim()}`); }
      roundCatalog.set(helpers.roundColorsFromRebrickable(pairs.join(',')));
      await keepCatalog(file).catch(() => {});
      roundStatus();
      rebuild();
    } catch (err) { $('catalogStatus').textContent = err instanceof UserError ? err.message : "Couldn't read that file."; }
  });
}
