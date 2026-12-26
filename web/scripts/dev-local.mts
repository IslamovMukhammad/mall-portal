/**
 * npm run dev:local — the website and admin panel on http://localhost:3200 with an
 * in-memory copy of the database (local/fake-supabase.mts). Nothing here reaches the
 * live project: every address and key below is a local one.
 */
import { spawn } from "node:child_process";
import { LOCAL, LOCAL_USERS } from "../local/accounts";
import { startFakeSupabase } from "../local/fake-supabase";

const PORT = process.env.PORT ?? "3200";
const API = LOCAL.port;
await startFakeSupabase(API);
console.log(`local database: http://127.0.0.1:${API}\nsign in at http://localhost:${PORT}/admin/login\n  password: ${LOCAL.password}`);
for (const [role, email] of Object.entries(LOCAL_USERS)) console.log(`  ${role.padEnd(11)} ${email}`);

const next = spawn("npx", ["next", "dev", "-p", PORT], {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${API}`,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: LOCAL.publishable,
    SUPABASE_SECRET_KEY: LOCAL.secret,
    NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}`,
    // empty on purpose, so values from .env.local are not used
    UPSTASH_REDIS_REST_URL: "",
    UPSTASH_REDIS_REST_TOKEN: "",
    TELEGRAM_BOT_TOKEN: "",
    TELEGRAM_WEBHOOK_SECRET: "",
    CRON_SECRET: LOCAL.secret,
    COUPON_HOLDER_SECRET: LOCAL.secret,
  },
});
next.on("exit", (code) => process.exit(code ?? 0));
for (const s of ["SIGINT", "SIGTERM"] as const) process.on(s, () => next.kill(s));
