import { describe, expect, it } from "vitest";
import { siteUrl } from "@/lib/site-url";

describe("siteUrl", () => {
  it("accepts a full https address", () => {
    expect(siteUrl("https://mall-portal-two.vercel.app").host).toBe("mall-portal-two.vercel.app");
  });

  it("explains the fix when the protocol is missing", () => {
    expect(() => siteUrl("mall-portal-two.vercel.app")).toThrow(/must start with https:\/\//);
  });
});
