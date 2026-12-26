/**
 * Admin roles and what each may do. Pure functions: the server checks every
 * page and every action with `can()` after verifying the session (lib/admin/auth.ts),
 * and tests/admin-roles.test.ts pins the whole matrix.
 */
export const ROLES = ["superadmin", "content", "tenant", "analyst"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABEL: Record<Role, string> = {
  superadmin: "Superadmin",
  content: "Kontent-menejer",
  tenant: "Ijarachi",
  analyst: "Analitik",
};

export type Admin = { userId: string; email: string; role: Role; storeId: string | null };

export type Action =
  | "dashboard:view"
  | "stores:list"
  | "store:create"
  | "store:edit"
  | "store:delete"
  | "promos:list"
  | "promo:create"
  | "promo:edit"
  | "promo:delete"
  | "analytics:view"
  | "analytics:export"
  | "coupons:list"
  | "coupon:edit"
  | "coupon:redeem"
  | "tenants:view"
  | "tenants:edit"
  | "sales:view"
  | "sales:edit"
  | "wifi:view"
  | "audit:view"
  | "admins:manage";

const ALLOWED: Record<Role, ReadonlySet<Action>> = {
  superadmin: new Set<Action>([
    "dashboard:view", "stores:list", "store:create", "store:edit", "store:delete",
    "promos:list", "promo:create", "promo:edit", "promo:delete",
    "coupons:list", "coupon:edit", "coupon:redeem", "tenants:view", "tenants:edit", "sales:view", "sales:edit",
    "wifi:view", "analytics:view", "analytics:export", "audit:view", "admins:manage",
  ]),
  // No store:delete: deleting a store also erases its contract and sales history. Staff mark it "vacant".
  content: new Set<Action>([
    "dashboard:view", "stores:list", "store:create", "store:edit",
    "promos:list", "promo:create", "promo:edit", "promo:delete",
    "coupons:list", "coupon:edit", "coupon:redeem",
    "analytics:view",
  ]),
  // A tenant works only on its own store (checked against `target.storeId` below).
  tenant: new Set<Action>(["dashboard:view", "stores:list", "store:edit", "promos:list", "promo:create", "promo:edit", "promo:delete", "coupons:list", "coupon:edit", "coupon:redeem"]),
  // Contracts are the superadmin's business; sales figures are also the analyst's (OPEN_QUESTIONS #18).
  analyst: new Set<Action>(["dashboard:view", "analytics:view", "analytics:export", "sales:view", "wifi:view"]),
};

const STORE_SCOPED: ReadonlySet<Action> = new Set<Action>(["store:edit", "promo:create", "promo:edit", "promo:delete", "coupon:edit"]);

/**
 * May this admin do this? For a tenant, actions on one store need `target.storeId`
 * and it must be the tenant's own store; a missing target means "no".
 */
export function can(admin: Admin, action: Action, target?: { storeId?: string | null }): boolean {
  if (!ALLOWED[admin.role]?.has(action)) return false;
  if (admin.role === "tenant" && STORE_SCOPED.has(action)) {
    return Boolean(admin.storeId && target?.storeId && target.storeId === admin.storeId);
  }
  return true;
}

/** Only these rows from the stores list may be shown to this admin. */
export function visibleStoreIds(admin: Admin, all: string[]): string[] {
  if (admin.role === "tenant") return admin.storeId && all.includes(admin.storeId) ? [admin.storeId] : [];
  return can(admin, "stores:list") ? all : [];
}

export type NavItem = { href: string; label: string };

/** The side menu, built from the same rules, so nobody sees a link they cannot open. */
export function navFor(admin: Admin): NavItem[] {
  const items: [Action, NavItem][] = [
    ["dashboard:view", { href: "/admin", label: "Bosh panel" }],
    ["stores:list", { href: "/admin/stores", label: admin.role === "tenant" ? "Mening do'konim" : "Do'konlar" }],
    ["promos:list", { href: "/admin/promotions", label: "Aksiyalar" }],
    ["coupons:list", { href: "/admin/coupons", label: "Kuponlar" }],
    ["tenants:view", { href: "/admin/tenants", label: "Ijarachilar" }],
    ["sales:view", { href: "/admin/sales", label: "Savdo" }],
    ["wifi:view", { href: "/admin/wifi", label: "Wi-Fi" }],
    ["analytics:view", { href: "/admin/analytics", label: "Analitika" }],
    ["audit:view", { href: "/admin/audit", label: "O'zgarishlar jurnali" }],
  ];
  return items.filter(([action]) => ALLOWED[admin.role].has(action)).map(([, item]) => item);
}

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}
