// How many steps go on one page of a guide (the same rules as Sources/StepLayout.swift).
// 0 = Auto: up to 4 steps a page, spread evenly. A large step (more than 4 kinds of parts, or a long text) takes the room of two;
//     one with callouts or more than 8 kinds of parts gets its own page.
// 9 = as many as fit, up to 8: a simple step takes one slot of eight, an ordinary one two, a large one four.
// 1-8 = exactly that many a page. The app default is in Settings; a guide can choose its own (doc.stepsPerPage).
// A page can be set by hand too, on its first step: step.pageSteps = 1-8 steps (9 = as many as fit) on the page that starts here, step.arrange = how three
// share a page ('top' = 1 on top and 2 below, 'bottom' = 2 on top and 1 below, 'side' = side by side), step.room = 2 for a large step.
export const PER_PAGE_KEY = 'steps.perPage';
export const PER_PAGE_CHOICES = [[0, 'Auto (up to 4)'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7'], [8, '8'], [9, 'As many as fit (up to 8)']];
export const FIT = 9;
export const perPageLabel = (v) => PER_PAGE_CHOICES.find(([c]) => c === v)?.[1] ?? 'Auto';
const ok = (v) => Number.isInteger(v) && v >= 0 && v <= FIT;

export function appStepsPerPage() {
  const v = parseInt(localStorage.getItem(PER_PAGE_KEY) ?? '0', 10);
  return ok(v) ? v : 0;
}
export const stepsPerPage = (d) => (d && d.stepsPerPage != null && ok(+d.stepsPerPage) ? +d.stepsPerPage : appStepsPerPage());

const kinds = (s) => (s.parts || []).length;
/** The room a step needs: 1 = a normal slot, 2 = large, 4 = a page of its own. */
export const sizeOf = (s) => (s.room === 2 ? 2 : (s.callouts || []).length > 0 || kinds(s) > 8 ? 4 : kinds(s) > 4 || (s.text || '').length > 180 ? 2 : 1);
/** The same out of eight, for "as many as fit". */
export const fitSize = (s) => { const v = sizeOf(s); return v > 1 ? v * 2 : kinds(s) <= 2 && (s.text || '').length <= 110 ? 1 : 2; };
const pinned = (s) => (Number.isInteger(s.pageSteps) && s.pageSteps >= 1 && s.pageSteps <= FIT ? s.pageSteps : 0);
export const ARRANGE = [['top', '1 on top, 2 below'], ['bottom', '2 on top, 1 below'], ['side', '3 side by side']];

/** Splits steps that follow each other into pages of at most `most` steps and `limit` units of room: as few pages as possible, filled evenly,
 *  fuller pages first. A fixed number a page (`even` off) just fills each page in turn. */
function split(run, size, most, limit, even) {
  const n = run.length, out = [];
  const fits = (i) => { let k = 0, u = 0; while (k < most && i + k < n && (k === 0 || u + size(run[i + k]) <= limit)) u += size(run[i + k++]); return k; };
  if (!even) { for (let i = 0; i < n;) { const k = fits(i); out.push(run.slice(i, i + k)); i += k; } return out; }
  const best = new Array(n + 1); best[n] = { pages: 0, sq: 0, k: 0 };
  for (let i = n - 1; i >= 0; i--) for (let k = fits(i); k > 0; k--) {
    const u = run.slice(i, i + k).reduce((a, x) => a + size(x), 0), rest = best[i + k], pages = rest.pages + 1, sq = rest.sq + u * u;
    if (!best[i] || pages < best[i].pages || (pages === best[i].pages && sq < best[i].sq)) best[i] = { pages, sq, k };
  }
  for (let i = 0; i < n; i += best[i].k) out.push(run.slice(i, i + best[i].k));
  return out;
}

export const KID_CHOICES = [1, 2, 3, 4, 6]; // steps a page in the kid-friendly guide
export const kidPerPage = (d) => (KID_CHOICES.includes(+d.kidPerPage) ? +d.kidPerPage : 1);
/** Which steps share a page of the kid-friendly guide (the same as KidGuide.pages on the Mac). A step with extra pictures,
 *  many pieces or a long text keeps a page of its own; an info page starts a new one. */
export function kidGroups(d) {
  const per = kidPerPage(d), lots = per > 3 ? 3 : 6, words = per > 3 ? 110 : 200, out = []; let now = [];
  const flush = () => { if (now.length) out.push(now); now = []; };
  (d.steps || []).forEach((s, i) => {
    const alone = per === 1 || (s.callouts || []).length > 0 || (s.parts || []).length > lots || (s.text || '').length > words;
    if (alone || now.length === per) flush();
    now.push(i);
    if (alone || (d.infoPages || []).some((p) => p.afterStep === s.number)) flush();
  });
  flush();
  return out;
}

/** The step pages: [{ steps: [index, ...], cells, finished, big, arrange, pinned }]. Info pages after a step always start a new page.
 *  finished = the Finished picture goes in the free slot after the last step (never with 1 a page).
 *  big = which slot is the large one, when just one is; arrange = how three slots share the page. */
export function stepPages(d) {
  if (d.kid) return kidGroups(d).map((g) => ({ steps: g, cells: g.length, finished: false, pinned: false })); // its own, simpler rule
  const per = stepsPerPage(d), steps = d.steps || [], n = steps.length;
  const infoAfter = (i) => (d.infoPages || []).some((p) => p.afterStep === steps[i].number);
  const auto = (i) => Math.min(2, sizeOf(steps[i])), asked = (i) => (steps[i].room === 2 ? 2 : 1);
  const fit = (i) => fitSize(steps[i]), even = !per || per === FIT;
  const rule = per === FIT ? { size: fit, cap: 8, limit: 8 } : per ? { size: asked, cap: per, limit: Math.max(4, per) } : { size: auto, cap: 4, limit: 4 };
  const groups = []; let run = [];
  const flush = () => { groups.push(...split(run, rule.size, rule.cap, rule.limit, even).map((g) => ({ g, ...rule }))); run = []; };
  for (let i = 0; i < n; i++) {
    const k = pinned(steps[i]);
    if (k) {
      flush(); const g = [i];
      let u = fit(i); const cap = k === FIT ? 8 : k;
      while (g.length < cap && !infoAfter(i) && i + 1 < n && !pinned(steps[i + 1]) && (k !== FIT || u + fit(i + 1) <= 8)) { g.push(++i); u += fit(i); }
      groups.push({ g, cap, pinned: true, size: k === FIT ? fit : () => 0, limit: 8 });
    } else if (per === 1 || (even && sizeOf(steps[i]) === 4)) { flush(); groups.push({ g: [i], ...rule, cap: 1 }); }
    else { run.push(i); if (infoAfter(i)) flush(); }
  }
  flush();
  return groups.map(({ g, cap, size, limit, pinned: pin }, at) => {
    const last = at === groups.length - 1, count = g.length, units = g.reduce((a, i) => a + size(i), 0);
    const finished = last && !!d.includeFinished && !(d.infoPages || []).some((p) => p.afterStep >= steps[n - 1].number) && count < cap && units < limit;
    const large = g.filter((i) => auto(i) === 2), used = count + (finished ? 1 : 0);
    const cells = used === 1 ? 1 : pin || even || large.length ? used : per;
    const page = { steps: g, cells };
    if (finished) page.finished = true;
    if (pin) page.pinned = true;
    if (large.length === 1 && (cells === 2 || cells === 3)) page.big = g.indexOf(large[0]);
    if (cells > 4) page.weights = Array.from({ length: cells }, (_, k) => (k < count ? (size === fit ? fit : auto)(g[k]) : size === fit ? 2 : 1));
    if (cells === 3) page.arrange = ARRANGE.some(([a]) => a === steps[g[0]].arrange) ? steps[g[0]].arrange : page.big === 1 ? 'side' : page.big === 2 ? 'bottom' : 'top';
    return page;
  });
}

/** Puts `k` steps (9 = as many as fit) on the page that starts at step `i` (0 = back to automatic). Pages set by hand further on give way. */
export function setPageSteps(d, i, k) {
  const steps = d.steps;
  if (!k) { delete steps[i].pageSteps; return; }
  steps[i].pageSteps = k;
  for (let j = i; j < Math.min(steps.length, i + (k === FIT ? 1 : k)); j++) { if (j > i) delete steps[j].pageSteps; if (k === 4) delete steps[j].room; }
}
/** What the step's size menu shows: 0 = automatic, 2 = large, 4 = a page of its own. */
export const roomOf = (s) => (s.pageSteps === 1 ? 4 : s.room === 2 ? 2 : 0);
export function setRoom(d, i, v) {
  const s = d.steps[i];
  delete s.room; if (s.pageSteps === 1) delete s.pageSteps;
  if (v === 4) setPageSteps(d, i, 1);
  if (v !== 2) return;
  s.room = 2;
  const page = stepPages(d).find((p) => p.steps.includes(i)), first = page && d.steps[page.steps[0]];
  if (first?.pageSteps === 4) first.pageSteps = 3; // four on a page are all the same size
}
/** The layout a step was given by hand, as it is written in a model file ("" = none), and back. */
export const layoutText = (s) => (pinned(s) || s.room === 2 || s.arrange ? `${pinned(s)} ${s.room === 2 ? 2 : 0} ${s.arrange || 'auto'}` : '');
export function readLayout(t) {
  const [k, r, a] = String(t || '').trim().split(/\s+/), o = {};
  if (/^[1-9]$/.test(k)) o.pageSteps = +k;
  if (r === '2') o.room = 2;
  if (ARRANGE.some(([x]) => x === a)) o.arrange = a;
  return o;
}

/** About and a short parts list share one page (never with 1 step a page). */
export const FRONT_PARTS = 12;
export function sharedFront(d) {
  const n = (d.parts || []).length + (d.extraParts || []).length;
  return stepsPerPage(d) !== 1 && !!d.includeAbout && ((d.about || []).length > 0 || (d.specs || []).length > 0 || (d.credits || []).length > 0 || !!String(d.notes || '').trim()) && !!d.includeParts && n > 0 && n <= FRONT_PARTS;
}

/** Boxes (top-left coords, US Letter landscape) for the steps on a page with `cells` slots. `page` gives the large slot and the arrangement. */
export function cellBoxes(cells, top = 58, bottom = 578, { big, arrange, weights } = {}) {
  const x = 36, w = 720, h = bottom - top, g = 12, half = (w - g) / 2;
  const row = (parts, y = top, h1 = h) => { const sum = parts.reduce((a, b) => a + b, 0), room = w - g * (parts.length - 1); let at = x; return parts.map((p) => { const b = { x: at, y, w: room * p / sum, h: h1 }; at += b.w + g; return b; }); };
  if (cells === 2) return row(big === 0 ? [2, 1] : big === 1 ? [1, 2] : [1, 1]);
  if (cells === 3 && (arrange === 'top' || arrange === 'bottom')) {
    const wide = arrange === 'top' ? 0 : 2, wh = (h - g) * (big === wide ? 0.56 : 0.5), sh = h - g - wh;
    const wideY = wide ? top + sh + g : top, pairY = wide ? top : top + wh + g;
    const pair = [0, 1].map((k) => ({ x: x + k * (half + g), y: pairY, w: half, h: sh })), one = { x, y: wideY, w, h: wh };
    return wide ? [...pair, one] : [one, ...pair];
  }
  if (cells === 3) return row([0, 1, 2].map((k) => (k === big ? 1.7 : 1)));
  if (cells > 4) { // two rows, filled evenly; a large step is wider when the others keep enough room
    const two = (ws) => {
      const sum = (a) => a.reduce((p, q) => p + q, 0); let at = 0, least = Infinity;
      for (let t = cells - 1; t > 0; t--) { const most = Math.max(sum(ws.slice(0, t)), sum(ws.slice(t))); if (most < least) { least = most; at = t; } }
      const h2 = (h - g) / 2; return [...row(ws.slice(0, at), top, h2), ...row(ws.slice(at), top + h2 + g, h2)];
    };
    const boxes = two(weights || new Array(cells).fill(1));
    return boxes.every((b) => b.w >= 165) ? boxes : two(new Array(cells).fill(1));
  }
  return [0, 1, 2, 3].map((k) => ({ x: x + (k % 2) * (half + g), y: top + Math.floor(k / 2) * (h + g) / 2, w: half, h: (h - g) / 2 }));
}

/** The first `n` lines, ending in … when there was more. */
export const firstLines = (lines, n) => (lines.length <= n ? lines : [...lines.slice(0, n - 1), lines[n - 1].replace(/[\s.,;:]*\S*$/, '') + '…']);
