import { describe, expect, it } from "vitest";
import { assertPublishable } from "@/lib/supabase/public";

const jwt = (payload: object) => `xx.${btoa(JSON.stringify(payload))}.yy`;

describe("assertPublishable", () => {
  it("accepts a publishable key and a legacy anon JWT", () => {
    expect(() => assertPublishable("sb_publishable_abc123")).not.toThrow();
    expect(() => assertPublishable(jwt({ role: "anon" }))).not.toThrow();
  });

  it("refuses a secret key in a public variable", () => {
    expect(() => assertPublishable("sb_secret_abc123")).toThrow(/SECRET/);
    expect(() => assertPublishable(jwt({ role: "service_role" }))).toThrow(/SECRET/);
  });
});
