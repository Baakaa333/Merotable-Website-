import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSplitTenders } from '../src/utils/splitPayment.js';

test('accepts combined cash + fonepay tenders and computes change or shortfall', () => {
  const ok = validateSplitTenders(1250, [
    { method: 'fonepay', amount: 1000 },
    { method: 'cash', amount: 300 },
  ]);
  assert.equal(ok.valid, true);
  assert.equal(ok.changeDue, 50);

  const short = validateSplitTenders(1250, [{ method: 'cash', amount: 900 }]);
  assert.equal(short.valid, false);
  assert.equal(short.shortfall, 350);
});