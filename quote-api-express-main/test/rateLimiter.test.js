// test/rateLimiter.test.js
const { TokenBucketStore } = require('../rateLimiter');

describe('TokenBucketStore', () => {
  let now;
  beforeEach(() => {
    now = 1_000_000;
    jest.spyOn(Date, 'now').mockImplementation(() => now);
  });
  afterEach(() => {
    Date.now.mockRestore();
  });

  test('allows up to capacity then blocks, then refills', () => {
    const store = new TokenBucketStore({ capacity: 2, refillAmount: 2, refillIntervalMs: 1000 });
    const ip = '1.2.3.4';
    expect(store.tryConsume(ip).ok).toBe(true);
    expect(store.tryConsume(ip).ok).toBe(true);
    expect(store.tryConsume(ip).ok).toBe(false);
    now += 1000;
    expect(store.tryConsume(ip).ok).toBe(true);
  });

  test('computes retryAfterMs correctly', () => {
    const store = new TokenBucketStore({ capacity: 1, refillAmount: 1, refillIntervalMs: 2000 });
    const ip = '9.9.9.9';
    expect(store.tryConsume(ip).ok).toBe(true);
    const result = store.tryConsume(ip);
    expect(result.ok).toBe(false);
    expect(result.retryAfterMs).toBeGreaterThanOrEqual(1);
    expect(result.retryAfterMs).toBeLessThanOrEqual(2000);
  });
});
