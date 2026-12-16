import test from 'node:test';
import assert from 'node:assert/strict';
import { createSlidingRateLimiter } from '../src/utils/rateLimiter.js';

test('enforces maxRequests within windowMs and recovers after window expiry', () => {
  const limiter = createSlidingRateLimiter({ windowMs: 1000, maxRequests: 2 });
  assert.equal(limiter.evaluate('127.0.0.1', 100).allowed, true);
  assert.equal(limiter.evaluate('127.0.0.1', 200).allowed, true);
  assert.equal(limiter.evaluate('127.0.0.1', 300).allowed, false);
  assert.equal(limiter.evaluate('127.0.0.1', 1250).allowed, true);
});