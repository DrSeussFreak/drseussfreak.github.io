// Buying and upgrading a license from inside the app. The store (store/worker.js) takes the payment in the browser
// and the app picks the key up by itself. After that the key is checked on the device, with no internet.
import { LICENSE } from './license.js?v=20270101142724';

export const hasStore = (lic = LICENSE) => !!lic.store;
export const dollars = (cents) => `$${(cents / 100).toFixed(2)}`;

async function ask(path, body, lic = LICENSE) {
  let r; try { r = await fetch(lic.store + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : undefined); }
  catch { throw new Error('Couldn\u2019t reach the store. Check your internet connection.'); }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'The store has a problem. Try again later.');
  return d;
}

/** { on, amount, owned } for these ticks, on top of the key they have (or none). */
export const quote = (on, have, lic) => ask('/quote', { on, have: have || undefined }, lic);

/** Starts a checkout: { url } to pay on, and the claim the key is picked up with. */
export async function checkout({ on, name, email, have }, lic) {
  const claim = [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, '0')).join('');
  return { ...(await ask('/checkout', { on, name, email, have: have || undefined, claim }, lic)), claim };
}

/** Waits for the payment and gives the key, or null when it takes too long or stop() says so. */
export async function waitForKey(claim, { every = 3000, tries = 300, stop = () => false, lic } = {}) {
  for (let i = 0; i < tries && !stop(); i++) {
    await new Promise((r) => setTimeout(r, every));
    const d = await ask(`/claim?token=${claim}`, null, lic).catch(() => ({}));
    if (d.key) return d.key;
  }
  return null;
}

export const restore = (email, lic) => ask('/restore', { email }, lic);
