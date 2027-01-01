// The guided tutorial: it points at the real controls, one at a time. People can leave at any moment,
// take the whole tour, or pick one topic. The Mac app has the same topics in Sources/Tutorial.swift.

/** Each step: the control it points at (a CSS selector, or none) and what to say. `guide` topics need a guide open. */
export const TOPICS = [
  { id: 'open', title: 'Open a file and look around', steps: [
    { at: '#open', say: 'Open takes an instructions PDF, a Stud.io .io file or an LDraw file. You can also drop a file anywhere on the window.' },
    { at: '#pages', say: 'Your guide appears here, page by page, just as it will print. It redraws when you change something.' },
    { at: '#side', say: 'Everything you can change about the guide is in this panel: its name, steps, colors, credits and more.' },
    { at: '#newProject', say: 'New Project clears the guide so you can start another one.' },
    { at: '#gear', say: 'Settings holds what applies to every guide: appearance, steps per page, AI and your accounts.' }] },
  { id: 'perPage', title: 'Change how many steps go on a page', guide: true, steps: [
    { at: '#stepsPerPage', say: 'Pick how many steps share a page in this guide: Auto, 1 to 8, or as many as fit.' },
    { at: '[data-pagesteps]', say: 'Each page of steps has its own choice too. Room on the page gives one large step more space.' },
    { at: '#gear', say: 'Settings has the same choice for every guide that doesn\u2019t have its own number.' }] },
  { id: 'steps', title: 'Change the steps', guide: true, steps: [
    { at: '#restep', say: 'Re-step a model in one go: fewer pieces a step for young builders, more for experts, or keep the designer\u2019s steps.' },
    { at: '[data-pagesteps]', say: 'Under here is every step. Open one to change its words, or move pieces to the step before or after.' },
    { at: '#saveModel', say: 'Save Steps to Model writes your steps back into the .io or LDraw file.' }] },
  { id: 'colors', title: 'Colors: gray, rainbow, or pick your own', guide: true, steps: [
    { at: '#oneColor', say: 'Draws every part light bluish gray and tells builders to pick their own colors. The design\u2019s colors stay as ideas.' },
    { at: '#allGray', say: 'Turns everything gray for good, so each shape is counted once in the parts list.' },
    { at: '#rainbow', say: 'Colors the parts as a rainbow, from red to dark purple.' },
    { at: '[data-b="colorNote"]', say: 'Adds a bold note that the colors are up to the builder, without changing the pictures.' },
    { at: '[data-b="sizeNote"]', say: 'Adds tips for easy swaps, such as two 2x2 bricks in place of a 2x4.' }] },
  { id: 'kid', title: 'Make a kid-friendly guide', guide: true, steps: [
    { at: '#kid', say: 'Makes a guide for young builders: a few pieces a step, big pictures and very short sentences.' },
    { at: '#kidPerPage', say: 'Choose how many steps go on each kid page: 1, 2, 3, 4 or 6.', when: 'This choice shows once the guide is kid friendly.' }] },
  { id: 'about', title: 'Name, credits, links and notes', guide: true, steps: [
    { at: '[data-f="title"]', say: 'The name on the cover. Version and date are just below.' },
    { at: '#addCredit', say: 'Adds a line such as Made by, Perfected by or Modified by. Add as many as you need.' },
    { at: '#addLink', say: 'Links the guide to a LEGO set by its set number, to a MOC on Rebrickable by its MOC number, or to any web page.' },
    { at: '[data-f="link"]', say: 'A web address here prints as a QR code that builders can scan, for a video for example.' },
    { at: '[data-f="notes"]', say: 'Anything else builders should know. It prints on the About page.' }] },
  { id: 'export', title: 'Export the guide', guide: true, steps: [
    { at: '#exportBig', say: 'Export PDF saves the guide you see in the preview.' },
    { at: '#exportPkg', say: 'CBS Package saves the branded PDF, the model and the parts list together in one folder.' },
    { at: '#exportRB', say: 'Rebrickable Pack saves everything Rebrickable asks for in one zip: the PDF, a parts list and the model.' }] },
];

const SEEN = 'tutorial.seen';
export const tutorialSeen = () => !!localStorage.getItem(SEEN);
const shown = (el) => !!el && !el.hidden && el.getClientRects().length > 0;
let layer = null, onKey = null, onSize = null;

/** Leaves the tutorial, from any step. */
export function exitTutorial() {
  layer?.remove(); layer = null;
  if (onKey) document.removeEventListener('keydown', onKey, true);
  if (onSize) window.removeEventListener('resize', onSize);
  onKey = onSize = null;
}

/** Shows the list of topics. `app` gives { hasGuide(), openSample() }. */
export function startTutorial(app) {
  exitTutorial(); localStorage.setItem(SEEN, '1');
  layer = document.createElement('div'); layer.id = 'tutorial';
  document.body.append(layer);
  onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); exitTutorial(); } };
  document.addEventListener('keydown', onKey, true);
  menu(app);
}

function menu(app) {
  layer.innerHTML = `<div class="tutShade"></div><div class="tutCard tutMenu" role="dialog" aria-label="Tutorial"><h2>Tutorial</h2>
    <p>Take the full tour, or pick one thing to learn. You can leave at any time.</p>
    <button type="button" class="gold" data-topic="all">Take the full tour</button>
    ${TOPICS.map((t) => `<button type="button" data-topic="${t.id}">${t.title}</button>`).join('')}
    <button type="button" class="link" data-exit>Exit</button></div>`;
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
  layer.innerHTML = `<div class="tutShade"></div><div class="tutCard tutMenu" role="dialog" aria-label="Tutorial"><h2>Open a model first</h2>
    <p>This part shows the controls of an open guide. Use the small sample model, or leave and open your own file.</p>
    <button type="button" class="gold" data-sample>Use the sample model</button><button type="button" data-back>Back to the list</button><button type="button" class="link" data-exit>Exit</button></div>`;
  layer.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    if (b.dataset.back !== undefined) return menu(app);
    b.disabled = true; b.textContent = 'Opening the sample\u2026';
    try { await app.openSample(); } catch { /* the step cards still explain each control */ }
    if (layer) run(app, list);
  };
}

function run(app, list) {
  const steps = list.flatMap((t) => t.steps.map((s, i) => ({ ...s, topic: t.title, first: i === 0 })));
  let i = 0;
  const draw = () => {
    if (!layer) return;
    const s = steps[i], el = s.at ? document.querySelector(s.at) : null, on = shown(el);
    if (on) el.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = on ? el.getBoundingClientRect() : null, pad = 6;
    const ring = r ? `<div class="tutRing" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${r.height + pad * 2}px"></div>` : '<div class="tutShade"></div>';
    layer.innerHTML = `${ring}<div class="tutCard" role="dialog" aria-label="Tutorial"><div class="tutTopic">${s.topic}</div><p>${s.say}</p>
      ${on ? '' : `<p class="sub">${s.when || 'This control isn\u2019t on screen right now. It shows when a guide that can use it is open.'}</p>`}
      <div class="tutRow"><span class="sub">${i + 1} of ${steps.length}</span><span class="spacer"></span><button type="button" class="link" data-exit>Exit</button>
      <button type="button" data-list>Topics</button><button type="button" data-back ${i ? '' : 'disabled'}>Back</button><button type="button" class="gold" data-next>${i === steps.length - 1 ? 'Done' : 'Next'}</button></div></div>`;
    const card = layer.querySelector('.tutCard'), cw = card.offsetWidth, ch = card.offsetHeight, W = innerWidth, H = innerHeight;
    let x = (W - cw) / 2, y = (H - ch) / 2;
    if (r) { // beside the control where there is room: below, above, right, left
      const fits = [[r.left, r.bottom + 14], [r.left, r.top - ch - 14], [r.right + 14, r.top], [r.left - cw - 14, r.top]].find(([a, b]) => b >= 8 && b + ch <= H - 8 && a + cw <= W + cw / 2 && a >= -cw / 2);
      if (fits) [x, y] = fits; else { x = r.left < W / 2 ? W - cw - 16 : 16; y = H - ch - 16; }
    }
    card.style.left = `${Math.max(8, Math.min(x, W - cw - 8))}px`; card.style.top = `${Math.max(8, Math.min(y, H - ch - 8))}px`;
    layer.querySelector('[data-next]').focus();
  };
  layer.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exit !== undefined) return exitTutorial();
    if (b.dataset.list !== undefined) { window.removeEventListener('resize', onSize); return menu(app); }
    if (b.dataset.back !== undefined) i = Math.max(0, i - 1);
    else if (i === steps.length - 1) return exitTutorial(); else i++;
    draw();
  };
  if (onSize) window.removeEventListener('resize', onSize);
  onSize = draw; window.addEventListener('resize', onSize);
  draw();
}
