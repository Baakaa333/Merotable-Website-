import test from 'node:test';
import assert from 'node:assert/strict';
import { computeBillTotals } from '../src/utils/billMath.js';

test('computeBillTotals excludes cancelled items and applies discount + 13% VAT', () => {
  const summary = computeBillTotals(
    [
      { quantity: 2, price: 250 },
      { quantity: 1, price: 300, status: 'cancelled' },
      { quantity: 1, price: 500 },
    ],
    { discountAmount: 100, vatPercent: 13 }
  );

  assert.equal(summary.subtotal, 1000);
  assert.equal(summary.discount, 100);
  assert.equal(summary.taxableBase, 900);
  assert.equal(summary.vat, 117);
  assert.equal(summary.grandTotal, 1017);
});