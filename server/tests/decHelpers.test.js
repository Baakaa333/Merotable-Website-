import assert from 'node:assert/strict';
import { sanitizeCsvCell } from '../src/utils/csvSanitizer.js';
import { doWindowsOverlap } from '../src/utils/reservationWindow.js';
import { parsePagination } from '../src/utils/pagination.js';

assert.equal(sanitizeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
assert.equal(sanitizeCsvCell('Momo, Steam'), '"Momo, Steam"');
assert.equal(doWindowsOverlap(100, 200, 200, 300), false);
assert.equal(doWindowsOverlap(100, 220, 200, 300), true);
assert.deepEqual(parsePagination({ page: '2', limit: '500' }), { page: 2, limit: 100, skip: 100 });
assert.deepEqual(parsePagination({ page: '-1', limit: '0' }), { page: 1, limit: 20, skip: 0 });

console.log('decHelpers.test: all assertions passed');