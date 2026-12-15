import test from 'node:test';
import assert from 'node:assert/strict';
import { canAdvanceOrderStatus } from '../src/utils/orderStatusMachine.js';

test('permits forward kitchen progression and blocks reverting served orders', () => {
  assert.equal(canAdvanceOrderStatus('placed', 'preparing'), true);
  assert.equal(canAdvanceOrderStatus('preparing', 'ready'), true);
  assert.equal(canAdvanceOrderStatus('ready', 'served'), true);
  assert.equal(canAdvanceOrderStatus('served', 'cancelled'), false);
  assert.equal(canAdvanceOrderStatus('cancelled', 'preparing'), false);
});