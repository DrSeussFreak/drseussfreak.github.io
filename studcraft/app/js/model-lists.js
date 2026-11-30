// The AI model dropdowns: which listed models are offered, which one Recommended means, and a day-long cache.
// Same rules as ModelLists.kt in the Android and Mac apps.
import { toHex } from './secure-format.js';

export const DAY = 24 * 60 * 60 * 1000;
export const LIST_PATHS = Object.freeze({ gemini: '/v1beta/models?pageSize=1000', claude: '/v1/models?limit=1000', openai: '/v1/models' });
/** Model names older versions filled in by themselves, so a saved copy of one was never a choice. */
export const LEGACY_DEFAULTS = Object.freeze({ gemini: 'gemini-3.8-flash', claude: 'claude-sonnet-5-5', openai: 'gpt-6.2-sol' });

const SAFE = /^[a-zA-Z0-9._:-]{1,80}$/;
const GEMINI_DROP = ['image', 'tts', 'audio', 'live', 'embedding', 'aqa', 'robotics', 'computer-use', 'gemma', '-exp', 'nano-banana', 'transcribe'];
const OPENAI_DROP = ['audio', 'realtime', 'transcribe', 'tts', 'search', 'image', 'embedding', 'moderation', 'instruct'];

/** Whether a listed id belongs in the provider's text-model dropdown. */
export function offered(provider, id) {
  if (typeof id !== 'string' || !SAFE.test(id)) return false;
  if (provider === 'gemini') return id.startsWith('gemini') && !GEMINI_DROP.some((x) => id.includes(x)) && !/(-\d{2}-\d{2}|-\d{3})$/.test(id);
  if (provider === 'claude') return id.startsWith('claude-');
  return /^(gpt-|o\d)/.test(id) && !OPENAI_DROP.some((x) => id.includes(x)) && !/-\d{4}-\d{2}-\d{2}$/.test(id);
}

/** The version numbers in an id, ignoring release dates: claude-sonnet-4-20250514 is version 4. */
export const version = (id) => (id.replace(/\d{8}|\d{4}-\d{2}-\d{2}|-\d{2}-\d{4}/g, '').match(/\d+/g) ?? []).slice(0, 3).map(Number);
export const isPreview = (id) => ['preview', '-exp', 'beta'].some((x) => id.includes(x));

/** Higher version first; at the same version stable before preview, then the shorter name. */
function newestFirst(a, b) {
  const x = version(a); const y = version(b);
  for (let i = 0; i < 3; i++) { const d = (y[i] ?? 0) - (x[i] ?? 0); if (d) return d; }
  return (isPreview(a) - isPreview(b)) || (a.length - b.length) || a.localeCompare(b);
}
const stableFirst = (a, b) => (isPreview(a) - isPreview(b)) || newestFirst(a, b);

/** The provider's list answer, newest first, as {id, label}. Null when it isn't a model list. */
export function parseList(provider, body) {
  let root;
  try { root = JSON.parse(body); } catch { return null; }
  const rows = root?.[provider === 'gemini' ? 'models' : 'data'];
  if (!Array.isArray(rows)) return null;
  const out = new Map();
  for (const row of rows) {
    if (provider === 'gemini' && !row?.supportedGenerationMethods?.includes?.('generateContent')) continue;
    const id = provider === 'gemini' ? String(row?.name ?? '').replace(/^models\//, '') : row?.id;
    if (!offered(provider, id) || out.has(id)) continue;
    const name = provider === 'gemini' ? row.displayName : row.display_name;
    const label = typeof name === 'string' ? name.replace(/[\u0000-\u001f]/g, '').slice(0, 60).trim() : '';
    out.set(id, { id, label: label || id });
  }
  return [...out.values()].sort((a, b) => newestFirst(a.id, b.id));
}

export const title = (m) => (m.label && m.label !== m.id ? `${m.label} (${m.id})` : m.id);

/** The model family the app already uses by default: Gemini Flash, Claude Sonnet, and so on. */
function family(provider, fallback) {
  if (provider === 'gemini') return /^gemini-\d+(\.\d+)?-flash(-preview.*)?$/;
  if (provider === 'claude') return new RegExp(`^claude-(\\d+-){0,2}${fallback.replace(/^claude-/, '').match(/[a-z]+/)?.[0] ?? 'sonnet'}(-\\d+)*(-latest|-preview.*)?$`);
  return new RegExp(`^gpt-\\d+(\\.\\d+)?-${fallback.split('-').pop().replace(/[^a-z0-9]/gi, '')}(-preview.*)?$`);
}

/** Newest stable model of the usual family, else its newest preview. `gone` holds ids that answered "no such model". */
export function recommended(provider, models, fallback, gone = new Set()) {
  const ids = models.map((m) => m.id).filter((id) => !gone.has(id));
  const same = ids.filter((id) => family(provider, fallback).test(id)).sort(stableFirst);
  if (same.length) return same[0];
  if (!gone.has(fallback)) return fallback;
  return ids.sort(stableFirst)[0] ?? fallback;
}

export async function keyHash(key) {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))).slice(0, 8));
}

/**
 * Cached lists plus the picked model per provider. An empty pick means Recommended.
 * `call` is the shared transport (keys never leave it); listing models is free with every provider.
 */
export function createModelCatalog({ call, keys, storage, defaultModel, now = () => Date.now() }) {
  const PREFIX = 'studcraft.models.';
  const cache = new Map();
  const choices = new Map();
  const gone = new Map();
  const running = new Map();
  const listeners = new Set();
  const emit = (provider) => { for (const fn of listeners) fn(provider); };
  for (const p of Object.keys(LIST_PATHS)) {
    gone.set(p, new Set());
    try {
      const c = JSON.parse(storage.get(PREFIX + p));
      if (c && typeof c.hash === 'string' && Number.isFinite(c.at) && Array.isArray(c.models)) {
        cache.set(p, { hash: c.hash, at: c.at, models: c.models.filter((m) => offered(p, m?.id) && typeof m.label === 'string') });
      }
    } catch { /* a damaged cache is fetched again */ }
    const pick = storage.get(`studcraft.model.${p}`);
    choices.set(p, offered(p, pick) ? pick : '');
  }
  const save = (p) => storage.set(PREFIX + p, JSON.stringify(cache.get(p)));
  const saveChoice = (p, id) => { choices.set(p, id); storage.set(`studcraft.model.${p}`, id); };

  const api = {
    onChange(fn) { listeners.add(fn); },
    list: (p) => cache.get(p)?.models ?? [],
    gone: (p) => gone.get(p),
    choice: (p) => choices.get(p) ?? '',
    recommended: (p) => recommended(p, api.list(p), defaultModel(p), gone.get(p)),
    /** The model a request uses right now. */
    model: (p) => api.choice(p) || api.recommended(p),
    choose(p, id) { saveChoice(p, offered(p, id) ? id : ''); emit(p); },
    /** A model the provider says doesn't exist leaves the list until a later refresh offers it again. */
    drop(p, id) {
      gone.get(p).add(id);
      const c = cache.get(p);
      if (c) { c.models = c.models.filter((m) => m.id !== id); save(p); }
      if (api.choice(p) === id) saveChoice(p, '');
      emit(p);
    },
    /**
     * Fetches the list when it is a day old, the key changed, or `force`.
     * A failure keeps the old list and returns why; only the Refresh button shows it. Null means all is well.
     */
    refresh(p, force = false) {
      const key = keys.get(p);
      if (!key) return Promise.resolve('Add a key first');
      const slot = `${p}\n${key}`;
      if (running.has(slot)) return running.get(slot);
      const job = (async () => {
        const hash = await keyHash(key);
        const c = cache.get(p);
        const unpickUnlisted = (listed) => { if (api.choice(p) && !listed.some((m) => m.id === api.choice(p))) { saveChoice(p, ''); emit(p); } };
        if (!force && c && c.hash === hash && now() - c.at >= 0 && now() - c.at < DAY) { unpickUnlisted(c.models); return null; }
        let res;
        try { res = await call(p, LIST_PATHS[p], { timeout: 15_000 }); } catch (e) { return e.message || "Couldn't refresh the list."; }
        if (keys.get(p) !== key) return null;
        if (!res.ok) return `Couldn't refresh the list (HTTP ${res.code})`;
        const models = parseList(p, res.text);
        if (!models?.length) return "Couldn't read the model list";
        gone.get(p).clear();
        cache.set(p, { hash, at: now(), models });
        save(p);
        unpickUnlisted(models);
        emit(p);
        return null;
      })().finally(() => running.delete(slot));
      running.set(slot, job);
      return job;
    },
    refreshAll: () => Promise.all(Object.keys(LIST_PATHS).filter((p) => keys.get(p)).map((p) => api.refresh(p))),
  };
  return api;
}
