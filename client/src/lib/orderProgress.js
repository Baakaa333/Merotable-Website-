/**
 * Maps order status values to diner-facing step numbers and completion percentages.
 */
const STEP_MAP = Object.freeze({
  placed: { step: 1, percent: 25, label: 'Order Sent to Kitchen' },
  preparing: { step: 2, percent: 60, label: 'Chef is Preparing' },
  ready: { step: 3, percent: 90, label: 'Ready to Serve' },
  served: { step: 4, percent: 100, label: 'Served at Table' },
  cancelled: { step: 0, percent: 0, label: 'Order Cancelled' },
});

export const getOrderProgressState = (status = 'placed') => {
  const key = String(status || 'placed').trim().toLowerCase();
  return STEP_MAP[key] || STEP_MAP.placed;
};