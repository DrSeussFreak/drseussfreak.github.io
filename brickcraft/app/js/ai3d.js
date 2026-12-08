// Asks an AI to picture the object from a side the user has no photo of.
// Gemini returns a picture; Claude and OpenAI describe one as drawing commands that BrickCraft paints.
import { decodeBase64Image, LIMITS } from './security.js?v=34500c8142';
import { parseDrawing } from './drawing.js?v=34500c8142';

export /** Picture models that refused on a daily or free-tier quota; skipped until the page reloads. */
const quotaRefused = new Set();

export const SIDE_WORDS = Object.freeze({
  FRONT: 'straight-on from the front',
  BACK: 'straight-on from directly behind, showing its real back (for a character: the back of the head and hair and the back of the clothes, with no face). Do not mirror the front or copy its front details',
  LEFT: 'straight-on from its left side (as you face the front), so the front of the object is on the right of the picture',
  RIGHT: 'straight-on from its right side (as you face the front), so the front of the object is on the left of the picture',
  TOP: 'straight down from directly above, with the front edge of the object at the bottom of the picture',
  BOTTOM: 'straight up from directly below, with the front edge of the object at the top of the picture',
});

/** Which sides to ask for: the three main ones that carving needs, minus what the user already has. */
export function missingSides(have) {
  const s = new Set(have);
  const out = [];
  if (!s.has('FRONT') && !s.has('BACK')) out.push('FRONT');
  if (!s.has('LEFT') && !s.has('RIGHT')) out.push('LEFT');
  if (!s.has('TOP') && !s.has('BOTTOM')) out.push('TOP');
  // A real back, so the build isn't the front twice.
  if (s.has('FRONT') && !s.has('BACK')) out.push('BACK');
  return out;
}

/** Text-only: the first picture of an object that exists only as a description. */
export function describePrompt(side, description) {
  return [
    `Draw ${description.trim().slice(0, 400)}, seen ${SIDE_WORDS[side]}. Show it the way it normally sits on a table, and draw this view from that side at table height: a flat object such as a coaster, plate or mat is a thin edge from the front, back and sides, and shows its full shape only from the top.`,
    'Show the whole object, large and centered, as a clean product shot in an orthographic, flat, non-perspective view, like a technical drawing.',
    'Use bold, solid colors. Put it on a plain pure white background with no shadow, floor, text, or other objects.',
  ].join(' ');
}

export function viewPrompt(side, have, description = '') {
  const about = description ? ` It is ${description.trim().slice(0, 400)}.` : '';
  return [
    `The attached photo${have.length > 1 ? 's show' : ' shows'} one object (${have.map((h) => h.toLowerCase()).join(', ')} view${have.length > 1 ? 's' : ''}).${about}`,
    `Show the same object ${SIDE_WORDS[side]}.`,
    'Use an orthographic, flat, non-perspective view, as in a technical drawing, with the object filling most of the frame.',
    'Keep the same proportions and colors. Put it on a plain pure white background with no shadow, floor, text, or other objects.',
  ].join(' ');
}

const DRAW_SYSTEM = 'You draw orthographic views of objects for a brick-building app. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#FFFFFF","shapes":[...]}. ' +
  'The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. ' +
  'Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, ' +
  '{"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. ' +
  'Draw the object\'s true outline accurately and large, with its real colors, on a pure white background. Never use white inside the object. Use 15 to 80 shapes. No text.';

/** A plain reason for a Gemini quota refusal, or null when it is something else. */
export function quotaReason(code, body = '') {
  if (code === 402 || (code === 429 && /prepay|credits are depleted/i.test(body))) return "your Gemini project's prepaid credits are used up. Add credits at ai.studio/projects (Billing), then try again";
  if (code !== 429) return null;
  if (/free_tier/i.test(body)) return "your Gemini key is on Google's free tier, which has no picture allowance. Turn on billing for this key's project in Google AI Studio (Get API key › the key's project › Set up billing), or use a key made in your paid project";
  if (/per[ _-]?day/i.test(body)) return "your Gemini key has used today's allowance for this model; it resets daily, or raise the limit in Google AI Studio";
  return null;
}

/** Google's "try again in N s" for a per-minute limit or a busy model, in ms, when it is short enough to wait. */
export function retryWait(code, body = '') {
  if (![429, 500, 503].includes(code)) return null;
  if (code === 429 && /per[ _-]?day|free_tier|limit: 0/i.test(body)) return null;
  const s = Number(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/.exec(body)?.[1] ?? (code === 429 ? 10 : 4));
  const ms = Math.round(s * 1000) + 500;
  return ms <= 40_000 ? ms : null;
}

/** Sends; after a short per-minute limit or a busy answer, waits as Google asks and sends once more. */
export async function withRetry(send) {
  const first = await send();
  const wait = retryWait(first.code, first.text);
  if (wait == null) return first;
  console.warn('Gemini asked to wait', wait, 'ms');
  await new Promise((r) => setTimeout(r, wait));
  return send();
}

/**
 * Newer Gemini models think before answering, which can take minutes for a drawing. A short think is plenty here.
 * Gemini 3 and later take a thinking level; 2.5 takes a token budget; older ones have no setting.
 */
export function thinkingFor(model) {
  const m = /^gemini-(\d+)(?:\.(\d+))?/.exec(model);
  if (!m) return null;
  const major = Number(m[1]); const minor = Number(m[2] ?? 0);
  if (major >= 3) return { thinkingLevel: 'low' };
  if (major === 2 && minor === 5) return model.includes('flash') ? { thinkingBudget: 0 } : { thinkingBudget: 128 };
  return null;
}

/** Sends to one Gemini model with a short think; if the model refuses that setting, sends once more without it. */
export async function sendGemini(call, model, body, timeout) {
  const path = `/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const th = thinkingFor(model);
  if (!th) return withRetry(() => call('gemini', path, { method: 'POST', body, timeout }));
  const res = await withRetry(() => call('gemini', path, { method: 'POST', body: { ...body, generationConfig: { ...body.generationConfig, thinkingConfig: th } }, timeout }));
  if (res.code === 400 && /thinking/i.test(res.text ?? '')) return call('gemini', path, { method: 'POST', body, timeout });
  return res;
}

function parse(text) { try { const v = JSON.parse(text); return v && typeof v === 'object' ? v : {}; } catch { return {}; } }
const detail = (body) => { const m = parse(body)?.error?.message; return typeof m === 'string' ? m.slice(0, 200) : ''; };

/**
 * `call` is the shared transport from ai.js (keys never leave it). `photos` are {side, type, b64}.
 * `renderScene` paints a drawing to PNG bytes.
 */
export function createViewFiller({ call, helpers, renderScene }) {
  const promptFor = (side, photos, description) => (photos.length ? viewPrompt(side, photos.map((p) => p.side), description) : describePrompt(side, description));

  async function gemini(side, photos, settings, description) {
    const list = await call('gemini', '/v1beta/models?pageSize=200', { timeout: 10_000 });
    if (!list.ok) throw new Error(detail(list.text) ? `Gemini HTTP ${list.code}: ${detail(list.text)}` : `Gemini couldn't list models (HTTP ${list.code}).`);
    const ids = (parse(list.text).models ?? [])
      .filter((m) => Array.isArray(m?.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent') && typeof m.name === 'string')
      .map((m) => m.name.replace(/^models\//, '')).filter((id) => /^[a-zA-Z0-9._-]{1,80}$/.test(id));
    // Imagen models answer "predict", not generateContent; they have their own quota (paid keys only).
    const imagenIds = (parse(list.text).models ?? [])
      .filter((m) => Array.isArray(m?.supportedGenerationMethods) && m.supportedGenerationMethods.includes('predict') && typeof m.name === 'string')
      .map((m) => m.name.replace(/^models\//, '')).filter((id) => /^imagen[a-zA-Z0-9._-]{1,74}$/.test(id));
    const models = Array.from(helpers.orderImageModels(ids)).filter((m) => !quotaRefused.has(m));
    const body = {
      contents: [{ role: 'user', parts: [{ text: promptFor(side, photos, description) }, ...photos.map((p) => ({ inlineData: { mimeType: p.type, data: p.b64 } }))] }],
      generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
    };
    const errors = [];
    let quota = null;
    for (const model of models) {
      let res;
      try {
        res = await withRetry(() => call('gemini', `/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', body, timeout: 120_000 }));
      } catch (e) { errors.push(`${model}: ${e.message}`); continue; }
      if (res.ok) {
        const parts = parse(res.text)?.candidates?.[0]?.content?.parts ?? [];
        const data = parts.map((p) => p?.inlineData ?? p?.inline_data).find((d) => typeof d?.data === 'string' && d.data);
        if (data) return decodeBase64Image(data.data).bytes;
        errors.push(`${model}: no picture returned`);
        continue;
      }
      if (res.code === 404) settings.models.drop('gemini', model);
      errors.push(`${model}: ${res.code === 429 ? 'limit reached' : `HTTP ${res.code}`}${detail(res.text) ? ` (${detail(res.text)})` : ''}`);
      console.warn('Gemini', model, res.code, detail(res.text));
      quota ??= quotaReason(res.code, res.text);
      if (quotaReason(res.code, res.text)) quotaRefused.add(model);
      if (!helpers.canTryNextModel(res.code, res.text)) break;
    }
    // Gemini's picture models refused or are missing: Imagen paints from words (Gemini describes the photos first).
    if (imagenIds.length) { try { return await imagen(side, photos, settings, description, ids, imagenIds); } catch (e) { errors.push(`Imagen: ${e.message}`); } }
    // No picture allowance at all: a regular Gemini text model describes the drawing instead.
    try { return await geminiDrawing(side, photos, settings, description, ids); } catch (e) { errors.push(`text drawing: ${e.message}`); }
    if (quota) throw new Error(`Gemini couldn't draw the ${side.toLowerCase()} side: ${quota}.`);
    throw new Error(`Gemini couldn't draw the ${side.toLowerCase()} side (${errors.slice(0, 5).join('; ')}).`);
  }

  /** Imagen: standard first, then fast, then ultra; newest version first; previews last. */
  const orderImagen = (list) => [...new Set(list)].sort((a, b) => {
    const pv = (x) => (x.includes('preview') ? 1 : 0); const ver = (x) => Number(/imagen-(\d+(?:\.\d+)?)/.exec(x)?.[1] ?? 0);
    const kind = (x) => (x.includes('ultra') ? 2 : x.includes('fast') ? 1 : 0);
    return (pv(a) - pv(b)) || (ver(b) - ver(a)) || (kind(a) - kind(b));
  }).slice(0, 3);

  /** Gemini describes the object in the photos, in words Imagen can paint from. */
  async function describeForPainter(photos, settings, description, ids) {
    const gone = settings.models.gone('gemini');
    const models = Array.from(helpers.orderTextModels(ids.filter((id) => !gone.has(id)), settings.models.model('gemini')));
    const ask = `Describe the single object in ${photos.length > 1 ? 'these photos' : 'this photo'} for an illustrator who will draw it from another side. ` +
      'In under 120 words cover its overall shape and proportions, every part, and the exact color of each part, and what its back and sides most likely look like. ' +
      (description ? `It is ${description.trim().slice(0, 300)}. ` : '') + 'Plain text only.';
    const body = { contents: [{ role: 'user', parts: [...photos.map((p) => ({ inlineData: { mimeType: p.type, data: p.b64 } })), { text: ask }] }], generationConfig: {} };
    let last = 'no text model';
    for (const model of models.slice(0, 4)) {
      let res;
      try { res = await sendGemini(call, model, body, 90_000); } catch (e) { last = e.message; continue; }
      if (!res.ok) { last = `HTTP ${res.code}`; if (!helpers.canTryNextModel(res.code, res.text)) break; continue; }
      const text = (parse(res.text)?.candidates?.[0]?.content?.parts ?? []).filter((p) => p?.thought !== true && typeof p?.text === 'string').map((p) => p.text).join(' ').trim();
      if (text.length > 20) return text.slice(0, 900);
      last = 'empty description';
    }
    throw new Error(`couldn't describe the photos (${last})`);
  }

  async function imagen(side, photos, settings, description, ids, imagenIds) {
    const about = photos.length ? await describeForPainter(photos, settings, description, ids) : description.trim().slice(0, 400);
    const body = { instances: [{ prompt: describePrompt(side, about).slice(0, 1800) }], parameters: { sampleCount: 1, aspectRatio: '1:1' } };
    let last = 'no Imagen model';
    for (const model of orderImagen(imagenIds)) {
      let res;
      try { res = await withRetry(() => call('gemini', `/v1beta/models/${encodeURIComponent(model)}:predict`, { method: 'POST', body, timeout: 120_000 })); } catch (e) { last = e.message; continue; }
      if (res.ok) {
        const data = parse(res.text)?.predictions?.[0]?.bytesBase64Encoded;
        if (typeof data === 'string' && data) return decodeBase64Image(data).bytes;
        last = 'no picture returned (often a safety filter)'; continue;
      }
      console.warn('Imagen', model, res.code, detail(res.text));
      last = quotaReason(res.code, res.text) ?? (res.code === 429 ? 'limit reached' : `HTTP ${res.code}`);
      if (!helpers.canTryNextModel(res.code, res.text)) break;
    }
    throw new Error(last);
  }

  async function geminiDrawing(side, photos, settings, description, ids) {
    // The picked model, or Recommended, goes first; the usual newest-Flash-first order backs it up.
    const gone = settings.models.gone('gemini');
    const models = Array.from(helpers.orderTextModels(ids.filter((id) => !gone.has(id)), settings.models.model('gemini')));
    const body = {
      system_instruction: { parts: [{ text: DRAW_SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: promptFor(side, photos, description) }, ...photos.map((p) => ({ inlineData: { mimeType: p.type, data: p.b64 } }))] }],
      generationConfig: { responseMimeType: 'application/json' },
    };
    let last = 'no text model';
    for (const model of models.slice(0, 4)) {
      let res;
      try { res = await sendGemini(call, model, body, 150_000); } catch (e) { last = e.message; continue; }
      if (res.code === 404) settings.models.drop('gemini', model);
      if (!res.ok) { const q = quotaReason(res.code, res.text); if (q) throw new Error(q); last = res.code === 429 ? 'limit reached' : `HTTP ${res.code}`; if (!helpers.canTryNextModel(res.code, res.text)) break; continue; }
      const parts = parse(res.text)?.candidates?.[0]?.content?.parts ?? [];
      const text = parts.filter((p) => p?.thought !== true && typeof p?.text === 'string').map((p) => p.text).join('');
      try { return await renderScene(parseDrawing(text)); } catch (e) { last = e.message; }
    }
    throw new Error(last);
  }

  /** Sends one request; if that model no longer exists, drops it and sends it once more with Recommended. */
  async function withModel(settings, provider, send) {
    const model = settings.models.model(provider);
    const res = await send(model);
    if (res.code !== 404) return res;
    settings.models.drop(provider, model);
    const next = settings.models.model(provider);
    return next === model ? res : send(next);
  }

  async function claude(side, photos, settings, description) {
    const content = [...photos.map((p) => ({ type: 'image', source: { type: 'base64', media_type: p.type, data: p.b64 } })), { type: 'text', text: promptFor(side, photos, description) }];
    const res = await withModel(settings, 'claude', (model) => call('claude', '/v1/messages', { method: 'POST', body: { model, max_tokens: 12_000, system: DRAW_SYSTEM, messages: [{ role: 'user', content }] }, timeout: 150_000 }));
    if (res.code === 401) throw new Error("Claude didn't accept your API key. Check it in Settings › AI keys.");
    if (!res.ok) throw new Error(detail(res.text) ? `Claude HTTP ${res.code}: ${detail(res.text)}` : `Claude rejected the request (HTTP ${res.code}).`);
    const text = (parse(res.text).content ?? []).filter((b) => b?.type === 'text').map((b) => b.text).join('');
    return renderScene(parseDrawing(text));
  }

  async function openai(side, photos, settings, description) {
    const body = {
      max_completion_tokens: 12_000,
      messages: [{ role: 'system', content: DRAW_SYSTEM }, { role: 'user', content: [
        { type: 'text', text: promptFor(side, photos, description) },
        ...photos.map((p) => ({ type: 'image_url', image_url: { url: `data:${p.type};base64,${p.b64}` } })),
      ] }],
    };
    const res = await withModel(settings, 'openai', (model) => call('openai', '/v1/chat/completions', { method: 'POST', body: { model, ...body }, timeout: 150_000 }));
    if (res.code === 401) throw new Error("OpenAI didn't accept your API key. Check it in Settings › AI keys.");
    if (!res.ok) throw new Error(detail(res.text) ? `OpenAI HTTP ${res.code}: ${detail(res.text)}` : `OpenAI rejected the request (HTTP ${res.code}).`);
    const text = parse(res.text)?.choices?.[0]?.message?.content;
    return renderScene(parseDrawing(typeof text === 'string' ? text : ''));
  }

  /** Plain text answers (Refine this build). Gemini tries the picked model, then the newest Flash models. */
  async function geminiText(system, user, settings) {
    const list = await call('gemini', '/v1beta/models?pageSize=200', { timeout: 10_000 });
    if (!list.ok) throw new Error(detail(list.text) ? `Gemini HTTP ${list.code}: ${detail(list.text)}` : `Gemini couldn't list models (HTTP ${list.code}).`);
    const ids = (parse(list.text).models ?? [])
      .filter((m) => Array.isArray(m?.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent') && typeof m.name === 'string')
      .map((m) => m.name.replace(/^models\//, '')).filter((id) => /^[a-zA-Z0-9._-]{1,80}$/.test(id));
    const gone = settings.models.gone('gemini');
    const models = Array.from(helpers.orderTextModels(ids.filter((id) => !gone.has(id)), settings.models.model('gemini')));
    const body = { system_instruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }], generationConfig: { responseMimeType: 'application/json' } };
    let last = 'no text model';
    for (const model of models.slice(0, 4)) {
      let res;
      try { res = await sendGemini(call, model, body, 150_000); } catch (e) { last = e.message; continue; }
      if (res.code === 404) settings.models.drop('gemini', model);
      if (!res.ok) { const q = quotaReason(res.code, res.text); if (q) throw new Error(`Gemini: ${q}`); last = res.code === 429 ? 'limit reached' : `HTTP ${res.code}`; if (!helpers.canTryNextModel(res.code, res.text)) break; continue; }
      const parts = parse(res.text)?.candidates?.[0]?.content?.parts ?? [];
      const text = parts.filter((p) => p?.thought !== true && typeof p?.text === 'string').map((p) => p.text).join('');
      if (text.trim()) return text;
      last = 'empty answer';
    }
    throw new Error(`Gemini: ${last}.`);
  }

  async function claudeText(system, user, settings) {
    const res = await withModel(settings, 'claude', (model) => call('claude', '/v1/messages', { method: 'POST', body: { model, max_tokens: 12_000, system, messages: [{ role: 'user', content: user }] }, timeout: 150_000 }));
    if (res.code === 401) throw new Error("Claude didn't accept your API key. Check it in Settings › AI keys.");
    if (!res.ok) throw new Error(detail(res.text) ? `Claude HTTP ${res.code}: ${detail(res.text)}` : `Claude rejected the request (HTTP ${res.code}).`);
    return (parse(res.text).content ?? []).filter((b) => b?.type === 'text').map((b) => b.text).join('');
  }

  async function openaiText(system, user, settings) {
    const res = await withModel(settings, 'openai', (model) => call('openai', '/v1/chat/completions', { method: 'POST', body: { model, max_completion_tokens: 12_000, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }, timeout: 150_000 }));
    if (res.code === 401) throw new Error("OpenAI didn't accept your API key. Check it in Settings › AI keys.");
    if (!res.ok) throw new Error(detail(res.text) ? `OpenAI HTTP ${res.code}: ${detail(res.text)}` : `OpenAI rejected the request (HTTP ${res.code}).`);
    const text = parse(res.text)?.choices?.[0]?.message?.content;
    return typeof text === 'string' ? text : '';
  }

  const TEXT = { gemini: geminiText, claude: claudeText, openai: openaiText };

  const RUN = { gemini, claude, openai };

  /** A free request that only proves the key works. */
  async function check(provider) {
    const path = provider === 'gemini' ? '/v1beta/models?pageSize=1' : '/v1/models';
    const res = await call(provider, path, { timeout: 12_000 });
    if (res.ok) return 'ok';
    if (res.code === 401 || res.code === 403 || res.code === 400) return 'rejected';
    return `HTTP ${res.code}`;
  }

  return {
    check,
    /**
     * Tries each AI in `order` that has a key. `confirmClaude()` must resolve true before Claude is used.
     * Returns { bytes, provider } or throws with every AI's reason.
     */
    /**
     * Tries each AI in `order` that has a key until `accept(text)` returns a value (it throws for an answer it can't use).
     * `confirmClaude()` must resolve true before Claude is used.
     */
    async askText(system, user, settings, order, confirmClaude, accept) {
      const reasons = [];
      for (const provider of order) {
        if (!settings.keys.has(provider)) continue;
        if (provider === 'claude' && !(await confirmClaude())) { reasons.push('Claude: skipped (you said no)'); continue; }
        try {
          return { value: await accept(await TEXT[provider](system, user, settings)), provider };
        } catch (e) {
          reasons.push(`${provider}: ${e.message}`);
        }
      }
      if (reasons.length === 0) throw new Error('Add a Gemini, Claude, or OpenAI key in Settings first.');
      throw new Error(`No AI could make that change. ${reasons.join(' ')}`);
    },
    async fill(side, photos, settings, order, confirmClaude, description = '') {
      if (photos.length === 0 && !description.trim()) throw new Error('Add at least one photo first.');
      if (photos.reduce((n, p) => n + p.b64.length, 0) > LIMITS.maxAiResponseBytes / 2) throw new Error('The photos are too large to send.');
      const reasons = [];
      for (const provider of order) {
        if (!settings.keys.has(provider)) continue;
        if (provider === 'claude' && !(await confirmClaude(side))) { reasons.push('Claude: skipped (you said no)'); continue; }
        try {
          return { bytes: await RUN[provider](side, photos, settings, description), provider };
        } catch (e) {
          reasons.push(e.message);
        }
      }
      if (reasons.length === 0) throw new Error('Add a Gemini, Claude, or OpenAI key in Settings first.');
      throw new Error(`No AI could draw the ${side.toLowerCase()} side. ${reasons.join(' ')} The model is still built from your photos, with the missing sides guessed.`);
    },
  };
}
