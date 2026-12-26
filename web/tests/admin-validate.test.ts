import { beforeAll, describe, expect, it } from "vitest";
import { changes, type AuditRow } from "@/lib/admin/audit";
import { addDays, dayEnd, dayStart, lastDay, showTime, toDay } from "@/lib/admin/dates";
import { explainDbError, foreignMedia, mediaFile, parseForm, promoState, promotionSchema, slugify, storeSchema, tenantStoreSchema } from "@/lib/admin/validate";
import { untilLabel } from "@/lib/promotions";

const form = (o: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) f.set(k, v);
  return f;
};
const MEDIA = "https://x.supabase.co/storage/v1/object/public/media/";
const S1 = "11111111-1111-4111-8111-111111111111", S2 = "22222222-2222-4222-8222-222222222222";
const file = (store: string, n = 1) => `${MEDIA}stores/${store}/${String(n).repeat(8)}-aaaa-4aaa-8aaa-aaaaaaaaaaaa.jpg`;
beforeAll(() => void (process.env.NEXT_PUBLIC_SUPABASE_URL = "https://x.supabase.co"));

describe("store form", () => {
  const names = Object.keys(storeSchema.shape);
  const good = { name: " Nord Sport ", category_id: "7", unit_code: "3-04", status: "active", product_types: "krossovka, etik,\nkrossovka,", telegram: "https://t.me/nordsport", instagram: "@nord.sport", phone: "+998 90 123-45-67" };

  it("cleans what people paste", () => {
    const { data } = parseForm(storeSchema, form(good), names);
    expect(data).toMatchObject({ name: "Nord Sport", category_id: 7, product_types: ["krossovka", "etik"], telegram: "nordsport", instagram: "nord.sport", hours: null, photos: [], logo_url: null });
  });

  it("names every field that is wrong", () => {
    const { state } = parseForm(storeSchema, form({ ...good, name: "", category_id: "", unit_code: "9-99", status: "boshqa", phone: "qo'ng'iroq" }), names);
    expect(Object.keys(state!.fields!).sort()).toEqual(["category_id", "name", "phone", "status", "unit_code"]);
  });

  it("shows only pictures from our own storage", () => {
    expect(parseForm(storeSchema, form({ ...good, logo_url: "https://evil.example/x.png" }), names).state!.fields).toHaveProperty("logo_url");
    expect(parseForm(storeSchema, form({ ...good, photos: `${file(S1, 1)}\n${file(S1, 2)}` }), names).data!.photos).toHaveLength(2);
    // demo pictures that ship with the site survive a save, but no other path of the site does
    expect(parseForm(storeSchema, form({ ...good, photos: "/images/stores/nord-sport.jpg" }), names).data!.photos).toHaveLength(1);
    for (const bad of ["/images/stores/../../admin.jpg", "/images/stores/x.svg", "//evil.example/images/stores/x.jpg"]) expect(parseForm(storeSchema, form({ ...good, photos: bad }), names).state!.fields).toHaveProperty("photos");
  });

  it("drops the fields a tenant may not change", () => {
    const { data } = parseForm(tenantStoreSchema, form({ ...good, hours: "9–21" }), Object.keys(tenantStoreSchema.shape));
    expect(data).toHaveProperty("hours", "9–21");
    for (const k of ["name", "status", "unit_code", "category_id"]) expect(data).not.toHaveProperty(k);
  });

  it("refuses a tenant another store's picture, but keeps the ones already there", () => {
    expect(foreignMedia([file(S1), null], [], S1)).toBe(false);
    expect(foreignMedia([file(S2)], [], S1)).toBe(true);
    expect(foreignMedia([file(S2)], [file(S2)], S1)).toBe(false);
  });

  it("accepts only the exact address the uploader makes", () => {
    expect(mediaFile(file(S1))).toMatchObject({ folder: S1 });
    for (const bad of [`stores/${S1}/../${S2}/x.jpg`, `stores/${S1}/%2e%2e/x.jpg`, `${file(S1).slice(MEDIA.length)}?x=1`, `stores/${S1}/a.svg`, "", "secret.txt"]) {
      expect(mediaFile(MEDIA + bad)).toBeNull();
    }
  });
});

describe("slugify", () => {
  it.each([["Uy Go'zali", "uy-gozali"], ["Choynak & Co", "choynak-co"], ["Норд спорт", "nord-sport"], ["Ўйинчоқлар", "oyinchoqlar"], ["!!!", "dokon"]])("%s → %s", (a, b) => expect(slugify(a)).toBe(b));
});

describe("promotion form", () => {
  const good = { store_id: "", title_uz: "Yangi yil", starts: "2026-12-26", ends: "2026-12-31", is_published: "on" };
  const names = ["store_id", "title_uz", "description_uz", "conditions_uz", "image_url", "starts", "ends", "is_published"];

  it("runs through the whole last day in Tashkent", () => {
    const { data } = parseForm(promotionSchema, form(good), names);
    expect(data).toMatchObject({ store_id: null, is_published: true, starts_at: "2026-12-25T19:00:00.000Z", ends_at: "2026-12-31T19:00:00.000Z" });
    expect(untilLabel({ ends_at: data!.ends_at })).toBe("31-dekabrgacha");
    expect(parseForm(promotionSchema, form({ ...good, is_published: "" }), names).data!.is_published).toBe(false);
  });

  it("refuses an end before the start", () => {
    expect(parseForm(promotionSchema, form({ ...good, ends: "2026-12-25" }), names).state!.fields).toHaveProperty("ends");
    expect(parseForm(promotionSchema, form({ ...good, ends: "2026-12-26" }), names).state).toBeNull();
    expect(parseForm(promotionSchema, form({ ...good, starts: "2026-02-31x" }), names).state!.fields).toHaveProperty("starts");
  });

  it("knows each state", () => {
    const now = Date.parse("2026-12-26T10:00Z");
    const p = { is_published: true, pending_review: false, starts_at: "2026-12-20T00:00Z", ends_at: "2026-12-30T00:00Z" };
    expect(promoState(p, now)).toBe("active");
    expect(promoState({ ...p, starts_at: "2026-12-27T00:00Z" }, now)).toBe("planned");
    expect(promoState({ ...p, is_published: false }, now)).toBe("hidden");
    expect(promoState({ ...p, is_published: false, pending_review: true }, now)).toBe("pending");
    expect(promoState({ ...p, pending_review: true, ends_at: "2026-12-21T00:00Z" }, now)).toBe("ended");
  });
});

describe("dates, errors and the log in words", () => {
  it("converts Tashkent days both ways", () => {
    expect(toDay(dayStart("2026-12-26"))).toBe("2026-12-26");
    expect(lastDay(dayEnd("2026-12-31"))).toBe("2026-12-31");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(showTime("2026-12-31T20:30:00Z")).toBe("01.01.2027, 01:30");
  });

  it("explains refusals and leaves real errors alone", () => {
    expect(explainDbError({ message: "promo_limit", details: "3" })).toContain("3 ta");
    expect(explainDbError({ message: 'duplicate key value violates unique constraint "stores_unit_code_live"', code: "23505" })).toContain("joyda");
    expect(explainDbError({ message: "connection reset" })).toBeNull();
  });

  it("describes a change without internal ids", () => {
    const row: AuditRow = { id: 1, user_email: "a", action: "update", entity: "stores", label: "X", created_at: "", diff: { status: ["active", "closed"], is_temporarily_closed: [false, true], category_id: [1, 2], phone: [null, "1"] } };
    expect(changes(row)).toEqual([
      { field: "Holati", from: "Ishlayapti", to: "Vaqtincha yopiq" },
      { field: "Telefon", from: "bo'sh", to: "1" },
    ]);
  });
});
