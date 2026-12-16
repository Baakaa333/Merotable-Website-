import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeDayShift } from '../src/utils/shiftSummary.js';

test('aggregates gross revenue, average ticket, and payment method buckets', () => {
  const summary = summarizeDayShift([
    { total: 1200, discount: 100, tax: 130, paymentMethod: 'Cash' },
    { total: 800, discount: 0, tax: 92, paymentMethod: 'Fonepay' },
    { total: 1000, discount: 50, tax: 115, paymentMethod: 'cash' },
  ]);

  assert.equal(summary.billCount, 3);
  assert.equal(summary.grossRevenue, 3000);
  assert.equal(summary.totalDiscount, 150);
  assert.equal(summary.totalTax, 337);
  assert.equal(summary.averageBill, 1000);
  assert.equal(summary.byPaymentMethod.cash, 2200);
  assert.equal(summary.byPaymentMethod.fonepay, 800);
});