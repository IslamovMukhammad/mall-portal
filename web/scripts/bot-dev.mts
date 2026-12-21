/**
 * Run the bot on your computer with long polling (no webhook, no deploy).
 *   npm run bot:dev
 * Use a separate DEV bot from BotFather in web/.env.local: a bot that has a webhook
 * (the production bot) cannot be polled at the same time.
 */
import { createBot } from "../src/bot/bot";
import { realDeps } from "../src/bot/deps";

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error("TELEGRAM_BOT_TOKEN is empty in web/.env.local. See docs/DEPLOY.md, section 'Telegram bot'.");
  process.exit(1);
}

const bot = createBot(token, realDeps());
const info = await bot.api.getWebhookInfo();
if (info.url) {
  console.error(
    `This bot has a webhook (${new URL(info.url).host}), so it is the production bot.\n` +
      "Put a separate dev bot's token in web/.env.local (docs/DEPLOY.md, 'Telegram bot').",
  );
  process.exit(1);
}

await bot.start({
  allowed_updates: ["message", "callback_query"],
  onStart: (me) => console.log(`@${me.username} is running locally. Write to it in Telegram. Ctrl+C to stop.`),
});
