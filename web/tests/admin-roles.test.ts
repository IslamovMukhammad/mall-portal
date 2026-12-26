import { describe, expect, it } from "vitest";
import { can, isRole, navFor, visibleStoreIds, type Action, type Admin } from "@/lib/admin/roles";

const admin = (role: Admin["role"], storeId: string | null = null): Admin => ({ userId: "u", email: "a@b.c", role, storeId });
const superadmin = admin("superadmin");
const content = admin("content");
const analyst = admin("analyst");
const tenant = admin("tenant", "store-1");

describe("can", () => {
  it("lets a superadmin do everything", () => {
    const all: Action[] = ["store:delete", "promo:delete", "analytics:export", "audit:view", "admins:manage"];
    for (const a of all) expect(can(superadmin, a)).toBe(true);
  });

  it("keeps the analyst read-only on reports", () => {
    expect(can(analyst, "analytics:view")).toBe(true);
    expect(can(analyst, "analytics:export")).toBe(true);
    expect(can(analyst, "store:edit", { storeId: "store-1" })).toBe(false);
    expect(can(analyst, "promos:list")).toBe(false);
  });

  it("lets a content manager edit content but not manage admins or export", () => {
    expect(can(content, "store:create")).toBe(true);
    expect(can(content, "promo:delete")).toBe(true);
    expect(can(content, "store:delete")).toBe(false);
    expect(can(content, "admins:manage")).toBe(false);
    expect(can(content, "analytics:export")).toBe(false);
  });

  it("limits a tenant to its own store", () => {
    expect(can(tenant, "store:edit", { storeId: "store-1" })).toBe(true);
    expect(can(tenant, "store:edit", { storeId: "store-2" })).toBe(false);
    expect(can(tenant, "promo:create", { storeId: "store-2" })).toBe(false);
    expect(can(tenant, "store:edit")).toBe(false); // no target, no permission
    expect(can(tenant, "store:create")).toBe(false);
    expect(can(tenant, "store:delete", { storeId: "store-1" })).toBe(false);
    expect(can(tenant, "analytics:view")).toBe(false);
  });

  it("keeps contracts and sales away from tenants and content managers", () => {
    for (const a of ["tenants:view", "tenants:edit", "sales:view", "sales:edit"] as const) {
      expect(can(tenant, a)).toBe(false);
      expect(can(content, a)).toBe(false);
    }
    expect([can(analyst, "sales:view"), can(analyst, "sales:edit"), can(analyst, "tenants:view")]).toEqual([true, false, false]);
    expect(can(tenant, "coupon:edit", { storeId: "store-2" })).toBe(false);
    expect(can(tenant, "coupon:redeem")).toBe(true); // the database limits it to its own store's codes
  });

  it("refuses a tenant that has no store attached", () => {
    expect(can(admin("tenant", null), "store:edit", { storeId: "store-1" })).toBe(false);
  });
});

describe("visibleStoreIds and navFor", () => {
  const ids = ["store-1", "store-2", "store-3"];
  it("shows a tenant only its store, and nobody's store to an analyst", () => {
    expect(visibleStoreIds(tenant, ids)).toEqual(["store-1"]);
    expect(visibleStoreIds(admin("tenant", "gone"), ids)).toEqual([]);
    expect(visibleStoreIds(content, ids)).toEqual(ids);
    expect(visibleStoreIds(analyst, ids)).toEqual([]);
  });

  it("builds each menu from the same rules", () => {
    expect(navFor(analyst).map((i) => i.href)).toEqual(["/admin", "/admin/sales", "/admin/wifi", "/admin/analytics"]);
    expect(navFor(tenant).map((i) => i.label)).toContain("Mening do'konim");
    expect(navFor(superadmin).map((i) => i.href)).toContain("/admin/audit");
    expect(navFor(content).map((i) => i.href)).not.toContain("/admin/audit");
  });

  it("recognises only the four roles", () => {
    expect(isRole("tenant")).toBe(true);
    expect(isRole("owner")).toBe(false);
    expect(isRole(undefined)).toBe(false);
  });
});
