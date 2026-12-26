// Rebrickable elements: reads the user's own Rebrickable download in this browser (zip, tar.gz, gz or CSV files),
// keeps the compact catalog the shared Kotlin engine builds, and offers any 1x1 element as the stud.
// A list made from BrickCraft's data is built in (part-data.js); an import takes its place.
// Nothing is fetched from rebrickable.com; the file never leaves this device.
import partData from './part-data.js';

export const STORE_KEY = 'studcraft.rebrickable';
const MAX_FILE = 300 * 1024 * 1024;
const MAX_CSV = 64 * 1024 * 1024;
const SINGLE = new Set(['ROUND_TILES_ART', 'ROUND_PLATES_STUDS']);

const utf8 = new TextDecoder('utf-8');
const inflate = async (bytes, format) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format))).arrayBuffer());

/** Zip: read the central directory, then inflate only the wanted entries. */
async function readZip(file, wants, out) {
  const tailSize = Math.min(file.size, 65557);
  const tail = new DataView(await file.slice(file.size - tailSize).arrayBuffer());
  let eocd = -1;
  for (let i = tail.byteLength - 22; i >= 0; i -= 1) if (tail.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error(`${file.name} is not a readable zip file.`);
  const count = tail.getUint16(eocd + 10, true);
  const dirSize = tail.getUint32(eocd + 12, true);
  const dirOffset = tail.getUint32(eocd + 16, true);
  const dir = new DataView(await file.slice(dirOffset, dirOffset + dirSize).arrayBuffer());
  let p = 0;
  for (let n = 0; n < count && p + 46 <= dir.byteLength; n += 1) {
    if (dir.getUint32(p, true) !== 0x02014b50) break;
    const method = dir.getUint16(p + 10, true);
    const size = dir.getUint32(p + 20, true);
    const nameLen = dir.getUint16(p + 28, true);
    const extraLen = dir.getUint16(p + 30, true);
    const commentLen = dir.getUint16(p + 32, true);
    const local = dir.getUint32(p + 42, true);
    const name = utf8.decode(new Uint8Array(dir.buffer, p + 46, nameLen)).split('/').pop();
    p += 46 + nameLen + extraLen + commentLen;
    if (!wants(name) || size > MAX_CSV) continue;
    const head = new DataView(await file.slice(local, local + 30).arrayBuffer());
    const start = local + 30 + head.getUint16(26, true) + head.getUint16(28, true);
    const raw = new Uint8Array(await file.slice(start, start + size).arrayBuffer());
    const bytes = method === 0 ? raw : method === 8 ? await inflate(raw, 'deflate-raw') : null;
    if (!bytes) throw new Error(`${name} uses a zip compression this browser can't read.`);
    out.push([name, utf8.decode(bytes)]);
  }
}

/** Streams a gzip file; a tar inside is walked entry by entry so unwanted 100 MB files are never kept. */
async function readGzip(file, wants, out) {
  const reader = file.stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  let buf = new Uint8Array(0);
  let done = false;
  const need = async (n) => {
    while (buf.length < n && !done) {
      const r = await reader.read();
      if (r.done) { done = true; break; }
      const next = new Uint8Array(buf.length + r.value.length);
      next.set(buf); next.set(r.value, buf.length);
      buf = next;
    }
    return buf.length >= n;
  };
  const take = (n) => { const head = buf.subarray(0, n); buf = buf.subarray(n); return head; };
  await need(512);
  const isTar = buf.length >= 262 && utf8.decode(buf.subarray(257, 262)) === 'ustar';
  if (!isTar) {
    const chunks = [buf];
    let total = buf.length;
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      chunks.push(r.value);
      total += r.value.length;
      if (total > MAX_CSV) throw new Error(`${file.name} is larger than StudCraft expects.`);
    }
    out.push([file.name.replace(/\.gz$/i, ''), utf8.decode(await new Blob(chunks).arrayBuffer())]);
    return;
  }
  for (;;) {
    if (!await need(512)) return;
    const header = take(512);
    if (header.every((b) => b === 0)) return;
    const name = utf8.decode(header.subarray(0, 100)).replace(/\0.*$/s, '').split('/').pop();
    const size = Number.parseInt(utf8.decode(header.subarray(124, 136)).replace(/[\0 ]/g, ''), 8) || 0;
    const padded = Math.ceil(size / 512) * 512;
    const keep = wants(name) && size <= MAX_CSV;
    let left = padded;
    let body = keep ? new Uint8Array(size) : null;
    let at = 0;
    while (left > 0) {
      if (!await need(1)) throw new Error(`${file.name} is cut short.`);
      const chunk = take(Math.min(left, buf.length));
      if (body && at < size) body.set(chunk.subarray(0, Math.min(chunk.length, size - at)), at);
      at += chunk.length;
      left -= chunk.length;
    }
    if (body) out.push([name, utf8.decode(body)]);
  }
}

/** Reads the picked files into [name, text] pairs of the CSVs the engine uses. */
export async function readRebrickableFiles(files, wants) {
  const out = [];
  for (const file of files) {
    if (file.size > MAX_FILE) throw new Error(`${file.name} is larger than StudCraft expects.`);
    const magic = new Uint8Array(await file.slice(0, 2).arrayBuffer());
    if (magic[0] === 0x50 && magic[1] === 0x4b) await readZip(file, wants, out);
    else if (magic[0] === 0x1f && magic[1] === 0x8b) await readGzip(file, wants, out);
    else if (wants(file.name)) {
      if (file.size > MAX_CSV) throw new Error(`${file.name} is larger than StudCraft expects.`);
      out.push([file.name, await file.text()]);
    }
  }
  return out;
}

export function createRebrickable({ engine, callWorker, store, colors, notify, el, getStyle, setStyleAndPalette, extras, reconvert }) {
  const $ = (id) => document.getElementById(id);
  let summary = '';
  let imported = false;

  const refreshColors = () => {
    for (const c of JSON.parse(engine.extraColorsJson()).items) colors.set(c.id, c);
  };

  async function install(text) {
    summary = engine.rebrickableInstall(text);
    imported = Boolean(text);
    await callWorker('rebrickable', { text });
    refreshColors();
    render();
  }

  function render() {
    $('rbStatus').textContent = summary || 'No catalog imported. Stud parts use StudCraft\'s built-in color rules.';
    $('rbRemove').hidden = !imported;
    $('rbImport').textContent = imported ? 'Replace…' : 'Import Rebrickable file…';
    renderPicker();
  }

  function renderPicker() {
    const style = getStyle();
    const panel = $('studPartPanel');
    panel.hidden = !summary || style === 'STACKED_BRICK_WALL' || style === 'OPTIMIZED_MULTI_PLATE';
    if (panel.hidden) return;
    const current = extras.studPart();
    const items = JSON.parse(engine.studChoicesJson($('studPartSearch').value, $('studPartPrinted').checked)).items;
    if (current && !items.some((p) => p.rb === current)) {
      const name = engine.studPartName(current);
      items.unshift({ rb: current, bl: current, name: name || `Rebrickable part ${current}`, colors: 0 });
    }
    $('studPart').replaceChildren(
      el('option', { value: '', text: 'Build style\'s own part' }),
      ...items.map((p) => el('option', { value: p.rb, text: `${p.name} · ${p.bl}${p.colors ? ` · ${p.colors} colors` : ''}` })),
    );
    $('studPart').value = current ?? '';
    $('studPartHint').textContent = current
      ? `Every stud is ${engine.studPartName(current) || current}. The palette is set to every color Rebrickable lists for it.`
      : `${items.length >= 300 ? '300+' : items.length} 1x1 elements match. Stud colors follow Rebrickable's list for the part.`;
  }

  async function importFiles(files) {
    if (!files.length) return;
    $('rbImport').disabled = true;
    $('rbStatus').textContent = `Reading ${files.length === 1 ? files[0].name : `${files.length} files`}…`;
    try {
      const pairs = await readRebrickableFiles(files, (name) => engine.rebrickableWants(name));
      const label = files.length === 1 ? files[0].name : `${files.length} files`;
      const today = new Date().toISOString().slice(0, 10);
      const out = JSON.parse(engine.rebrickableImport(pairs.map((p) => p[0]), pairs.map((p) => p[1]), label, today));
      if (!out.ok) throw new Error(out.error);
      store.set(STORE_KEY, out.text);
      await install(out.text);
      notify(`Imported ${out.summary}.`, false, 6000);
      return true;
    } catch (e) {
      $('rbStatus').textContent = `Import failed: ${e?.message ?? 'unreadable file'}`;
      notify('That file could not be imported.', true);
      return false;
    } finally {
      $('rbImport').disabled = false;
      $('rbFile').value = '';
    }
  }

  $('rbImport').addEventListener('click', () => $('rbFile').click());
  $('rbFile').addEventListener('change', async (e) => { if (await importFiles([...e.target.files])) reconvert(); });
  $('rbRemove').addEventListener('click', async () => {
    store.remove(STORE_KEY);
    await install('');
    extras.setStudPart(null);
    reconvert();
    notify('Your import is removed. The built-in part list is back.');
  });
  $('studPartSearch').addEventListener('input', renderPicker);
  $('studPartPrinted').addEventListener('change', renderPicker);
  $('studPart').addEventListener('change', (e) => {
    const rb = e.target.value || null;
    if (rb) setStyleAndPalette(SINGLE.has(getStyle()) ? getStyle() : 'ROUND_TILES_ART', 'REBRICKABLE_PART');
    extras.setStudPart(rb);
    renderPicker();
  });

  return {
    /** Installs the catalog saved on this device (if any) in both engines. */
    async start() {
      summary = engine.rebrickableBuiltIn(partData);
      refreshColors();
      const text = store.get(STORE_KEY) ?? '';
      if (text) await install(text).catch(() => install('')).catch(() => {});
      render();
    },
    renderPicker,
    importFiles,
    get summary() { return summary; },
  };
}
