import { readFileSync } from "node:fs";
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
});
