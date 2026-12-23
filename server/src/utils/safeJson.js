/**
 * Safely parses a JSON string and returns fallback on malformed input.
 */
export function safeJsonParse(raw, fallback = null) {
  if (typeof raw !== 'string') return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}