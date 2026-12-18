import test from 'node:test';
import assert from 'node:assert/strict';
import { isTableSessionExpired } from '../src/utils/sessionExpiry.js';

test('marks sessions older than maxIdleMs as expired and keeps active ones alive', () => {
  const now = Date.parse('2026-12-18T12:00:00Z');
  assert.equal(isTableSessionExpired('2026-12-18T11:30:00Z', { nowMs: now }), false);
  assert.equal(isTableSessionExpired('2026-12-18T08:00:00Z', { nowMs: now }), true);
});