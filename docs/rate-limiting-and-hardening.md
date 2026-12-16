# API Rate Limiting & Input Hardening

## Sliding-Window Rate Limiter

`createSlidingRateLimiter` (`server/src/utils/rateLimiter.js`) protects public endpoints against automated abuse without external cache dependencies:

- Sets `X-RateLimit-Remaining` response headers on every evaluated request.
- Responds with HTTP `429 Too Many Requests` once a client IP exceeds `maxRequests` inside `windowMs`.

## Sanitized Control Panel Updates

`sanitizeSiteConfigUpdate` strips embedded HTML tags from hero headlines, normalizes support emails to lowercase, and restricts WhatsApp numbers to digits and `+` before persisting updates to `SiteConfig`.