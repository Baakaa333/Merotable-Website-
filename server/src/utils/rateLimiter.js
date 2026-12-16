/**
 * Zero-dependency sliding-window rate limiter for public auth and QR endpoints.
 */
export const createSlidingRateLimiter = ({
  windowMs = 60_000,
  maxRequests = 30,
  message = 'Too many requests, please try again shortly.',
} = {}) => {
  const hits = new Map();

  const evaluate = (clientKey, nowMs = Date.now()) => {
    const cutoff = nowMs - windowMs;
    const recent = (hits.get(clientKey) || []).filter((ts) => ts > cutoff);
    if (recent.length >= maxRequests) {
      hits.set(clientKey, recent);
      return { allowed: false, remaining: 0 };
    }
    recent.push(nowMs);
    hits.set(clientKey, recent);
    return { allowed: true, remaining: Math.max(0, maxRequests - recent.length) };
  };

  const middleware = (req, res, next) => {
    const key = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const result = evaluate(String(key));
    res.setHeader('X-RateLimit-Remaining', String(result.remaining));
    if (!result.allowed) {
      return res.status(429).json({ error: message });
    }
    return next();
  };

  middleware.evaluate = evaluate;
  return middleware;
};