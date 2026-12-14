// The AI model dropdowns: which listed models are offered, which one Recommended means, and a day-long cache.
// Same rules as the Mac app's ModelLists.swift.

export const DAY = 24 * 60 * 60 * 1000;
export const PROVIDERS = ['gemini', 'openai', 'claude'];
const DEFAULTS = { gemini: 'gemini-3.8-flash', openai: 'gpt-6.2-sol', claude: 'claude-sonnet-5-5' };

const SAFE = /^[a-zA-Z0-9._:-]{1,80}$/;
const GEMINI_DROP = ['image', 'tts', 'audio', 'live', 'embedding', 'aqa', 'robotics', 'computer-use', 'gemma', '-exp', 'nano-banana', 'transcribe'];
const OPENAI_DROP = ['audio', 'realtime', 'transcribe', 'tts', 'search', 'image', 'embedding', 'moderation', 'instruct'];

/** Whether a listed id belongs in the provider's text-model dropdown. */
export function offered(p, id) {
  if (typeof id !== 'string' || !SAFE.test(id)) return false;
  if (p === 'gemini') return id.startsWith('gemini') && !GEMINI_DROP.some((x) => id.includes(x)) && !/(-\d{2}-\d{2}|-\d{3})$/.test(id);
  if (p === 'openai') return /^(gpt-|o\d)/.test(id) && !OPENAI_DROP.some((x) => id.includes(x)) && !/-\d{4}-\d{2}-\d{2}$/.test(id);
  return id.startsWith('claude-');
}

/** The version numbers in an id, ignoring release dates: claude-sonnet-4-20250514 is version 4. */
export const version = (id) => (id.replace(/\d{8}|\d{4}-\d{2}-\d{2}|-\d{2}-\d{4}/g, '').match(/\d+/g) ?? []).slice(0, 3).map(Number);
export const isPreview = (id) => ['preview', '-exp', 'beta'].some((x) => id.includes(x));

/** Higher version first; at the same version stable before preview, then the shorter name. */
function newestFirst(a, b) {
  const x = version(a), y = version(b);
  for (let i = 0; i < 3; i++) { const d = (y[i] ?? 0) - (x[i] ?? 0); if (d) return d; }
  return (isPreview(a) - isPreview(b)) || (a.length - b.length) || a.localeCompare(b);
}
const stableFirst = (a, b) => (isPreview(a) - isPreview(b)) || newestFirst(a, b);

/** The provider's list answer, newest first, as {id, label}. Null when it isn't a model list. */
export function parseList(p, root) {
  const rows = root?.[p === 'gemini' ? 'models' : 'data'];
  if (!Array.isArray(rows)) return null;
  const out = new Map();
  for (const row of rows) {
    if (p === 'gemini' && !row?.supportedGenerationMethods?.includes?.('generateContent')) continue;
    const id = p === 'gemini' ? String(row?.name ?? '').replace(/^models\//, '') : row?.id;
    if (!offered(p, id) || out.has(id)) continue;
    const name = p === 'gemini' ? row.displayName : row.display_name;
    const label = typeof name === 'string' ? name.slice(0, 60).trim() : '';
    out.set(id, { id, label: label || id });
  }
  return [...out.values()].sort((a, b) => newestFirst(a.id, b.id));
}

export const title = (m) => (m.label && m.label !== m.id ? `${m.label} (${m.id})` : m.id);

/** Newest stable model of the usual family (Flash, Sonnet), else its newest preview. `gone` holds ids that answered "no such model". */
export function recommended(p, models, gone = new Set()) {
  const ids = models.map((m) => m.id).filter((id) => !gone.has(id));
  const family = { gemini: /^gemini-\d+(\.\d+)?-flash(-preview.*)?$/, openai: /^gpt-\d+(\.\d+)?-sol(-preview.*)?$/, claude: /^claude-(\d+-){0,2}sonnet(-\d+)*(-latest|-preview.*)?$/ }[p];
  const same = ids.filter((id) => family.test(id)).sort(stableFirst);
  if (same.length) return same[0];
  if (!gone.has(DEFAULTS[p])) return DEFAULTS[p];
  return ids.sort(stableFirst)[0] ?? DEFAULTS[p];
}

async function keyHash(key) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key)));
  return [...d.slice(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Cached lists plus the picked model per provider. An empty pick means Recommended. */
export function createModelCatalog({ storage = localStorage, fetcher = (u, o) => fetch(u, o), now = () => Date.now() } = {}) {
  const gone = Object.fromEntries(PROVIDERS.map((p) => [p, new Set()]));
  const listeners = new Set();
  const emit = (p) => { for (const fn of listeners) fn(p); };
  const keyOf = (p) => storage.getItem(`ai.${p}`) || '';
  const cached = (p) => {
    try {
      const c = JSON.parse(storage.getItem(`ai.models.${p}`));
      return c && Array.isArray(c.models) ? { ...c, models: c.models.filter((m) => offered(p, m?.id)) } : null;
    } catch { return null; }
  };
  const save = (p, c) => { try { storage.setItem(`ai.models.${p}`, JSON.stringify(c)); } catch { /* storage full: fetched again next time */ } };
  const pick = (p, id) => storage.setItem(`ai.${p}Pick`, id);

  // keep a model the user typed; the old default was filled in by itself, so it was never a choice
  for (const p of PROVIDERS) {
    const old = storage.getItem(`ai.${p}Model`);
    if (old === null) continue;
    const id = old.trim();
    if (storage.getItem(`ai.${p}Pick`) === null && id !== DEFAULTS[p] && offered(p, id)) pick(p, id);
    storage.removeItem(`ai.${p}Model`);
  }

  const api = {
    onChange(fn) { listeners.add(fn); },
    key: keyOf,
    list: (p) => cached(p)?.models ?? [],
    choice(p) { const v = storage.getItem(`ai.${p}Pick`); return offered(p, v) ? v : ''; },
    recommended: (p) => recommended(p, api.list(p), gone[p]),
    /** The model a request uses right now. */
    model: (p) => api.choice(p) || api.recommended(p),
    choose(p, id) { pick(p, offered(p, id) ? id : ''); emit(p); },
    /** A model the provider says doesn't exist leaves the list until a later refresh offers it again. */
    drop(p, id) {
      gone[p].add(id);
      const c = cached(p);
      if (c) save(p, { ...c, models: c.models.filter((m) => m.id !== id) });
      if (api.choice(p) === id) pick(p, '');
      emit(p);
    },
    /**
     * Fetches the list when it is a day old, the key changed, or `force`. Listing models is free.
     * A failure keeps the old list and returns why; only the Refresh button shows it. Null means all is well.
     */
    async refresh(p, force = false) {
      const key = keyOf(p);
      if (!key) return 'Add a key first';
      try {
        const hash = await keyHash(key);
        const c = cached(p);
        if (!force && c && c.hash === hash && now() - c.at >= 0 && now() - c.at < DAY) return null;
        const url = { gemini: 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000', openai: 'https://api.openai.com/v1/models', claude: 'https://api.anthropic.com/v1/models?limit=1000' }[p];
        const headers = { gemini: { 'x-goog-api-key': key }, openai: { authorization: 'Bearer ' + key }, claude: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } }[p];
        const r = await fetcher(url, { headers, signal: AbortSignal.timeout(15000) });
        if (!r.ok) return `Couldn't refresh the list (HTTP ${r.status})`;
        const models = parseList(p, await r.json());
        if (!models?.length) return "Couldn't read the model list";
        if (keyOf(p) !== key) return null; // the key changed while we waited
        gone[p].clear();
        save(p, { hash, at: now(), models });
        if (api.choice(p) && !models.some((m) => m.id === api.choice(p))) pick(p, '');
        emit(p);
        return null;
      } catch (e) { return "Couldn't refresh the list: " + e.message; }
    },
    refreshStale: () => Promise.all(PROVIDERS.filter((p) => keyOf(p)).map((p) => api.refresh(p))),
  };
  return api;
}
