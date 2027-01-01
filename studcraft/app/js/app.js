// StudCraft web UI. All text from files, AI, or the engine is written with textContent.
import { allSelected, createSelection, plural } from './bulk-select.js';
import * as helpers from './engine.js';
import { PROVIDERS, PROVIDER_IDS, createClients, createCoordinator, createTransport, designWithFallback } from './ai.js';
import { LIMITS, UserError, displayName, redact, validateImageBytes } from './security.js';
import { SCENE_LIMITS, paintScene } from './drawing.js';
import { KeyStore, MIN_PASSPHRASE, clearVault, decryptKeys, encryptKeys, readVault, writeVault } from './vault.js';
import { colorMap, drawMosaic, drawStep } from './render.js';
import { createRebrickable } from './rebrickable.js';
import { createPacks } from './packs.js';
import { LARGE_STUDS, MAX_SIDE, side, sliderTop } from './limits.js';
import { FILE_NAME, VaultError, describePayload, openVault, passphraseProblem, sealVault, vaultTheme, webTheme } from './settings-vault.js';
import { SESSION_HINT, createCloud } from './cloud.js';
import { accountView, authMessage, cleanText, cloudMessage } from './cloud-model.js';
import { createEditor, packGrid, readDraft, unpackGrid } from './editor.js';
import { MAX_IMAGE_BYTES, toB64 } from './secure-format.js';
import { createDraftStore, createPassphraseStore } from './secure-sync.js';
import { createBestKv } from './secure-store.js';
import { NO_FOLDER_TEXT, SAMPLE_NOT_SAVED, createSecurePanel } from './secure-ui.js';
import { StaleBackupError, backupVault, fetchVault, listVaults, markVaultRestored, trashVaults } from './settings-drive.js';
import { createExtras } from './extras.js';
import { createModelCatalog, title as modelTitle } from './model-lists.js';
import { KEY_PAGES, bearerGet, createKeyFinder, startKeyRedirect, takeKeyRedirect } from './gemini-key.js';
import { DRIVE_WEB_CLIENT_ID } from './drive-config.js';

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
  remove(k) { try { localStorage.removeItem(k); } catch { /* blocked storage is fine */ } },
};
const vaultStorage = { getItem: (k) => localStore()?.getItem(k) ?? null, setItem: (k, v) => localStore()?.setItem(k, v), removeItem: (k) => localStore()?.removeItem(k) };
function localStore() { try { return window.localStorage; } catch { return null; } }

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
  if (data.ok) entry.resolve(data.value); else entry.reject(new UserError('StudCraft could not finish that.'));
};
worker.onerror = () => {
  for (const entry of waiting.values()) entry.reject(new UserError('The mosaic engine stopped. Reload the page.'));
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
const state = { catalog: null, colors: new Map(), source: null, result: null, step: 0, name: '', sampleId: null, requested: 0, built: 0, extras: '' };
let extras = null;
let rebrickable = null;

const SAMPLES = [
  { id: 'wave', title: 'Sunset Wave' },
  { id: 'toucan', title: 'Jungle Toucan' },
  { id: 'astronaut', title: 'Cosmic Visor' },
];

/* ---------- theme ---------- */
const THEMES = ['auto', 'light', 'dark'];
function applyTheme(theme) {
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', theme);
  $('themeBtn').textContent = `Theme: ${theme[0].toUpperCase()}${theme.slice(1)}`;
  $('themeBtn').dataset.theme = theme;
}

/* ---------- tabs ---------- */
const TABS = ['studio', 'parts', 'guide', 'export', 'ai', 'library', 'settings'];
function showTab(name) {
  for (const t of TABS) {
    $(`tab-${t}`).hidden = t !== name;
    $(`tabbtn-${t}`).setAttribute('aria-selected', String(t === name));
  }
  if (name === 'guide') renderStep();
  if (name === 'library' && library.user && !library.loaded) refreshLibrary();
  window.scrollTo({ top: 0 });
}

/* ---------- image intake ---------- */
function fitDimensions(w, h) {
  const longest = Math.max(readInt('gridW', 32), readInt('gridH', 32));
  const even = (v) => side(Math.floor((v + 1) / 2) * 2);
  if (w >= h) return [longest, even(Math.round(longest * (h / w)))];
  return [even(Math.round(longest * (w / h))), longest];
}

function setSource(image, width, height, name, sampleId = null) {
  const scale = Math.min(1, LIMITS.workSide / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, w, h);
  const rgba = ctx.getImageData(0, 0, w, h).data;
  const argb = new Int32Array(w * h);
  for (let i = 0, p = 0; i < argb.length; i++, p += 4) {
    argb[i] = (255 << 24) | (rgba[p] << 16) | (rgba[p + 1] << 8) | rgba[p + 2];
  }
  secure?.newProject();
  state.source = { argb, width: w, height: h };
  state.pristine = { argb: argb.slice(), width: w, height: h };
  clearTimeout(statusTimer);
  $('status').hidden = true;
  state.name = name;
  state.sampleId = sampleId;
  renderSaveState();
  $('sourceName').textContent = name;
  $('renameProject').disabled = false;
  showSourcePreview();
  const [gw, gh] = fitDimensions(w, h);
  setSize(gw, gh);
  syncPreset();
  scheduleConvert(true);
}

function showSourcePreview() {
  const { argb, width: w, height: h } = state.source;
  const full = document.createElement('canvas');
  full.width = w;
  full.height = h;
  const data = new ImageData(w, h);
  for (let i = 0, p = 0; i < argb.length; i++, p += 4) {
    data.data[p] = (argb[i] >> 16) & 255;
    data.data[p + 1] = (argb[i] >> 8) & 255;
    data.data[p + 2] = argb[i] & 255;
    data.data[p + 3] = 255;
  }
  full.getContext('2d').putImageData(data, 0, 0);
  const preview = $('sourceCanvas');
  const previewScale = Math.min(1, 480 / Math.max(w, h));
  preview.width = Math.max(1, Math.round(w * previewScale));
  preview.height = Math.max(1, Math.round(h * previewScale));
  preview.getContext('2d').drawImage(full, 0, 0, preview.width, preview.height);
  $('sourceCard').hidden = false;
}

async function loadBytes(bytes, name) {
  if (!await confirmDiscard()) return;
  const info = validateImageBytes(bytes);
  let bitmap;
  try {
    bitmap = await createImageBitmap(new Blob([bytes], { type: info.type }));
  } catch {
    throw new UserError("StudCraft couldn't read that image.");
  }
  try {
    setSource(bitmap, bitmap.width, bitmap.height, name);
  } finally {
    bitmap.close();
  }
}

async function openFile(file) {
  try {
    if (file.size > LIMITS.maxBytes) throw new UserError('That image is larger than 25 MB.');
    await loadBytes(new Uint8Array(await file.arrayBuffer()), displayName(file.name));
    showTab('studio');
  } catch (e) {
    notify(e instanceof UserError ? e.message : "StudCraft couldn't read that image.", true);
  }
}

async function loadSample(sample, then) {
  if (!await confirmDiscard()) return;
  const image = new Image();
  image.onload = () => {
    setSource(image, image.naturalWidth, image.naturalHeight, sample.title, sample.id);
    then?.();
  };
  image.onerror = () => notify("That sample couldn't load.", true);
  image.src = `assets/sample-${sample.id}.jpg`;
}

/* ---------- settings ---------- */
function readInt(id, fallback) {
  const v = Number.parseInt($(id).value, 10);
  return Number.isFinite(v) ? fitBacking(side(v)) : fallback;
}

/** Baseplate backings go in whole baseplates (MosaicLimits.fit): nearest multiple of the side, at least one. */
function fitBacking(v) {
  const s = state.catalog?.backings.find((b) => b.id === $('backing').value)?.side ?? 0;
  if (!s) return v;
  return Math.min(Math.floor(MAX_SIDE / s) * s, Math.max(s, Math.round(v / s) * s));
}

const readConfig = () => ({
  width: readInt('gridW', 32), height: readInt('gridH', 32),
  style: $('style').value, backing: $('backing').value, palette: $('palette').value, rarity: $('rarity').value,
  tolerance: Number($('tolerance').value), dither: $('dither').checked, legal: $('legal').checked,
  brightness: Number($('brightness').value), contrast: Number($('contrast').value), saturation: Number($('saturation').value),
});

function fillSelect(id, items) {
  $(id).replaceChildren(...items.map((i) => el('option', { value: i.id, text: i.title })));
}

/** Sets the mosaic size boxes and their sliders. The sliders' range grows to fit, up to the safety ceiling. */
/* A grid of a different shape than the picture cuts off its sides or top and bottom (the mosaic always shows
   the middle). After a size change, offer the size that fits the whole picture, once per size. */
let sizeAsked = '';
function suggestSize() {
  if (!state.source) return;
  const w = readInt('gridW', 32), h = readInt('gridH', 32);
  const key = `${w}x${h}`;
  if (key === sizeAsked) return;
  const pic = state.source.width / state.source.height, grid = w / h;
  const kept = Math.min(pic, grid) / Math.max(pic, grid);
  if (kept >= 0.95) return;
  const [sw, sh] = fitDimensions(state.source.width, state.source.height);
  if (sw === w && sh === h) return;
  sizeAsked = key;
  $('sizeSuggestText').textContent = `At ${w}×${h} the mosaic shows the middle of the picture and cuts off about ${Math.round((1 - kept) * 100)}% of it. This picture would be better at ${sw}×${sh}, which fits all of it.`;
  $('sizeSuggestUse').textContent = `Use ${sw}×${sh}`;
  $('sizeSuggestKeep').textContent = `Keep ${w}×${h}`;
  $('sizeSuggestUse').onclick = () => { $('sizeSuggestDialog').close(); setSize(sw, sh); syncPreset(); scheduleConvert(true); };
  $('sizeSuggestKeep').onclick = () => $('sizeSuggestDialog').close();
  if (!$('sizeSuggestDialog').open) $('sizeSuggestDialog').showModal();
}

function setSize(w, h) {
  $('gridW').value = w;
  $('gridH').value = h;
  syncSizeSliders();
}

function syncSizeSliders() {
  for (const [box, range] of [['gridW', 'gridWRange'], ['gridH', 'gridHRange']]) {
    const v = readInt(box, 32);
    const r = $(range);
    r.max = String(Math.max(Number(r.max), sliderTop(v)));
    r.value = String(v);
  }
  const studs = readInt('gridW', 32) * readInt('gridH', 32);
  $('sizeHint').textContent = studs > LARGE_STUDS
    ? `Large mosaic: ${studs.toLocaleString()} studs. Building and exports take longer.`
    : `Drag to the end and the slider makes room to go bigger, or type any size up to ${MAX_SIDE}.`;
}

function syncPreset() {
  const v = `${readInt('gridW', 32)}x${readInt('gridH', 32)}`;
  const preset = $('sizePreset');
  preset.value = [...preset.options].some((o) => o.value === v) ? v : 'custom';
}

/** Plate color and show-through for plate backings. Match background is the default. */
function renderPlate() {
  const backing = state.catalog?.backings.find((b) => b.id === $('backing').value);
  const choices = backing?.plateColors ?? [];
  const wall = $('style').value === 'STACKED_BRICK_WALL';
  $('platePanel').hidden = wall || !choices.length || !extras;
  if ($('platePanel').hidden) return;
  const { id: manual, show } = extras.plate();
  const r = state.result;
  const matched = r && r.plateColor !== undefined ? r.plateColor : null;
  // Swatches are drawn on canvas, like the editor's, because the page's CSP blocks inline styles.
  const dot = (id, size, cls) => {
    const face = el('canvas', { width: String(size), height: String(size), class: cls, 'aria-hidden': 'true' });
    const c = state.colors.get(id);
    const g = face.getContext('2d');
    if (c && g) { g.fillStyle = `rgb(${c.r},${c.g},${c.b})`; g.beginPath(); g.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2); g.fill(); }
    return face;
  };
  const swatch = (id) => dot(id, 20, 'swatch');
  const name = (id) => state.colors.get(id)?.name ?? 'plate';
  const isManual = manual !== null && choices.includes(manual);
  const match = el('button', { type: 'button', class: 'plate-match', role: 'radio', 'aria-checked': String(!isManual), onclick: () => { if (isManual) extras.setPlate(null); } },
    !isManual && matched !== null ? swatch(matched) : null,
    el('span', { text: matched !== null && !isManual ? `Match background (recommended): ${name(matched)}` : 'Match background (recommended)' }));
  const buttons = choices.map((id) => {
    const face = dot(id, 24, 'plate-dot');
    return el('button', { type: 'button', class: 'plate-swatch', role: 'radio', title: `${name(id)} plate`, 'aria-label': `${name(id)} plate`, 'aria-checked': String(isManual && manual === id), onclick: () => extras.setPlate(id) }, face);
  });
  $('plateSwatches').replaceChildren(match, ...buttons);
  $('plateLabel').textContent = backing?.side ? 'Baseplate color' : 'Plate color';
  renderPlateMix(backing, choices, isManual ? manual : matched, dot, name);
  $('plateShow').checked = show;
  const saved = r?.plateSaved ?? 0;
  $('plateHint').textContent = !show ? 'Every stud gets a piece.' : saved > 0 ? `Saves ${saved.toLocaleString('en-US')} studs. Studs in the plate color are left off.` : 'Studs in the plate color are left off.';
}

/** Mixed colors: a map of the plates, each picked on its own. Unpicked plates use the color above. */
const plateMix = { open: false, pick: -1 };
function renderPlateMix(backing, choices, base, dot, name) {
  const side = backing?.side || 16;
  const cols = Math.max(1, Math.ceil(readInt('gridW', 32) / side));
  const rows = Math.max(1, Math.ceil(readInt('gridH', 32) / side));
  const n = cols * rows;
  $('plateMixPanel').hidden = n <= 1 || n > 256;
  if ($('plateMixPanel').hidden) return;
  const saved = extras.mix();
  const mix = saved.length === n ? saved : new Array(n).fill(0);
  const mixed = mix.some((v) => v !== 0);
  const kind = backing?.side ? 'baseplate' : 'plate';
  const on = mixed || plateMix.open;
  $('plateMixOn').checked = on;
  $('plateMixHint').textContent = `Pick a color for each ${kind}. The rest use the color above.`;
  for (const id of ['plateMixGrid', 'plateMixPick', 'plateMixSwatches']) $(id).hidden = !on;
  $('plateMixReset').hidden = !mixed;
  if (!on) return;
  const size = Math.max(10, Math.min(36, Math.floor(260 / Math.max(cols, rows))));
  const label = (k) => `${kind[0].toUpperCase()}${kind.slice(1)} ${String.fromCharCode(65 + Math.min(Math.floor(k / cols), 25))}${(k % cols) + 1}`;
  const cells = mix.map((own, k) => {
    const face = el('canvas', { width: String(size), height: String(size), 'aria-hidden': 'true' });
    const c = state.colors.get(own || base);
    const g = face.getContext('2d');
    if (c && g) { g.fillStyle = `rgb(${c.r},${c.g},${c.b})`; g.fillRect(0, 0, size, size); }
    return el('button', {
      type: 'button', class: own ? 'own' : '', 'aria-pressed': String(plateMix.pick === k),
      title: `${label(k)}: ${name(own || base)}`, 'aria-label': `${label(k)}, ${name(own || base)}`,
      onclick: () => { plateMix.pick = k; renderPlate(); },
    }, face);
  });
  // One row element per plate row, so the layout needs no inline style.
  const rowEls = [];
  for (let r = 0; r < rows; r++) rowEls.push(el('div', { class: 'plate-mix-row' }, ...cells.slice(r * cols, r * cols + cols)));
  $('plateMixGrid').replaceChildren(...rowEls);
  const k = plateMix.pick;
  if (k < 0 || k >= n) {
    $('plateMixPick').textContent = `Click a ${kind} to change its color. Rows are lettered from the top, columns numbered from the left.`;
    $('plateMixSwatches').replaceChildren();
    return;
  }
  $('plateMixPick').textContent = `${label(k)}: pick its color.`;
  const set = (id) => { const m = [...mix]; m[k] = id; extras.setMix(m); };
  $('plateMixSwatches').replaceChildren(
    el('button', { type: 'button', class: 'plate-match', role: 'radio', 'aria-checked': String(mix[k] === 0), onclick: () => set(0) }, el('span', { text: 'Same as above' })),
    ...choices.map((id) => el('button', { type: 'button', class: 'plate-swatch', role: 'radio', title: name(id), 'aria-label': name(id), 'aria-checked': String(mix[k] === id), onclick: () => set(id) }, dot(id, 24, 'plate-dot'))),
  );
}

/** Frame on or off and its color. A flat mosaic needs a backing to hold a frame. */
function renderFrame() {
  if (!extras) { $('framePanel').hidden = true; return; }
  $('framePanel').hidden = false;
  const wall = $('style').value === 'STACKED_BRICK_WALL';
  const backing = $('backing').value;
  const supported = wall || backing !== 'SELF_SUPPORTING_WALL';
  const color = extras.frame();
  const choices = state.catalog?.frameColors ?? [];
  $('frameOn').checked = color !== null;
  $('frameOn').disabled = !supported;
  const dot = (id) => {
    const face = el('canvas', { width: '24', height: '24', class: 'plate-dot', 'aria-hidden': 'true' });
    const c = state.colors.get(id);
    const g = face.getContext('2d');
    if (c && g) { g.fillStyle = `rgb(${c.r},${c.g},${c.b})`; g.beginPath(); g.arc(12, 12, 12, 0, Math.PI * 2); g.fill(); }
    return face;
  };
  const name = (id) => state.colors.get(id)?.name ?? 'frame';
  $('frameSwatches').hidden = color === null || !supported;
  $('frameHangerRow').hidden = color === null || !supported || wall;
  $('frameHanger').checked = extras.hanger();
  $('joinRow').hidden = color !== null || wall || backing !== 'PLATES_16X16' || !(Number($('gridW').value) > 16 || Number($('gridH').value) > 16);
  $('joinPlates').checked = extras.join();
  $('frameSwatches').replaceChildren(...choices.map((id) => el('button', {
    type: 'button', class: 'plate-swatch', role: 'radio', title: `${name(id)} frame`, 'aria-label': `${name(id)} frame`,
    'aria-checked': String(color === id), onclick: () => extras.setFrame(id),
  }, dot(id))));
  const parts = state.result?.frameParts ? ` ${state.result.frameParts} parts.` : '';
  $('frameHint').textContent = !supported ? 'Pick a backing first: a frame needs something to hold on to.'
    : wall ? `Plinth, sides and top course in bricks, with a tile cap.${parts}`
    : backing === 'BASEPLATES_32X32' || backing === 'BASEPLATES_48X48' ? `Clamps the baseplate edges from both sides so it can hang, with a brick wall on top. Inner seams need plates across them on top.${parts}`
    : backing === 'TECHNIC_FRAMES_16X16' ? `Plates lock the back edge and seams; a two-brick wall stands 2 plates proud.${parts}`
    : `Plates lock the back edge and every seam; a brick wall stands 2 plates proud.${parts}`;
}

function syncLabels() {
  const signed = (v) => `${v > 0 ? '+' : ''}${Math.round(v * 100)}%`;
  $('toleranceOut').textContent = String($('tolerance').value);
  $('brightnessOut').textContent = signed(Number($('brightness').value));
  $('contrastOut').textContent = `${Math.round(Number($('contrast').value) * 100)}%`;
  $('saturationOut').textContent = `${Math.round(Number($('saturation').value) * 100)}%`;
  const wall = $('style').value === 'STACKED_BRICK_WALL';
  $('backing').disabled = wall;
  renderPlate();
  renderFrame();
  rebrickable?.renderPicker();
  const style = state.catalog?.styles.find((s) => s.id === $('style').value);
  const palette = state.catalog?.palettes.find((s) => s.id === $('palette').value);
  $('settingHint').textContent = [style?.description, palette?.description].filter(Boolean).join('. ');
}

/* ---------- conversion ---------- */
let timer;
let running = false;
let again = false;
function scheduleConvert(now = false) {
  if (editor?.isEdited()) {
    const wanted = readConfig();
    writeConfig(state.applied);
    confirmDiscard().then((ok) => {
      if (!ok) return;
      writeConfig(wanted);
      scheduleConvert(now);
    });
    return;
  }
  state.requested += 1;
  syncLabels();
  clearTimeout(timer);
  timer = setTimeout(runConvert, now ? 0 : 140);
}

async function runConvert() {
  if (!state.source) return;
  if (running) { again = true; return; }
  running = true;
  const building = state.requested;
  $('busy').hidden = false;
  $('editBtn').disabled = true;
  try {
    const copy = state.source.argb.slice();
    const sentConfig = state.extras ? { ...readConfig(), extras: state.extras } : readConfig();
    const json = await callWorker('convert', { argb: copy.buffer, width: state.source.width, height: state.source.height, config: sentConfig }, [copy.buffer]);
    const parsed = JSON.parse(json);
    if (parsed.shortage) {
      // The current mosaic stays as it was: nothing is built with holes or extra pieces.
      state.built = building;
      showShortage(parsed);
      return;
    }
    showShortage(null);
    state.result = parsed;
    state.built = building;
    const settingsChanged = state.lastBuilt?.source === state.source && JSON.stringify(state.lastBuilt.config) !== JSON.stringify(sentConfig);
    state.lastBuilt = { source: state.source, config: sentConfig };
    const appliedConfig = state.result.extras ? { ...sentConfig, extras: state.result.extras } : sentConfig;
    // The editor's color search offers only the colors the stud part is made in.
    helpers.setPartContext(appliedConfig.style, appliedConfig.palette, appliedConfig.extras ?? '');
    state.applied = appliedConfig;
    state.step = Math.min(state.step, Math.max(0, state.result.steps.length - 1));
    editor?.load(state.result.width, state.result.height, appliedConfig, state.result.grid);
    renderAll();
    if (settingsChanged) secure?.touch();
    offerDraft?.();
    offerDraft = null;
  } catch (e) {
    notify(e instanceof UserError ? e.message : 'StudCraft could not build that mosaic.', true);
  } finally {
    running = false;
    $('busy').hidden = true;
    $('editBtn').disabled = false;
    if (again) { again = false; runConvert(); }
  }
}

function showShortage(info) {
  $('setBanner').hidden = !info;
  if (!info) return;
  const fits = info.fitW > 0;
  $('setBannerText').textContent = fits ? `${info.shortage} The mosaic was not changed.` : `${info.shortage} These sets can't fill a 16×16 mosaic with this buffer. Add sets or reduce the buffer.`;
  $('setBannerFit').hidden = !fits;
  if (fits) {
    $('setBannerFit').textContent = `Use largest size: ${info.fitW}×${info.fitH}`;
    $('setBannerFit').dataset.w = info.fitW;
    $('setBannerFit').dataset.h = info.fitH;
  }
}

function useLargestSize(w, h) {
  setSize(w, h);
  syncPreset();
  scheduleConvert(true);
}

async function applyExtras(text) {
  if (text === state.extras) return;
  if (!await confirmDiscard()) { extras.load(state.extras); return; }
  state.extras = text;
  scheduleConvert(true);
}

async function previewExtras(text) {
  if (!state.source) return null;
  const copy = state.source.argb.slice();
  const json = await callWorker('preview', { argb: copy.buffer, width: state.source.width, height: state.source.height, config: { ...readConfig(), extras: text } }, [copy.buffer]);
  return JSON.parse(json);
}

function renderSetParts(r) {
  const s = r.setReport;
  $('setPartsCard').hidden = !s;
  if (!s) return;
  $('setStats').replaceChildren(
    stat(money(s.additionalPab), 'additional parts'),
    stat(s.used.toLocaleString('en-US'), 'pieces used'),
    stat(s.left.toLocaleString('en-US'), 'left over'),
    stat(s.shortage.toLocaleString('en-US'), 'short'),
    stat(money(s.ownedValue), 'value of owned pieces'),
  );
  $('setNotes').replaceChildren(...s.notes.map((n) => el('p', { class: 'hint', text: n.text })));
  $('setContrib').replaceChildren(...s.sets.map((c) => el('div', { class: 'bom-row' }, el('span', {}), el('div', {}, el('span', { text: `${c.number} ${c.name}` }), el('small', { text: `Quantity ${c.qty}` })), el('span', { class: 'num', text: `×${c.used}` }), el('span', {}))));
  $('setLines').replaceChildren(...s.lines.filter((l) => l.used > 0).map((l) => el('div', { class: 'bom-row' }, swatch(l.colorId), el('div', {}, el('span', { text: `${l.partName} (${l.part})` }), el('small', { text: l.colorName })), el('span', { class: 'num', text: `${l.used} of ${l.available}` }), el('span', { class: 'num', text: `${l.available - l.used} left` }))));
}

/* ---------- rendering ---------- */
const stat = (value, label) => el('div', { class: 'stat' }, el('b', { text: value }), el('span', { text: label }));

function swatch(colorId) {
  const c = state.colors.get(colorId);
  const canvas = el('canvas', { class: 'swatch', width: '20', height: '20', 'aria-hidden': 'true' });
  const ctx = canvas.getContext('2d');
  if (c) { ctx.fillStyle = `rgb(${c.r},${c.g},${c.b})`; ctx.fillRect(0, 0, 20, 20); }
  return canvas;
}

/** "Could be built from the pieces in set X": one set's 1x1 pieces cover every colour (2026-12-20). */
function renderSetIdea(r) {
  const ideas = r.setIdeas ?? [];
  $('setIdea').hidden = ideas.length === 0;
  if (!ideas.length) return;
  $('setIdeaMain').textContent = `Could be built from the pieces in ${ideas[0].label}`;
  const others = ideas.slice(1).map((i) => i.label);
  $('setIdeaMore').textContent = `${others.length ? `Or ${others.join(' or ')}. ` : ''}Every colour is in the set. Click to pick it in Build from Sets.`;
  $('setIdea').onclick = () => extras?.useSet(ideas[0].num, ideas[0].copies);
}

/** Builder's notes in the instructions: 'size', 'color', 'both' or 'none'. Both until one is unticked. The boxes sit by the PDFs. */
const NOTES_KEY = 'studcraft.builderNotes', NOTE_CODES = ['size', 'color', 'both', 'none'];
let notesNow = null; // a private window keeps the choice for this visit only
const builderNotes = () => { try { const v = localStorage.getItem(NOTES_KEY); if (NOTE_CODES.includes(v)) return v; } catch { /* private window */ } return notesNow ?? 'both'; };
function renderBuilderNotes() {
  const code = builderNotes(), on = { size: code === 'size' || code === 'both', color: code === 'color' || code === 'both', both: code === 'both' };
  for (const box of document.querySelectorAll('[data-notes]')) box.checked = on[box.dataset.notes];
}
function setBuilderNotes(code) {
  if (!NOTE_CODES.includes(code)) return;
  notesNow = code; try { localStorage.setItem(NOTES_KEY, code); } catch { /* private window: for this visit only */ }
  renderBuilderNotes();
}
function initBuilderNotes() {
  const copy = $('builderNotes').cloneNode(true); copy.removeAttribute('id'); $('fmNotes').replaceWith(copy); // the same boxes in the Frame Maker
  for (const box of document.querySelectorAll('[data-notes]')) box.addEventListener('change', () => {
    const code = builderNotes(), which = box.dataset.notes;
    const size = which === 'both' ? box.checked : which === 'size' ? box.checked : code === 'size' || code === 'both';
    const color = which === 'both' ? box.checked : which === 'color' ? box.checked : code === 'color' || code === 'both';
    setBuilderNotes(size && color ? 'both' : size ? 'size' : color ? 'color' : 'none');
  });
  renderBuilderNotes();
}

/** Build level menu: shows the picked level, what it means, and how hard the current build is. */
/** Build levels are switched on in Settings; until then the choice stays out of the Studio. */
const LEVELS_KEY = 'studcraft.buildLevels';
const buildLevelsOn = () => { try { return localStorage.getItem(LEVELS_KEY) === '1'; } catch { return false; } };
function setBuildLevelsOn(on) {
  try { if (on) localStorage.setItem(LEVELS_KEY, '1'); else localStorage.removeItem(LEVELS_KEY); } catch { /* private window: for this visit only */ }
  $('buildLevelsOn').checked = on; state.levelsShown = on;
  if (!on && extras?.level()) pickBuildLevel(''); else renderBuildLevel();
}
function renderBuildLevel(r = state.result) {
  const code = extras?.level() ?? null;
  $('buildLevelBox').hidden = !state.levelsShown;
  $('buildLevel').value = code ? String(code) : '';
  const picked = state.levels?.find((l) => l.code === code);
  const rated = state.levels?.find((l) => l.code === r?.level);
  let text = picked ? `${picked.detail}.` : 'Pick a level to make the build easier or let it go all out.';
  if (rated) text += ` This build is ${rated.title}${picked && picked.code !== rated.code ? ` (you picked ${picked.title})` : ''}.`;
  $('buildLevelHint').textContent = text;
}

/** Shapes the settings for a level (the shared engine shapes the mosaic itself); empty clears the level. */
function pickBuildLevel(value) {
  const level = state.levels.find((l) => String(l.code) === value);
  if (!level) { extras.setLevel(null); renderBuildLevel(); return; }
  const [w, h] = helpers.buildLevelSize(level.code, readInt('gridW', 32), readInt('gridH', 32));
  if (level.code <= 2) {
    if ($('style').value === 'STACKED_BRICK_WALL') $('style').value = 'ROUND_TILES_ART';
    const plate = state.catalog.backings.find((b) => b.id === $('backing').value)?.side ?? 0;
    if (plate > w || plate > h) $('backing').value = 'PLATES_16X16';
  }
  setSize(fitBacking(w), fitBacking(h));
  syncPreset();
  if (!level.blending) $('dither').checked = false;
  extras.setLevel(level.code, { frame: level.frame, hanger: level.hanger });
  renderBuildLevel();
}

function renderAll() {
  const r = state.result;
  renderBuildLevel(r);
  renderDesign();
  drawMosaic($('mosaic'), r, state.colors);
  $('stats').replaceChildren(
    stat(`${r.width}×${r.height}`, 'studs'),
    stat(r.pricing.pieces.toLocaleString('en-US'), 'pieces'),
    stat(money(r.pricing.pab), r.setReport ? 'additional parts' : 'Pick a Brick est.'),
    stat(`${r.validation.score}%`, 'build score'),
  );
  renderSetIdea(r);
  renderSetParts(r);
  renderPlate();
  renderFrame();
  extras?.refresh();
  $('costStats').replaceChildren(
    stat(money(r.pricing.pab), r.setReport ? 'Additional, Pick a Brick' : 'Pick a Brick'),
    stat(money(r.pricing.bl), r.setReport ? 'Additional, BrickLink' : 'BrickLink'),
    stat(money(r.pricing.backing), 'Backing'),
    stat(money(r.pricing.perStud), 'Per stud'),
    stat(String(r.pricing.pieces), 'Pieces'),
    stat(String(r.pricing.lots), 'Lots'),
  );
  $('checks').replaceChildren(...r.validation.checks.map((c) => el('div', { class: 'check' },
    el('div', { class: 'check-head' }, el('span', { text: c.title }), el('span', { class: `pill ${c.severity.toLowerCase()}`, text: c.severity === 'PASS' ? 'Pass' : c.severity === 'WARNING' ? 'Warning' : 'Error' })),
    el('p', { text: c.detail }))));
  $('bom').replaceChildren(...r.bom.map((l) => el('div', { class: 'bom-row' },
    swatch(l.colorId),
    el('div', {}, el('span', { text: `${l.partName} (${l.part})` }), el('small', { text: `${l.colorName} · ${r.setReport ? `${l.owned} from your sets` : l.rarity}${l.alt ? ` · Swap: ${l.alt}` : ''}` })),
    el('span', { class: 'num', text: `×${l.qty}` }),
    el('span', { class: 'num', text: money(l.pabTotal) }))));
  $('suggestions').replaceChildren(...(r.suggestions.length ? r.suggestions.map((s) => el('div', { class: 'check' },
    el('div', { class: 'check-head' }, el('span', { text: s.title }), el('span', { class: 'pill pass', text: `~${money(s.save)}` })),
    el('p', { text: s.detail }))) : [el('p', { class: 'hint', text: 'This build is already well optimized.' })]));
  renderExports();
  renderStep();
}

function renderStep() {
  const r = state.result;
  if (!r || r.steps.length === 0 || $('tab-guide').hidden) return;
  const step = r.steps[state.step];
  $('stepTitle').textContent = `Step ${step.n}: ${step.title}`;
  $('stepSub').textContent = step.subtitle;
  $('stepCount').textContent = `${state.step + 1} of ${r.steps.length}`;
  const range = $('stepRange');
  range.max = String(r.steps.length);
  range.value = String(state.step + 1);
  $('stepPrev').disabled = state.step === 0;
  $('stepNext').disabled = state.step >= r.steps.length - 1;
  drawStep($('stepCanvas'), r, state.colors, state.step);
  $('stepParts').replaceChildren(...step.parts.map((l) => el('div', { class: 'bom-row' },
    swatch(l.colorId),
    el('div', {}, el('span', { text: l.part }), el('small', { text: l.code ? `${l.colorName} · Color ${l.code}` : l.colorName })),
    el('span', { class: 'num', text: `×${l.qty}` }),
    el('span', {}))));
}

/** "Chikorita_16x16.ldr" becomes "Chikorita_16x16 v3.ldr": each download is kept as its own iteration. */
function iteratedName(name, counts) {
  const dot = name.lastIndexOf('.');
  const ext = dot > 0 && /^[A-Za-z0-9]{1,8}$/.test(name.slice(dot + 1)) ? name.slice(dot + 1) : null;
  const base = ext ? name.slice(0, dot) : name;
  const key = name.toLowerCase();
  const n = (Number.isInteger(counts[key]) ? counts[key] : 0) + 1;
  counts[key] = n;
  return ext ? `${base} v${n}.${ext}` : `${base} v${n}`;
}
const ITERATIONS = 'studcraft.exportIterations';
function nextName(name) {
  let counts = {};
  try { counts = JSON.parse(store.get(ITERATIONS) ?? '{}') ?? {}; } catch { counts = {}; }
  if (typeof counts !== 'object' || Array.isArray(counts)) counts = {};
  const out = iteratedName(name, counts);
  try { store.set(ITERATIONS, JSON.stringify(counts)); } catch { /* the name still works without a saved count */ }
  return out;
}

let saveState = { saved: false, name: null };
/** Shows whether the open mosaic is saved. Samples are never saved, so Save is off for them. */
function renderSaveState() {
  const sample = Boolean(state.sampleId);
  $('saveState').textContent = sample ? 'Sample · not saved' : saveState.saved ? `Saved as “${saveState.name ?? ''}”` : 'Not saved';
  $('saveProject').textContent = saveState.saved && !sample ? 'Rename & save…' : 'Save…';
  $('saveProject').disabled = sample || !state.source;
}

function download(text, name, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = el('a', { href: url, download: nextName(name) });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/* ---------- Frame Maker: just a frame, any size ---------- */
const frameMaker = { color: null, kit: null, seq: 0 };

function setupFrameMaker() {
  $('frameMakerOpen').addEventListener('click', openFrameMaker);
  $('fmDone').addEventListener('click', () => $('frameMakerDialog').close());
  for (const id of ['fmW', 'fmH', 'fmCourses', 'fmCap', 'fmHang']) $(id).addEventListener('input', renderFrameMaker);
  $('fmCopyXml').addEventListener('click', async () => {
    if (!frameMaker.kit) return;
    const condition = await askCondition(false);
    if (!condition) return;
    const xml = condition === 'NEW' ? frameMaker.kit.xml : frameMaker.kit[`xml${condition}`];
    copy(xml, `BrickLink wanted list (${condition === 'MIXED' ? 'new or used' : condition.toLowerCase()}) copied. On BrickLink: Want > Upload, then paste.`);
  });
  $('fmCopyText').addEventListener('click', () => frameMaker.kit && copy(frameMaker.kit.text, 'Parts list copied.'));
  $('fmPdf').addEventListener('click', async () => {
    const kit = frameMaker.kit;
    if (!kit) return;
    try {
      const bytes = await callWorker('frameKitPdf', { width: kit.width, height: kit.height, color: frameMaker.color, courses: Number($('fmCourses').value), cap: $('fmCap').checked, hangable: $('fmHang').checked, notes: builderNotes() });
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      const link = el('a', { href: url, download: nextName(`studcraft_frame_${kit.width}x${kit.height}_instructions.pdf`) });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
    } catch {
      notify('StudCraft could not make that file.', true);
    }
  });
}

function openFrameMaker() {
  const colors = state.catalog?.frameColors ?? [11];
  if (frameMaker.color === null) frameMaker.color = colors[0];
  $('frameMakerDialog').showModal();
  renderFrameMaker();
}

async function renderFrameMaker() {
  const fmSide = (id) => Math.min(MAX_SIDE, Math.max(4, Number.parseInt($(id).value, 10) || 4));
  const w = fmSide('fmW');
  const h = fmSide('fmH');
  const r = state.result;
  const quicks = [
    ...(r ? [[`This mosaic (${r.width}x${r.height})`, r.width, r.height]] : []),
    ['32x32 baseplate', 32, 32], ['48x48 baseplate', 48, 48], ['2x2 of 32x32', 64, 64], ['2x2 of 48x48', 96, 96], ['16x16 plate', 16, 16],
  ];
  $('fmQuick').replaceChildren(...quicks.map(([label, qw, qh]) => el('button', {
    type: 'button', text: label, 'aria-pressed': String(w === qw && h === qh),
    onclick: () => { $('fmW').value = qw; $('fmH').value = qh; renderFrameMaker(); },
  })));
  const name = (id) => state.colors.get(id)?.name ?? `Color ${id}`;
  $('fmColorName').textContent = name(frameMaker.color);
  $('fmColors').replaceChildren(...(state.catalog?.frameColors ?? []).map((id) => {
    const face = el('canvas', { width: '24', height: '24', class: 'plate-dot', 'aria-hidden': 'true' });
    const c = state.colors.get(id);
    const g = face.getContext('2d');
    if (c && g) { g.fillStyle = `rgb(${c.r},${c.g},${c.b})`; g.beginPath(); g.arc(12, 12, 12, 0, Math.PI * 2); g.fill(); }
    return el('button', {
      type: 'button', class: 'plate-swatch', role: 'radio', title: name(id), 'aria-label': name(id),
      'aria-checked': String(frameMaker.color === id), onclick: () => { frameMaker.color = id; renderFrameMaker(); },
    }, face);
  }));
  const seq = ++frameMaker.seq;
  const kit = JSON.parse(await callWorker('frameKit', { width: w, height: h, color: frameMaker.color, courses: Number($('fmCourses').value), cap: $('fmCap').checked, hangable: $('fmHang').checked }));
  if (seq !== frameMaker.seq) return;
  frameMaker.kit = kit;
  const cm = (s) => (s * 0.8).toFixed(1);
  $('fmSize').textContent = `Goes around ${kit.width} x ${kit.height} studs. Outside ${kit.outsideWidth} x ${kit.outsideHeight} studs (${cm(kit.outsideWidth)} x ${cm(kit.outsideHeight)} cm). Shows ${kit.width - 2} x ${kit.height - 2} studs inside.`;
  $('fmTotal').textContent = `${kit.parts} parts · about $${kit.pab.toFixed(2)} at LEGO Pick a Brick, $${kit.bricklink.toFixed(2)} on BrickLink`;
  $('fmLines').replaceChildren(...kit.lines.map((l) => el('li', { text: `${l.qty} x ${l.name} (${l.part})${l.color ? `, ${l.color}` : ''}` })));
}

async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    notify(message);
  } catch {
    notify('Your browser blocked copying. Use the download button instead.', true);
  }
}

const needResult = () => {
  if (state.result) return true;
  notify('Open an image first.', true);
  return false;
};

const PRO_EXPORTS = [
  { id: 'POSTER_PNG', title: 'Poster PNG', text: 'High-resolution picture of the finished mosaic.', type: 'image/png' },
  { id: 'STUD_MAP_PNG', title: 'Stud map PNG', text: 'Numbered chart with stud coordinates and a color key.', type: 'image/png' },
  { id: 'INSTRUCTIONS_PDF', title: 'Building instructions PDF', text: 'Cover, parts list with color names and IDs, section map, and numbered steps.', type: 'application/pdf' },
  { id: 'STUDIO_IO', title: 'BrickLink Studio (.io)', text: 'Model with parts, colors, backing, and build steps.', type: 'application/octet-stream' },
  { id: 'LDRAW_LDR', title: 'LDraw model (.ldr)', text: 'Plain LDraw with build steps.', type: 'text/plain' },
  { id: 'LDRAW_MPD', title: 'LDraw multi-part (.mpd)', text: 'Separate backing and surface submodels.', type: 'text/plain' },
  { id: 'FRAME_PDF', title: 'Frame-only instructions PDF', text: 'Just the frame: parts list and one page per course, with the plates outlined.', type: 'application/pdf', frame: true },
];

async function downloadPro(item, button) {
  if (!needResult()) return;
  button.disabled = true;
  try {
    await editor.flush();
    const out = await callWorker('pro', { kind: item.id, title: state.name, level: !!state.levelsShown, notes: builderNotes() });
    const url = URL.createObjectURL(new Blob([out.bytes], { type: item.type }));
    const link = el('a', { href: url, download: nextName(out.name) });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  } catch {
    notify('StudCraft could not make that file.', true);
  } finally {
    button.disabled = false;
  }
}

const packs = createPacks({ box: $('packBox'), el, notify, needResult, saveName: nextName, title: () => state.name,
  mosaic: async () => { await editor.flush(); const out = await callWorker('pro', { kind: 'LDRAW_LDR', title: state.name }); return { title: state.name, pieces: state.result.pieces, level: String(extras?.level() ?? ''), notes: builderNotes(), ldraw: new TextDecoder().decode(out.bytes) }; } });

function renderExports() {
  packs.changed();
  const c = state.catalog;
  if (!$('proList').childElementCount) {
    $('proList').replaceChildren(...PRO_EXPORTS.map((item) => el('div', { class: 'list-item', ...(item.frame ? { 'data-frame-only': '1' } : {}) },
      el('div', {}, el('strong', { text: item.title }), el('p', { text: item.text })),
      el('div', { class: 'list-actions' }, el('button', { class: 'btn ghost', type: 'button', text: 'Download', 'data-pro': item.id, onclick: (e) => downloadPro(item, e.currentTarget) })))));
  }
  const framed = Boolean(state.result?.frameParts);
  for (const row of $('proList').querySelectorAll('[data-frame-only]')) row.hidden = !framed;
  const pdfRow = $('proList').querySelector('[data-pro="INSTRUCTIONS_PDF"]')?.closest('.list-item')?.querySelector('strong');
  if (pdfRow) pdfRow.textContent = framed ? 'Building instructions PDF (mosaic + frame)' : 'Building instructions PDF';
  $('csvList').replaceChildren(...c.csvFormats.map((f) => el('div', { class: 'list-item' },
    el('div', {}, el('strong', { text: f.title }), el('p', { text: f.description })),
    el('div', { class: 'list-actions' }, el('button', { class: 'btn ghost', type: 'button', text: 'Download CSV', 'data-csv': f.id, onclick: async () => {
      if (!needResult()) return;
      const condition = asksCondition(f.id) ? await askCondition() : 'NEW';
      if (!condition) return;
      const out = await callWorker('csv', { format: f.id, condition, spares: wantsSpares(f.id) });
      download(out.text, out.name, 'text/csv;charset=utf-8');
    } })))));
  const quotes = new Map((state.result?.quotes ?? []).map((q) => [q.id, q]));
  $('cartList').replaceChildren(...c.marketplaces.map((m) => {
    const q = quotes.get(m.id);
    const link = q && /^https:\/\/[a-z0-9.-]+\//i.test(q.url)
      ? el('a', { class: 'btn ghost', href: q.url, target: '_blank', rel: 'noopener noreferrer', text: 'Open store' }) : null;
    return el('div', { class: 'list-item' },
      el('div', {}, el('strong', { text: q ? `${m.title} · ${money(q.total)}` : m.title }), el('p', { text: m.howTo })),
      el('div', { class: 'list-actions' },
        el('button', { class: 'btn ghost', type: 'button', text: 'Download', onclick: async () => {
          if (!needResult()) return;
          const condition = asksCondition(m.id) ? await askCondition() : 'NEW';
          if (!condition) return;
          const out = await callWorker('cart', { marketplace: m.id, condition, spares: wantsSpares(m.id) });
          download(out.text, out.name, out.name.endsWith('.xml') ? 'application/xml' : 'text/csv;charset=utf-8');
        } }),
        el('button', { class: 'btn ghost', type: 'button', text: 'Copy', onclick: async () => {
          if (!needResult()) return;
          const condition = asksCondition(m.id) ? await askCondition() : 'NEW';
          if (!condition) return;
          const out = await callWorker('cart', { marketplace: m.id, condition, spares: wantsSpares(m.id) });
          copy(out.text, 'Copied.');
        } }),
        link));
  }));
}

/** Asks "New, used or mixed?" before a BrickLink or BrickOwl list. Resolves to NEW, USED, MIXED, or null for Cancel. */
function askCondition(offerSpares = true) {
  const d = $('conditionDialog');
  $('conditionSpares').checked = false; $('conditionSparesRow').hidden = !offerSpares;
  return new Promise((resolve) => {
    const done = (value) => { d.removeEventListener('close', onClose); for (const b of buttons) b.onclick = null; if (d.open) d.close(); resolve(value); };
    const onClose = () => done(null);
    const buttons = [...d.querySelectorAll('[data-condition]')];
    for (const b of buttons) b.onclick = () => done(b.dataset.condition || null);
    d.addEventListener('close', onClose);
    d.showModal();
  });
}
const asksCondition = (id) => ['BRICKLINK_BRICKOWL', 'BRICKLINK', 'BRICKOWL'].includes(id);
const wantsSpares = (id) => asksCondition(id) && $('conditionSpares').checked;

/* ---------- stud editor ---------- */
let editor = null;
let offerDraft = null;
let draftPending = false;
let discardAnswer = null;

function writeConfig(c) {
  if (!c) return;
  setSize(c.width, c.height);
  for (const id of ['style', 'backing', 'palette', 'rarity', 'tolerance', 'brightness', 'contrast', 'saturation']) $(id).value = String(c[id]);
  $('dither').checked = c.dither;
  $('legal').checked = c.legal;
  syncPreset();
  syncLabels();
}

/** Resolves true when nothing would be lost, or the person agreed to lose it. */
function confirmDiscard() {
  if (!editor?.isEdited()) return Promise.resolve(true);
  if (discardAnswer) return discardAnswer.promise;
  const n = editor.editedCount();
  $('discardText').textContent = `This rebuilds the mosaic from the image and discards ${n} edited stud${n === 1 ? '' : 's'}.`;
  let resolve;
  const promise = new Promise((r) => { resolve = r; });
  discardAnswer = { promise, resolve };
  $('discardDialog').showModal();
  return promise;
}

function answerDiscard(yes) {
  const answer = discardAnswer;
  discardAnswer = null;
  if ($('discardDialog').open) $('discardDialog').close();
  if (yes) editor.discard();
  answer?.resolve(yes);
}

async function applyEdited(grid, config) {
  const copy = grid.slice();
  const json = await callWorker('rebuild', { grid: copy.buffer, config }, [copy.buffer]);
  state.result = JSON.parse(json);
  state.step = Math.min(state.step, Math.max(0, state.result.steps.length - 1));
  renderAll();
}

async function tweakSource(op, l, t, r, b) {
  if (!state.source) { notify('Open an image first.', true); return; }
  if (!await confirmDiscard()) return;
  const out = helpers.tweakImage(state.source.argb, state.source.width, state.source.height, op, l, t, r, b);
  state.source = { width: out[0], height: out[1], argb: Int32Array.from(out.subarray(2)) };
  showSourcePreview();
  if (op !== 'flipH' && op !== 'flipV') {
    const [gw, gh] = fitDimensions(state.source.width, state.source.height);
    setSize(gw, gh);
    syncPreset();
  }
  scheduleConvert(true);
}

async function resetSource() {
  if (!state.pristine) return;
  if (!await confirmDiscard()) return;
  state.source = { ...state.pristine, argb: state.pristine.argb.slice() };
  showSourcePreview();
  const [gw, gh] = fitDimensions(state.source.width, state.source.height);
  setSize(gw, gh);
  syncPreset();
  scheduleConvert(true);
}

async function setupEditor() {
  editor = createEditor({
    engine: helpers, el, drafts, draftProject: () => secure?.project() ?? null, draftLocked: () => draftPending, isSample: () => Boolean(state.sampleId), onEdited: () => secure?.touch(), colors: state.colors, catalog: state.catalog.colors, palettes: state.catalog.palettes,
    rebuild: applyEdited,
    onTweak: tweakSource,
    onResetImage: resetSource,
    onAdjust: (key, value) => { $(key).value = value; scheduleConvert(true); },
    onExtras: () => extras.open('buffer'),
    sliders: () => ({ brightness: $('brightness').value, contrast: $('contrast').value, saturation: $('saturation').value }),
    notify,
    onClose: () => {},
  });
  $('editBtn').addEventListener('click', () => { if (needResult()) editor.open(); });
  $('renameProject').addEventListener('click', () => {
    $('renameInput').value = state.name ?? '';
    $('renameDialog').showModal();
    $('renameInput').select();
  });
  $('renameCancel').addEventListener('click', () => $('renameDialog').close());
  $('renameForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = cleanText($('renameInput').value, 100);
    if (!name) return;
    // Renames only. The image and mosaic stay as they are, and the next encrypted save carries the new name.
    const old = state.name;
    state.name = name;
    $('sourceName').textContent = name;
    $('cloudTitle').value = name;
    packs.renamed(old, name);
    secure?.rename(name);
    $('renameDialog').close();
  });
  $('saveProject').addEventListener('click', () => {
    if (!needResult()) return;
    if (state.sampleId) { notify(SAMPLE_NOT_SAVED, true); return; }
    // Always asks for a name. An unsaved mosaic starts blank so it never saves under the file name.
    $('saveInput').value = secure?.saved() ? secure.currentName() ?? '' : '';
    $('saveDialog').showModal();
    $('saveInput').focus();
  });
  $('saveCancel').addEventListener('click', () => $('saveDialog').close());
  $('saveForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = cleanText($('saveInput').value, 100);
    if (!name) return;
    $('saveDialog').close();
    if (!secure) { notify('Encrypted saving is not available in this browser.', true); return; }
    const old = state.name;
    state.name = name;
    $('sourceName').textContent = name;
    $('cloudTitle').value = name;
    packs.renamed(old, name);
    const out = await secure.save(name);
    notify(out.message, out.error, out.error ? 9000 : 4000);
  });
  $('discardYes').addEventListener('click', () => answerDiscard(true));
  $('discardNo').addEventListener('click', () => answerDiscard(false));
  $('discardDialog').addEventListener('cancel', (e) => { e.preventDefault(); answerDiscard(false); });
  const draft = readDraft(await drafts.load(), state.colors);
  if (!draft) return;
  draftPending = true;
  $('draftText').textContent = `You have unsaved stud edits from ${new Date(draft.at).toLocaleString()} (${draft.w}×${draft.h}). They are encrypted and stored only in this browser. The original image is not stored.`;
  // Offered after the first conversion, so that conversion can't overwrite restored edits.
  offerDraft = () => { $('draftBanner').hidden = false; };
  if (state.result && !running) { offerDraft(); offerDraft = null; }
  $('draftDiscard').addEventListener('click', () => { draftPending = false; drafts.clear(); $('draftBanner').hidden = true; });
  $('draftRestore').addEventListener('click', async () => {
    if (!await confirmDiscard()) return;
    try {
      const base = readConfig();
      const safe = (list, value, fallback) => (state.catalog[list].some((x) => x.id === value) ? value : fallback);
      const num = (v, lo, hi, d) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
      const c = draft.config;
      const config = {
        width: draft.w, height: draft.h, style: safe('styles', c.style, base.style), backing: safe('backings', c.backing, base.backing),
        palette: safe('palettes', c.palette, base.palette), rarity: safe('rarities', c.rarity, base.rarity),
        tolerance: num(c.tolerance, 0, 32, base.tolerance), dither: c.dither === true, legal: c.legal !== false,
        brightness: num(c.brightness, -0.35, 0.35, 0), contrast: num(c.contrast, 0.7, 1.5, 1.08), saturation: num(c.saturation, 0.5, 1.6, 1.12),
      };
      if (typeof c.extras === 'string' && c.extras && helpers.extrasValid(c.extras)) config.extras = c.extras;
      state.extras = config.extras ?? '';
      extras.load(state.extras);
      writeConfig(config);
      state.applied = config;
      editor.load(draft.w, draft.h, config, draft.original, draft.grid);
      await applyEdited(draft.grid, config);
      if (draft.project) secure?.setProject(draft.project);
      draftPending = false;
      $('draftBanner').hidden = true;
      editor.open();
    } catch {
      notify('Those saved edits could not be restored.', true);
    }
  });
}

/* ---------- AI ---------- */
const keys = new KeyStore();
const enabled = new Set();
/** The order AIs are tried in, one at a time (Gemini, OpenAI, Claude unless changed in Settings). */
const AI_ORDER_KEY = 'studcraft.aiOrder';
const DEFAULT_AI_ORDER = ['gemini', 'openai', 'claude'];
function readAiOrder() {
  let saved = [];
  try { saved = JSON.parse(store.get(AI_ORDER_KEY) ?? '[]'); } catch { saved = []; }
  const named = (Array.isArray(saved) ? saved : []).filter((p, i, a) => PROVIDER_IDS.includes(p) && a.indexOf(p) === i);
  return [...named, ...DEFAULT_AI_ORDER.filter((p) => !named.includes(p) && PROVIDER_IDS.includes(p))];
}
let aiOrder = readAiOrder();

const settings = {
  keys,
  get geminiModel() { return catalog.model('gemini'); },
  get claudeModel() { return catalog.model('claude'); },
  get openAiModel() { return catalog.model('openai'); },
  active: () => aiOrder.filter((p) => enabled.has(p) && keys.has(p)),
  withKeys: () => aiOrder.filter((p) => keys.has(p)),
  get order() { return aiOrder; },
};

const call = createTransport({ fetchImpl: (...args) => window.fetch(...args), keys });
const catalog = createModelCatalog({ call, keys, storage: store, defaultModel: (p) => helpers.defaultModel(p) });
const clients = createClients({ call, helpers, catalog, confirmClaude });

/* ---------- Claude approval: nothing is sent to Claude without a yes ---------- */
let claudeAnswer = null;

function confirmClaude({ purpose, model }) {
  $('claudeText').textContent = `StudCraft wants to send a request to Claude (${model}) to ${purpose}. This uses your Anthropic account.`;
  const promise = new Promise((resolve) => { claudeAnswer = resolve; });
  $('claudeDialog').showModal();
  $('claudeNo').focus(); // A stray Enter must not approve.
  return promise;
}

function answerClaude(yes) {
  const resolve = claudeAnswer;
  claudeAnswer = null;
  if ($('claudeDialog').open) $('claudeDialog').close();
  resolve?.(yes);
}

async function renderScene(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = SCENE_LIMITS.canvas;
  canvas.height = SCENE_LIMITS.canvas;
  paintScene(canvas.getContext('2d'), scene);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new UserError('The AI drawing could not be painted.');
  return new Uint8Array(await blob.arrayBuffer());
}

const imageUrls = new Set();
async function verifyImage(bytes) {
  const info = validateImageBytes(bytes);
  const blob = new Blob([bytes], { type: info.type });
  let bitmap;
  try {
    bitmap = await createImageBitmap(blob);
  } catch {
    throw new UserError('The AI returned an unreadable image.');
  }
  bitmap.close();
  const url = URL.createObjectURL(blob);
  imageUrls.add(url);
  return { bytes, url };
}

const coordinator = createCoordinator({ clients, verifyImage, renderScene, onChange: renderChat });

function renderChat({ turns, busy }) {
  $('askBtn').disabled = busy;
  $('createBtn').disabled = busy;
  $('chat').replaceChildren(...turns.map((t) => {
    if (t.isUser) return el('div', { class: 'turn user', text: t.text });
    const node = el('div', { class: `turn${t.isError ? ' error' : ''}` }, el('small', { text: PROVIDERS[t.provider].title }));
    node.append(t.isPending && !t.text ? 'Thinking…' : t.text);
    if (t.image) {
      node.append(el('img', { src: t.image.url, alt: `Image created by ${PROVIDERS[t.provider].title}` }));
      node.append(el('button', { class: 'btn', type: 'button', text: 'Use as mosaic', onclick: async () => {
        try {
          await loadBytes(t.image.bytes, `${PROVIDERS[t.provider].title} image`);
          showTab('studio');
        } catch (e) {
          notify(e instanceof UserError ? e.message : "StudCraft couldn't use that image.", true);
        }
      } }));
    }
    return node;
  }));
}

function contextPrompt() {
  const r = state.result;
  if (!r) return 'No mosaic generated yet.';
  const c = readConfig();
  const title = (list, id) => state.catalog[list].find((x) => x.id === id)?.title ?? id;
  const top = r.bom.filter((l) => !l.structural).sort((a, b) => b.qty - a.qty).slice(0, 6).map((l) => `${l.colorName} (${l.qty}× ${l.part})`).join(', ');
  return [
    `Dimensions: ${r.width}×${r.height} studs`,
    `Build style: ${title('styles', c.style)} | Backing: ${title('backings', c.backing)}`,
    `Palette: ${title('palettes', c.palette)} | Rarity: ${title('rarities', c.rarity)}`,
    `Pieces: ${r.pricing.pieces} | Pick a Brick: ${money(r.pricing.pab)} | BrickLink: ${money(r.pricing.bl)}`,
    `Legal engineering score: ${r.validation.score}%`,
    top ? `Top tile lots: ${top}` : '',
  ].filter(Boolean).join('\n');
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

/** "Try in this order": up and down buttons that move an AI earlier or later. */
function buildAiOrder() {
  const host = $('ai-order');
  if (!host) return;
  host.replaceChildren(
    el('div', { class: 'row-between' }, el('strong', { text: 'Try in this order' })),
    el('p', { class: 'muted', text: "One AI at a time. If one can't answer, the next switched-on AI takes over without an error." }),
    ...aiOrder.map((id, i) => el('div', { class: 'row-between' },
      el('span', { text: `${i + 1}. ${PROVIDERS[id].title}` }),
      el('span', {},
        orderButton('↑', `Move ${PROVIDERS[id].title} up`, i === 0, () => moveAi(id, -1)),
        orderButton('↓', `Move ${PROVIDERS[id].title} down`, i === aiOrder.length - 1, () => moveAi(id, 1))))));
}

function orderButton(text, label, off, onclick) {
  const b = el('button', { type: 'button', class: 'btn ghost', text, 'aria-label': label, onclick });
  b.disabled = off;
  return b;
}

function moveAi(id, delta) {
  const from = aiOrder.indexOf(id);
  const to = Math.min(aiOrder.length - 1, Math.max(0, from + delta));
  if (from < 0 || from === to) return;
  const next = [...aiOrder];
  next.splice(from, 1);
  next.splice(to, 0, id);
  aiOrder = next;
  try { store.set(AI_ORDER_KEY, JSON.stringify(aiOrder)); } catch { /* the order still applies until the page closes */ }
  buildAiOrder();
}

function buildProviders() {
  buildAiOrder();
  $('providers').replaceChildren(...PROVIDER_IDS.map((id) => {
    const toggle = el('input', { type: 'checkbox', id: `enable-${id}`, onchange: (e) => {
      if (e.target.checked) enabled.add(id); else enabled.delete(id);
    } });
    const input = el('input', { type: 'password', id: `key-${id}`, autocomplete: 'off', spellcheck: 'false', autocapitalize: 'off', 'aria-label': `${PROVIDERS[id].title} API key` });
    const commit = () => {
      if (!input.value) return;
      keys.set(id, input.value);
      clients.forgetModels();
      enabled.add(id);
      toggle.checked = true;
      refreshKeyField(id);
      saveNewKey();
    };
    input.addEventListener('change', commit);
    input.addEventListener('blur', commit);
    const box = el('div', { class: 'provider' },
      el('div', { class: 'row-between' },
        el('label', { class: 'switch' }, toggle, el('span', { text: PROVIDERS[id].title })),
        el('span', { id: `keystate-${id}`, class: 'pill', text: 'No key' })),
      input);
    const select = el('select', { id: `model-${id}`, 'aria-label': `${PROVIDERS[id].title} model`, onchange: (e) => { catalog.choose(id, e.target.value); } });
    const refresh = el('button', { type: 'button', class: 'btn', id: `modelrefresh-${id}`, text: 'Refresh list', onclick: async () => {
      refresh.disabled = true;
      $(`modelstate-${id}`).textContent = '';
      $(`modelstate-${id}`).textContent = (await catalog.refresh(id, true).catch(() => "Couldn't refresh the list.")) ?? '';
      refresh.disabled = !keys.has(id);
    } });
    box.append(el('label', { class: 'field' }, 'Model', select), refresh,
      el('p', { class: 'hint', id: `modelstate-${id}`, role: 'status' }));
    const keyLinks = el('div', { class: 'key-row' },
      el('a', { href: KEY_PAGES[id], target: '_blank', rel: 'noopener noreferrer', class: 'key-link', text: `Get ${id === 'openai' ? 'an' : 'a'} ${PROVIDERS[id].title} key` }));
    box.append(keyLinks);
    if (id === 'gemini') {
      // Get my key from Google: one-off read-only Google Cloud access, never stored.
      const status = (t, cls = 'pill') => { $(`keystate-${id}`).textContent = t; $(`keystate-${id}`).className = cls; };
      const pick = el('select', { id: 'cloudkeys', 'aria-label': 'Your Google Cloud API keys', hidden: true });
      const use = el('button', { type: 'button', class: 'btn ghost', text: 'Use this key', hidden: true });
      let finder = null; let found = [];
      const save = async (k) => {
        status('Reading the key…');
        try { input.value = await finder.read(k); commit(); pick.hidden = true; use.hidden = true; }
        catch (e) { status(e.message || "Couldn't read the key.", 'pill error'); }
      };
      use.addEventListener('click', () => { const k = found[Number(pick.value)]; if (k) save(k); });
      const findWith = async (token) => {
        fetchBtn.disabled = true; status('Looking for your keys…');
        try {
          finder = createKeyFinder(bearerGet(token));
          found = await finder.list();
          const gemini = found.filter((k) => k.gemini);
          if (gemini.length === 1) await save(gemini[0]);
          else {
            pick.replaceChildren(...found.map((k, i) => el('option', { value: String(i), text: `${k.label} — ${k.project}${k.gemini ? ' (Gemini)' : ''}` })));
            pick.hidden = false; use.hidden = false; status('Pick a key');
          }
        } catch (e) { status(e.message || "Couldn't get the key.", 'pill error'); }
        fetchBtn.disabled = false;
      };
      const fetchBtn = el('button', { type: 'button', class: 'btn ghost', id: 'getGeminiKey', text: 'Get my key from Google', onclick: () => {
        if (!confirm('StudCraft will open Google in this tab and come back here. Save your mosaic first if you have changes. Go to Google?')) return;
        status('Going to Google…');
        startKeyRedirect(DRIVE_WEB_CLIENT_ID, location.origin + location.pathname);
      } });
      // Back from Google: carry on where the button left off.
      let returned = null;
      try { returned = takeKeyRedirect(); } catch (e) { queueMicrotask(() => { showTab('settings'); status(e.message, 'pill error'); }); }
      if (returned) queueMicrotask(() => { showTab('settings'); findWith(returned); });
      keyLinks.append(fetchBtn);
      box.append(el('div', { class: 'key-row' }, pick, use));
    }
    return box;
  }));
  PROVIDER_IDS.forEach(refreshKeyField);
  catalog.onChange(renderModels);
  // The page can stay open for days; only lists older than a day are fetched again.
  setInterval(() => catalog.refreshAll().catch(() => {}), 60 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) catalog.refreshAll().catch(() => {}); });
}

function vaultMessage(text) { $('vaultStatus').textContent = text; }

// The passphrase for saved AI keys is asked for once: after that they unlock by themselves, and a new key is saved with them.
let keysStore = null, keysPhrase = '', keysOpen = false;
async function rememberKeysPhrase(phrase) {
  keysPhrase = phrase; keysOpen = true;
  try { await keysStore?.set(phrase); } catch { /* remembered until this tab closes */ }
}
async function saveNewKey() {
  if (!keysPhrase || !keysOpen) return;
  const phrase = keysPhrase;
  try {
    const record = await encryptKeys(keys.snapshot(), phrase);
    if (keysPhrase !== phrase) return; // forgotten meanwhile
    writeVault(vaultStorage, record);
    vaultMessage('Keys are encrypted and remembered on this device.');
  } catch { vaultMessage('This browser could not save encrypted keys.'); }
}

function refreshVaultButtons() {
  $('unlockVault').disabled = !readVault(vaultStorage);
  const known = Boolean(keysPhrase) && keysOpen;
  $('keysAsk').hidden = known;
  $('keysKnown').hidden = !known;
}

async function saveVault() {
  const pass = $('passphrase');
  const phrase = pass.value;
  if (phrase.length < MIN_PASSPHRASE) { vaultMessage(`Use a passphrase of at least ${MIN_PASSPHRASE} characters.`); return; }
  if (keys.providers().length === 0) { vaultMessage('Add a key first.'); return; }
  $('saveVault').disabled = true;
  vaultMessage('Encrypting…');
  try {
    writeVault(vaultStorage, await encryptKeys(keys.snapshot(), phrase));
    pass.value = '';
    await rememberKeysPhrase(phrase);
    vaultMessage('Keys are encrypted and remembered on this device.');
  } catch {
    vaultMessage('This browser could not save encrypted keys.');
  } finally {
    $('saveVault').disabled = false;
    refreshVaultButtons();
  }
}

async function unlockVault(known = '') {
  const record = readVault(vaultStorage);
  const pass = $('passphrase');
  if (!record) { vaultMessage('No saved keys on this device.'); return; }
  $('unlockVault').disabled = true;
  vaultMessage('Unlocking…');
  try {
    const phrase = known || pass.value;
    const saved = await decryptKeys(record, phrase);
    // A key typed while this was unlocking is newer than the saved one.
    keys.load({ ...saved, ...keys.snapshot() });
    await rememberKeysPhrase(phrase);
    clients.forgetModels();
    for (const id of Object.keys(saved)) { enabled.add(id); $(`enable-${id}`).checked = true; }
    PROVIDER_IDS.forEach(refreshKeyField);
    pass.value = '';
    vaultMessage(known ? 'Your saved keys are ready.' : 'Keys unlocked. This browser remembers the passphrase from now on.');
  } catch {
    vaultMessage(known ? 'The remembered passphrase no longer opens the saved keys. Enter it once.' : 'Wrong passphrase, or the saved keys were changed.');
  } finally {
    refreshVaultButtons();
  }
}

function forgetKeys() {
  keys.clear();
  clients.forgetModels();
  enabled.clear();
  clearVault(vaultStorage);
  keysPhrase = ''; keysOpen = false;
  keysStore?.clear().catch(() => {});
  $('passphrase').value = '';
  for (const id of PROVIDER_IDS) { $(`enable-${id}`).checked = false; refreshKeyField(id); }
  refreshVaultButtons();
  vaultMessage('Keys forgotten on this device.');
}

/* ---------- encrypted settings backup ---------- */
let pendingRestore = null;

function backupMessage(text) { $('backupStatus').textContent = text; }

function clearPendingRestore() {
  pendingRestore = null;
  $('restoreReview').hidden = true;
  $('restoreItems').replaceChildren();
  $('restoreIgnored').textContent = '';
  $('restoreRemember').checked = false;
}

// Every setting goes into the backup under the same names as on the phone and the Mac. Settings only they have (the phone's
// defaults, say) are kept from a restore and written again, so a backup made here still holds them.
const VAULT_OWN = ['themeMode', 'aiOrder', 'buildLevels', 'packStepsPerPage', 'brickCheckerUrl', 'builderNotes', 'packDetails'], CARRIED_KEY = 'studcraft.vaultCarried', PACK_STEPS_KEY = 'studcraft_steps_per_page';
function carriedPreferences() {
  try {
    const kept = JSON.parse(localStorage.getItem(CARRIED_KEY) ?? '{}');
    if (!kept || typeof kept !== 'object' || Array.isArray(kept)) return {};
    return Object.fromEntries(Object.entries(kept).filter(([name, value]) => !VAULT_OWN.includes(name) && ['string', 'boolean', 'number'].includes(typeof value)));
  } catch { return {}; }
}
function ownPreferences() {
  const theme = vaultTheme($('themeBtn').dataset.theme), out = { aiOrder: aiOrder.join(','), buildLevels: !!state.levelsShown, builderNotes: builderNotes() };
  if (theme) out.themeMode = theme;
  const details = packs.details();
  if (details) out.packDetails = details;
  const checkerUrl = extras?.checkerUrl();
  if (checkerUrl) out.brickCheckerUrl = checkerUrl;
  try { const steps = localStorage.getItem(PACK_STEPS_KEY); if (steps !== null && /^\d?$/.test(steps)) out.packStepsPerPage = steps; } catch { /* private window: nothing kept */ }
  return out;
}
function restorePreferences(preferences) {
  if (typeof preferences.aiOrder === 'string') {
    const named = preferences.aiOrder.split(',').map((id) => id.trim()).filter((id, i, all) => PROVIDER_IDS.includes(id) && all.indexOf(id) === i);
    if (named.length) {
      aiOrder = [...named, ...DEFAULT_AI_ORDER.filter((id) => !named.includes(id) && PROVIDER_IDS.includes(id))];
      try { store.set(AI_ORDER_KEY, JSON.stringify(aiOrder)); } catch { /* the order still applies until the page closes */ }
      buildAiOrder();
    }
  }
  if (typeof preferences.buildLevels === 'boolean') setBuildLevelsOn(preferences.buildLevels);
  if (typeof preferences.builderNotes === 'string') setBuilderNotes(preferences.builderNotes); // a value this app does not know changes nothing
  if (typeof preferences.packDetails === 'string') packs.restoreDetails(preferences.packDetails);
  if (typeof preferences.brickCheckerUrl === 'string') extras?.restoreCheckerUrl(preferences.brickCheckerUrl);
  try {
    if (typeof preferences.packStepsPerPage === 'string' && /^\d?$/.test(preferences.packStepsPerPage)) localStorage.setItem(PACK_STEPS_KEY, preferences.packStepsPerPage);
    const others = Object.fromEntries(Object.entries(preferences).filter(([name]) => !VAULT_OWN.includes(name)));
    if (Object.keys(others).length) localStorage.setItem(CARRIED_KEY, JSON.stringify(others));
  } catch { /* private window: for this visit only */ }
}

// Marketplace keys and the webhook are not used on the web, so it only passes them on: from a restore (kept in this tab,
// never stored by the browser) and from the copy already in Drive, into the next backup made here.
let carriedSecrets = null;
function mergeSecrets(first, second) {
  const a = first ?? {}, b = second ?? {}, pick = (x, y) => x || y || undefined;
  const am = a.marketplace ?? {}, bm = b.marketplace ?? {}, al = am.brickLink ?? {}, bl = bm.brickLink ?? {}, aw = a.webhook ?? {}, bw = b.webhook ?? {};
  return {
    marketplace: {
      rebrickableApiKey: pick(am.rebrickableApiKey, bm.rebrickableApiKey), brickOwlApiKey: pick(am.brickOwlApiKey, bm.brickOwlApiKey),
      brickLink: { consumerKey: pick(al.consumerKey, bl.consumerKey), consumerSecret: pick(al.consumerSecret, bl.consumerSecret), token: pick(al.token, bl.token), tokenSecret: pick(al.tokenSecret, bl.tokenSecret) },
    },
    webhook: { url: pick(aw.url, bw.url), token: pick(aw.token, bw.token) },
  };
}

/** [held]: the backup already in Drive, when this passphrase opens it. What the web has no setting for is taken from it. */
function sealSettings(passphrase, held = null) {
  const others = mergeSecrets(held, carriedSecrets);
  const heldPreferences = Object.fromEntries(Object.entries(held?.preferences ?? {}).filter(([name]) => !VAULT_OWN.includes(name)));
  return sealVault({
    createdAt: new Date().toISOString().replace(/\.\d+Z$/, 'Z'),
    createdBy: 'web',
    ai: { enabledProviders: [...enabled], keys: keys.snapshot(), models: { gemini: catalog.choice('gemini'), claude: catalog.choice('claude'), openai: catalog.choice('openai'), picked: true } },
    marketplace: others.marketplace,
    webhook: others.webhook,
    preferences: { ...carriedPreferences(), ...heldPreferences, ...ownPreferences() },
  }, passphrase);
}

function driveBackupError(e) {
  if (e?.kind === 'nofolder') { $('backupNoFolder').hidden = false; secure?.noteNoFolder(); return NO_FOLDER_TEXT; }
  return e?.kind === 'offline' ? 'You appear to be offline. Nothing was changed.' : e?.kind === 'auth' ? 'Google Drive access was not granted. Nothing was changed.' : 'Google Drive could not finish that. Nothing was changed.';
}

/** Google only lets StudCraft see Drive folders it made, so the person points it at their App Backups folder. */
async function driveFolderAction(action) {
  for (const id of ['pickDriveFolder', 'backupNewFolder']) $(id).disabled = true;
  try {
    const out = await secure[action]();
    $('driveFolderStatus').textContent = out.message;
    $('driveFolderStatus').classList.toggle('secure-error', !!out.error);
    $('backupNoFolder').hidden = !out.needsFolder;
  } finally {
    for (const id of ['pickDriveFolder', 'backupNewFolder']) $(id).disabled = false;
  }
}
let staleBackup = null;

function clearStaleBackup() {
  staleBackup = null;
  $('backupStale').hidden = true;
}

// The backup passphrase is asked for once, then remembered in this browser until Forget.
let passphraseStore = null, savedPassphrase = '', askPassphrase = true;
function showPassphrase(ask) {
  askPassphrase = ask || !savedPassphrase;
  $('backupAsk').hidden = !askPassphrase;
  $('backupKnown').hidden = askPassphrase;
  $('backupKeepOld').hidden = !(askPassphrase && savedPassphrase);
  $('backupPassphrase').value = ''; $('backupPassphrase2').value = '';
}
async function rememberPassphrase(phrase) {
  if (!phrase) return;
  savedPassphrase = phrase;
  showPassphrase(false);
  try { await passphraseStore?.set(phrase); } catch { /* remembered until this tab closes */ }
}
async function forgetPassphrase() {
  savedPassphrase = '';
  showPassphrase(true);
  try { await passphraseStore?.clear(); backupMessage('Backup passphrase forgotten on this browser.'); } catch { backupMessage('This browser could not remove the passphrase.'); }
}

async function backupToDrive(replace = false) {
  const first = $('backupPassphrase');
  const second = $('backupPassphrase2');
  let bytes = staleBackup?.bytes;
  let phrase = staleBackup?.phrase;
  if (!replace) {
    clearStaleBackup();
    clearPendingRestore();
    if (askPassphrase) {
      const problem = passphraseProblem(first.value, second.value);
      if (problem) { backupMessage(problem); return; }
    }
    bytes = null;
    phrase = askPassphrase ? first.value : savedPassphrase;
  }
  $('backupDrive').disabled = true;
  try {
    // The Google window must open from this click, so connect before the slow encryption.
    const session = await secure.settingsDrive();
    if (!bytes) {
      let held = null;
      try {
        const found = await fetchVault(session);
        // With a new passphrase, the copy in Drive is still locked with the old one.
        if (found) held = await openVault(found.bytes, phrase).catch((e) => { if (savedPassphrase && savedPassphrase !== phrase) return openVault(found.bytes, savedPassphrase); throw e; });
      } catch { held = null; }
      backupMessage('Encrypting…');
      bytes = new TextEncoder().encode(await sealSettings(phrase, held));
    }
    first.value = '';
    second.value = '';
    backupMessage('Uploading encrypted backup…');
    await backupVault({ ...session, bytes, replace });
    clearStaleBackup();
    await rememberPassphrase(phrase);
    backupMessage(`Encrypted settings saved to App Backups / StudCraft / ${FILE_NAME}.`);
  } catch (e) {
    if (e instanceof StaleBackupError) {
      first.value = '';
      second.value = '';
      staleBackup = { bytes, phrase };
      const when = e.file.modifiedTime ? new Date(e.file.modifiedTime).toLocaleString() : 'another device';
      $('backupStaleText').textContent = `Google Drive has a settings backup this browser hasn't seen (${when}). Restore it first, or replace it with this browser's settings.`;
      $('backupStale').hidden = false;
      backupMessage('Nothing was uploaded.');
    } else backupMessage(driveBackupError(e));
  } finally {
    $('backupDrive').disabled = false;
  }
}

let pendingVaultDelete = null;

async function askDeleteBackup() {
  clearPendingRestore();
  clearStaleBackup();
  pendingVaultDelete = null;
  $('deleteBackupConfirm').hidden = true;
  $('deleteBackupDrive').disabled = true;
  backupMessage('Connecting to Google Drive…');
  try {
    const session = await secure.settingsDrive();
    const files = await listVaults(session);
    if (!files.length) { backupMessage('No settings backup was found in Google Drive.'); return; }
    pendingVaultDelete = { session, files };
    const n = files.length;
    $('deleteBackupText').textContent = n === 1
      ? `Move your settings backup (${FILE_NAME}) to Google Drive's trash? You can restore it from Drive's trash for about 30 days.`
      : `Move all ${n} settings backups (${FILE_NAME}) to Google Drive's trash? You can restore them from Drive's trash for about 30 days.`;
    $('deleteBackupConfirm').hidden = false;
    backupMessage('');
  } catch (e) {
    backupMessage(driveBackupError(e));
  } finally {
    $('deleteBackupDrive').disabled = false;
  }
}

async function confirmDeleteBackup() {
  const pending = pendingVaultDelete;
  pendingVaultDelete = null;
  $('deleteBackupConfirm').hidden = true;
  if (!pending) return;
  backupMessage('Moving to Drive trash…');
  try {
    const { moved, failed } = await trashVaults(pending.session, pending.files);
    backupMessage(failed.length
      ? `Moved ${moved} to Drive trash. ${failed.length} could not be moved and ${failed.length === 1 ? 'is' : 'are'} still in Drive.`
      : `Moved ${moved} settings backup${moved === 1 ? '' : 's'} to Google Drive's trash.`);
  } catch (e) {
    backupMessage(driveBackupError(e));
  }
}

async function restoreFromDrive() {
  clearPendingRestore();
  clearStaleBackup();
  const phrase = askPassphrase ? $('backupPassphrase').value : savedPassphrase;
  if (!phrase) { backupMessage('Enter the backup passphrase first.'); return; }
  $('restoreDrive').disabled = true;
  backupMessage('Connecting to Google Drive…');
  try {
    const session = await secure.settingsDrive();
    backupMessage('Downloading encrypted backup…');
    const found = await fetchVault(session);
    if (!found) { backupMessage('No settings backup was found in Google Drive.'); return; }
    backupMessage('Decrypting…');
    const payload = await openVault(found.bytes, phrase);
    await rememberPassphrase(phrase);
    const { replaced, ignored } = describePayload(payload);
    if (replaced.length === 0) { backupMessage('This backup has nothing this browser can restore.'); return; }
    pendingRestore = { payload, phrase, session, file: found.file };
    $('restoreItems').replaceChildren(...replaced.map((item) => el('li', { text: item })));
    $('restoreIgnored').textContent = ignored.length ? `Not used on the web, but kept in the backups you make here: ${ignored.join(', ')}.` : '';
    $('restoreReview').hidden = false;
    backupMessage('Review what will be replaced.');
  } catch (e) {
    if (!askPassphrase && e instanceof VaultError && e.reason === 'WRONG_PASSPHRASE') {
      showPassphrase(true);
      backupMessage('This backup was locked with a different passphrase. Enter it once, then restore again.');
    } else backupMessage(e instanceof VaultError ? e.message : driveBackupError(e));
  } finally {
    $('restoreDrive').disabled = false;
  }
}

async function confirmRestore() {
  if (!pendingRestore) return;
  const { payload, phrase, session, file } = pendingRestore;
  $('confirmRestore').disabled = true;
  try {
    const incoming = Object.fromEntries(Object.entries(payload.keys).filter(([, v]) => v));
    if ($('restoreRemember').checked || (keysPhrase && keysOpen)) {
      // Written first: if the browser refuses, the keys in this tab haven't changed either.
      const lock = keysOpen && keysPhrase ? keysPhrase : phrase;
      writeVault(vaultStorage, await encryptKeys({ ...keys.snapshot(), ...incoming }, lock));
      await rememberKeysPhrase(lock);
    }
    keys.load(incoming);
    carriedSecrets = mergeSecrets(payload, carriedSecrets);
    clients.forgetModels();
    if (payload.enabledProviders) {
      enabled.clear();
      for (const id of payload.enabledProviders) enabled.add(id);
      for (const id of PROVIDER_IDS) $(`enable-${id}`).checked = enabled.has(id);
    }
    for (const id of PROVIDER_IDS) if (payload.models[id] !== undefined) catalog.choose(id, payload.models[id]);
    const theme = webTheme(payload.preferences.themeMode);
    if (theme) { applyTheme(theme); store.set('studcraft.theme', theme); }
    restorePreferences(payload.preferences);
    PROVIDER_IDS.forEach(refreshKeyField);
    refreshVaultButtons();
    clearPendingRestore();
    await markVaultRestored(session.kv, file).catch(() => {});
    backupMessage('Settings restored to this tab.');
  } catch {
    backupMessage('This browser could not save the keys. Nothing was restored.');
  } finally {
    $('confirmRestore').disabled = false;
  }
}

/* ---------- account and Cloud Library ---------- */
const library = { user: null, items: [], loaded: false, confirming: null, busy: false, epoch: 0, picked: createSelection(), bulk: null, copies: new Set() };
const cloud = createCloud({ storage: localStore(), onUser: showAccount });

function libraryMessage(text, isError = false) {
  $('libraryStatus').textContent = text;
  $('libraryStatus').classList.toggle('error', isError);
}

/** Drops every piece of signed-in data from memory and the page. Device-only keys are untouched. */
function clearLibrary() {
  library.epoch += 1;
  library.items = [];
  library.loaded = false;
  library.confirming = null;
  library.busy = false;
  library.bulk = null;
  library.copies = new Set();
  library.picked.setAll([], false);
  $('libraryBulk').replaceChildren();
  $('libraryList').replaceChildren();
  $('cloudTitle').value = '';
  $('cloudNotes').value = '';
  $('cloudSave').disabled = false;
  $('cloudRefresh').disabled = false;
  libraryMessage('');
}

function showAccount(user) {
  const changed = (library.user?.uid ?? null) !== (user?.uid ?? null);
  if (changed) clearLibrary();
  if (changed && !user) secure?.disconnect();
  library.user = user ?? null;
  const signedIn = Boolean(user);
  const view = signedIn ? accountView(user) : { name: '', email: '', initial: '' };
  $('accountName').textContent = view.name;
  $('accountEmail').textContent = view.email;
  $('accountAvatar').textContent = view.initial;
  $('accountInfo').hidden = !signedIn;
  $('signInBtn').hidden = signedIn;
  $('signInBtn').disabled = false;
  $('signInBtn').textContent = 'Sign in with Google';
  $('libraryGuest').hidden = signedIn;
  $('libraryMember').hidden = !signedIn;
  document.documentElement.dataset.account = signedIn ? 'in' : 'out';
  if (signedIn && changed && !$('tab-library').hidden) refreshLibrary();
}

async function signIn() {
  $('signInBtn').disabled = true;
  $('librarySignIn').disabled = true;
  try {
    await cloud.signIn();
  } catch (e) {
    const message = authMessage(e);
    if (message) notify(message, true);
  } finally {
    $('signInBtn').disabled = false;
    $('librarySignIn').disabled = false;
  }
}

async function signOut() {
  $('signOutBtn').disabled = true;
  clearLibrary();
  try {
    await cloud.signOut();
    notify('Signed out. Keys saved on this device were not changed.');
  } catch {
    notify('StudCraft could not sign out. Try again.', true);
  } finally {
    $('signOutBtn').disabled = false;
  }
}

function friendlyDate(ms) {
  return ms === null ? '' : new Date(ms).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function renderLibraryBulk() {
  const all = library.items.map((m) => m.id);
  library.picked.keepOnly(all);
  if (!all.length) { library.bulk = null; $('libraryBulk').replaceChildren(); return; }
  const chosen = library.picked.ids();
  const busy = library.busy ? { disabled: '' } : {};
  if (library.bulk) {
    const ids = library.bulk === 'all' ? all : chosen;
    const copies = ids.filter((id) => library.copies.has(id)).length;
    const copyText = copies === ids.length ? ' Each one has an encrypted copy in your Drive sync file, which stays.'
      : copies ? ` ${copies} of them ${copies === 1 ? 'has' : 'have'} an encrypted copy in your Drive sync file, which stays. The rest have no encrypted copy.`
      : ' None of them has an encrypted copy in your Drive sync file.';
    $('libraryBulk').replaceChildren(el('div', { class: 'restore-review', id: 'libraryBulkConfirm' },
      el('p', { class: 'secure-warning', text: `Permanently delete ${plural(ids.length, 'saved mosaic')} from the Cloud Library? The Cloud Library has no trash, so this cannot be undone.${copyText}` }),
      el('div', { class: 'btn-row' },
        el('button', { class: 'btn danger', type: 'button', id: 'libraryBulkYes', text: `Delete ${plural(ids.length, 'mosaic')} permanently`, onclick: () => deleteManySaved(ids), ...busy }),
        el('button', { class: 'btn ghost', type: 'button', id: 'libraryBulkNo', text: 'Keep', onclick: () => { library.bulk = null; renderLibrary(); } }))));
    return;
  }
  $('libraryBulk').replaceChildren(el('div', { class: 'bulk-bar' },
    el('label', { class: 'switch' }, el('input', { type: 'checkbox', id: 'librarySelectAll', ...(allSelected(library.picked, all) ? { checked: '' } : {}), ...busy, onchange: (e) => { library.picked.setAll(all, e.target.checked); renderLibrary(); } }), el('span', { text: 'Select all' })),
    el('button', { class: 'btn ghost', type: 'button', id: 'libraryDeleteSelected', text: `Delete selected (${chosen.length})`, onclick: () => askBulk('selected'), ...(chosen.length && !library.busy ? {} : { disabled: '' }) }),
    el('button', { class: 'btn ghost', type: 'button', id: 'libraryDeleteAll', text: `Delete all (${all.length})`, onclick: () => askBulk('all'), ...busy })));
}

async function askBulk(kind) {
  library.bulk = kind;
  library.confirming = null;
  try { library.copies = await secure?.copiedFromLibrary(library.items.map((m) => m.id)) ?? new Set(); } catch { library.copies = new Set(); }
  renderLibrary();
}

/** Deletes in small batches. Anything that fails stays listed and selected. */
async function deleteManySaved(ids) {
  if (!library.bulk || library.busy) return;
  const epoch = library.epoch;
  library.bulk = null;
  library.busy = true;
  renderLibrary();
  const failed = [];
  let done = 0;
  try {
    for (let i = 0; i < ids.length; i += 10) {
      const chunk = ids.slice(i, i + 10);
      const results = await Promise.allSettled(chunk.map((id) => cloud.remove(id)));
      if (epoch !== library.epoch) return;
      results.forEach((r, j) => { if (r.status === 'fulfilled') done += 1; else failed.push(chunk[j]); });
      const gone = new Set(chunk.filter((id) => !failed.includes(id)));
      library.items = library.items.filter((m) => !gone.has(m.id));
      libraryMessage(`Deleted ${done} of ${ids.length}…`);
      renderLibrary();
    }
    library.picked.setAll(failed, true);
    libraryMessage(failed.length
      ? `Deleted ${plural(done, 'saved mosaic')}. ${failed.length} could not be deleted and ${failed.length === 1 ? 'is' : 'are'} still selected.`
      : `Deleted ${plural(done, 'saved mosaic')}.`, failed.length > 0);
  } finally {
    if (epoch === library.epoch) { library.busy = false; renderLibrary(); }
  }
}

function renderLibrary() {
  renderLibraryBulk();
  $('libraryList').replaceChildren(...library.items.map((m) => {
    const meta = [`${m.width}×${m.height} studs`, `${m.pieces.toLocaleString('en-US')} pieces`, money(m.pab), friendlyDate(m.updatedAt)].filter(Boolean).join(' · ');
    const actions = library.confirming === m.id
      ? [el('span', { class: 'hint', text: 'Delete permanently?' }),
        el('button', { class: 'btn danger', type: 'button', text: 'Delete', 'data-confirm-delete': m.id, onclick: () => deleteSaved(m) }),
        el('button', { class: 'btn ghost', type: 'button', text: 'Keep', onclick: () => { library.confirming = null; renderLibrary(); } })]
      : [el('button', { class: 'btn ghost', type: 'button', text: m.sample ? 'Rebuild' : 'Use settings', 'data-load': m.id, onclick: () => openSaved(m) }),
        el('button', { class: 'btn ghost', type: 'button', text: 'Delete', 'data-delete': m.id, onclick: () => { library.confirming = m.id; renderLibrary(); } })];
    const box = el('input', { type: 'checkbox', class: 'bulk-check', 'data-library-select': m.id, 'aria-label': `Select ${m.title}`, ...(library.picked.has(m.id) ? { checked: '' } : {}), ...(library.busy ? { disabled: '' } : {}),
      onchange: () => { library.picked.toggle(m.id); renderLibrary(); } });
    return el('div', { class: 'list-item', 'data-mosaic': m.id }, box,
      el('div', { class: 'bulk-body' },
        el('strong', { class: 'saved-title', text: m.title }),
        el('p', { text: meta }),
        el('p', { text: m.sample ? 'Sample image can be rebuilt' : 'Settings only, no image stored' }),
        m.notes ? el('p', { class: 'saved-notes', text: m.notes }) : null),
      el('div', { class: 'list-actions' }, ...actions));
  }));
}

async function refreshLibrary() {
  if (!library.user || library.busy) return;
  const epoch = library.epoch;
  library.busy = true;
  $('cloudRefresh').disabled = true;
  libraryMessage('Loading…');
  try {
    const out = await cloud.list();
    if (epoch !== library.epoch || !out) return;
    library.items = out.items;
    library.loaded = true;
    library.confirming = null;
    renderLibrary();
    const skipped = out.unreadable ? ` ${out.unreadable} saved item${out.unreadable === 1 ? '' : 's'} could not be read.` : '';
    libraryMessage(out.items.length ? `${out.items.length} saved mosaic${out.items.length === 1 ? '' : 's'}.${skipped}` : `Nothing saved yet.${skipped}`);
  } catch (e) {
    if (epoch === library.epoch) libraryMessage(cloudMessage(e), true);
  } finally {
    if (epoch === library.epoch) {
      library.busy = false;
      $('cloudRefresh').disabled = false;
    }
  }
}

async function saveToLibrary() {
  if (!library.user || !needResult()) return;
  if (state.sampleId) { libraryMessage(SAMPLE_NOT_SAVED, true); return; }
  if (state.built !== state.requested) { libraryMessage('Wait for the mosaic to finish updating, then save.', true); return; }
  const epoch = library.epoch;
  const sample = SAMPLES.find((s) => s.id === state.sampleId);
  $('cloudSave').disabled = true;
  libraryMessage('Saving…');
  try {
    // A personal file name is not uploaded: only samples keep their name.
    await cloud.save({ title: $('cloudTitle').value, notes: $('cloudNotes').value, sampleId: sample?.id ?? null, sourceLabel: sample?.title ?? 'Custom Photo', config: readConfig(), result: state.result });
    if (epoch !== library.epoch) return;
    $('cloudTitle').value = '';
    $('cloudNotes').value = '';
    $('cloudSave').disabled = false;
    await refreshLibrary();
    if (epoch === library.epoch && library.loaded) libraryMessage(editor?.isEdited() ? 'Saved settings and totals. Your stud edits stay in this browser and are not in the Cloud Library.' : 'Saved to your Cloud Library.');
  } catch (e) {
    if (epoch === library.epoch) libraryMessage(cloudMessage(e), true);
  } finally {
    if (epoch === library.epoch) $('cloudSave').disabled = false;
  }
}

async function deleteSaved(mosaic) {
  if (library.confirming !== mosaic.id) return;
  const epoch = library.epoch;
  library.confirming = null;
  libraryMessage('Deleting…');
  try {
    await cloud.remove(mosaic.id);
    if (epoch !== library.epoch) return;
    library.items = library.items.filter((m) => m.id !== mosaic.id);
    renderLibrary();
    libraryMessage('Deleted.');
  } catch (e) {
    if (epoch === library.epoch) { renderLibrary(); libraryMessage(cloudMessage(e), true); }
  }
}

function selectIfKnown(id, value) {
  const known = [...$(id).options].some((o) => o.value === value);
  if (known) $(id).value = value;
  return known;
}

function applySaved(m) {
  // Cloud Library entries hold no finishing options. The remembered set selection stays available.
  state.extras = '';
  extras.load('');
  setSize(m.width, m.height);
  syncPreset();
  const known = [selectIfKnown('style', m.style), selectIfKnown('backing', m.backing), selectIfKnown('palette', m.palette), selectIfKnown('rarity', m.rarity)].every(Boolean);
  $('tolerance').value = String(m.tolerance);
  $('dither').checked = m.dither;
  $('legal').checked = m.legal;
  scheduleConvert(true);
  return known;
}

let openRequest = 0;
function openSaved(m) {
  const request = ++openRequest;
  const finish = () => {
    if (request !== openRequest) return;
    const known = applySaved(m);
    showTab('studio');
    const partial = known ? '' : ' Some saved options are not available here, so the current ones were kept.';
    if (m.sample) notify(`Rebuilt from the sample with the saved settings.${partial}`, false, 9000);
    else notify(`No image is stored with this mosaic, so it can't be fully recreated. Its settings were applied to the image open now.${partial}`, false, 12000);
  };
  const sample = SAMPLES.find((s) => s.id === m.sample);
  if (sample) loadSample(sample, finish); else finish();
}

async function restoreAccount() {
  if (!document.documentElement.classList.contains('unframed')) return; // Never restore a session inside a frame.
  if (!cloud.hasSessionHint()) { showAccount(null); return; }
  $('signInBtn').disabled = true;
  $('signInBtn').textContent = 'Restoring sign-in…';
  try {
    await cloud.prepare();
  } catch {
    showAccount(null);
    notify('StudCraft could not restore your sign-in. You can keep working as a guest.', true);
  }
}

/* ---------- Describe it + Refine with AI ---------- */
const design = { busy: false, history: [] };

function renderDesign(message = null, isError = false) {
  $('designBusy').hidden = !design.busy;
  for (const id of ['describeBtn', 'refineBtn', 'designFromChat']) $(id).disabled = design.busy;
  $('refineBtn').disabled = design.busy || !state.result;
  $('designUndo').hidden = design.busy || !editor?.canUndo();
  if (message !== null) {
    $('designStatus').textContent = redact(message, keys.values());
    $('designStatus').classList.toggle('error', isError);
  }
  $('designHistory').textContent = design.history.length ? `AI changes: ${design.history.join(' → ')}` : '';
}

const designCells = (parsed) => {
  const out = JSON.parse(parsed);
  if (out.error) throw new UserError(out.error);
  return out;
};

/** The AI designs a new mosaic at the current grid size. It opens as a new, unsaved project. */
async function describeMosaic(text) {
  const request = text.trim().slice(0, 400);
  if (!request || design.busy) return;
  const config = readConfig();
  const { width: w, height: h } = config;
  design.busy = true;
  $('designBusyText').textContent = `Designing “${request.slice(0, 60)}”…`;
  renderDesign('');
  try {
    const { value, provider } = await designWithFallback({
      clients, settings, system: helpers.designSystem(), prompt: helpers.designDescribeAsk(request, w, h, config.palette),
      purpose: 'design your mosaic from your description',
      accept: (answer) => designCells(helpers.designParse(answer, w, h, config.palette, new Int32Array(0), '')),
    });
    if (!await confirmDiscard()) { renderDesign('Kept your edits; the new design was not opened.'); return; }
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    value.cells.forEach((id, i) => {
      const c = state.colors.get(id) ?? { r: 0, g: 0, b: 0 };
      img.data[i * 4] = c.r; img.data[i * 4 + 1] = c.g; img.data[i * 4 + 2] = c.b; img.data[i * 4 + 3] = 255;
    });
    ctx.putImageData(img, 0, 0);
    setSource(canvas, w, h, (value.name || request).slice(0, 60));
    await idle();
    const built = { ...readConfig(), width: w, height: h };
    writeConfig(built);
    state.applied = built;
    state.lastBuilt = { source: state.source, config: built };
    const cells = Int32Array.from(value.cells);
    editor.load(w, h, built, cells);
    await applyEdited(cells, built);
    design.history = [`Described: ${request.slice(0, 80)}`];
    showTab('studio');
    renderDesign(`${PROVIDERS[provider].title} designed it. Refine it below, or Save to keep it.`);
  } catch (e) {
    renderDesign(e instanceof UserError ? e.message : 'The design failed.', true);
  } finally {
    design.busy = false;
    renderDesign();
  }
}

/** Sends the open mosaic (an AI design or one made from a photo) and the change. Repeatable; Undo takes it back. */
async function refineMosaic(text) {
  const change = text.trim().slice(0, 300);
  const before = editor?.currentGrid()?.slice();
  if (!change || design.busy || !state.result || !before) return;
  const config = state.applied ?? readConfig();
  const { width: w, height: h } = state.result;
  design.busy = true;
  $('designBusyText').textContent = `Refining: ${change.slice(0, 60)}…`;
  renderDesign('');
  try {
    const current = helpers.designEncode(state.name || 'Mosaic', w, h, before);
    const { value, provider } = await designWithFallback({
      clients, settings, system: helpers.designSystem(), prompt: helpers.designRefineAsk(current, change, w, h, config.palette),
      purpose: 'refine your mosaic',
      accept: (answer) => designCells(helpers.designParse(answer, w, h, config.palette, before, current)),
    });
    const now = editor.currentGrid();
    if (!now || now.length !== before.length || now.some((v, i) => v !== before[i])) throw new UserError("The mosaic changed while the AI was working, so its answer wasn't used. Try again.");
    const changed = value.cells.filter((v, i) => v !== before[i]).length;
    if (changed === 0) throw new UserError(`${PROVIDERS[provider].title} didn't change any studs. Try describing the change differently.`);
    const job = editor.applyGrid(value.cells);
    if (job === false) throw new UserError("Your sets don't have enough pieces for that change, so nothing changed.");
    await job;
    design.history = [...design.history, change.slice(0, 80)].slice(-20);
    $('refineInput').value = '';
    renderDesign(`${PROVIDERS[provider].title} changed ${changed} stud${changed === 1 ? '' : 's'}. Undo takes it back.`);
  } catch (e) {
    renderDesign(e instanceof UserError ? e.message : 'Refine failed.', true);
  } finally {
    design.busy = false;
    renderDesign();
  }
}

async function undoDesign() {
  const job = editor?.undo();
  if (!job) return;
  await job;
  design.history = design.history.slice(0, -1);
  renderDesign('Took back the last change.');
}

async function runAi(mode) {
  const prompt = $('prompt');
  const text = prompt.value;
  $('aiNotice').textContent = '';
  const useImage = mode === 'image' || (mode === 'auto' && helpers.isImageRequest(text.trim()));
  try {
    const notice = useImage ? await coordinator.createImages(text, settings) : await coordinator.ask(text, settings, contextPrompt());
    if (notice === null) prompt.value = '';
    else if (notice !== 'ignored') $('aiNotice').textContent = notice;
  } catch (e) {
    $('aiNotice').textContent = redact(e instanceof UserError ? e.message : 'The AI request failed.', keys.values());
  }
}

/* ---------- wiring ---------- */
function wire() {
  for (const t of TABS) $(`tabbtn-${t}`).addEventListener('click', () => showTab(t));
  $('aiOpenSettings').addEventListener('click', () => showTab('settings'));
  $('themeBtn').addEventListener('click', () => {
    const next = THEMES[(THEMES.indexOf($('themeBtn').dataset.theme) + 1) % THEMES.length];
    applyTheme(next);
    store.set('studcraft.theme', next);
  });

  const drop = $('drop');
  $('file').addEventListener('change', (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) openFile(f); });
  for (const type of ['dragenter', 'dragover']) window.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add('over'); });
  for (const type of ['dragleave', 'dragend']) window.addEventListener(type, (e) => { e.preventDefault(); if (!e.relatedTarget) drop.classList.remove('over'); });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('over');
    const f = e.dataTransfer?.files?.[0];
    if (f) openFile(f);
  });

  $('samples').replaceChildren(...SAMPLES.map((s) => el('button', { type: 'button', 'data-sample': s.id, onclick: () => loadSample(s) },
    el('img', { src: `assets/sample-${s.id}.jpg`, alt: '', loading: 'lazy' }), el('span', { text: s.title }))));

  for (const id of ['style', 'backing', 'palette', 'rarity', 'dither', 'legal']) $(id).addEventListener('change', () => scheduleConvert(true));
  $('buildLevel').addEventListener('change', () => pickBuildLevel($('buildLevel').value));
  $('buildLevelsOn').addEventListener('change', () => setBuildLevelsOn($('buildLevelsOn').checked));
  initBuilderNotes();
  // Choosing a build style goes back to that style's own part.
  $('style').addEventListener('change', () => { extras?.setStudPart(null); rebrickable?.renderPicker(); });
  // Baseplate backings go in whole baseplates: refit the size when the backing changes.
  $('backing').addEventListener('change', () => { setSize(readInt('gridW', 32), readInt('gridH', 32)); syncPreset(); });
  setupFrameMaker();
  $('plateShow').addEventListener('change', (e) => extras?.setShow(e.target.checked));
  $('plateMixOn').addEventListener('change', (e) => { plateMix.open = e.target.checked; plateMix.pick = -1; if (!e.target.checked) extras?.setMix([]); renderPlate(); });
  $('plateMixReset').addEventListener('click', () => { plateMix.pick = -1; extras?.setMix([]); });
  $('frameOn').addEventListener('change', (e) => extras?.setFrame(e.target.checked ? (state.catalog?.frameColors?.[0] ?? 11) : null));
  $('joinPlates').addEventListener('change', (e) => extras?.setJoin(e.target.checked));
  $('frameHanger').addEventListener('change', (e) => extras?.setHanger(e.target.checked));
  for (const id of ['tolerance', 'brightness', 'contrast', 'saturation']) $(id).addEventListener('input', () => scheduleConvert());
  for (const id of ['gridW', 'gridH']) {
    $(id).addEventListener('change', () => { $(id).value = readInt(id, 32); syncSizeSliders(); syncPreset(); scheduleConvert(true); suggestSize(); });
    const range = $(`${id}Range`);
    range.addEventListener('input', () => { $(id).value = fitBacking(side(Number(range.value))); syncPreset(); scheduleConvert(); });
    // Let go near the end and the slider makes room to go bigger.
    range.addEventListener('change', () => { syncSizeSliders(); scheduleConvert(true); suggestSize(); });
  }
  $('sizePreset').addEventListener('change', (e) => {
    if (e.target.value === 'custom') return;
    const [w, h] = e.target.value.split('x');
    setSize(w, h);
    scheduleConvert(true);
    suggestSize();
  });
  $('fitBtn').addEventListener('click', () => {
    if (!state.source) { notify('Open an image first.', true); return; }
    const [w, h] = fitDimensions(state.source.width, state.source.height);
    setSize(w, h);
    syncPreset();
    scheduleConvert(true);
  });

  $('stepPrev').addEventListener('click', () => { state.step = Math.max(0, state.step - 1); renderStep(); });
  $('stepNext').addEventListener('click', () => { state.step = Math.min((state.result?.steps.length ?? 1) - 1, state.step + 1); renderStep(); });
  $('stepRange').addEventListener('input', (e) => { state.step = Number(e.target.value) - 1; renderStep(); });

  $('pngBtn').addEventListener('click', () => {
    if (!needResult()) return;
    $('mosaic').toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = el('a', { href: url, download: nextName(`studcraft_${state.result.width}x${state.result.height}.png`) });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    }, 'image/png');
  });
  $('summaryBtn').addEventListener('click', async () => {
    if (!needResult()) return;
    copy(await callWorker('summary'), 'Build summary copied.');
  });

  for (const id of ['signInBtn', 'librarySignIn']) {
    $(id).addEventListener('click', signIn);
    // Loads the SDK just before the click, so browsers keep treating the sign-in window as user-initiated.
    for (const type of ['pointerenter', 'focus', 'touchstart']) $(id).addEventListener(type, () => { cloud.prepare().catch(() => {}); }, { passive: true });
  }
  $('signOutBtn').addEventListener('click', signOut);
  $('cloudSave').addEventListener('click', saveToLibrary);
  $('cloudRefresh').addEventListener('click', refreshLibrary);
  window.addEventListener('storage', (e) => {
    if (e.key === SESSION_HINT && e.newValue === '1') cloud.prepare().catch(() => {});
  });

  $('saveVault').addEventListener('click', saveVault);
  $('unlockVault').addEventListener('click', () => unlockVault());
  $('forgetKeys').addEventListener('click', forgetKeys);
  // Loads Google's script before the click, so browsers treat the consent window as user-initiated.
  for (const id of ['backupDrive', 'restoreDrive']) for (const type of ['pointerenter', 'focus', 'touchstart']) $(id).addEventListener(type, () => secure?.prepareDrive(), { passive: true });
  $('backupDrive').addEventListener('click', () => backupToDrive());
  $('restoreDrive').addEventListener('click', restoreFromDrive);
  $('backupChange').addEventListener('click', () => { showPassphrase(true); backupMessage('Type the new passphrase twice, then back up.'); });
  $('backupKeepOld').addEventListener('click', () => { showPassphrase(false); backupMessage(''); });
  $('backupForget').addEventListener('click', forgetPassphrase);
  $('deleteBackupDrive').addEventListener('pointerenter', () => secure?.prepareDrive(), { passive: true });
  $('deleteBackupDrive').addEventListener('click', askDeleteBackup);
  $('pickDriveFolder').addEventListener('pointerenter', () => secure?.prepareDrive(), { passive: true });
  $('pickDriveFolder').addEventListener('click', () => driveFolderAction('chooseDriveFolder'));
  $('backupNewFolder').addEventListener('click', () => { if (confirm('Only do this if your Google Drive has no App Backups folder. If it has one, this makes a duplicate. Make App Backups?')) driveFolderAction('makeNewBackupsFolder'); });
  $('deleteBackupYes').addEventListener('click', confirmDeleteBackup);
  $('deleteBackupNo').addEventListener('click', () => { pendingVaultDelete = null; $('deleteBackupConfirm').hidden = true; });
  $('backupReplace').addEventListener('click', () => backupToDrive(true));
  $('backupKeep').addEventListener('click', () => { clearStaleBackup(); backupMessage('Kept the backup in Google Drive. Nothing was uploaded.'); });
  $('confirmRestore').addEventListener('click', confirmRestore);
  $('cancelRestore').addEventListener('click', () => { clearPendingRestore(); backupMessage('Restore cancelled. Nothing was changed.'); });
  $('askBtn').addEventListener('click', () => runAi('auto'));
  $('createBtn').addEventListener('click', () => runAi('image'));
  $('designFromChat').addEventListener('click', () => { const t = $('prompt').value; if (t.trim()) { $('prompt').value = ''; showTab('studio'); describeMosaic(t); } });
  $('describeBtn').addEventListener('click', () => describeMosaic($('describeInput').value));
  $('describeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') describeMosaic($('describeInput').value); });
  $('refineBtn').addEventListener('click', () => refineMosaic($('refineInput').value));
  $('refineInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') refineMosaic($('refineInput').value); });
  $('designUndo').addEventListener('click', undoDesign);
  $('claudeYes').addEventListener('click', () => answerClaude(true));
  $('claudeNo').addEventListener('click', () => answerClaude(false));
  $('claudeDialog').addEventListener('cancel', (e) => { e.preventDefault(); answerClaude(false); });
  // Covers any other way of closing it. A close event that arrives after the next question opened is ignored.
  $('claudeDialog').addEventListener('close', () => { if (!$('claudeDialog').open) answerClaude(false); });
  $('clearChat').addEventListener('click', () => {
    if (coordinator.busy) return;
    coordinator.clear();
    for (const url of imageUrls) URL.revokeObjectURL(url);
    imageUrls.clear();
  });
  window.addEventListener('pagehide', () => { answerClaude(false); clearPendingRestore(); keys.clear(); clients.forgetModels(); enabled.clear(); });
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    for (const id of PROVIDER_IDS) { $(`enable-${id}`).checked = false; refreshKeyField(id); }
  });
}

/* ---------- encrypted Drive saves ---------- */
let secure = null;
let drafts = null;

function sourceJpeg() {
  if (!state.source) return Promise.resolve(null);
  const { argb, width, height } = state.source;
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(width, height);
  for (let i = 0, p = 0; i < argb.length; i++, p += 4) {
    image.data[p] = (argb[i] >> 16) & 255; image.data[p + 1] = (argb[i] >> 8) & 255; image.data[p + 2] = argb[i] & 255; image.data[p + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return new Promise((resolve) => { canvas.toBlob(resolve, 'image/jpeg', 0.85); });
}

async function secureSnapshot({ includeImage }) {
  if (!state.result || state.built !== state.requested) return null;
  const c = state.applied ?? readConfig();
  const sample = SAMPLES.find((x) => x.id === state.sampleId);
  const label = cleanText(sample?.title ?? state.name ?? 'Custom Photo', 80) || 'Custom Photo';
  let image = null;
  if (includeImage && !sample) {
    const blob = await sourceJpeg();
    if (blob && blob.size <= MAX_IMAGE_BYTES) image = { mime: 'image/jpeg', data: toB64(new Uint8Array(await blob.arrayBuffer())) };
  }
  const original = editor.originalGrid();
  return {
    title: cleanText($('cloudTitle').value, 100) || cleanText(`${label} ${state.result.width}x${state.result.height}`, 100),
    notes: cleanText($('cloudNotes').value, 1000),
    width: state.result.width, height: state.result.height,
    settings: { style: c.style, backing: c.backing, palette: c.palette, rarity: c.rarity, tolerance: c.tolerance, dither: c.dither, legal: c.legal, brightness: c.brightness, contrast: c.contrast, saturation: c.saturation, sampleId: sample?.id ?? null, sourceLabel: label, ...(c.extras ? { extras: c.extras } : {}) },
    grid: packGrid(state.result.grid), original: packGrid(original ?? state.result.grid), image,
  };
}

const idle = () => new Promise((resolve) => {
  const check = () => { if (!running && state.built === state.requested) resolve(); else setTimeout(check, 40); };
  check();
});

async function applySecureProject(p) {
  if (!await confirmDiscard()) return false;
  const known = (list, value) => state.catalog[list].some((x) => x.id === value);
  const s = p.settings;
  if (!known('styles', s.style) || !known('backings', s.backing) || !known('palettes', s.palette) || !known('rarities', s.rarity)) throw new Error('unknown settings');
  if (s.extras && !helpers.extrasValid(s.extras)) throw new Error('unknown extras');
  const size = p.meta.width * p.meta.height;
  const grid = p.grid ? unpackGrid(p.grid, size, state.colors) : null;
  const original = p.grid ? unpackGrid(p.original, size, state.colors) : null;
  if (p.grid && (!grid || !original)) throw new Error('unknown colors');
  const sample = SAMPLES.find((x) => x.id === s.sampleId);
  if (p.image) {
    const bytes = Uint8Array.from(atob(p.image.data), (x) => x.charCodeAt(0));
    validateImageBytes(bytes);
    const bitmap = await createImageBitmap(new Blob([bytes], { type: p.image.mime }));
    setSource(bitmap, bitmap.width, bitmap.height, s.sourceLabel || 'Restored image');
    bitmap.close();
  } else if (sample) {
    await new Promise((resolve) => { loadSample(sample, resolve); });
  }
  await idle();
  const config = { width: p.meta.width, height: p.meta.height, style: s.style, backing: s.backing, palette: s.palette, rarity: s.rarity, tolerance: s.tolerance, dither: s.dither, legal: s.legal, brightness: s.brightness, contrast: s.contrast, saturation: s.saturation };
  if (s.extras) config.extras = s.extras;
  state.extras = s.extras ?? '';
  extras.load(state.extras);
  writeConfig(config);
  $('cloudTitle').value = p.meta.title;
  $('cloudNotes').value = p.notes;
  if (grid) {
    state.applied = config;
    state.lastBuilt = { source: state.source, config };
    editor.load(p.meta.width, p.meta.height, config, original, grid);
    await applyEdited(grid, config);
  } else {
    scheduleConvert(true);
    await idle();
  }
  return true;
}

async function libraryForMove() {
  if (!library.user) throw new Error('signed out');
  const out = await cloud.list();
  if (!out) return [];
  const line = (text) => text.replace(/[\t\r\n]+/g, ' ').trim();
  return out.items.map((m) => ({
    sourceId: m.id,
    snapshot: {
      title: line(m.title), notes: m.notes, width: m.width, height: m.height, grid: null, original: null, image: null,
      settings: { style: m.style, backing: m.backing, palette: m.palette, rarity: m.rarity, tolerance: m.tolerance, dither: m.dither, legal: m.legal, brightness: 0, contrast: 1.08, saturation: 1.12, sampleId: m.sample, sourceLabel: line(m.sourceLabel) },
      library: m.details,
    },
  }));
}

async function main() {
  applyTheme(THEMES.includes(store.get('studcraft.theme')) ? store.get('studcraft.theme') : 'auto');
  wire();
  buildProviders();
  refreshVaultButtons();
  state.catalog = JSON.parse(await callWorker('catalog'));
  state.colors = colorMap([...state.catalog.colors, ...state.catalog.setColors]);
  fillSelect('style', state.catalog.styles);
  fillSelect('backing', state.catalog.backings);
  fillSelect('palette', state.catalog.palettes);
  fillSelect('rarity', state.catalog.rarities);
  state.levels = JSON.parse(helpers.buildLevelsJson());
  $('buildLevel').append(...state.levels.map((l) => el('option', { value: String(l.code), text: l.title })));
  state.levelsShown = buildLevelsOn(); $('buildLevelsOn').checked = state.levelsShown; renderBuildLevel();
  $('rarity').value = 'PREFER_COMMON';
  $('sizePreset').replaceChildren(
    ...state.catalog.sizes.map((s) => el('option', { value: `${s.w}x${s.h}`, text: `${s.label} · ${s.tag}` })),
    el('option', { value: 'custom', text: 'Custom' }),
  );
  $('sizePreset').value = '32x32';
  syncSizeSliders();
  syncLabels();
  renderExports();
  const best = await createBestKv();
  drafts = createDraftStore({ kv: best.kv, legacy: store });
  passphraseStore = createPassphraseStore(best.kv);
  savedPassphrase = await passphraseStore.get();
  keysStore = createPassphraseStore(best.kv, 'keysPassphrase');
  const savedKeysPhrase = await keysStore.get();
  if (savedKeysPhrase && readVault(vaultStorage)) unlockVault(savedKeysPhrase);
  showPassphrase(false);
  secure = createSecurePanel({
    host: $('securePanel'), el, kv: best.kv, durable: best.durable, prefs: store, notify,
    snapshot: secureSnapshot, applyProject: applySecureProject, library: libraryForMove,
    deleteOriginal: async (id) => { await cloud.remove(id); library.items = library.items.filter((m) => m.id !== id); renderLibrary(); },
    // Opening a saved project shows it in Studio instead of staying in the Library.
    onOpened: (message) => { showTab('studio'); if (message) notify(message, false, 5000); },
    onSaveState: (next) => { saveState = next; renderSaveState(); },
    isSample: () => Boolean(state.sampleId),
  });
  if (!secure.configured) {
    $('backupUnconfigured').hidden = false;
    $('backupDrive').disabled = true;
    $('restoreDrive').disabled = true;
    $('deleteBackupDrive').disabled = true;
    $('pickDriveFolder').disabled = true;
  }
  extras = createExtras({
    el, engine: helpers, store, colors: state.colors, catalog: state.catalog.colors,
    getSize: () => [readInt('gridW', 32), readInt('gridH', 32)],
    getSource: () => state.source, getResult: () => state.result, getStyle: () => $('style').value,
    apply: applyExtras, preview: previewExtras, useSize: useLargestSize,
  });
  rebrickable = createRebrickable({
    engine: helpers, callWorker, store, colors: state.colors, notify, el, extras,
    getStyle: () => $('style').value,
    setStyleAndPalette: (style, palette) => { $('style').value = style; $('palette').value = palette; syncLabels(); },
    reconvert: () => scheduleConvert(true),
  });
  await rebrickable.start();
  $('setBannerFit').addEventListener('click', (e) => useLargestSize(Number(e.target.dataset.w), Number(e.target.dataset.h)));
  await setupEditor();
  document.documentElement.dataset.ready = 'true';
  loadSample(SAMPLES[0]);
  restoreAccount();
}

main().catch(() => notify('StudCraft could not start in this browser.', true));
