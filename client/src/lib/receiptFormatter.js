/**
 * Builds an aligned 42-column plain-text thermal receipt preview for 80mm POS printers.
 */
const WIDTH = 42;

const padLine = (left, right) => {
  const l = String(left || '');
  const r = String(right || '');
  const spaces = Math.max(1, WIDTH - l.length - r.length);
  return `${l}${' '.repeat(spaces)}${r}`;
};

export const formatThermalReceipt = ({
  restaurantName = 'MeroTable Restaurant',
  tableLabel = 'Table 1',
  receiptNo = 'MT-0001',
  items = [],
  subtotal = 0,
  discount = 0,
  tax = 0,
  total = 0,
  currency = 'NPR',
} = {}) => {
  const divider = '-'.repeat(WIDTH);
  const lines = [
    restaurantName.toUpperCase(),
    padLine(tableLabel, `#${receiptNo}`),
    divider,
  ];

  for (const item of items) {
    if (item?.cancelled) continue;
    const qty = Number(item?.quantity ?? item?.qty ?? 1);
    const amount = (qty * Number(item?.price ?? 0)).toFixed(2);
    lines.push(padLine(`${qty}x ${String(item?.name || '').slice(0, 26)}`, amount));
  }

  lines.push(divider);
  lines.push(padLine('Subtotal', `${currency} ${Number(subtotal).toFixed(2)}`));
  if (Number(discount) > 0) {
    lines.push(padLine('Discount', `-${currency} ${Number(discount).toFixed(2)}`));
  }
  if (Number(tax) > 0) {
    lines.push(padLine('VAT', `${currency} ${Number(tax).toFixed(2)}`));
  }
  lines.push(divider);
  lines.push(padLine('TOTAL', `${currency} ${Number(total).toFixed(2)}`));
  lines.push(divider);
  return lines.join('\n');
};