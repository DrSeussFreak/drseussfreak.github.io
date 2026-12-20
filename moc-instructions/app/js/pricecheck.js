// Your Brick Checker web app (Google Apps Script): live BrickLink sold prices per part and color.
// Same calls as BrickVault's tracker client. Sign-in is a one-time Google identity token for the app's
// own Google client, traded for a 30-day session; the tracker decides who may use it.

const STORE_KEY = 'moc.priceChecker';
const CACHE_KEY = 'moc.priceCache'; // 2: prices picked by the highest-of-BL3/BL6/BE rule
const CACHE_MS = 24 * 60 * 60 * 1000;

export class TrackerAuthError extends Error {}

export function trackerBase(url) {
  let u; try { u = new URL(String(url).trim()); } catch { u = null; }
  if (!u || u.protocol !== 'https:' || u.hostname !== 'script.google.com' || !u.pathname.includes('/macros/') || !u.pathname.endsWith('/exec')) {
    throw new Error('Enter your Brick Checker web app URL. It starts with https://script.google.com/macros/ and ends in /exec.');
  }
  u.search = ''; u.hash = '';
  return u;
}

async function trackerGet(url, params, fetchFn = globalThis.fetch) {
  const u = trackerBase(url);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  let r;
  try { r = await fetchFn(u, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }); } catch { throw new Error("Brick Checker couldn't be reached."); }
  if (!r.ok) throw new Error(`Brick Checker returned HTTP ${r.status}.`);
  let o; try { o = await r.json(); } catch { throw new Error("Brick Checker didn't return data. Check the URL and that it's deployed for Anyone."); }
  if (o?.error) {
    if (/sign.?in|signed out|session ended|not allowed|token|different app/i.test(o.error)) throw new TrackerAuthError(String(o.error).slice(0, 200));
    throw new Error(String(o.error).slice(0, 200));
  }
  return o;
}

/** Shown wherever live prices are: how each part's price was picked. */
export const PRICE_SOURCE = 'Brick Checker: highest of BL3, BL6, BE';

// A figure a single part could really sell for. Over $100 for one brick means the lookup misfired
// (a set or lot price); dropping it lets the built-in estimate stand instead of inflating the total.
function partFigure(v) {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? parseFloat(v.replace(/[$,\s]/g, '')) : NaN;
  return Number.isFinite(n) && n > 0 && n < 100 ? n : null;
}

/**
 * Unit price in USD, the same rule as the DasBot Discord bot's !price (copied for Brick Checker):
 * the highest of BrickLink 3-month sold (avg3), BrickLink 6-month sold (avg6) and BrickEconomy new value.
 * Only when none of those exist (older Brick Checker versions) is BrickLink's own guide average (qtyAvg6) used.
 */
export function unitPrice(result) {
  const p = result?.prices;
  const n = p?.bricklink?.new;
  const recent = [n?.avg3, n?.avg6, p?.brickeconomy?.newValue].map(partFigure).filter((v) => v !== null);
  if (recent.length) return Math.max(...recent);
  return partFigure(n?.qtyAvg6);
}

export function createPriceChecker({ storage, fetchFn = (...a) => globalThis.fetch(...a), now = () => Date.now() }) {
  const read = (k) => { try { return JSON.parse(storage.getItem(k) ?? 'null'); } catch { return null; } };
  const write = (k, v) => { try { storage.setItem(k, JSON.stringify(v)); } catch { /* fine */ } };
  let conf = read(STORE_KEY) ?? {};
  let cache = read(CACHE_KEY) ?? {};

  const state = () => ({
    url: conf.url ?? '',
    email: conf.email ?? '',
    connected: Boolean(conf.session) && (conf.exp ?? 0) * 1000 > now(),
  });

  return {
    state,
    setUrl(url) { trackerBase(url); conf = { url: String(url).trim() }; write(STORE_KEY, conf); },
    async config() { return trackerGet(conf.url, { config: '1' }, fetchFn); },
    async signIn(idToken) {
      const o = await trackerGet(conf.url, { session: 'start', id_token: idToken }, fetchFn);
      if (!o.session) throw new TrackerAuthError("Brick Checker didn't accept this sign-in.");
      conf = { ...conf, session: o.session, email: String(o.email ?? ''), exp: Number(o.exp) || 0 };
      write(STORE_KEY, conf);
    },
    forget() { conf = { url: conf.url }; cache = {}; write(STORE_KEY, conf); write(CACHE_KEY, cache); },
    /** Prices for "part:color" keys, four at a time. Cached for a day. Returns { prices, failed }. */
    async prices(keys, onProgress = () => {}) {
      if (!state().connected) throw new TrackerAuthError('Connect Brick Checker in Settings first.');
      const prices = {}; const failed = []; const todo = [];
      for (const k of keys) {
        const hit = cache[k];
        if (hit && now() - hit[1] < CACHE_MS) { if (hit[0] > 0) prices[k] = hit[0]; else failed.push(k); } else todo.push(k);
      }
      let done = keys.length - todo.length;
      onProgress(done, keys.length);
      let authError = null;
      const worker = async () => {
        while (todo.length && !authError) {
          const k = todo.shift();
          const [part, color] = k.split(':');
          try {
            const r = await trackerGet(conf.url, { lookup: part, type: 'part', color, session: conf.session }, fetchFn);
            const p = r.found === false ? null : unitPrice(r);
            cache[k] = [p ?? 0, now()];
            if (p) prices[k] = p; else failed.push(k);
          } catch (e) {
            if (e instanceof TrackerAuthError) authError = e; else failed.push(k);
          }
          onProgress(++done, keys.length);
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      write(CACHE_KEY, cache);
      if (authError) { conf = { url: conf.url }; write(STORE_KEY, conf); throw authError; }
      return { prices, failed };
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

/** The Brick Checker deployment used by default; it can be changed in Settings. */
export const DEFAULT_TRACKER_URL = 'https://script.google.com/macros/s/AKfycbyjF-O3A2y1jhYslO3JpnUkoyZgah84iUhFxwFSUZYiXQf1zau7gdfMAJLM-JsznMD1/exec';
/** Google sign-in web client (shared with CBS Instructions), on Brick Checker's EXTRA_CLIENT_IDS list. */
export const WEB_CLIENT_ID = '797910032478-74bin7q0kbtotlmdjtg90egfhbo3mhpb.apps.googleusercontent.com';
