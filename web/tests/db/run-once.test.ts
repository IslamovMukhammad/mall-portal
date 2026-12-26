import { existsSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { rows, SUPABASE_STUB, supabaseDir } from "./pg";

const read = (p: string) => readFileSync(supabaseDir + p, "utf8");
const file = read("run-once/0002-0004.sql");

describe("the one file the developer runs in Supabase", () => {
  it("contains the current migrations (else: npm run db:run-once)", () => {
    for (const m of ["0002_admin_roles", "0003_admin_content", "0004_tenants_coupons_sales"]) expect(file).toContain(read(`migrations/${m}.sql`));
  });

  it("changes nothing when the email is wrong, then works and makes the superadmin", async () => {
    const db = await PGlite.create();
    await db.exec(SUPABASE_STUB + read("migrations/0001_init.sql") + read("seed.sql"));
    await db.exec("insert into auth.users (email) values ('me@test')");
    await expect(db.exec(file)).rejects.toThrow(/Foydalanuvchi topilmadi/);
    await db.exec("rollback");
    expect(await rows(db, "select 1 from information_schema.tables where table_name = 'tenants'")).toHaveLength(0);
    await db.exec(file.replace("SIZNING@EMAIL", "Me@Test"));
    expect(await rows(db, "select email, role from public.admins")).toEqual([{ email: "me@test", role: "superadmin" }]);
  }, 60_000);

  it("adds the demo content without filling the change log or touching the mall's own records", async () => {
    const db = await PGlite.create();
    await db.exec(SUPABASE_STUB + read("migrations/0001_init.sql") + read("seed.sql"));
    await db.exec("insert into auth.users (email) values ('me@test')");
    await db.exec(file.replace("SIZNING@EMAIL", "me@test"));
    const demo = read("run-once/0005.sql");
    expect(demo).toContain(read("migrations/0005_demo_content.sql"));
    await db.exec("update public.stores set photos = array['own.jpg'], telegram = 'own_channel' where slug = 'bolajon'");
    const before = await rows(db, "select count(*) n from public.audit_log");
    await db.exec(demo);
    expect(await rows(db, "select count(*) n from public.audit_log")).toEqual(before);
    expect(await rows(db, "select photos, telegram from public.stores where slug = 'bolajon'")).toEqual([{ photos: ["own.jpg"], telegram: "own_channel" }]);
    expect(await rows(db, "select photos from public.stores where slug = 'nord-sport'")).toEqual([{ photos: ["/images/stores/nord-sport.jpg"] }]);
    const pictures = (await rows(db, "select unnest(photos) p from public.stores where slug <> 'bolajon'")) as { p: string }[];
    expect(pictures).toHaveLength(29);
    expect(pictures.filter(({ p }) => !existsSync(new URL(`../../public${p}`, import.meta.url)))).toEqual([]);
    // still something to show in four months
    const later = "now() + interval '4 months'";
    expect(await rows(db, `select count(*)::int n from public.promotions where is_published and ends_at > ${later}`)).toEqual([{ n: 4 }]);
    expect(await rows(db, `select count(*)::int n from public.coupons where codes_valid and ends_at > ${later}`)).toEqual([{ n: 3 }]);
    await db.exec(demo.replace(/update public\.coupons[\s\S]*?;/, "")); // a second run adds nothing
    expect(await rows(db, "select count(*)::int n from public.promotions where title_uz like 'Ipak ro%'")).toEqual([{ n: 1 }]);
    await db.exec("update public.stores set phone = '1' where slug = 'bolajon'"); // the log is on again
    expect(await rows(db, "select entity from public.audit_log order by id desc limit 1")).toEqual([{ entity: "stores" }]);
  }, 60_000);
});
