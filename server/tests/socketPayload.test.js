import test from 'node:test';
import assert from 'node:assert/strict';
import { toOrderSocketDelta } from '../src/utils/socketPayload.js';

test('serializes essential order identifiers and item counts for socket events', () => {
  const delta = toOrderSocketDelta({
    _id: '65f000111222333444555666',
    tableId: 'tbl_4',
    tableNumber: 'T-04',
    status: 'ready',
    items: [{ name: 'Tea' }, { name: 'Momo' }],
  });

  assert.equal(delta.tableNumber, 'T-04');
  assert.equal(delta.status, 'ready');
  assert.equal(delta.itemCount, 2);
});