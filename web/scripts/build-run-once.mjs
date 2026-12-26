// Files for the Supabase SQL editor: 0002–0004 joined into one, and 0005 in a transaction.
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

writeFileSync(
  new URL("run-once/0005.sql", root),
  `-- BIR MARTA: Supabase → SQL Editor → hammasini qo'ying → Run. Hech narsani o'zgartirish shart emas.
-- Demo rasmlar, Telegram aloqasi va uzoqroq muddatli takliflar. Xato chiqsa, hech narsa o'zgarmaydi.
begin;

${readFileSync(new URL("migrations/0005_demo_content.sql", root), "utf8")}
commit;
select count(*) filter (where cardinality(photos) > 0) as rasmli_dokonlar,
       (select count(*) from public.promotions where is_published and now() between starts_at and ends_at) as faol_aksiyalar
  from public.stores;
`,
);
