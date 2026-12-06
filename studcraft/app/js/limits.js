// Mosaic size in studs, matching MosaicLimits in the shared Kotlin model. There is no design limit: the sliders
// grow as you drag. MAX_SIDE is only a safety ceiling (about a million studs) so the browser can't run out of memory.
export const MIN_SIDE = 16;
export const MAX_SIDE = 1024;
export const LARGE_STUDS = 128 * 128;
// Cloud Library summary fields, matching firestore.rules.
export const MAX_PIECES = 2000000;
export const MAX_USD = 10000000;

export const side = (v) => Math.min(MAX_SIDE, Math.max(MIN_SIDE, v));

/** Where a size slider ends: well past the value, doubling as it grows (128, 256, 512, 1024). */
export function sliderTop(value) {
  let top = 128;
  while (top < MAX_SIDE && value * 3 > top * 2) top *= 2;
  return Math.min(top, MAX_SIDE);
}
