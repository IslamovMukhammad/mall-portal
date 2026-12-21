import { describe, expect, it } from "vitest";
import { nextChoice, resolveTheme } from "@/lib/theme";

describe("theme choice", () => {
  it("cycles auto → light → dark → auto", () => {
    expect(nextChoice("auto")).toBe("light");
    expect(nextChoice("light")).toBe("dark");
    expect(nextChoice("dark")).toBe("auto");
  });
  it("auto follows the device; explicit choices win", () => {
    expect(resolveTheme("auto", true)).toBe("dark");
    expect(resolveTheme("auto", false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});
