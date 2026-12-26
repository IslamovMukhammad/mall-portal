import { describe, expect, it } from "vitest";
import type { Update } from "grammy/types";
import { createBot, type BotDeps } from "@/bot/bot";
import { MENU, escapeHtml } from "@/bot/format";
import type { Catalog } from "@/lib/catalog-source";
import type { AppEvent } from "@/lib/events";
import type { CatalogStore } from "@/lib/types";

// ── fake data ──────────────────────────────────────────────
const sport = { id: 7, slug: "sport", name_uz: "Sport", icon: "🏃", sort: 7 };
const shoes = { id: 4, slug: "poyabzal", name_uz: "Poyabzal", icon: "👟", sort: 4 };
const floor = (level: number) => ({ id: level, level, name_uz: `${level}-qavat` });
function store(id: string, name: string, c: typeof sport, level: number, extra: Partial<CatalogStore> = {}): CatalogStore {
  return {
    id, slug: id, name, category_id: c.id, floor_id: level, unit_code: `${level}-0${id.length % 9}`,
    short_description_uz: null, description_uz: null, product_types: [], origin: null, aliases: [],
    logo_url: null, photos: [], phone: "+998 00 000 00 01", telegram: null, instagram: null, hours: "10:00–22:00",
    is_temporarily_closed: false, category: c, floor: floor(level), ...extra,
  };
}
const catalog: Catalog = {
  stores: [
    store("nord-sport", "Nord Sport", sport, 3, { aliases: ["Норд спорт"], product_types: ["Krossovka"] }),
    store("step-line", "Step Line", shoes, 1, { product_types: ["Krossovka"] }),
    store("evil", "<b>Evil</b> & Co", shoes, 1),
  ],
  categories: [shoes, sport],
  floors: [floor(1), floor(2), floor(3)],
  promoStoreIds: ["nord-sport"],
};

// ── harness: a bot whose Telegram API calls are captured, never sent ──
const COUPON = { id: "11111111-1111-4111-8111-111111111111", store_id: "nord-sport", title: "Sport <−15%>", percent: 15, conditions: "Bitta xarid", ends_at: "2026-12-31T19:00:00Z" };
function setup(opts: { allow?: boolean; chat?: "private" | "group" } = {}) {
  const consents = new Set<string>();
  const forgotten: string[] = [];
  const calls: { method: string; payload: Record<string, unknown> }[] = [];
  const events: AppEvent[] = [];
  const deps: BotDeps = {
    loadCatalog: async () => catalog,
    loadPromotions: async () => [],
    loadSettings: async () => ({
      mall_name: "Infinity Mall", tagline_uz: null, address_uz: "Toshkent", hours_uz: "10:00–22:00",
      phone: "+998 00 000 00 00", telegram: null, instagram: null, map_url: null,
    }),
    recordEvent: async (e) => void events.push(e),
    allow: async () => opts.allow ?? true,
    hashChatId: (id) => `h${id}`,
    siteUrl: "https://example.test",
    holderOf: (id) => `holder-${id}`,
    loadCoupons: async () => [COUPON],
    issueCoupon: async (_id, holder) => (consents.has(holder) ? { status: "ok", code: "AB2CD3EF" } : { status: "no_consent" }),
    giveConsent: async (holder) => void consents.add(holder),
    forget: async (holder) => void (consents.delete(holder), forgotten.push(holder)),
  };
  const bot = createBot("123:TEST", deps, {
    id: 1, is_bot: true, first_name: "Mall", username: "mall_test_bot", can_join_groups: false,
    can_read_all_group_messages: false, supports_inline_queries: false,
  } as never);
  bot.api.config.use(async (_prev, method, payload) => {
    calls.push({ method, payload: payload as Record<string, unknown> });
    return { ok: true, result: method === "sendMessage" ? { message_id: 1, date: 0, chat: { id: 42, type: "private" }, text: "" } : true } as never;
  });
  let updateId = 0;
  const chat = opts.chat === "group" ? { id: -9, type: "group" as const, title: "G" } : { id: 42, type: "private" as const, first_name: "T" };
  const from = { id: 42, is_bot: false, first_name: "T" };
  const send = (text: string) => {
    const entities = text.startsWith("/") ? [{ type: "bot_command" as const, offset: 0, length: text.split(" ")[0].length }] : undefined;
    return bot.handleUpdate({ update_id: ++updateId, message: { message_id: updateId, date: 0, chat, from, text, entities } } as Update);
  };
  const press = (data: string) =>
    bot.handleUpdate({
      update_id: ++updateId,
      callback_query: { id: String(updateId), from, chat_instance: "x", data, message: { message_id: 1, date: 0, chat, text: "" } },
    } as Update);
  const messages = () => calls.filter((c) => c.method === "sendMessage");
  return { send, press, calls, events, messages, forgotten };
}

const buttons = (m: { payload: Record<string, unknown> }) =>
  ((m.payload.reply_markup as { inline_keyboard?: { text: string; url?: string; callback_data?: string }[][] })?.inline_keyboard ?? []).flat();

// ── tests ──────────────────────────────────────────────────
describe("bot search (same search as the website)", () => {
  it("answers a single match with the store card and map / site buttons", async () => {
    const t = setup();
    await t.send("норд");
    const [card] = t.messages();
    expect(card.payload.text).toContain("<b>Nord Sport</b>");
    expect(card.payload.text).toContain("3-qavat");
    expect(card.payload.text).toContain("Aksiya bor");
    expect(buttons(card).map((b) => b.url)).toEqual([
      "https://example.test/map?store=nord-sport",
      "https://example.test/stores/nord-sport",
    ]);
    expect(t.events.map((e) => e.type)).toEqual(["search", "store_view"]);
    expect(t.events.every((e) => e.source === "bot")).toBe(true);
  });

  it("lists several matches as buttons", async () => {
    const t = setup();
    await t.send("krossovka");
    const [list] = t.messages();
    expect(list.payload.text).toContain("2 ta do'kon");
    expect(buttons(list).map((b) => b.callback_data)).toEqual(["store:nord-sport", "store:step-line"]);
  });

  it("says nothing was found and records a search_zero event", async () => {
    const t = setup();
    await t.send("elektromobil");
    expect(t.messages()[0].payload.text).toContain("topilmadi");
    expect(t.events).toEqual([{ type: "search_zero", source: "bot", query: "elektromobil", results_count: 0 }]);
  });

  it("escapes HTML from the database and from the user", async () => {
    const t = setup();
    await t.send("evil");
    expect(t.messages()[0].payload.text).toContain("&lt;b&gt;Evil&lt;/b&gt; &amp; Co");
    await t.send("<script>");
    expect(t.messages()[1].payload.text).toContain("&lt;script&gt;");
  });
});

describe("bot menu and links", () => {
  it("/start shows the welcome and the menu keyboard", async () => {
    const t = setup();
    await t.send("/start");
    const keyboard = (t.messages()[0].payload.reply_markup as { keyboard: { text: string }[][] }).keyboard.flat().map((b) => b.text);
    expect(keyboard).toContain(MENU.find);
    expect(keyboard).toContain(MENU.map);
  });

  it("/start store_<slug> (deep link from the website) opens that store's card", async () => {
    const t = setup();
    await t.send("/start store_step-line");
    expect(t.messages().map((m) => m.payload.text).join("\n")).toContain("<b>Step Line</b>");
  });

  it("categories → a category → a store", async () => {
    const t = setup();
    await t.send(MENU.categories);
    expect(buttons(t.messages()[0]).map((b) => b.callback_data)).toEqual(["cat:poyabzal", "cat:sport"]);
    await t.press("cat:sport");
    expect(buttons(t.messages()[1]).some((b) => b.url === "https://example.test/map?toifa=sport")).toBe(true);
    await t.press("store:nord-sport");
    expect(t.messages()[2].payload.text).toContain("<b>Nord Sport</b>");
    expect(t.calls.filter((c) => c.method === "answerCallbackQuery")).toHaveLength(2);
  });

  it("the map button links to each floor on the website", async () => {
    const t = setup();
    await t.send(MENU.map);
    expect(buttons(t.messages()[0]).map((b) => b.url)).toContain("https://example.test/map?qavat=2");
  });
});

describe("bot safety", () => {
  it("drops updates over the rate limit without answering", async () => {
    const t = setup({ allow: false });
    await t.send("норд");
    expect(t.calls).toHaveLength(0);
    expect(t.events).toHaveLength(0);
  });

  it("ignores button data it does not know", async () => {
    const t = setup();
    await t.press("store:../../etc");
    expect(t.messages()).toHaveLength(0);
  });

  it("escapeHtml handles all three special characters", () => {
    expect(escapeHtml(`a<b>&"c"`)).toBe(`a&lt;b&gt;&amp;"c"`);
  });
});

describe("coupons", () => {
  const texts = (t: ReturnType<typeof setup>) => t.messages().map((m) => String(m.payload.text));

  it("lists coupons, asks for consent once, then gives the code", async () => {
    const t = setup();
    await t.send(MENU.coupons);
    expect(texts(t)[0]).toContain("Sport &lt;−15%&gt;");
    expect(buttons(t.messages()[0])[0].callback_data).toBe(`coupon:${COUPON.id}`);

    await t.press(`coupon:${COUPON.id}`);
    expect(texts(t)[1]).toContain("Rozimisiz?");
    expect(buttons(t.messages()[1]).map((b) => b.callback_data ?? b.url)).toEqual([`agree:${COUPON.id}`, "https://example.test/privacy"]);

    await t.press(`agree:${COUPON.id}`);
    expect(texts(t)[2]).toContain("<code>AB2C D3EF</code>");
    expect(texts(t)[2]).toContain("31-dekabrgacha");
    await t.press(`coupon:${COUPON.id}`);
    expect(texts(t)[3]).toContain("AB2C D3EF"); // not asked again
  });

  it("opening the website's link never counts as consent", async () => {
    const t = setup();
    await t.send(`/start coupon_${COUPON.id}`);
    expect(texts(t).at(-1)).toContain("Rozimisiz?");
    expect(texts(t).join()).not.toContain("AB2C");
  });

  it("does not show a code in a group", async () => {
    const t = setup({ chat: "group" });
    await t.press(`agree:${COUPON.id}`);
    await t.press(`coupon:${COUPON.id}`);
    expect(texts(t).join()).not.toContain("AB2C");
  });

  it("deletes the person's data on request", async () => {
    const t = setup();
    await t.press(`agree:${COUPON.id}`);
    await t.send("/ochirish");
    expect(t.forgotten).toEqual(["holder-42"]);
    await t.press(`coupon:${COUPON.id}`);
    expect(texts(t).at(-1)).toContain("Rozimisiz?");
  });
});
