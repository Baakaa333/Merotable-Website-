import fs from 'node:fs';
import path from 'node:path';

const expectedPaths = [
  'client/package.json',
  'server/package.json',
  'server/src/utils/billMath.js',
  'server/src/utils/shiftSummary.js',
  'server/src/utils/rateLimiter.js',
  'client/src/lib/invoiceCalc.js',
  'client/src/lib/receiptFormatter.js',
];

const missing = expectedPaths.filter((rel) => !fs.existsSync(path.resolve(process.cwd(), rel)));

if (missing.length > 0) {
  console.error('Missing expected workspace files:', missing);
  process.exit(1);
}

console.log(`MeroTable workspace check passed (${expectedPaths.length} modules verified).`);