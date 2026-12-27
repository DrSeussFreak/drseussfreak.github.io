// Your Brick Checker web app (Google Apps Script): live set prices. Same calls as BrickCraft and BrickVault, and the
// same rule as BrickCheckerPrice.kt on Android and Mac. Sign-in is a one-time Google identity token for StudCraft's
// own web client, traded for a 30-day session; Brick Checker decides which apps and addresses may use it.

const STORE_KEY = 'studcraft.brickChecker';
const CACHE_MS = 6 * 60 * 60 * 1000;

export class BrickCheckerAuthError extends Error {}

export function brickCheckerBase(url) {
  let u; try { u = new URL(String(url).trim()); } catch { u = null; }
  if (!u || u.protocol !== 'https:' || u.hostname !== 'script.google.com' || !u.pathname.includes('/macros/') || !u.pathname.endsWith('/exec')) {
    throw new Error('Enter your Brick Checker web app URL. It starts with https://script.google.com/macros/ and ends in /exec.');
  }
  u.search = ''; u.hash = '';
  return u;
}

const positive = (v) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null);

/**
 * The Brick Checker price: the highest of the BrickLink 3-month and 6-month sold averages and BrickEconomy's new value.
 * (Formula origin: the Discord bot DasBot's !price, see Consignment/pricing.js.) Whole dollars, or cents for parts.
 */
export function recommendedPrice(avg3, avg6, brickEconomyNew, isPart = false) {
  const figures = [avg3, avg6, brickEconomyNew].map(positive).filter((v) => v !== null);
  if (!figures.length) return null;
  const best = Math.max(...figures);
  return isPart ? Math.round(best * 100) / 100 : Math.round(best);
}

/** Reads a ?lookup= reply. Null when Brick Checker did not find the item. */
export function quoteFrom(o) {
  if (!o || o.found === false) return null;
  const n = o.prices?.bricklink?.new ?? {};
  const type = o.type || 'set';
  const isPart = type === 'part' || type === 'element';
  const count = (v) => (Number.isInteger(v) && v >= 0 ? v : null);
  const q = {
    number: String(o.number ?? ''), name: String(o.name ?? ''), type, isPart,
    avg3: positive(n.avg3), sales3: count(n.sales3), avg6: positive(n.avg6), sales6: count(n.sales6),
    brickEconomyNew: positive(o.prices?.brickeconomy?.newValue), brickOwlNew: positive(o.prices?.brickowl?.newValue), rrp: positive(o.rrp),
  };
  q.price = recommendedPrice(q.avg3, q.avg6, q.brickEconomyNew, isPart);
  return q;
}

export function money(v, isPart = false) {
  if (v === null || v === undefined) return 'No price';
  const d = isPart ? 2 : 0;
  return v.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: d, maximumFractionDigits: d });
}

export function explain(q) {
  const sold = (c) => (c !== null ? `, ${c} sold` : '');
  const f = (v, c = null) => (v === null ? 'none' : money(v, q.isPart) + sold(c));
  return `Highest of BrickLink 3-month ${f(q.avg3, q.sales3)} · 6-month ${f(q.avg6, q.sales6)} · BrickEconomy ${f(q.brickEconomyNew)}`;
}

async function get(url, params, fetchFn) {
  const u = brickCheckerBase(url);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  let r;
  try { r = await fetchFn(u, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }); } catch { throw new Error("Brick Checker couldn't be reached."); }
  if (!r.ok) throw new Error(`Brick Checker returned HTTP ${r.status}.`);
  let o; try { o = await r.json(); } catch { throw new Error("Brick Checker didn't return data. Check the URL and that it's deployed for Anyone."); }
  if (o?.error) {
    if (/sign.?in|signed out|session ended|not allowed|token|different app/i.test(o.error)) throw new BrickCheckerAuthError(String(o.error).slice(0, 200));
    throw new Error(String(o.error).slice(0, 200));
  }
  return o;
}

/** storage has get/set/remove of strings. */
export function createBrickChecker({ storage, fetchFn = (...a) => globalThis.fetch(...a), now = () => Date.now() }) {
  const read = () => { try { return JSON.parse(storage.get(STORE_KEY) ?? 'null') ?? {}; } catch { return {}; } };
  let conf = read();
  const save = () => storage.set(STORE_KEY, JSON.stringify(conf));
  const cache = new Map();

  const state = () => ({ url: conf.url ?? '', email: conf.email ?? '', connected: Boolean(conf.session) && (conf.exp ?? 0) * 1000 > now() });
  const signOut = () => { conf = { url: conf.url }; save(); };

  return {
    state,
    /** From a restored settings backup: the address only. A different address signs out. */
    restoreUrl(url) {
      let clean; try { clean = brickCheckerBase(url).href; } catch { return; }
      if (clean !== conf.url) { conf = { url: clean }; save(); cache.clear(); }
    },
    /** Run only from a Connect click. getIdToken shows Google's button and resolves with a one-time token. */
    async connect(url, getIdToken) {
      const clean = brickCheckerBase(url).href;
      if (clean !== conf.url) { conf = { url: clean }; save(); }
      const c = await get(clean, { config: '1' }, fetchFn);
      if (!c.signIn) throw new Error("This Brick Checker isn't set up for Google sign-in.");
      const o = await get(clean, { session: 'start', id_token: await getIdToken() }, fetchFn);
      if (!o.session) throw new BrickCheckerAuthError("Brick Checker didn't accept this sign-in.");
      conf = { url: clean, session: o.session, email: String(o.email ?? ''), exp: Number(o.exp) || 0 };
      save();
    },
    forget() { signOut(); cache.clear(); },
    async lookup(number, type = 'set') {
      const q = String(number).trim().slice(0, 40);
      if (!q) throw new Error('Enter a set, minifig or part number.');
      const key = `${type}:${q.toLowerCase()}`;
      const hit = cache.get(key);
      if (hit && now() - hit[1] < CACHE_MS) return hit[0];
      if (!state().connected) throw new BrickCheckerAuthError('Connect Brick Checker first.');
      let out;
      try { out = quoteFrom(await get(conf.url, { lookup: q, type, session: conf.session }, fetchFn)); } catch (e) { if (e instanceof BrickCheckerAuthError) signOut(); throw e; }
      cache.set(key, [out, now()]);
      return out;
    },
  };
}

/** Loads Google's sign-in script and shows its button; resolves with a one-time identity token. */
export function renderGoogleButton(host, clientId) {
  return new Promise((resolve, reject) => {
    const ready = () => {
      try {
        globalThis.google.accounts.id.initialize({ client_id: clientId, callback: (r) => (r?.credential ? resolve(r.credential) : reject(new Error('Google sign-in did not finish.'))) });
        host.replaceChildren();
        globalThis.google.accounts.id.renderButton(host, { theme: 'outline', size: 'large', text: 'continue_with' });
      } catch { reject(new Error("Google's sign-in couldn't start.")); }
    };
    if (globalThis.google?.accounts?.id) { ready(); return; }
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = ready;
    s.onerror = () => reject(new Error("Couldn't reach Google. Check your connection."));
    document.head.append(s);
  });
}
