import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { rateLimit } from "@/lib/ratelimit";

const reply = (body: unknown, status = 200) => vi.fn(async () => new Response(JSON.stringify(body), { status }));

describe("shared rate limit (Upstash)", () => {
  beforeEach(() => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "t");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reads the reply Upstash really sends", async () => {
    vi.stubGlobal("fetch", reply([{ result: 5 }, { result: 1 }]));
    expect(await rateLimit("a", 5, 60)).toEqual({ ok: true, remaining: 0 });
    vi.stubGlobal("fetch", reply([{ result: 6 }, { result: 1 }]));
    expect(await rateLimit("a", 5, 60)).toEqual({ ok: false, remaining: 0 });
  });

  it("sends Redis no address or email", async () => {
    let body = "";
    vi.stubGlobal("fetch", async (_: string, init: RequestInit) => {
      body = String(init.body);
      return new Response(JSON.stringify([{ result: 1 }, { result: 1 }]));
    });
    await rateLimit("login:pair:anna@mall.uz:203.0.113.7", 5, 60);
    expect(body).toMatch(/"rl:[\w-]{43}:\d+"/);
    expect(body).not.toMatch(/anna|203\.0/);
  });

  it("says so in the log and still limits when Redis fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    for (const broken of [reply({ error: "WRONGPASS" }, 401), reply([{ error: "ERR" }]), vi.fn(async () => { throw new Error("down"); })]) {
      vi.stubGlobal("fetch", broken);
      const key = `k${Math.random()}`;
      expect((await rateLimit(key, 1, 60)).ok).toBe(true);
      expect((await rateLimit(key, 1, 60)).ok).toBe(false);
    }
    expect(log).toHaveBeenCalledTimes(6);
  });
});
