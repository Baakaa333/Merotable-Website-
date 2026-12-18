import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluatePasswordStrength } from '../src/utils/passwordStrength.js';

test('rejects short or digits-only passwords and accepts mixed 8+ char passwords', () => {
  assert.equal(evaluatePasswordStrength('short1').strong, false);
  assert.equal(evaluatePasswordStrength('123456789').strong, false);
  assert.equal(evaluatePasswordStrength('MeroTable2026').strong, true);
});