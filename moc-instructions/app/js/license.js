/**
 * License keys, checked on the device with no internet. A key holds the buyer's name, email and platforms, signed
 * (Ed25519) with a private key that only the License Maker has. This file holds the public half, which can check a
 * key but never make one. The Mac app checks the same keys in Sources/License.swift: change both together.
 *
 * Key: MOC1-<base64url of the details as JSON>.<base64url of the 64-byte signature>; spaces and line breaks don't matter.
 * Details: { v: 1, id, app: 'moc', name, email, on: ['mac', ...] or ['all'], date: 'YYYY-MM-DD' }
 */
export const LICENSE = {
  required: false, // the paid switch: false = the app is free and nothing is ever locked. build.sh reads these too.
  publicKeys: ['SDlWR9V-bb8Xx8ZlEXYCdZ72gdIYQy446aAg3MU-UA8'], // the License Maker's; the store's own key gets added when the store goes live
  store: '', // the store's address; empty = no Buy button anywhere
  allowTest: false, // keys from a test store (fake payments) are refused
  blocked: ['914def6d', 'c996ecaf', 'a79eab8b'], // ids of refunded or leaked keys, and the three made for testing; takes effect with the next update
};
export const PLATFORMS = Object.freeze({ mac: 'Mac', windows: 'Windows', linux: 'Linux', android: 'Android', web: 'Web' });
const STORE = 'license.key';

// ---- Ed25519 check (RFC 8032), written out because older Android WebViews have none built in ----
const P = 2n ** 255n - 19n, L = 2n ** 252n + 27742317777372353535851937790883648493n;
const mod = (a, m = P) => { const r = a % m; return r >= 0n ? r : r + m; };
const pow = (b, e) => { let r = 1n; b = mod(b); while (e > 0n) { if (e & 1n) r = mod(r * b); b = mod(b * b); e >>= 1n; } return r; };
const inv = (a) => pow(a, P - 2n);
const D = mod(-121665n * inv(121666n)), I = pow(2n, (P - 1n) / 4n);
const num = (bytes) => { let n = 0n; for (let i = bytes.length - 1; i >= 0; i--) n = (n << 8n) | BigInt(bytes[i]); return n; };
function point(bytes) {
  let y = num(bytes); const sign = y >> 255n; y &= (1n << 255n) - 1n;
  if (y >= P) return null;
  const y2 = mod(y * y), u = mod(y2 - 1n), v = mod(D * y2 + 1n), v3 = mod(v * v * v);
  let x = mod(u * v3 * pow(u * v3 * v3 * v, (P - 5n) / 8n));
  const c = mod(v * x * x);
  if (c !== u) { if (c !== mod(-u)) return null; x = mod(x * I); }
  if (x === 0n && sign) return null;
  if ((x & 1n) !== sign) x = P - x;
  return [x, y, 1n, mod(x * y)];
}
function add([x1, y1, z1, t1], [x2, y2, z2, t2]) {
  const a = mod((y1 - x1) * (y2 - x2)), b = mod((y1 + x1) * (y2 + x2)), c = mod(2n * t1 * t2 * D), d = mod(2n * z1 * z2);
  const e = b - a, f = d - c, g = d + c, h = b + a;
  return [mod(e * f), mod(g * h), mod(f * g), mod(e * h)];
}
const times = (p, n) => { let r = [0n, 1n, 1n, 0n]; while (n > 0n) { if (n & 1n) r = add(r, p); p = add(p, p); n >>= 1n; } return r; };
const same = (a, b) => mod(a[0] * b[2] - b[0] * a[2]) === 0n && mod(a[1] * b[2] - b[1] * a[2]) === 0n;
const BASE = point(Uint8Array.from([0x58, ...Array(31).fill(0x66)]));
export async function verify(signature, message, publicKey) {
  if (signature.length !== 64 || publicKey.length !== 32) return false;
  const A = point(publicKey), R = point(signature.slice(0, 32)), s = num(signature.slice(32));
  if (!A || !R || s >= L) return false;
  const all = new Uint8Array(64 + message.length); all.set(signature.slice(0, 32)); all.set(publicKey, 32); all.set(message, 64);
  const k = mod(num(new Uint8Array(await crypto.subtle.digest('SHA-512', all))), L);
  return same(times(BASE, s), add(R, times(A, k)));
}

const bytes = (b64) => { try { return Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)); } catch { return null; } };

/** { ok: true, name, email, on, id, date } or { ok: false, why } for a pasted key, on [platform]. */
export async function checkKey(text, platform, lic = LICENSE) {
  const no = (why) => ({ ok: false, why });
  const m = /^MOC1-([\w-]+)\.([\w-]+)$/.exec(String(text || '').replace(/\s+/g, ''));
  if (!m) return no("That doesn't look like a license key. Copy the whole key, from MOC1- to the end.");
  const body = bytes(m[1]), sig = bytes(m[2]); let good = false;
  for (const k of lic.publicKeys || []) { const pub = bytes(k); if (body && sig && pub && (await verify(sig, body, pub))) { good = true; break; } }
  if (!good) return no("This key isn't valid. Check that you copied all of it.");
  let d; try { d = JSON.parse(new TextDecoder().decode(body)); } catch { return no("This key isn't valid."); }
  if (d.v !== 1 || d.app !== 'moc' || !Array.isArray(d.on)) return no('This key is for another app.');
  if (d.test && !lic.allowTest) return no('This is a test key. It doesn\u2019t work in the real app.');
  if (lic.blocked.includes(d.id)) return no('This key has been cancelled.');
  if (!d.on.includes('all') && !d.on.includes(platform)) return no(`This key is for ${d.on.map((p) => PLATFORMS[p] || p).join(', ')}, not for ${PLATFORMS[platform] || platform}.`);
  return { ok: true, name: d.name, email: d.email, on: d.on, id: d.id, date: d.date };
}
export const platformWords = (on) => (on.includes('all') ? 'every platform' : on.map((p) => PLATFORMS[p] || p).join(', '));
export const thisPlatform = () => (window.AndroidBridge ? window.AndroidBridge.platform || 'android' : 'web');

// ---- in the app ----
let current = null; // the checked license, once loaded
export const license = () => current;
export const keyText = () => (current ? localStorage.getItem(STORE) : null);
export async function loadLicense() { const k = localStorage.getItem(STORE); current = k ? await checkKey(k, thisPlatform()) : null; if (current && !current.ok) current = null; return current; }
export async function useKey(text) { const r = await checkKey(text, thisPlatform()); if (r.ok) { localStorage.setItem(STORE, text.replace(/\s+/g, '')); current = r; } return r; }
export function forgetLicense() { localStorage.removeItem(STORE); current = null; }
/** True when exporting has to wait for a license. Opening, editing and the preview always work. */
export const locked = () => LICENSE.required && !current;
/** The line the free version prints on every exported page once the app is sold; '' with a license, and while the app is free. */
export const FREE_MARK = 'Made with the free version of MOC Instructions';
export const freeMark = () => (locked() ? FREE_MARK : '');
/** Prints that line at the foot of every page of a pdf-lib document, on a white strip so it reads on any page. */
export function stampFree(pdf, font, rgb) {
  const t = freeMark(); if (!t) return;
  for (const p of pdf.getPages()) {
    const w = font.widthOfTextAtSize(t, 7), x = (p.getSize().width - w) / 2;
    p.drawRectangle({ x: x - 6, y: 5, width: w + 12, height: 12, color: rgb(1, 1, 1) });
    p.drawText(t, { x, y: 8.5, size: 7, font, color: rgb(0.35, 0.35, 0.35) });
  }
}
