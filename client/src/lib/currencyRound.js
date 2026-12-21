/**
 * Rounds NPR amounts cleanly to the nearest paisa (2 decimals) or whole rupee.
 */
export function roundCurrency(amount, decimals = 2) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return 0;
  const factor = Math.pow(10, Math.max(0, Math.min(4, decimals)));
  return Math.round((value + Number.EPSILON) * factor) / factor;
}