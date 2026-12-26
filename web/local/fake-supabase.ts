/**
 * A stand-in for Supabase on this computer: the real migrations and seed in PGlite
 * (Postgres inside Node) behind the few HTTP endpoints supabase-js calls. It lets us
 * open the admin panel with every role, and run browser tests, without touching the
 * live project. Data lives in memory: a restart gives a clean mall. Never deployed.
 *
 * Supports only what the app uses: filters eq/neq/gte/gt/lte/lt/in/is/ilike, order,
 * limit/offset, count, insert/update/delete/upsert, rpc, password sign-in and storage.
 */
import { createHmac, randomUUID } from "node:crypto";
import { createServer, type IncomingMessage } from "node:http";
import { PGlite, type Transaction } from "@electric-sql/pglite";
import { freshDb } from "../tests/db/pg";
import { LOCAL, LOCAL_USERS } from "./accounts";
import { seedEvents } from "./seed-events";

const ident = (s: string) => {
  if (!/^[a-z_][a-z0-9_]*$/.test(s)) throw new Error(`bad identifier ${s}`);
  return `"${s}"`;
};
const OPS: Record<string, string> = { eq: "=", neq: "<>", gte: ">=", gt: ">", lte: "<=", lt: "<", ilike: "ilike" };

function where(params: URLSearchParams, args: unknown[]) {
  const parts: string[] = [];
  for (const [key, raw] of params) {
    if (["select", "order", "limit", "offset", "on_conflict", "columns"].includes(key)) continue;
    const [op, ...rest] = raw.split(".");
    const value = rest.join(".");
    if (op === "is") parts.push(`${ident(key)} is ${value === "null" ? "null" : value === "true" ? "true" : "false"}`);
    else if (op === "not") parts.push(`${ident(key)} is not null`);
    else if (op === "in") {
      const list = value.slice(1, -1).split(",").map((v) => v.replace(/^"|"$/g, ""));
      parts.push(list[0] === "" ? "false" : `${ident(key)}::text in (${list.map((v) => `$${args.push(v)}`).join(",")})`);
    } else if (op === "ov") parts.push(`${ident(key)} && $${args.push(value)}::text[]`);
    else if (OPS[op]) parts.push(`${ident(key)} ${OPS[op]} $${args.push(op === "ilike" ? value.replaceAll("*", "%") : value)}`);
    else throw new Error(`filter ${op} is not supported by the local stand-in`);
  }
  return parts.length ? ` where ${parts.join(" and ")}` : "";
}

const columns = (select: string | null) => (!select || select === "*" ? "*" : select.split(",").map((c) => ident(c.trim())).join(","));

async function rest(tx: Transaction, req: IncomingMessage, url: URL, body: unknown) {
  const name = url.pathname.replace("/rest/v1/", "");
  const prefer = String(req.headers.prefer ?? "");
  const args: unknown[] = [];
  const json = async (sql: string) => (await tx.query<{ r: unknown }>(sql, args)).rows[0].r;

  if (name.startsWith("rpc/")) {
    const call = Object.entries((body as object) ?? {}).map(([k, v]) => `${ident(k)} => $${args.push(v)}`);
    return { data: await json(`select public.${ident(name.slice(4))}(${call.join(",")}) as r`) };
  }
  const table = `public.${ident(name)}`;
  const select = columns(url.searchParams.get("select"));

  if (req.method === "GET" || req.method === "HEAD") {
    const w = where(url.searchParams, args);
    const total = prefer.includes("count=") ? Number(await json(`select count(*) as r from ${table}${w}`)) : undefined;
    const order = url.searchParams.get("order")?.split(",").map((o) => `${ident(o.split(".")[0])} ${o.includes(".desc") ? "desc" : "asc"}${o.includes("nullslast") ? " nulls last" : ""}`);
    const page = ["limit", "offset"].map((k) => (url.searchParams.get(k) ? ` ${k} ${Number(url.searchParams.get(k))}` : "")).join("");
    const data = req.method === "HEAD" ? [] : await json(`select coalesce(jsonb_agg(to_jsonb(t)), '[]') as r from (select ${select} from ${table}${w}${order ? ` order by ${order.join(",")}` : ""}${page || " limit 1000"}) t`);
    return { data, total };
  }

  let sql: string;
  if (req.method === "POST") {
    const list = Array.isArray(body) ? body : [body];
    const cols = [...new Set(list.flatMap((r) => Object.keys(r as object)))].map(ident).join(",");
    args.push(JSON.stringify(list));
    sql = `insert into ${table} (${cols}) select ${cols} from jsonb_populate_recordset(null::${table}, $1::jsonb)`;
    if (prefer.includes("resolution=")) {
      const key = (url.searchParams.get("on_conflict") ?? "id").split(",").map(ident).join(",");
      const set = cols.split(",").map((c) => `${c} = excluded.${c}`).join(",");
      sql += ` on conflict (${key}) do ${prefer.includes("ignore-duplicates") ? "nothing" : `update set ${set}`}`;
    }
  } else if (req.method === "PATCH") {
    const cols = Object.keys(body as object).map(ident).join(",");
    args.push(JSON.stringify(body));
    sql = `update ${table} set (${cols}) = (select ${cols} from jsonb_populate_record(null::${table}, $1::jsonb))${where(url.searchParams, args)}`;
  } else sql = `delete from ${table}${where(url.searchParams, args)}`;

  if (!prefer.includes("return=representation")) {
    await tx.query(sql, args);
    return { data: null };
  }
  return { data: await json(`with t as (${sql} returning *) select coalesce(jsonb_agg(to_jsonb(x)), '[]') as r from (select ${select} from t) x`) };
}

const b64 = (v: unknown) => Buffer.from(JSON.stringify(v)).toString("base64url");
function token(user: { id: string; email: string }) {
  const now = Math.floor(Date.now() / 1000);
  const head = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: user.id, email: user.email, role: "authenticated", aud: "authenticated", iat: now, exp: now + 3600, session_id: randomUUID() })}`;
  return `${head}.${createHmac("sha256", LOCAL.secret).update(head).digest("base64url")}`;
}

type User = { id: string; email: string; aud: string; role: string };

async function build(): Promise<{ db: PGlite; users: Map<string, User> }> {
  const db = await freshDb();
  const users = new Map<string, User>();
  for (const [role, email] of Object.entries(LOCAL_USERS)) {
    const id = (await db.query<{ id: string }>("insert into auth.users (email) values ($1) returning id", [email])).rows[0].id;
    users.set(id, { id, email, aud: "authenticated", role: "authenticated" });
    if (role !== "nobody") {
      await db.query("insert into public.admins (user_id, email, role, store_id) values ($1, $2, $3, case when $3 = 'tenant' then (select id from public.stores where slug = 'nord-sport') end)", [id, email, role]);
    }
  }
  await seedEvents(db);
  return { db, users };
}

export async function startFakeSupabase(port: number): Promise<{ close: () => void }> {
  const first = await build();
  let db = first.db;
  const users = first.users;
  const snapshot = await db.dumpDataDir("none");
  const files = new Map<string, { type: string; body: Buffer; created: string }>();
  const byToken = (t?: string) => {
    const [h, p, s] = (t ?? "").split(".");
    if (!s || createHmac("sha256", LOCAL.secret).update(`${h}.${p}`).digest("base64url") !== s) return undefined;
    return users.get(JSON.parse(Buffer.from(p, "base64url").toString()).sub);
  };

  const server = createServer(async (req, res) => {
    const url = new URL(req.url!, `http://${req.headers.host}`);
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const raw = Buffer.concat(chunks);
    const send = (status: number, data?: unknown, headers: Record<string, string> = {}) => {
      res.writeHead(status, { "content-type": "application/json", ...headers });
      res.end(data === undefined || req.method === "HEAD" ? undefined : JSON.stringify(data));
    };
    try {
      if (url.pathname.startsWith("/storage/v1/object/public/")) {
        const f = files.get(url.pathname.slice("/storage/v1/object/public/".length));
        if (!f) return send(404, { message: "not found" });
        res.writeHead(200, { "content-type": f.type });
        return void res.end(f.body);
      }
      const secret = req.headers.apikey === LOCAL.secret;
      if (url.pathname === "/local/reset" && secret) {
        // Browser tests start from the same clean mall. The ids stay the same, as in a real
        // project, because the website keeps them in its cache.
        db = await PGlite.create({ loadDataDir: snapshot });
        return send(204);
      }
      if (url.pathname.startsWith("/storage/v1/object/")) {
        if (!secret) return send(403, { message: "new row violates row-level security policy" });
        const path = url.pathname.slice("/storage/v1/object/".length);
        if (path.startsWith("list/")) {
          const at = `${path.slice(5)}/${JSON.parse(raw.toString()).prefix}/`;
          const names = new Map([...files].filter(([k]) => k.startsWith(at)).map(([k, f]) => [k.slice(at.length).split("/")[0], { file: !k.slice(at.length).includes("/"), created: f.created }]));
          return send(200, [...names].map(([name, f]) => ({ name, id: f.file ? name : null, created_at: f.file ? f.created : null })));
        }
        if (req.method === "DELETE") {
          for (const p of (JSON.parse(raw.toString()).prefixes ?? []) as string[]) files.delete(`${path}/${p}`);
          return send(200, []);
        }
        files.set(path, { type: String(req.headers["content-type"]), body: raw, created: new Date().toISOString() });
        return send(200, { Id: randomUUID(), Key: path });
      }
      const body = raw.length ? JSON.parse(raw.toString()) : undefined;

      if (url.pathname.startsWith("/auth/v1/")) {
        const bearer = req.headers.authorization?.replace("Bearer ", "");
        switch (url.pathname.slice("/auth/v1/".length)) {
          case "token": {
            const user =
              url.searchParams.get("grant_type") === "password"
                ? [...users.values()].find((u) => u.email === body.email && body.password === LOCAL.password)
                : byToken(body.refresh_token);
            if (!user) return send(400, { code: "invalid_credentials", message: "Invalid login credentials" });
            const t = token(user);
            return send(200, { access_token: t, refresh_token: t, token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user });
          }
          case "user": {
            const user = byToken(bearer);
            return user ? send(200, user) : send(401, { message: "invalid token" });
          }
          case "logout":
            return send(204);
          case ".well-known/jwks.json":
            return send(200, { keys: [] });
        }
        return send(404, { message: `no local endpoint for ${url.pathname}` });
      }

      const { data, total } = await db.transaction(async (tx) => {
        await tx.query("select set_config('request.headers', $1, true)", [JSON.stringify({ "x-admin-id": req.headers["x-admin-id"] })]);
        await tx.exec(`set local role ${secret ? "service_role" : "anon"}`);
        return rest(tx, req, url, body) as Promise<{ data: unknown; total?: number }>;
      });
      const headers: Record<string, string> = total === undefined ? {} : { "content-range": `0-${Math.max(0, (data as unknown[]).length - 1)}/${total}` };
      if (String(req.headers.accept).includes("vnd.pgrst.object")) {
        const list = data as unknown[];
        return list.length === 1 ? send(200, list[0]) : send(406, { code: "PGRST116", message: "not a single row", details: `The result contains ${list.length} rows` });
      }
      send(data === null ? 204 : 200, data === null ? undefined : data, headers);
    } catch (e) {
      const err = e as { code?: string; message: string; detail?: string };
      send(err.code === "23505" ? 409 : 400, { code: err.code ?? "local", message: err.message, details: err.detail ?? null, hint: null });
    }
  });
  await new Promise<void>((ok) => server.listen(port, "127.0.0.1", ok));
  return { close: () => void server.close() };
}
