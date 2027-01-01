// Size swaps: which bricks, plates and tiles can be two smaller ones instead ("2x4 + 2x2, or two 2x3"), and which need
// their full length because it holds the model together. The same rules are in Sources/Swaps.swift.
// A swap is offered only when each smaller piece still locks on by itself, whichever way round the two go, and the model
// stays in one piece with every offered swap made at once.
import { color, key, M, partNumber } from './ldraw.js?v=20270101145131';
import { elementsReady, madeIn, whyUnchecked } from './buildcheck.js?v=20270101145131';
import { receives } from './model.js?v=20270101145131';

/** Part numbers by width, then length. */
const FAMILIES = [
  { 1: { 1: '3005', 2: '3004', 3: '3622', 4: '3010', 6: '3009', 8: '3008', 10: '6111', 12: '6112', 16: '2465' },
    2: { 1: '3004', 2: '3003', 3: '3002', 4: '3001', 6: '2456', 8: '3007', 10: '3006' } },
  { 1: { 1: '3024', 2: '3023', 3: '3623', 4: '3710', 6: '3666', 8: '3460', 10: '4477', 12: '60479' },
    2: { 1: '3023', 2: '3022', 3: '3021', 4: '3020', 6: '3795', 8: '3034', 10: '3832', 12: '2445', 16: '4282' },
    4: { 2: '3020', 4: '3031', 6: '3032', 8: '3035', 10: '3030', 12: '3029' } },
  { 1: { 1: '3070', 2: '3069', 3: '63864', 4: '2431', 6: '6636', 8: '4162' },
    2: { 1: '3069', 2: '3068', 3: '26603', 4: '87079', 6: '69729' } },
];
const KNOWN = { 44237: { f: 0, w: 2, l: 6 } };
FAMILIES.forEach((ws, f) => { for (const w in ws) for (const l in ws[w]) if (+w <= +l) KNOWN[ws[w][l]] = { f, w: +w, l: +l }; });
/** "3070b" is a 3070; a number with more behind it (a print, a pattern) is another part. */
export const size = (number) => KNOWN[String(number || '').toLowerCase().replace(/[ab]$/, '')] || null;
const dims = (w, l) => `${Math.min(w, l)}x${Math.max(w, l)}`;
/** "2x6 brick" */
const label = (number) => { const s = size(number); return s && `${dims(s.w, s.l)} ${['brick', 'plate', 'tile'][s.f]}`; };
const pairName = (s, a, c) => (a === c ? `two ${dims(s.w, a)}` : `${dims(s.w, a)} + ${dims(s.w, c)}`);
/** Two lengths that make up l, the most uneven pair first. */
function pairs(s) {
  if (s.l < 3) return [];
  const ls = FAMILIES[s.f][s.w];
  return Object.keys(ls).map(Number).sort((a, b) => b - a).filter((a) => a < s.l && 2 * a >= s.l && ls[s.l - a]).map((a) => [a, s.l - a]);
}
/** LEGO makes both pieces in this colour (yes when there is no list to look in). */
function made(code, s, a, c) {
  const bl = color(code === 16 ? 71 : code).bl;
  if (!elementsReady() || bl == null) return true;
  return [a, c].every((l) => ['', 'b'].some((x) => madeIn(FAMILIES[s.f][s.w][l] + x)?.includes(bl)));
}

/** The tip for every loose part of the build: Map of part id -> { swap: ['2x4 + 2x2'], keep }. */
export function findSwaps(b, gray = false, paint = null) {
  const out = new Map();
  if (whyUnchecked(b)) return out;
  for (const ok of new Set(b.steps.map((s) => key(s.owner)))) {
    const R = b.rotation(b.steps.find((s) => key(s.owner) === ok).owner), ns = [], links = [];
    const node = (p, step, loose) => { ns.push({ p, box: b.rbox(p, R), step, loose, studs: b.lib.studs(p.file).map((s) => ({ p: M.pt(R, M.pt(p.m, s.p)), d: M.dir(R, M.dir(p.m, s.d)) })) }); links.push([]); };
    const join = (a, c, at) => { links[a].push({ to: c, at }); links[c].push({ to: a, at }); };
    b.steps.forEach((st, si) => {
      if (key(st.owner) !== ok) return;
      for (const p of st.parts) node(p, si, true);
      for (const x of st.addsSub) { // a placed sub-assembly is one solid piece
        const first = ns.length;
        for (const q of b.placedSubParts(st.owner, x.name)) { node(q, si, false); if (ns.length - 1 > first) join(first, ns.length - 1, [0, 0, 0]); }
      }
    });
    const n = ns.length;
    if (n < 2 || n > 6000) continue;
    for (let a = 0; a < n; a++) for (const s of ns[a].studs) for (let c = 0; c < n; c++) {
      if (c === a) continue;
      const bb = ns[c].box;
      if (s.p[0] < bb.lo[0] - 1 || s.p[0] > bb.hi[0] + 1 || s.p[1] < bb.lo[1] - 2 || s.p[1] > bb.hi[1] + 2 || s.p[2] < bb.lo[2] - 1 || s.p[2] > bb.hi[2] + 1) continue;
      if (receives(bb, s.p, s.d)) { join(a, c, s.p); break; }
    }
    for (let a = 0; a < n; a++) if (!links[a].length) for (let c = 0; c < n; c++) { // pins, bars and clips pushed into another part hold it too
      if (c === a) continue;
      const A = ns[a].box, B = ns[c].box, lo = A.lo.map((v, i) => Math.max(v, B.lo[i])), hi = A.hi.map((v, i) => Math.min(v, B.hi[i]));
      if (hi.every((v, i) => v - lo[i] > 0.5)) join(a, c, lo.map((v, i) => (v + hi[i]) / 2));
    }
    const ground = ns.reduce((m, x) => Math.max(m, x.box.hi[1]), -Infinity);
    const cuts = ns.map(() => []), axis = ns.map(() => 0);
    const seg = (i, at) => cuts[i].reduce((k, v) => k + (at[axis[i]] > v ? 1 : 0), 0);
    /** With every cut made, do all the pieces of part i that hold something still belong together? */
    const whole = (i) => {
      const want = new Set(links[i].map((l) => seg(i, l.at)));
      if (want.size < 2) return true;
      const s0 = want.values().next().value; want.delete(s0);
      const seen = new Set([i * 64 + s0]), todo = [[i, s0]];
      for (let q = 0; q < todo.length; q++) { // nearest first: the other half is usually close by
        const [p, s] = todo[q];
        for (const l of links[p]) {
          if (cuts[p].length && seg(p, l.at) !== s) continue;
          const t = cuts[l.to].length ? seg(l.to, l.at) : 0, k = l.to * 64 + t;
          if (seen.has(k)) continue; seen.add(k);
          if (l.to === i) { want.delete(t); if (!want.size) return true; }
          todo.push([l.to, t]);
        }
      }
      return false;
    };
    for (let i = 0; i < n; i++) {
      const { p, box, step, loose } = ns[i], s = size(partNumber(p.file));
      if (!loose || !s || !links[i].length) continue;
      const dx = box.hi[0] - box.lo[0], dz = box.hi[2] - box.lo[2], k = dx >= dz ? 0 : 2, long = Math.max(dx, dz), short = Math.min(dx, dz);
      if (M.dir(R, M.dir(p.m, [0, -1, 0]))[1] > -0.99 || Math.abs(long - s.l * 20) >= 1.5 || Math.abs(short - s.w * 20) >= 1.5) continue; // upright, square to the grid
      axis[i] = k;
      const onTable = box.hi[1] >= ground - 0.6, lo = box.lo[k], hi = box.hi[k];
      const holds = (from, to, len) => {
        const mine = links[i].filter((l) => l.at[k] > from && l.at[k] < to);
        if (mine.length < Math.min(2, len * s.w)) return false; // one stud alone lets it turn
        return onTable || mine.some((l) => ns[l.to].step <= step); // and it has something to sit on by then
      };
      const tip = { swap: [], keep: false }, options = pairs(s);
      for (const [a, c] of options) {
        const at = a === c ? [lo + long / 2] : [lo + a * 20, lo + c * 20]; // either way round
        if (!at.every((x) => { const left = Math.round((x - lo) / 20); return holds(lo, x, left) && holds(x, hi, s.l - left); })) continue;
        if (!made(paint ? paint(p) : gray ? 71 : p.color, s, a, c)) continue;
        const before = cuts[i];
        cuts[i] = [...new Set([...before, ...at])].sort((x, y) => x - y);
        if (!whole(i)) { cuts[i] = before; continue; }
        tip.swap.push(pairName(s, a, c));
        if (tip.swap.length === 2) break;
      }
      // its length matters when joining is what it does: no pair, however made, keeps the model together
      if (!tip.swap.length && s.l >= 4 && options.length) {
        tip.keep = options.every(([a, c]) => {
          cuts[i] = a === c ? [lo + long / 2] : [lo + a * 20, lo + c * 20].sort((x, y) => x - y);
          const w = whole(i); cuts[i] = []; return !w;
        });
      }
      if (tip.swap.length || tip.keep) out.set(p.id, tip);
    }
  }
  return out;
}

/** What several parts of the same kind have in common, as the fields of a guide's part: only the swaps that suit them all. */
export function commonSwap(tips) {
  const both = (tips[0]?.swap || []).filter((o) => tips.every((t) => t?.swap.includes(o)));
  return both.length ? { swap: both.join(', or ') } : tips.some((t) => t?.keep) ? { keepSize: true } : {};
}

// ---------- words (the same as in Sources/Swaps.swift) ----------
export const hasSizeTips = (d) => d.steps.some((s) => s.parts.some((p) => p.swap || p.keepSize));
export const showsSwaps = (d) => !!d.sizeNote && d.steps.some((s) => s.parts.some((p) => p.swap));
/** The size tips of a step: "No 2x6 brick? Use 2x4 + 2x2, or two 2x3." */
export function sizeTips(d, s) {
  if (!d.sizeNote) return [];
  const swaps = s.parts.filter((p) => p.swap && label(p.number)).map((p) => `No ${label(p.number)}? Use ${p.swap}.`);
  const keep = [...new Set(s.parts.filter((p) => p.keepSize && label(p.number)).map((p) => label(p.number)))];
  return [...new Set(swaps), ...(keep.length ? [`Use the full length here: ${keep.join(', ')}. It holds the model together.`] : [])];
}
/** A step's words in the kid-friendly guide, with a short tip. */
export function kidWords(d, s) {
  if (!d.sizeNote) return s.text || '';
  const tips = s.parts.filter((p) => label(p.number)).map((p) => { const w = label(p.number).split(' ')[0]; return p.swap ? `No ${w}? Use ${p.swap.split(', or ')[0]}.` : p.keepSize ? `The ${w} must be one piece.` : ''; });
  return [s.text, ...new Set(tips)].filter(Boolean).join(' ');
}
/** The line under a part in the parts list. */
export const swapLine = (d, p) => (d.sizeNote && p.swap ? `or ${p.swap}` : d.sizeNote && p.keepSize ? 'full length needed' : '');
