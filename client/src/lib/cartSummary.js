/**
 * Computes item quantities, unique dishes, and subtotal for CartDrawer badges.
 */
export const summarizeDinerCart = (entries = []) => {
  let totalUnits = 0;
  let subtotal = 0;

  for (const item of entries) {
    const qty = Math.max(0, Number(item?.qty ?? item?.quantity ?? 0));
    const price = Math.max(0, Number(item?.price ?? 0));
    totalUnits += qty;
    subtotal += qty * price;
  }

  return {
    uniqueDishes: entries.filter((e) => Number(e?.qty ?? e?.quantity ?? 0) > 0).length,
    totalUnits,
    subtotal: Math.round((subtotal + Number.EPSILON) * 100) / 100,
    isEmpty: totalUnits === 0,
  };
};