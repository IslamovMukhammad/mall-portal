-- 0002 — admin roles (Stage 8, 0.8.0)
-- Run once in the Supabase SQL editor after 0001_init.sql.
--
-- Who may do what is decided in server code (web/src/lib/admin/roles.ts) after the
-- session is verified; the tables stay closed to anon and authenticated users
-- (no RLS policies), and admin writes go through the server with the secret key.

alter table public.admins
  add column role text not null default 'content'
    check (role in ('superadmin', 'content', 'tenant', 'analyst')),
  -- a tenant manages exactly one store; deleting that store is refused until the tenant is moved
  add column store_id uuid references public.stores(id) on delete restrict;

alter table public.admins
  add constraint admins_tenant_has_store check (role <> 'tenant' or store_id is not null);

comment on column public.admins.role is
  'superadmin: everything · content: stores and promotions · tenant: own store and its promotions · analyst: reports only';
