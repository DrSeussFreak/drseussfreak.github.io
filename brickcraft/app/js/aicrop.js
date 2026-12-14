// AI crop: when a photo is added, Gemini finds the object and returns its outline as a mask. BrickCraft keeps only the
// object, on a transparent background, cropped close. Gemini only: this runs on every upload, so it never asks for Claude.

import { quotaReason, sendGemini } from './ai3d.js?v=5545dda150';

/** Set after a daily or free-tier refusal: AI crop stops asking until the page reloads. */
export class CropPaused extends Error {}
let paused = null;

const PROMPT = 'Give the segmentation mask for the single main object being photographed (for example a figure, toy, or model), ' +
  'including all of its parts (arms, legs, feet, ears, tail). Exclude the backdrop, the floor or table, shadows, reflections, ' +
  'and any app or screenshot interface such as bars, buttons, icons, or text. ' +
  'Output a JSON list with exactly one entry, with the keys "box_2d", "mask", and "label".';

const MAX_SEND = 1024;

function parse(text) { try { return JSON.parse(text); } catch { return null; } }
function stripFence(s) { return s.replace(/^\s*```(?:json)?\s*/i, '').replace(/\s*```\s*$/, ''); }

/** Validates one Gemini segmentation entry: box_2d is [y0, x0, y1, x1] on a 0..1000 scale; mask is a base64 PNG. */
export function readEntry(text) {
  const v = parse(stripFence(text));
  const list = Array.isArray(v) ? v : (v && typeof v === 'object' ? [v] : []);
  for (const e of list) {
    const b = e?.box_2d;
    if (!Array.isArray(b) || b.length !== 4 || !b.every((n) => Number.isFinite(n) && n >= 0 && n <= 1000)) continue;
    const [y0, x0, y1, x1] = b;
    if (y1 - y0 < 10 || x1 - x0 < 10) continue;
    let mask = typeof e.mask === 'string' ? e.mask.trim() : '';
    const m = /^data:image\/png;base64,([A-Za-z0-9+/=\r\n]+)$/.exec(mask);
    mask = m ? m[1].replace(/[\r\n]/g, '') : (/^[A-Za-z0-9+/=]+$/.test(mask) ? mask : '');
    if (mask.length > 8 * 1024 * 1024) mask = '';
    return { box: { y0, x0, y1, x1 }, mask };
  }
  return null;
}

function b64ToBytes(b64) { const s = atob(b64); const out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out; }

/** `call` and `helpers` are the same transport and model helpers the AI drawings use. */
const BOX_PROMPT = 'Find the single main object being photographed (for example a figure, toy, or model), including all of its parts. ' +
  'Exclude the backdrop, the floor or table, shadows, reflections, and any app or screenshot interface. ' +
  'Return ONLY a JSON list with exactly one entry: [{"box_2d": [ymin, xmin, ymax, xmax], "label": "..."}], with the coordinates scaled 0 to 1000.';

export function createAiCropper({ call, helpers }) {
  /** OpenAI's outline: a box only (no mask). */
  async function askOpenAi(b64, settings) {
    const body = { max_completion_tokens: 2000,
      messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: `data:image/png;base64,${b64}` } }, { type: 'text', text: BOX_PROMPT }] }] };
    const res = await call('openai', '/v1/chat/completions', { method: 'POST', body: { model: settings.models.model('openai'), ...body }, timeout: 45_000 });
    if (!res.ok) throw new Error(`OpenAI HTTP ${res.code}`);
    const entry = readEntry(parse(res.text)?.choices?.[0]?.message?.content ?? '');
    if (!entry) throw new Error("OpenAI didn't find the object");
    return entry;
  }

  /** Each AI in the user's order gets a turn (Claude skipped: it would ask before every photo). */
  async function askAny(b64, settings, order) {
    let last = new Error('no AI to crop with');
    for (const p of order) {
      try {
        if (p === 'gemini') return await ask(b64, settings);
        if (p === 'openai') return await askOpenAi(b64, settings);
      } catch (e) { last = e; }
    }
    throw last;
  }

  async function ask(b64, settings) {
    if (paused) throw new CropPaused(paused);
    const list = await call('gemini', '/v1beta/models?pageSize=200', { timeout: 10_000 });
    if (!list.ok) throw new Error(`Gemini couldn't list models (HTTP ${list.code}).`);
    const ids = (parse(list.text)?.models ?? [])
      .filter((m) => Array.isArray(m?.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent') && typeof m.name === 'string')
      .map((m) => m.name.replace(/^models\//, '')).filter((id) => /^[a-zA-Z0-9._-]{1,80}$/.test(id));
    const gone = settings.models.gone('gemini');
    const models = Array.from(helpers.orderTextModels(ids.filter((id) => !gone.has(id)), settings.models.model('gemini')));
    const deadline = Date.now() + 45_000;
    const body = {
      contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'image/png', data: b64 } }, { text: PROMPT }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
    };
    let last = 'no Gemini model available';
    for (const model of models.slice(0, 3)) {
      const left = deadline - Date.now();
      if (left < 5_000) { last = 'Gemini took too long'; break; }
      let res;
      try { res = await sendGemini(call, model, body, Math.min(left, 30_000)); } catch (e) { last = e.message; continue; }
      if (res.code === 404) settings.models.drop('gemini', model);
      if (!res.ok) { const q = quotaReason(res.code, res.text); if (q) { paused = q; throw new CropPaused(q); } last = res.code === 429 ? 'limit reached' : `HTTP ${res.code}`; if (!helpers.canTryNextModel(res.code, res.text)) break; continue; }
      const parts = parse(res.text)?.candidates?.[0]?.content?.parts ?? [];
      const text = parts.filter((p) => p?.thought !== true && typeof p?.text === 'string').map((p) => p.text).join('');
      const entry = readEntry(text);
      if (entry) return entry;
      last = "it didn't find the object";
    }
    throw new Error(last);
  }

  /** Gemini's outline of the object in `canvas` (w x h), as a mask: 1 = object. Throws with the reason. */
  async function outline(canvas, w, h) {
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
    const b64 = await new Promise((resolve) => { const fr = new FileReader(); fr.onload = () => resolve(String(fr.result).split(',')[1] ?? ''); fr.readAsDataURL(blob); });
    return lastSettings ? toMask(await ask(b64, lastSettings), w, h) : Promise.reject(new Error('no settings'));
  }
  let lastSettings = null;

  async function toMask({ box, mask }, w, h) {
    const bx0 = Math.floor((box.x0 / 1000) * w); const by0 = Math.floor((box.y0 / 1000) * h);
    const bw = Math.max(1, Math.ceil((box.x1 / 1000) * w) - bx0); const bh = Math.max(1, Math.ceil((box.y1 / 1000) * h) - by0);
    const out = new Uint8Array(w * h);
    let mb = null;
    if (mask) { try { mb = await createImageBitmap(new Blob([b64ToBytes(mask)], { type: 'image/png' })); } catch { mb = null; } }
    if (!mb) { for (let y = by0; y < Math.min(h, by0 + bh); y++) for (let x = bx0; x < Math.min(w, bx0 + bw); x++) out[y * w + x] = 1; return out; }
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const cx = c.getContext('2d', { willReadFrequently: true });
    cx.drawImage(mb, bx0, by0, bw, bh); mb.close();
    const d = cx.getImageData(0, 0, w, h).data;
    let kept = 0;
    for (let i = 0; i < w * h; i++) { const p = i * 4; if (d[p + 3] >= 128 && Math.max(d[p], d[p + 1], d[p + 2]) >= 128) { out[i] = 1; kept++; } }
    if (kept < w * h * 0.01) throw new Error('the outline it returned was empty');
    return out;
  }

  return {
    outline,
    use(settings) { lastSettings = settings; },
    /**
     * Returns PNG bytes of just the object (transparent around it, cropped with a small margin),
     * or throws with the reason. `bitmap` is the decoded photo.
     */
    async crop(bitmap, settings, order = ['gemini']) {
      const s = Math.min(1, MAX_SEND / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * s)); const h = Math.max(1, Math.round(bitmap.height * s));
      const send = document.createElement('canvas'); send.width = w; send.height = h;
      send.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      const sendBlob = await new Promise((r) => send.toBlob(r, 'image/png'));
      const b64 = await new Promise((resolve) => { const fr = new FileReader(); fr.onload = () => resolve(String(fr.result).split(',')[1] ?? ''); fr.readAsDataURL(sendBlob); });
      const { box, mask } = await askAny(b64, settings, order);

      // Box in send-canvas pixels.
      const bx0 = Math.floor((box.x0 / 1000) * w); const by0 = Math.floor((box.y0 / 1000) * h);
      const bx1 = Math.ceil((box.x1 / 1000) * w); const by1 = Math.ceil((box.y1 / 1000) * h);
      const bw = Math.max(1, bx1 - bx0); const bh = Math.max(1, by1 - by0);
      const pad = Math.round(Math.max(bw, bh) * 0.04);
      const ox = Math.max(0, bx0 - pad); const oy = Math.max(0, by0 - pad);
      const ow = Math.min(w, bx1 + pad) - ox; const oh = Math.min(h, by1 + pad) - oy;
      const out = document.createElement('canvas'); out.width = ow; out.height = oh;
      const ctx = out.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(send, -ox, -oy);
      if (mask) {
        let mb;
        try { mb = await createImageBitmap(new Blob([b64ToBytes(mask)], { type: 'image/png' })); } catch { mb = null; }
        if (mb) {
          const mc = document.createElement('canvas'); mc.width = ow; mc.height = oh;
          const mctx = mc.getContext('2d', { willReadFrequently: true });
          mctx.drawImage(mb, bx0 - ox, by0 - oy, bw, bh);
          mb.close();
          const m = mctx.getImageData(0, 0, ow, oh).data;
          const img = ctx.getImageData(0, 0, ow, oh);
          let kept = 0;
          // The mask is grey levels (or alpha); 128 and up is the object. Everything outside the box is background.
          for (let i = 0, p = 0; i < ow * oh; i++, p += 4) {
            const on = Math.max(m[p], m[p + 1], m[p + 2]) >= 128 && m[p + 3] >= 128;
            if (on) kept++; else img.data[p + 3] = 0;
          }
          if (kept < ow * oh * 0.03) throw new Error('the outline it returned was empty');
          ctx.putImageData(img, 0, 0);
        }
      }
      // No mask: the tight crop alone still cuts away bars, buttons and most of the backdrop.
      const blob = await new Promise((r) => out.toBlob(r, 'image/png'));
      if (!blob) throw new Error("the cut-out couldn't be painted");
      return new Uint8Array(await blob.arrayBuffer());
    },
  };
}
