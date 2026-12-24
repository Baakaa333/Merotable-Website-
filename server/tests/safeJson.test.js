import assert from 'node:assert/strict';
import { safeJsonParse } from '../src/utils/safeJson.js';

assert.deepEqual(safeJsonParse('{"ok":true}'), { ok: true });
assert.equal(safeJsonParse('{broken', null), null);
assert.deepEqual(safeJsonParse(undefined, []), []);

console.log('safeJson.test: all assertions passed');