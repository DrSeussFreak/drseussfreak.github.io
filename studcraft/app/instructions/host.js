// StudCraft's side of CBS Instructions and MOC Instructions. It runs in a page of theirs, hands them the mosaic the
// way opening a Studio file does, and presses their own pack button. Step sizes, words, pictures, pages and packs are made by their code at
// its own standard settings; nothing of theirs is changed here. Only the finished pages are ever shown, none of their own screens.
// It must be the first script in the page.
// The build level chosen in StudCraft only picks among their own settings (see LEVELS).
// The app around the page gives window.studcraftPost(...words) and hears: ready, progress <text>, opened <steps> <pages>,
// page <page> <pages> <its own number>, looks <everything gray, 1 or 0> <kid-friendly guide, 1 or 0> <rainbow direction, or 0> <black stays black, 1 or 0>, rainbowWays <direction=words>..., perPage <now> <choice=words>..., pageChoices <choice=words>..., ask <question>, pressed, file <name> <type> <base64>, failed <text>.
(() => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), post = (...words) => window.studcraftPost(...words.map(String));
  const app = () => window.CBS || window.MOC, $ = (q) => document.querySelector(q), status = () => $('#status')?.textContent || '';

  // Their settings and saved guides stay theirs: this page starts from their standard settings every time and leaves nothing behind.
  const kept = new Map([['whatsnew.seen', '9999.0.0']]);
  Storage.prototype.getItem = (k) => kept.get(String(k)) ?? null;
  Storage.prototype.setItem = (k, v) => { kept.set(String(k), String(v)); };
  Storage.prototype.removeItem = (k) => { kept.delete(String(k)); };

  // StudCraft's build level, 1 Beginner to 5 Master (BuildLevel.kt), as the instruction app's own settings: its step size, its steps on
  // a page and, for beginners, its kid-friendly guide. No level, and Advanced, are what the app does by itself.
  const LEVELS = { 1: { style: 'junior', perPage: '1', kid: true }, 2: { style: 'standard', perPage: '2' }, 3: { style: 'standard' }, 4: { style: 'expert', perPage: '5' }, 5: { style: 'expert', perPage: '7' } };
  let lvl = null;
  // StudCraft's builder's notes setting ('size', 'color', 'both' or 'none') ticks the app's own Size and Color boxes; unset leaves them as the app has them.
  let notes = null;
  async function tick() {
    if (!notes) return;
    for (const [k, on] of [['sizeNote', notes === 'size' || notes === 'both'], ['colorNote', notes === 'color' || notes === 'both']]) {
      await idle(); const box = $(`[data-b="${k}"]`);
      if (box && !box.disabled && box.checked !== on) { box.checked = on; box.dispatchEvent(new Event('change', { bubbles: true })); }
    }
    await idle();
  }

  // Who the build is by and how hard it is, as typed in StudCraft: { skill, credits: [{ word, who, role, name }] }, and the build time,
  // boxes to tick off and link with its words: { time, ticks, link, linkWords }. They go into the guide the way
  // the app's own Credits lines and Skill level menu put them there.
  let label = null;
  async function putLabel() {
    await idle(); const d = app().state.doc; if (!d || !label) return;
    const { setCreditKind } = await import(new URL('js/about.js', document.baseURI));
    const credits = (label.credits || []).map((c) => { const x = { word: c.word, name: c.name, role: c.role }; setCreditKind(x, c.who); return x; });
    if (credits.length) d.credits = credits; else delete d.credits;
    for (const [k, v] of [['buildTime', label.time], ['partTicks', label.ticks], ['link', label.link], ['linkWords', label.linkWords]]) if (v) d[k] = v; else delete d[k];
    app().renderAll(); const menu = $('[data-f="skill"]'); menu.value = label.skill || ''; menu.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // A finished file and a question both go to the app around the page.
  let answer = false, asked = '', file = null;
  window.AndroidBridge = { saveFile: (...f) => { file = f; } };
  window.confirm = (text) => { if (!answer) asked = text; return answer; };

  // Android's web view puts off every toBlob for four seconds, once for each picture. toDataURL makes the same file at once.
  if (/; wv\)/.test(navigator.userAgent)) HTMLCanvasElement.prototype.toBlob = function (done, type, quality) {
    const [head, data] = this.toDataURL(type, quality).split(','); setTimeout(() => done(data ? new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))], { type: head.slice(5, head.indexOf(';')) }) : null));
  };
  // A page out of sight gets no animation frames and slow timers, and would never finish.
  const later = [], line = new MessageChannel(), timer = window.setTimeout.bind(window);
  line.port1.onmessage = () => later.shift()?.();
  const soon = (f) => { later.push(f); line.port2.postMessage(0); };
  window.requestAnimationFrame = (f) => { soon(() => f(performance.now())); return 0; };
  window.setTimeout = (f, ms, ...a) => { if (!ms && document.hidden && typeof f === 'function') { soon(() => f(...a)); return 0; } return timer(f, ms, ...a); };

  /** The shapes in parts.ldr that [names] are made of. A printed element (98138pb001) has the shape of its plain one. */
  function shapesFor(names, all) {
    const out = new Map(), todo = [...names];
    while (todo.length) {
      const n = todo.pop(); if (out.has(n)) continue;
      const plain = /^(\d+[a-z]?)p\w+\.dat$/.exec(n)?.[1], text = all.get(n) ?? (plain && all.has(`${plain}.dat`) ? `0 ${/^0 (.*)/.exec(all.get(`${plain}.dat`))[1]} Printed\n0 Name: ${n}\n1 16 0 0 0 1 0 0 0 1 0 0 0 1 ${plain}.dat\n` : null);
      if (text == null) continue; // the instruction apps carry the studs and curves; anything else they report as missing
      out.set(n, text); for (const l of text.split('\n')) if (l.startsWith('1 ')) todo.push(l.split(' ').slice(14).join(' '));
    }
    return out;
  }
  /** Studio writes "the part's own color" as -1 and "its edge color" as -2 in the shapes file. */
  const own = (t) => t.replace(/^([1-4]) 16 /gm, '$1 -1 ').replace(/^([1-4]) 24 /gm, '$1 -2 ');

  /** The mosaic as a Studio file with its part shapes inside. It goes over without steps: the app then sets it out in its own standard
   *  steps, bottom layer first and the mosaic row by row. */
  async function studioFile(name, ldraw) {
    const all = new Map(); for (const b of (await (await fetch('../parts.ldr')).text()).split(/^0 FILE /m).slice(1)) { const end = b.indexOf('\n'); all.set(b.slice(0, end), b.slice(end + 1)); }
    const model = ldraw.split(/\r?\n/).filter((l) => l !== '0 STEP').join('\r\n'), parts = model.split('\r\n').filter((l) => l.startsWith('1 '));
    const shapes = shapesFor(new Set(parts.map((l) => l.split(' ').slice(14).join(' ').toLowerCase())), all), zip = new JSZip();
    zip.file('model.ldr', '\uFEFF' + model);
    zip.file('model2.ldr', '\uFEFF' + own(model) + [...shapes].map(([n, t]) => `0 FILE ${n}\r\n${own(t).trimEnd().replace(/\n/g, '\r\n')}\r\n0 NOFILE\r\n`).join(''));
    zip.file('errorPartList.err', '[]'); zip.file('.info', JSON.stringify({ version: '2.26.10_1', total_parts: parts.length, parts_db_version: 200 }));
    return new File([await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' })], name);
  }

  /** What is shown of the page. */
  const LOOK = `body > header, .bar, #whatsNew, #pages .drop, aside { display: none !important; }
    html, body { background: transparent !important; height: 100% !important; } main { height: 100% !important; } #pages { padding: 14px !important; }`;
  const sheets = () => [...document.querySelectorAll('#pages canvas.page')], top = () => $('#pages').getBoundingClientRect().top;
  /** The page being read: the last one that starts in the upper half. */
  function current() { const at = top() + $('#pages').clientHeight / 2; let n = 0; sheets().forEach((c, i) => { if (c.getBoundingClientRect().top <= at) n = i; }); return n; }
  /** The menu the app has for the page being read, in its list of steps; none for the cover and the lists. */
  const pageMenu = () => { const d = app().state.doc, n = d?.stepPages && d.steps.findIndex((s) => d.stepPages[s.modelStep] === current() + 1); return n >= 0 ? $(`select[data-pagesteps="${n}"]`) : null; };
  /** What one page can have: a number of steps, and for three of them how they share the page. */
  const THREE = { 31: ['3: two on top, one below', 'bottom'], 32: ['3: one on top, two below', 'top'], 33: ['3 side by side', 'side'] };
  function ownNow() {
    const m = pageMenu(); if (!m) return 'none'; if (m.value === '0') return 'same';
    const way = app().state.doc.steps[+m.dataset.pagesteps].arrange; return (m.value === '3' && Object.keys(THREE).find((k) => THREE[k][1] === way)) || m.value;
  }
  function onThisPage(n) {
    const m = pageMenu(); if (!m) return;
    const step = app().state.doc.steps[+m.dataset.pagesteps]; if (THREE[n]) step.arrange = THREE[n][1]; else delete step.arrange;
    m.value = n === 'same' ? '0' : THREE[n] ? '3' : n; m.dispatchEvent(new Event('change', { bubbles: true })); tell();
  }
  /** The app's menu for the steps on every page. Its kid-friendly guide has one of its own, with its own choices. */
  const perMenu = () => $(app().state.doc?.kid ? '#kidPerPage' : '#stepsPerPage');
  let told = '', toldPer = '', toldLooks = '', toldWays = false, toldPage = false;
  function tell() {
    const s = app().state, menu = perMenu(); if (!s.doc || !menu || !made) return;
    const m = pageMenu(), page = [sheets().length && current() + 1, sheets().length, ownNow()];
    if (page.join() !== told) { told = page.join(); post('page', ...page); }
    const looks = [+!!s.doc.allGray, +!!s.doc.kid, s.doc.rainbow || 0, +!!s.doc.rainbowKeepBlack], ways = $('#rainbowWay');
    if (ways && !toldWays) { toldWays = true; post('rainbowWays', ...[...ways.options].map((o) => `${o.value}=${o.textContent}`)); }
    if (looks.join() !== toldLooks) { toldLooks = looks.join(); post('looks', ...looks); }
    const per = [s.doc.kid ? menu.value : kept.get('steps.perPage') ?? '0', ...[...menu.options].filter((o) => o.value !== '').map((o) => `${o.value}=${o.textContent}`)];
    if (per.join('|') !== toldPer) { toldPer = per.join('|'); post('perPage', ...per); }
    if (m && !toldPage) { toldPage = true; post('pageChoices', ...[...m.options].filter((o) => o.value !== '0').flatMap((o) => [`${o.value}=${o.textContent}`, ...(o.value === '3' ? Object.entries(THREE).map(([k, [words]]) => `${k}=${words}`) : [])])); }
  }
  function dress() {
    const s = document.createElement('style'); s.textContent = LOOK; document.head.append(s);
    // Out of sight the page may have no width; the pages are then drawn for a usual one (a phone's own, on a phone).
    const pages = $('#pages'), width = Object.getOwnPropertyDescriptor(Element.prototype, 'clientWidth').get;
    Object.defineProperty(pages, 'clientWidth', { get: () => { const w = width.call(pages); return w > 120 ? w : Math.min(1040, screen.width || 1040); } });
    new MutationObserver(() => post('progress', status())).observe($('#status'), { childList: true, characterData: true, subtree: true });
    pages.addEventListener('scroll', tell, { passive: true }); setInterval(tell, 500);
  }

  const idle = async () => { do await wait(20); while (app().state.busy); };
  async function press(button) {
    await idle(); await keepSteps(); asked = ''; file = null; const before = status(); $(button).click(); await idle();
    if (asked) { post('ask', asked); return; }
    for (let i = 0; !file && i < 500; i++) await wait(20); // the last words of the file may still be on their way
    if (!file) throw new Error(status() === before ? 'The pack did not finish.' : status());
    post('file', ...file); post('pressed');
  }
  /** The model in the pack gets the very steps and page layout that are shown. */
  async function keepSteps() { const s = app().state, { saveModel } = await import(new URL('js/writer.js', document.baseURI)); s.file = new File([(await saveModel(s.build, s.doc)).blob], s.file.name); }
  let made = false, chain = Promise.resolve();
  async function make(name, ldraw) {
    const s = app().state, model = await studioFile(name, ldraw);
    if (lvl) { kept.set('steps.style', lvl.style); if (lvl.perPage) kept.set('steps.perPage', lvl.perPage); }
    // The kid-friendly guide, as if it had been left on for this file: the app then makes it straight away. Its own button stays the way in if not.
    if (lvl?.kid) kept.set(`${window.CBS ? 'cbs' : 'moc'}.run.${model.name}.${model.size}`, JSON.stringify({ kid: true }));
    await app().openFile(model);
    if (!s.doc || !sheets().length) throw new Error(status());
    if (lvl?.kid && !s.doc.kid) { $('#kid').click(); await idle(); if (!s.doc.kid || !sheets().length) throw new Error(status()); }
    await tick(); await putLabel();
    made = true; post('opened', s.doc.steps.length, sheets().length); tell();
  }
  /** Every page, as the app's own setting; a single page keeps its own number. */
  async function every(n) {
    if (app().state.doc?.kid) { await idle(); const kid = perMenu(); if ([...kid.options].some((o) => o.value === n)) { kid.value = n; kid.dispatchEvent(new Event('change', { bubbles: true })); await idle(); } tell(); return; }
    kept.set('steps.perPage', n); if (!app().state.doc) return;
    await idle(); app().renderAll(); const menu = $('#stepsPerPage'); menu.value = ''; menu.dispatchEvent(new Event('change', { bubbles: true })); tell();
  }
  /** The app's own buttons for turning everything gray, for its kid-friendly guide and for its rainbow. */
  const LOOKS = { gray: ['#allGray', 'allGray'], kid: ['#kid', 'kid'], rainbow: ['#rainbow', 'rainbow'] };
  /** How the rainbow runs, and whether black parts stay black. */
  async function rainbow(way, black) {
    for (const [q, prop, now] of [['#rainbowWay', 'value', way], ['#rainbowBlack', 'checked', black]]) {
      await idle(); const c = $(q); if (now === null || !c || c[prop] === now) continue;
      c[prop] = now; c.dispatchEvent(new Event('change', { bubbles: true })); await idle();
    }
    if (!sheets().length) throw new Error(status()); tell();
  }
  async function look(what, on) {
    await idle(); const [button, key] = LOOKS[what], d = app().state.doc; if (!d || !!d[key] === on) return;
    $(button).click(); await idle(); if (!!app().state.doc[key] !== on || !sheets().length) throw new Error(status()); tell();
  }
  const then = (job) => { chain = chain.then(job).catch((e) => post('failed', e?.message || e)); };
  window.StudCraftPack = {
    /** The build level, '1' to '5', or '' for none. Before open. */
    level: (code) => { lvl = LEVELS[code] || null; },
    /** Builder's notes as set in StudCraft: 'size', 'color', 'both' or 'none'. Before open. */
    notes: (code) => { notes = ['size', 'color', 'both', 'none'].includes(code) ? code : null; },
    /** Credits and details, as JSON (see putLabel). Before open, or any time after it. */
    label: (json) => { label = JSON.parse(json); if (made) then(putLabel); },
    /** Makes the pages from a mosaic's LDraw text, once for each time the page starts. [name] is the file's name, and the title on the cover. */
    open: (name, ldraw) => then(() => make(name, ldraw)),
    /** Makes a file with the app's own button; [yes] = the user already said yes to what was asked. */
    press: (button, yes) => then(() => { answer = yes === 'yes'; return press(button); }),
    /** One page on or back. */
    turn: (by) => { const all = sheets(), to = all[Math.max(0, Math.min(all.length - 1, current() + Number(by)))]; if (to) $('#pages').scrollBy({ top: to.getBoundingClientRect().top - top() - 14 }); },
    /** Steps on every page: one of the values told with perPage. */
    perPage: (n) => then(() => every(n)),
    /** 'gray' = every element light bluish gray, one count for each shape; 'kid' = the kid-friendly guide; 'rainbow' = red to dark purple by where each
     *  part sits, 'black' = black parts stay black in it. [on] is '1' or '0'. */
    look: (what, on) => then(() => (what === 'black' ? rainbow(null, on === '1') : look(what, on === '1'))),
    /** The rainbow's direction: one of the values told with rainbowWays. */
    rainbowWay: (way) => then(() => rainbow(way, null)),
    /** The same for the page being read only; 'same' = as every page again. The page after it starts with the next step. */
    thisPage: (n) => then(async () => { await idle(); onThisPage(n); }),
  };
  addEventListener('unhandledrejection', (e) => post('failed', e.reason?.message || e.reason));
  addEventListener('DOMContentLoaded', async () => { while (!app() || !status() || !window.studcraftPost) await wait(20); dress(); post('ready'); }); // it has its colors
})();
