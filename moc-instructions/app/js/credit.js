// The model copy in a Rebrickable pack leaves out one house author line ("0 Author: ...") and keeps
// everyone else's credit. The original file is never changed. Same rule as Sources/ModelCopy.swift.
import { readModelFile } from './model.js?v=20261223184618';

const HOUSE = 393180197;   // FNV-1a of the house name (three lowercase words), so the name itself isn't in the app
const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; };

/** Is this an author line that names the house, on its own or as in "Someone for <house>"? */
export function isHouseAuthor(line) {
  const m = line.match(/^\s*0\s+!?author\b:?(.*)$/i); if (!m) return false;
  const w = m[1].toLowerCase().match(/[a-z]+/g) || [];
  return w.some((_, i) => i + 3 <= w.length && fnv(w.slice(i, i + 3).join(' ')) === HOUSE);
}

/** The bytes without the house author lines, or null when there are none. Every other byte stays the same. */
export function withoutHouseAuthor(bytes) {
  let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  const lines = s.match(/[^\r\n]*(?:\r\n|\r|\n|$)/g) || [], kept = lines.filter((l) => !isHouseAuthor(l.trimEnd()));
  return kept.length === lines.length ? null : Uint8Array.from(kept.join(''), (c) => c.charCodeAt(0));
}

/** The model for the pack: an exact copy, unless a house author line has to go. */
export async function packModel(file) {
  if (!/\.io$/i.test(file.name)) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    return withoutHouseAuthor(bytes) || bytes;
  }
  const { zip } = await readModelFile(file);   // password-protected files come back opened
  let changed = false;
  for (const f of zip.file(/\.(ldr|mpd)$/i)) {
    const t = withoutHouseAuthor(await f.async('uint8array'));
    if (t) { zip.file(f.name, t); changed = true; }
  }
  return changed ? zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' }) : new Uint8Array(await file.arrayBuffer());
}
