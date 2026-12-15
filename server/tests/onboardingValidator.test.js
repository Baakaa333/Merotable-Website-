import test from 'node:test';
import assert from 'node:assert/strict';
import { validateOnboardingLead } from '../src/utils/onboardingValidator.js';

test('normalizes valid onboarding leads and rejects malformed emails', () => {
  const good = validateOnboardingLead({
    restaurantName: 'Thamel Momo House',
    contactName: 'Prajwal',
    email: 'Owner@MomoHouse.com.np ',
    phone: '+977 9841000000',
  });
  assert.equal(good.ok, true);
  assert.equal(good.sanitized.email, 'owner@momohouse.com.np');

  const bad = validateOnboardingLead({
    restaurantName: 'A',
    contactName: 'Prajwal',
    email: 'invalid',
    phone: '123',
  });
  assert.equal(bad.ok, false);
});