// One encrypted file shared by every device (securesync/SharedSync.kt). Change both together.
// Each sync reads the file, merges against the last agreed copy, checks Drive hasn't moved, then writes.
// A file it can't read is never written or trashed.
import {
  IV_BYTES, MAX_SHARED_BYTES, TAG_BYTES, SecureError, buildProjectParts, conflictProjectId, deriveKeys, fromB64, isId, parseBody,
  parseKeyring, randomId, readJson, toB64, unwrapRoot, validateMeta, wrapRoot,
} from './secure-format.js?v=972fd9518c';
import { cleanAi } from './device-keys.js?v=972fd9518c';

export const SHARED_FILE = 'brickcraft-data.enc';
export const SHARED_FORMAT = 'brickcraft-shared';
export const SHARED_VERSION = 1;
export const MAX_ATTEMPTS = 6;
export const MAX_TOMBSTONES = 2000;
/** Earlier saves kept for each project, when the sync file has room. */
export const MAX_ITERATIONS = 10;
export const RECOVERY_LENGTH = 25;
export const RECOVERY_ALPHABET = 'ABCDEFGHJKMNPQRSTVWXYZ0123456789';
const ENVELOPE_OVERHEAD = 4096;
const enc = new TextEncoder();
const utf8 = (s) => enc.encode(s);
const bad = () => new SecureError('INVALID', "This isn't a readable BrickCraft sync file.");
const locked = () => new SecureError('LOCKED', 'Unlock encrypted storage first.');
const noFile = () => new SecureError('NOT_FOUND', 'The shared sync file is missing from Google Drive.');
const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const tagOf = (f) => f.version ?? f.headRevisionId ?? f.modifiedTime;
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

export const emptyState = () => ({ entries: new Map(), tombstones: new Map(), imported: new Set(), history: new Map(), prefs: null });

/** Iterations keep their photos: a 3D model can't be rebuilt without them. Identical photos are stored once (see encodeState). */
export const stripped = (e) => e;

/** Newest first, one per version, never the current one, at most MAX_ITERATIONS. */
export function iterations(candidates, current) {
  const seen = new Set();
  return candidates.filter((e) => e.meta.version !== current && !seen.has(e.meta.version) && seen.add(e.meta.version))
    .sort((a, b) => b.meta.updatedAt - a.meta.updatedAt || (a.meta.version < b.meta.version ? 1 : a.meta.version > b.meta.version ? -1 : 0))
    .slice(0, MAX_ITERATIONS).map(stripped);
}
const historyKey = (h) => JSON.stringify([...(h ?? new Map()).entries()].filter(([, l]) => l.length).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, l]) => [id, l.map((e) => e.meta.version)]));

export function newRecoveryCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(RECOVERY_LENGTH));
  const chars = Array.from(bytes, (b) => RECOVERY_ALPHABET[b & 31]);
  const groups = [];
  for (let i = 0; i < chars.length; i += 5) groups.push(chars.slice(i, i + 5).join(''));
  return groups.join('-');
}
export const normalizeRecovery = (text) => Array.from(String(text ?? '').toUpperCase()).filter((c) => RECOVERY_ALPHABET.includes(c)).join('');

export const copyTitle = (title) => `${Array.from(title).slice(0, 83).join('')} (conflict copy)`;

function asCopy(entry, id) {
  const title = copyTitle(entry.snapshot.title);
  return { meta: { ...entry.meta, project: id, title }, snapshot: { ...entry.snapshot, project: id, title } };
}
const newer = (a, b) => a.meta.updatedAt > b.meta.updatedAt || (a.meta.updatedAt === b.meta.updatedAt && a.meta.version > b.meta.version);

export function sameState(a, b) {
  if (a.entries.size !== b.entries.size || a.tombstones.size !== b.tombstones.size || a.imported.size !== b.imported.size) return false;
  for (const [id, e] of a.entries) if (b.entries.get(id)?.meta.version !== e.meta.version) return false;
  for (const [id, t] of a.tombstones) { const o = b.tombstones.get(id); if (!o || o.version !== t.version || o.at !== t.at) return false; }
  for (const v of a.imported) if (!b.imported.has(v)) return false;
  return historyKey(a.history) === historyKey(b.history) && (a.prefs?.updatedAt ?? 0) === (b.prefs?.updatedAt ?? 0);
}

/** AI settings travel as one record; the newer save wins. */
const newerPrefs = (a, b) => ((b?.updatedAt ?? 0) > (a?.updatedAt ?? 0) ? b : a) ?? null;

/** Three-way merge by project. It never drops an edit: edits beat deletes, and two different edits both survive. */
export async function mergeStates(base, local, remote, copyId) {
  const out = new Map(); const tombs = new Map(); const losers = []; const conflicted = new Set(); const superseded = new Map();
  const supersede = (id, e) => { if (!superseded.has(id)) superseded.set(id, []); superseded.get(id).push(e); };
  const ids = [...new Set([...local.entries.keys(), ...remote.entries.keys(), ...local.tombstones.keys(), ...remote.tombstones.keys()])].sort();
  const single = (id, entry, deleted, baseVersion) => {
    if (deleted && (deleted.version === entry.meta.version || baseVersion === entry.meta.version)) tombs.set(id, deleted);
    else out.set(id, entry);
  };
  for (const id of ids) {
    const baseVersion = base?.entries.get(id)?.meta.version;
    const l = local.entries.get(id); const r = remote.entries.get(id);
    if (l && r) {
      if (l.meta.version === r.meta.version) out.set(id, l);
      else if (baseVersion === l.meta.version) { out.set(id, r); supersede(id, l); }
      else if (baseVersion === r.meta.version) { out.set(id, l); supersede(id, r); }
      else {
        const [winner, loser] = newer(l, r) ? [l, r] : [r, l];
        out.set(id, winner); losers.push(loser); conflicted.add(id);
      }
    } else if (l) single(id, l, remote.tombstones.get(id), baseVersion);
    else if (r) single(id, r, local.tombstones.get(id), baseVersion);
    else {
      const a = local.tombstones.get(id); const b = remote.tombstones.get(id);
      tombs.set(id, a && b ? (a.at >= b.at ? a : b) : a ?? b);
    }
  }
  for (const loser of losers) {
    const id = await copyId(loser.meta.project, loser.meta.version);
    if (out.has(id) || tombs.get(id)?.version === loser.meta.version) continue;
    out.set(id, asCopy(loser, id));
    tombs.delete(id);
  }
  const kept = [...tombs.values()].sort((a, b) => b.at - a.at).slice(0, MAX_TOMBSTONES);
  const history = new Map();
  for (const [id, entry] of out) {
    const all = [...(local.history?.get(id) ?? []), ...(remote.history?.get(id) ?? []), ...(superseded.get(id) ?? [])];
    const list = iterations(all, entry.meta.version);
    if (list.length) history.set(id, list);
  }
  return { state: { entries: out, tombstones: new Map(kept.map((t) => [t.project, t])), imported: new Set([...local.imported, ...remote.imported]), history, prefs: newerPrefs(local.prefs, remote.prefs) }, conflicted };
}

function projectsOf(state) {
  return [...state.entries.values()].map(({ meta, snapshot: s }) => ({ project: meta.project, title: meta.title, updatedAt: meta.updatedAt, sides: meta.sides, pieces: meta.pieces, heads: [meta.version],
    versions: [meta, ...(state.history?.get(meta.project) ?? []).map((e) => e.meta)], stats: s.stats, hasLayout: meta.hasImages })).sort((a, b) => b.updatedAt - a.updatedAt);
}

const snapshotOf = (meta, b) => ({ project: meta.project, title: meta.title, notes: b.notes, settings: b.settings, views: b.views, stats: b.stats });

export function entryOf(snapshot, version, updatedAt, device) {
  const { meta, body } = buildProjectParts(snapshot, { project: snapshot.project, version, parents: [], updatedAt, device });
  const clean = validateMeta(meta);
  return { meta: clean, snapshot: snapshotOf(clean, parseBody(body, clean)) };
}

const rowOf = ({ meta, snapshot: s }) => ({
  meta: { v: 1, project: meta.project, version: meta.version, parents: [], title: meta.title, updatedAt: meta.updatedAt, device: meta.device, sides: meta.sides, pieces: meta.pieces, hasImages: meta.hasImages },
  body: { v: 1, notes: s.notes, settings: s.settings, views: s.views, stats: s.stats },
});

/** About how many bytes one iteration adds, counting each photo once (photos are shared between iterations). */
export const rowSize = (e) => utf8(JSON.stringify(rowOf(e))).length + 1;

function entryOfRow(row) {
  if (!isObject(row)) throw bad();
  const meta = validateMeta(row.meta);
  return { meta, snapshot: snapshotOf(meta, parseBody(utf8(JSON.stringify(row.body)), meta)) };
}

/** Replaces each photo with an index into one shared table, so a photo used by many saves is stored once. */
function packImages(rows, table, index) {
  return rows.map((r) => ({ ...r, body: { ...r.body, views: r.body.views.map((v) => {
    if (!v.image) return v;
    let i = index.get(v.image.data);
    if (i === undefined) { i = table.length; table.push(v.image.data); index.set(v.image.data, i); }
    return { ...v, image: { mime: v.image.mime, ref: i } };
  }) } }));
}

function unpackImages(row, table) {
  if (!isObject(row) || !isObject(row.body) || !Array.isArray(row.body.views)) throw bad();
  return { ...row, body: { ...row.body, views: row.body.views.map((v) => {
    if (!isObject(v) || !isObject(v.image)) return v;
    if (!Number.isInteger(v.image.ref) || v.image.ref < 0 || v.image.ref >= table.length) throw bad();
    return { ...v, image: { mime: v.image.mime, data: table[v.image.ref] } };
  }) } };
}

export function encodeState(state) {
  const table = []; const index = new Map();
  const projects = packImages([...state.entries.values()].sort((a, b) => (a.meta.project < b.meta.project ? -1 : 1)).map(rowOf), table, index);
  const tombstones = [...state.tombstones.values()].sort((a, b) => (a.project < b.project ? -1 : 1)).map(({ project, version, at }) => ({ project, version, at }));
  const history = [...(state.history ?? new Map()).entries()].filter(([, l]) => l.length).sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([project, list]) => ({ project, iterations: packImages(list.map(rowOf), table, index) }));
  return utf8(JSON.stringify({ v: 1, projects, tombstones, imported: [...state.imported].sort(), history, images: table, ...(state.prefs ? { prefs: state.prefs } : {}) }));
}

export function decodeState(bytes) {
  const root = readJson(bytes);
  if (!Number.isInteger(root.v)) throw bad();
  if (root.v > 1) throw new SecureError('UNSUPPORTED_VERSION', 'This sync file was made by a newer version of BrickCraft. Update the app.');
  if (root.v !== 1 || !Array.isArray(root.projects) || !Array.isArray(root.tombstones) || !Array.isArray(root.imported)) throw bad();
  const table = root.images ?? [];
  if (!Array.isArray(table) || table.some((t) => typeof t !== 'string')) throw bad();
  const entries = new Map();
  for (const row of root.projects) {
    const e = entryOfRow(unpackImages(row, table));
    if (entries.has(e.meta.project)) throw bad();
    entries.set(e.meta.project, e);
  }
  const tombstones = new Map();
  for (const t of root.tombstones) {
    if (!isObject(t) || !isId(t.project) || !isId(t.version) || !Number.isInteger(t.at) || t.at < 0 || t.at > 8.64e15) throw bad();
    tombstones.set(t.project, { project: t.project, version: t.version, at: t.at });
  }
  if (root.imported.some((v) => !isId(v))) throw bad();
  // Files written before iterations were kept have no history.
  const history = new Map();
  if (root.history !== undefined && root.history !== null) {
    if (!Array.isArray(root.history)) throw bad();
    for (const h of root.history) {
      if (!isObject(h) || !isId(h.project) || !Array.isArray(h.iterations) || history.has(h.project)) throw bad();
      if (!entries.has(h.project)) continue;
      const list = h.iterations.map((r) => entryOfRow(unpackImages(r, table)));
      if (list.some((e) => e.meta.project !== h.project)) throw bad();
      history.set(h.project, iterations(list, entries.get(h.project).meta.version));
    }
  }
  return { entries, tombstones, imported: new Set(root.imported), history, prefs: root.prefs === undefined || root.prefs === null ? null : cleanAi(root.prefs) };
}

export function parseEnvelope(bytes, maxBytes = MAX_SHARED_BYTES) {
  if (bytes.length > maxBytes) throw new SecureError('TOO_LARGE', 'The sync file is too large to open.');
  const r = readJson(bytes);
  if (r.format !== SHARED_FORMAT || !Number.isInteger(r.version)) throw bad();
  if (r.version !== SHARED_VERSION) throw new SecureError('UNSUPPORTED_VERSION', 'This sync file was made by a newer version of BrickCraft. Update the app.');
  if (!isId(r.keyId) || typeof r.passphrase !== 'string' || typeof r.recovery !== 'string') throw bad();
  const iv = fromB64(r.iv); const data = fromB64(r.data);
  if (!iv || !data || iv.length !== IV_BYTES || data.length < TAG_BYTES) throw bad();
  return { keyId: r.keyId, passphrase: r.passphrase, recovery: r.recovery, iv, data };
}

export const encodeEnvelope = (e) => utf8(JSON.stringify({ format: SHARED_FORMAT, version: SHARED_VERSION, keyId: e.keyId, passphrase: e.passphrase, recovery: e.recovery, iv: toB64(e.iv), data: toB64(e.data) }));

const fileAad = (keyId) => utf8(`${SHARED_FORMAT}\n${SHARED_VERSION}\n${keyId}`);
const localAad = (keyId, slot) => utf8(`brickcraft-shared-local\n1\n${keyId}\n${slot}`);

async function encrypt(key, iv, aad, plain) {
  return new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, tagLength: 128, additionalData: aad }, key, plain));
}
async function decrypt(key, iv, aad, sealed) {
  try {
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv, tagLength: 128, additionalData: aad }, key, sealed));
  } catch { throw new SecureError('TAMPERED', 'The sync file was changed or uses a different key.'); }
}

export async function sealEnvelope(keys, envelope, state) {
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  return encodeEnvelope({ ...envelope, keyId: keys.keyId, iv, data: await encrypt(keys.content, iv, fileAad(keys.keyId), encodeState(state)) });
}
export async function openEnvelope(keys, envelope) {
  return decodeState(await decrypt(keys.content, envelope.iv, fileAad(keys.keyId), envelope.data));
}

/** Tries the passphrase slot, then the recovery slot. The caller wipes the returned root. */
export async function unwrapEnvelope(envelope, secret) {
  try {
    return await unwrapRoot(utf8(envelope.passphrase), secret);
  } catch (e) { if (e.reason !== 'WRONG_PASSPHRASE') throw e; }
  const code = normalizeRecovery(secret);
  const wrong = () => new SecureError('WRONG_PASSPHRASE', 'Wrong passphrase or recovery code.');
  if (code.length !== RECOVERY_LENGTH) throw wrong();
  try {
    return await unwrapRoot(utf8(envelope.recovery), code);
  } catch (e) { if (e.reason === 'WRONG_PASSPHRASE') throw wrong(); throw e; }
}

export const sameContent = (a, b) => JSON.stringify([a.title, a.notes ?? '', a.settings, a.views, a.stats ?? null]) === JSON.stringify([b.title, b.notes ?? '', b.settings, b.views, b.stats ?? null]);

export class SharedSync {
  #keys = null; #chain = Promise.resolve(); #redirects = new Map(); #conflicts = new Set();

  constructor({ drive, kv, now = () => Date.now(), device = 'web', maxBytes = MAX_SHARED_BYTES, retryMs = 250 }) {
    Object.assign(this, { drive, kv, now, device, maxBytes, retryMs });
    this.unreadableFiles = 0;
  }

  get unlocked() { return this.#keys !== null; }

  #locked(task) {
    const run = this.#chain.then(task, task);
    this.#chain = run.catch(() => {});
    return run;
  }

  #tooLarge() {
    return new SecureError('TOO_LARGE', `Your encrypted sync file is full (${Math.floor(this.maxBytes / (1024 * 1024))} MB). This save stays on this device. Remove saved source images or delete a project, then try again.`);
  }

  async restoreCachedKey() {
    const cached = await this.kv.get('sharedKey');
    if (cached?.content && cached?.names && isId(cached.keyId)) this.#keys = cached;
    return this.unlocked;
  }

  async #remember(keys) {
    const previous = await this.kv.get('shared-keyid');
    this.#keys = keys;
    await this.kv.set('sharedKey', keys);
    if (previous !== keys.keyId) {
      await this.kv.del('shared-base'); await this.kv.del('shared-local'); await this.kv.del('shared-seen');
      await this.kv.set('shared-keyid', keys.keyId);
    }
  }

  async lock() {
    this.#keys = null;
    await this.kv.del('sharedKey');
  }

  async #load(slot) {
    if (!this.#keys) return null;
    const row = await this.kv.get(slot);
    if (!row?.iv || !row?.data) return null;
    try { return decodeState(await decrypt(this.#keys.content, row.iv, localAad(this.#keys.keyId, slot), row.data)); } catch (e) { if (e instanceof SecureError) return null; throw e; }
  }

  async #store(slot, state) {
    const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
    await this.kv.set(slot, { iv, data: await encrypt(this.#keys.content, iv, localAad(this.#keys.keyId, slot), encodeState(state)) });
  }

  #fits(plain) { return Math.floor((plain + TAG_BYTES) * 4 / 3) + ENVELOPE_OVERHEAD <= this.maxBytes; }

  #checkSize(state) {
    if (!this.#fits(encodeState(state).length)) throw this.#tooLarge();
  }

  /** Drops the oldest earlier iterations until the file fits. Current saves are never dropped. */
  #fit(state) {
    let plain = encodeState(state).length;
    const history = state.history ?? new Map();
    if (this.#fits(plain) || !history.size) return state;
    const drop = new Set();
    for (const e of [...history.values()].flat().sort((a, b) => a.meta.updatedAt - b.meta.updatedAt)) {
      if (this.#fits(plain)) break;
      plain -= rowSize(e);
      drop.add(e.meta.version);
    }
    const next = new Map();
    for (const [id, l] of history) { const kept = l.filter((e) => !drop.has(e.meta.version)); if (kept.length) next.set(id, kept); }
    return { ...state, history: next };
  }

  /** Creates the one shared file and returns the recovery code, which is never stored. */
  setup(passphrase) {
    return this.#locked(async () => {
      if ((await this.drive.findAll(SHARED_FILE)).length) throw new SecureError('EXISTS', 'A shared sync file already exists. Enter its passphrase to join it.');
      const carried = (await this.#load('shared-local')) ?? emptyState();
      const root = crypto.getRandomValues(new Uint8Array(32));
      try {
        const keys = await deriveKeys(root);
        const code = newRecoveryCode();
        const text = new TextDecoder();
        const envelope = { keyId: keys.keyId, passphrase: text.decode(await wrapRoot(root, keys.keyId, passphrase, 1)), recovery: text.decode(await wrapRoot(root, keys.keyId, normalizeRecovery(code), 1)) };
        const bytes = await sealEnvelope(keys, envelope, carried);
        if (bytes.length > this.maxBytes) throw this.#tooLarge();
        await this.drive.createVault(SHARED_FILE, bytes);
        await this.#remember(keys);
        await this.#store('shared-local', carried);
        await this.#store('shared-base', carried);
        return code;
      } finally { root.fill(0); }
    });
  }

  /** One-time join with the passphrase or recovery code. A wrong secret changes nothing. */
  join(secret) {
    return this.#locked(async () => {
      const files = [...await this.drive.findAll(SHARED_FILE)].sort(byId);
      if (!files.length) throw noFile();
      let failure = null;
      for (const file of files) {
        let envelope;
        try { envelope = parseEnvelope(await this.drive.read(file.id, { maxBytes: this.maxBytes }), this.maxBytes); } catch (e) { if (!(e instanceof SecureError)) throw e; failure ??= e; continue; }
        let opened;
        try { opened = await unwrapEnvelope(envelope, secret); } catch (e) { if (!(e instanceof SecureError)) throw e; failure = e; continue; }
        try {
          await openEnvelope(opened.keys, envelope);
          await this.#remember(opened.keys);
        } finally { opened.root.fill(0); }
        await this.#sync();
        return;
      }
      throw failure ?? noFile();
    });
  }

  /** The automatic path. It never creates the file and never prompts. */
  autoSync() {
    return this.#locked(async () => {
      if (!(await this.drive.findAll(SHARED_FILE)).length) {
        // A joined device never offers a new passphrase, because that would split its data from the other devices.
        if (this.#keys) throw noFile();
        return 'needs-setup';
      }
      if (!this.#keys) return 'needs-join';
      try { await this.#sync(); return 'synced'; } catch (e) { if (e.reason === 'KEY_MISMATCH') return 'needs-join'; throw e; }
    });
  }

  syncNow() { return this.#locked(() => this.#sync()); }

  async #readAll(files) {
    const readable = []; let otherKey = false;
    for (const file of files) {
      const bytes = await this.drive.read(file.id, { maxBytes: this.maxBytes });
      try {
        const envelope = parseEnvelope(bytes, this.maxBytes);
        if (envelope.keyId !== this.#keys.keyId) { otherKey = true; continue; }
        readable.push({ file, envelope, state: await openEnvelope(this.#keys, envelope) });
      } catch (e) {
        if (!(e instanceof SecureError) || e.reason === 'UNSUPPORTED_VERSION') throw e;
      }
    }
    return { readable, otherKey };
  }

  async #sync() {
    if (!this.#keys) throw locked();
    const keys = this.#keys;
    const copyId = (project, version) => conflictProjectId(keys, project, version);
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      if (attempt) await new Promise((r) => setTimeout(r, this.retryMs * attempt));
      const files = [...await this.drive.findAll(SHARED_FILE)].sort(byId);
      if (!files.length) throw noFile();
      const { readable, otherKey } = await this.#readAll(files);
      this.unreadableFiles = files.length - readable.length;
      const target = readable[0];
      if (!target) {
        if (otherKey) throw new SecureError('KEY_MISMATCH', "This device's key doesn't match the sync file. Enter its passphrase to join it.");
        throw new SecureError('TAMPERED', "The sync file in Google Drive can't be read, so it was left alone.");
      }
      const local = (await this.#load('shared-local')) ?? emptyState();
      const first = await mergeStates(await this.#load('shared-base'), local, target.state, copyId);
      this.#conflicts = first.conflicted;
      let merged = first.state;
      const seen = { ...((await this.kv.get('shared-seen')) ?? {}) };
      let extras = false;
      for (const other of readable.slice(1)) {
        if (seen[other.file.id] === tagOf(other.file)) continue;
        merged = (await mergeStates(null, merged, other.state, copyId)).state;
        seen[other.file.id] = tagOf(other.file);
        extras = true;
      }
      merged = this.#fit(merged);
      if (!sameState(merged, target.state)) {
        const bytes = await sealEnvelope(keys, target.envelope, merged);
        if (bytes.length > this.maxBytes) throw this.#tooLarge();
        const latest = (await this.drive.findAll(SHARED_FILE)).find((f) => f.id === target.file.id);
        if (!latest || tagOf(latest) !== tagOf(target.file)) continue;
        await this.drive.updateVault(target.file.id, bytes);
      }
      await this.#store('shared-local', merged);
      await this.#store('shared-base', merged);
      if (extras) await this.kv.set('shared-seen', seen);
      return merged;
    }
    throw Object.assign(new Error('Drive kept changing'), { kind: 'retry' });
  }

  saveSnapshot(snapshot, versionId = randomId()) {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      const project = this.#redirects.get(snapshot.project) ?? snapshot.project;
      const local = (await this.#load('shared-local')) ?? emptyState();
      if (![...local.entries.values()].some((e) => e.meta.version === versionId)) {
        const entry = entryOf({ ...snapshot, project }, versionId, this.now(), this.device);
        const entries = new Map(local.entries); entries.set(project, entry);
        const tombstones = new Map(local.tombstones); tombstones.delete(project);
        // The save it replaces becomes an earlier iteration of the same project.
        const history = new Map(local.history);
        const list = iterations([...(local.entries.has(project) ? [local.entries.get(project)] : []), ...(local.history.get(project) ?? [])], versionId);
        if (list.length) history.set(project, list); else history.delete(project);
        const next = this.#fit({ entries, tombstones, imported: local.imported, history, prefs: local.prefs });
        this.#checkSize(next);
        await this.#store('shared-local', next);
      }
      const after = await this.#sync();
      if (after.entries.get(project)?.meta.version === versionId) return { project, version: versionId, conflict: this.#conflicts.has(project) };
      const copy = await conflictProjectId(this.#keys, project, versionId);
      if (after.entries.has(copy)) this.#redirects.set(snapshot.project, copy);
      return { project, version: versionId, conflict: true };
    });
  }

  /** Saves AI keys and choices into the encrypted file, so other devices load them after their one-time unlock. */
  savePrefs(ai) {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      const local = (await this.#load('shared-local')) ?? emptyState();
      await this.#store('shared-local', { ...local, prefs: cleanAi({ ...ai, updatedAt: this.now() }) });
      await this.#sync();
    });
  }

  /** The AI settings in the file, or null. */
  prefs() {
    return this.#locked(async () => (this.#keys ? ((await this.#load('shared-local'))?.prefs ?? null) : null));
  }

  listProjects() {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      const state = (await this.#load('shared-local')) ?? emptyState();
      return { projects: projectsOf(state), unreadable: this.unreadableFiles };
    });
  }

  openVersion(project, version) {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      const state = await this.#load('shared-local');
      const current = state?.entries.get(project);
      const e = current?.meta.version === version ? current : state?.history.get(project)?.find((x) => x.meta.version === version);
      if (!e) throw new SecureError('NOT_FOUND', 'That project is no longer in the sync file.');
      return { meta: e.meta, notes: e.snapshot.notes, settings: e.snapshot.settings, views: e.snapshot.views, stats: e.snapshot.stats };
    });
  }

  /* ---------- earlier copies kept by Google Drive ---------- */
  #copyCache = null;

  async #sharedFile() {
    const file = [...await this.drive.findAll(SHARED_FILE)].sort(byId)[0];
    if (!file) throw noFile();
    return file;
  }

  /** Earlier copies of the sync file that Google Drive still keeps, newest first. The current copy is left out. */
  earlierCopies() {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      return (await this.drive.revisions((await this.#sharedFile()).id)).slice(0, -1).reverse();
    });
  }

  async #readCopy(revision) {
    if (this.#copyCache?.revision === revision) return this.#copyCache.state;
    if (!this.#keys) throw locked();
    const envelope = parseEnvelope(await this.drive.readRevision((await this.#sharedFile()).id, revision, { maxBytes: this.maxBytes }), this.maxBytes);
    if (envelope.keyId !== this.#keys.keyId) throw new SecureError('KEY_MISMATCH', "That earlier copy uses a different key, so it can't be opened here.");
    const state = await openEnvelope(this.#keys, envelope);
    this.#copyCache = { revision, state };
    return state;
  }

  /** The projects in an earlier copy. It is only read: nothing in Drive changes. */
  projectsInCopy(revision) { return this.#locked(async () => projectsOf(await this.#readCopy(revision))); }

  /** Adds a project from an earlier copy as a new project and syncs it. Current projects are never changed. Resolves to its title. */
  restoreFromCopy(revision, project) {
    return this.#locked(async () => {
      const old = (await this.#readCopy(revision)).entries.get(project);
      if (!old) throw new SecureError('NOT_FOUND', "That project isn't in this earlier copy.");
      const local = (await this.#load('shared-local')) ?? emptyState();
      const taken = [...local.entries.values()].some((e) => e.meta.title === old.meta.title);
      const title = taken ? `${Array.from(old.meta.title).slice(0, 89).join('')} (restored)` : old.meta.title;
      const id = randomId();
      const entries = new Map(local.entries);
      entries.set(id, entryOf({ ...old.snapshot, project: id, title }, randomId(), this.now(), this.device));
      const next = this.#fit({ entries, tombstones: local.tombstones, imported: local.imported, history: local.history, prefs: local.prefs });
      this.#checkSize(next);
      await this.#store('shared-local', next);
      await this.#sync();
      return title;
    });
  }

  adopt(project) { return this.#locked(async () => { this.#redirects.delete(project); }); }

  /** Removes it from every device on their next sync. A device that edited it first keeps its edit. */
  deleteProject(project) { return this.deleteProjects([project]).then(() => undefined); }

  /** Deletes several projects with one merge and one write to the shared file. Resolves to how many were removed. */
  deleteProjects(projects) {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      const local = (await this.#load('shared-local')) ?? emptyState();
      const at = this.now();
      const entries = new Map(local.entries);
      const tombstones = new Map(local.tombstones);
      let removed = 0;
      for (const project of new Set(projects)) {
        const entry = entries.get(project);
        if (!entry) continue;
        entries.delete(project);
        tombstones.set(project, { project, version: entry.meta.version, at });
        this.#redirects.delete(project);
        removed += 1;
      }
      if (!removed) return 0;
      const history = new Map([...local.history].filter(([id]) => entries.has(id)));
      await this.#store('shared-local', { entries, tombstones, imported: local.imported, history, prefs: local.prefs });
      await this.#sync();
      return removed;
    });
  }

  changePassphrase(current, next) {
    return this.#locked(async () => {
      if (!this.#keys) throw locked();
      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        if (attempt) await new Promise((r) => setTimeout(r, this.retryMs * attempt));
        const files = [...await this.drive.findAll(SHARED_FILE)].sort(byId);
        const { readable } = await this.#readAll(files);
        if (!readable.length) throw noFile();
        const opened = await unwrapEnvelope(readable[0].envelope, current);
        let wrapped;
        try {
          const generation = parseKeyring(utf8(readable[0].envelope.passphrase)).generation;
          wrapped = await wrapRoot(opened.root, this.#keys.keyId, next, generation + 1);
          const check = await unwrapRoot(wrapped, next);
          check.root.fill(0);
          if (check.keys.keyId !== this.#keys.keyId) throw new SecureError('TAMPERED', 'The new passphrase could not be verified.');
        } finally { opened.root.fill(0); }
        const latest = await this.drive.findAll(SHARED_FILE);
        if (readable.some((r) => tagOf(latest.find((f) => f.id === r.file.id) ?? {}) !== tagOf(r.file))) continue;
        const text = new TextDecoder().decode(wrapped);
        for (const r of readable) await this.drive.updateVault(r.file.id, encodeEnvelope({ ...r.envelope, passphrase: text }));
        return;
      }
      throw Object.assign(new Error('Drive kept changing'), { kind: 'retry' });
    });
  }
}
