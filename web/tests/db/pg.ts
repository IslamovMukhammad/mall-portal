import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";

export const supabaseDir = fileURLToPath(new URL("../../supabase/", import.meta.url));

/** The parts of a Supabase project our SQL relies on: roles, auth.users and storage.buckets. */
export const SUPABASE_STUB = `
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  create schema auth; create schema storage;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text unique);
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`;

/** The same order as the real project: 0001 and the seed first, the later migrations on top of the data. */
export async function freshDb(): Promise<PGlite> {
  const db = await PGlite.create();
  await db.exec(SUPABASE_STUB);
  const [first, ...rest] = readdirSync(`${supabaseDir}migrations`).filter((f) => f.endsWith(".sql")).sort();
  await db.exec(readFileSync(`${supabaseDir}migrations/${first}`, "utf8"));
  await db.exec(readFileSync(`${supabaseDir}seed.sql`, "utf8"));
  for (const f of rest) await db.exec(readFileSync(`${supabaseDir}migrations/${f}`, "utf8"));
  return db;
}

export async function rows<T = Record<string, unknown>>(db: PGlite, sql: string, params: unknown[] = []): Promise<T[]> {
  return (await db.query<T>(sql, params)).rows;
}

/** Run as a database role, the way the Supabase API does. */
export async function as<T>(db: PGlite, role: "anon" | "authenticated" | "service_role", run: () => Promise<T>, adminId?: string): Promise<T> {
  await db.exec(`set role ${role}`);
  await db.query("select set_config('request.headers', $1, false)", [adminId ? JSON.stringify({ "x-admin-id": adminId }) : ""]);
  try {
    return await run();
  } finally {
    await db.exec("reset role; reset request.headers");
  }
}
