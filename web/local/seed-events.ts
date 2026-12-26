import type { PGlite } from "@electric-sql/pglite";

/** Sixty days of invented visits for the local stand-in, so reports have something to show. Same numbers every time. */
export async function seedEvents(db: PGlite) {
  await db.exec(`
    select setseed(0.42);
    insert into public.events (type, source, store_id, promotion_id, query, results_count, created_at)
    select type, case when random() < 0.3 then 'bot' else 'web' end,
           case when type in ('store_view', 'contact_click') then (select id from public.stores order by md5(unit_code || (n % 23)::text) limit 1) end,
           case when type = 'promo_view' then (select id from public.promotions where is_published order by md5(id::text || (n % 4)::text) limit 1) end,
           case type when 'search' then (array['krossovka','atir','kostyum','telefon','soat','ko''ylak','sport','kofe'])[1 + floor(random() ^ 2 * 8)::int]
                     when 'search_zero' then (array['velosiped','kitob','optika','dorixona','gul'])[1 + floor(random() ^ 2 * 5)::int]
                     when 'contact_click' then (array['phone','phone','telegram','instagram'])[1 + floor(random() * 4)::int] end,
           case type when 'search' then 3 when 'search_zero' then 0 end,
           now() - random() * interval '60 days'
      from (select n, (array['search','search','search','search_zero','store_view','store_view','store_view','store_view','contact_click','promo_view','map_open'])[1 + floor(random() * 11)::int] as type
              from generate_series(1, 2400) n) x;
  `);
}
