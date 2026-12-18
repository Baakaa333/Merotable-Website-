/**
 * Calculates capped exponential backoff delays (in ms) when mobile Wi-Fi drops.
 */
export const getReconnectDelayMs = (attempt = 0, { baseMs = 600, maxMs = 12_000 } = {}) => {
  const safeAttempt = Math.max(0, Math.min(10, Math.floor(Number(attempt) || 0)));
  const delay = baseMs * Math.pow(2, safeAttempt);
  return Math.min(maxMs, Math.round(delay));
};