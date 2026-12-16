/**
 * Aggregates settled bills and cancelled orders when closing an operational day shift.
 */
const round2 = (n) => Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;

export const summarizeDayShift = (settledBills = []) => {
  const byPaymentMethod = {};
  let grossRevenue = 0;
  let totalDiscount = 0;
  let totalTax = 0;

  for (const bill of settledBills) {
    const total = Math.max(0, Number(bill?.total ?? bill?.grandTotal ?? 0));
    const discount = Math.max(0, Number(bill?.discount ?? 0));
    const tax = Math.max(0, Number(bill?.tax ?? bill?.vat ?? 0));
    const method = String(bill?.paymentMethod || 'cash').trim().toLowerCase();

    grossRevenue += total;
    totalDiscount += discount;
    totalTax += tax;
    byPaymentMethod[method] = round2((byPaymentMethod[method] || 0) + total);
  }

  const billCount = settledBills.length;
  return {
    billCount,
    grossRevenue: round2(grossRevenue),
    totalDiscount: round2(totalDiscount),
    totalTax: round2(totalTax),
    averageBill: billCount === 0 ? 0 : round2(grossRevenue / billCount),
    byPaymentMethod,
  };
};