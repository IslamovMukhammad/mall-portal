import { describe, expect, it } from "vitest";
import { cleanCode, contractState, COUPON_CODE, COUPON_FIELDS, couponChangeError, couponSchema, parseSalesCsv, parseSum, shortSum, TENANT_FIELDS, tenantSchema } from "@/lib/admin/commerce";
import { parseForm } from "@/lib/admin/validate";

const form = (o: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) f.set(k, v);
  return f;
};

describe("tenants", () => {
  it("knows when a contract needs attention", () => {
    const at = (end: string | null) => contractState(end, "2026-12-26").state;
    expect([at(null), at("2027-12-01"), at("2027-02-24"), at("2027-02-25"), at("2026-12-26"), at("2026-12-25")]).toEqual(["none", "running", "ending", "running", "ending", "over"]);
  });
  it("checks the contract form", () => {
    const base = { company_name: "Nord MChJ", tier: "gold" };
    expect(parseForm(tenantSchema, form(base), TENANT_FIELDS).data).toMatchObject({ contract_end: null, contact_email: null, tier: "gold" });
    const bad = parseForm(tenantSchema, form({ ...base, tier: "vip", contact_email: "x", contract_start: "2027-01-01", contract_end: "2026-01-01" }), TENANT_FIELDS);
    expect(Object.keys(bad.state!.fields!)).toEqual(expect.arrayContaining(["tier", "contact_email"]));
    expect(parseForm(tenantSchema, form({ ...base, contract_start: "2027-01-01", contract_end: "2026-01-01" }), TENANT_FIELDS).state!.fields).toHaveProperty("contract_end");
  });
});

describe("coupons", () => {
  const good = { store_id: "11111111-1111-4111-8111-111111111111", title: "Sport −15%", percent: "15", starts: "2026-12-26", ends: "2026-12-31", total_limit: "100", is_active: "on" };
  it("accepts whole numbers in range only", () => {
    expect(parseForm(couponSchema, form(good), COUPON_FIELDS).data).toMatchObject({ percent: 15, total_limit: 100, is_active: true });
    expect(parseForm(couponSchema, form({ ...good, ends: "2027-12-31" }), COUPON_FIELDS).state!.fields).toHaveProperty("ends");
    for (const percent of ["0", "91", "15.5", "-5", "1e1", ""]) expect(parseForm(couponSchema, form({ ...good, percent }), COUPON_FIELDS).state!.fields).toHaveProperty("percent");
  });
  it("does not let a promise get worse once people hold codes", () => {
    const before = { title: "C", percent: 15, conditions: null, starts_at: "2026-12-01T19:00:00Z", ends_at: "2026-12-31T19:00:00Z", store_id: "a" };
    const after = { title: "C", percent: 10, conditions: "Faqat dushanba", starts_at: "2026-12-05T19:00:00Z", ends_at: "2026-12-30T19:00:00Z", store_id: "b", total_limit: 3 };
    expect(couponChangeError(before, 0, after, true)).toBeNull();
    expect(Object.keys(couponChangeError(before, 5, after, false)!)).toEqual(["percent", "conditions", "store_id", "starts", "ends", "total_limit"]);
    expect(couponChangeError(before, 5, { ...before, percent: 20, total_limit: 5 }, false)).toBeNull();
    // a tenant may not even improve it: nobody has approved that yet
    expect(Object.keys(couponChangeError(before, 5, { ...before, title: "D", percent: 20, total_limit: 5 }, true)!)).toEqual(["title", "percent"]);
    expect(couponChangeError(before, 5, { ...before, total_limit: 9 }, true)).toBeNull();
  });
  it("reads a code however it is typed", () => {
    expect(cleanCode(" ab2c-d3ef ")).toBe("AB2CD3EF");
    expect(COUPON_CODE.test("AB2CD3EF")).toBe(true);
    expect(COUPON_CODE.test("AB0CD1EF")).toBe(false); // 0 and 1 are never used
  });
});

describe("sales file", () => {
  const units = new Map([["1-01", "s1"], ["3-04", "s2"]]);
  const parse = (t: string) => parseSalesCsv(t, units, "2026-12");
  it("reads what Excel and people produce", () => {
    expect(parse("\uFEFFjoy;oy;summa\r\n1-01;2026-11;125 000 000\r\n\"3-04\";11.2026;90000000\r\n\r\n")).toEqual({
      errors: [],
      rows: [{ store_id: "s1", month: "2026-11-01", amount: 125_000_000 }, { store_id: "s2", month: "2026-11-01", amount: 90_000_000 }],
    });
    expect(parse("1-01,2026-1,5").rows).toEqual([{ store_id: "s1", month: "2026-01-01", amount: 5 }]);
  });
  it("names every mistake with its line", () => {
    const { errors } = parse("joy;oy;summa\n9-99;2026-11;1\n1-01;2026-13;1\n1-01;2027-01;1\n1-01;2026-10;-5\n1-01;2026-09;1\n1-01;2026-09;2");
    expect(errors.map((e) => e.split(":")[0])).toEqual(["2-qator", "3-qator", "4-qator", "5-qator", "7-qator"]);
    expect(parse("").errors).toHaveLength(1);
    expect(parse("1-01,2026-11,125,000,000")).toMatchObject({ rows: [], errors: [expect.stringContaining("ajratgichsiz")] });
  });
  it("reads and shortens sums", () => {
    expect([parseSum("1 250 000 so'm"), parseSum("12.5"), parseSum("9999999999999")]).toEqual([1_250_000, null, null]);
    expect([shortSum(1_250_000_000), shortSum(420_000_000), shortSum(5000)]).toEqual(["1,25 mlrd", "420 mln", "5 000"]);
  });
});
