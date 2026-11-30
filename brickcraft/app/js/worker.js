// Runs the Kotlin 3D engine off the main thread. Messages carry pixels and settings only, no filenames or keys.
import * as engine from './engine.js';
import { sanitizeCsv } from './security.js';

const SIDES = ['FRONT', 'BACK', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM'];
const KINDS = ['STUDIO_IO', 'LDRAW', 'BRICKLINK_XML', 'PARTS_CSV', 'PREVIEW_PNG'];

const ALLOWED = {
  catalog: () => engine.catalogJson(),
  sculpt: ({ views, config: c }) => {
    if (!Array.isArray(views) || views.length < 1 || views.length > 6) throw new Error('views');
    const total = views.reduce((n, v) => n + v.width * v.height, 0);
    const pixels = new Int32Array(total);
    let at = 0;
    for (const v of views) {
      if (!SIDES.includes(v.side)) throw new Error('side');
      const src = new Int32Array(v.argb);
      if (src.length !== v.width * v.height) throw new Error('size');
      pixels.set(src, at);
      at += src.length;
    }
    return engine.sculptModel(
      pixels, views.map((v) => v.side), new Int32Array(views.map((v) => v.width)), new Int32Array(views.map((v) => v.height)),
      new Int32Array(views.map((v) => (v.mirror ? 1 : 0))), new Int32Array(views.map((v) => v.rotate | 0)),
      c.longest | 0, c.unit === 'PLATE' ? 'PLATE' : 'BRICK', String(c.palette), Boolean(c.hollow), 2, c.tolerance | 0, Number(c.depth), Boolean(c.clean),
    );
  },
  export: ({ kind, title }) => {
    if (!KINDS.includes(kind)) throw new Error('kind');
    const label = String(title ?? '').slice(0, 80);
    const data = engine.sculptExportBytes(kind, label);
    let bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength).slice();
    if (kind === 'PARTS_CSV') bytes = new TextEncoder().encode(sanitizeCsv(new TextDecoder().decode(bytes)));
    return { name: engine.sculptExportName(kind, label), bytes };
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
