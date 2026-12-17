import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBulkMenuRows } from '../src/utils/menuImportValidator.js';

test('accepts unique valid menu rows and reports duplicate category+dish names', () => {
  const result = validateBulkMenuRows([
    { name: 'Cappuccino', category: 'Coffee', price: 220, isVeg: true },
    { name: 'cappuccino', category: 'coffee', price: 220 },
    { name: 'X', category: 'Tea', price: -10 },
  ]);

  assert.equal(result.validRows.length, 1);
  assert.equal(result.errors.length, 2);
});