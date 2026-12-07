// Runs the Kotlin 3D engine off the main thread. Messages carry pixels and settings only, no filenames or keys.
import * as engine from './engine.js?v=05cf24530a';
import { sanitizeCsv } from './security.js?v=05cf24530a';

const SIDES = ['FRONT', 'BACK', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM'];
const KINDS = ['INSTRUCTIONS_PDF', 'STUDIO_IO', 'LDRAW', 'LDRAW_MPD', 'BRICKLINK_XML', 'PICK_A_BRICK_CSV', 'REBRICKABLE_CSV', 'BRICKLINK_CSV', 'WEBRICK_CSV', 'PARTS_CSV', 'PREVIEW_PNG', 'SUMMARY_TXT'];

const ALLOWED = {
  catalog: () => engine.catalogJson(),
  partNumbers: ({ unit }) => Array.from(engine.sculptPartNumbers(['PLATE', 'MIXED'].includes(unit) ? unit : 'BRICK')),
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
      c.longest | 0, ['PLATE', 'MIXED'].includes(c.unit) ? c.unit : 'BRICK', String(c.palette), Boolean(c.hollow), 2, c.tolerance | 0, Number(c.depth), Boolean(c.clean), ['BOXY', 'SOFT', 'ROUND'].includes(c.guess) ? c.guess : 'SOFT', typeof c.costs === 'string' ? c.costs.slice(0, 40000) : '',
      Math.max(-3, Math.min(3, c.shape | 0)), Boolean(c.snot), Boolean(c.tileTop), typeof c.edits === 'string' ? c.edits.slice(0, 400000) : '',
      Boolean(c.roundCorners), typeof c.roundColors === 'string' ? c.roundColors.slice(0, 20000) : '', Boolean(c.slopes), Boolean(c.curvedSlopes),
    );
  },
  refinePrompt: ({ text, palette }) => ({ system: engine.refineBuildSystem(), json: engine.refineBuildPrompt(String(text ?? '').slice(0, 400), String(palette)) }),
  refineApply: ({ reply, palette, edits }) => engine.refineBuildApply(String(reply ?? '').slice(0, 2_000_000), String(palette), typeof edits === 'string' ? edits.slice(0, 400000) : ''),
  export: ({ kind, title }) => {
    if (!KINDS.includes(kind)) throw new Error('kind');
    const label = String(title ?? '').slice(0, 80);
    const data = engine.sculptExportBytes(kind, label);
    let bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength).slice();
    if (kind.endsWith('_CSV')) bytes = new TextEncoder().encode(sanitizeCsv(new TextDecoder().decode(bytes)));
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
