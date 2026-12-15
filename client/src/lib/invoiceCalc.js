/**
 * Client-side invoice line-item, discount, and VAT preview helpers.
 */
const roundCurrency = (n) => Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;

export const calculateInvoicePreview = (
  lines = [],
  { discountPercent = 0, taxPercent = 13 } = {}
) => {
  const subtotal = roundCurrency(
    lines.reduce((acc, line) => {
      if (line?.cancelled) return acc;
      const qty = Math.max(0, Number(line?.qty ?? line?.quantity ?? 0));
      const rate = Math.max(0, Number(line?.price ?? line?.rate ?? 0));
      return acc + qty * rate;
    }, 0)
  );

  const clampedDiscPct = Math.min(100, Math.max(0, Number(discountPercent || 0)));
  const discountAmount = roundCurrency(subtotal * (clampedDiscPct / 100));
  const taxable = roundCurrency(Math.max(0, subtotal - discountAmount));
  const safeTaxPct = Math.max(0, Number(taxPercent || 0));
  const taxAmount = roundCurrency(taxable * (safeTaxPct / 100));
  const total = roundCurrency(taxable + taxAmount);

  return {
    subtotal,
    discountPercent: clampedDiscPct,
    discountAmount,
    taxable,
    taxPercent: safeTaxPct,
    taxAmount,
    total,
  };
};