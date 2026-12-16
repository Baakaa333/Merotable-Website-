# Server Automated Unit Tests

Server domain utilities include zero-dependency unit tests powered by Node's built-in `node:test` and `node:assert/strict` modules under `server/tests/`:

- `billMath.test.js` — Subtotal, discount clamping, service charge, and 13% VAT calculations.
- `pinValidator.test.js` — 4-to-6 digit Start/End Day PIN validation and weak PIN detection.
- `orderStatusMachine.test.js` — Kitchen order lifecycle transition rules.
- `mediaGuard.test.js` — Base64 dish photo MIME whitelist and 2 MB cap.
- `onboardingValidator.test.js` — Public restaurant onboarding lead sanitization.
- `shiftSummary.test.js` — End-Day revenue and payment method aggregation.
- `staffCallRules.test.js` — Diner Call-Staff alert normalization and cooldown deduplication.
- `rateLimiter.test.js` & `qrUrlBuilder.test.js` & `siteConfigValidator.test.js`.

## Running Server Tests

```bash
cd server
node --test tests/*.test.js
```