// The guided tutorial: it points at the real controls, one at a time. People can leave at any moment,
// take the whole tour, or pick one topic. The Mac app has the same topics in Sources/Tutorial.swift.

/** Each step: the control it points at (a CSS selector), its name, and what it does in plain words.
 *  `tryIt` steps let the control be used right there. `guide` topics need a guide open. */
export const TOPICS = [
  { id: 'open', title: 'Open a file and look around', steps: [
    { at: '#open', name: 'Open a file', say: 'Start here. Pick an instructions PDF, or a model from Stud.io or LDraw.' },
    { at: '#pages', name: 'Your guide', say: 'These are the finished pages. They change as you make choices.' },
    { at: '#side', name: 'Your choices', say: 'Change the name, steps, colors and credits in this part of the screen.', when: 'You will see these after you open a file.' },
    { at: '#newProject', name: 'Start over', say: 'New Project clears the screen so you can open something else.' },
    { at: '#gear', name: 'Settings', say: 'Choices made in here are used for every guide you make.' }] },
  { id: 'perPage', title: 'Change how many steps go on a page', guide: true, steps: [
    { at: '#stepsPerPage', name: 'Steps on each page', say: 'Pick a number. Fewer steps means bigger pictures. Auto picks for you.', tryIt: true },
    { at: '[data-pagesteps]', name: 'Just one page', say: 'Want one page to be different? Pick a number for that page here.', tryIt: true },
    { at: '#gear', name: 'Every new guide', say: 'To use the same number every time, set it in Settings.' }] },
  { id: 'steps', title: 'Change the steps', guide: true, steps: [
    { at: '#restep', name: 'Easier or harder steps', say: 'Pick fewer pieces in each step for kids, or more for experts.', tryIt: true },
    { at: '[data-pagesteps]', name: 'The list of steps', say: 'Every step is listed below this. Tap a step to change its words or move its pieces.' },
    { at: '#saveModel', name: 'Keep your steps', say: 'This saves your new steps in the model file, so you can open it again later.' }] },
  { id: 'colors', title: 'Colors: gray, rainbow, or pick your own', guide: true, steps: [
    { at: '#oneColor', name: 'Gray pictures', say: 'Shows every brick in gray and tells builders to pick their own colors.', tryIt: true },
    { at: '#allGray', name: 'Make it all gray', say: 'Turns the whole model gray, so the parts list gets shorter.', tryIt: true },
    { at: '#rainbow', name: 'Rainbow', say: 'Colors the whole model like a rainbow, from red to purple.', tryIt: true },
    { at: '[data-b="colorNote"]', name: 'Color note', say: 'Adds a big note: use any colors you like. The pictures stay the same.', tryIt: true },
    { at: '[data-b="sizeNote"]', name: 'Size tips', say: 'Adds easy swaps, such as two 2x2 bricks instead of one 2x4.', tryIt: true }] },
  { id: 'kid', title: 'Make a kid-friendly guide', guide: true, steps: [
    { at: '#kid', name: 'Kid-friendly guide', say: 'Makes a guide for kids: big pictures, few pieces and very short words.', tryIt: true },
    { at: '#kidPerPage', name: 'Steps on each kid page', say: 'Pick how many steps go on each page of the kid guide.', when: 'You will see this after you make the guide kid friendly.', tryIt: true }] },
  { id: 'about', title: 'Name, credits, links and notes', guide: true, steps: [
    { at: '[data-f="title"]', name: 'Name', say: 'Type the name of your build. It goes on the cover.', tryIt: true },
    { at: '#addCredit', name: 'Who made it', say: 'Adds a line that says who made the build. You can add more than one.', tryIt: true },
    { at: '#addLink', name: 'Link to a set or MOC', say: 'Type a LEGO set number or a Rebrickable MOC number. A web page works too.', tryIt: true },
    { at: '[data-f="link"]', name: 'Code to scan', say: 'Paste a web address, such as a video. Builders scan the code to open it.', tryIt: true },
    { at: '[data-f="notes"]', name: 'Notes', say: 'Write anything else builders should know. It goes on the About page.', tryIt: true }] },
  { id: 'export', title: 'Export the guide', guide: true, steps: [
    { at: '#exportBig', name: 'Save your guide', say: 'Saves your guide as a PDF, ready to print or share.' },
    { at: '#exportPkg', name: 'CBS Package', say: 'Saves the PDF, the model and the parts list together.' },
    { at: '#exportRB', name: 'For Rebrickable', say: 'Saves everything you need to post your build on Rebrickable.' }] },
];

const shown = (el) => !!el && !el.hidden && el.getClientRects().length > 0;
let layer = null, onKey = null, timer = null, pushed = false;

/** Space under the page, so its last controls can move up above the card. */
const room = (v) => { const m = document.querySelector('main'); if (m) m.style.paddingBottom = v; };

/** Takes the tutorial off the screen. */
function close() {
  layer?.remove(); layer = null; clearInterval(timer); timer = null;
  document.body.classList.remove('touring'); room('');
  if (onKey) document.removeEventListener('keydown', onKey, true);
  onKey = null;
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
if (typeof window !== 'undefined') window.addEventListener('popstate', () => { if (layer && pushed) { pushed = false; close(); } });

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
  layer.innerHTML = `<div class="tutShade"></div><div class="tutCard tutMenu" role="dialog" aria-label="Tutorial"><h2>Practice on a small model</h2>
    <p>This part needs a model. Use our little tower to practice.</p>
    <button type="button" class="gold" data-sample>Use the little tower</button><button type="button" data-back>Back</button><button type="button" class="link" data-exit>Close</button></div>`;
  layer.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    if (b.dataset.back !== undefined) return menu(app);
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
  const find = () => { const el = document.querySelector(steps[i].at); return shown(el) ? el : null; };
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
    const why = layer.querySelector('.tutWhen'); why.hidden = !!el;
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
  const draw = () => {
    const s = steps[i]; last = '';
    layer.innerHTML = `<div class="tutPane tT"></div><div class="tutPane tB"></div><div class="tutPane tL"></div><div class="tutPane tR"></div><div class="tutRing${s.tryIt ? ' open' : ''}"></div>
      <div class="tutCard" role="dialog" aria-label="Tutorial"><div class="tutTop"><span>${i + 1} of ${steps.length}</span><button type="button" class="link" data-list>All topics</button><button type="button" class="link" data-exit>Close</button></div>
      <h2>${s.name}</h2><p>${s.say}${s.tryIt ? ' <b>Try it now.</b>' : ''}</p><p class="tutWhen" hidden>${s.when || 'You can\u2019t see this one right now. It shows up when your guide can use it.'}</p>
      <div class="tutRow"><button type="button" data-back ${i ? '' : 'disabled'}>Back</button><button type="button" class="gold" data-next>${i === steps.length - 1 ? 'Done' : 'Next'}</button></div></div>`;
    app.reveal?.(document.querySelector(s.at)); // on a phone the control may be behind the other view
    const el = find(); if (el) bring(el);
    place(); layer.querySelector('[data-next]').focus({ preventScroll: true });
  };
  layer.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    if (b.dataset.list !== undefined) return menu(app);
    if (b.dataset.back !== undefined) i = Math.max(0, i - 1);
    else if (i === steps.length - 1) return exitTutorial(); else i++;
    draw();
  };
  clearInterval(timer); timer = setInterval(place, 150); // the app redraws its controls after a choice, so keep the frame on them
  draw();
}
