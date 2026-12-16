import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDinerQrLink } from '../src/utils/qrUrlBuilder.js';

test('normalizes trailing slashes and restaurant slugs when building QR links', () => {
  const url = buildDinerQrLink({
    clientOrigin: 'https://merotable.app///',
    restaurantSlug: 'Himalayan Java Cafe',
    tableToken: 'a1b2c3d4e5f6',
  });
  assert.equal(url, 'https://merotable.app/menu/himalayan-java-cafe/a1b2c3d4e5f6');
  assert.throws(() =>
    buildDinerQrLink({ clientOrigin: '', restaurantSlug: 'cafe', tableToken: 'short' })
  );
});