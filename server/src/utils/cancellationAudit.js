/**
 * Builds structured audit entries whenever an active order item is voided or cancelled.
 */
export const ALLOWED_CANCEL_REASONS = Object.freeze([
  'customer_changed_mind',
  'out_of_stock',
  'duplicate_order',
  'kitchen_delay',
  'other',
]);

export const buildCancellationAudit = ({
  orderId,
  itemName,
  quantity,
  actorUserId,
  reason = 'other',
  note = '',
  timestamp = new Date().toISOString(),
} = {}) => {
  const normalizedReason = ALLOWED_CANCEL_REASONS.includes(reason) ? reason : 'other';
  return {
    orderId: String(orderId || ''),
    itemName: String(itemName || '').trim(),
    quantity: Math.max(1, Number(quantity || 1)),
    actorUserId: String(actorUserId || 'unknown'),
    reason: normalizedReason,
    note: String(note || '').trim().slice(0, 200),
    timestamp,
  };
};