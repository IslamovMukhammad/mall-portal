// Joins migrations 0002–0004 into one file for the Supabase SQL editor.
// Run after changing one of them: npm run db:run-once (a test fails if the file is stale).
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../supabase/", import.meta.url);
const files = ["0002_admin_roles.sql", "0003_admin_content.sql", "0004_tenants_coupons_sales.sql"];

const head = `-- BIR MARTA ishga tushiriladi: Supabase → SQL Editor → hammasini qo'ying → 1-qadamdagi emailni yozing → Run.
-- Xato chiqsa, hech narsa o'zgarmaydi (bitta tranzaksiya): xatoni tuzatib, qayta Run bosing.
begin;

-- 1-QADAM: Authentication → Users → Add user orqali yaratgan emailingizni shu yerga yozing.
select set_config('setup.email', 'SIZNING@EMAIL', true);

`;
const tail = `
-- Birinchi superadmin
do $$
begin
  insert into public.admins (user_id, email, role)
  select id, email, 'superadmin' from auth.users where lower(email) = lower(current_setting('setup.email'))
  on conflict (user_id) do update set role = 'superadmin';
  if not found then
    raise exception 'Foydalanuvchi topilmadi: "%". Avval Authentication → Users → Add user orqali yarating va emailni fayl boshiga yozing.', current_setting('setup.email');
  end if;
end $$;

commit;
select email, role from public.admins; -- natijada emailingiz va "superadmin" ko'rinishi kerak
`;
const body = files.map((f) => `-- ═════════ ${f} ═════════\n${readFileSync(new URL(`migrations/${f}`, root), "utf8")}`).join("\n");
writeFileSync(new URL("run-once/0002-0004.sql", root), head + body + tail);
