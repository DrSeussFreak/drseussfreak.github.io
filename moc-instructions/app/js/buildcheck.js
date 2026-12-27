// "Check the build": the stud/connection check (ModelBuild.check) plus parts and colours.
// Colours and part numbers are checked against LEGO's element list (from BrickLink Studio's
// elementInfoList.json: every real LEGO element as BrickLink part + BrickLink colour).
import { color, allColors, key } from './ldraw.js?v=20261226212952';

let EL = null, AL = {}, loading = null;
/** Colours LEGO makes a part in; some parts are listed under their main BrickLink number (3062b -> 3062). */
export const madeIn = (bl) => EL?.[bl] || EL?.[AL[bl]];
/** Loads the element list once (about 180 KB compressed). */
export function loadElements(url = 'assets/elements.json') {
  if (EL) return Promise.resolve(EL);
  loading ??= fetch(url).then((r) => r.json()).then((j) => { AL = j.a || {}; return (EL = j.e || j); }).catch(() => null);
  return loading;
}
export const elementsReady = () => !!EL;

const rgbDist = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

/** The LDraw colour closest to `code` that LEGO makes this part in (same solid/transparent kind). */
function nearestMade(code, made) {
  const want = color(code), solid = want.alpha >= 1, ok = new Set(made);
  let best = null, bd = Infinity;
  for (const [c, v] of Object.entries(allColors())) {
    if (v.b == null || !ok.has(v.b)) continue;
    const cc = color(+c); if ((cc.alpha >= 1) !== solid) continue;
    const d = rgbDist(want.rgb, cc.rgb); if (d < bd) { bd = d; best = +c; }
  }
  return best;
}

const partMsg = (i) => `Step ${i.step}: the ${i.name.toLowerCase()} (${i.bl}, in ${i.colors.join(', ')}) isn't a current LEGO element. It may be retired, printed or rare, so check BrickLink before you buy.`;

/** Part-number and colour issues, one per part/colour lot, in the same shape as the stud check's. */
export function partIssues(b, ignored = new Set()) {
  const issues = [], seen = new Set();
  b.steps.forEach((st, si) => {
    for (const p of st.parts) {
      const lot = `${key(p.file)}|${p.color}`; if (seen.has(lot)) continue; seen.add(lot);
      const name = b.lib.partName(p.file), c = color(p.color), bl = b.lib.blNumber(p.file);
      const base = { owner: key(st.owner), src: p.src, step: si + 1 };
      const id = (k) => `${k}|${base.owner}|${base.src}`;
      if (c.bl == null && p.color !== 16) {
        const made = madeIn(bl), to = made ? nearestMade(p.color, made) : null;
        const iss = { kind: 'color', severity: 'error', ...base, id: id('color'), message: `Step ${si + 1}: the ${name.toLowerCase()} is in ${c.name}, which isn't a LEGO colour.`,
          fixes: to != null ? [{ action: 'recolor', label: `Use ${color(to).name} (closest LEGO colour)`, color: to, file: key(p.file), from: p.color }] : [] };
        if (!ignored.has(iss.id)) issues.push(iss);
        continue;
      }
      if (!EL) continue;
      const made = madeIn(bl);
      if (!made) {
        // one note per part number, listing every colour it's used in
        const prev = issues.find((i) => i.kind === 'part' && i.bl === bl);
        if (prev) { prev.colors.push(c.name); prev.message = partMsg(prev); continue; }
        const iss = { kind: 'part', severity: 'warning', ...base, id: id('part'), bl, name, colors: [c.name], fixes: [] };
        iss.message = partMsg(iss);
        if (!ignored.has(iss.id)) issues.push(iss);
      } else if (c.bl != null && !made.includes(c.bl)) {
        const to = nearestMade(p.color, made);
        const iss = { kind: 'color', severity: 'warning', ...base, id: id('color'), message: `Step ${si + 1}: LEGO doesn't make the ${name.toLowerCase()} (${bl}) in ${c.name}.`,
          fixes: to != null ? [{ action: 'recolor', label: `Use ${color(to).name} (closest colour it's made in)`, color: to, file: key(p.file), from: p.color }] : [] };
        if (!ignored.has(iss.id)) issues.push(iss);
      }
    }
  });
  return issues;
}

/** Shapes this model needs that weren't found. Without them, studs and connections can't be checked.
 *  Curve pieces such as 1-12edge.dat or 48/... don't count: they round off a part's look, not where it connects. */
export const missingShapes = (b) => [...b.lib.missing].filter((n) => !/^(48\/|8\/|\d+-\d+[a-z])/.test(key(n)));
/** "the shapes of 6 parts are missing", or '' when the build can be checked. */
export function whyUnchecked(b) {
  const n = b ? missingShapes(b).length : 0;
  return n ? `the shape${n === 1 ? ' of 1 part is' : `s of ${n} parts are`} missing` : '';
}

/** Studs/connections + parts/colours. Studs are left out when shapes are missing: the answers would be guesses. */
export function fullCheck(b, ignored = new Set()) {
  const studs = missingShapes(b).length ? [] : b.check(ignored).map((i) => ({ ...i, id: i.id || `${i.kind}|${i.owner}|${i.src}` }));
  return [...studs, ...partIssues(b, ignored)];
}

/** A short report for the "Check the build" card. */
export function report(b, d, issues) {
  const n = (k) => issues.filter((i) => k.includes(i.kind));
  const conn = n(['floating', 'separate', 'offGrid', 'gap', 'weak', 'overlap']), cols = n(['color']), parts = n(['part']);
  const lots = new Set(); let pieces = 0;
  for (const st of b.steps) for (const p of st.parts) { lots.add(`${key(p.file)}|${p.color}`); pieces++; }
  const per = d.steps.map((s) => s.parts.reduce((k, p) => k + p.qty, 0));
  const empty = per.filter((x) => x === 0).length;
  const row = (ok, label, good, bad) => ({ ok, label, text: ok ? good : bad });
  const why = whyUnchecked(b), unchecked = (label, text) => ({ ok: false, unchecked: true, label, text });
  return [
    why ? unchecked('Connections', `Not checked: ${why}.`) : row(!conn.some((i) => i.severity === 'error'), 'Connections', 'Every part locks onto studs and connects to the model.',
      `${conn.filter((i) => i.severity === 'error').length} part${conn.length === 1 ? '' : 's'} floating, loose from the rest, or stuck into another part.`),
    why ? unchecked('Strength', `Not checked: ${why}.`) : row(!conn.some((i) => i.kind === 'weak'), 'Strength', 'No part hangs on a single stud.', `${conn.filter((i) => i.kind === 'weak').length} part(s) held by only one stud.`),
    row(EL ? !cols.length : !cols.some((i) => i.severity === 'error'), 'Colours', EL ? `All ${lots.size} part/colour pairs are made by LEGO.` : 'All colours are LEGO colours (element list not loaded).',
      `${cols.length} part/colour pair${cols.length === 1 ? '' : 's'} LEGO doesn't make.`),
    !EL ? unchecked('Part numbers', 'Not checked (element list not loaded).') : row(!parts.length, 'Part numbers', 'Every part is a current LEGO element.', `Not current LEGO elements: ${parts.map((x) => x.bl).join(', ')}.`),
    row(!empty, 'Steps', `${d.steps.length} steps, ${pieces} pieces, up to ${Math.max(0, ...per)} pieces a step.`, `${empty} step${empty === 1 ? ' adds' : 's add'} no pieces.`),
  ];
}
