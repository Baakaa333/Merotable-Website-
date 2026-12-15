/**
 * Validates allowed transitions for restaurant order lifecycle states.
 */
export const ORDER_STATES = Object.freeze([
  'placed',
  'preparing',
  'ready',
  'served',
  'cancelled',
]);

const TRANSITIONS = Object.freeze({
  placed: ['preparing', 'cancelled'],
  preparing: ['ready', 'cancelled'],
  ready: ['served', 'cancelled'],
  served: [],
  cancelled: [],
});

export const canAdvanceOrderStatus = (currentStatus, nextStatus) => {
  const allowed = TRANSITIONS[currentStatus];
  if (!Array.isArray(allowed)) return false;
  return allowed.includes(nextStatus);
};