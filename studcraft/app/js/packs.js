// The CBS Package and the Rebrickable Pack. The code of CBS Instructions and MOC Instructions (../instructions, just as it is on GitHub)
// makes them in a frame, from the mosaic as it is now: see instructions/host.js. Nothing starts before a button is pressed.
const PACKS = {
  cbs: { press: '#exportPkg', name: 'CBS Package (.zip)', short: 'CBS Package', hint: 'Instructions in the CBS design, parts list, wanted list, picture, and Studio file.' },
  moc: { press: '#exportRB', name: 'Rebrickable Pack (.zip)', short: 'Rebrickable Pack', hint: 'Instructions, parts lists, picture, Studio file, and a description, ready for Rebrickable.' },
};
/** Every step is drawn in 3D with all that is under it, so the work grows with the square of the pieces. The same limit as on the phone and the Mac. */
export const MAX_PACK_PIECES = 5000;
export const tooBig = (pieces) => (pieces > MAX_PACK_PIECES ? `This mosaic has ${pieces.toLocaleString('en-US')} pieces. Packs can be made for up to ${MAX_PACK_PIECES.toLocaleString('en-US')}. The Building instructions PDF works for any size.` : '');
/** The Studio file's name, which is also the title on the cover. */
export const packName = (title) => `${String(title).replace(/[\\/:*?"<>|\p{Cc}]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'Mosaic'}.io`;
const KEY = 'studcraft_steps_per_page';

/** The words of the instruction apps (instructions/cbs/js/about.js); a test compares them. */
export const CREDIT_WORDS = ['Made by', 'Perfected by', 'Modified by'], SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Master'];
export const CREDIT_KINDS = [['member', 'One of our members'], ['staff', 'Staff'], ['custom', 'Custom'], ['other', 'Someone else']];
const MAX_CREDITS = 7, MAX_TEXT = 60, MAX_LINK = 400, LONGEST_CODE = 213;
/** What is wrong with a link, by the rules of the instruction apps (linkProblem in about.js; a test compares them). '' when it is fine or empty. */
export function linkProblem(link) {
  const t = link.trim(), full = /^https?:\/\//i.test(t) ? t : `https://${t}`; if (!t) return '';
  if (!/^https?:\/\/[^\s/?#:@]+\.[^\s/?#:@]+(:[0-9]+)?([/?#]\S*)?$/i.test(full)) return 'Not printed: this is not a web address.';
  return new TextEncoder().encode(full).length > LONGEST_CODE ? 'Not printed: this address is too long for a code that scans well.' : '';
}

export function createPacks({ box, el, notify, needResult, saveName, mosaic, title }) {
  // For each app its frame, and how far it is: nothing, { making: 'what it is doing' } or { pages, page, own, perPage, choices }.
  const frames = {}, states = {}, wait = {}; let view = null, exporting = null, turn = 0;
  const words = (list) => list.map((x) => [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1)]);
  let level = ''; // the build level of the mosaic the pages were made for: its steps and pages follow it (host.js), so a change to the pages is then for this mosaic only
  let perPage = '';
  // Read again for each pack: a restored settings backup may have changed it.
  const readPerPage = () => { try { perPage = localStorage.getItem(KEY) ?? perPage; } catch { /* private window: the standard */ } };
  readPerPage();
  const button = (text, onclick) => el('button', { class: 'btn ghost', type: 'button', onclick }, text);
  const rows = Object.entries(PACKS).map(([app, p]) => { const get = button('Download', () => file(app)), look = button('Show pages', () => show(app)); get.dataset.pack = app; look.dataset.pages = app;
    return { app, get, look, row: el('div', { class: 'list-item' }, el('div', {}, el('strong', { text: p.name }), el('p', { text: p.hint })), el('div', { class: 'list-actions' }, look, get)) }; });
  const says = el('p', { class: 'hint', role: 'status', id: 'packSays' });
  const call = (app, what, ...words) => frames[app]?.contentWindow?.StudCraftPack?.[what](...words);
  // The kid-friendly guide has its own numbers of steps: there only the pages on screen change, for this mosaic.
  const every = el('select', { id: 'packPerPage', onchange: () => {
    if (states[view]?.kid) { call(view, 'perPage', every.value); return; }
    if (!level) { perPage = every.value; try { localStorage.setItem(KEY, perPage); } catch { /* not kept */ } }
    for (const a of Object.keys(frames)) if (!states[a]?.kid) call(a, 'perPage', every.value);
  } });
  /** 'gray' and 'kid', for this mosaic only. */
  const look = (what, id) => { const box = el('input', { type: 'checkbox', id, onchange: () => { states[view][what] = box.checked; call(view, 'look', what, box.checked ? '1' : '0'); if (box.checked && what !== 'kid' && what !== 'black') states[view][what === 'gray' ? 'rainbow' : 'gray'] = false; render(); } }); return box; };
  const gray = look('gray', 'packGray'), kid = look('kid', 'packKid'), rainbow = look('rainbow', 'packRainbow'), black = look('black', 'packRainbowBlack');
  const way = el('select', { id: 'packRainbowWay', onchange: () => { states[view].way = way.value; call(view, 'rainbowWay', way.value); } });
  const wayLabel = el('label', {}, 'Direction', way), blackLabel = el('label', { class: 'pack-look' }, black, 'Keep black parts black');
  /** Credits and details, for both packs: each mosaic's own, by its title, for as long as the page is open. */
  const labels = new Map(), card = () => labels.get(title()) ?? { skill: '', credits: [], time: '', ticks: false, link: '', linkWords: '' }, said = () => { const l = card(); return JSON.stringify({ ...l, time: l.time.trim(), link: l.link.trim(), linkWords: l.linkWords.trim() }); };
  const filled = () => { const l = card(); return Boolean(l.skill || l.credits.length || l.time || l.ticks || l.link); };
  const setCard = (l) => { labels.set(title(), l); for (const a of Object.keys(frames)) call(a, 'label', said()); };
  const menu = (all, now, name, onpick) => { const m = el('select', { 'aria-label': name }, ...all.map(([v, text]) => el('option', { value: v }, text))); m.value = now; m.onchange = () => onpick(m.value); return m; };
  const credits = el('div', { class: 'pack-credits', id: 'packCredits' });
  function drawCard() {
    const l = card(), set = (i, change) => setCard({ ...card(), credits: card().credits.map((c, n) => (n === i ? { ...c, ...change } : c)) });
    const text = (c, i, k, hint) => { const t = el('input', { type: 'text', maxlength: String(MAX_TEXT), placeholder: hint, 'aria-label': hint }); t.value = c[k]; t.oninput = () => set(i, { [k]: t.value }); t.dataset.credit = k; return t; };
    const skill = menu([['', 'None'], ...SKILL_LEVELS.map((x) => [x, x])], l.skill, 'Skill level', (v) => setCard({ ...card(), skill: v })); skill.id = 'packSkill';
    const line = (id, k, hint, max, after) => { const t = el('input', { id, type: 'text', maxlength: String(max), placeholder: hint, 'aria-label': hint }); t.value = l[k]; t.oninput = () => { setCard({ ...card(), [k]: t.value }); after?.(); }; return t; };
    const time = line('packTime', 'time', 'e.g. 45 minutes', MAX_TEXT), ticks = el('input', { id: 'packTicks', type: 'checkbox' }); ticks.checked = l.ticks; ticks.onchange = () => setCard({ ...card(), ticks: ticks.checked });
    const words = line('packLinkWords', 'linkWords', 'Scan for more', MAX_TEXT), wordsRow = el('label', {}, 'Words by the code', words), linkHint = el('p', { class: 'hint', id: 'packLinkHint', role: 'status' });
    const check = () => { const now = card().link; linkHint.textContent = linkProblem(now) || 'Printed as a QR code beside the finished model.'; wordsRow.hidden = !now.trim(); };
    const link = line('packLink', 'link', 'e.g. a video of the build', MAX_LINK, check); check();
    const add = button('Add a credit', () => { setCard({ ...card(), credits: [...card().credits, { word: CREDIT_WORDS[0], who: 'member', role: '', name: '' }] }); drawCard(); credits.querySelector('.pack-credit:last-of-type input')?.focus(); }); add.id = 'packAddCredit'; add.hidden = l.credits.length >= MAX_CREDITS;
    credits.replaceChildren(el('strong', { text: 'Credits and details' }), el('p', { class: 'hint', text: 'Printed in both packs, for this mosaic only.' }), el('label', {}, 'Skill level', skill), el('label', {}, 'Build time', time), el('label', {}, ticks, 'Boxes to tick off on the parts list'), el('label', {}, 'Link', link), linkHint, wordsRow,
      ...l.credits.map((c, i) => el('div', { class: 'pack-credit' }, menu(CREDIT_WORDS.map((x) => [x, x]), c.word, 'What they did', (v) => set(i, { word: v })), menu(CREDIT_KINDS, c.who, 'Who', (v) => { set(i, { who: v }); drawCard(); }),
        c.who === 'custom' && text(c, i, 'role', 'Their title, e.g. our founder'), text(c, i, 'name', c.who === 'other' ? 'Name' : 'Name (optional)'), button('Remove', () => { setCard({ ...card(), credits: card().credits.filter((_, n) => n !== i) }); drawCard(); }))), add);
  }
  const one = el('select', { id: 'packThisPage', onchange: () => call(view, 'thisPage', one.value) });
  const at = el('span', {}), back = button('Previous', () => call(view, 'turn', -1)), on = button('Next', () => call(view, 'turn', 1));
  const oneLabel = el('label', {}, 'This page', one), bar = el('div', { class: 'pack-bar', hidden: '' }, back, at, on, el('label', {}, 'Steps per page', every), oneLabel, el('label', { class: 'pack-look' }, gray, 'Everything gray'), el('label', { class: 'pack-look' }, kid, 'Kid-friendly guide'), el('label', { class: 'pack-look' }, rainbow, 'Rainbow'), wayLabel, blackLabel), pages = el('div', { class: 'pack-frames' });
  box.replaceChildren(credits, el('div', { class: 'list' }, ...rows.map((r) => r.row)), says, bar, pages);

  function render() {
    const s = states[view], there = Boolean(s?.pages), busy = Object.entries(states).find(([, x]) => x.making !== undefined);
    says.textContent = exporting ? exporting.says || `Making the ${PACKS[exporting.app].short}…` : busy ? `Making the pages. ${busy[1].making}` : ''; says.hidden = !says.textContent;
    for (const r of rows) { r.get.disabled = Boolean(exporting); r.look.textContent = view === r.app ? 'Hide pages' : 'Show pages'; r.look.setAttribute('aria-pressed', String(view === r.app)); }
    bar.hidden = !there || !s.choices; pages.classList.toggle('shown', there);
    for (const [app, f] of Object.entries(frames)) f.classList.toggle('shown', app === view && there);
    if (bar.hidden) return;
    gray.checked = Boolean(s.gray); kid.checked = Boolean(s.kid); rainbow.checked = Boolean(s.rainbow); black.checked = Boolean(s.black);
    const fill = (menu, all, now) => { if ([...menu.options].map((o) => o.value).join() !== all.map(([v]) => v).join()) menu.replaceChildren(...all.map(([v, text]) => el('option', { value: v }, text))); menu.value = now; };
    at.textContent = `Page ${s.page} of ${s.pages}`; back.disabled = s.page <= 1; on.disabled = s.page >= s.pages;
    wayLabel.hidden = blackLabel.hidden = !s.rainbow || !s.ways; if (s.ways) fill(way, s.ways, s.way);
    fill(every, s.choices, s.perPage); fill(one, [['same', 'Same'], ...(s.pageChoices ?? [])], s.own); oneLabel.hidden = s.own === 'none' || !s.pageChoices;
  }
  function drop(app) { clearTimeout(wait[app]); frames[app]?.remove(); delete frames[app]; delete states[app]; }
  function failed(app, why) { drop(app); if (exporting?.app === app) exporting = null; if (view === app) view = null; notify(`StudCraft could not make the instructions. ${why}`, true); render(); }

  /** Makes the pages of [app] unless they are there or on their way. */
  async function make(app) {
    if (frames[app] || states[app]) return true;
    states[app] = { making: '' }; render(); const mine = turn; let m;
    try { m = await mosaic(); } catch { if (mine === turn) failed(app, ''); return false; }
    if (mine !== turn) return false;
    const big = tooBig(m.pieces); if (big) { drop(app); exporting = null; view = null; notify(big, true); render(); return false; }
    const f = el('iframe', { title: PACKS[app].short, src: `instructions/${app}/pack.html` }); frames[app] = f; pages.append(f);
    wait[app] = setTimeout(() => failed(app, 'Check your connection.'), 60000);
    const hear = (what, ...w) => {
      if (frames[app] !== f) return; const s = states[app];
      if (what === 'ready') { clearTimeout(wait[app]); level = m.level || ''; call(app, 'level', level); readPerPage(); if (perPage) call(app, 'perPage', perPage); if (m.notes) call(app, 'notes', m.notes); if (filled()) call(app, 'label', said()); call(app, 'open', packName(m.title), m.ldraw); }
      else if (what === 'progress') { if (s.making !== undefined) s.making = w[0]; if (exporting?.app === app) exporting.says = w[0]; }
      else if (what === 'opened') { states[app] = { pages: Number(w[1]), page: 1, own: 'none' }; if (exporting?.app === app) call(app, 'press', PACKS[app].press); }
      else if (what === 'page') Object.assign(s, { page: Number(w[0]), pages: Number(w[1]), own: w[2] });
      else if (what === 'looks') Object.assign(s, { gray: w[0] === '1', kid: w[1] === '1', rainbow: w[2] !== '0', way: w[2], black: w[3] === '1' });
      else if (what === 'rainbowWays') s.ways = words(w);
      else if (what === 'perPage') Object.assign(s, { perPage: w[0], choices: words(w.slice(1)) });
      else if (what === 'pageChoices') s.pageChoices = words(w);
      else if (what === 'ask') { if (window.confirm(w[0])) call(app, 'press', PACKS[app].press, 'yes'); else exporting = null; }
      else if (what === 'file') save(...w);
      else if (what === 'pressed') exporting = null;
      else if (what === 'failed') { failed(app, w[0]); return; }
      render();
    };
    // host.js is the first script of that page and speaks only once the page has loaded.
    const early = setInterval(() => { try { if (f.contentWindow.StudCraftPack) { f.contentWindow.studcraftPost = hear; clearInterval(early); } } catch { /* not there yet */ } if (frames[app] !== f) clearInterval(early); }, 5);
    return true;
  }
  function save(name, type, b64) {
    const url = URL.createObjectURL(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type })), link = el('a', { href: url, download: saveName(name) });
    document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
  async function file(app) {
    if (!needResult() || exporting) return; exporting = { app, says: '' }; const there = states[app]?.pages; render();
    if (there) call(app, 'press', PACKS[app].press); else await make(app);
  }
  function show(app) { if (view === app) view = null; else if (needResult()) { view = app; make(app); } render(); }
  drawCard(); render();
  /** The mosaic changed: what was made of the old one is gone. */
  return { changed() { turn++; for (const app of Object.keys(PACKS)) drop(app); exporting = null; view = null; drawCard(); render(); } };
}
