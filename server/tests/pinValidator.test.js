import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidOperationalPin, isWeakOperationalPin } from '../src/utils/pinValidator.js';

test('validates 4-to-6 digit PINs and flags trivial repeated sequences', () => {
  assert.equal(isValidOperationalPin('4829'), true);
  assert.equal(isValidOperationalPin('12ab'), false);
  assert.equal(isWeakOperationalPin('1234'), true);
  assert.equal(isWeakOperationalPin('77777'), true);
  assert.equal(isWeakOperationalPin('4829'), false);
});