import "server-only";
import { createHmac } from "node:crypto";

/**
 * Fixed-window rate limit. Uses Upstash Redis when it is configured (shared by
 * all server instances); until then falls back to a per-instance in-memory
 * counter, which is weaker but still stops a single noisy client.
 */
type Result = { ok: boolean; remaining: number };

const memory = new Map<string, { count: number; resetAt: number }>();
const MAX_KEYS = 10_000;

/**
 * Keep memory bounded without resetting live counters: drop expired windows
 * first, then the oldest keys (a Map keeps insertion order). Clearing the whole
 * map would let anyone reset every limit by flooding it with new keys.
 */
function evict(now: number) {
  for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
  for (const k of memory.keys()) {
    if (memory.size <= MAX_KEYS) break;
    memory.delete(k);
  }
}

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
    memory.delete(key);
    memory.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    if (memory.size > MAX_KEYS) evict(now);
    return { ok: true, remaining: limit - 1 };
  }
  entry.count += 1;
  return { ok: entry.count <= limit, remaining: Math.max(0, limit - entry.count) };
}

async function redisLimit(url: string, token: string, key: string, limit: number, windowSec: number): Promise<Result | null> {
  // Keys hold IP addresses, emails and chat ids. Redis gets only a keyed hash of them.
  const hidden = createHmac("sha256", token).update(key).digest("base64url");
  const bucket = `rl:${hidden}:${Math.floor(Date.now() / (windowSec * 1000))}`;
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([["INCR", bucket], ["EXPIRE", bucket, String(windowSec)]]),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    // Upstash answers [{ "result": 7 }, { "result": 1 }], or { "error": "…" } entries.
    const reply = (await res.json()) as { result?: unknown }[];
    const count = reply?.[0]?.result;
    if (typeof count !== "number") throw new Error(`unexpected reply, HTTP ${res.status}`);
    return { ok: count <= limit, remaining: Math.max(0, limit - count) };
  } catch (e) {
    // Never silently: a broken shared limit looks exactly like a working one from outside.
    console.error("shared rate limit failed, using this server's own counter:", e instanceof Error ? e.message : e);
    return null;
  }
}
