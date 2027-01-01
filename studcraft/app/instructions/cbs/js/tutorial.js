// The guided tutorial: it points at the real controls, one at a time. People can leave at any moment,
// take the whole tour, or pick one topic. The Mac app has the same topics in Sources/Tutorial.swift.

/** Each step: the control it points at (a CSS selector), its name, and what it does in plain words.
 *  `act` is what a tap on the yellow box does (see DO). A step whose control isn't on screen is skipped. `guide` topics need a guide open. */
export const TOPICS = [
  { id: 'open', title: 'Open a file and look around', steps: [
    { at: '#open', name: 'Open a file', act: 'open', say: 'Start here. Pick an instructions PDF, or a model from Stud.io or LDraw.' },
    { at: '#pages', name: 'Your guide', act: 'look', say: 'These are the finished pages. They change as you make choices.', empty: 'Your finished pages show up here after you open a file.' },
    { at: '#side', name: 'Your choices', act: 'look', say: 'Change the name, steps, colors and credits in this part of the screen.' },
    { at: '#newProject', name: 'Start over', act: 'safe', say: 'New Project clears the screen so you can open something else.' },
    { at: '#gear', name: 'Settings', act: 'settings', say: 'Choices made in here are used for every guide you make.' }] },
  { id: 'perPage', title: 'Change how many steps go on a page', guide: true, steps: [
    { at: '#stepsPerPage', name: 'Steps on each page', act: 'pick', say: 'Pick a number. Fewer steps means bigger pictures. Auto picks for you.' },
    { at: '[data-pagesteps]', name: 'Just one page', act: 'pick', say: 'Want one page to be different? Pick a number for that page here.' },
    { at: '#gear', name: 'Every new guide', act: 'settings', say: 'To use the same number every time, set it in Settings.' }] },
  { id: 'steps', title: 'Change the steps', guide: true, steps: [
    { at: '#restep', name: 'Easier or harder steps', act: 'pick', say: 'Pick fewer pieces in each step for kids, or more for experts.' },
    { at: '[data-pagesteps]', name: 'The list of steps', act: 'look', say: 'Every step is listed below this. Tap a step to change its words or move its pieces.' },
    { at: '#saveModel', name: 'Keep your steps', act: 'safe', say: 'This saves your new steps in the model file, so you can open it again later.' }] },
  { id: 'colors', title: 'Colors: gray, rainbow, or pick your own', guide: true, steps: [
    { at: '#oneColor', name: 'Gray pictures', act: 'flip', say: 'Shows every brick in gray and tells builders to pick their own colors.' },
    { at: '#allGray', name: 'Make it all gray', act: 'flip', say: 'Turns the whole model gray, so the parts list gets shorter.' },
    { at: '#rainbow', name: 'Rainbow', act: 'flip', say: 'Colors the whole model like a rainbow, from red to purple.' },
    { at: '[data-b="colorNote"]', name: 'Color note', act: 'flip', say: 'Adds a big note: use any colors you like. The pictures stay the same.' },
    { at: '[data-b="sizeNote"]', name: 'Size tips', act: 'flip', say: 'Adds easy swaps, such as two 2x2 bricks instead of one 2x4.' }] },
  { id: 'kid', title: 'Make a kid-friendly guide', guide: true, steps: [
    { at: '#kid', name: 'Kid-friendly guide', act: 'flip', say: 'Makes a guide for kids: big pictures, few pieces and very short words.' },
    { at: '#kidPerPage', name: 'Steps on each kid page', act: 'pick', say: 'Pick how many steps go on each page of the kid guide.' }] },
  { id: 'about', title: 'Name, credits, links and notes', guide: true, steps: [
    { at: '[data-f="title"]', name: 'Name', act: 'type', say: 'Type the name of your build. It goes on the cover.' },
    { at: '#addCredit', name: 'Who made it', act: 'press', say: 'Adds a line that says who made the build. You can add more than one.' },
    { at: '#addLink', name: 'Link to a set or MOC', act: 'press', say: 'Links your guide to a LEGO set, a Rebrickable MOC or a web page.' },
    { at: '[data-f="link"]', name: 'Code to scan', act: 'type', say: 'Paste a web address, such as a video. Builders scan the code to open it.' },
    { at: '[data-f="notes"]', name: 'Notes', act: 'type', say: 'Write anything else builders should know. It goes on the About page.' }] },
  { id: 'export', title: 'Export the guide', guide: true, steps: [
    { at: '#exportBig', name: 'Save your guide', act: 'safe', say: 'Saves your guide as a PDF, ready to print or share.' },
    { at: '#exportPkg', name: 'CBS Package', act: 'safe', say: 'Saves the PDF, the model and the parts list together.' },
    { at: '#exportRB', name: 'For Rebrickable', act: 'safe', say: 'Saves everything you need to post your build on Rebrickable.' }] },
];

/** What to do on a step, by its `act`. A tap on the yellow box always does something sensible: it works the control, or goes on. */
export const DO = {
  open: 'Tap the yellow button to pick your file. Or tap Next.',
  settings: 'Tap the yellow button to look inside. Or tap Next.',
  look: 'Nothing to do here. Just look, then tap Next.',
  safe: 'This is just to show you the button. Tap Next. Nothing is saved or erased.',
  pick: 'Tap the yellow box and pick one. Then tap Next.',
  flip: 'Tap it to turn it on. Tap it again to undo. Then tap Next.',
  type: 'Tap the yellow box and type. Then tap Next.',
  press: 'Tap it. A new line opens for you to fill in. Then tap Next.',
};
const LIVE = ['open', 'settings', 'pick', 'flip', 'type', 'press']; // these work the real control
const busy = () => document.body.classList.contains('busy');
const shown = (el) => !!el && !el.hidden && el.getClientRects().length > 0 && !(el.disabled && !busy());
let layer = null, onKey = null, onUse = null, timer = null, pushed = false;

/** Space under the page, so its last controls can move up above the card. */
const room = (v) => { const m = document.querySelector('main'); if (m) m.style.paddingBottom = v; };

/** Takes the tutorial off the screen. */
function close() {
  layer?.remove(); layer = null; clearInterval(timer); timer = null;
  document.body.classList.remove('touring'); room('');
  if (onKey) document.removeEventListener('keydown', onKey, true);
  onKey = null;
  for (const t of ['click', 'change', 'input']) document.removeEventListener(t, onUse, true);
}
/** Leaves the tutorial, from any step. */
export function exitTutorial() { close(); if (pushed) { pushed = false; history.back(); } }

/** Shows the list of topics. `app` gives { hasGuide(), openSample() }. */
export function startTutorial(app) {
  close();
  layer = document.createElement('div'); layer.id = 'tutorial';
  document.body.append(layer);
  onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); exitTutorial(); } };
  document.addEventListener('keydown', onKey, true);
  if (!pushed) { pushed = true; history.pushState({ tutorial: 1 }, ''); } // the phone's Back button leaves the tutorial, not the app
  menu(app);
}
if (typeof window !== 'undefined') window.addEventListener('popstate', () => {
  if (!layer || !pushed) return;
  const d = document.querySelector('dialog[open]'); if (d) { d.close(); history.pushState({ tutorial: 1 }, ''); return; } // Back closes Settings first
  pushed = false; close();
});

function menu(app) {
  clearInterval(timer); document.body.classList.remove('touring'); room('');
  layer.innerHTML = `<div class="tutShade"></div><div class="tutCard tutMenu" role="dialog" aria-label="Tutorial"><h2>What do you want to learn?</h2>
    <button type="button" class="gold" data-topic="all">Show me everything</button>
    ${TOPICS.map((t) => `<button type="button" data-topic="${t.id}">${t.title}</button>`).join('')}
    <button type="button" class="link" data-exit>Close</button></div>`;
  layer.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    const list = b.dataset.topic === 'all' ? TOPICS : TOPICS.filter((t) => t.id === b.dataset.topic);
    ready(app, list);
  };
  layer.querySelector('button').focus();
}

/** Most topics point at a guide's controls, so they need a guide: the user's own, or the small sample. */
async function ready(app, list) {
  if (!list.some((t) => t.guide) || app.hasGuide()) return run(app, list);
  layer.innerHTML = `<div class="tutShade"></div><div class="tutCard tutMenu" role="dialog" aria-label="Tutorial"><h2>What do you want to practice on?</h2>
    <p>No file? Use our sample. It\u2019s a little tower.</p>
    <button type="button" class="gold" data-sample>Open a sample file</button><button type="button" data-own>Open my file</button><button type="button" data-back>Back</button><button type="button" class="link" data-exit>Close</button></div>`;
  layer.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    if (b.dataset.back !== undefined) return menu(app);
    if (b.dataset.own !== undefined) { clearInterval(timer); timer = setInterval(() => { if (layer && app.hasGuide() && !busy()) run(app, list); }, 200); return app.pickFile(); } // goes on once their file is open
    b.disabled = true; b.textContent = 'Opening it\u2026';
    try { await app.openSample(); } catch { /* the step cards still explain each control */ }
    if (layer) run(app, list);
  };
}

/** True on a phone, where the card is a sheet along the bottom and the control is shown above it. */
const small = () => innerWidth <= 800;

function run(app, list) {
  const steps = list.flatMap((t) => t.steps.map((s) => ({ ...s, topic: t.title })));
  let i = 0, last = '';
  document.body.classList.add('touring');
  const find = () => { const el = document.querySelector(steps[i]?.at || 'none'); if (!shown(el)) return null; return (el.type === 'checkbox' && el.closest('label')) || el; }; // a tick box is lit up with its name
  /** Brings the control into the part of the screen that the card leaves free. */
  const bring = (el) => {
    const card = layer.querySelector('.tutCard'); room(small() ? `${card.offsetHeight + 20}px` : '');
    const tall = el.getBoundingClientRect().height > innerHeight * 0.4;
    el.scrollIntoView({ block: tall ? 'start' : 'center', inline: 'nearest' });
    if (!small()) return;
    const r = el.getBoundingClientRect(), free = innerHeight - card.offsetHeight;
    scrollBy(0, tall ? r.top - 60 : r.top + r.height / 2 - free / 2);
  };
  /** Puts the frame, the shade round it and the card where the control is now. */
  const place = () => {
    if (!layer) return;
    const el = find(), card = layer.querySelector('.tutCard'), W = innerWidth, H = innerHeight, cw = card.offsetWidth, ch = card.offsetHeight, pad = 6;
    const key = el ? [...Object.values(el.getBoundingClientRect().toJSON()), W, H, ch].join() : `none,${W},${H},${ch}`;
    if (key === last) return; last = key;
    const b = el?.getBoundingClientRect(), low = small() ? H - card.offsetHeight - 8 : H;
    const r = b && { l: Math.max(0, b.left - pad), t: Math.max(0, b.top - pad), r: Math.min(W, b.right + pad), b: Math.min(low, b.bottom + pad) };
    const box = (s, l, t, w, h) => { const e = layer.querySelector(s); e.style.cssText = `left:${l}px;top:${t}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`; };
    const ok = r && r.b > r.t && r.r > r.l;
    if (ok) { box('.tT', 0, 0, W, r.t); box('.tB', 0, r.b, W, H - r.b); box('.tL', 0, r.t, r.l, r.b - r.t); box('.tR', r.r, r.t, W - r.r, r.b - r.t); box('.tutRing', r.l, r.t, r.r - r.l, r.b - r.t); }
    else { box('.tT', 0, 0, W, H); for (const s of ['.tB', '.tL', '.tR', '.tutRing']) box(s, 0, 0, 0, 0); }
    if (small()) { card.style.left = card.style.top = ''; return; }
    let x = (W - cw) / 2, y = (H - ch) / 2;
    if (ok) { // beside the control where there is room: below, above, right, left
      const fits = [[b.left, b.bottom + 14], [b.left, b.top - ch - 14], [b.right + 14, b.top], [b.left - cw - 14, b.top]].find(([a, c]) => c >= 8 && c + ch <= H - 8 && a + cw <= W + cw / 2 && a >= -cw / 2);
      if (fits) [x, y] = fits; else { x = b.left < W / 2 ? W - cw - 16 : 16; y = H - ch - 16; }
    }
    card.style.left = `${Math.max(8, Math.min(x, W - cw - 8))}px`; card.style.top = `${Math.max(8, Math.min(y, H - ch - 8))}px`;
  };
  let used = false, guide = null, inside = false, moving = false;
  const say = (text, cls = '') => { const d = layer?.querySelector('.tutDo'); if (d) { d.textContent = text; d.className = `tutDo ${cls}`; } };
  /** On or off: say what a tap will do now, from how the control really is. */
  const flip = () => {
    const el = find(); if (!el) return;
    const box = el.querySelector?.('input[type=checkbox]') || el, on = box.checked === true || el.getAttribute('aria-pressed') === 'true';
    const text = on ? (used ? 'It\u2019s on! Tap it again to undo. Or tap Next.' : 'This is already on. Tap it to turn it off. Or tap Next.') : (used ? 'It\u2019s off now. Tap Next.' : DO.flip);
    if (layer.querySelector('.tutDo').textContent !== text) say(text, used ? 'good' : '');
  };
  const draw = () => {
    const s = steps[i], sample = s.act === 'open' && !app.hasGuide(); last = ''; used = inside = false; guide = app.guide?.();
    layer.innerHTML = `<div class="tutPane tT"></div><div class="tutPane tB"></div><div class="tutPane tL"></div><div class="tutPane tR"></div><div class="tutRing${LIVE.includes(s.act) ? ' open' : ''}"></div>
      <div class="tutCard" role="dialog" aria-label="Tutorial"><div class="tutTop"><span>${i + 1} of ${steps.length}</span><button type="button" class="link" data-list>All topics</button><button type="button" class="link" data-exit>Close</button></div>
      <h2>${s.name}</h2><p>${(!app.hasGuide() && s.empty) || s.say}</p><p class="tutDo">${sample ? 'Tap the yellow button to pick your file. No file? Open our sample.' : s.act === 'open' ? 'A file is open already, so just tap Next. Later, use this button to open another one.' : i === steps.length - 1 ? DO[s.act].replace(/\bNext\b/, 'Done') : DO[s.act]}</p>${sample ? '<button type="button" class="tutSample" data-sample>Open a sample file</button>' : ''}
      <div class="tutRow"><button type="button" data-back ${i ? '' : 'disabled'}>Back</button><button type="button" class="gold" data-next>${i === steps.length - 1 ? 'Done' : 'Next'}</button></div></div>`;
    const el = find(); if (el) bring(el);
    place(); layer.querySelector('[data-next]').focus({ preventScroll: true });
  };
  /** Goes on (1) or back (-1), past steps whose control isn't on screen. Waits while the guide is being redrawn. */
  const go = async (by) => {
    if (moving) return; moving = true;
    const mine = layer; if (busy()) say('One moment\u2026'); for (let k = 0; k < 1200 && busy(); k++) await new Promise((r) => setTimeout(r, 100));
    moving = false; if (layer !== mine || !layer) return;
    const was = i; let k = i + by;
    for (; k >= 0 && k < steps.length; k += by) { i = k; app.reveal?.(document.querySelector(steps[k].at)); if (find()) return draw(); }
    i = was; if (by > 0) return exitTutorial(); draw();
  };
  /** The user worked the yellow control: say so, and show the way on. */
  const worked = (e) => {
    if (!layer || used || !LIVE.includes(steps[i].act) || ['open', 'settings'].includes(steps[i].act)) return;
    const el = find(); if (!el || !(el === e.target || el.contains(e.target))) return;
    if (e.type === 'click' && !['press', 'flip'].includes(steps[i].act)) return;
    used = true; if (steps[i].act !== 'flip') say('You did it! Now tap Next.', 'good'); layer.querySelector('[data-next]')?.classList.add('tutPulse');
  };
  /** Opening a file, or closing Settings again, goes on by itself. */
  const watch = () => {
    if (!layer) return; place(); if (moving || busy()) return;
    const act = steps[i].act, dialog = document.querySelector('#settings')?.open;
    if (act === 'flip') flip();
    else if (act === 'open' && app.guide?.() && app.guide() !== guide) { guide = app.guide(); go(1); }
    else if (act === 'settings') { if (dialog) inside = true; else if (inside) { inside = false; go(1); } }
  };
  for (const t of ['click', 'change', 'input']) { document.removeEventListener(t, onUse, true); document.addEventListener(t, worked, true); }
  onUse = worked;
  layer.onclick = (e) => {
    if (e.target.closest('.tutRing')) return go(1); // only steps that don't work the real control
    if (e.target.closest('.tutPane')) { const r = layer.querySelector('.tutDo'); r.classList.remove('nudge'); void r.offsetWidth; r.classList.add('nudge'); return; } // tapped the dark part: point at what to do
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    if (b.dataset.list !== undefined) return menu(app);
    if (b.dataset.sample !== undefined) { b.disabled = true; b.textContent = 'Opening it\u2026'; app.openSample().catch(() => { b.disabled = false; b.textContent = 'Open a sample file'; }); return; } // watch() goes on once it is open
    go(b.dataset.back !== undefined ? -1 : 1);
  };
  clearInterval(timer); timer = setInterval(watch, 150); // the app redraws its controls after a choice, so keep the frame on them
  i = -1; go(1);
}
