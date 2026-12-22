/**
 * "Get my key from Google": a one-off read-only Google Cloud grant (never stored) lists the account's API keys with
 * Google's API Keys API and reads the one the person picks. Same rules as the Mac and Android apps.
 */
export const KEY_SCOPE = 'https://www.googleapis.com/auth/cloud-platform.read-only';
const CRM = 'https://cloudresourcemanager.googleapis.com/v1/projects';
const KEYS = 'https://apikeys.googleapis.com/v2';
const GEMINI_SERVICE = 'generativelanguage.googleapis.com';
const MAX_PROJECTS = 60;

export class KeyFetchError extends Error {}

/** Where to make or copy a key, per AI. Same pages as the phone and Mac apps. */
export const KEY_PAGES = Object.freeze({
  gemini: 'https://aistudio.google.com/apikey',
  claude: 'https://platform.claude.com/settings/keys',
  openai: 'https://platform.openai.com/api-keys',
});

const disabled = (body) => body.includes('SERVICE_DISABLED') || body.includes('has not been used in project');
function problem(what, status, body) {
  if (status === 401) return 'Google sign-in expired. Try again.';
  if (disabled(body)) return "CBS Instructions's Google Cloud project needs the API Keys API and the Cloud Resource Manager API turned on (Google Cloud, APIs & Services). Then try again.";
  if (status === 403) return `Google didn't allow reading ${what} (HTTP 403). Your account needs permission to view API keys in that project.`;
  return `Google couldn't list ${what} (HTTP ${status}). Try again in a minute.`;
}

export function isGeminiKey(projectId, label, key) {
  const targets = (key?.restrictions?.apiTargets ?? []).map((t) => t?.service);
  // A key limited to certain APIs is a Gemini key only if Gemini is one of them (Firebase's auto-made keys sit in Gemini projects too).
  if (targets.length) return targets.includes(GEMINI_SERVICE);
  return String(projectId).startsWith('gen-lang-client') || /gemini|generative language/i.test(label);
}

/** [get](url) resolves { status, text } for an authorised GET. */
export function createKeyFinder(get) {
  const json = (t) => { try { return JSON.parse(t); } catch { return null; } };
  return {
    async list() {
      const projects = []; let page = '';
      do {
        const r = await get(`${CRM}?filter=${encodeURIComponent('lifecycleState:ACTIVE')}&pageSize=200${page ? `&pageToken=${encodeURIComponent(page)}` : ''}`);
        if (r.status !== 200) throw new KeyFetchError(problem('Google Cloud projects', r.status, r.text));
        const o = json(r.text) ?? {};
        for (const p of o.projects ?? []) if (p?.projectId) projects.push([p.projectId, p.name || p.projectId]);
        page = o.nextPageToken || '';
      } while (page && projects.length < 500);
      if (!projects.length) throw new KeyFetchError('This Google account has no Google Cloud projects, so it has no API keys yet. Get a key at aistudio.google.com/apikey first.');
      const keys = []; let first = null;
      for (const [id, title] of projects.slice(0, MAX_PROJECTS)) {
        const r = await get(`${KEYS}/projects/${encodeURIComponent(id)}/locations/global/keys?pageSize=300`);
        if (r.status !== 200) { if (r.status === 403 && disabled(r.text)) throw new KeyFetchError(problem('API keys', r.status, r.text)); first ??= problem('API keys', r.status, r.text); continue; }
        for (const k of json(r.text)?.keys ?? []) {
          if (!k?.name || k.deleteTime) continue;
          const label = k.displayName?.trim() || k.name.split('/').pop();
          keys.push({ name: k.name, label, project: title, gemini: isGeminiKey(id, label, k) });
        }
      }
      if (!keys.length) throw new KeyFetchError(first ?? 'No API keys were found in your Google Cloud projects. Get a key at aistudio.google.com/apikey first.');
      return keys.sort((a, b) => Number(b.gemini) - Number(a.gemini));
    },
    async read(key) {
      const r = await get(`${KEYS}/${key.name}/keyString`);
      if (r.status !== 200) throw new KeyFetchError(problem('the key', r.status, r.text));
      const s = json(r.text)?.keyString;
      if (!s) throw new KeyFetchError("Google didn't return the key.");
      return s;
    },
  };
}

/** Asks Google (from a click) for a one-off read-only token with Google Identity Services. */
export async function requestKeyToken(clientId, documentRef = document) {
  if (!globalThis.google?.accounts?.oauth2) {
    await new Promise((resolve, reject) => {
      const s = documentRef.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = resolve;
      s.onerror = () => reject(new KeyFetchError("Google sign-in couldn't load. You may be offline."));
      documentRef.head.append(s);
    });
  }
  return new Promise((resolve, reject) => {
    const client = globalThis.google.accounts.oauth2.initTokenClient({
      client_id: clientId, scope: KEY_SCOPE, include_granted_scopes: false,
      callback: (r) => (r?.access_token && globalThis.google.accounts.oauth2.hasGrantedAllScopes(r, KEY_SCOPE)) ? resolve(r.access_token) : reject(new KeyFetchError('Google Cloud access was not allowed.')),
      error_callback: () => reject(new KeyFetchError('Google sign-in was closed.')),
    });
    client.requestAccessToken({ prompt: 'consent' });
  });
}

export const bearerGet = (token, fetchFn = (...a) => globalThis.fetch(...a)) => async (url) => {
  const res = await fetchFn(url, { headers: { Authorization: `Bearer ${token}` } });
  return { status: res.status, text: await res.text() };
};

/** A one-off read-only token: Android asks natively (WebViews can't show Google's pages), elsewhere Google's popup. */
export function cloudKeyToken(clientId) {
  if (window.AndroidBridge?.googleCloudToken) {
    return new Promise((resolve, reject) => {
      window.__cbsCloud = (tok, err) => (tok ? resolve(tok) : reject(new KeyFetchError(err || 'Google access was not given.')));
      window.AndroidBridge.googleCloudToken(KEY_SCOPE);
    });
  }
  return requestKeyToken(clientId);
}
