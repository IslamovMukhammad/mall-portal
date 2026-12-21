import { Bot, InlineKeyboard, Keyboard, type Context } from "grammy";
import type { BotFullInfo } from "grammy/types";
import type { Catalog, PromotionWithStore } from "@/lib/catalog-source";
import { filterCatalog } from "@/lib/catalog";
import type { AppEvent } from "@/lib/events";
import type { CatalogStore, Settings } from "@/lib/types";
import {
  ASK_QUERY,
  MENU,
  contactText,
  links,
  notFoundText,
  promotionsText,
  resultsHeader,
  shorten,
  storeCardText,
  visitText,
  welcomeText,
} from "@/bot/format";

/** Everything the bot needs from the outside world; tests pass fakes. */
export type BotDeps = {
  loadCatalog: () => Promise<Catalog>;
  loadPromotions: (stores: CatalogStore[]) => Promise<PromotionWithStore[]>;
  loadSettings: () => Promise<Settings>;
  recordEvent: (e: AppEvent) => Promise<void>;
  /** true = allowed. The key is already anonymised (hashed chat id). */
  allow: (key: string) => Promise<boolean>;
  hashChatId: (id: number) => string;
  siteUrl: string;
};

const MAX_BUTTONS = 8;
const MAX_QUERY = 100;

export function mainMenu() {
  return new Keyboard()
    .text(MENU.find)
    .text(MENU.promos)
    .row()
    .text(MENU.categories)
    .text(MENU.map)
    .row()
    .text(MENU.visit)
    .text(MENU.contact)
    .resized()
    .persistent();
}

export function createBot(token: string, deps: BotDeps, botInfo?: BotFullInfo) {
  const bot = new Bot(token, botInfo ? { botInfo } : undefined);
  const link = links(deps.siteUrl);
  const html = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };

  // Rate limit first: 20 updates a minute per chat. Over the limit, updates are dropped quietly.
  bot.use(async (ctx, next) => {
    const id = ctx.chat?.id;
    if (id !== undefined && !(await deps.allow(`bot:${deps.hashChatId(id)}`))) return;
    await next();
  });

  async function sendStoreCard(ctx: Context, store: CatalogStore, promoStoreIds: string[]) {
    const keyboard = new InlineKeyboard()
      .url("🗺 Xaritada ko'rish", link.storeOnMap(store.slug))
      .url("Saytda ochish", link.store(store.slug));
    await ctx.reply(storeCardText(store, promoStoreIds.includes(store.id)), { ...html, reply_markup: keyboard });
    await deps.recordEvent({ type: "store_view", source: "bot", store_id: store.id });
  }

  async function search(ctx: Context, rawQuery: string) {
    const query = rawQuery.trim().slice(0, MAX_QUERY);
    const catalog = await deps.loadCatalog();
    const results = filterCatalog(catalog.stores, { q: query }, catalog.promoStoreIds);
    await deps.recordEvent({
      type: results.length ? "search" : "search_zero",
      source: "bot",
      query,
      results_count: results.length,
    });
    if (!results.length) {
      await ctx.reply(notFoundText(query), html);
      return;
    }
    if (results.length === 1) {
      await sendStoreCard(ctx, results[0], catalog.promoStoreIds);
      return;
    }
    const keyboard = new InlineKeyboard();
    for (const s of results.slice(0, MAX_BUTTONS)) {
      keyboard.text(shorten(`${s.unit_code} · ${s.name}`), `store:${s.slug}`).row();
    }
    if (results.length > MAX_BUTTONS) keyboard.url(`Hammasi saytda (${results.length})`, link.search(query));
    await ctx.reply(resultsHeader(query, results.length), { ...html, reply_markup: keyboard });
  }

  // /start, also with a deep link: t.me/<bot>?start=store_<slug>
  bot.command("start", async (ctx) => {
    const settings = await deps.loadSettings();
    await ctx.reply(welcomeText(settings.mall_name), { ...html, reply_markup: mainMenu() });
    const payload = ctx.match?.trim();
    if (payload?.startsWith("store_")) {
      const slug = payload.slice("store_".length);
      const catalog = await deps.loadCatalog();
      const store = catalog.stores.find((s) => s.slug === slug);
      if (store) await sendStoreCard(ctx, store, catalog.promoStoreIds);
    }
  });

  bot.command("help", async (ctx) => {
    const settings = await deps.loadSettings();
    await ctx.reply(welcomeText(settings.mall_name), { ...html, reply_markup: mainMenu() });
  });

  bot.hears(MENU.find, (ctx) => ctx.reply(ASK_QUERY, html));

  bot.hears(MENU.promos, async (ctx) => {
    const catalog = await deps.loadCatalog();
    const promos = await deps.loadPromotions(catalog.stores);
    const keyboard = new InlineKeyboard();
    for (const p of promos.slice(0, MAX_BUTTONS)) keyboard.url(shorten(p.title_uz), link.promotion(p.id)).row();
    keyboard.url("Barcha aksiyalar saytda", link.promotions());
    await ctx.reply(promotionsText(promos), { ...html, reply_markup: keyboard });
  });

  bot.hears(MENU.categories, async (ctx) => {
    const { categories, stores } = await deps.loadCatalog();
    const keyboard = new InlineKeyboard();
    let inRow = 0;
    for (const c of categories) {
      const n = stores.filter((s) => s.category_id === c.id).length;
      if (!n) continue;
      keyboard.text(`${c.icon ?? ""} ${c.name_uz} (${n})`.trim(), `cat:${c.slug}`);
      if (++inRow % 2 === 0) keyboard.row();
    }
    await ctx.reply("Toifani tanlang:", { reply_markup: keyboard });
  });

  bot.hears(MENU.map, async (ctx) => {
    const { floors } = await deps.loadCatalog();
    const keyboard = new InlineKeyboard();
    for (const f of floors) keyboard.url(`${f.level}-qavat`, link.floor(f.level));
    keyboard.row().url("Butun xarita", link.map());
    await ctx.reply("Qavatlar xaritasi saytda ochiladi. Qavatni tanlang:", { reply_markup: keyboard });
  });

  bot.hears(MENU.visit, async (ctx) => {
    const settings = await deps.loadSettings();
    const keyboard = settings.map_url ? new InlineKeyboard().url("Yo'l xaritasi", settings.map_url) : undefined;
    await ctx.reply(visitText(settings), { ...html, reply_markup: keyboard });
  });

  bot.hears(MENU.contact, async (ctx) => {
    await ctx.reply(contactText(await deps.loadSettings()), html);
  });

  // A category chosen from the list
  bot.callbackQuery(/^cat:([a-z0-9-]{1,40})$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const slug = ctx.match[1];
    const { stores, categories } = await deps.loadCatalog();
    const category = categories.find((c) => c.slug === slug);
    const inCategory = stores.filter((s) => s.category.slug === slug);
    if (!category || !inCategory.length) {
      await ctx.reply("Bu toifada hozir do'kon yo'q.");
      return;
    }
    const keyboard = new InlineKeyboard();
    for (const s of inCategory.slice(0, MAX_BUTTONS)) keyboard.text(shorten(`${s.unit_code} · ${s.name}`), `store:${s.slug}`).row();
    keyboard.url("Xaritada belgilash", `${link.map()}?toifa=${slug}`).url("Saytda", link.category(slug));
    await ctx.reply(`${category.icon ?? ""} <b>${category.name_uz}</b>: ${inCategory.length} ta do'kon`.trim(), {
      ...html,
      reply_markup: keyboard,
    });
  });

  // A store chosen from a list
  bot.callbackQuery(/^store:([a-z0-9-]{1,60})$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const catalog = await deps.loadCatalog();
    const store = catalog.stores.find((s) => s.slug === ctx.match[1]);
    if (store) await sendStoreCard(ctx, store, catalog.promoStoreIds);
    else await ctx.reply("Bu do'kon endi ro'yxatda yo'q.");
  });

  // Anything else typed is a search.
  bot.on("message:text", (ctx) => search(ctx, ctx.message.text));

  // Unknown buttons (an old message after a deploy): just close the spinner.
  bot.on("callback_query:data", (ctx) => ctx.answerCallbackQuery());

  bot.catch((err) => {
    console.error("bot error:", err.error instanceof Error ? err.error.message : err.error);
  });

  return bot;
}
