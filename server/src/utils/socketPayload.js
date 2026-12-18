/**
 * Strips bulky fields before broadcasting real-time order updates to kitchen and floor rooms.
 */
export const toOrderSocketDelta = (orderDoc = {}) => ({
  _id: String(orderDoc._id ?? orderDoc.id ?? ''),
  tableId: String(orderDoc.tableId ?? ''),
  tableNumber: orderDoc.tableNumber ?? '',
  status: orderDoc.status ?? 'placed',
  updatedAt: orderDoc.updatedAt
    ? new Date(orderDoc.updatedAt).toISOString()
    : new Date().toISOString(),
  itemCount: Array.isArray(orderDoc.items) ? orderDoc.items.length : 0,
});