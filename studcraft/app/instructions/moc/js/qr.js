// The QR code for a guide's link: byte mode, error correction M, versions 1 to 10 (up to 213 bytes).
// Drawn as sharp squares in the PDF, not as a picture. Needs nothing from the page, so the tests can import it.

const VERSIONS = [ // [error correction bytes per block, [blocks, data bytes each], ...]
  null, [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]], [24, [2, 43]], [16, [4, 27]], [18, [4, 31]],
  [22, [2, 38], [2, 39]], [22, [3, 36], [2, 37]], [26, [4, 43], [1, 44]]];
const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
/** Longest link, in bytes: what fits a code that still scans well at the size it is printed. */
export const QR_LONGEST = 213;

const EXP = [], LOG = [];
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

/** The error correction bytes for one block. */
function check(data, n) {
  let g = [1];
  for (let i = 0; i < n; i++) { const next = [...g, 0]; for (let k = 0; k < g.length; k++) next[k + 1] ^= mul(g[k], EXP[i]); g = next; }
  const r = [...data, ...Array(n).fill(0)];
  for (let i = 0; i < data.length; i++) { const f = r[i]; if (f) for (let k = 0; k < g.length; k++) r[i + k] ^= mul(g[k], f); }
  return r.slice(data.length);
}

const MASKS = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2,
  (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];

/** How hard a code is to read: long runs, 2 by 2 blocks, shapes like a corner mark, too dark or too light. */
function penalty(m) {
  const n = m.length; let p = 0, dark = 0;
  const line = (at) => {
    let run = 1, s = at(0) ? '1' : '0';
    for (let i = 1; i <= n; i++) {
      if (i < n && at(i) === at(i - 1)) run++; else { if (run >= 5) p += run - 2; run = 1; }
      if (i < n) s += at(i) ? '1' : '0';
    }
    for (let i = 0; i + 11 <= n; i++) { const t = s.slice(i, i + 11); if (t === '10111010000' || t === '00001011101') p += 40; }
  };
  for (let i = 0; i < n; i++) { line((k) => m[i][k]); line((k) => m[k][i]); }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (m[y][x]) dark++;
    if (y + 1 < n && x + 1 < n && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
  }
  return p + Math.floor(Math.abs((dark * 20) / (n * n) - 10)) * 10;
}

/** Dark squares, row by row from the top, without the white edge. Null when the text does not fit. */
export function qrMatrix(text) {
  const bytes = [...new TextEncoder().encode(text)];
  if (!bytes.length || bytes.length > QR_LONGEST) return null;
  let v = 1, room = 0;
  for (; v <= 10; v++) { room = VERSIONS[v].slice(1).reduce((s, [n, k]) => s + n * k, 0); if (bytes.length + (v < 10 ? 2 : 3) <= room) break; }
  // the bits: mode, length, the text, then filler
  let bits = '0100' + bytes.length.toString(2).padStart(v < 10 ? 8 : 16, '0') + bytes.map((b) => b.toString(2).padStart(8, '0')).join('');
  bits += '0'.repeat(Math.min(4, room * 8 - bits.length)); bits += '0'.repeat((8 - (bits.length % 8)) % 8);
  const data = bits.match(/.{8}/g).map((b) => parseInt(b, 2));
  for (let i = 0; data.length < room; i++) data.push(i % 2 ? 17 : 236);
  const [ec, ...groups] = VERSIONS[v], blocks = []; let at = 0;
  for (const [n, k] of groups) for (let i = 0; i < n; i++) { blocks.push(data.slice(at, at + k)); at += k; }
  const checks = blocks.map((b) => check(b, ec)), out = [];
  for (let i = 0; i < Math.max(...blocks.map((b) => b.length)); i++) for (const b of blocks) if (i < b.length) out.push(b[i]);
  for (let i = 0; i < ec; i++) for (const c of checks) out.push(c[i]);
  // the fixed marks
  const n = 17 + 4 * v, m = Array.from({ length: n }, () => Array(n).fill(false)), fixed = Array.from({ length: n }, () => Array(n).fill(false));
  const set = (x, y, on) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = !!on; fixed[y][x] = true; } };
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, r !== 2 && r !== 4); }
  for (let i = 8; i < n - 8; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }
  const a = ALIGN[v], last = a[a.length - 1];
  for (const cy of a) for (const cx of a) {
    if ((cx === 6 && cy === 6) || (cx === 6 && cy === last) || (cx === last && cy === 6)) continue;
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  }
  const format = (mask) => { // correction level M is 00
    let r = mask; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >> 9) * 0x537);
    const b = ((mask << 10) | r) ^ 0x5412, bit = (i) => (b >> i) & 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
    set(8, n - 8, 1);
  };
  format(0);
  if (v >= 7) {
    let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25);
    const b = (v << 12) | r;
    for (let i = 0; i < 18; i++) { const on = (b >> i) & 1, x = n - 11 + (i % 3), y = Math.floor(i / 3); set(x, y, on); set(y, x, on); }
  }
  // the data, zigzag from the bottom right
  const stream = out.map((b) => b.toString(2).padStart(8, '0')).join(''); let k = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let j = 0; j < n; j++) for (const x of [right, right - 1]) {
      const y = ((right + 1) & 2) === 0 ? n - 1 - j : j;
      if (!fixed[y][x]) m[y][x] = stream[k++] === '1';
    }
  }
  // the mask that reads best
  let best = null, low = Infinity;
  const plain = m.map((r) => [...r]);
  for (let mask = 0; mask < 8; mask++) {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixed[y][x]) m[y][x] = plain[y][x] !== (MASKS[mask](x, y) === 0);
    format(mask);
    const p = penalty(m); if (p < low) { low = p; best = m.map((r) => [...r]); }
  }
  return best;
}

/** The code as one SVG path, `size` wide, from the top left corner. */
export function qrPath(m, size) {
  const u = size / m.length, f = (v) => +v.toFixed(3); let s = '';
  m.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x]) { let e = x; while (e < row.length && row[e]) e++; s += `M${f(x * u)} ${f(y * u)}H${f(e * u)}V${f((y + 1.01) * u)}H${f(x * u)}Z`; x = e; } });
  return s;
}

/** Draws the code on a pdf-lib page with its top left corner at x, y (from the top), and makes the spot a link. */
export function drawQR(pdf, page, text, x, y, size, color) {
  const m = qrMatrix(text); if (!m) return false;
  const H = page.getHeight();
  page.drawSvgPath(qrPath(m, size), { x, y: H - y, color });
  linkSpot(pdf, page, text, x, y, size, size);
  return true;
}
const decodeSafe = (s) => { try { return decodeURI(s); } catch { return s; } };
/** Makes a spot on a pdf-lib page open a web page when it is clicked. x, y from the top left. */
export function linkSpot(pdf, page, url, x, y, w, h) {
  const H = page.getHeight(), { PDFString } = window.PDFLib;
  page.node.addAnnot(pdf.context.register(pdf.context.obj({ Type: 'Annot', Subtype: 'Link', Rect: [x, H - y - h, x + w, H - y], Border: [0, 0, 0], A: { Type: 'Action', S: 'URI', URI: PDFString.of(encodeURI(decodeSafe(url))) } })));
}
