-- BIR MARTA: Supabase → SQL Editor → hammasini qo'ying → Run. Hech narsani o'zgartirish shart emas.
-- Demo rasmlar, Telegram aloqasi va uzoqroq muddatli takliflar. Xato chiqsa, hech narsa o'zgarmaydi.
begin;

-- 0005 — demo content (1.1.0). Run once after 0004.
-- Pictures for the 30 invented stores, a Telegram contact, and offers that last half a year,
-- so the demo does not look empty later. Touches only fields that are still empty and the demo rows.

-- One-off demo data would fill the change log with a row per store.
alter table public.stores disable trigger stores_audit;
alter table public.promotions disable trigger promotions_audit;
alter table public.coupons disable trigger coupons_audit;

-- The pictures ship with the site: web/public/images/stores/<slug>.jpg
update public.stores set photos = array['/images/stores/' || slug || '.jpg']
 where coalesce(cardinality(photos), 0) = 0 and unit_code ~ '^[1-3]-(0[1-9]|10)$' and phone like '+998 00 000 0%';

-- The mall's own bot stands in for the shops' accounts: the only real address in the demo.
update public.stores set telegram = 'infinity_mall_app' where telegram is null and phone like '+998 00 000 0%';

insert into public.promotions (store_id, title_uz, description_uz, conditions_uz, starts_at, ends_at)
select s.id, v.title, v.description, v.conditions, d.today, d.today + v.months * interval '1 month'
  from (values
    ('silk-line',           'Ipak ro''molga −15%',              'Yangi ipak ro''mollar kolleksiyasi.',             'Chegirma kassada qo''llanadi.',            5),
    ('uy-gozali',           'Choyshab to''plamiga −25%',        'Paxta va zig''ir matodan choyshab to''plamlari.', 'Bitta xaridga bitta to''plam.',            6),
    ('oyinchoqlar-dunyosi', '2 ta stol o''yini: 3-chisi sovg''a', 'Oilaviy stol o''yinlari uchun aksiya.',         'Eng arzon o''yin sovg''a qilinadi.',       7),
    ('soat-markazi',        'Soat batareyasi: almashtirish bepul', 'Batareya narxini to''laysiz, xizmat bepul.',   'Qo''l soatlari uchun.',                    8)
  ) as v(slug, title, description, conditions, months)
  join public.stores s on s.slug = v.slug
  cross join (select date_trunc('day', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent' as today) d
 where not exists (select 1 from public.promotions p where p.store_id = s.id and p.title_uz = v.title);

update public.coupons c
   set ends_at = date_trunc('day', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent' + interval '6 months'
  from public.stores s
 where s.id = c.store_id and (s.slug, c.title) in (
   ('nord-sport', 'Sport kiyimga −15%'), ('coffee-orbit', 'Har qanday ichimlikka −20%'), ('qadam-shoes', 'Charm poyabzalga −10%'));

alter table public.stores enable trigger stores_audit;
alter table public.promotions enable trigger promotions_audit;
alter table public.coupons enable trigger coupons_audit;

commit;
select count(*) filter (where cardinality(photos) > 0) as rasmli_dokonlar,
       (select count(*) from public.promotions where is_published and now() between starts_at and ends_at) as faol_aksiyalar
  from public.stores;
