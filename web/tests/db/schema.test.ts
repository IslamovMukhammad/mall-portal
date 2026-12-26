import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { as, freshDb, rows } from "./pg";

// The real migrations and seed run on a real Postgres (PGlite), so these tests check
// the rules that live in the database: privacy, the change log, limits and counting.
let db: PGlite;
let boss: string;
const one = async (sql: string, p: unknown[] = []) => (await rows(db, sql, p))[0];
const storeId = async (slug: string) => (await one("select id from public.stores where slug = $1", [slug])).id as string;

beforeAll(async () => {
  db = await freshDb();
  boss = (await one("insert into auth.users (email) values ('boss@test') returning id")).id as string;
  await db.query("insert into public.admins (user_id, email, role) values ($1, 'boss@test', 'superadmin')", [boss]);
}, 60_000);

describe("what the public key can reach", () => {
  it("reads stores but not admins, tenants, codes, sales or the log", async () => {
    await as(db, "anon", async () => {
      expect(await rows(db, "select id from public.stores")).toHaveLength(30);
      for (const t of ["admins", "audit_log", "events"]) expect(await rows(db, `select * from public.${t}`)).toHaveLength(0);
      for (const t of ["tenants", "coupon_codes", "bot_consents", "sales", "coupon_stats"]) {
        await expect(rows(db, `select * from public.${t}`)).rejects.toThrow(/permission denied/);
      }
    });
  });

  it("cannot write, and cannot call the server functions", async () => {
    const nord = await storeId("nord-sport");
    for (const role of ["anon", "authenticated"] as const) {
      await as(db, role, async () => {
        await db.query("update public.stores set name = 'x' where id = $1", [nord]);
        await expect(db.query("insert into public.admins (user_id, email, role) values ($1, 'x', 'superadmin')", [boss])).rejects.toThrow();
        for (const call of [
          "select public.analytics_report(now(), now())",
          "select public.sales_report(current_date, current_date)",
          "select public.issue_coupon(gen_random_uuid(), 'x')",
          "select public.redeem_coupon('AAAAAAAA', null, null, true)",
          "select public.forget_holder('x')",
          "select public.daily_cleanup()",
          "select public.save_sales('[]', 'csv')",
        ]) await expect(db.query(call)).rejects.toThrow(/permission denied/);
      });
    }
    expect((await one("select name from public.stores where id = $1", [nord])).name).toBe("Nord Sport");
  });

  it("does not see a vacant unit or its promotion, and learns only that a store is closed", async () => {
    const lola = await storeId("lola-beauty");
    const promos = () => as(db, "anon", () => rows(db, "select id from public.promotions where store_id = $1", [lola]));
    expect(await promos()).toHaveLength(1);
    await db.query("update public.stores set status = 'vacant' where id = $1", [lola]);
    expect(await as(db, "anon", () => rows(db, "select id from public.stores where id = $1", [lola]))).toHaveLength(0);
    expect(await promos()).toHaveLength(0);
    await db.query("update public.stores set status = 'renovation' where id = $1", [lola]);
    expect((await one("select is_temporarily_closed c from public.stores where id = $1", [lola])).c).toBe(true);
    await db.query("update public.stores set status = 'active' where id = $1", [lola]);
    expect((await one("select is_temporarily_closed c from public.stores where id = $1", [lola])).c).toBe(false);
  });
});

describe("units", () => {
  it("holds one working store, and is free again when the store moves out", async () => {
    const add = (slug: string) => db.query("insert into public.stores (slug, name, category_id, floor_id, unit_code) values ($1, 'Yangi', 1, 2, '2-08')", [slug]);
    await expect(add("yangi-1")).rejects.toThrow(/stores_unit_code_live/);
    await db.query("update public.stores set status = 'vacant' where unit_code = '2-08'");
    await add("yangi-2");
    await expect(db.query("update public.stores set status = 'active' where unit_code = '2-08'")).rejects.toThrow(/stores_unit_code_live/);
    await db.query("delete from public.stores where slug = 'yangi-2'");
    await db.query("update public.stores set status = 'active' where unit_code = '2-08'");
  });
});

describe("change log", () => {
  const last = () => one("select * from public.audit_log order by id desc limit 1");

  it("records who changed what, with the old and new value", async () => {
    const id = await storeId("nord-sport");
    await as(db, "service_role", () => db.query("update public.stores set phone = '+998 00 1' where id = $1", [id]), boss);
    const log = await last();
    expect(log).toMatchObject({ user_id: boss, user_email: "boss@test", action: "update", entity: "stores", entity_id: id, label: "Nord Sport" });
    expect(Object.keys(log.diff as object)).toEqual(["phone"]);
    expect((log.diff as Record<string, string[]>).phone[1]).toBe("+998 00 1");
  });

  it("skips saves that change nothing, and logs create and delete", async () => {
    const count = async () => Number((await one("select count(*) n from public.audit_log")).n);
    const before = await count();
    await db.query("update public.stores set phone = phone");
    expect(await count()).toBe(before);
    const p = await one("insert into public.promotions (title_uz, starts_at, ends_at) values ('Sinov', now(), now() + interval '1 day') returning id");
    expect(await last()).toMatchObject({ action: "create", label: "Sinov", user_id: null });
    await db.query("delete from public.promotions where id = $1", [p.id]);
    expect(await last()).toMatchObject({ action: "delete", label: "Sinov" });
  });

  it("can only grow, and a record waiting for approval can never be public", async () => {
    await as(db, "service_role", async () => {
      await expect(db.exec("delete from public.audit_log")).rejects.toThrow(/permission denied/);
      await expect(db.exec("update public.audit_log set user_email = 'x'")).rejects.toThrow(/permission denied/);
    });
    await expect(db.exec("update public.promotions set pending_review = true where is_published")).rejects.toThrow(/promotions_pending_hidden/);
    await expect(db.exec("update public.coupons set pending_review = true")).rejects.toThrow(/check constraint/);
  });

  it("starts empty: the demo data is not in it", async () => {
    expect(Number((await one("select count(*) n from public.audit_log where entity in ('tenants', 'coupons')")).n)).toBe(0);
  });
});

describe("analytics_report", () => {
  it("counts every event once, in Tashkent days", async () => {
    await db.exec("delete from public.events");
    const nord = await storeId("nord-sport");
    // 19:30 UTC on the 1st is 00:30 on the 2nd in Tashkent
    await db.query(
      `insert into public.events (type, source, store_id, query, created_at) values
        ('search', 'web', null, ' Krossovka ', '2026-12-01T10:00Z'), ('search', 'bot', null, 'krossovka', '2026-12-01T19:30Z'),
        ('search_zero', 'web', null, 'velosiped', '2026-12-01T10:00Z'),
        ('store_view', 'web', $1, null, '2026-12-01T10:00Z'), ('store_view', 'bot', $1, null, '2026-12-01T10:00Z'),
        ('contact_click', 'web', $1, 'phone', '2026-12-01T10:00Z'), ('store_view', 'web', $1, null, '2026-12-05T10:00Z')`,
      [nord],
    );
    const report = async (extra = "") =>
      (await one(`select public.analytics_report('2026-11-30T19:00Z', '2026-12-02T19:00Z'${extra}) r`)).r as Record<string, never>;
    const all = await report();
    expect(all.totals).toEqual({ search: 2, search_zero: 1, store_view: 2, contact_click: 1 });
    expect(all.top_searches).toEqual([{ q: "krossovka", n: 2 }]);
    expect(all.zero_searches).toEqual([{ q: "velosiped", n: 1 }]);
    expect(all.by_day).toEqual([
      { day: "2026-12-01", searches: 2, views: 2, contacts: 1 },
      { day: "2026-12-02", searches: 1, views: 0, contacts: 0 },
    ]);
    expect(all.stores).toMatchObject([{ name: "Nord Sport", views: 2, contacts: 1 }]);
    expect(all.contacts).toEqual({ phone: 1 });
    expect((await report(", 'bot'")).totals).toEqual({ search: 1, store_view: 1 });
  });

  it("counts past the API's 1000-row page", async () => {
    await db.exec("insert into public.events (type, source, created_at) select 'map_open', 'web', '2025-01-01T10:00Z' from generate_series(1, 2500)");
    const r = await one("select public.analytics_report('2025-01-01', '2025-01-02') r");
    expect((r.r as { totals: object }).totals).toEqual({ map_open: 2500 });
  });
});

describe("tenants and promotion limits", () => {
  it("gives every store a demo tenant and features only platinum ones", async () => {
    expect(Number((await one("select count(*) n from public.tenants")).n)).toBe(30);
    expect(await rows(db, "select 1 from public.stores s join public.tenants t on t.store_id = s.id where s.is_featured <> (t.tier = 'platinum')")).toHaveLength(0);
  });

  it("stops a store at its tier's limit, whoever saves", async () => {
    const id = await storeId("bolajon");
    const add = () => db.query("insert into public.promotions (store_id, title_uz, starts_at, ends_at) values ($1, 'T', now(), now() + interval '9 days')", [id]);
    await db.query("update public.tenants set tier = 'silver' where store_id = $1", [id]);
    await add();
    await expect(add()).rejects.toThrow(/promo_limit/);
    await db.query("update public.tenants set tier = 'gold' where store_id = $1", [id]);
    await add();
    await add();
    await expect(add()).rejects.toThrow(/promo_limit/);
    // editing one of the three is still allowed, and ended or hidden ones do not count
    await db.query("update public.promotions set title_uz = 'T2' where store_id = $1", [id]);
    await db.query("update public.promotions set is_published = false where store_id = $1", [id]);
    await add();
  });
});

describe("coupons", () => {
  const issue = async (coupon: string, holder: string) => (await one("select public.issue_coupon($1, $2) r", [coupon, holder])).r as { status: string; code?: string };
  const redeem = async (code: string, store: string | null, commit = true) =>
    (await one("select public.redeem_coupon($1, $2, $3, $4) r", [code, store, boss, commit])).r as { status: string };
  const coupon = async (extra: Record<string, unknown> = {}) => {
    const v = { store: await storeId("nord-sport"), limit: 2, from: "-1 day", to: "5 days", ...extra };
    return (
      await one(
        `insert into public.coupons (store_id, title, percent, starts_at, ends_at, total_limit)
         values ($1, 'C', 10, now() + $3::interval, now() + $4::interval, $2) returning id`,
        [v.store, v.limit, v.from, v.to],
      )
    ).id as string;
  };
  beforeAll(async () => void (await db.exec("insert into public.bot_consents (holder) values ('a'), ('b'), ('c')")));

  it("needs consent, gives one code per person and stops at the limit", async () => {
    const id = await coupon();
    expect((await issue(id, "stranger")).status).toBe("no_consent");
    const first = await issue(id, "a");
    expect(first).toMatchObject({ status: "ok" });
    expect(first.code).toMatch(/^[A-HJ-NP-Z2-9]{8}$/);
    expect(await issue(id, "a")).toEqual({ status: "already", code: first.code });
    expect((await issue(id, "b")).status).toBe("ok");
    expect((await issue(id, "c")).status).toBe("sold_out");
  });

  it("works once, only in its own store", async () => {
    const id = await coupon();
    const { code } = await issue(id, "a");
    expect((await redeem(code!, await storeId("bolajon"))).status).toBe("not_found");
    expect((await redeem(code!, null, false)).status).toBe("ready"); // looking does not use it
    expect((await redeem(` ${code!.toLowerCase()} `, await storeId("nord-sport"))).status).toBe("ok");
    expect((await redeem(code!, null, false)).status).toBe("used");
    expect((await redeem(code!, null)).status).toBe("used");
    expect((await issue(id, "a")).status).toBe("used");
    expect((await redeem("ZZZZZZZZ", null)).status).toBe("not_found");
  });

  it("is refused before it starts, after it ends and while the store is closed", async () => {
    expect((await issue(await coupon({ from: "1 day" }), "a")).status).toBe("not_running");
    const id = await coupon();
    const { code } = await issue(id, "a");
    await db.query("update public.coupons set starts_at = now() - interval '9 days', ends_at = now() - interval '1 minute' where id = $1", [id]);
    expect((await redeem(code!, null)).status).toBe("expired");
    const other = await coupon();
    await db.query("update public.stores set status = 'renovation' where slug = 'nord-sport'");
    expect((await issue(other, "a")).status).toBe("not_running");
    await db.query("update public.stores set status = 'active' where slug = 'nord-sport'");
  });

  it("deletes a person's data on request, but a used coupon cannot be taken again", async () => {
    await db.exec("insert into public.bot_consents values ('d')");
    const [used, fresh] = [await coupon(), await coupon()];
    await redeem((await issue(used, "d")).code!, null);
    await issue(fresh, "d");
    await db.exec("select public.forget_holder('d'); select public.daily_cleanup()");
    expect(await rows(db, "select coupon_id from public.coupon_codes where holder = 'd'")).toEqual([{ coupon_id: used }]);
    expect((await issue(fresh, "d")).status).toBe("no_consent");
    await db.exec("insert into public.bot_consents values ('d')");
    expect((await issue(used, "d")).status).toBe("used");
    expect((await issue(fresh, "d")).status).toBe("ok");
  });

  it("keeps codes good while an edited coupon waits for approval", async () => {
    const id = await coupon();
    const { code } = await issue(id, "a");
    await db.query("update public.coupons set is_active = false, pending_review = true where id = $1", [id]);
    expect((await issue(id, "b")).status).toBe("not_running");
    expect((await redeem(code!, null)).status).toBe("ok");
    expect(await one("select entity, user_email, label from public.audit_log order by id desc limit 1")).toEqual({ entity: "coupon_codes", user_email: "boss@test", label: "C" });
  });

  it("a tenant's save cannot revive a stopped coupon or change issued codes", async () => {
    const id = await coupon();
    const { code } = await issue(id, "a");
    const set = (sql: string) => db.query(`update public.coupons set ${sql} where id = $1`, [id]);
    await set("is_active = false"); // the mall stops it
    expect((await redeem(code!, null, false)).status).toBe("expired");
    await set("pending_review = true, codes_valid = true"); // the tenant saves again, even with a forged field
    expect((await redeem(code!, null)).status).toBe("expired");
    for (const change of ["percent = 90", "title = 'X'", "conditions = 'X'", "ends_at = ends_at + interval '1 day'"]) await expect(set(change)).rejects.toThrow(/locked/);
    await set("total_limit = 50");
    await set("is_active = true, pending_review = false, percent = 20"); // the mall approves, with better terms
    expect(await redeem(code!, null)).toMatchObject({ status: "ok", percent: 20 });
  });

  it("really deletes: after the coupon ends, and everything after 12 months", async () => {
    await expect(coupon({ from: "0 days", to: "400 days" })).rejects.toThrow(/check constraint/);
    const id = await coupon();
    await redeem((await issue(id, "a")).code!, null);
    await issue(id, "b");
    await db.exec("select public.forget_holder('a'); insert into public.bot_consents values ('old', now() - interval '13 months')");
    await db.query("update public.coupons set starts_at = now() - interval '9 days', ends_at = now() - interval '1 minute' where id = $1", [id]);
    await db.query("update public.coupon_codes set issued_at = now() - interval '11 months' where coupon_id = $1", [id]);
    await db.exec("select public.daily_cleanup()");
    expect(await rows(db, "select holder from public.coupon_codes where coupon_id = $1", [id])).toEqual([{ holder: "b" }]);
    await db.query("update public.coupon_codes set issued_at = now() - interval '13 months' where coupon_id = $1", [id]);
    await db.exec("select public.daily_cleanup()");
    expect(await rows(db, "select 1 from public.coupon_codes where coupon_id = $1", [id])).toHaveLength(0);
    expect(await rows(db, "select 1 from public.bot_consents where holder = 'old'")).toHaveLength(0);
    await db.exec("insert into public.bot_consents values ('a') on conflict do nothing");
  });
});

describe("sales", () => {
  it("saves a file once and again, with one line in the log", async () => {
    const [a, b] = [await storeId("nord-sport"), await storeId("bolajon")];
    const save = (list: unknown[], source: string) => as(db, "service_role", () => one("select public.save_sales($1, $2) n", [JSON.stringify(list), source]), boss);
    const month = "2020-01-01";
    expect((await save([{ store_id: a, month, amount: 5 }, { store_id: b, month, amount: 7 }], "csv")).n).toBe(2);
    expect(await one("select * from public.audit_log order by id desc limit 1")).toMatchObject({ entity: "sales", label: "2 ta yozuv", user_email: "boss@test" });
    await save([{ store_id: a, month, amount: 6 }], "manual");
    expect(await one("select label from public.audit_log order by id desc limit 1")).toEqual({ label: "Nord Sport, 2020-01" });
    expect(await rows(db, "select amount::int a, source from public.sales where month = $1 order by amount", [month])).toEqual([{ a: 6, source: "manual" }, { a: 7, source: "csv" }]);
    await expect(save([{ store_id: a, month: "2020-01-15", amount: 1 }], "csv")).rejects.toThrow();
    await db.query("delete from public.sales where month = $1", [month]);
  });

  it("has twelve demo months per store and adds up", async () => {
    expect(Number((await one("select count(*) n from public.sales")).n)).toBe(360);
    const r = (await one("select public.sales_report('2000-01-01', '2100-01-01') r")).r as { by_month: { amount: number }[]; by_store: { amount: number }[] };
    const sum = (a: { amount: number }[]) => a.reduce((n, x) => n + x.amount, 0);
    expect(sum(r.by_month)).toBe(sum(r.by_store));
    expect(r.by_store).toHaveLength(30);
  });
});
