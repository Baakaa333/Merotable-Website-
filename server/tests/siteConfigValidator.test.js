import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeSiteConfigUpdate } from '../src/utils/siteConfigValidator.js';

test('strips HTML tags from hero copy and normalizes support contact fields', () => {
  const cleaned = sanitizeSiteConfigUpdate({
    heroHeadline: '<b>Smart QR Billing</b>',
    supportEmail: ' Support@MeroTable.com ',
    whatsappNumber: '+977-9841-223344',
  });

  assert.equal(cleaned.heroHeadline, 'Smart QR Billing');
  assert.equal(cleaned.supportEmail, 'support@merotable.com');
  assert.equal(cleaned.whatsappNumber, '+9779841223344');
});