import test from 'node:test';
import assert from 'node:assert/strict';
import { validateImageDataUri } from '../src/utils/mediaGuard.js';

test('accepts small PNG data URIs and rejects SVG or oversized payloads', () => {
  const tinyPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
  assert.equal(validateImageDataUri(tinyPng).valid, true);

  const svg = 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=';
  assert.equal(validateImageDataUri(svg).valid, false);
  assert.equal(validateImageDataUri(tinyPng, 10).valid, false);
});