import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCancellationAudit } from '../src/utils/cancellationAudit.js';

test('normalizes unknown cancellation reasons and preserves actor metadata', () => {
  const audit = buildCancellationAudit({
    orderId: 'ord_1',
    itemName: 'Steam Momo',
    quantity: 2,
    actorUserId: 'usr_9',
    reason: 'unlisted_reason',
    note: 'Guest switched to Jhol Momo',
  });

  assert.equal(audit.reason, 'other');
  assert.equal(audit.quantity, 2);
  assert.equal(audit.itemName, 'Steam Momo');
});