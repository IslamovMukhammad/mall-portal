import { describe, expect, it } from "vitest";
import { eventSchema } from "@/lib/events";

describe("eventSchema", () => {
  it("accepts a search event and defaults the source to web", () => {
    const r = eventSchema.parse({ type: "search", query: "nord", results_count: 1 });
    expect(r.source).toBe("web");
  });

  it("rejects unknown event types", () => {
    expect(eventSchema.safeParse({ type: "purchase" }).success).toBe(false);
  });

  it("rejects extra fields so nobody can smuggle personal data in", () => {
    expect(eventSchema.safeParse({ type: "search", phone: "+998901234567" }).success).toBe(false);
  });

  it("rejects a store_id that is not a UUID", () => {
    expect(eventSchema.safeParse({ type: "store_view", store_id: "1; drop table" }).success).toBe(false);
  });

  it("limits the query length", () => {
    expect(eventSchema.safeParse({ type: "search", query: "x".repeat(101) }).success).toBe(false);
  });
});
