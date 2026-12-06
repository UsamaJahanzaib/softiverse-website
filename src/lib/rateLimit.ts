interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const WINDOW_SECONDS = 10 * 60; // 10 minutes
const WINDOW_MS = WINDOW_SECONDS * 1000;
const MAX_REQUESTS = 5;

const localStore = new Map<string, RateLimitEntry>();

/**
 * Distributed rate limiter using Upstash Redis REST API when configured
 * (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN).
 * Falls back to a per-instance in-memory Map for local development only.
 * Note: In-memory fallback does NOT protect across distributed serverless instances.
 */
export async function checkRateLimit(identifier: string): Promise<{
  allowed: boolean;
  retryAfterSeconds: number;
}> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const key = `softiverse:rl:contact:${identifier}`;
      const response = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, WINDOW_SECONDS, "NX"],
          ["TTL", key],
        ]),
        cache: "no-store",
      });

      if (response.ok) {
        const results = (await response.json()) as Array<{ result?: number }>;
        const count = Number(results?.[0]?.result ?? 1);
        const ttl = Number(results?.[2]?.result ?? WINDOW_SECONDS);

        if (count > MAX_REQUESTS) {
          return {
            allowed: false,
            retryAfterSeconds: ttl > 0 ? ttl : WINDOW_SECONDS,
          };
        }
        return { allowed: true, retryAfterSeconds: 0 };
      }
    } catch {
      // If Redis is temporarily unreachable, fall through to local limiter
    }
  }

  const now = Date.now();
  const existing = localStore.get(identifier);

  if (!existing || now > existing.resetAt) {
    localStore.set(identifier, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
