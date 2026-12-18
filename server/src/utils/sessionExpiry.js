/**
 * Evaluates whether a diner QR table session has exceeded its idle inactivity window.
 */
export const DEFAULT_IDLE_TIMEOUT_MS = 3 * 60 * 60 * 1000; // 3 hours

export const isTableSessionExpired = (
  lastActivityAt,
  { nowMs = Date.now(), maxIdleMs = DEFAULT_IDLE_TIMEOUT_MS } = {}
) => {
  const lastMs = new Date(lastActivityAt).getTime();
  if (Number.isNaN(lastMs)) return true;
  return nowMs - lastMs > Math.max(60_000, Number(maxIdleMs));
};