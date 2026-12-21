import { describe, expect, it } from "vitest";
import { secretMatches } from "@/lib/secret";

describe("secretMatches", () => {
  it("accepts the exact secret", () => {
    expect(secretMatches("s3cret-value", "s3cret-value")).toBe(true);
  });
  it("rejects a wrong, empty or missing secret", () => {
    expect(secretMatches("s3cret-valuE", "s3cret-value")).toBe(false);
    expect(secretMatches("", "s3cret-value")).toBe(false);
    expect(secretMatches(null, "s3cret-value")).toBe(false);
  });
  it("works when the lengths differ (no exception from timingSafeEqual)", () => {
    expect(secretMatches("short", "a-much-longer-secret")).toBe(false);
  });
});
