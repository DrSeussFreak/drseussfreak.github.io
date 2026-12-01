// The Library: one encrypted file in the person's Google Drive, shared by every BrickCraft device.
// Passphrases live only in their input fields and are cleared after use. Nothing is saved until it has a name.
import { DRIVE_WEB_CLIENT_ID } from './drive-config.js?v=b4e8e9f5f3';
import { DriveError, createDriveRest, createGisAuth } from './drive-rest.js?v=b4e8e9f5f3';
import { LOST_PASSPHRASE_WARNING, SecureError, passphraseProblem, randomId, toHex } from './secure-format.js?v=b4e8e9f5f3';
import { SharedSync } from './shared-sync.js?v=b4e8e9f5f3';
import { allSelected, createSelection, plural } from './bulk-select.js?v=b4e8e9f5f3';

const STEP = { 'needs-setup': 'setup', 'needs-join': 'unlock', synced: 'ready' };
const AUTOSAVE_MS = 4000;
const SYNC_EVERY_MS = 5 * 60 * 1000;

function scopedKv(kv, owner) {
  const p = `o:${owner}:`;
  return {
    get: (k) => kv.get(p + k), set: (k, v) => kv.set(p + k, v), del: (k) => kv.del(p + k),
    keys: async (prefix) => (await kv.keys(p + prefix)).map((k) => k.slice(p.length)),
    setIfAbsent: (k, v) => kv.setIfAbsent(p + k, v),
  };
}
async function ownerHash(id) {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`brickcraft-owner:${id}`))).slice(0, 16));
}

export const friendly = (e) => {
  if (e instanceof SecureError) return e.message;
  if (e instanceof DriveError) {
    if (e.kind === 'auth') {
      if (e.reason === 'popup_failed_to_open') return "Google's sign-in window was blocked. Allow pop-ups for drseussfreak.github.io, then try again.";
      if (e.reason === 'popup_closed') return "Google's window was closed before it finished. Try again and choose Allow.";
      if (e.reason === 'scope_not_granted' || e.reason === 'access_denied') return 'Google Drive access was not allowed. BrickCraft needs it to save your Library. Try again and tick the Drive box.';
      return 'Google Drive is not connected. Connect it and try again.';
    }
    if (e.kind === 'offline') return 'You appear to be offline.';
    if (e.kind === 'retry') return 'Google Drive is busy. Try again shortly.';
    const detail = [e.status ? `HTTP ${e.status}` : '', e.reason].filter(Boolean).join(', ');
    return `Google Drive could not finish that.${detail ? ` (${detail})` : ''}`;
  }
  if (e?.kind === 'retry') return 'Google Drive kept changing. Try again shortly.';
  return 'Something went wrong. Nothing was changed. The details below help if you report it.';
};

/** A short technical line for the details box. It never includes tokens, keys, or file contents. */
export function errorDetail(e) {
  if (!e) return '';
  if (e instanceof DriveError) return `Drive ${e.kind}${e.status ? ` HTTP ${e.status}` : ''}${e.reason ? ` (${e.reason})` : ''}`;
  if (e instanceof SecureError) return `Secure ${e.reason}`;
  return `${e.name ?? 'Error'}: ${String(e.message ?? '').replace(/ya29\.[\w.-]+|AIza[\w-]+|AQ\.[\w-]+/g, '[hidden]').slice(0, 200)}`;
}

const when = (t) => new Date(t).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const sidesText = (sides) => (sides.length ? sides.map((s) => s[0] + s.slice(1).toLowerCase()).join(', ') : 'no photos');

/**
 * `snapshot()` returns the current project's content or null. `applyProject(data)` loads a saved one.
 * `makeDrive` and `makeAuth` exist for tests.
 */
export function createLibrary({ host, el, kv, notify, snapshot, applyProject, isSample, onSaveState = () => {}, onPrefs = () => {}, clientId = DRIVE_WEB_CLIENT_ID,
  makeAuth = (id) => createGisAuth({ clientId: id }), makeDrive = (getToken) => createDriveRest({ getToken }) }) {
  // A wrong store here once made every Connect fail with a vague error, so check it at start-up.
  for (const f of ['get', 'set', 'del', 'keys']) if (typeof kv?.[f] !== 'function') throw new TypeError(`Library storage is missing ${f}()`);
  const ui = { picked: createSelection(), bulk: null, renaming: null, step: 'intro', message: '', error: false, detail: '', projects: null, unreadable: 0, busy: false, recovery: null, confirm: null, historyOf: null, changing: false, copies: null, copy: null, copyProjects: [] };
  let sync = null;
  const auth = clientId ? makeAuth(clientId) : null;
  // The open project. `name` is set only by Save or by opening a saved project.
  let project = null; let name = null; let saveTimer = null; let saving = null; let dirty = false;
  const status = { text: 'Not saved', error: false };

  const say = (message, error = false, detail = '') => { ui.message = message; ui.error = error; ui.detail = detail; render(); };
  const take = (id) => { const n = document.getElementById(id); const v = n?.value ?? ''; if (n) n.value = ''; return v; };
  const button = (text, onclick, cls = 'btn', extra = {}) => el('button', { class: cls, type: 'button', text, onclick, ...(ui.busy ? { disabled: '' } : {}), ...extra });
  const secret = (id, label, auto) => el('label', { class: 'field' }, label, el('input', { id, type: 'password', autocomplete: auto, maxlength: '1024', spellcheck: 'false', autocapitalize: 'off' }));
  const AUTO_KEY = 'brickcraft.autosave';
  const autoSave = () => { try { return localStorage.getItem(AUTO_KEY) !== '0'; } catch { return true; } };
  const setAuto = (on) => { try { localStorage.setItem(AUTO_KEY, on ? '1' : '0'); } catch { /* fine */ } render(); };
  // Saving works from this device's encrypted copy; Google Drive catches up whenever it's connected.
  const ready = () => ui.step === 'ready' && Boolean(sync?.unlocked);
  const OWNER_KEY = 'brickcraft.libOwner';
  const rememberOwner = (o) => { try { localStorage.setItem(OWNER_KEY, o); } catch { /* fine */ } };
  const lastOwner = () => { try { const o = localStorage.getItem(OWNER_KEY); return /^[0-9a-f]{32}$/.test(o ?? '') ? o : null; } catch { return null; } };
  let owner = null;
  let pendingSync = false;

  function setStatus(text, error = false) {
    status.text = text; status.error = error;
    onSaveState({ named: Boolean(name), name, text, error });
  }
  const idleStatus = () => setStatus(isSample() ? 'Sample · not saved' : name ? `Saved as “${name}”` : 'Not saved');

  async function work(text, task) {
    if (ui.busy) return;
    ui.busy = true; say(text);
    try { await task(); ui.busy = false; if (ui.message === text) ui.message = ''; ui.detail = ''; render(); } catch (e) {
      ui.busy = false;
      console.warn('BrickCraft Library:', errorDetail(e));
      say(friendly(e), true, errorDetail(e));
    }
  }

  async function refresh() {
    const out = await sync.listProjects();
    ui.projects = out.projects; ui.unreadable = out.unreadable;
    // AI keys and the price checker address ride along in the encrypted file.
    try { const p = await sync.prefs(); if (p) onPrefs(p); } catch { /* the next sync tries again */ }
  }

  async function connect(chooseAccount = false) {
    if (!auth) { say("Google Drive isn't set up for this copy of BrickCraft.", true); return; }
    await work('Waiting for Google… finish in the window that opened.', async () => {
      await auth.connect({ chooseAccount });
      await attach();
    });
  }

  /** After Google answers: use this account's encrypted copy and key, then sync. */
  async function attach() {
    const drive = makeDrive((refreshToken, stale) => auth.getToken(refreshToken, stale));
    const who = await ownerHash(await drive.ownerId());
    if (!sync || who !== owner) {
      owner = who;
      sync = new SharedSync({ drive, kv: scopedKv(kv, owner), device: 'web' });
      await sync.restoreCachedKey();
    }
    rememberOwner(owner);
    ui.step = STEP[await sync.autoSync()];
    pendingSync = false;
    if (ui.step === 'ready') await refresh();
  }

  /** Opens this device's encrypted copy straight away. No Google window, no passphrase. */
  async function openLocal() {
    const o = lastOwner();
    if (!o) return;
    owner = o;
    sync = new SharedSync({ drive: makeDrive((refreshToken, stale) => auth?.getToken(refreshToken, stale) ?? null), kv: scopedKv(kv, owner), device: 'web' });
    if (await sync.restoreCachedKey()) { ui.step = 'ready'; await refresh(); idleStatus(); render(); }
  }

  /** Reconnects Drive without asking, when Google allows it. Must run from a click. Problems show in the Library. */
  async function quietConnect() {
    if (!auth || auth.connected() || ui.busy || !sync) return;
    try { await auth.connect(); await attach(); render(); } catch (e) { if (pendingSync) setStatus(`Saved on this device. Google Drive: ${friendly(e)}`, true); }
  }

  async function tick() {
    if (ui.busy || !sync || !auth?.connected()) return;
    try {
      const next = STEP[await sync.autoSync()];
      if (ui.busy) return;
      ui.step = next;
      if (next === 'ready') await refresh();
      if (!host.contains(document.activeElement)) render();
    } catch { /* the next tick or click reports it */ }
  }

  function setup() {
    const a = take('libPass'); const b = take('libPass2');
    const problem = passphraseProblem(a, b);
    if (problem) { say(problem, true); return; }
    if (!document.getElementById('libAck')?.checked) { say('Confirm that you understand a lost passphrase cannot be recovered.', true); return; }
    work('Creating your encrypted Library file…', async () => { ui.recovery = await sync.setup(a); ui.step = 'ready'; await refresh(); });
  }
  function unlock() {
    const a = take('libPass');
    if (!a) return;
    work('Unlocking your Library…', async () => { await sync.join(a); ui.step = 'ready'; await refresh(); });
  }
  function changePass() {
    const old = take('libOld'); const a = take('libPass'); const b = take('libPass2');
    const problem = passphraseProblem(a, b);
    if (problem) { say(problem, true); return; }
    work('Changing passphrase…', async () => { await sync.changePassphrase(old, a); ui.changing = false; ui.message = 'Passphrase changed on every device.'; });
  }
  function lock() {
    work('Locking…', async () => { await sync.lock(); ui.projects = null; ui.recovery = null; ui.step = 'unlock'; ui.message = 'Locked. This browser forgot the Library key.'; });
  }

  async function open(p, version) {
    await work(`Opening “${p.title}”…`, async () => {
      const data = await sync.openVersion(p.project, version);
      const ok = await applyProject(data);
      if (!ok) throw new SecureError('INVALID', "That project's photos couldn't be opened.");
      const current = version === p.heads[0];
      // An earlier iteration opens as the same project; saving it makes it the newest iteration.
      project = p.project; name = p.title; dirty = !current;
      ui.message = current ? '' : 'Opened an earlier iteration. It becomes the newest one when it saves.';
      idleStatus();
      if (dirty) schedule();
    });
  }

  function remove(p) {
    work(`Deleting “${p.title}”…`, async () => {
      await sync.deleteProjects([p.project]);
      if (project === p.project) { project = null; name = null; idleStatus(); }
      ui.confirm = null;
      await refresh();
      ui.message = `Deleted “${p.title}” from your Library on every device.`;
    });
  }

  function removeMany(ids, all) {
    work(`Deleting ${plural(ids.length, 'model')}…`, async () => {
      const n = await sync.deleteProjects(ids);
      if (ids.includes(project)) { project = null; name = null; idleStatus(); }
      ui.picked.setAll([], false); ui.bulk = null;
      await refresh();
      ui.message = `Deleted ${plural(n, 'model')} from your Library on every device${all ? '' : ''}.`;
    });
  }

  function rename(p) {
    const box = document.getElementById(`lib-rename-${p.project}`);
    const title = String(box?.value ?? '').replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').trim().slice(0, 100);
    if (!title) { say('Type a name.', true); return; }
    work('Renaming…', async () => {
      const data = await sync.openVersion(p.project, p.heads[0]);
      await sync.saveSnapshot({ project: p.project, title, notes: data.notes, settings: data.settings, views: data.views, stats: data.stats });
      if (project === p.project) { name = title; idleStatus(); }
      ui.renaming = null;
      await refresh();
    });
  }

  async function showCopies() {
    await work('Reading earlier copies…', async () => { ui.copies = await sync.earlierCopies(); ui.copy = null; ui.copyProjects = []; });
  }
  async function openCopy(rev) {
    await work('Reading that copy…', async () => { ui.copy = rev; ui.copyProjects = await sync.projectsInCopy(rev.id); });
  }
  function restore(p) {
    work(`Restoring “${p.title}”…`, async () => { const title = await sync.restoreFromCopy(ui.copy.id, p.project); await refresh(); ui.message = `Restored as “${title}”. Your current projects weren't changed.`; });
  }

  /* ---------- saving ---------- */
  async function saveNow() {
    if (!name || isSample() || !ready()) return;
    if (saving) { dirty = true; return; }
    const snap = await snapshot();
    if (!snap) return;
    project ??= randomId();
    dirty = false;
    setStatus('Saving…');
    saving = sync.saveSnapshot({ ...snap, project, title: name });
    try {
      const out = await saving;
      if (out.conflict) {
        setStatus('Saved, but another device changed this project too. Both copies are in the Library.', true);
      } else idleStatus();
      await refresh();
      if (ui.step === 'ready' && !host.contains(document.activeElement)) render();
    } catch (e) {
      if (e instanceof DriveError && (e.kind === 'auth' || e.kind === 'offline')) {
        // Already kept in this device's encrypted copy; Drive gets it on the next connect.
        pendingSync = true;
        idleStatus();
        await refresh().catch(() => {});
      } else {
        dirty = true;
        setStatus(`Not saved: ${friendly(e)}`, true);
      }
    } finally {
      saving = null;
      if (dirty) schedule();
    }
  }
  function schedule() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, AUTOSAVE_MS);
  }

  /* ---------- render ---------- */
  function render() {
    const parts = [];
    const msg = ui.message ? el('div', {}, el('p', { class: ui.error ? 'secure-error' : 'hint', role: ui.error ? 'alert' : 'status', text: ui.message }),
      ui.error && ui.detail ? el('details', { class: 'err-detail' }, el('summary', { text: 'Details' }), el('code', { text: ui.detail })) : null) : null;
    if (ui.step === 'intro') {
      parts.push(el('p', { class: 'hint', text: 'Your saved models live in one encrypted file in your own Google Drive (App Backups › BrickCraft), locked with a passphrase only you know. BrickCraft can see only the files it creates there.' }));
      parts.push(el('div', { class: 'btn-row' },
        button(sync ? 'Reconnect Google Drive' : 'Connect Google Drive', () => connect(false), 'btn', { 'data-lib-connect': '' }),
        button('Use a different Google account', () => connect(true), 'btn ghost')));
      if (ui.error) {
        parts.push(el('details', { class: 'tips', open: '' }, el('summary', { text: 'If it keeps failing' }), el('ul', {},
          el('li', { text: 'Allow pop-ups for drseussfreak.github.io: Google asks in a small window.' }),
          el('li', { text: "In Google's window, choose your account and allow access to the files BrickCraft creates." }),
          el('li', { text: 'Make sure you are signed in to Google in this browser, and that private browsing or a blocker is not stopping Google.' }),
          el('li', { text: 'You can still keep models without Drive: use Save model to a file below.' }))));
      }
    } else if (ui.step === 'setup') {
      parts.push(el('h3', { text: 'Create your Library passphrase' }),
        el('p', { class: 'hint', text: 'You will use it once on each device. Use at least 12 characters.' }),
        secret('libPass', 'Passphrase', 'new-password'), secret('libPass2', 'Repeat passphrase', 'new-password'),
        el('label', { class: 'switch' }, el('input', { id: 'libAck', type: 'checkbox' }), el('span', { text: LOST_PASSPHRASE_WARNING })),
        button('Create encrypted Library', setup, 'btn', { 'data-lib-setup': '' }));
    } else if (ui.step === 'unlock') {
      parts.push(el('h3', { text: 'Unlock your Library' }),
        el('p', { class: 'hint', text: 'Enter the Library passphrase you made on another device, or your recovery code. This browser remembers the key until you lock it.' }),
        secret('libPass', 'Passphrase or recovery code', 'current-password'), button('Unlock', unlock, 'btn', { 'data-lib-unlock': '' }));
    } else {
      if (ui.recovery) {
        parts.push(el('div', { class: 'recovery' },
          el('strong', { text: 'Your recovery code' }),
          el('code', { text: ui.recovery, 'data-lib-recovery': '' }),
          el('p', { class: 'hint', text: 'Write this down and keep it somewhere safe. It opens your Library if you forget the passphrase. It is shown only now.' }),
          button('I saved it', () => { ui.recovery = null; render(); }, 'btn ghost')));
      }
      const list = ui.projects ?? [];
      parts.push(el('div', { class: 'row-between' }, el('h3', { text: `Saved models (${list.length})` }), button('Sync now', () => work('Syncing…', async () => { await sync.syncNow(); await refresh(); }), 'btn ghost')));
      if (ui.unreadable) parts.push(el('p', { class: 'secure-error', text: `${ui.unreadable} copy of the Library file in Drive can't be read and was left alone.` }));
      if (!list.length) parts.push(el('p', { class: 'hint', text: 'Nothing saved yet. Build a model from your own photos and press Save in the Studio.' }));
      ui.picked.keepOnly(list.map((p) => p.project));
      if (list.length) {
        const ids = list.map((p) => p.project);
        const every = allSelected(ui.picked, ids);
        parts.push(el('div', { class: 'bulk-bar' },
          el('label', { class: 'switch bulk-all' }, el('input', { type: 'checkbox', ...(every ? { checked: '' } : {}), onchange: (e) => { ui.picked.setAll(ids, e.target.checked); render(); } }), el('span', { text: 'Select all' })),
          button(`Delete selected (${ui.picked.size})`, () => { ui.bulk = 'selected'; render(); }, 'btn ghost', ui.picked.size ? {} : { disabled: '' }),
          button('Delete all', () => { ui.bulk = 'all'; render(); }, 'btn ghost')));
        if (ui.bulk) {
          const target = ui.bulk === 'all' ? ids : ui.picked.ids();
          parts.push(el('div', { class: 'draft' }, el('p', { class: 'secure-warning', text: `Delete ${plural(target.length, 'model')} from your Library on every device? Earlier copies Google Drive keeps can still bring them back for a while.` }),
            el('div', { class: 'btn-row' }, button(`Delete ${plural(target.length, 'model')}`, () => removeMany(target, ui.bulk === 'all'), 'btn danger', { 'data-lib-bulk-confirm': '' }), button('Keep', () => { ui.bulk = null; render(); }, 'btn ghost'))));
        }
      }
      parts.push(el('div', { class: 'list' }, ...list.map((p) => {
        const s = p.stats;
        const facts = [s ? `${s.width}×${s.depth} studs, ${s.layers} high` : null, `${p.pieces.toLocaleString()} parts`, sidesText(p.sides), when(p.updatedAt)].filter(Boolean).join(' · ');
        const actions = ui.confirm === p.project
          ? [el('span', { class: 'secure-warning', text: 'Delete from every device?' }), button('Delete', () => remove(p), 'btn danger', { 'data-lib-confirm': p.project }), button('Keep', () => { ui.confirm = null; render(); }, 'btn ghost')]
          : ui.renaming === p.project
            ? [el('input', { id: `lib-rename-${p.project}`, type: 'text', maxlength: '100', value: p.title, 'aria-label': 'New name' }), button('Rename', () => rename(p)), button('Cancel', () => { ui.renaming = null; render(); }, 'btn ghost')]
            : [button('Open', () => open(p, p.heads[0]), 'btn ghost', { 'data-lib-open': p.project }),
            button('Rename', () => { ui.renaming = p.project; render(); }, 'btn ghost'),
            p.versions.length > 1 ? button(ui.historyOf === p.project ? 'Hide iterations' : `Iterations (${p.versions.length - 1})`, () => { ui.historyOf = ui.historyOf === p.project ? null : p.project; render(); }, 'btn ghost') : null,
            button('Delete', () => { ui.confirm = p.project; render(); }, 'btn ghost')];
        const history = ui.historyOf === p.project ? el('div', { class: 'iterations' }, ...p.versions.slice(1).map((v, i) => el('div', { class: 'iteration' },
          el('span', { text: `Iteration ${p.versions.length - 1 - i}: ${v.pieces.toLocaleString()} parts · ${when(v.updatedAt)}` }),
          button('Open', () => open(p, v.version), 'btn ghost')))) : null;
        const check = el('input', { type: 'checkbox', class: 'bulk-check', 'aria-label': `Select ${p.title}`, ...(ui.picked.has(p.project) ? { checked: '' } : {}), onchange: () => { ui.picked.toggle(p.project); render(); } });
        return el('div', { class: `list-item${project === p.project ? ' current' : ''}` }, check,
          el('div', { class: 'bulk-body' }, el('strong', { class: 'saved-title', text: p.title || 'Untitled' }), el('p', { class: 'hint', text: facts }), history),
          el('div', { class: 'list-actions' }, ...actions));
      })));
      parts.push(el('h3', { text: 'Earlier copies in Google Drive' }),
        el('p', { class: 'hint', text: 'Google Drive keeps earlier versions of the Library file for a while. You can bring back a project from one as a new save.' }),
        button(ui.copies ? 'Refresh earlier copies' : 'Show earlier copies', showCopies, 'btn ghost'));
      if (ui.copies) {
        if (!ui.copies.length) parts.push(el('p', { class: 'hint', text: 'No earlier copies yet.' }));
        parts.push(el('div', { class: 'list' }, ...ui.copies.slice(0, 20).map((r) => el('div', { class: 'list-item' },
          el('span', { text: when(Date.parse(r.modifiedTime)) }), button(ui.copy?.id === r.id ? 'Showing' : 'Look inside', () => openCopy(r), 'btn ghost')))));
        if (ui.copy) parts.push(el('div', { class: 'list' }, ...ui.copyProjects.map((p) => el('div', { class: 'list-item' },
          el('span', { text: `${p.title} · ${p.pieces.toLocaleString()} parts · ${when(p.updatedAt)}` }), button('Restore as new', () => restore(p), 'btn ghost')))));
      }
      parts.push(el('label', { class: 'switch' }, el('input', { type: 'checkbox', ...(autoSave() ? { checked: '' } : {}), onchange: (e) => setAuto(e.target.checked) }), el('span', { text: 'Auto-save changes to saved models' })));
      parts.push(el('h3', { text: 'Passphrase and this device' }));
      if (ui.changing) {
        parts.push(secret('libOld', 'Current passphrase or recovery code', 'current-password'), secret('libPass', 'New passphrase', 'new-password'), secret('libPass2', 'Repeat new passphrase', 'new-password'),
          el('div', { class: 'btn-row' }, button('Change passphrase', changePass), button('Cancel', () => { ui.changing = false; render(); }, 'btn ghost')));
      } else {
        parts.push(el('div', { class: 'btn-row' }, button('Change passphrase', () => { ui.changing = true; render(); }, 'btn ghost'), button('Lock on this device', lock, 'btn ghost')));
      }
    }
    host.replaceChildren(...[msg, ...parts].filter(Boolean));
  }

  window.addEventListener('focus', tick);
  setInterval(tick, SYNC_EVERY_MS);
  idleStatus();
  render();
  openLocal().catch(() => {});

  return {
    render,
    get ready() { return ready(); },
    /** Studio's Save button. Asks for nothing itself: the caller supplies the typed name. */
    async saveAs(title) {
      const clean = String(title ?? '').replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').trim().slice(0, 100);
      if (!clean) throw new SecureError('INVALID', 'Type a name to save.');
      if (isSample()) throw new SecureError('INVALID', "Samples aren't saved. Add your own photos to make something you can save.");
      if (!ready()) throw new SecureError('LOCKED', 'Open the Library tab and connect Google Drive once on this device first.');
      await quietConnect();
      if (name !== clean) { name = clean; if (!project || ui.projects?.some((p) => p.project === project && p.title !== clean)) project = randomId(); }
      clearTimeout(saveTimer);
      await saveNow();
    },
    /** The model changed. A named project saves itself shortly after. */
    changed() {
      if (!name || isSample()) { idleStatus(); return; }
      dirty = true;
      if (autoSave()) { setStatus('Changes not saved yet…'); schedule(); } else setStatus('Changes not saved. Press Save, or turn on auto-save in the Library.');
    },
    saveNow: () => { clearTimeout(saveTimer); return saveNow(); },
    /** New photos or a sample: the next Save starts a new project. */
    detach() { clearTimeout(saveTimer); project = null; name = null; dirty = false; idleStatus(); },
    get name() { return name; },
    quietConnect,
    /** Stores AI settings in the encrypted file when the Library is unlocked; otherwise does nothing. */
    async savePrefs(ai) { if (ready()) await sync.savePrefs(ai); },
    /** Drive access for the settings backup. Must start from a click: it can open Google's window. */
    async driveSession() {
      if (!auth) throw new DriveError('fatal');
      if (!auth.connected()) await auth.connect();
      const drive = makeDrive((refreshToken, stale) => auth.getToken(refreshToken, stale));
      return { drive, kv: scopedKv(kv, await ownerHash(await drive.ownerId())) };
    },
  };
}
