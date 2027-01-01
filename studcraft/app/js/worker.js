// Runs the Kotlin mosaic engine off the main thread. Messages carry no filenames or keys.
import * as engine from './engine.js';
import { sanitizeCsv } from './security.js';
import setData from './set-data.js';
import partData from './part-data.js';

engine.loadSets(setData);
engine.rebrickableBuiltIn(partData);
const extraArgs = (c) => [c.width, c.height, c.style, c.backing, c.palette, c.rarity, c.tolerance, c.dither, c.legal, c.brightness, c.contrast, c.saturation, c.extras];

const ALLOWED = {
  catalog: () => engine.catalogJson(),
  rebrickable: ({ text }) => engine.rebrickableInstall(String(text ?? '')),
  preview: ({ argb, width, height, config: c }) => engine.previewMosaicExtras(new Int32Array(argb), width, height, ...extraArgs(c)),
  convert: ({ argb, width, height, config: c }) => (c.extras ? engine.convertMosaicExtras(new Int32Array(argb), width, height, ...extraArgs(c)) : engine.convertMosaic(
    new Int32Array(argb), width, height, c.width, c.height, c.style, c.backing, c.palette, c.rarity,
    c.tolerance, c.dither, c.legal, c.brightness, c.contrast, c.saturation,
  )),
  csv: ({ format, condition = 'NEW', spares = false }) => ({ text: sanitizeCsv(engine.exportCsv(format, condition, spares)), name: engine.exportCsvName(format) }),
  cart: ({ marketplace, condition = 'NEW', spares = false }) => {
    const text = engine.exportCart(marketplace, condition, spares);
    const name = engine.exportCartName(marketplace);
    return { text: name.endsWith('.csv') ? sanitizeCsv(text) : text, name };
  },
  summary: () => engine.exportSummary(),
  frameKitPdf: ({ width, height, color, courses, cap, hangable, notes }) => {
    engine.builderNotes(String(notes ?? 'none'));
    const data = engine.frameKitPdf(
      Math.min(1024, Math.max(4, Number(width) | 0)), Math.min(1024, Math.max(4, Number(height) | 0)),
      Number(color) | 0, Math.min(5, Math.max(1, Number(courses) | 0)), Boolean(cap), Boolean(hangable),
    );
    return new Uint8Array(data.buffer, data.byteOffset, data.byteLength).slice();
  },
  frameKit: ({ width, height, color, courses, cap, hangable }) => engine.frameKitJson(
    Math.min(1024, Math.max(4, Number(width) | 0)), Math.min(1024, Math.max(4, Number(height) | 0)),
    Number(color) | 0, Math.min(5, Math.max(1, Number(courses) | 0)), Boolean(cap), Boolean(hangable),
  ),
  rebuild: ({ grid, config: c }) => (c.extras ? engine.rebuildMosaicExtras(new Int32Array(grid), ...extraArgs(c)) : engine.rebuildMosaic(
    new Int32Array(grid), c.width, c.height, c.style, c.backing, c.palette, c.rarity,
    c.tolerance, c.dither, c.legal, c.brightness, c.contrast, c.saturation,
  )),
  pro: ({ kind, title, level, notes }) => {
    engine.showBuildLevel(level === true);
    engine.builderNotes(String(notes ?? 'none'));
    const label = String(title ?? '').slice(0, 200);
    const data = engine.exportProBytes(String(kind), label);
    return { name: engine.exportProName(String(kind), label), bytes: new Uint8Array(data.buffer, data.byteOffset, data.byteLength).slice() };
  },
};

self.onmessage = ({ data }) => {
  const { id, type, payload } = data ?? {};
  const handler = Object.hasOwn(ALLOWED, type) ? ALLOWED[type] : null;
  try {
    if (!handler) throw new Error('Unknown request');
    self.postMessage({ id, ok: true, value: handler(payload ?? {}) });
  } catch {
    self.postMessage({ id, ok: false });
  }
};
