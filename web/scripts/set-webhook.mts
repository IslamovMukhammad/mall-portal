/**
 * Connect the PRODUCTION bot to the deployed site (run once, and after changing the URL or secret):
 *   npm run bot:set-webhook
 * Reads web/.env.production.local: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET, NEXT_PUBLIC_SITE_URL.
 * The same three values must also be set in Vercel → Settings → Environment Variables.
 */
import { Bot } from "grammy";

const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
const site = process.env.NEXT_PUBLIC_SITE_URL;
if (!token || !secret || !site?.startsWith("https://")) {
  console.error("Need TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET and an https NEXT_PUBLIC_SITE_URL in web/.env.production.local");
  process.exit(1);
}

const bot = new Bot(token);
const url = `${site.replace(/\/$/, "")}/api/telegram`;
await bot.api.setWebhook(url, {
  secret_token: secret,
  allowed_updates: ["message", "callback_query"],
  drop_pending_updates: true,
});
await bot.api.setMyCommands([
  { command: "start", description: "Boshlash va menyu" },
  { command: "help", description: "Yordam" },
  { command: "ochirish", description: "Ma'lumotlarimni o'chirish" },
]);
const info = await bot.api.getWebhookInfo();
const me = await bot.api.getMe();
console.log(`@${me.username} → ${info.url}`);
console.log(`pending updates: ${info.pending_update_count}${info.last_error_message ? `, last error: ${info.last_error_message}` : ""}`);
