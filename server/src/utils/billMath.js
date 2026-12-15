/**
 * Pure server-side billing calculation helpers for table settlement and shift totals.
 */

const round2 = (value) => Math.round((Number(value || 0) + Number.EPSILON) * 100) / 100;

export const computeBillTotals = (
  items = [],
  { discountAmount = 0, serviceChargePercent = 0, vatPercent = 0 } = {}
) => {
  const rawSubtotal = items.reduce((sum, item) => {
    if (item?.status === 'cancelled' || item?.cancelled) return sum;
    const qty = Math.max(0, Number(item?.quantity ?? item?.qty ?? 0));
    const price = Math.max(0, Number(item?.price ?? item?.unitPrice ?? 0));
    return sum + qty * price;
  }, 0);

  const subtotal = round2(rawSubtotal);
  const discount = round2(Math.min(subtotal, Math.max(0, Number(discountAmount || 0))));
  const netAfterDiscount = round2(Math.max(0, subtotal - discount));
  const serviceCharge = round2(
    netAfterDiscount * (Math.max(0, Number(serviceChargePercent || 0)) / 100)
  );
  const taxableBase = round2(netAfterDiscount + serviceCharge);
  const vat = round2(taxableBase * (Math.max(0, Number(vatPercent || 0)) / 100));
  const grandTotal = round2(taxableBase + vat);

  return {
    subtotal,
    discount,
    serviceCharge,
    taxableBase,
    vat,
    grandTotal,
  };
};