/**
 * Formats a table seating capacity badge label.
 */
export function formatTableCapacity(seats) {
  const n = Math.max(1, Math.floor(Number(seats) || 1));
  return n === 1 ? '1 seat' : `${n} seats`;
}