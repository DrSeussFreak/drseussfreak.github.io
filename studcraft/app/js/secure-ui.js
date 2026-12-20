// The encrypted Drive panel. Passphrases live only in their input fields and are cleared after use.
import { allSelected, createSelection, plural } from './bulk-select.js';
import { DRIVE_WEB_CLIENT_ID } from './drive-config.js';
import { PICKER_APP_ID, pickDriveFolder, pickerKey } from './drive-picker.js';
import { DriveError, createDriveRest, createGisAuth } from './drive-rest.js';
import { LOST_PASSPHRASE_WARNING, MIN_PASSPHRASE, SecureError, passphraseProblem, randomId, toHex } from './secure-format.js';
import { AutoSaver, createQueue } from './secure-sync.js';
import { SharedSync } from './shared-sync.js';

const STATUS = { off: 'Off', saved: 'Saved', saving: 'Saving…', offline: 'Offline', locked: 'Locked', error: 'Error', conflict: 'Conflict' };
const STEP = { 'needs-setup': 'setup', 'needs-join': 'unlock', synced: 'ready' };
const SYNC_EVERY_MS = 5 * 60 * 1000;
export const SAMPLE_NOT_SAVED = "Samples aren't saved. Open your own image to make something you can save.";
const PREF = 'studcraft.secureAutosave';
/** The Drive folder picked on this browser profile. Not secret: a Drive folder id. */
const FOLDER_KEY = 'driveFolder';
export const NO_FOLDER_TEXT = "StudCraft can't see your App Backups folder in Google Drive. Pick it (named exactly App Backups, with no number), or make a new one. Nothing was changed.";
const IMAGE_PREF = 'studcraft.secureImage';

export function scopedKv(kv, owner) {
  const p = `o:${owner}:`;
  return {
    get: (k) => kv.get(p + k), set: (k, v) => kv.set(p + k, v), del: (k) => kv.del(p + k),
    keys: async (prefix) => (await kv.keys(p + prefix)).map((k) => k.slice(p.length)),
    setIfAbsent: (k, v) => (k === 'deviceKey' ? kv.setIfAbsent(k, v) : kv.setIfAbsent(p + k, v)),
  };
}
// The device key is shared by every account on this browser profile; data keys and queues are per account.
function ownerKv(kv, owner) {
  const scoped = scopedKv(kv, owner);
  return { ...scoped, get: (k) => (k === 'deviceKey' ? kv.get(k) : scoped.get(k)) };
}

async function ownerHash(id) {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`studcraft-owner:${id}`))).slice(0, 16));
}

const friendly = (e) => {
  if (e instanceof SecureError) return e.message;
  if (e instanceof DriveError) {
    if (e.kind === 'auth') return 'Reconnect Google Drive and try again.';
    if (e.kind === 'offline') return 'You appear to be offline.';
    if (e.kind === 'retry') return 'Google Drive is busy. Try again shortly.';
    if (e.kind === 'nofolder') return NO_FOLDER_TEXT;
    const detail = [e.status ? `HTTP ${e.status}` : '', e.reason].filter(Boolean).join(', ');
    return `Google Drive could not finish that.${detail ? ` (${detail})` : ''}`;
  }
  return 'That did not finish. Nothing was changed.';
};

export function createSecurePanel({ host, el, kv, durable, prefs, notify, snapshot, applyProject, library, deleteOriginal, onOpened = () => {}, onSaveState = () => {}, isSample = () => false, clientId = DRIVE_WEB_CLIENT_ID, picker = pickDriveFolder, loadPickerKey = pickerKey }) {
  const ui = { needsFolder: false, step: 'intro', message: '', error: false, projects: null, unreadable: 0, confirm: null, verified: [], move: null, status: 'off', detail: '', busy: false, changing: false, recovery: null, hasLegacy: false, historyOf: null, copies: null, copy: null, copyProjects: [] };
  let project = null;
  // Nothing is saved until the person names it with Save. A named project's later changes sync on their own.
  let named = false; let name = null;
  const saveState = () => onSaveState({ saved: named, name });
  const forget = () => { project = null; named = false; name = null; saveState(); };
  let sync = null; let saver = null; let drive = null;
  const auth = clientId ? createGisAuth({ clientId }) : null;

  const say = (message, error = false) => { ui.message = message; ui.error = error; render(); };
  const field = (id, label, auto) => el('label', { class: 'field' }, label, el('input', { id, type: 'password', autocomplete: auto, maxlength: '1024', spellcheck: 'false', autocapitalize: 'off' }));
  const button = (text, onclick, cls = 'btn', extra = {}) => el('button', { class: cls, type: 'button', text, onclick, ...(ui.busy ? { disabled: '' } : {}), ...extra });
  const take = (id) => { const n = document.getElementById(id); const v = n?.value ?? ''; if (n) n.value = ''; return v; };

  async function work(text, task) {
    if (ui.busy) return;
    ui.busy = true; say(text);
    try { await task(); } catch (e) { ui.busy = false; if (e?.kind === 'nofolder') ui.needsFolder = true; say(friendly(e), true); return; }
    ui.busy = false; render();
  }

  const makeDrive = () => createDriveRest({
    getToken: (refresh, stale) => auth.getToken(refresh, stale),
    rememberedFolder: async () => { try { return await kv.get(FOLDER_KEY); } catch { return null; } },
    rememberFolder: (id) => kv.set(FOLDER_KEY, id),
  });

  /** Google only lets StudCraft see folders it made, so the person points it at the App Backups another app made. */
  const chooseDriveFolder = () => work("Opening Google's folder picker…", async () => {
    if (!auth) throw new DriveError('fatal');
    const key = await loadPickerKey();
    if (!key) throw new DriveError('fatal', 0, 'pickerNotConfigured');
    if (!auth.connected()) await auth.connect();
    drive ??= makeDrive();
    const id = await picker({ token: await auth.getToken(false), key, appId: PICKER_APP_ID });
    if (!id) { ui.message = 'No folder was picked. Nothing was changed.'; ui.error = false; return; }
    await drive.useFolder(id);
    ui.needsFolder = false;
    ui.message = 'StudCraft will save to App Backups / StudCraft. Try again now.'; ui.error = false;
  });

  const makeNewBackupsFolder = () => work('…', async () => {
    if (!auth) throw new DriveError('fatal');
    if (!auth.connected()) await auth.connect();
    drive ??= makeDrive();
    drive.allowNewBackupsFolder();
    ui.needsFolder = false;
    ui.message = 'A new App Backups folder will be made the next time StudCraft saves. Try again now.'; ui.error = false;
  });

  /** Shown when Google Drive shows StudCraft no App Backups folder (per-file access hides folders other apps made). */
  const folderChooser = () => el('div', { class: 'secure-conflict', id: 'driveFolderChooser' },
    el('p', { class: 'secure-warning', text: "Google only lets StudCraft see Drive folders it made itself, so it can't see an App Backups folder another app made. Pick yours in Google's folder picker (App Backups › StudCraft if it's there), or make a new App Backups." }),
    el('div', { class: 'btn-row' }, button('Pick App Backups in Google Drive…', chooseDriveFolder, 'btn', { id: 'driveFolderPick' }), button('Make a new App Backups', () => { if (confirm('Only do this if your Google Drive has no App Backups folder. If it has one, this makes a duplicate. Make App Backups?')) makeNewBackupsFolder(); }, 'btn ghost', { id: 'driveFolderNew' })));

  function makeSaver() {
    saver?.disable();
    saver = new AutoSaver({
      sync, queue: createQueue(sync.kv),
      snapshot: async () => { if (!named || isSample()) return null; const s = await snapshot({ includeImage: prefs.get(IMAGE_PREF) === '1' }); if (!s) return null; project ??= randomId(); return { ...s, project, title: name ?? s.title }; },
      online: () => navigator.onLine !== false,
      onStatus: (status, detail) => { ui.status = status; ui.detail = detail; renderStatus(); },
    });
    if (prefs.get(PREF) === '1') saver.enable();
  }

  async function connect() {
    await work('Waiting for Google…', async () => {
      await auth.connect();
      drive = makeDrive();
      const owner = await ownerHash(await drive.ownerId());
      sync = new SharedSync({ drive, kv: ownerKv(kv, owner), device: 'web' });
      await sync.restoreCachedKey();
      makeSaver();
      ui.step = STEP[await sync.autoSync()];
      ui.hasLegacy = await sync.hasLegacy().catch(() => false);
      ui.message = '';
      if (ui.step === 'ready') { await refresh(); await saver?.drain(); }
    });
  }

  /** Runs on focus and every five minutes. It never prompts and never creates the sync file. */
  let ticking = false;
  async function tick() {
    if (ticking || ui.busy || !sync || !auth?.connected()) return;
    ticking = true;
    try {
      const next = STEP[await sync.autoSync()];
      if (ui.busy) return;
      const changed = next !== ui.step;
      ui.step = next;
      if (next === 'ready') { await refresh(); await saver?.drain(); }
      if (!ui.busy && (changed || next === 'ready') && !host.contains(document.activeElement)) render();
    } catch (e) { ui.detail = friendly(e); renderStatus(); } finally { ticking = false; }
  }

  async function refresh() {
    const out = await sync.listProjects();
    ui.projects = out.projects; ui.unreadable = out.unreadable;
  }

  const reconnect = () => work('Waiting for Google…', async () => { await auth.connect(); ui.message = ''; await saver?.drain(); });

  const afterUnlock = async () => {
    if (prefs.get(PREF) === null || prefs.get(PREF) === undefined) { prefs.set(PREF, '1'); await saver?.enable(); }
    ui.step = 'ready'; ui.message = ''; ui.hasLegacy = await sync.hasLegacy().catch(() => false);
    await refresh(); await saver?.drain();
  };

  function setup() {
    const a = take('securePass'); const b = take('securePass2');
    const problem = passphraseProblem(a, b);
    if (problem) { say(problem, true); return; }
    if (!document.getElementById('secureAck')?.checked) { say('Confirm that you understand a lost passphrase cannot be recovered.', true); return; }
    work('Creating your encrypted sync file…', async () => { ui.recovery = await sync.setup(a); await afterUnlock(); });
  }

  function unlock() {
    const a = take('securePass');
    if (!a) return;
    work('Joining your sync file…', async () => { await sync.join(a); await afterUnlock(); });
  }

  function changePass() {
    const old = take('secureOld'); const a = take('securePass'); const b = take('securePass2');
    const problem = passphraseProblem(a, b);
    if (problem) { say(problem, true); return; }
    work('Changing passphrase…', async () => { await sync.changePassphrase(old, a); ui.changing = false; ui.message = 'Passphrase changed.'; });
  }

  function lockDevice() {
    work('Locking…', async () => { await sync.lock(); ui.projects = null; ui.recovery = null; ui.step = 'unlock'; ui.message = 'Locked and forgotten on this device. Encrypted queued saves stay here until you unlock.'; await saver?.drain(); });
  }

  function setAuto(on) {
    prefs.set(PREF, on ? '1' : '0');
    if (on) saver.enable(); else saver.disable();
    render();
  }

  const open = (p, version) => work('Decrypting…', async () => {
    const data = await sync.openVersion(p.project, version);
    if (!data.grid && !p.canRebuild) {
      ui.message = `No saved layout for “${data.meta.title}”. Its details are preserved here, and your current mosaic was not changed.`;
      return;
    }
    if (await applyProject(data)) {
      if (data.grid) {
        project = p.project; named = true; name = data.meta.title || p.title || null; saveState();
        await sync.adopt(p.project);
        ui.message = `Opened “${data.meta.title}”.`;
      } else {
        forget(); // A rebuild is a new mosaic. It never replaces the preserved record, and it stays unsaved until named.
        ui.message = `Rebuilt “${data.meta.title}” from its built-in sample and settings. It may differ from the original, which had no saved layout.`;
      }
      onOpened(ui.message);
    } else ui.message = 'Nothing was changed.';
  });

  const loadCopies = () => work('Looking for earlier copies…', async () => {
    ui.copies = await sync.earlierCopies(); ui.copy = null; ui.copyProjects = [];
    ui.message = ui.copies.length ? '' : 'Google Drive has no earlier copies of your sync file.';
  });
  const openCopy = (c) => work('Decrypting that earlier copy…', async () => {
    ui.copyProjects = await sync.projectsInCopy(c.id); ui.copy = c; ui.message = '';
  });
  const restoreCopy = (p) => work(`Restoring “${p.title}”…`, async () => {
    const title = await sync.restoreFromCopy(ui.copy.id, p.project);
    await refresh();
    ui.message = `Restored “${title}” as its own project. Nothing else was changed.`;
  });

  const importLegacy = () => {
    const old = take('secureLegacyPass');
    if (!old) return;
    work('Importing older encrypted saves…', async () => {
      const added = await sync.importLegacy(old);
      await refresh();
      ui.message = `Imported ${added} older project${added === 1 ? '' : 's'}. The older files were left in Google Drive.`;
    });
  };

  const picked = createSelection();

  /** One write to the shared sync file, however many projects are chosen. */
  const removeMany = (ids) => work(`Deleting ${plural(ids.length, 'project')}…`, async () => {
    ui.confirm = null;
    const removed = await sync.deleteProjects(ids);
    if (ids.includes(project)) forget();
    await refresh();
    picked.keepOnly((ui.projects ?? []).map((x) => x.project));
    ui.message = `Deleted ${plural(removed, 'project')} from your encrypted sync file.`;
  });

  const remove = (p) => work('Deleting…', async () => {
    await sync.deleteProject(p.project);
    if (project === p.project) forget();
    ui.confirm = null;
    await refresh();
    ui.message = 'Deleted from your encrypted sync file.';
  });

  const move = () => work('Encrypting and verifying…', async () => {
    const items = await library();
    const out = await sync.moveLibrary(items, (p) => { ui.message = `Verified ${p.verified} of ${p.total}…`; renderMessage(); });
    ui.verified = out.verified;
    ui.move = { total: items.length, failed: out.failed.length };
    ui.confirm = null;
    await refresh();
    ui.message = `Checked ${items.length} Cloud Library item${items.length === 1 ? '' : 's'} against Google Drive.${out.verified.length ? ` ${out.verified.length} fully copied and verified.` : ''}${out.noGrid.length ? ` ${out.noGrid.length} details copied, no saved layout.` : ''}${out.failed.length ? ` ${out.failed.length} could not be verified and were left alone.` : ''} No Cloud Library originals were deleted.`;
  });

  const deleteMoved = () => work('Deleting plaintext originals…', async () => {
    let done = 0;
    const ids = [...ui.verified];
    for (const id of ids) { await deleteOriginal(id); done += 1; ui.verified = ui.verified.filter((x) => x !== id); }
    ui.confirm = null;
    ui.message = `Deleted ${done} plaintext original${done === 1 ? '' : 's'} from the Cloud Library.`;
  });

  function renderStatus() {
    const pill = document.getElementById('secureStatus');
    if (pill) { pill.textContent = STATUS[ui.status]; pill.dataset.state = ui.status; }
    const detail = document.getElementById('secureDetail');
    if (detail) detail.textContent = ui.detail;
  }
  function renderMessage() {
    const n = document.getElementById('secureMessage');
    if (n) { n.textContent = ui.message; n.classList.toggle('secure-error', ui.error); }
  }

  const when = (ms) => new Date(ms).toLocaleString();
  const detailsText = (d) => [`${d.totalPieces} pieces`, `PAB $${d.estimatedPabUsd.toFixed(2)}`, `BrickLink $${d.estimatedBlUsd.toFixed(2)}`, `Legal ${d.legalScore}/100`, `${d.completedStepsCount} steps done`,
    d.sourceLabel ? `Source: ${d.sourceLabel}` : null, d.createdAt !== null ? `Created ${when(d.createdAt)}` : null, d.updatedAt !== null ? `Updated ${when(d.updatedAt)}` : null].filter(Boolean).join(' · ');

  function projectRow(p) {
    const key = `delete:${p.project}`;
    const actions = ui.confirm === key
      ? [el('span', { class: 'hint', text: 'Delete this project from your sync file on every device?' }), button('Delete', () => remove(p), 'btn danger', { id: 'secureDeleteYes' }), button('Keep', () => { ui.confirm = null; render(); }, 'btn ghost')]
      : [p.hasLayout || p.canRebuild ? button(p.hasLayout ? 'Open' : 'Rebuild from sample', () => open(p, p.heads[0]), 'btn ghost', { 'data-secure-open': p.project }) : null,
        p.versions.length > 1 ? button(ui.historyOf === p.project ? 'Hide history' : `History (${p.versions.length - 1})`, () => { ui.historyOf = ui.historyOf === p.project ? null : p.project; render(); }, 'btn ghost', { 'data-secure-history': p.project }) : null,
        button('Delete', () => { ui.confirm = key; render(); }, 'btn ghost', { 'data-secure-delete': p.project })];
    const history = ui.historyOf === p.project ? el('div', { class: 'iterations', 'data-secure-iterations': p.project },
      ...p.versions.slice(1).map((v, i) => el('div', { class: 'iteration' },
        el('span', { text: `Iteration ${p.versions.length - 1 - i}: ${v.title} · ${v.width}×${v.height} · ${when(v.updatedAt)}` }),
        v.hasGrid ? button('Open', () => open(p, v.version), 'btn ghost', { 'data-secure-open-version': v.version }) : null))) : null;
    const box = el('input', { type: 'checkbox', class: 'bulk-check', 'data-secure-select': p.project, 'aria-label': `Select ${p.title || 'Untitled'}`, ...(picked.has(p.project) ? { checked: '' } : {}), ...(ui.busy ? { disabled: '' } : {}),
      onchange: () => { picked.toggle(p.project); render(); } });
    return el('div', { class: 'list-item', 'data-secure-project': p.project }, box,
      el('div', { class: 'bulk-body' }, el('strong', { class: 'saved-title', text: p.title || 'Untitled' }), el('p', { text: `${p.width}×${p.height} studs · ${when(p.updatedAt)}` }),
        p.details ? el('p', { class: 'hint', 'data-secure-details': '', text: detailsText(p.details) }) : null,
        p.hasLayout ? null : el('p', { class: 'hint', 'data-secure-nolayout': '', text: p.canRebuild ? 'Details only. No layout is stored, but it can be rebuilt from its built-in sample.' : 'Details only. No layout is stored, so there is nothing to open.' }), history),
      el('div', { class: 'list-actions' }, ...actions.filter(Boolean)));
  }

  function bulkBar() {
    const all = (ui.projects ?? []).map((p) => p.project);
    if (!all.length) return null;
    const chosen = picked.ids().filter((id) => all.includes(id));
    if (ui.confirm === 'bulk:selected' || ui.confirm === 'bulk:all') {
      const ids = ui.confirm === 'bulk:all' ? all : chosen;
      return el('div', { class: 'secure-conflict', id: 'secureBulkConfirm' },
        el('p', { class: 'secure-warning', text: `Delete ${plural(ids.length, 'project')}? ${ids.length === 1 ? 'It is' : 'They are'} removed from your encrypted sync file on every synced device. Google Drive keeps earlier versions of that file for a limited time, so ${ids.length === 1 ? 'it' : 'they'} may still be recoverable from its version history for a while.` }),
        el('div', { class: 'btn-row' }, button(`Delete ${plural(ids.length, 'project')}`, () => removeMany(ids), 'btn danger', { id: 'secureBulkYes' }), button('Keep', () => { ui.confirm = null; render(); }, 'btn ghost', { id: 'secureBulkNo' })));
    }
    const every = allSelected(picked, all);
    return el('div', { class: 'bulk-bar' },
      el('label', { class: 'switch' }, el('input', { type: 'checkbox', id: 'secureSelectAll', ...(every ? { checked: '' } : {}), ...(ui.busy ? { disabled: '' } : {}), onchange: (e) => { picked.setAll(all, e.target.checked); render(); } }), el('span', { text: 'Select all' })),
      button(`Delete selected (${chosen.length})`, () => { ui.confirm = 'bulk:selected'; render(); }, 'btn ghost', { id: 'secureDeleteSelected', ...(chosen.length ? {} : { disabled: '' }) }),
      button(`Delete all (${all.length})`, () => { ui.confirm = 'bulk:all'; render(); }, 'btn ghost', { id: 'secureDeleteAll' }));
  }

  function earlierCopies() {
    const head = [el('h3', { text: 'Earlier copies in Google Drive' }),
      el('p', { class: 'hint', text: "Google Drive keeps earlier copies of your sync file for about 30 days. Look inside one to bring back a project as its own new save. Your current projects aren't changed." })];
    if (!ui.copies) return [...head, el('div', { class: 'btn-row' }, button('Show earlier copies', loadCopies, 'btn ghost', { id: 'secureCopies' }))];
    if (ui.copy) {
      const now = new Map((ui.projects ?? []).map((p) => [p.project, p.heads[0]]));
      return [...head, el('p', {}, el('strong', { text: `Copy from ${new Date(ui.copy.modifiedTime).toLocaleString()}` })),
        ui.copyProjects.length ? null : el('p', { class: 'hint', text: 'This copy had no projects.' }),
        el('div', { class: 'list', id: 'secureCopyProjects' }, ...ui.copyProjects.map((p) => {
          const same = now.get(p.project) === p.heads[0];
          return el('div', { class: 'list-item' }, el('div', { class: 'bulk-body' }, el('strong', { class: 'saved-title', text: p.title || 'Untitled' }), el('p', { text: `${p.width}×${p.height} studs · ${when(p.updatedAt)}${same ? ' · same as now' : ''}` })),
            el('div', { class: 'list-actions' }, same ? null : button('Restore', () => restoreCopy(p), 'btn ghost', { 'data-secure-restore': p.project })));
        })),
        el('div', { class: 'btn-row' }, button('Back to the list of copies', () => { ui.copy = null; ui.copyProjects = []; render(); }, 'btn ghost'))];
    }
    return [...head, el('div', { class: 'list', id: 'secureCopyList' }, ...ui.copies.slice(0, 40).map((c) => el('div', { class: 'list-item' },
      el('div', { class: 'bulk-body' }, el('span', { text: new Date(c.modifiedTime).toLocaleString() })),
      el('div', { class: 'list-actions' }, button('Look inside', () => openCopy(c), 'btn ghost', { 'data-secure-copy': c.id }))))),
    el('div', { class: 'btn-row' }, button('Hide earlier copies', () => { ui.copies = null; ui.copy = null; ui.copyProjects = []; render(); }, 'btn ghost'))];
  }

  function body() {
    if (!clientId) return [el('p', { id: 'secureUnconfigured', class: 'hint', text: "Drive auto-save isn't configured yet." })];
    if (ui.step === 'intro') {
      return [el('p', { class: 'hint', text: 'Keep your projects in sync through one encrypted file in App Backups / StudCraft on your Google Drive. It is encrypted on this device first. Google asks for Drive access only when you connect here.' }),
        prefs.get(PREF) === '1' ? el('p', { class: 'hint', text: 'Auto-save is on but paused. Connect to resume. Your edits are kept in an encrypted draft on this device.' }) : null,
        el('div', { class: 'btn-row' }, button('Connect Google Drive', connect, 'btn', { id: 'secureConnect', onpointerenter: () => auth.prepare() }))];
    }
    if (ui.step === 'setup') {
      return [el('p', { class: 'secure-warning', text: LOST_PASSPHRASE_WARNING }),
        field('securePass', `New passphrase (${MIN_PASSPHRASE}+ characters)`, 'new-password'), field('securePass2', 'Enter it again', 'new-password'),
        el('label', { class: 'switch' }, el('input', { id: 'secureAck', type: 'checkbox' }), el('span', { text: 'I understand a lost passphrase means my encrypted projects are gone.' })),
        el('div', { class: 'btn-row' }, button('Create encrypted sync file', setup, 'btn', { id: 'secureSetup' }))];
    }
    if (ui.step === 'unlock') {
      return [el('p', { class: 'hint', text: 'Your Drive already has a StudCraft sync file. Enter its passphrase or recovery code once, and this browser stays joined.' }), field('securePass', 'Passphrase or recovery code', 'current-password'), el('div', { class: 'btn-row' }, button('Join', unlock, 'btn', { id: 'secureUnlock' })), el('p', { class: 'hint', text: LOST_PASSPHRASE_WARNING })];
    }
    const auto = el('input', { id: 'secureAuto', type: 'checkbox', onchange: (e) => setAuto(e.target.checked) });
    auto.checked = prefs.get(PREF) === '1';
    const image = el('input', { id: 'secureImage', type: 'checkbox', onchange: (e) => prefs.set(IMAGE_PREF, e.target.checked ? '1' : '0') });
    image.checked = prefs.get(IMAGE_PREF) === '1';
    const change = ui.changing ? el('div', { class: 'secure-form' }, field('secureOld', 'Current passphrase', 'current-password'), field('securePass', 'New passphrase', 'new-password'), field('securePass2', 'Enter it again', 'new-password'), el('p', { class: 'hint', text: LOST_PASSPHRASE_WARNING }),
      el('div', { class: 'btn-row' }, button('Change passphrase', changePass, 'btn', { id: 'secureChange' }), button('Cancel', () => { ui.changing = false; render(); }, 'btn ghost'))) : null;
    const moved = ui.verified.length ? (ui.confirm === 'originals'
      ? el('div', { class: 'secure-conflict' }, el('p', { class: 'secure-warning', text: `Permanently delete ${ui.verified.length} plaintext original${ui.verified.length === 1 ? '' : 's'} from the Cloud Library? The verified encrypted copies stay in Drive. This cannot be undone.` }),
        el('div', { class: 'btn-row' }, button('Delete originals', deleteMoved, 'btn danger', { id: 'secureDeleteOriginalsYes' }), button('Keep originals', () => { ui.confirm = null; render(); }, 'btn ghost')))
      : button(`Delete ${ui.verified.length} plaintext original${ui.verified.length === 1 ? '' : 's'}…`, () => { ui.confirm = 'originals'; render(); }, 'btn ghost', { id: 'secureDeleteOriginals' })) : null;
    const recovery = ui.recovery ? el('div', { class: 'secure-conflict' },
      el('p', { class: 'secure-warning', text: 'Save this recovery code somewhere safe. It is shown only once, and it can unlock your projects if you forget your passphrase.' }),
      el('p', {}, el('strong', { id: 'secureRecovery', text: ui.recovery })),
      el('div', { class: 'btn-row' }, button('I saved it', () => { ui.recovery = null; render(); }, 'btn ghost', { id: 'secureRecoveryDone' }))) : null;
    const legacy = ui.hasLegacy ? [el('h3', { text: 'Older encrypted saves' }),
      el('p', { class: 'hint', text: 'Enter the passphrase you used for your older encrypted saves to bring their latest versions in. The older files stay in Drive.' }),
      field('secureLegacyPass', 'Older passphrase', 'off'),
      el('div', { class: 'btn-row' }, button('Import older saves', importLegacy, 'btn ghost', { id: 'secureLegacyImport' }))] : [];
    return [
      recovery,
      el('label', { class: 'switch' }, auto, el('span', { text: 'Auto-save changes to saved projects' })),
      el('p', { class: 'hint', text: 'New mosaics are saved only when you press Save in Studio and give them a name.' }),
      el('label', { class: 'switch' }, image, el('span', { text: 'Include the source image (up to 3 MB)' })),
      el('p', { id: 'secureDetail', class: 'hint', text: ui.detail }),
      auth.connected() ? null : button('Reconnect Google Drive', reconnect, 'btn', { id: 'secureReconnect' }),
      el('div', { class: 'btn-row' }, button('Sync now', () => { if (!saver.enabled) { saver.enable().then(() => saver.flush()).then(() => { if (prefs.get(PREF) !== '1') saver.disable(); return refresh(); }).then(render).catch((e) => say(friendly(e), true)); } else saver.flush().then(refresh).then(render).catch((e) => say(friendly(e), true)); }, 'btn', { id: 'secureSaveNow' }),
        button('Check for changes', () => work('Syncing…', async () => { await sync.syncNow(); await refresh(); ui.message = ''; }), 'btn ghost', { id: 'secureRefresh' }),
        button('Change passphrase', () => { ui.changing = true; render(); }, 'btn ghost'),
        button('Lock / forget on this device', lockDevice, 'btn ghost', { id: 'secureLock' })),
      change,
      el('h3', { text: 'Encrypted projects' }),
      ui.unreadable ? el('p', { class: 'hint', text: `${ui.unreadable} sync file${ui.unreadable === 1 ? '' : 's'} could not be read and ${ui.unreadable === 1 ? 'was' : 'were'} left alone.` }) : null,
      bulkBar(),
      el('div', { id: 'secureProjects', class: 'list' }, ...(ui.projects ?? []).map(projectRow)),
      ui.projects?.length === 0 ? el('p', { class: 'hint', text: 'No encrypted projects yet.' }) : null,
      ...earlierCopies(),
      ...legacy,
      el('h3', { text: 'Cloud Library' }),
      el('p', { class: 'hint', text: 'Cloud Library items in Firestore are not end-to-end encrypted. Moving copies them here and checks each copy. Originals stay. You can delete an original separately only when its full mosaic was verified.' }),
      el('div', { class: 'btn-row' }, button('Move to encrypted storage', move, 'btn ghost', { id: 'secureMove' }), moved),
    ];
  }

  function render() {
    host.replaceChildren(...[
      el('div', { class: 'row-between' }, el('h2', { text: 'Encrypted Drive saves' }), el('span', { id: 'secureStatus', class: 'pill', 'data-state': ui.status, text: STATUS[ui.status] })),
      durable ? null : el('p', { class: 'hint', text: 'This browser is blocking private storage, so drafts and queued saves last only until this tab closes.' }),
      ui.needsFolder ? folderChooser() : null,
      ...body().filter(Boolean),
      el('p', { id: 'secureMessage', class: `hint${ui.error ? ' secure-error' : ''}`, role: 'status', text: ui.message }),
    ].filter(Boolean));
  }

  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saver?.flush(); else tick(); });
  window.addEventListener('focus', () => { tick(); });
  setInterval(() => { tick(); }, SYNC_EVERY_MS);
  window.addEventListener('online', () => saver?.drain());
  window.addEventListener('pagehide', () => { saver?.flush(); });
  render();

  return {
    configured: Boolean(clientId),
    /** Signing out of StudCraft also ends this tab's Drive session. Encrypted data stays. */
    disconnect() {
      saver?.disable(); saver = null; sync = null; drive = null; forget();
      auth?.forget();
      Object.assign(ui, { step: 'intro', projects: null, verified: [], confirm: null, message: '', status: 'off', detail: '', changing: false, recovery: null, hasLegacy: false, historyOf: null, copies: null, copy: null, copyProjects: [] });
      render();
    },
    prepareDrive: () => auth?.prepare(),
    /** The settings backup hit the same missing folder. */
    noteNoFolder() { ui.needsFolder = true; render(); },
    /** For Settings: opens the picker (or agrees to a new App Backups) and returns what happened. */
    async chooseDriveFolder() { await chooseDriveFolder(); return { message: ui.message, error: ui.error, needsFolder: ui.needsFolder }; },
    async makeNewBackupsFolder() { await makeNewBackupsFolder(); return { message: ui.message, error: ui.error, needsFolder: ui.needsFolder }; },
    /** Connects from a click and returns the Drive client and this account's private store, for the settings backup. */
    async settingsDrive() {
      if (!auth) throw new DriveError('fatal');
      if (!auth.connected()) await auth.connect();
      drive ??= makeDrive();
      return { drive, kv: ownerKv(kv, await ownerHash(await drive.ownerId())) };
    },
    touch: () => { if (named) saver?.touch(); },
    newProject: () => forget(),
    setProject: (id) => { project = id; named = Boolean(ui.projects?.some((p) => p.project === id)); name = named ? ui.projects.find((p) => p.project === id).title : null; saveState(); },
    /** Renames the current mosaic. A saved one syncs the new name; an unsaved one keeps it for Save. */
    rename: (title) => { name = title; saveState(); if (named) saver?.touch(); },
    saved: () => named,
    currentName: () => name,
    /** Saves the current mosaic under a name the person typed. Resolves to a message and whether it failed. */
    async save(title) {
      if (!title) return { error: true, message: 'Type a name to save this mosaic.' };
      if (isSample()) return { error: true, message: SAMPLE_NOT_SAVED };
      if (!sync || !saver || ui.step !== 'ready') return { error: true, message: 'Connect Google Drive in the Library tab to save. Nothing was saved.' };
      named = true; name = title; saveState();
      try {
        const wasOn = saver.enabled;
        if (!wasOn) await saver.enable();
        await saver.flush();
        if (!wasOn) saver.disable();
        await refresh(); render();
        return { error: false, message: `Saved “${title}”.` };
      } catch (e) { return { error: true, message: friendly(e) }; }
    },
    project: () => project,
    /** Cloud Library ids that already have an encrypted copy. Empty when not connected or locked. */
    copiedFromLibrary: async (ids) => (sync?.unlocked ? sync.copiedFrom(ids).catch(() => new Set()) : new Set()),
  };
}
