// How many steps go on one page of a guide (the same rules as Sources/StepLayout.swift).
// 0 = Auto: up to 4 steps a page, spread evenly; a step with callouts or more than 8 kinds of parts gets its own page.
// 1-4 = exactly that many a page. The app default is in Settings; a guide can choose its own (doc.stepsPerPage).
export const PER_PAGE_KEY = 'steps.perPage';
export const PER_PAGE_CHOICES = [[0, 'Auto (up to 4)'], [1, '1'], [2, '2'], [3, '3'], [4, '4']];
export const perPageLabel = (v) => PER_PAGE_CHOICES.find(([c]) => c === v)?.[1] ?? 'Auto';
const ok = (v) => Number.isInteger(v) && v >= 0 && v <= 4;

export function appStepsPerPage() {
  const v = parseInt(localStorage.getItem(PER_PAGE_KEY) ?? '0', 10);
  return ok(v) ? v : 0;
}
export const stepsPerPage = (d) => (d && d.stepsPerPage != null && ok(+d.stepsPerPage) ? +d.stepsPerPage : appStepsPerPage());

const big = (s) => (s.callouts || []).length > 0 || (s.parts || []).length > 8;

function split(run, per) {
  if (!run.length) return [];
  const out = [];
  if (per > 0) { for (let i = 0; i < run.length; i += per) out.push(run.slice(i, i + per)); return out; }
  const pages = Math.ceil(run.length / 4), base = Math.floor(run.length / pages), extra = run.length % pages;
  let i = 0;
  for (let p = 0; p < pages; p++) { const k = base + (p < extra ? 1 : 0); out.push(run.slice(i, i + k)); i += k; }
  return out;
}

/** The step pages: [{ steps: [index, ...], cells, finished }]. Info pages after a step always start a new page.
 *  finished = the Finished picture goes in the free slot after the last step (never with 1 a page). */
export function stepPages(d) {
  const per = stepsPerPage(d), steps = d.steps || [];
  if (per === 1) return steps.map((_, i) => ({ steps: [i], cells: 1 }));
  const groups = []; let run = [];
  const flush = () => { groups.push(...split(run, per)); run = []; };
  steps.forEach((s, i) => {
    if (per === 0 && big(s)) { flush(); groups.push([i]); } else run.push(i);
    if ((d.infoPages || []).some((p) => p.afterStep === s.number)) flush();
  });
  flush();
  const pages = groups.map((g) => ({ steps: g, cells: g.length === 1 ? 1 : per === 0 ? g.length : per }));
  const end = pages[pages.length - 1], last = steps[steps.length - 1];
  if (end && d.includeFinished && !(d.infoPages || []).some((p) => p.afterStep >= last.number)
    && end.steps.length < (per || 4) && !(per === 0 && big(last))) { end.finished = true; end.cells = per || end.steps.length + 1; }
  return pages;
}

/** About and a short parts list share one page (never with 1 step a page). */
export const FRONT_PARTS = 12;
export function sharedFront(d) {
  const n = (d.parts || []).length + (d.extraParts || []).length;
  return stepsPerPage(d) !== 1 && !!d.includeAbout && ((d.about || []).length > 0 || (d.specs || []).length > 0) && !!d.includeParts && n > 0 && n <= FRONT_PARTS;
}

/** Boxes (top-left coords, US Letter landscape) for the steps on a page with `cells` slots. */
export function cellBoxes(cells, top = 58, bottom = 578) {
  const x = 36, w = 720, h = bottom - top, g = 12;
  if (cells === 2) return [0, 1].map((k) => ({ x: x + k * (w + g) / 2, y: top, w: (w - g) / 2, h }));
  if (cells === 3) return [0, 1, 2].map((k) => ({ x: x + k * (w + g) / 3, y: top, w: (w - 2 * g) / 3, h }));
  return [0, 1, 2, 3].map((k) => ({ x: x + (k % 2) * (w + g) / 2, y: top + Math.floor(k / 2) * (h + g) / 2, w: (w - g) / 2, h: (h - g) / 2 }));
}

/** The first `n` lines, ending in … when there was more. */
export const firstLines = (lines, n) => (lines.length <= n ? lines : [...lines.slice(0, n - 1), lines[n - 1].replace(/[\s.,;:]*\S*$/, '') + '…']);
