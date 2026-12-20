/**
 * Returns true when two half-open booking windows [start, end) overlap.
 */
export function doWindowsOverlap(startA, endA, startB, endB) {
  const a0 = Number(startA);
  const a1 = Number(endA);
  const b0 = Number(startB);
  const b1 = Number(endB);
  if ([a0, a1, b0, b1].some((n) => !Number.isFinite(n))) return false;
  if (a1 <= a0 || b1 <= b0) return false;
  return a0 < b1 && b0 < a1;
}