import "server-only";

/**
 * Fixed-window rate limit. Uses Upstash Redis when it is configured (shared by
 * all server instances); until then falls back to a per-instance in-memory
 * counter, which is weaker but still stops a single noisy client.
 */
type Result = { ok: boolean; remaining: number };

const memory = new Map<string, { count: number; resetAt: number }>();

export async function rateLimit(key: string, limit: number, windowSec: number): Promise<Result> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const remote = await redisLimit(url, token, key, limit, windowSec);
    if (remote) return remote;
  }
  return memoryLimit(key, limit, windowSec);
}

/** Per-instance counter: used when Redis is not configured or does not answer, so a limit never silently disappears. */
function memoryLimit(key: string, limit: number, windowSec: number): Result {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    if (memory.size > 10_000) memory.clear(); // keep memory bounded
    return { ok: true, remaining: limit - 1 };
  }
  entry.count += 1;
  return { ok: entry.count <= limit, remaining: Math.max(0, limit - entry.count) };
}

async function redisLimit(url: string, token: string, key: string, limit: number, windowSec: number): Promise<Result | null> {
  const bucket = `rl:${key}:${Math.floor(Date.now() / (windowSec * 1000))}`;
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([["INCR", bucket], ["EXPIRE", bucket, String(windowSec)]]),
      cache: "no-store",
    });
    const [[, count]] = (await res.json()) as [[unknown, number], unknown];
    return { ok: count <= limit, remaining: Math.max(0, limit - count) };
  } catch {
    return null; // Redis unreachable: fall back to the in-memory counter
  }
}
