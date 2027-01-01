// CBS Instructions — web app. Everything runs in this browser; files never leave the device.
import { showAfterUpdate, showAllUpdates } from './whatsnew.js?v=20270101151118';
import { PER_PAGE_CHOICES, ARRANGE, perPageLabel, stepsPerPage, KID_CHOICES, kidPerPage, appStepsPerPage, stepPages, setPageSteps, setRoom, roomOf, layoutText, readLayout } from './steplayout.js?v=20270101151118';
import { loadColors, Library, key } from './ldraw.js?v=20270101151118';
import { ModelBuild, STYLES } from './model.js?v=20270101151118';
import { ANY_COLORS, colorLabel, colorLine, Pictures, docFromModel, renderPDF, fileName, piecesLabel, pieceCount } from './guide.js?v=20270101151118';
import { docFromPDF, pagePNG, loadPDF } from './pdfin.js?v=20270101151118';
import { RAINBOW_WAYS, bestRainbow, rainbowLabel } from './rainbow.js?v=20270101151118';
import { saveModel } from './writer.js?v=20270101151118';
import { sendToBrickLink, sendToRebrickable, rebrickableSignIn, rebrickableSignOut, rebrickableForgetKey, rbState, openExternal, RB_MOCS, brickLinkXML, rebrickableCSV, RB_IMPORT } from './share.js?v=20270101151118';
import { hasSizeTips } from './swaps.js?v=20270101151118';
import { fullCheck, loadElements, report as checkReport, whyUnchecked } from './buildcheck.js?v=20270101151118';
const isPlain = () => !!S.doc?.plain;
const guidePDF = (d) => (isPlain() ? renderRebrickablePDF(d, S.pics, S.pdfBytes) : renderPDF(d, S.pics, S.pdfBytes));
const guideName = (d) => (d.kid ? `${rbSlug(d.title)}-v${rbMajor(d.version)}-kids.pdf` : isPlain() ? `${rbSlug(d.title)}-v${rbMajor(d.version)}-instructions.pdf` : fileName(d));
import { rebrickablePack, renderRebrickablePDF, cbsPackage, slug as rbSlug, major as rbMajor } from './rebrickable.js?v=20270101151118';
import { createModelCatalog, title as modelTitle } from './modellists.js?v=20270101151118';
import { KEY_PAGES, bearerGet, cloudKeyToken, createKeyFinder, takeKeyRedirect } from './geminikey.js?v=20270101151118';
import { createPriceChecker, renderGoogleButton, TrackerAuthError, PRICE_SOURCE, DEFAULT_TRACKER_URL, CBS_WEB_CLIENT_ID } from './pricecheck.js?v=20270101151118';
import { CREDIT_WORDS, CREDIT_KINDS, SKILL_LEVELS, creditKind, creditWord, linkProblem, linkURL, setCreditKind, shownSkill, shownTime, suggestedSkill, suggestedTime, LINK_WORDS, LINK_KINDS, linkKind, linkWord, rowURL, rowProblem, rowTitle } from './about.js?v=20270101151118';
import { startTutorial } from './tutorial.js?v=20270101151118';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const S = { file: null, handle: null, kind: null, pdfBytes: null, build: null, doc: null, pics: new Pictures(), lib: new Library(), busy: false, dirty: false, notes: [], lastExport: null };

function status(t) { $('#status').textContent = t; const s = $('#tabStatus'); if (s) s.textContent = t; }

// on a phone the panel and the guide take turns: the buttons along the bottom switch between them
const views = { change: 0, preview: 0 };
/** Shows the panel ('change') or the guide ('preview') on a phone, where it was left. `top` starts at its beginning. */
function setView(v, top = false) {
  const was = document.body.dataset.view; if (was && was !== v) views[was] = scrollY;
  if (top) views[v] = 0;
  document.body.dataset.view = v;
  for (const b of document.querySelectorAll('#tabs [data-view]')) b.setAttribute('aria-pressed', b.dataset.view === v);
  if (innerWidth > 800 || (was === v && !top)) return;
  const page = v === 'preview' && S.changedPage ? $('#pages').children[S.changedPage - 1] : null; S.changedPage = null;
  if (page) page.scrollIntoView({ block: 'start' }); else scrollTo(0, views[v]);
}
$('#tabs')?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.view) setView(b.dataset.view); else $('#exportBig').click(); });

// ---------- live prices (Brick Checker), CBS edition only ----------
const checker = createPriceChecker({ storage: localStorage });
if (!checker.state().url) { try { checker.setUrl(DEFAULT_TRACKER_URL); } catch { /* fine */ } }
const money = (n) => '$' + n.toFixed(2);
const priceLots = (d) => [...d.parts, ...d.extraParts].filter((p) => !/not lego/i.test(p.note || ''));
const priceKey = (p) => (p.blColor != null ? `${p.blNumber || p.number}:${p.blColor}` : null);
S.kept = new Set(); // the fold-out parts that are open
document.addEventListener('toggle', (e) => { const k = e.target.dataset?.keep; if (k) e.target.open ? S.kept.add(k) : S.kept.delete(k); }, true);
S.prices = null; // { prices: {key: usd}, failed: [keys], at }

/** A Google identity token: Android signs in natively (WebViews can't show Google's button); elsewhere Google's button. */
function googleIdToken(host) {
  if (window.AndroidBridge?.googleSignIn) {
    return new Promise((resolve, reject) => {
      window.__cbsGoogle = (tok, err) => (tok ? resolve(tok) : reject(new Error(err || 'Google sign-in did not finish.')));
      window.AndroidBridge.googleSignIn(CBS_WEB_CLIENT_ID);
    });
  }
  return renderGoogleButton(host, CBS_WEB_CLIENT_ID);
}

async function connectChecker(form) {
  const st = form.querySelector('#pcStatus'), host = form.querySelector('#pcButton');
  try {
    checker.setUrl(form.querySelector('#pcUrl').value);
    st.textContent = 'Checking Brick Checker…';
    const conf = await checker.config();
    if (!conf.signIn) throw new Error("This Brick Checker isn't set up for Google sign-in.");
    st.textContent = window.AndroidBridge?.googleSignIn ? 'Choose your Google account…' : 'Sign in with Google below to finish connecting.';
    const tok = await googleIdToken(host);
    host.replaceChildren();
    await checker.signIn(tok);
    st.textContent = `Connected${checker.state().email ? ' as ' + checker.state().email : ''}.`;
    renderAll();
  } catch (e) {
    host.replaceChildren();
    st.textContent = e instanceof TrackerAuthError ? `Brick Checker refused this sign-in (${e.message}).` : e.message;
  }
}

/** "Check the build": studs and connections, colours, part numbers and steps, with a short report. */
async function runFullCheck() {
  if (!S.build) return;
  busy(true); status('Checking the build…');
  try {
    await loadElements();
    S.doc.issues = fullCheck(S.build, new Set(S.doc.ignoredIssues || []));
    S.report = checkReport(S.build, S.doc, S.doc.issues);
    const bad = S.report.filter((r) => !r.ok && !r.unchecked).length, un = S.report.filter((r) => r.unchecked).map((r) => r.label.toLowerCase());
    status(un.length ? `Not checked: ${un.join(', ')}.${bad ? ` ${bad} other area${bad === 1 ? ' needs' : 's need'} a look.` : ''}` : bad ? `Build check: ${bad} area${bad === 1 ? '' : 's'} need a look. Fixes are listed under each problem.` : 'Build check passed: connections, colours, part numbers and steps all look right.');
  } catch (e) { status('Build check failed: ' + e.message); }
  busy(false); renderAll();
}

async function checkPrices() {
  const d = S.doc; if (!d) return;
  if (!checker.state().connected) { status('Connect Brick Checker in Settings (⚙︎) first.'); openSettings(); return; }
  const keys = [...new Set(priceLots(d).map(priceKey).filter(Boolean))];
  if (!keys.length) { status('These parts have no BrickLink colours to price. Prices work for models opened from .io / .ldr files.'); return; }
  busy(true);
  try {
    const r = await checker.prices(keys, (n, t) => status(`Getting live prices… ${n} of ${t}`));
    S.prices = { ...r, at: Date.now() };
    const t = priceTotals(d);
    status(`Parts cost about ${money(t.total)} on BrickLink (${t.priced} of ${t.lots} lots priced). ${PRICE_SOURCE}.`);
  } catch (e) {
    status(e instanceof TrackerAuthError ? 'Brick Checker needs you to sign in again (Settings).' : e.message);
  } finally { busy(false); renderAll(); }
}

function priceTotals(d) {
  const P = S.prices?.prices || {}; let total = 0, priced = 0, pieces = 0; const rows = [], missing = [];
  for (const p of priceLots(d)) {
    const k = priceKey(p), u = k ? P[k] : undefined;
    if (u) { total += u * p.qty; priced++; pieces += p.qty; rows.push({ p, u, sum: u * p.qty }); } else missing.push(p);
  }
  rows.sort((a, b) => b.sum - a.sum);
  return { total, priced, pieces, lots: priceLots(d).length, rows, missing };
}

function priceCard(d) {
  const st = checker.state();
  const h = [`<section class="card"><h3>Parts cost</h3>`];
  if (S.prices) {
    const t = priceTotals(d);
    h.push(`<p><b style="font-size:1.4em">${money(t.total)}</b> <span class="sub">on BrickLink, ${t.priced} of ${t.lots} lots</span></p>
      <details><summary>Price per lot</summary><table class="prices">${t.rows.map((r) => `<tr><td>${r.p.qty}x ${esc(r.p.name)}<div class="sub">${esc(r.p.color || '')}</div></td><td>${money(r.u)}</td><td><b>${money(r.sum)}</b></td></tr>`).join('')}</table>
      ${t.missing.length ? `<p class="sub">No recent sales (not in the total): ${t.missing.slice(0, 8).map((p) => esc(`${p.blNumber || p.number} ${p.color || ''}`)).join(', ')}${t.missing.length > 8 ? '…' : ''}</p>` : ''}</details>
      <p class="sub">${PRICE_SOURCE}. Prices are kept for a day.</p>`);
  } else h.push(`<p class="sub">${st.connected ? `Live BrickLink prices from Brick Checker${st.email ? ` (${esc(st.email)})` : ''}.` : 'Connect Brick Checker in Settings to see what the parts cost.'}</p>`);
  h.push(`<div class="row"><button data-act="prices">💲 ${S.prices ? 'Check again' : 'Check prices'}</button>${st.connected ? '' : '<button class="link" data-act="settings">Connect…</button>'}</div></section>`);
  return h.join('');
}
function busy(on) { S.busy = on; document.body.classList.toggle('busy', on); }
const runKey = (f = S.file) => f ? `cbs.run.${f.name}.${f.size}` : null;
const linkHint = (d) => linkProblem(d) || (!linkURL(d) ? 'Prints a QR code that builders can scan.' : d.includeFinished ? 'Printed as a QR code where the finished model is shown.' : 'Not printed: turn on the Finished page below.');
function saveRun() {
  if (!S.doc || !runKey()) return;
  const d = { ...S.doc, hero: null, steps: S.doc.steps.map((s) => ({ title: s.title, text: s.text, badge: s.badge, aiFixed: s.aiFixed, layout: layoutText(s) })), stepPages: null, parts: [], extraParts: [], infoPages: [] };
  try { localStorage.setItem(runKey(), JSON.stringify(d)); } catch { /* storage full: skip */ }
}
function loadRun() { try { return JSON.parse(localStorage.getItem(runKey()) || 'null'); } catch { return null; } }
function restoreInto(d, old) {
  if (!old) return;
  for (const k of ['title', 'series', 'version', 'date', 'about', 'finishedTagline', 'includeAbout', 'includeParts', 'includeFinished', 'usedAI', 'ignoredIssues', 'buildAnyway', 'changes', 'showChanges', 'plain', 'stepsPerPage', 'kidPerPage', 'colorNote', 'sizeNote', 'credits', 'links', 'notes', 'skill', 'buildTime', 'partTicks', 'link', 'linkWords', 'kid', 'ownSteps']) if (old[k] !== undefined) d[k] = old[k];
  const laid = (old.steps || []).some((s) => s.layout); // pages set by hand: this run's, or else the file's own
  if (old.steps && old.steps.length === d.steps.length) d.steps.forEach((s, i) => { if (laid) { for (const k of ['pageSteps', 'room', 'arrange']) delete s[k]; Object.assign(s, readLayout(old.steps[i].layout)); } Object.assign(s, { title: old.steps[i].title, text: old.steps[i].text, badge: old.steps[i].badge, aiFixed: old.steps[i].aiFixed }); });
}

// ---------- opening ----------
async function openFile(file, handle = null) {
  S.prices = null;
  // a fresh library per file: shapes missing from the last model must not count against this one
  const folder = S.lib.folder; S.lib = new Library(); S.lib.folder = folder;
  S.file = file; S.handle = handle; S.pics = new Pictures(); S.dirty = false; S.lastExport = null;
  const ext = file.name.split('.').pop().toLowerCase();
  busy(true);
  try {
    if (['io', 'ldr', 'mpd'].includes(ext)) {
      S.kind = 'model'; S.pdfBytes = null;
      status(`Reading ${file.name}…`);
      const style = localStorage.getItem('steps.style') || 'standard';
      S.build = await ModelBuild.load(file, S.lib, style === 'keep' ? null : style);
      S.notes = [...S.build.notes];
      const old = loadRun();
      S.own = old?.kid ? kidSteps(S.build, old.ownSteps) : null;
      S.doc = await docFromModel(S.build, S.pics, status, { oneColor: !!old?.oneColor, gray: !!old?.allGray, rainbow: old?.rainbow || null, keepBlack: !!old?.rainbowKeepBlack, kid: !!old?.kid });
      restoreInto(S.doc, old); attachChanges();
      await loadElements();
      S.report = null;
      S.doc.issues = fullCheck(S.build, new Set(S.doc.ignoredIssues || []));
      const errs = S.doc.issues.filter((i) => i.severity === 'error').length;
      const why = whyUnchecked(S.build);
      status(why
        ? `The build wasn\u2019t checked and pictures are missing, because ${why}. Choose your LDraw folder in Settings (⚙︎), then open the file again.`
        : `Built ${S.doc.steps.length} steps from the model` + (errs ? `. Build check found ${errs} problem${errs === 1 ? '' : 's'}.` : '.'));
    } else if (ext === 'pdf') {
      S.kind = 'pdf'; S.build = null; S.notes = [];
      S.pdfBytes = new Uint8Array(await file.arrayBuffer());
      S.doc = await docFromPDF(S.pdfBytes, file.name.replace(/\.pdf$/i, ''), status);
      restoreInto(S.doc, loadRun());
      status(`Guide made: ${S.doc.steps.length} steps, ${S.doc.parts.length} part lots.`);
    } else { status('Open a PDF, .io, .ldr or .mpd file.'); busy(false); return; }
    setView('preview', true);
    S.pageCount = 0; // not the last guide's; preview() counts this one
    renderAll();
    await preview();
    if (localStorage.getItem('ai.onConvert') === '1') aiFix(null);
  } catch (e) { console.error(e); status('Could not open it: ' + e.message); }
  busy(false);
}

async function pickFile() {
  if (window.showOpenFilePicker) {
    try {
      const [h] = await window.showOpenFilePicker({ types: [{ description: 'Instructions or models', accept: { 'application/pdf': ['.pdf'], 'application/octet-stream': ['.io', '.ldr', '.mpd'] } }] });
      return openFile(await h.getFile(), h);
    } catch (e) { if (e.name === 'AbortError') return; }
  }
  $('#fileInput').click();
}

// ---------- new project ----------
const DROP = '<div class="drop"><div>📄🧱</div><h2>Open an instructions PDF, or a Stud.io or LDraw model</h2><p>' + 'It\u2019s rebuilt in the Central Brick Society style.' + ' Files stay on this device. No AI needed.</p><div class="dropGo"><button type="button" class="gold" data-go="open">Open my file</button><button type="button" data-go="sample">Open a sample file</button><button type="button" data-go="tour">Show me how it works</button></div></div>';
function newProject() {
  if (S.busy) return;
  if (S.dirty && !confirm('Your step changes aren\u2019t saved into the model file yet. Start a new project anyway?')) return;
  Object.assign(S, { file: null, handle: null, kind: null, pdfBytes: null, build: null, doc: null, pics: new Pictures(), dirty: false, notes: [], lastExport: null, lastPDF: null, pageCount: 0 });
  $('#pages').innerHTML = DROP;
  renderAll();
  status('New project: open an instructions PDF or a Stud.io / LDraw model.');
  pickFile();
}

// ---------- the kid-friendly guide ----------
/** Cuts the steps down to 3 pieces at most. Returns the steps as they were, with the user's own wording back on them. */
function kidSteps(b, wording) {
  if (wording?.length === b.steps.length) b.steps.forEach((s, i) => { s.savedTitle = wording[i].title; s.savedText = wording[i].text; s.savedLayout = wording[i].layout; });
  const own = b.steps.map((s) => ({ ...s, parts: [...s.parts] }));
  b.restep(STYLES.junior);
  return own;
}
/** Switches it on or off. The model file is only touched by Save Steps to Model. */
async function setKid(on) {
  const b = S.build, d = S.doc;
  if (on) d.kid = true; else delete d.kid;
  if (!b) { saveRun(); renderAll(); status('Redrawing the preview…'); await preview(); status(on ? 'Showing the kid-friendly guide.' : 'Showing the standard guide.'); return; }
  keepWording();
  if (on) { d.ownSteps = b.steps.map((s) => ({ title: s.savedTitle || '', text: s.savedText || '', layout: s.savedLayout || '' })); S.own = kidSteps(b); d.steps = []; }
  else if (S.own) {
    const at = (s, p) => `${s.owner.toLowerCase()}|${p.src}`, now = new Map(); // parts fixed or removed meanwhile stay that way
    for (const s of b.steps) for (const p of s.parts) if (p.src >= 0) now.set(at(s, p), p);
    b.steps = S.own.map((s) => ({ ...s, parts: s.parts.map((p) => (p.src >= 0 ? now.get(at(s, p)) : p)).filter(Boolean) }));
    S.own = null; delete d.ownSteps; d.steps = [];
  }
  await redraw(on ? 'Kid-friendly guide: 3 pieces a step at most.' : 'Back to the standard guide and its steps.', false);
}

// ---------- editing a model ----------
/** Puts wording the user changed on the model's steps. */
function keepWording() {
  const b = S.build;
  for (const d of S.doc.steps) { const st = b.steps.find((s) => s.id === d.modelStep); if (st) { st.savedTitle = d.title !== d.autoTitle ? d.title : ''; st.savedText = d.text !== d.autoText ? d.text : ''; st.savedLayout = layoutText(d); } }
}
async function redraw(msg, edited = true) {
  const b = S.build; if (!b) return;
  keepWording();
  b.steps = b.steps.filter((s) => s.parts.length || s.addsSub.length);
  busy(true); if (edited) S.dirty = true;
  const old = S.doc;
  S.pics = new Pictures();
  S.doc = await docFromModel(b, S.pics, status, { oneColor: !!old.oneColor, gray: !!old.allGray, rainbow: old.rainbow || null, keepBlack: !!old.rainbowKeepBlack, kid: !!old.kid });
  for (const k of ['title', 'series', 'version', 'date', 'about', 'finishedTagline', 'includeAbout', 'includeParts', 'includeFinished', 'usedAI', 'ignoredIssues', 'buildAnyway', 'specs', 'changes', 'showChanges', 'plain', 'stepsPerPage', 'kidPerPage', 'colorNote', 'sizeNote', 'credits', 'links', 'notes', 'skill', 'buildTime', 'partTicks', 'link', 'linkWords', 'kid', 'ownSteps']) if (old[k] !== undefined) S.doc[k] = old[k];
  // the Colours line follows the guide unless the user wrote their own
  const cl = S.doc.specs.find((s) => s.label === 'Colours');
  if (cl && [ANY_COLORS, colorLine(S.doc.parts), colorLine(S.doc.parts, true), colorLine(old.parts), colorLine(old.parts, true)].includes(cl.value)) cl.value = colorLine(S.doc.parts, !!S.doc.oneColor);
  attachChanges();
  S.doc.issues = fullCheck(b, new Set(S.doc.ignoredIssues || []));
  if (S.report) S.report = checkReport(b, S.doc, S.doc.issues);
  const warn = b.editWarnings();
  S.notes = [...b.notes, ...warn];
  status(msg || (warn.length ? 'Steps updated — see Build check.' : 'Steps updated. Save to model to keep the change in the file.'));
  renderAll(); await preview(); saveRun(); busy(false);
}
const idx = (step) => S.build.steps.findIndex((s) => s.id === step.modelStep);
/** Puts each recorded change on the step page it belongs to. */
function attachChanges() {
  if (!S.doc) return;
  for (const s of S.doc.steps) s.changes = (S.doc.changes || []).filter((c) => c.stepId && c.stepId === s.modelStep).map((c) => c.note);
}
function neighbour(i, dir) { const st = S.build.steps; for (let j = i + dir; j >= 0 && j < st.length; j += dir) if (key(st[j].owner) === key(st[i].owner)) return j; return -1; }
const ops = {
  up(step) { const i = idx(step), j = neighbour(i, -1); if (j < 0) return status('This step can’t move further up.'); [S.build.steps[i], S.build.steps[j]] = [S.build.steps[j], S.build.steps[i]]; redraw(); },
  down(step) { const i = idx(step), j = neighbour(i, 1); if (j < 0) return status('This step can’t move further down.'); [S.build.steps[i], S.build.steps[j]] = [S.build.steps[j], S.build.steps[i]]; redraw(); },
  merge(step) { const i = idx(step), j = neighbour(i, 1); if (j < 0) return status('There’s no next step to merge with.'); const a = S.build.steps[i], b = S.build.steps[j]; a.parts.push(...b.parts); a.addsSub.push(...b.addsSub); a.subRefs.push(...b.subRefs); S.build.steps.splice(j, 1); redraw(); },
  split(step) {
    const b = S.build, i = idx(step), st = b.steps[i]; if (st.parts.length < 2) return status('This step has only one part.');
    const R = b.rotation(st.owner);
    const lv = new Map(); for (const p of st.parts) { const l = b.level(p, R); if (!lv.has(l)) lv.set(l, []); lv.get(l).push(p); }
    let groups = [...lv.keys()].sort((x, y) => y - x).map((l) => lv.get(l));
    if (groups.length < 2) { const s = [...st.parts].sort((x, y) => b.box(y).lo[2] - b.box(x).lo[2]); groups = [s.slice(0, s.length >> 1), s.slice(s.length >> 1)]; }
    const nw = groups.map((g, n) => ({ ...st, savedLayout: n ? '' : st.savedLayout, id: n ? st.id + '_' + n + Math.random().toString(36).slice(2, 5) : st.id, parts: g, label: '', addsSub: n === groups.length - 1 ? st.addsSub : [], subRefs: n === groups.length - 1 ? st.subRefs : [] }));
    b.steps.splice(i, 1, ...nw); redraw();
  },
  remove(step) {
    const i = idx(step), j = neighbour(i, -1) >= 0 ? neighbour(i, -1) : neighbour(i, 1); if (j < 0) return status('That’s the only step of this model.');
    const a = S.build.steps[j], s = S.build.steps[i]; a.parts.push(...s.parts); a.addsSub.push(...s.addsSub); a.subRefs.push(...s.subRefs); S.build.steps.splice(i, 1); redraw();
  },
  movePart(step, lot, all, to) {
    const b = S.build, i = idx(step), st = b.steps[i];
    const match = st.parts.filter((p) => `${p.file.toLowerCase()}|${p.color}` === lot); const moving = all ? match : match.slice(0, 1);
    let dest;
    if (to === 'prev') dest = neighbour(i, -1); else if (to === 'next') dest = neighbour(i, 1);
    else { b.steps.splice(i + 1, 0, { id: 'n' + Date.now(), parts: [], owner: st.owner, subCount: st.subCount, addsSub: [], subRefs: [], savedTitle: '', savedText: '', label: '' }); dest = i + 1; }
    if (dest < 0) return status('There’s no step that way in this part of the model.');
    const ids = new Set(moving.map((p) => p.id)); st.parts = st.parts.filter((p) => !ids.has(p.id)); b.steps[dest].parts.push(...moving); redraw();
  },
  restep(name) { const r = S.build.restep(STYLES[name]); if (!r.split && !r.merged) return status(`Every step already fits ${STYLES[name].name}.`); S.build.notes.push(`Re-stepped for ${STYLES[name].name}: split ${r.split}, merged ${r.merged}.`); redraw(); },
  fix(issue, fix) {
    // the step holding the part, so the guide can show the change there
    const st = S.build.steps.find((x) => key(x.owner) === issue.owner && x.parts.some((p) => p.src === issue.src));
    const was = issue.message.replace(/^Step \d+:\s*/, '');
    const note = `${fix.label}. Before: ${/^[A-Z]{2}/.test(was) ? was : was[0].toLowerCase() + was.slice(1)}`;
    if (!S.build.apply(fix, issue)) return;
    S.doc.changes = [...(S.doc.changes || []), { stepId: st?.id || null, note }];
    S.jumpTo = st?.id || null;
    redraw(fix.action === 'remove' ? 'Removed the part. The change is marked in the guide.' : fix.action === 'recolor' ? 'Changed the colour everywhere it\u2019s used. The change is marked in the guide; save to the model to keep it.' : 'Moved the part. The change is marked in the guide.');
  },
  ignore(issue) { S.doc.ignoredIssues = [...(S.doc.ignoredIssues || []), issue.id]; S.doc.issues = S.doc.issues.filter((i) => i.id !== issue.id); saveRun(); renderAll(); },
  unignore() { S.doc.ignoredIssues = []; S.doc.issues = fullCheck(S.build); saveRun(); renderAll(); },
};

// ---------- AI (optional; Gemini, then OpenAI, then Claude; Claude only after a yes) ----------
const AI_NAMES = { gemini: 'Gemini', openai: 'OpenAI', claude: 'Claude' };
const AI = {
  key: (p) => localStorage.getItem(`ai.${p}`) || '',
  /** Every provider in the user's order ("Try in this order"); missing ones go in their usual place. */
  order() {
    AI.migrate();
    const saved = (localStorage.getItem('ai.providerOrder') || '').split(',').filter((p, i, a) => AI_NAMES[p] && a.indexOf(p) === i);
    return [...saved, ...Object.keys(AI_NAMES).filter((p) => !saved.includes(p))];
  },
  off() { AI.migrate(); return (localStorage.getItem('ai.providersOff') || '').split(',').filter((p) => AI_NAMES[p]); },
  /** Switched-on providers, in order. */
  active: () => { const off = AI.off(); return AI.order().filter((p) => !off.includes(p)); },
  usable: () => AI.active().filter((p) => AI.key(p)),
  /** The old Order picker ("gemini,claude", "gemini" ...) becomes an order with switches; OpenAI goes after Gemini. */
  migrate() {
    if (localStorage.getItem('ai.providerOrder') !== null) return;
    const old = localStorage.getItem('ai.order') || 'gemini,claude';
    const was = old.split(',');
    const order = was[0] === 'claude' ? ['claude', 'gemini', 'openai'] : ['gemini', 'openai', 'claude'];
    localStorage.setItem('ai.providerOrder', order.join(','));
    localStorage.setItem('ai.providersOff', ['gemini', 'claude'].filter((p) => !was.includes(p)).join(','));
    localStorage.removeItem('ai.order');
  },
};
const models = createModelCatalog();
/** A 404 means the model is gone (it costs nothing): drop it and try once more with Recommended. */
async function sendWithModel(p, send) {
  const model = models.model(p);
  let r = await send(model);
  if (r.status === 404) { models.drop(p, model); if (models.model(p) !== model) r = await send(models.model(p)); }
  return r;
}
const PROMPT = `This is one step of a brick-building instruction booklet (new pieces outlined in gold, earlier ones faded, or a page from an existing booklet).
Reply with JSON only: {"title": "1-4 words naming what the step does", "text": "1-3 short, plain, friendly sentences telling the builder what to do"}.
Never mention software. Keep the parts as given.`;
/** One AI's answer, as JSON. Throws with a status (429 = rate limited) when it fails. */
async function sendAI(p, png64, prompt) {
  const fail = async (r) => { let m = ''; try { m = (await r.json()).error?.message || ''; } catch { /* not JSON */ } const e = new Error(`HTTP ${r.status} ${m}`.trim()); e.status = r.status; return e; };
  const parse = (t) => JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
  if (p === 'gemini') {
    const r = await sendWithModel('gemini', (model) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': AI.key('gemini') },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inline_data: { mime_type: 'image/png', data: png64 } }, { text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2 } }) }));
    if (!r.ok) throw await fail(r);
    return parse((await r.json()).candidates[0].content.parts.map((x) => x.text || '').join(''));
  }
  if (p === 'openai') {
    const r = await sendWithModel('openai', (model) => fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + AI.key('openai') },
      body: JSON.stringify({ model, max_completion_tokens: 4000, response_format: { type: 'json_object' }, messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: 'data:image/png;base64,' + png64 } }, { type: 'text', text: prompt }] }] }) }));
    if (!r.ok) throw await fail(r);
    const t = (await r.json()).choices?.[0]?.message?.content;
    if (!t) throw new Error('returned no text');
    return parse(t);
  }
  const r = await sendWithModel('claude', (model) => fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': AI.key('claude'), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model, max_tokens: 1000, messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/png', data: png64 } }, { type: 'text', text: prompt }] }] }) }));
  if (!r.ok) throw await fail(r);
  return parse((await r.json()).content.map((x) => x.text || '').join(''));
}
/** Tries the switched-on AIs one at a time; a failure moves on quietly to the next. One error listing every reason only when all fail. */
async function askAI(png64, context, note) {
  const prompt = PROMPT + (context ? `\nWhat the app has now: ${context}` : '') + (note ? `\nThe user asks: ${note}` : '');
  const errs = [];
  for (const p of AI.active()) {
    const name = AI_NAMES[p];
    if (!AI.key(p)) { errs.push(`${name}: no API key in Settings`); continue; }
    if (S.aiDown.has(p)) { errs.push(`${name}: unavailable earlier in this run`); continue; }
    try { return { used: name, json: await sendAI(p, png64, prompt) }; }
    catch (e) { errs.push(`${name}: ${e.message}`); if (e.status === 429) S.aiDown.add(p); }
  }
  throw new Error(errs.join(' · ') || 'Every AI is switched off in Settings.');
}
async function stepPNG(s) {
  let c;
  if (s.pic?.kind === 'img') c = S.pics.map.get(s.pic.id).canvas;
  else c = await pagePNG(S.pdfBytes, s.sourcePage ?? s.pic?.page ?? 0, 1400);
  return c.toDataURL('image/png').split(',')[1];
}
async function aiFix(only) {
  if (!AI.usable().length) return status(AI.active().length ? 'Add a Gemini, OpenAI or Claude API key in Settings first.' : 'Every AI is switched off. Switch one on in Settings.');
  S.aiDown = new Set(); busy(true);
  await models.refreshStale();
  const note = $('#aiNote')?.value || '';
  const list = only ? [only] : S.doc.steps;
  let done = 0; const used = [];
  for (const s of list) {
    status(`AI is rewording step ${s.number}…`);
    try {
      const ctx = `"${s.title}": ${s.text} Parts: ${s.parts.map((p) => `${p.qty}x ${p.name} ${colorLabel(S.doc, p)}`).join('; ')}`;
      const r = await askAI(await stepPNG(s), ctx, S.doc.kid ? note + ' Write for a young child: very short, simple sentences.' : note);
      if (r.json.title) s.title = r.json.title; if (r.json.text) s.text = r.json.text; s.aiFixed = true; done++; if (!used.includes(r.used)) used.push(r.used);
    } catch (e) { status('AI: ' + e.message); if (!done) break; }
  }
  if (done) { S.doc.usedAI = used.join(' + '); status(`AI reworded ${done} step${done === 1 ? '' : 's'}.`); }
  busy(false); renderAll(); saveRun(); preview();
}

// ---------- preview / export / save ----------
let previewTimer = null, previewRun = 0;
const perPageStatus = () => { if (S.doc) status(S.doc.kid ? `Steps per page: ${kidPerPage(S.doc)} in the kid-friendly guide.` : `Steps per page: ${perPageLabel(stepsPerPage(S.doc))}${S.doc.stepsPerPage == null ? ' (from Settings)' : ' for this guide'}.`); };
function schedulePreview() { clearTimeout(previewTimer); previewTimer = setTimeout(preview, 700); }
/// Says how the guide came out, right under the Steps per page menu.
const pageNote = () => (S.doc && S.pageCount ? `${S.doc.kid ? (kidPerPage(S.doc) === 1 ? 'One step a page' : `Up to ${kidPerPage(S.doc)} steps a page`) : perPageLabel(stepsPerPage(S.doc)) + (stepsPerPage(S.doc) % 9 ? ' per page' : '')}: ${S.pageCount} pages in this guide` : '');
function showPageNote(text = pageNote()) { const n = $('#perPageNote'); if (n) n.textContent = text; }
/// A new steps-per-page choice: no typing pause, and the menu says what is happening.
async function redrawNow() { showPageNote('Updating…'); status('Redrawing the preview…');
  try { await preview(); perPageStatus(); } catch (e) { console.error(e); showPageNote(''); status('Preview failed: ' + e.message); }
}
/// Page numbers of the drawn pages in view, so they are redrawn first.
function pagesInView(pages, count) {
  const seen = pages.flatMap((c, k) => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight ? [Math.min(k + 1, count)] : []; });
  return seen.length ? [...new Set(seen)] : [1];
}
async function preview() {
  if (!S.doc) return;
  clearTimeout(previewTimer);
  const doc = S.doc, run = ++previewRun, stale = () => run !== previewRun || S.doc !== doc; // a newer preview replaces one still drawing
  const bytes = await guidePDF(doc);
  if (stale()) return;
  S.lastPDF = bytes;
  const pdf = await loadPDF(bytes);
  if (stale()) return;
  const count = pdf.numPages, box = $('#pages');
  S.pageCount = count; showPageNote();
  // 'print' draws straight away; the normal way waits for the screen before every piece, which stalls on some phones
  const draw = async (i) => {
    const page = await pdf.getPage(i); const vp = page.getViewport({ scale: Math.min(2, ((box.clientWidth || innerWidth) - 40) / 792) * (window.devicePixelRatio || 1) });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.className = 'page';
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp, intent: 'print' }).promise; return c;
  };
  // the pages in view first (or the one to jump to), then the rest, nearest first
  let jump = null;
  if (S.jumpTo && doc.stepPages) { jump = doc.stepPages[S.jumpTo] || null; S.jumpTo = null; }
  const old = [...box.querySelectorAll('canvas.page')], first = jump ? [jump] : pagesInView(old, count), slots = new Array(count);
  for (const i of first) { slots[i - 1] = await draw(i); if (stale()) return; }
  const size = slots[first[0] - 1], rest = [];
  for (let k = 0; k < count; k++) {
    if (slots[k]) continue;
    rest.push(k + 1);
    if (old.length === count) slots[k] = old[k]; // same pages as before: keep each one until its new picture is ready
    else { const c = document.createElement('canvas'); c.width = size.width; c.height = size.height; c.className = 'page'; slots[k] = c; }
  }
  box.replaceChildren(...slots);
  if (jump) S.changedPage = box.clientWidth ? null : jump; // hidden behind the panel on a phone: Preview opens on it
  if (jump && slots[jump - 1]) slots[jump - 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
  rest.sort((a, b) => Math.abs(a - first[0]) - Math.abs(b - first[0]));
  // The page in view is ready, so the app is too: the others fill in behind it, with room for taps in between.
  (async () => { for (const i of rest) { await new Promise((r) => setTimeout(r)); if (stale()) return; const c = await draw(i); if (stale()) return; slots[i - 1].replaceWith(c); slots[i - 1] = c; } })().catch((e) => console.error(e));
}

function download(blob, name) {
  if (window.AndroidBridge) {
    const r = new FileReader();
    r.onload = () => window.AndroidBridge.saveFile(name, blob.type || 'application/octet-stream', r.result.split(',')[1]);
    r.readAsDataURL(blob); return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/** Every export asks first when the build check found problems, or couldn't check the build. */
function okToExport(what) {
  const errs = (S.doc.issues || []).filter((i) => i.severity === 'error').length;
  const why = whyUnchecked(S.build), said = [];
  if (why) said.push(`This model's build wasn't checked, because ${why}. Pictures may be missing too.`);
  if (errs) said.push(why ? `It also has ${errs} other problem${errs === 1 ? '' : 's'}, listed on the build card.` : `This model has ${errs} build problem${errs === 1 ? '' : 's'} (parts that don't lock onto studs or aren't attached).`);
  return !S.build || !said.length || S.doc.buildAnyway || confirm(`${said.join('\n\n')}\n\nExport the ${what} anyway?`);
}
async function exportPDF(force = false) {
  if (!S.doc) return;
  if (!force && !okToExport('guide')) return;
  busy(true); status('Making the PDF…');
  const bytes = await guidePDF(S.doc);
  download(new Blob([bytes], { type: 'application/pdf' }), guideName(S.doc));
  S.lastExport = guideName(S.doc); status(`Exported ${S.lastExport}.`); busy(false); renderAll();
}
async function saveToModel(asNew = false) {
  if (!S.build) return;
  busy(true);
  try {
    const { blob, removedLayout } = await saveModel(S.build, S.doc);
    let where;
    if (!asNew && S.handle && S.handle.createWritable) {
      const w = await S.handle.createWritable(); await w.write(blob); await w.close(); where = `Saved steps into ${S.file.name}.`;
    } else {
      const name = asNew || !S.handle ? S.file.name.replace(/(\.\w+)$/, ' (CBS steps)$1') : S.file.name;
      download(blob, name); where = `Downloaded ${name}.`;
    }
    S.build.originalIds = S.build.steps.map((s) => s.id).join(); S.dirty = false;
    status(where + (removedLayout ? ' Studio will rebuild its instruction pages.' : ''));
  } catch (e) { status('Couldn’t save the model: ' + e.message); }
  busy(false); renderAll();
}

// ---------- UI ----------
/** The line above the first step of each page: which steps share it, how many, and how three are arranged. */
function pageRow(d, pg, n) {
  const a = d.steps[n].number, z = d.steps[pg.steps[pg.steps.length - 1]].number, opt = (v, l, on) => `<option value="${v}" ${on ? 'selected' : ''}>${l}</option>`;
  const own = d.steps[n].arrange || '';
  if (d.kid) return ''; // its pages follow the one menu in the Guide box
  return `<div class="pagerow"><b>${pg.steps.length > 1 ? `Steps ${a}–${z} share a page` : `Step ${a} has its own page`}</b>
    <label>Steps on this page <select data-pagesteps="${n}">${opt(0, `Auto${pg.pinned ? '' : ` (${pg.steps.length})`}`, !pg.pinned)}${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => opt(v, v === 9 ? 'As many as fit' : v, pg.pinned && d.steps[n].pageSteps === v)).join('')}</select></label>
    ${pg.cells === 3 ? `<label>Arrange <select data-arrange="${n}">${opt('', 'Auto', !own)}${ARRANGE.map(([v, l]) => opt(v, l, own === v)).join('')}</select></label>` : ''}</div>`;
}
/** A page or step was laid out by hand: redraw at once, and keep it with the run and (when saved) the model. */
function laidOut(n, change) { change(); S.jumpTo = S.doc.steps[n].modelStep || null; if (S.build) S.dirty = true; saveRun(); renderAll(); redrawNow(); }
function renderAll() {
  const d = S.doc; const side = $('#side');
  const tips = !!d && hasSizeTips(d);
  $('#exportBig').textContent = isPlain() ? '⬇ Export PDF…' : '⬇ Export CBS PDF…';
  $('#exportBig').classList.toggle('plain', isPlain());
  if (!d) { side.innerHTML = '<p class="empty">Open an instructions PDF, or a Stud.io (.io) / LDraw (.ldr) model.</p><button class="gold big" onclick="document.getElementById(\'open\').click()">📂 Choose a file…</button>'; $('#saveModel').hidden = true; $('#done').innerHTML = ''; return; }
  $('#saveModel').hidden = !S.build;
  $('#saveModel').textContent = S.dirty ? 'Save Steps to Model •' : 'Save Steps to Model';
  const issues = d.issues || [], errors = issues.filter((i) => i.severity === 'error');
  const h = [];
  h.push(`<section class="card"><div class="row"><div><b>${esc(S.file.name)}</b><div class="sub">${S.build ? `Model · ${pieceCount(d)} pieces` : 'PDF'}${d.usedAI ? ' · wording by ' + esc(d.usedAI) : ''}</div></div>
    <button data-act="startover">Start over</button></div></section>`);
  if (d.parts.length) h.push(priceCard(d));
  if (S.build) {
    const why = whyUnchecked(S.build);
    h.push(`<section class="card"><h3>${why ? '⚠️ Build not checked' : errors.length ? `⚠️ ${errors.length} build problem${errors.length === 1 ? '' : 's'}` : issues.length ? '✅ Buildable, with notes' : '✅ Every part locks onto studs'}</h3>`);
    if (why) h.push(`<p>Studs and connections weren't checked, because ${why}. Choose your LDraw folder in Settings, then open the file again. Or open it in Stud.io, save it as .io and open that: it brings the part shapes along.</p>`);
    issues.slice(0, 30).forEach((iss, n) => h.push(`<div class="issue ${iss.severity}"><p>${esc(iss.message)}</p><div class="btns">${iss.fixes.map((f, k) => `<button data-act="fix" data-i="${n}" data-f="${k}">${esc(f.label)}</button>`).join('')}<button class="link" data-act="ignore" data-i="${n}">Ignore, it's meant to be like this</button></div></div>`));
    if ((d.ignoredIssues || []).length) h.push(`<button class="link" data-act="unignore">Show ignored (${d.ignoredIssues.length})</button>`);
    if (errors.length || why) h.push(`<label class="chk"><input type="checkbox" id="anyway" ${d.buildAnyway ? 'checked' : ''}> Build instructions anyway (export without asking)</label>`);
    if (S.report) h.push(`<div class="report">${S.report.map((r) => `<div class="rrow ${r.ok ? 'ok' : 'bad'}"><b>${r.ok ? '✅' : '⚠️'} ${esc(r.label)}</b><span>${esc(r.text)}</span></div>`).join('')}</div>`);
    h.push(`<div class="row"><button data-act="fullcheck">🔍 Check the build</button><span class="sub">Studs, connections, colours, part numbers, steps</span></div>`);
    h.push('</section>');
  }
  if ((d.changes || []).length) {
    h.push(`<section class="card"><h3>Changes made</h3><ul>${d.changes.map((c) => { const st = d.steps.find((x) => x.modelStep === c.stepId); return `<li>${st ? `<b>Step ${st.number}:</b> ` : ''}${esc(c.note)}</li>`; }).join('')}</ul>
      <label class="chk"><input type="checkbox" id="showChanges" ${d.showChanges !== false ? 'checked' : ''}> Show changes in the guide (marked "Changed" on the step page)</label></section>`);
  }
  if (S.notes.length) h.push(`<section class="card"><h3>Build check</h3><ul>${S.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>`);
  h.push(`<section class="card"><h3>Guide</h3>${`<div class="seg"><label><input type="radio" name="style" value="cbs" ${d.plain ? '' : 'checked'}> CBS branded</label><label><input type="radio" name="style" value="plain" ${d.plain ? 'checked' : ''}> Non-CBS (plain)</label></div>`}
    <label>Title<input data-f="title" value="${esc(d.title)}"></label>
    <label>Skill level<select data-f="skill"><option value="">None</option>${SKILL_LEVELS.map((l) => `<option ${shownSkill(d) === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <div class="sub" id="skillSub">${shownSkill(d) ? 'Printed on the cover and the About page.' : `Not printed. For ${piecesLabel(d)}, ${suggestedSkill(pieceCount(d))} is a fair start.`}</div>
    <label>Build time<input data-f="buildTime" value="${esc(d.buildTime || '')}" placeholder="e.g. ${suggestedTime(pieceCount(d))}"></label>
    <div class="sub" id="timeSub">${shownTime(d) ? 'Printed on the cover and the About page.' : `Not printed. For ${piecesLabel(d)}, about ${suggestedTime(pieceCount(d))} is a fair guess.`}</div>
    <label>About this build<textarea data-f="about" rows="4">${esc(d.about.join('\n\n'))}</textarea></label>
    <details class="more" data-keep="more" ${S.kept.has('more') ? 'open' : ''}><summary>More options: series, version, date, last line</summary>
    <label>Series<input data-f="series" value="${esc(d.series)}" placeholder="e.g. Fidget series"></label>
    <div class="row2"><label>Version<input data-f="version" value="${esc(d.version)}"></label><label>Date<input data-f="date" value="${esc(d.date)}"></label></div>
    <label>Last line, on the Finished page<input data-f="finishedTagline" value="${esc(d.finishedTagline)}" placeholder="Press it, pop it, press it again."></label>
    </details>
    <label>Link<input data-f="link" type="url" value="${esc(d.link || '')}" placeholder="e.g. a video of the build"></label>
    <label id="linkWordsRow" ${d.link ? '' : 'hidden'}>Words by the code<input data-f="linkWords" value="${esc(d.linkWords || '')}" placeholder="Scan for more"></label>
    <div class="sub" id="linkSub">${linkHint(d)}</div>
    <label>Credits</label>
    ${(d.credits || []).map((c, i) => `<div class="row credit"><select data-credit="${i}" data-k="word" aria-label="What they did">${CREDIT_WORDS.map((w) => `<option ${creditWord(c) === w ? 'selected' : ''}>${w}</option>`).join('')}</select><select data-credit="${i}" data-k="kind" aria-label="Who">${CREDIT_KINDS.map(([v, l]) => `<option value="${v}" ${creditKind(c) === v ? 'selected' : ''}>${l}</option>`).join('')}</select>${creditKind(c) === 'custom' ? `<input data-credit="${i}" data-k="role" value="${esc(c.role || '')}" placeholder="Their title, e.g. our founder">` : ''}<input data-credit="${i}" data-k="name" value="${esc(c.name || '')}" placeholder="${creditKind(c) === 'other' ? 'Who, e.g. Our Studio Associate Chad' : 'Name (optional)'}"><button class="link" data-creditdel="${i}" title="Remove this credit" aria-label="Remove this credit">\u2715</button></div>`).join('')}
    <button class="link" id="addCredit">\uff0b Add a credit</button>
    <label>Links to a set or MOC</label>
    ${(d.links || []).map((l, i) => `<div class="row credit links"><select data-link="${i}" data-k="word" aria-label="How it is related">${LINK_WORDS.map((w) => `<option ${linkWord(l) === w ? 'selected' : ''}>${w}</option>`).join('')}</select><select data-link="${i}" data-k="kind" aria-label="What it links to">${LINK_KINDS.map(([v, t]) => `<option value="${v}" ${linkKind(l) === v ? 'selected' : ''}>${t}</option>`).join('')}</select><input data-link="${i}" data-k="number" value="${esc(l.number || '')}" aria-label="${linkKind(l) === 'set' ? 'Set number' : linkKind(l) === 'moc' ? 'MOC number' : 'Web address'}" placeholder="${linkKind(l) === 'set' ? 'Set number, e.g. 10294' : linkKind(l) === 'moc' ? 'MOC number, e.g. 12345' : 'Web address'}"><input data-link="${i}" data-k="name" value="${esc(l.name || '')}" placeholder="Name (optional)">${linkKind(l) === 'set' ? '' : `<input data-link="${i}" data-k="author" value="${esc(l.author || '')}" placeholder="Author or authors (optional)">`}<button class="link" data-linkqr="${i}" title="Print this link as the QR code" ${rowURL(l) ? '' : 'disabled'}>QR</button><button class="link" data-linkdel="${i}" aria-label="Remove this link">\u2715</button></div><div class="sub" data-linksub="${i}">${esc(linkRowHint(l))}</div>`).join('')}
    <button class="link" id="addLink">\uff0b Add a link</button>
    <label>Other notes<textarea data-f="notes" rows="5" placeholder="Anything else builders should know. Shown on the About page.">${esc(d.notes || '')}</textarea></label>
    <div class="chks"><label class="chk"><input type="checkbox" data-b="includeAbout" ${d.includeAbout ? 'checked' : ''}>About page</label><label class="chk"><input type="checkbox" data-b="includeParts" ${d.includeParts ? 'checked' : ''}>Parts list</label><label class="chk"><input type="checkbox" data-b="includeFinished" ${d.includeFinished ? 'checked' : ''}>Finished page</label></div>
    <label class="chk"><input type="checkbox" data-b="partTicks" ${d.partTicks ? 'checked' : ''}>Boxes to tick off on the parts list</label>
    <button class="kid" id="kid" aria-pressed="${!!d.kid}">★ ${d.kid ? 'Kid-friendly guide is on' : 'Make it kid friendly'}</button>
    <div class="sub">${d.kid ? 'Big pictures, few words and a star to color for each step. Press it again to go back to your own steps.' : 'Big pictures, a few pieces a step, few words and a star to color.'}</div>
    <div class="sub">Tell builders what they can change</div>
    <div class="chks"><label class="chk"><input type="checkbox" data-b="sizeNote" ${d.sizeNote && tips ? 'checked' : ''} ${tips ? '' : 'disabled'}>Size</label><label class="chk"><input type="checkbox" data-b="colorNote" ${d.colorNote || d.oneColor ? 'checked' : ''} ${d.oneColor ? 'disabled' : ''}>Color</label></div>
    <div class="sub">${tips ? 'Size: tips where two shorter pieces work just as well, and where the full length matters. Color: a bold banner that any colors will do.' : 'Color: a bold banner that any colors will do. ' + (!S.build ? 'Size tips need a Stud.io or LDraw model.' : whyUnchecked(S.build) ? 'No size tips: this model’s connections couldn’t be checked.' : 'This model has no easy size swaps.')}</div>
    <div class="chks col"><label class="chk"><input type="checkbox" id="oneColor" ${d.oneColor ? 'checked' : ''} ${S.build ? '' : 'disabled'}>Gray pictures only (my real colors stay in the parts list)</label></div>
    <div class="sub">${!S.build ? 'Gray needs a Stud.io or LDraw model: a PDF\u2019s pictures can\u2019t be recolored.' : d.oneColor ? 'The banner is included, and the model\u2019s own colors become ideas. Prices and shopping lists keep the real colors.' : 'Every color keeps its own count. Includes the banner.'}</div>
    <button class="graybtn" id="allGray" aria-pressed="${!!d.allGray}" ${S.build ? '' : 'disabled'}>${d.allGray ? 'Every part is gray' : 'Make every part gray (pictures and parts list)'}</button>
    <div class="sub">${d.allGray ? 'One count for each shape. Prices and shopping lists are in light bluish gray too. Press it again to bring your colors back.' : 'Makes every element light bluish gray, so each shape has one total: all the 1x6 bricks, all the 1x6 plates, all the 1x6 tiles.'}</div>
    <button class="graybtn rainbowbtn" id="rainbow" aria-pressed="${!!d.rainbow}" ${S.build ? '' : 'disabled'}>${d.rainbow ? 'It\u2019s a rainbow' : 'Make it a rainbow'}</button>
    ${d.rainbow ? `<div class="chks col"><select id="rainbowWay" aria-label="Rainbow direction">${RAINBOW_WAYS.map(([v, l]) => `<option value="${v}" ${d.rainbow === v ? 'selected' : ''}>${l}</option>`).join('')}</select><label class="chk"><input type="checkbox" id="rainbowBlack" ${d.rainbowKeepBlack ? 'checked' : ''}>Keep black parts black</label></div>` : ''}
    <div class="sub">${d.rainbow ? 'Red, orange, yellow, green, blue and dark purple, by where each part sits. Counts, prices and shopping lists follow. Clear parts stay clear. Press it again to bring your colors back.' : 'Recolors every part red to dark purple by where it sits, like our rainbow builds. Your model file keeps its own colors.'}</div>
    <label>Steps per page${d.kid ? `<select id="kidPerPage">${KID_CHOICES.map((v) => `<option value="${v}" ${kidPerPage(d) === v ? 'selected' : ''}>${v === 1 ? '1 (biggest pictures)' : v}</option>`).join('')}</select>` : `<select id="stepsPerPage"><option value="" ${d.stepsPerPage == null ? 'selected' : ''}>From Settings: ${perPageLabel(appStepsPerPage())}</option>${PER_PAGE_CHOICES.map(([v, l]) => `<option value="${v}" ${d.stepsPerPage === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`}</label><div class="sub" id="perPageNote" aria-live="polite">${esc(pageNote())}</div></section>`);
  if (d.parts.length) {
    const rbs = rbState();
    h.push(`<section class="card"><h3>Send</h3>
      <div class="btns col"><button data-act="toBL">🛒 Parts to a BrickLink wanted list</button>
      <button data-act="toRB">🧱 Parts to a Rebrickable part list</button></div>
      <p class="sub">BrickLink: the list is copied and BrickLink's upload page opens; paste it there. Rebrickable part lists are made in your account directly${rbs.token ? ` (signed in as ${esc(rbs.user)})` : ' once you sign in under Settings'}. To share the guide itself, use Rebrickable Pack at the bottom.</p></section>`);
  }
  h.push(`<section class="card"><details class="more" data-keep="ai" ${S.kept.has('ai') ? 'open' : ''}><summary>✨ Improve the wording with AI (optional)</summary>
    <p><b>What it does:</b> rewrites the step titles and the sentence under each step, so they are clearer.</p>
    <p><b>What it never changes:</b> your model, parts, pictures and colors.</p>
    <label>Tell it what you want (optional)<input id="aiNote" placeholder='e.g. "shorter sentences"'></label>
    <button data-act="aiall">✨ Rewrite the step wording</button>
    <label class="chk"><input type="checkbox" id="aiOnConvert" ${localStorage.getItem('ai.onConvert') === '1' ? 'checked' : ''}> Do this by itself for every new file</label>
    <p class="sub">The guide is made without AI. This extra needs your own key from Gemini, OpenAI or Claude, and sends each step\u2019s picture and words to that company. <button class="link" data-act="settings">Add a key in Settings</button></p></details></section>`);
  h.push(`<section class="card"><div class="row"><h3>Steps (${d.steps.length})</h3>${S.build ? `<select id="restep"><option value="">Step size…</option>${Object.entries(STYLES).map(([k, s]) => `<option value="${k}">${s.name}: up to ${s.maxParts} pieces</option>`).join('')}</select>` : ''}</div>`);
  const pages = stepPages(d);
  d.steps.forEach((s, n) => {
    const pg = pages.find((p) => p.steps[0] === n);
    if (pg) h.push(pageRow(d, pg, n));
    h.push(`<div class="step"><div class="row"><span class="num">${s.number}</span><input data-s="${n}" data-k="title" value="${esc(s.title)}">${s.aiFixed ? '✨' : ''}
      <select data-stepop="${n}"><option value="">⋯</option>${S.build ? '<option value="up">Move step up</option><option value="down">Move step down</option><option value="merge">Merge with next</option><option value="split">Split this step</option>' : ''}<optgroup label="Room on the page">${[['0', 'Automatic'], ['2', 'Large'], ['4', 'Full page']].map(([v, l]) => `<option value="room${v}">${roomOf(s) === +v ? '✓ ' : ''}${l}</option>`).join('')}</optgroup><option value="ai">✨ Rewrite this step\u2019s wording with AI</option><option value="remove">Delete step${S.build ? ' (parts join the step before)' : ''}</option></select></div>
      <textarea data-s="${n}" data-k="text" rows="2">${esc(s.text)}</textarea>`);
    if (S.build) {
      const st = S.build.steps.find((x) => x.id === s.modelStep);
      const lots = new Map(); for (const p of st?.parts || []) { const k = `${p.file.toLowerCase()}|${p.color}`; lots.set(k, (lots.get(k) || 0) + 1); }
      h.push(`<details><summary>${esc(s.parts.map((p) => `${p.qty}x ${p.name}`).join(' · '))}</summary>${[...lots].map(([k, c]) => {
        const p = st.parts.find((x) => `${x.file.toLowerCase()}|${x.color}` === k); const name = S.lib.partName(p.file);
        return `<div class="lot"><span>${c}x ${esc(name)}</span><select data-move="${n}" data-lot="${esc(k)}"><option value="">Move…</option><option value="1|prev">One to previous step</option><option value="1|next">One to next step</option><option value="1|new">One to a new step</option>${c > 1 ? `<option value="a|prev">All ${c} to previous</option><option value="a|next">All ${c} to next</option><option value="a|new">All ${c} to a new step</option>` : ''}</select></div>`;
      }).join('')}</details>`);
    } else if (s.parts.length) h.push(`<div class="sub">${esc(s.parts.map((p) => `${p.qty}x ${p.name}`).join(' · '))}</div>`);
    h.push('</div>');
  });
  h.push('</section>');
  side.innerHTML = h.join('');
  $('#exportBig').textContent = isPlain() ? '⬇ Export PDF…' : '⬇ Export CBS PDF…';
  $('#exportBig').classList.toggle('plain', isPlain());
  $('#done').innerHTML = S.lastExport ? `✓ ${esc(S.lastExport)} saved to your downloads${S.lastExport === S.lastPack ? '<br><button class="link" data-act="rbMocs">Open my MOCs on Rebrickable to add it</button>' : ''}` : '';
}

document.addEventListener('input', (e) => {
  const t = e.target; if (!S.doc) return;
  if (t.dataset.f === 'link') { const d = { ...S.doc, link: t.value }; $('#linkSub').textContent = linkHint(d); $('#linkWordsRow').hidden = !t.value.trim(); }
  if (t.dataset.f === 'buildTime') { const n = $('#timeSub'); if (n) n.textContent = t.value.trim() ? 'Printed on the cover and the About page.' : `Not printed. For ${piecesLabel(S.doc)}, about ${suggestedTime(pieceCount(S.doc))} is a fair guess.`; }
  if (t.dataset.f === 'skill') { const n = $('#skillSub'); if (n) n.textContent = t.value ? 'Printed on the cover and the About page.' : `Not printed. For ${piecesLabel(S.doc)}, ${suggestedSkill(pieceCount(S.doc))} is a fair start.`; }
  if (t.dataset.f) { S.doc[t.dataset.f] = t.dataset.f === 'about' ? t.value.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean) : t.value; saveRun(); schedulePreview(); }
  if (t.dataset.s) { S.doc.steps[+t.dataset.s][t.dataset.k] = t.value; saveRun(); schedulePreview(); }
});
document.addEventListener('change', (e) => {
  const t = e.target; if (!S.doc || S.busy) return;
  if (t.dataset.b) {
    if (t.dataset.b === 'includeFinished' && $('#linkSub')) $('#linkSub').textContent = linkHint({ ...S.doc, includeFinished: t.checked });
    S.doc[t.dataset.b] = t.checked;
    saveRun(); schedulePreview();
  }
  if (t.id === 'anyway') { S.doc.buildAnyway = t.checked; saveRun(); }
  if (t.name === 'style') { S.doc.plain = t.value === 'plain'; saveRun(); renderAll(); status('Redrawing the preview…'); preview().then(() => status(S.doc.plain ? 'Showing the non-CBS (plain) guide.' : 'Showing the CBS branded guide.')); }
  if (t.id === 'rainbowWay' || t.id === 'rainbowBlack') {
    if (t.id === 'rainbowWay') S.doc.rainbow = t.value; else if (t.checked) S.doc.rainbowKeepBlack = true; else delete S.doc.rainbowKeepBlack;
    redraw(`Rainbow: ${rainbowLabel(S.doc.rainbow).toLowerCase()}, red to dark purple.`, false);
  }
  if (t.id === 'oneColor') { if (t.checked) { S.doc.oneColor = true; delete S.doc.allGray; delete S.doc.rainbow; } else delete S.doc.oneColor; redraw(t.checked ? 'Every part is light bluish gray now, with your model\u2019s colors as ideas.' : 'Showing the model\u2019s own colors again.', false); }
  if (t.id === 'showChanges') { S.doc.showChanges = t.checked; saveRun(); schedulePreview(); }
  if (t.id === 'kidPerPage') { S.doc.kidPerPage = +t.value === 1 ? null : +t.value; saveRun(); redrawNow(); }
  if (t.id === 'stepsPerPage') { S.doc.stepsPerPage = t.value === '' ? null : +t.value; saveRun(); redrawNow(); }
  if (t.id === 'aiOnConvert') localStorage.setItem('ai.onConvert', t.checked ? '1' : '0');
  if (t.id === 'restep' && t.value) ops.restep(t.value);
  if (t.dataset.stepop !== undefined && t.value) {
    const s = S.doc.steps[+t.dataset.stepop], v = t.value; t.value = '';
    if (v.startsWith('room')) laidOut(S.doc.steps.indexOf(s), () => setRoom(S.doc, S.doc.steps.indexOf(s), +v.slice(4)));
    else if (v === 'ai') aiFix(s);
    else if (S.build) ops[v](s);
    else if (v === 'remove') { S.doc.steps.splice(+t.dataset.stepop, 1); renderAll(); preview(); saveRun(); }
  }
  if (t.dataset.pagesteps !== undefined) laidOut(+t.dataset.pagesteps, () => setPageSteps(S.doc, +t.dataset.pagesteps, +t.value));
  if (t.dataset.arrange !== undefined) laidOut(+t.dataset.arrange, () => { const s = S.doc.steps[+t.dataset.arrange]; if (t.value) s.arrange = t.value; else delete s.arrange; });
  if (t.dataset.move !== undefined && t.value) { const [n, to] = t.value.split('|'); ops.movePart(S.doc.steps[+t.dataset.move], t.dataset.lot, n === 'a', to); }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || S.busy && b.dataset.act !== 'settings') return;
  if (b.id === 'rainbow') {
    const on = !S.doc.rainbow; delete S.doc.rainbow;
    if (on) { S.doc.rainbow = bestRainbow(S.build, !!S.doc.rainbowKeepBlack); delete S.doc.oneColor; delete S.doc.allGray; }
    redraw(on ? `Rainbow: ${rainbowLabel(S.doc.rainbow).toLowerCase()}, red to dark purple.` : 'Showing the model\u2019s own colors again.', false); return;
  }
  if (b.id === 'allGray') {
    const on = !S.doc.allGray; delete S.doc.allGray; if (on) { S.doc.allGray = true; delete S.doc.oneColor; delete S.doc.rainbow; }
    redraw(on ? 'Everything is light bluish gray now, with one count for each shape.' : 'Showing the model\u2019s own colors again.', false); return;
  }
  if (b.id === 'kid') { setKid(!S.doc.kid); return; }
  const a = b.dataset.act; const iss = S.doc?.issues || [];
  if (a === 'fix') ops.fix(iss[+b.dataset.i], iss[+b.dataset.i].fixes[+b.dataset.f]);
  if (a === 'ignore') ops.ignore(iss[+b.dataset.i]);
  if (a === 'unignore') ops.unignore();
  if (a === 'aiall') aiFix(null);
  if (a === 'settings') openSettings();
  if (a === 'toBL') {
    const name = `${rbSlug(S.doc.title)}-v${rbMajor(S.doc.version)}-bricklink.xml`;
    download(new Blob([brickLinkXML(S.doc)], { type: 'application/xml' }), name);
    sendToBrickLink(S.doc).then((ok) => status(`Saved ${name}${ok ? ' and copied the list' : ''}. On BrickLink\u2019s upload page, choose a wanted list, then ${ok ? 'paste into the box (or upload the file)' : 'upload that file'} and click Proceed.`));
  }
  if (a === 'toRB') {
    const name = `${rbSlug(S.doc.title)}-v${rbMajor(S.doc.version)}-rebrickable.csv`;
    download(new Blob([rebrickableCSV(S.doc)], { type: 'text/csv' }), name);
    if (!rbState().token || !rbState().key) { status(`Saved ${name}. On Rebrickable\u2019s Part Lists page, click Import and choose that file (or sign in under Settings to make the list automatically).`); openExternal(RB_IMPORT); return; }
    busy(true); status('Sending the parts to Rebrickable…'); sendToRebrickable(S.doc).then((r) => { status(`Made a Rebrickable part list (#${r.id}) with ${r.count - r.failed.length} of ${r.count} lots` + (r.failed.length ? `; Rebrickable didn\u2019t know: ${r.failed.slice(0, 4).join(', ')}.` : '.')); openExternal(r.url); }).catch((e) => status(e.message)).finally(() => busy(false)); }
  if (a === 'rbMocs') openExternal(RB_MOCS);
  if (a === 'rbSignIn') {
    const f = b.closest('form'); const key = f.querySelector('[name="rb.key"]').value.trim(), u = f.querySelector('#rbUser').value.trim(), pw = f.querySelector('#rbPass').value;
    rebrickableSignIn(key, u, pw).then(() => { f.querySelector('#rbPass').value = ''; f.querySelector('#rbStatus').textContent = `Signed in as ${u}.`; renderAll(); }).catch((e) => { f.querySelector('#rbStatus').textContent = e.message; });
  }
  if (a === 'rbSignOut' || a === 'rbForgetKey') { if (a === 'rbForgetKey') b.closest('form').querySelector('[name="rb.key"]').value = ''; (a === 'rbSignOut' ? rebrickableSignOut : rebrickableForgetKey)(); $('#settings').close(); openSettings(); $('#rbStatus').textContent = a === 'rbSignOut' ? 'Signed out of Rebrickable.' : 'API key removed from this device.'; renderAll(); }
  if (a === 'prices') checkPrices();
  if (a === 'fullcheck') runFullCheck();
  if (a === 'pcConnect') connectChecker(b.closest('form'));
  if (a === 'pcForget') { checker.forget(); S.prices = null; b.closest('form').querySelector('#pcStatus').textContent = 'Disconnected on this device.'; renderAll(); }
  if (a === 'startover' && S.file) { localStorage.removeItem(runKey()); openFile(S.file, S.handle); }
});

const PROVIDERS = ['gemini', 'openai', 'claude'];
/** "Try in this order": a switch per AI, and up/down buttons. Saved as soon as it changes. */
function renderAIOrder() {
  const host = $('#aiOrder'); if (!host) return;
  const order = AI.order(), off = AI.off();
  host.innerHTML = order.map((p, i) => `<div class="row aiorder"><label class="chk"><input type="checkbox" data-aion="${p}" ${off.includes(p) ? '' : 'checked'}> ${i + 1}. ${AI_NAMES[p]}</label><span><button type="button" data-aimove="${p}" data-by="-1" ${i ? '' : 'disabled'} aria-label="Move ${AI_NAMES[p]} up">↑</button><button type="button" data-aimove="${p}" data-by="1" ${i < order.length - 1 ? '' : 'disabled'} aria-label="Move ${AI_NAMES[p]} down">↓</button></span></div>`).join('');
  for (const b of host.querySelectorAll('[data-aimove]')) b.onclick = () => {
    const o = AI.order(), i = o.indexOf(b.dataset.aimove), j = Math.max(0, Math.min(o.length - 1, i + Number(b.dataset.by)));
    [o[i], o[j]] = [o[j], o[i]]; localStorage.setItem('ai.providerOrder', o.join(',')); renderAIOrder();
  };
  for (const c of host.querySelectorAll('[data-aion]')) c.onchange = () => {
    const rest = AI.off().filter((p) => p !== c.dataset.aion);
    localStorage.setItem('ai.providersOff', (c.checked ? rest : [...rest, c.dataset.aion]).join(',')); renderAIOrder();
  };
}
const modelField = (p, label) => `<label>${label}<span class="modelrow"><select data-model="${p}"></select><button type="button" data-refresh="${p}">Refresh list</button></span></label><p class="problem" data-problem="${p}" role="status"></p>`;
/** The model dropdown: Recommended first, then the models this key can use, newest first. */
function renderModels(p) {
  const select = $(`[data-model="${p}"]`); if (!select) return;
  const has = !!models.key(p), choice = models.choice(p), listed = models.list(p);
  const options = has ? [new Option(`Recommended — ${models.recommended(p)}`, ''), ...listed.map((m) => new Option(modelTitle(m), m.id))] : [new Option('Add a key first', '')];
  // a saved pick stays selectable before the first list arrives
  if (has && choice && !listed.some((m) => m.id === choice)) options.push(new Option(choice, choice));
  select.replaceChildren(...options);
  select.value = has ? choice : '';
  select.disabled = !has;
  $(`[data-refresh="${p}"]`).disabled = !has;
}
models.onChange(renderModels);

let leaveSettings = () => {};
function openSettings(cloud = null) {
  const dlg = $('#settings');
  const get = (k, d = '') => localStorage.getItem(k) || d;
  dlg.querySelector('form').innerHTML = `<div class="setTop"><button value="ok" class="setBack">← Back</button><h2>Settings</h2></div><p class="sub">Everything you change here is saved for you.</p>
    <h3>Steps per page</h3><select name="steps.perPage">${PER_PAGE_CHOICES.map(([v, l]) => `<option value="${v}" ${appStepsPerPage() === v ? 'selected' : ''}>${v ? l : 'Auto: up to 4 a page, spread evenly (default)'}</option>`).join('')}</select>
    ${S.doc && S.doc.stepsPerPage != null ? `<p class="sub"><b>The open guide has its own number (${esc(perPageLabel(stepsPerPage(S.doc)))}), so this won't change it.</b> To use this setting, choose From Settings under Steps per page in the guide.</p>` : ''}
    <p class="sub">Every guide uses this unless you pick a number for that guide (Guide → Steps per page). In Auto, a step with callouts or more than 8 kinds of parts gets a page of its own. About and a short parts list share a page, and Finished fills a free space after the last step. Pick 1 to keep every page separate.</p>
    <h3>Step size when opening a model</h3><select name="steps.style">${[['junior', 'Junior (4+): up to 3 pieces a step'], ['standard', 'Standard (8+): up to 8 pieces, 4 kinds'], ['expert', 'Expert (14+): up to 14 pieces, 6 kinds'], ['keep', 'Keep the designer’s steps']].map(([k, l]) => `<option value="${k}" ${get('steps.style', 'standard') === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <h3>LDraw part library (for .ldr files)</h3><p class="sub">.io files carry their own part shapes. For .ldr, choose your LDraw folder (e.g. /Applications/Studio 2.0/ldraw). ${S.lib.hasFolder ? `Loaded: ${S.lib.folder.size} files.` : ''}</p><input type="file" id="ldrawFolder" webkitdirectory>
    <h3>AI for wording (optional)</h3><p class="sub">AI is only used to rewrite step titles and text, when you ask for it. Everything else works without it.</p><b>Try in this order</b><div id="aiOrder"></div>
    <p class="sub">One AI at a time: if one fails, the next one switched on is tried. Claude is used automatically when it's next in line; switch it off to never use it. Keys stay in this browser.</p>
    <label>Gemini API key<input type="password" name="ai.gemini" value="${esc(get('ai.gemini'))}"></label>
    <div class="row keylinks"><a href="${KEY_PAGES.gemini}" target="_blank" rel="noopener noreferrer">Get a Gemini key</a><button type="button" class="link" data-act="geminiFetch">Get my key from Google</button></div>
    <div class="row" id="cloudKeyPick" hidden><select id="cloudKeys" aria-label="Your Google Cloud API keys"></select><button type="button" data-act="cloudKeyUse">Use this key</button></div>
    <p class="sub" id="cloudKeyStatus" role="status"></p>${modelField('gemini', 'Gemini model')}
    <label>OpenAI API key<input type="password" name="ai.openai" value="${esc(get('ai.openai'))}"></label>
    <div class="row keylinks"><a href="${KEY_PAGES.openai}" target="_blank" rel="noopener noreferrer">Get an OpenAI key</a></div>${modelField('openai', 'OpenAI model')}
    <label>Claude API key<input type="password" name="ai.claude" value="${esc(get('ai.claude'))}"></label>
    <div class="row keylinks"><a href="${KEY_PAGES.claude}" target="_blank" rel="noopener noreferrer">Get a Claude key</a></div>${modelField('claude', 'Claude model')}
    <h3>Rebrickable</h3><label>API key (rebrickable.com → Settings → API)<input name="rb.key" value="${esc(get('rb.key'))}"></label>
    ${localStorage.getItem('rb.token') ? `<p class="sub" id="rbStatus">Signed in as ${esc(get('rb.user'))}.</p><button type="button" data-act="rbSignOut">Sign out of Rebrickable</button>` :
      `<input id="rbUser" placeholder="Rebrickable username or email" autocomplete="username" value="${esc(get('rb.user'))}"><input id="rbPass" type="password" placeholder="Password (not stored)" autocomplete="current-password" style="margin-top:6px"><button type="button" data-act="rbSignIn">Sign in to Rebrickable</button><p class="sub" id="rbStatus">Only Rebrickable's login token is kept, on this device.</p>`}
    ${get('rb.key') ? '<button type="button" class="link" data-act="rbForgetKey">Forget API key</button>' : ''}
    ${(() => { const st = checker.state(); return `<h3>Prices (Brick Checker)</h3><label>Brick Checker web app URL<input id="pcUrl" value="${esc(st.url)}"></label>
      <p class="sub" id="pcStatus">${st.connected ? `Connected${st.email ? ' as ' + esc(st.email) : ''}.` : 'Not connected. Sign in with Google to use your Brick Checker.'}</p><div id="pcButton"></div>
      <div class="row"><button type="button" data-act="pcConnect">${st.connected ? 'Reconnect' : 'Connect with Google'}</button>${st.url ? '<button type="button" class="link" data-act="pcForget">Disconnect</button>' : ''}</div>`; })()}
    ${`<h3>Branding</h3><label>Tagline<input name="brand.tagline" value="${esc(get('brand.tagline', 'Where all builders belong'))}"></label><label>Address<input name="brand.address" value="${esc(get('brand.address', '461 Central Ave, Highland Park, IL'))}"></label><label>Website<input name="brand.website" value="${esc(get('brand.website', 'centralbricksociety.com'))}"></label>`}
    <div class="row">${window.AndroidBridge ? '<button type="button" class="link" id="wnOpen">What\u2019s new</button>' : '<span></span>'}<button value="ok" class="gold">Done</button></div>`;
  const wn = dlg.querySelector('#wnOpen'); if (wn) wn.onclick = showAllUpdates;
  renderAIOrder();
  dlg.querySelector('#ldrawFolder').onchange = (e) => { S.lib.addFolder(e.target.files); status(`LDraw library: ${S.lib.folder.size} files ready. Reopen the .ldr to use it.`); };
  for (const p of PROVIDERS) {
    renderModels(p);
    dlg.querySelector(`[data-model="${p}"]`).onchange = (e) => models.choose(p, e.target.value);
    dlg.querySelector(`[data-refresh="${p}"]`).onclick = async (e) => {
      const note = dlg.querySelector(`[data-problem="${p}"]`); note.textContent = ''; e.target.disabled = true;
      note.textContent = (await models.refresh(p, true)) ?? '';
      e.target.disabled = !models.key(p);
    };
    // a new key is saved straight away so its list can be fetched
    dlg.querySelector(`[name="ai.${p}"]`).onchange = (e) => {
      localStorage.setItem(`ai.${p}`, e.target.value.trim()); dlg.querySelector(`[data-problem="${p}"]`).textContent = '';
      renderModels(p); models.refresh(p);
    };
    models.refresh(p);
  }
  // Get my key from Google: one-off read-only Google Cloud access, never stored.
  let finder = null; let found = [];
  const cloudNote = (t) => { dlg.querySelector('#cloudKeyStatus').textContent = t; };
  const useCloudKey = async (k) => {
    cloudNote('Reading the key…');
    try {
      const key = await finder.read(k);
      const input = dlg.querySelector('[name="ai.gemini"]');
      input.value = key; input.onchange({ target: input });
      dlg.querySelector('#cloudKeyPick').hidden = true;
      cloudNote('Gemini key saved from Google.');
    } catch (e) { cloudNote(e.message || "Couldn't read the key."); }
  };
  const findWith = async (button, token) => {
    if (button) button.disabled = true;
    try {
      finder = createKeyFinder(bearerGet(await token));
      cloudNote('Looking for your keys…');
      found = await finder.list();
      const gemini = found.filter((k) => k.gemini);
      if (gemini.length === 1) await useCloudKey(gemini[0]);
      else {
        dlg.querySelector('#cloudKeys').replaceChildren(...found.map((k, i) => new Option(`${k.label} — ${k.project}${k.gemini ? ' (Gemini)' : ''}`, String(i))));
        dlg.querySelector('#cloudKeyPick').hidden = false; cloudNote('Pick a key.');
      }
    } catch (err) { cloudNote(err.message ?? "Couldn't get the key."); }
    if (button) button.disabled = false;
  };
  dlg.querySelector('[data-act="geminiFetch"]').onclick = (e) => {
    cloudNote(window.AndroidBridge?.googleCloudToken ? 'Waiting for Google…' : 'Going to Google…');
    findWith(e.target, cloudKeyToken(CBS_WEB_CLIENT_ID));
  };
  dlg.querySelector('[data-act="cloudKeyUse"]').onclick = () => { const k = found[Number(dlg.querySelector('#cloudKeys').value)]; if (k) useCloudKey(k); };
  const perPageBefore = S.doc && stepsPerPage(S.doc);
  // shows behind Settings at once, no need to close it first
  dlg.querySelector('select[name="steps.perPage"]').addEventListener('change', (e) => {
    localStorage.setItem(e.target.name, e.target.value);
    if (S.doc && S.doc.stepsPerPage == null) redrawNow();
  });
  // Saves as soon as Settings is left. The browser's own close event can come late, so it is only the last resort.
  let left = false;
  leaveSettings = () => { if (left) return; left = true; if (history.state?.settings) history.back(); for (const el of dlg.querySelectorAll('[name]')) localStorage.setItem(el.name, el.type === 'password' ? el.value.trim() : el.value); if (S.doc) { renderAll(); schedulePreview(); if (stepsPerPage(S.doc) !== perPageBefore) perPageStatus(); } models.refreshStale(); };
  dlg.querySelector('form').onsubmit = () => leaveSettings(); dlg.onclose = () => { if (!dlg.open) leaveSettings(); };
  if (!history.state?.settings && !document.body.classList.contains('touring')) history.pushState({ settings: true }, ''); // the phone's Back button closes Settings, not the app
  dlg.showModal(); dlg.scrollTop = 0;
  // back from Google's page: carry on finding keys (or say why not)
  if (cloud?.token) findWith(null, Promise.resolve(cloud.token));
  else if (cloud?.error) cloudNote(cloud.error);
}

// ---------- start ----------
try { const t = takeKeyRedirect(); if (t) queueMicrotask(() => openSettings({ token: t })); } catch (e) { queueMicrotask(() => openSettings({ error: e.message })); }
$('#open').onclick = pickFile;
$('#newProject').onclick = newProject;
$('#fileInput').onchange = (e) => { const f = e.target.files[0]; if (f) openFile(f); e.target.value = ''; };
$('#exportBig').onclick = () => exportPDF();
$('#exportPkg').onclick = async () => {
  if (!S.doc || S.busy) return;
  if (!okToExport('CBS package')) return;
  busy(true); status('Making the CBS package…');
  try {
    const pdf = await renderPDF(S.doc, S.pics, S.pdfBytes);
    const { blob, name } = await cbsPackage(S.doc, S.pics, pdf, S.build ? S.file : null, fileName(S.doc));
    download(blob, name); S.lastExport = name; status(`Exported ${name} (CBS guide, parts lists, picture, model).`);
  } catch (e) { console.error(e); status('CBS package failed: ' + e.message); }
  busy(false); renderAll();
};
$('#exportRBpdf').onclick = async () => {
  if (!S.doc || S.busy || !okToExport('Rebrickable PDF')) return;
  busy(true); status('Making the Rebrickable PDF…');
  try {
    const name = `${rbSlug(S.doc.title)}-v${rbMajor(S.doc.version)}-instructions.pdf`;
    download(new Blob([await renderRebrickablePDF(S.doc, S.pics, S.pdfBytes)], { type: 'application/pdf' }), name);
    S.lastExport = name; status(`Exported ${name}.`);
  } catch (e) { console.error(e); status('Rebrickable PDF failed: ' + e.message); }
  busy(false); renderAll();
};
async function exportRebrickable() {
  busy(true); status('Making the Rebrickable pack…');
  try {
    const { blob, name } = await rebrickablePack(S.doc, S.pics, S.pdfBytes, S.build ? S.file : null);
    download(blob, name); S.lastExport = name; S.lastPack = name; status(`Exported ${name} (instructions, parts lists, picture, README).`);
  } catch (e) { console.error(e); status('Rebrickable export failed: ' + e.message); }
  busy(false); renderAll();
}
$('#exportRB').onclick = () => { if (S.doc && !S.busy && okToExport('Rebrickable pack')) exportRebrickable(); };
$('#saveModel').onclick = () => saveToModel(false);
$('#gear').onclick = () => openSettings();
// Ways out of Settings besides its buttons: the phone's Back button, and a tap outside it.
addEventListener('popstate', () => { const d = $('#settings'); if (d.open && !history.state?.settings && !document.body.classList.contains('touring')) { leaveSettings(); d.close(); } });
$('#settings').addEventListener('pointerdown', (e) => {
  const d = e.currentTarget, r = d.getBoundingClientRect(); if (e.target !== d) return;
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { e.preventDefault(); leaveSettings(); d.close(); }
});
for (const ev of ['dragover', 'drop']) document.addEventListener(ev, async (e) => {
  e.preventDefault(); if (ev !== 'drop') return;
  const it = e.dataTransfer.items?.[0];
  const h = it?.getAsFileSystemHandle ? await it.getAsFileSystemHandle().catch(() => null) : null;
  const f = e.dataTransfer.files[0]; if (f) openFile(f, h && h.kind === 'file' ? h : null);
});
window.CBS = { openFile, state: S, renderAll };   // handy for testing from the console
// model lists: on start, then checked hourly (and when the tab comes back) and fetched when a day old
models.refreshStale();
setInterval(() => models.refreshStale(), 3600000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) models.refreshStale(); });
await loadColors();
renderAll();
status('Open an instructions PDF or a Stud.io / LDraw model to start.');
showAfterUpdate();

// links to a set, a MOC or a web page: as many as wanted
const linkRowHint = (l) => rowProblem(l) || (rowURL(l) ? `${linkWord(l)} ${rowTitle(l)}` : '');
document.addEventListener('input', (e) => {
  const t = e.target, i = t.dataset && t.dataset.link; if (i === undefined || !S.doc || !(S.doc.links || [])[i]) return;
  const l = S.doc.links[i], k = t.dataset.k; l[k] = t.value;
  if (k === 'kind') { if (t.value === 'set') delete l.author; renderAll(); }
  else { const sub = document.querySelector(`[data-linksub="${i}"]`), qr = document.querySelector(`[data-linkqr="${i}"]`); if (sub) sub.textContent = linkRowHint(l); if (qr) qr.disabled = !rowURL(l); }
  saveRun(); schedulePreview();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('#addLink, [data-linkdel], [data-linkqr]'); if (!b || !S.doc) return;
  const l = S.doc.links || [];
  if (b.id === 'addLink') l.push({ word: LINK_WORDS[0], kind: 'set', number: '', name: '' });
  else if (b.dataset.linkqr !== undefined) { const u = rowURL(l[Number(b.dataset.linkqr)]); if (u) { S.doc.link = u; status('That link is now the QR code. It prints on the Finished page.'); } }
  else l.splice(Number(b.dataset.linkdel), 1);
  if (l.length) S.doc.links = l; else delete S.doc.links;
  renderAll(); saveRun(); schedulePreview();
});
// credits: as many lines as wanted, each with what they did, who, and a name
document.addEventListener('input', (e) => {
  const t = e.target, i = t.dataset && t.dataset.credit; if (i === undefined || !S.doc || !(S.doc.credits || [])[i]) return;
  const c = S.doc.credits[i], k = t.dataset.k;
  if (k === 'kind') { setCreditKind(c, t.value); renderAll(); } else c[k] = t.value;
  saveRun(); schedulePreview();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('#addCredit, [data-creditdel]'); if (!b || !S.doc) return;
  const l = S.doc.credits || [];
  if (b.id === 'addCredit') l.push({ word: CREDIT_WORDS[0], member: true, name: '' }); else l.splice(Number(b.dataset.creditdel), 1);
  if (l.length) S.doc.credits = l; else delete S.doc.credits;
  renderAll(); saveRun(); schedulePreview();
});

// the guided tutorial: the ? button; a first-time visitor gets a one-line pointer to it
const tourApp = {
  hasGuide: () => !!S.doc,
  guide: () => S.file, // changes when another file is opened
  reveal: (el) => { if (el && innerWidth <= 800) { if (el.closest('#pages')) setView('preview'); else if (el.closest('aside')) setView('change'); } },
  pickFile: () => pickFile(),
  openSample: async () => { const r = await fetch('assets/tutorial-tower.io'); const f = new File([await r.blob()], 'Sample Tower.io'); localStorage.removeItem(runKey(f)); await openFile(f); } // always starts fresh, without the choices of the last lesson,
};
$('#tour').onclick = () => startTutorial(tourApp);
$('#pages').addEventListener('click', (e) => { const go = e.target.closest('[data-go]'); if (!go) return; if (go.dataset.go !== 'sample') return $(`#${go.dataset.go}`).click();
  if (S.busy) return; go.disabled = true; go.textContent = 'Opening it\u2026'; tourApp.openSample().catch((err) => { go.disabled = false; go.textContent = 'Open a sample file'; status(err.message); }); });
