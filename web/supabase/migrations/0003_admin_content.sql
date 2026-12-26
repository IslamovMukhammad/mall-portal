-- 0003 — content management and reports (Stage 8, 0.8.0)
-- Needs 0002. Adds the store status, the image bucket, the change log and the report function.

-- ───────────────────────── store status ─────────────────────────

alter table public.stores
  add column status text not null default 'active'
    check (status in ('active', 'renovation', 'closed', 'vacant')),
  add column is_featured boolean not null default false; -- shown first on the home page

update public.stores set status = 'closed' where is_temporarily_closed;

-- One working store per unit. A store that moved out ("vacant") stays as history and frees its unit.
alter table public.stores drop constraint stores_unit_code_key;
create unique index stores_unit_code_live on public.stores (unit_code) where status <> 'vacant';

-- A tenant's promotion waits for the mall's approval (ASSUMPTION, OPEN_QUESTIONS #9).
alter table public.promotions
  add column pending_review boolean not null default false,
  add constraint promotions_pending_hidden check (not (is_published and pending_review));

-- The website and the bot already read is_temporarily_closed: keep it in step with the status.
create or replace function public.sync_store_closed() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.is_temporarily_closed := new.status in ('renovation', 'closed');
  return new;
end $$;
create trigger stores_sync_closed before insert or update on public.stores
  for each row execute function public.sync_store_closed();

-- A vacant unit is not a store: hide it, and its promotions, from the public.
drop policy "public read stores" on public.stores;
create policy "public read stores" on public.stores
  for select to anon, authenticated using (status <> 'vacant');

drop policy "public read active promotions" on public.promotions;
create policy "public read active promotions" on public.promotions
  for select to anon, authenticated
  using (
    is_published and now() >= starts_at and now() < ends_at
    and (store_id is null or exists (select 1 from public.stores s where s.id = store_id))
  );

-- ───────────────────────── images ─────────────────────────
-- Public to read. No storage policies: only the server (secret key) can upload.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- ───────────────────────── change log ─────────────────────────
-- Written by a trigger, in the same transaction as the change, so no code path can forget it.
-- The server sends the admin's id in the x-admin-id header; the SQL editor has none (user stays null).

alter table public.audit_log
  add column user_email text,  -- kept even after the account is deleted
  add column label text;       -- what was changed, in words ("Nord Sport")
create index audit_log_created_idx on public.audit_log (created_at desc);

create or replace function public.audit_row() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  actor   uuid  := (nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-admin-id')::uuid;
  before  jsonb := '{}';
  after   jsonb := '{}';
  shown   jsonb;
  changes jsonb;
begin
  if tg_op <> 'INSERT' then before := to_jsonb(old); end if;
  if tg_op <> 'DELETE' then after  := to_jsonb(new); end if;
  shown := case when tg_op = 'DELETE' then before else after end;

  -- { column: [old, new] } for the columns that really changed
  select coalesce(jsonb_object_agg(k, jsonb_build_array(before -> k, after -> k)), '{}')
    into changes
    from jsonb_object_keys(shown) as k
   where (before -> k) is distinct from (after -> k)
     and k not in ('created_at', 'updated_at', 'is_featured')
     and coalesce(before -> k, 'null') <> coalesce(after -> k, 'null');

  if tg_op = 'UPDATE' and changes = '{}' then return null; end if;

  insert into public.audit_log (user_id, user_email, action, entity, entity_id, label, diff)
  values (
    actor,
    (select a.email from public.admins a where a.user_id = actor),
    case tg_op when 'INSERT' then 'create' when 'UPDATE' then 'update' else 'delete' end,
    tg_table_name,
    coalesce(shown ->> 'id', shown ->> 'user_id', shown ->> 'store_id'),
    coalesce(shown ->> 'name', shown ->> 'title_uz', shown ->> 'title', shown ->> 'email', shown ->> 'company_name'),
    changes
  );
  return null;
end $$;

create trigger stores_audit     after insert or update or delete on public.stores
  for each row execute function public.audit_row();
create trigger promotions_audit after insert or update or delete on public.promotions
  for each row execute function public.audit_row();
create trigger admins_audit     after insert or update or delete on public.admins
  for each row execute function public.audit_row();

-- ───────────────────────── reports ─────────────────────────
-- One call returns the whole report. Counting happens here because the API returns
-- at most 1000 rows per request, so counting in the app would be silently wrong.

create or replace function public.analytics_report(
  p_from timestamptz, p_to timestamptz, p_source text default null, p_store uuid default null
) returns jsonb
language sql stable set search_path = '' as $$
  with e as (
    select type, source, store_id, promotion_id, lower(btrim(query)) as q,
           created_at at time zone 'Asia/Tashkent' as t
      from public.events
     where created_at >= p_from and created_at < p_to
       and (p_source is null or source = p_source)
       and (p_store is null or store_id = p_store)
  )
  select jsonb_build_object(
    'totals', (select coalesce(jsonb_object_agg(type, n), '{}')
                 from (select type, count(*) n from e group by type) x),
    'by_source', (select coalesce(jsonb_object_agg(source, n), '{}')
                    from (select source, count(*) n from e group by source) x),
    'by_day', (select coalesce(jsonb_agg(x order by x.day), '[]') from (
        select to_char(t, 'YYYY-MM-DD') as day,
               count(*) filter (where type in ('search', 'search_zero')) as searches,
               count(*) filter (where type = 'store_view') as views,
               count(*) filter (where type = 'contact_click') as contacts
          from e group by 1) x),
    'by_hour', (select coalesce(jsonb_agg(x order by x.hour), '[]') from (
        select extract(hour from t)::int as hour, count(*) as n from e group by 1) x),
    'top_searches', (select coalesce(jsonb_agg(x order by x.n desc, x.q), '[]') from (
        select q, count(*) as n from e
         where type = 'search' and q <> '' group by q order by n desc, q limit 20) x),
    'zero_searches', (select coalesce(jsonb_agg(x order by x.n desc, x.q), '[]') from (
        select q, count(*) as n from e
         where type = 'search_zero' and q <> '' group by q order by n desc, q limit 20) x),
    'contacts', (select coalesce(jsonb_object_agg(q, n), '{}') from (
        select coalesce(nullif(q, ''), 'boshqa') as q, count(*) n from e
         where type = 'contact_click' group by 1) x),
    'stores', (select coalesce(jsonb_agg(x order by x.views desc, x.contacts desc, x.name), '[]') from (
        select s.id, s.name, s.unit_code,
               count(*) filter (where e.type = 'store_view') as views,
               count(*) filter (where e.type = 'contact_click') as contacts
          from e join public.stores s on s.id = e.store_id
         group by s.id, s.name, s.unit_code) x),
    'promotions', (select coalesce(jsonb_agg(x order by x.views desc, x.title), '[]') from (
        select p.id, p.title_uz as title, s.name as store, count(*) as views
          from e join public.promotions p on p.id = e.promotion_id
          left join public.stores s on s.id = p.store_id
         where e.type = 'promo_view' group by p.id, p.title_uz, s.name) x)
  )
$$;

-- ───────────────────────── privileges ─────────────────────────
-- Functions are executable by everyone by default in Postgres; close that.

revoke execute on function public.analytics_report(timestamptz, timestamptz, text, uuid) from public, anon, authenticated;
grant  execute on function public.analytics_report(timestamptz, timestamptz, text, uuid) to service_role;
revoke execute on function public.audit_row(), public.sync_store_closed() from public, anon, authenticated;
grant select, insert, update, delete on public.stores, public.promotions, public.settings, public.admins to service_role;
grant select, insert on public.audit_log, public.events to service_role;
revoke update, delete, truncate on public.audit_log from service_role; -- the log can only grow
