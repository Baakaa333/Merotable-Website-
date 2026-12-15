/**
 * Converts settled table bill history records into a downloadable CSV string.
 */
const escapeCell = (val) => {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const buildBillHistoryCsv = (bills = []) => {
  const headers = [
    'Bill ID',
    'Table',
    'Settled At',
    'Payment Method',
    'Subtotal',
    'Discount',
    'Tax',
    'Total',
  ];

  const rows = bills.map((bill) => [
    escapeCell(bill._id ?? bill.id ?? ''),
    escapeCell(bill.tableName ?? bill.tableNumber ?? ''),
    escapeCell(bill.settledAt ?? bill.createdAt ?? ''),
    escapeCell(bill.paymentMethod ?? 'cash'),
    Number(bill.subtotal || 0).toFixed(2),
    Number(bill.discount || 0).toFixed(2),
    Number(bill.tax || 0).toFixed(2),
    Number(bill.total || 0).toFixed(2),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
};