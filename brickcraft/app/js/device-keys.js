// AI keys and model choices, remembered per signed-in account on this browser without a passphrase.
// They are encrypted with an AES-GCM key that IndexedDB holds as a non-extractable CryptoKey: page code can use it
// but nothing can read it out, so the stored copy is useless if copied off the device.
import { toHex } from './secure-format.js?v=c65ae52dd3';
import { LEGACY_DEFAULTS } from './model-lists.js?v=c65ae52dd3';

const KEY_NAME = 'deviceAiKey';
const MAX_BYTES = 64 * 1024;

export async function accountScope(uid) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`brickcraft-user:${uid}`));
  return toHex(new Uint8Array(digest).slice(0, 16));
}

/** Only known fields survive, so a damaged or old record can't inject anything else. */
export function cleanAi(v) {
  if (!v || typeof v !== 'object') return null;
  const text = (s, max) => (typeof s === 'string' && s.length <= max && !/[\u0000-\u001f]/.test(s) ? s : '');
  const keys = {};
  for (const p of ['gemini', 'claude', 'openai']) { const k = text(v.keys?.[p], 400).trim(); if (k) keys[p] = k; }
  const enabled = Array.isArray(v.enabled) ? ['gemini', 'claude', 'openai'].filter((p) => v.enabled.includes(p)) : [];
  // `picked` marks settings saved by dropdowns, where an empty model really means Recommended.
  const picked = v.models?.picked === true;
  const model = (p) => { const m = text(v.models?.[p], 80); return !picked && m === LEGACY_DEFAULTS[p] ? '' : m; };
  return {
    keys,
    enabled,
    models: { gemini: model('gemini'), claude: model('claude'), openai: model('openai'), ...(picked ? { picked: true } : {}) },
    order: /^[a-z,]{1,40}$/.test(v.order ?? '') ? v.order : '',
    // Your Brick Checker web app address (not its sign-in, which stays on each device).
    trackerUrl: /^https:\/\/script\.google\.com\/macros\/[A-Za-z0-9_/-]{1,300}\/exec$/.test(v.trackerUrl ?? '') ? v.trackerUrl : '',
    updatedAt: Number.isFinite(v.updatedAt) && v.updatedAt > 0 ? v.updatedAt : 0,
  };
}

export function createDeviceKeys(kv) {
  let key = null;
  const deviceKey = async () => {
    key ??= await kv.setIfAbsent(KEY_NAME, await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']));
    return key;
  };
  const aad = (scope) => new TextEncoder().encode(`brickcraft-ai-keys\n1\n${scope}`);
  return {
    async save(scope, ai) {
      const clean = cleanAi(ai);
      if (!clean) return;
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(scope) }, await deviceKey(), new TextEncoder().encode(JSON.stringify(clean))));
      await kv.set(`ai:${scope}`, { iv, data });
    },
    async load(scope) {
      const row = await kv.get(`ai:${scope}`);
      if (!row?.iv || !row?.data || row.data.length > MAX_BYTES) return null;
      try {
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: row.iv, additionalData: aad(scope) }, await deviceKey(), row.data);
        return cleanAi(JSON.parse(new TextDecoder().decode(plain)));
      } catch { return null; }
    },
    clear: (scope) => kv.del(`ai:${scope}`),
  };
}
