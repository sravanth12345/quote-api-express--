// rateLimiter.js
const { getClientIp } = require('./ipUtils');

class TokenBucketStore {
  constructor({ capacity = 5, refillAmount = 5, refillIntervalMs = 60_000 } = {}) {
    this.capacity = capacity;
    this.refillAmount = refillAmount;
    this.refillIntervalMs = refillIntervalMs;
    this.refillRate = this.refillAmount / this.refillIntervalMs;
    this.store = new Map();
  }
  _refillBucket(bucket, now) {
    const deltaMs = now - bucket.last;
    if (deltaMs > 0) {
      const tokensToAdd = deltaMs * this.refillRate;
      bucket.tokens = Math.min(this.capacity, bucket.tokens + tokensToAdd);
      bucket.last = now;
    }
  }
  tryConsume(key) {
    const now = Date.now();
    let bucket = this.store.get(key);
    if (!bucket) {
      bucket = { tokens: this.capacity, last: now };
      this.store.set(key, bucket);
    } else {
      this._refillBucket(bucket, now);
    }
    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      return { ok: true, remaining: bucket.tokens };
    } else {
      const tokensNeeded = 1 - bucket.tokens;
      const msToWait = Math.ceil(tokensNeeded / this.refillRate);
      return { ok: false, retryAfterMs: msToWait };
    }
  }
}

function createRateLimiterMiddleware(opts = {}) {
  const store = new TokenBucketStore(opts);
  return function rateLimiterMiddleware(req, res, next) {
    const ip = getClientIp(req);
    const result = store.tryConsume(ip);
    if (result.ok) return next();
    const retrySeconds = Math.ceil(result.retryAfterMs / 1000);
    res.set('Retry-After', String(retrySeconds));
    res.status(429).json({ error: `Rate limit exceeded. Try again in ${retrySeconds} seconds.` });
  };
}

module.exports = { TokenBucketStore, createRateLimiterMiddleware };
