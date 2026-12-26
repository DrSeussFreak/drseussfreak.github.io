// Sending parts lists and instructions straight to BrickLink and Rebrickable.
// Rebrickable: official API v3 (your API key + a one-time sign-in; only the returned user token is kept).
// BrickLink has no API for wanted lists, so the list is copied and BrickLink's upload page opens for one paste.
// Rebrickable has no API for MOC uploads, so the pack is downloaded and your MOCs page opens.
import { orderParts } from './guide.js?v=20261225192520';

const RB = 'https://rebrickable.com/api/v3';
export const BL_UPLOAD = 'https://www.bricklink.com/v2/wanted/upload.page';
export const RB_MOCS = 'https://rebrickable.com/my/mocs/';

export function openExternal(url) {
  // the Android app opens outside links in the phone's browser
  if (window.AndroidBridge) { window.location.href = url; return; }
  window.open(url, '_blank', 'noopener');
}

export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {
    const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0';
    document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* no */ } a.remove(); return ok;
  }
}

const lego = (d) => orderParts(d).filter((p) => !/not lego/i.test(p.note || '')).sort((a, b) => b.qty - a.qty);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function brickLinkXML(d) {
  return '<INVENTORY>\n' + lego(d).map((p) => `  <ITEM><ITEMTYPE>P</ITEMTYPE><ITEMID>${esc(p.blNumber || p.number)}</ITEMID>${p.blColor != null ? `<COLOR>${p.blColor}</COLOR>` : ''}<MINQTY>${p.qty}</MINQTY><CONDITION>N</CONDITION></ITEM>`).join('\n') + '\n</INVENTORY>\n';
}

/** Rebrickable part-list import file: Part,Color,Quantity with Rebrickable (LDraw-based) colour ids. */
export function rebrickableCSV(d) {
  return 'Part,Color,Quantity\n' + lego(d).map((p) => `${p.number},${p.ldrawColor ?? ''},${p.qty}`).join('\n') + '\n';
}
export const RB_IMPORT = 'https://rebrickable.com/my/lists/';

/** Copies the wanted list and opens BrickLink's upload page. */
export async function sendToBrickLink(d) {
  const ok = await copyText(brickLinkXML(d));
  openExternal(BL_UPLOAD);
  return ok;
}

// ---- Rebrickable ----
export const rbState = () => ({ key: localStorage.getItem('rb.key') || '', token: localStorage.getItem('rb.token') || '', user: localStorage.getItem('rb.user') || '' });

async function rb(path, { method = 'GET', key, body, json } = {}) {
  const headers = { Authorization: `key ${key}`, Accept: 'application/json' };
  let payload;
  if (json !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(json); }
  else if (body) { payload = new URLSearchParams(body); }
  let r;
  try { r = await fetch(RB + path, { method, headers, body: payload }); } catch { throw new Error("Couldn't reach Rebrickable."); }
  let o = null; try { o = await r.json(); } catch { /* empty */ }
  if (!r.ok) {
    const msg = o && (o.detail || o.non_field_errors?.[0] || JSON.stringify(o).slice(0, 160));
    throw new Error(`Rebrickable said ${r.status}${msg ? ': ' + msg : ''}`);
  }
  return o;
}

/** One-time sign-in. The password is sent to Rebrickable only and never stored. */
export async function rebrickableSignIn(key, username, password) {
  const o = await rb('/users/_token/', { method: 'POST', key, body: { username, password } });
  if (!o?.user_token) throw new Error("Rebrickable didn't return a login token.");
  localStorage.setItem('rb.key', key); localStorage.setItem('rb.token', o.user_token); localStorage.setItem('rb.user', username);
  return o.user_token;
}
// sign-out ends the login but remembers who you are; the API key stays until you forget it
export function rebrickableSignOut() { localStorage.removeItem('rb.token'); }
export function rebrickableForgetKey() { localStorage.removeItem('rb.key'); localStorage.removeItem('rb.token'); }

/** Makes a new Part List in your Rebrickable account with the guide's parts. Returns its web address. */
export async function sendToRebrickable(d) {
  const { key, token } = rbState();
  if (!key || !token) throw new Error('Add your Rebrickable API key and sign in to Rebrickable in Settings first.');
  const list = await rb(`/users/${encodeURIComponent(token)}/partlists/`, { method: 'POST', key, body: { name: `${d.title} v${String(d.version).split('.')[0]}`, is_buildable: 'false' } });
  const items = lego(d).map((p) => ({ part_num: p.number, color_id: p.ldrawColor ?? 0, quantity: p.qty }));
  const failed = [];
  try { await rb(`/users/${encodeURIComponent(token)}/partlists/${list.id}/parts/`, { method: 'POST', key, json: items }); }
  catch {
    // add one by one so a single unknown part doesn't stop the rest
    for (const it of items) {
      try { await rb(`/users/${encodeURIComponent(token)}/partlists/${list.id}/parts/`, { method: 'POST', key, body: it }); }
      catch { failed.push(`${it.part_num} (${it.color_id})`); }
    }
  }
  return { url: 'https://rebrickable.com/my/lists/', id: list.id, failed, count: items.length };
}
