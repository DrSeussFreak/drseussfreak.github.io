// The smallest Drive v3 client for encrypted saves. It only uses files this app created (drive.file).
const API = 'https://www.googleapis.com/drive/v3/files';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size,createdTime,appProperties';
const FOLDER = 'application/vnd.google-apps.folder';
const SAFE_ID = /^[A-Za-z0-9_-]{1,200}$/;
const REVISION_ID = /^[A-Za-z0-9_+/=-]{1,300}$/;
const SAFE_PROP = /^[a-z0-9]{1,64}$/;

export class DriveError extends Error {
  constructor(kind, status = 0, reason = '') { super(`Drive ${kind}`); this.kind = kind; this.status = status; this.reason = reason; }
}

/** Google's short error code only, such as "invalidQuery". It holds no file or account data. */
function googleReason(body) {
  try {
    const reason = JSON.parse(body)?.error?.errors?.[0]?.reason;
    return typeof reason === 'string' && /^[A-Za-z0-9_]{1,60}$/.test(reason) ? reason : '';
  } catch { return ''; }
}

function classify(status, body) {
  const reason = googleReason(body);
  if (status === 401) return new DriveError('auth', status, reason);
  if (status === 404) return new DriveError('notfound', status, reason);
  if (status === 429 || status >= 500) return new DriveError('retry', status, reason);
  if (status === 403 && /rateLimit|userRateLimit|backendError/.test(body)) return new DriveError('retry', status, reason);
  return new DriveError('fatal', status, reason);
}

/**
 * rememberedFolder/rememberFolder keep the folder picked on this device, so later saves go there before any StudCraft
 * file exists in it.
 */
export function createDriveRest({ getToken, fetchFn = (...a) => globalThis.fetch(...a), rememberedFolder = async () => null, rememberFolder = async () => {} }) {
  let folder = null;
  let allowNewTop = false;

  async function call(url, init = {}, retried = false) {
    const token = await getToken(false);
    if (!token) throw new DriveError('auth');
    let res;
    try {
      res = await fetchFn(url, { ...init, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}` } });
    } catch { throw new DriveError('offline'); }
    if (res.status === 401 && !retried) { await getToken(true, token); return call(url, init, true); }
    if (!res.ok) throw classify(res.status, await res.text().catch(() => ''));
    return res;
  }
  const json = async (url, init) => (await call(url, init)).json();
  async function download(url, headers, maxBytes) {
    const res = await call(url, { headers });
    const declared = Number(res.headers.get('content-length') ?? 0);
    if (declared > maxBytes) throw new DriveError('fatal');
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length > maxBytes) throw new DriveError('fatal');
    return bytes;
  }

  async function findFolder(name, parent) {
    const inParent = parent ? ` and '${parent}' in parents` : '';
    const q = `name='${name}' and mimeType='${FOLDER}'${inParent} and trashed=false`;
    const out = await json(`${API}?q=${encodeURIComponent(q)}&pageSize=1&orderBy=createdTime&fields=files(id)`);
    const id = out.files?.[0]?.id;
    if (id !== undefined && !SAFE_ID.test(id)) throw new DriveError('fatal');
    return id ?? null;
  }
  async function makeFolder(name, parent) {
    const out = await json(`${API}?fields=id`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, mimeType: FOLDER, parents: [parent] }) });
    if (!SAFE_ID.test(out.id ?? '')) throw new DriveError('fatal');
    return out.id;
  }
  /** With drive.file, one client may see a file but not the folder another client made. Reuse that file's folder. */
  async function siblingFolder() {
    const q = "(name='studcraft-data.enc' or name='studcraft-settings.vault') and trashed=false";
    const out = await json(`${API}?q=${encodeURIComponent(q)}&pageSize=5&fields=files(parents)`);
    for (const f of out.files ?? []) if (SAFE_ID.test(f.parents?.[0] ?? '')) return f.parents[0];
    return null;
  }
  /**
   * STRICT: StudCraft saves only in App Backups/StudCraft. True when a folder is at the top of My Drive or inside a folder
   * with any other name, such as "App Backups (1)". A folder or parent StudCraft can't see is fine: with drive.file, that
   * is what an App Backups made by another app looks like.
   */
  async function misplaced(id) {
    const look = async (x) => { try { return await json(`${API}/${x}?fields=${encodeURIComponent('id,name,parents')}`); } catch (e) { if (e?.kind === 'notfound') return null; throw e; } };
    const o = await look(id);
    if (!o) return false;
    if (o.name !== 'StudCraft' || (await findFolder('StudCraft', 'root')) === id) return true;
    const up = SAFE_ID.test(o.parents?.[0] ?? '') ? await look(o.parents[0]) : null;
    return !!up && up.name !== 'App Backups';
  }
  async function isLiveFolder(id) {
    try {
      const o = await json(`${API}/${id}?fields=${encodeURIComponent('id,mimeType,trashed')}`);
      return o.mimeType === FOLDER && o.trashed !== true;
    } catch (e) { if (e?.kind === 'notfound') return false; throw e; }
  }
  /**
   * drive.file only shows folders this app made. When no App Backups is visible, ask the person rather than make a
   * second one next to the App Backups another app made: they pick it (useFolder) or agree to a new one.
   */
  async function ensureFolder() {
    if (folder) return folder;
    const sibling = await siblingFolder();
    if (sibling && !(await misplaced(sibling))) { folder = sibling; return folder; }
    const remembered = await rememberedFolder();
    if (typeof remembered === 'string' && SAFE_ID.test(remembered) && await isLiveFolder(remembered) && !(await misplaced(remembered))) { folder = remembered; return folder; }
    // StudCraft's own folder, wherever it is: drive.file may hide the App Backups it sits in.
    const own = await findFolder('StudCraft', null);
    if (own && !(await misplaced(own))) { folder = own; return folder; }
    let top = await findFolder('App Backups', 'root');
    if (!top) {
      if (!allowNewTop) throw new DriveError('nofolder');
      top = await makeFolder('App Backups', 'root');
    }
    folder = (await findFolder('StudCraft', top)) ?? await makeFolder('StudCraft', top);
    return folder;
  }

  const VAULT_FIELDS = 'id,name,modifiedTime,version,headRevisionId';

  return {
    /** Finds by name alone, because this client may not see the folders. drive.file limits results to StudCraft's files. */
    async findVault(name) {
      const q = `name='${name}' and trashed=false`;
      const out = await json(`${API}?q=${encodeURIComponent(q)}&orderBy=modifiedTime desc&pageSize=1&fields=files(${VAULT_FIELDS})`);
      const file = out.files?.[0];
      if (!file) return null;
      if (!SAFE_ID.test(file.id ?? '')) throw new DriveError('fatal');
      return file;
    },
    /** Every file with this name, without creating folders. */
    async findAll(name) {
      const q = `name='${name}' and trashed=false`;
      const out = await json(`${API}?q=${encodeURIComponent(q)}&orderBy=createdTime&pageSize=20&fields=files(${VAULT_FIELDS})`);
      return (out.files ?? []).filter((f) => SAFE_ID.test(f.id ?? ''));
    },
    async createVault(name, bytes) {
      const parent = await ensureFolder();
      const boundary = `sc${crypto.randomUUID().replaceAll('-', '')}`;
      const encoder = new TextEncoder();
      const start = encoder.encode(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name, parents: [parent], mimeType: 'application/json' })}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n`);
      const end = encoder.encode(`\r\n--${boundary}--`);
      const body = new Uint8Array(start.length + bytes.length + end.length);
      body.set(start); body.set(bytes, start.length); body.set(end, start.length + bytes.length);
      return json(`https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=${VAULT_FIELDS}`, { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body });
    },
    async updateVault(id, bytes) {
      if (!SAFE_ID.test(id)) throw new DriveError('fatal');
      return json(`https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media&fields=${VAULT_FIELDS}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: bytes });
    },
    async list(props) {
      const filters = Object.entries(props).map(([k, v]) => {
        if (!SAFE_PROP.test(k) || !SAFE_PROP.test(v)) throw new DriveError('fatal');
        return `appProperties has { key='${k}' and value='${v}' }`;
      });
      const q = ['trashed=false', ...filters].join(' and ');
      const files = [];
      let page = '';
      for (let i = 0; i < 25; i++) {
        const out = await json(`${API}?q=${encodeURIComponent(q)}&pageSize=200&fields=nextPageToken,files(id,name,size,createdTime,appProperties)${page ? `&pageToken=${encodeURIComponent(page)}` : ''}`);
        for (const f of out.files ?? []) if (SAFE_ID.test(f.id ?? '')) files.push(f);
        page = out.nextPageToken ?? '';
        if (!page) break;
      }
      return files;
    },
    /** Earlier copies of a file that Google Drive keeps, oldest first. */
    async revisions(id) {
      if (!SAFE_ID.test(id)) throw new DriveError('fatal');
      const out = []; let page = null;
      do {
        const r = await json(`${API}/${id}/revisions?pageSize=200&fields=${encodeURIComponent('nextPageToken,revisions(id,modifiedTime,size)')}${page ? `&pageToken=${encodeURIComponent(page)}` : ''}`);
        for (const v of r.revisions ?? []) if (REVISION_ID.test(v.id ?? '')) out.push({ id: v.id, modifiedTime: String(v.modifiedTime ?? ''), size: Number(v.size ?? 0) });
        page = r.nextPageToken || null;
      } while (page && out.length < 1000);
      return out;
    },
    async readRevision(id, revision, { maxBytes }) {
      if (!SAFE_ID.test(id) || !REVISION_ID.test(revision)) throw new DriveError('fatal');
      return download(`${API}/${id}/revisions/${encodeURIComponent(revision)}?alt=media`, {}, maxBytes);
    },
    async read(id, { rangeEnd, maxBytes }) {
      if (!SAFE_ID.test(id)) throw new DriveError('fatal');
      const headers = rangeEnd === undefined ? {} : { Range: `bytes=0-${rangeEnd}` };
      return download(`${API}/${id}?alt=media`, headers, maxBytes);
    },
    async create(name, appProperties, bytes) {
      const parent = await ensureFolder();
      const boundary = `sc${crypto.randomUUID().replaceAll('-', '')}`;
      const head = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name, parents: [parent], mimeType: 'application/octet-stream', appProperties })}\r\n--${boundary}\r\nContent-Type: application/octet-stream\r\n\r\n`;
      const encoder = new TextEncoder();
      const start = encoder.encode(head);
      const end = encoder.encode(`\r\n--${boundary}--`);
      const body = new Uint8Array(start.length + bytes.length + end.length);
      body.set(start); body.set(bytes, start.length); body.set(end, start.length + bytes.length);
      return json(UPLOAD, { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body });
    },
    async trash(id) {
      if (!SAFE_ID.test(id)) throw new DriveError('fatal');
      await call(`${API}/${id}?fields=id`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ trashed: true }) });
    },
    /** A stable, non-personal account id, so one browser profile never mixes two Google accounts' keys. */
    async ownerId() {
      const out = await json('https://www.googleapis.com/drive/v3/about?fields=user(permissionId)');
      const id = out?.user?.permissionId;
      if (typeof id !== 'string' || !id || id.length > 200) throw new DriveError('fatal');
      return id;
    },
    forgetFolder() { folder = null; },
    /** A folder picked in Google's folder picker: App Backups, or App Backups / StudCraft. */
    async useFolder(id) {
      if (!SAFE_ID.test(id ?? '')) throw new DriveError('fatal');
      const o = await json(`${API}/${id}?fields=${encodeURIComponent('id,name,mimeType,trashed')}`);
      if (o.mimeType !== FOLDER || o.trashed === true) throw new DriveError('nofolder');
      if (o.name !== 'App Backups' && (o.name !== 'StudCraft' || await misplaced(id))) throw new DriveError('nofolder');
      const near = o.name === 'StudCraft' ? null : await siblingFolder();
      // Another StudCraft client may have made App Backups / StudCraft, which stays hidden here even after the pick.
      // Its files are visible, though, so their folder is the one to use; only make one when there is none.
      const f = o.name === 'StudCraft' ? id : (await findFolder('StudCraft', id)) ?? (near && !(await misplaced(near)) ? near : null) ?? await makeFolder('StudCraft', id);
      folder = f;
      await rememberFolder(f);
    },
    /** Lets the next save make a new App Backups folder in My Drive. */
    allowNewBackupsFolder() { allowNewTop = true; },
  };
}

/** Google Identity Services token flow. The token stays in this closure and is never stored. */
export function createGisAuth({ clientId, documentRef = document }) {
  let token = null; let expires = 0; let client = null; let loading = null; let pending = null;
  const load = () => {
    loading ??= new Promise((resolve, reject) => {
      if (globalThis.google?.accounts?.oauth2) { resolve(); return; }
      const script = documentRef.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.onload = resolve;
      script.onerror = () => { loading = null; reject(new DriveError('offline')); };
      documentRef.head.append(script);
    });
    return loading;
  };
  const ensureClient = async () => {
    await load();
    client ??= globalThis.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/drive.file',
      include_granted_scopes: false,
      callback: (r) => {
        const done = pending; pending = null;
        if (r?.access_token && globalThis.google.accounts.oauth2.hasGrantedAllScopes(r, 'https://www.googleapis.com/auth/drive.file')) {
          token = r.access_token;
          expires = Date.now() + Math.max(0, (Number(r.expires_in) || 3600) - 60) * 1000;
          done?.resolve(token);
        } else done?.reject(new DriveError('auth'));
      },
      error_callback: () => { const done = pending; pending = null; done?.reject(new DriveError('auth')); },
    });
    return client;
  };
  return {
    prepare: () => load().catch(() => {}),
    /** Must run from a click, because it can open Google's consent window. */
    async connect() {
      const c = await ensureClient();
      return new Promise((resolve, reject) => { pending = { resolve, reject }; c.requestAccessToken({ prompt: token ? '' : 'consent' }); });
    },
    /** Background saves never open a window. An expired token shows Reconnect instead. */
    async getToken(refresh, stale) {
      if (refresh && token === stale) { token = null; expires = 0; }
      return token && Date.now() < expires ? token : null;
    },
    connected: () => Boolean(token) && Date.now() < expires,
    /** Drops the token from memory. The Google grant itself stays until the person removes it. */
    forget() { token = null; expires = 0; },
  };
}
