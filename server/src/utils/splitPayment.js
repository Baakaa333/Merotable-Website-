/**
 * Validates partial/split tender allocations (e.g. Cash + Fonepay) against bill totals.
 */
const toPaisa = (n) => Math.max(0, Math.round(Number(n || 0) * 100));

export const validateSplitTenders = (grandTotal, tenders = []) => {
  if (!Array.isArray(tenders) || tenders.length === 0) {
    return { valid: false, reason: 'At least one payment tender is required.' };
  }

  const targetPaisa = toPaisa(grandTotal);
  let paidPaisa = 0;

  for (const tender of tenders) {
    const method = String(tender?.method || '').trim().toLowerCase();
    const amountPaisa = toPaisa(tender?.amount);
    if (!method || amountPaisa <= 0) {
      return { valid: false, reason: 'Each tender must specify a positive amount and method.' };
    }
    paidPaisa += amountPaisa;
  }

  if (paidPaisa < targetPaisa) {
    return {
      valid: false,
      reason: 'Split tenders do not cover the full bill amount.',
      shortfall: (targetPaisa - paidPaisa) / 100,
    };
  }

  return {
    valid: true,
    changeDue: (paidPaisa - targetPaisa) / 100,
  };
};