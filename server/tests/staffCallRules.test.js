import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCallType, hasDuplicateActiveCall } from '../src/utils/staffCallRules.js';

test('normalizes supported call types and detects duplicate active table alerts', () => {
  assert.equal(normalizeCallType(' BILL '), 'bill');
  assert.equal(normalizeCallType('unknown'), null);

  const now = Date.parse('2026-12-16T10:00:30Z');
  const active = [
    { tableId: 't1', type: 'water', resolved: false, createdAt: '2026-12-16T10:00:00Z' },
  ];
  assert.equal(hasDuplicateActiveCall(active, { tableId: 't1', type: 'water', nowMs: now }), true);
  assert.equal(hasDuplicateActiveCall(active, { tableId: 't1', type: 'bill', nowMs: now }), false);
});