import { webhookCallback } from "grammy";
import { createBot } from "@/bot/bot";
import { realDeps } from "@/bot/deps";
import { secretMatches } from "@/lib/secret";

// POST /api/telegram — Telegram calls this for every message to the bot (webhook).
// The X-Telegram-Bot-Api-Secret-Token header is checked here first, before grammY runs:
// grammY would otherwise call Telegram's getMe for every unauthenticated request.
// grammY checks it again (defence in depth).

let handler: ((req: Request) => Promise<Response>) | null = null;

function getHandler() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secretToken = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!token || !secretToken) return null;
  if (!handler) {
    const bot = createBot(token, realDeps());
    // onTimeout "return": answer Telegram in time even if a reply is slow, so it does not resend the update.
    handler = webhookCallback(bot, "std/http", { secretToken, onTimeout: "return", timeoutMilliseconds: 9_000 });
  }
  return handler;
}

export async function POST(request: Request) {
  const h = getHandler();
  if (!h) return new Response("Bot is not configured", { status: 503 });
  if (!secretMatches(request.headers.get("x-telegram-bot-api-secret-token"), process.env.TELEGRAM_WEBHOOK_SECRET!)) {
    return new Response(null, { status: 401 });
  }
  return h(request);
}
