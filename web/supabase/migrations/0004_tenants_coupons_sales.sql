-- 0004 — tenants, coupons and sales (Stage 9, 0.9.0)
-- Needs 0003. All commercial data: closed to the public, except running coupons (without their codes).

-- ───────────────────────── tenants ─────────────────────────

create table public.tenants (
  store_id        uuid primary key references public.stores(id) on delete cascade,
  company_name    text not null,
  contact_name    text,
  contact_phone   text,
  contact_email   text,
  contract_start  date,
  contract_end    date,
  tier            text not null default 'silver' check (tier in ('silver', 'gold', 'platinum')),
  notes           text,
  updated_at      timestamptz not null default now(),
  check (contract_end is null or contract_start is null or contract_end > contract_start)
);
create trigger tenants_touch before update on public.tenants
  for each row execute function public.touch_updated_at();

-- The tier itself is private; the public only learns which stores are featured.
create or replace function public.sync_store_featured() returns trigger
language plpgsql set search_path = '' as $$
begin
  update public.stores set is_featured = (new.tier = 'platinum')
   where id = new.store_id and is_featured is distinct from (new.tier = 'platinum');
  return null;
end $$;
create trigger tenants_sync_featured after insert or update of tier on public.tenants
  for each row execute function public.sync_store_featured();

create or replace function public.promo_limit(p_tier text) returns integer
language sql immutable set search_path = '' as $$
  select case p_tier when 'platinum' then 5 when 'gold' then 3 else 1 end
$$;

-- A store may have only so many running or planned promotions, by tier (ASSUMPTION, OPEN_QUESTIONS #17).
create or replace function public.check_promo_limit() returns trigger
language plpgsql set search_path = '' as $$
declare
  store_tier text;
  used integer;
begin
  if new.store_id is null or not new.is_published or new.ends_at <= now() then return new; end if;
  -- locking the tenant row makes two simultaneous saves wait for each other
  select tier into store_tier from public.tenants where store_id = new.store_id for update;
  if store_tier is null then return new; end if;
  select count(*) into used from public.promotions
   where store_id = new.store_id and is_published and ends_at > now() and id <> new.id;
  if used >= public.promo_limit(store_tier) then
    raise exception 'promo_limit' using detail = public.promo_limit(store_tier)::text;
  end if;
  return new;
end $$;
create trigger promotions_limit before insert or update on public.promotions
  for each row execute function public.check_promo_limit();

-- ───────────────────────── coupons ─────────────────────────

create table public.coupons (
  id           uuid primary key default gen_random_uuid(),
  store_id     uuid not null references public.stores(id) on delete cascade,
  title        text not null,
  percent      smallint not null check (percent between 1 and 90),
  conditions   text,
  starts_at    timestamptz not null,
  ends_at      timestamptz not null,
  total_limit  integer not null check (total_limit between 1 and 100000),
  is_active    boolean not null default true,
  pending_review boolean not null default false, -- a tenant's coupon waits for approval, like promotions
  codes_valid  boolean not null default false,  -- codes people hold are honoured; set by guard_coupon(), never by a form
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  -- shorter than the 12 months codes are kept, so "one per person" holds to the end
  check (ends_at > starts_at and ends_at <= starts_at + interval '11 months'),
  check (not (is_active and pending_review))
);
create index coupons_store_idx on public.coupons (store_id);
create trigger coupons_touch before update on public.coupons
  for each row execute function public.touch_updated_at();

-- One code per person per coupon. `holder` is a keyed hash of the Telegram id, never the id itself.
create table public.coupon_codes (
  id           uuid primary key default gen_random_uuid(),
  coupon_id    uuid not null references public.coupons(id) on delete cascade,
  code         text not null unique,
  holder       text not null,
  issued_at    timestamptz not null default now(),
  redeemed_at  timestamptz,
  redeemed_by  uuid references auth.users(id) on delete set null,
  forget       boolean not null default false, -- the person asked to be deleted; done when the coupon ends
  unique (coupon_id, holder)
);
create index coupon_codes_holder_idx on public.coupon_codes (holder);

-- Only the mall decides whether codes are honoured. A tenant's save (pending_review) keeps the last
-- decision, so it can neither revive a coupon the mall stopped nor change what issued codes promise.
create or replace function public.guard_coupon() returns trigger
language plpgsql set search_path = '' as $$
begin
  if not new.pending_review then
    new.codes_valid := new.is_active;
  elsif tg_op = 'INSERT' then
    new.codes_valid := false;
  else
    new.codes_valid := old.codes_valid;
    if (new.store_id, new.title, new.percent, new.conditions, new.starts_at, new.ends_at)
       is distinct from (old.store_id, old.title, old.percent, old.conditions, old.starts_at, old.ends_at)
       and exists (select 1 from public.coupon_codes k where k.coupon_id = old.id) then
      raise exception 'coupon terms are locked: codes were issued' using errcode = 'check_violation';
    end if;
  end if;
  return new;
end $$;
create trigger coupons_guard before insert or update on public.coupons
  for each row execute function public.guard_coupon();

-- Who agreed to the privacy text in the bot, and when.
create table public.bot_consents (
  holder        text primary key,
  consented_at  timestamptz not null default now()
);

-- Eight characters without look-alikes (no 0/O, 1/I): 40 random bits.
create or replace function public.new_coupon_code() returns text
language plpgsql volatile set search_path = '' as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  bytes bytea := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
  result text := '';
  i integer;
begin
  -- bytes 6 and 8 of a random uuid carry its version, so they are skipped
  foreach i in array array[0, 1, 2, 3, 4, 5, 10, 11] loop
    result := result || substr(alphabet, (get_byte(bytes, i) & 31) + 1, 1);
  end loop;
  return result;
end $$;

-- Give one code to one person. The coupon row is locked, so the limit holds under a rush.
create or replace function public.issue_coupon(p_coupon uuid, p_holder text) returns jsonb
language plpgsql set search_path = '' as $$
declare
  c public.coupons;
  existing public.coupon_codes;
  fresh text;
begin
  if not exists (select 1 from public.bot_consents where holder = p_holder) then
    return jsonb_build_object('status', 'no_consent');
  end if;
  select * into c from public.coupons where id = p_coupon for update;
  if not found then return jsonb_build_object('status', 'not_found'); end if;

  select * into existing from public.coupon_codes where coupon_id = p_coupon and holder = p_holder;
  if found then
    return jsonb_build_object('status', case when existing.redeemed_at is null then 'already' else 'used' end,
                              'code', existing.code);
  end if;
  if not c.is_active or now() < c.starts_at or now() >= c.ends_at
     or exists (select 1 from public.stores s where s.id = c.store_id and s.status <> 'active') then
    return jsonb_build_object('status', 'not_running');
  end if;
  if (select count(*) from public.coupon_codes where coupon_id = p_coupon) >= c.total_limit then
    return jsonb_build_object('status', 'sold_out');
  end if;

  loop
    fresh := public.new_coupon_code();
    begin
      insert into public.coupon_codes (coupon_id, code, holder) values (p_coupon, fresh, p_holder);
      return jsonb_build_object('status', 'ok', 'code', fresh);
    exception when unique_violation then
      null; -- the code already exists: draw another
    end;
  end loop;
end $$;

-- Check a code in the store, and use it when p_commit is true (the cashier first sees what it gives).
-- p_store limits a tenant to its own coupons; null means any store.
create or replace function public.redeem_coupon(p_code text, p_store uuid, p_actor uuid, p_commit boolean) returns jsonb
language plpgsql set search_path = '' as $$
declare
  k public.coupon_codes;
  c public.coupons;
  info jsonb;
begin
  select * into k from public.coupon_codes where code = upper(btrim(p_code)) for update;
  if not found then return jsonb_build_object('status', 'not_found'); end if;
  select * into c from public.coupons where id = k.coupon_id;
  if p_store is not null and c.store_id <> p_store then
    return jsonb_build_object('status', 'not_found'); -- do not reveal another store's codes
  end if;
  info := jsonb_build_object('title', c.title, 'percent', c.percent, 'conditions', c.conditions,
                             'store', (select s.name from public.stores s where s.id = c.store_id));
  if k.redeemed_at is not null then
    return info || jsonb_build_object('status', 'used', 'redeemed_at', k.redeemed_at);
  end if;
  if not c.codes_valid or now() < c.starts_at or now() >= c.ends_at then
    return info || jsonb_build_object('status', 'expired');
  end if;
  if not p_commit then return info || jsonb_build_object('status', 'ready'); end if;
  update public.coupon_codes set redeemed_at = now(), redeemed_by = p_actor where id = k.id;
  insert into public.audit_log (user_id, user_email, action, entity, entity_id, label)
  values (p_actor, (select a.email from public.admins a where a.user_id = p_actor), 'update', 'coupon_codes', c.id::text, c.title);
  return info || jsonb_build_object('status', 'ok');
end $$;

-- "Delete my data" in the bot. A used code of a running coupon is only marked: deleting it at
-- once would let the same person take the same coupon again. daily_cleanup() removes it later.
create or replace function public.forget_holder(p_holder text) returns void
language sql set search_path = '' as $$
  delete from public.bot_consents where holder = p_holder;
  delete from public.coupon_codes k using public.coupons c
   where k.holder = p_holder and c.id = k.coupon_id and (k.redeemed_at is null or c.ends_at <= now());
  update public.coupon_codes set forget = true where holder = p_holder;
$$;

-- Runs every night (/api/cron/daily). Keeps what the privacy page promises:
-- everything about a person is gone after 12 months (ASSUMPTION, OPEN_QUESTIONS #20).
create or replace function public.daily_cleanup() returns jsonb
language plpgsql set search_path = '' as $$
declare
  codes integer;
  consents integer;
begin
  delete from public.coupon_codes k using public.coupons c
   where c.id = k.coupon_id and c.ends_at <= now()
     and (k.forget or k.issued_at < now() - interval '12 months');
  get diagnostics codes = row_count;
  delete from public.bot_consents where consented_at < now() - interval '12 months';
  get diagnostics consents = row_count;
  return jsonb_build_object('codes', codes, 'consents', consents);
end $$;

-- Coupons with their counts, for the admin list.
create or replace view public.coupon_stats with (security_invoker = true) as
  select c.*, s.name as store_name, s.unit_code,
         (select count(*) from public.coupon_codes k where k.coupon_id = c.id) as issued,
         (select count(*) from public.coupon_codes k where k.coupon_id = c.id and k.redeemed_at is not null) as redeemed
    from public.coupons c join public.stores s on s.id = c.store_id;

-- ───────────────────────── sales (demo) ─────────────────────────

create table public.sales (
  store_id    uuid not null references public.stores(id) on delete cascade,
  month       date not null check (extract(day from month) = 1),
  amount      bigint not null check (amount between 0 and 1000000000000), -- so'm
  source      text not null default 'manual' check (source in ('manual', 'csv', 'demo')),
  updated_at  timestamptz not null default now(),
  primary key (store_id, month)
);
create trigger sales_touch before update on public.sales
  for each row execute function public.touch_updated_at();

-- Saves one row or a whole file, and writes one line to the change log.
create or replace function public.save_sales(p_rows jsonb, p_source text) returns integer
language plpgsql set search_path = '' as $$
declare
  actor uuid := (nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-admin-id')::uuid;
  n integer;
begin
  insert into public.sales (store_id, month, amount, source)
  select (r ->> 'store_id')::uuid, (r ->> 'month')::date, (r ->> 'amount')::bigint, p_source
    from jsonb_array_elements(p_rows) r
  on conflict (store_id, month) do update set amount = excluded.amount, source = excluded.source;
  get diagnostics n = row_count;
  insert into public.audit_log (user_id, user_email, action, entity, entity_id, label)
  values (actor, (select a.email from public.admins a where a.user_id = actor), 'update', 'sales', p_source,
          case when n = 1
            then (select s.name || ', ' || left(p_rows -> 0 ->> 'month', 7) from public.stores s where s.id = (p_rows -> 0 ->> 'store_id')::uuid)
            else n || ' ta yozuv' end);
  return n;
end $$;

create or replace function public.sales_report(p_from date, p_to date) returns jsonb
language sql stable set search_path = '' as $$
  with x as (
    select s.month, s.amount, s.store_id, st.name, st.unit_code, coalesce(t.tier, 'silver') as tier
      from public.sales s join public.stores st on st.id = s.store_id
      left join public.tenants t on t.store_id = s.store_id
     where s.month >= p_from and s.month < p_to
  )
  select jsonb_build_object(
    'by_month', (select coalesce(jsonb_agg(m order by m.month, m.tier), '[]') from (
        select to_char(month, 'YYYY-MM') as month, tier, sum(amount) as amount from x group by 1, 2) m),
    'by_store', (select coalesce(jsonb_agg(b order by b.amount desc), '[]') from (
        select store_id, name, unit_code, tier, sum(amount) as amount from x group by 1, 2, 3, 4) b)
  )
$$;

-- ───────────────────────── security ─────────────────────────

alter table public.tenants      enable row level security;
alter table public.coupons      enable row level security;
alter table public.coupon_codes enable row level security;
alter table public.bot_consents enable row level security;
alter table public.sales        enable row level security;

create policy "public read running coupons" on public.coupons
  for select to anon, authenticated
  using (is_active and now() >= starts_at and now() < ends_at
         and exists (select 1 from public.stores s where s.id = store_id and s.status = 'active'));
grant select on public.coupons to anon, authenticated;
revoke all on public.tenants, public.coupon_codes, public.bot_consents, public.sales, public.coupon_stats from anon, authenticated;

grant select, insert, update, delete on
  public.tenants, public.coupons, public.coupon_codes, public.bot_consents, public.sales to service_role;
grant select on public.coupon_stats to service_role;

revoke execute on function
  public.issue_coupon(uuid, text), public.redeem_coupon(text, uuid, uuid, boolean), public.new_coupon_code(),
  public.forget_holder(text), public.daily_cleanup(), public.save_sales(jsonb, text),
  public.sales_report(date, date), public.promo_limit(text), public.check_promo_limit(), public.sync_store_featured(), public.guard_coupon()
  from public, anon, authenticated;
grant execute on function
  public.issue_coupon(uuid, text), public.redeem_coupon(text, uuid, uuid, boolean), public.new_coupon_code(),
  public.forget_holder(text), public.daily_cleanup(), public.save_sales(jsonb, text),
  public.sales_report(date, date), public.promo_limit(text) to service_role;

-- ───────────────────────── demo data (invented) ─────────────────────────

insert into public.tenants (store_id, company_name, contact_name, contact_phone, contact_email, contract_start, contract_end, tier, notes)
select id, name || ' MChJ (demo)', 'Demo mas''ul ' || unit_code, phone,
       'ijara-' || unit_code || '@infinity-mall.example',
       current_date - (200 + n * 10), current_date + (20 + n * 25),
       case when n % 10 = 1 then 'platinum' when n % 3 = 0 then 'gold' else 'silver' end,
       'Demo ma''lumot'
  from (select *, (row_number() over (order by unit_code))::int as n from public.stores) s
on conflict (store_id) do nothing;

insert into public.coupons (store_id, title, percent, conditions, starts_at, ends_at, total_limit)
select id, v.title, v.percent, v.conditions, d.today - interval '1 day', d.today + v.days * interval '1 day', v.total
  from (values
    ('nord-sport',   'Sport kiyimga −15%',        15, 'Bitta xarid uchun. Boshqa aksiyalar bilan qo''shilmaydi.', 30, 200),
    ('coffee-orbit', 'Har qanday ichimlikka −20%', 20, 'Bitta ichimlik uchun.', 14, 300),
    ('qadam-shoes',  'Charm poyabzalga −10%',      10, 'Bitta juftlik uchun.', 45, 100)
  ) as v(slug, title, percent, conditions, days, total)
  join public.stores s on s.slug = v.slug
  -- whole Tashkent days, as the admin form saves them
  cross join (select date_trunc('day', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent' as today) d;

-- Twelve full months of invented sales: size by tier, a rise in spring and December.
insert into public.sales (store_id, month, amount, source)
select t.store_id, m::date,
       (case t.tier when 'platinum' then 420 when 'gold' then 260 else 140 end
        * (1 + 0.12 * sin(extract(month from m)::float + length(t.company_name)))
        * case extract(month from m)::int when 12 then 1.45 when 3 then 1.25 when 1 then 0.8 else 1 end
       )::int * 1000000::bigint, 'demo'
  from public.tenants t,
       generate_series(date_trunc('month', now()) - interval '12 months', date_trunc('month', now()) - interval '1 month', interval '1 month') m
on conflict do nothing;

-- ───────────────────────── change log ─────────────────────────
-- Added last, so the demo rows above do not fill the log.

create trigger tenants_audit after insert or update or delete on public.tenants
  for each row execute function public.audit_row();
create trigger coupons_audit after insert or update or delete on public.coupons
  for each row execute function public.audit_row();
