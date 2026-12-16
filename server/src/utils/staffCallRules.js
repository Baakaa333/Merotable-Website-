/**
 * Validates Call-Staff alert types and checks duplicate active calls per table.
 */
export const ALLOWED_CALL_TYPES = Object.freeze(['water', 'cutlery', 'bill', 'help']);

export const normalizeCallType = (rawType) => {
  const cleaned = String(rawType || '').trim().toLowerCase();
  return ALLOWED_CALL_TYPES.includes(cleaned) ? cleaned : null;
};

export const hasDuplicateActiveCall = (
  activeCalls = [],
  { tableId, type, cooldownMs = 60_000, nowMs = Date.now() }
) => {
  return activeCalls.some((call) => {
    if (String(call.tableId) !== String(tableId)) return false;
    if (call.type !== type || call.resolved) return false;
    const createdMs = new Date(call.createdAt).getTime();
    if (Number.isNaN(createdMs)) return true;
    return nowMs - createdMs < cooldownMs;
  });
};