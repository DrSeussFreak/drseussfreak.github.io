// Rainbow: every part recolored red, orange, yellow, green, blue or dark purple by where it sits in the finished model.
// Only the guide changes (pictures, lists, prices); the model file keeps its own colors. The same rules are in Sources/Rainbow.swift.
import { color } from './ldraw.js?v=20270101151118';

/** LDraw codes, red to dark purple. */
export const RAINBOW = [4, 25, 14, 2, 1, 85];
export const RAINBOW_WAYS = [['up', 'Bottom to top'], ['across', 'Side to side'], ['around', 'Around the middle']];
export const rainbowLabel = (way) => (RAINBOW_WAYS.find((w) => w[0] === way) || RAINBOW_WAYS[0])[1];

/** Which band (0-5) the i-th of n places gets: a few places are spread from red to purple, many share the six evenly. */
export const band = (i, n) => (n <= 1 ? 0 : n <= 6 ? Math.round(i * 5 / (n - 1)) : Math.min(5, Math.floor(i * 6 / n)));

/** Clear parts stay clear, and black stays black when asked. */
const kept = (p, keepBlack) => color(p.color === 16 ? 71 : p.color).alpha < 0.99 || (keepBlack && p.color === 0);
const half = (v) => Math.sign(v) * Math.round(Math.abs(v) * 2) / 2;
const spot = (p, R) => {
  const h = p.home || [p.m[12], p.m[13], p.m[14]];
  return [0, 1, 2].map((r) => half(R[r] * h[0] + R[4 + r] * h[1] + R[8 + r] * h[2] + R[12 + r]));
};

/** The way that suits this model: up its layers when it has a few, otherwise from side to side. */
export function bestRainbow(b, keepBlack = false) {
  const R = b.rotation(b.mainName);
  return new Set(b.allParts.filter((p) => !kept(p, keepBlack)).map((p) => spot(p, R)[1])).size >= 3 ? 'up' : 'across';
}

/** The color for any part of the build (in a step, a sub-assembly or the finished model), or null when nothing can be colored. */
export function rainbowPainter(b, way, keepBlack = false) {
  const R = b.rotation(b.mainName);
  const spots = b.allParts.filter((p) => !kept(p, keepBlack)).map((p) => spot(p, R));
  if (!spots.length) return null;
  const lo = [0, 1, 2].map((k) => Math.min(...spots.map((s) => s[k]))), hi = [0, 1, 2].map((k) => Math.max(...spots.map((s) => s[k])));
  const around = way === 'around', c = [(lo[0] + hi[0]) / 2, 0, (lo[2] + hi[2]) / 2];
  const value = way === 'across' ? (hi[0] - lo[0] >= hi[2] - lo[2] ? (s) => s[0] : (s) => s[2])
    // clockwise from the back left corner, seen from above; whole degrees, so both apps agree
    : around ? (s) => (s[0] === c[0] && s[2] === c[2] ? 0 : Math.floor((Math.atan2(s[0] - c[0], -(s[2] - c[2])) * 180 / Math.PI + 405) % 360))
    : (s) => -s[1]; // LDraw's up is -Y
  const places = [...new Set(spots.map(value))].sort((x, y) => x - y);
  const bandOf = (v) => {
    if (around) return Math.min(5, Math.floor(v / 60));
    let a = 0, z = places.length - 1; // the nearest place we know (a moved part may sit between two)
    while (a < z) { const m = (a + z) >> 1; if (places[m] < v) a = m + 1; else z = m; }
    if (a > 0 && Math.abs(places[a - 1] - v) <= Math.abs(places[a] - v)) a--;
    // many places: six stripes of the same width
    if (places.length > 12) return Math.min(5, Math.max(0, Math.floor((places[a] - places[0]) / (places[places.length - 1] - places[0]) * 6)));
    return band(a, places.length);
  };
  return (p) => (kept(p, keepBlack) ? p.color : RAINBOW[bandOf(value(spot(p, R)))]);
}
