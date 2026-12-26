import { expect, test } from "@playwright/test";
import { LOCAL } from "../local/accounts";
import { resetMall, signInAs, visitor } from "./helpers";

test.beforeAll(resetMall);

const inDays = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);

/** What the Telegram bot does: consent, then a code for this person. */
async function takeCode(coupon: string, holder: string): Promise<{ status: string; code: string }> {
  const headers = { apikey: LOCAL.secret, "content-type": "application/json" };
  const api = `http://127.0.0.1:${LOCAL.port}/rest/v1`;
  await fetch(`${api}/bot_consents?on_conflict=holder`, { method: "POST", headers: { ...headers, prefer: "resolution=ignore-duplicates" }, body: JSON.stringify({ holder }) });
  return (await fetch(`${api}/rpc/issue_coupon`, { method: "POST", headers, body: JSON.stringify({ p_coupon: coupon, p_holder: holder }) })).json();
}

test("a coupon from the tenant's idea to the cash desk", async ({ browser }) => {
  const tenant = await signInAs(browser, "tenant");
  await tenant.goto("/admin/coupons/new");
  await tenant.getByLabel("Nomi").fill("Sinov: raketkaga −30%");
  await tenant.getByLabel("Chegirma, %").fill("95");
  await tenant.getByLabel("Oxirgi kuni").fill(inDays(30));
  await tenant.getByLabel("Nechta kod").fill("2");
  await tenant.getByRole("button", { name: "Saqlash" }).click();
  await expect(tenant.getByText("1 dan 90 gacha.")).toBeVisible();
  await tenant.getByLabel("Chegirma, %").fill("30");
  await tenant.getByRole("button", { name: "Saqlash" }).click();
  await expect(tenant.getByText("Kupon tasdiqqa yuborildi.")).toBeVisible();
  const id = new URL(tenant.url()).pathname.split("/").pop()!;
  expect((await takeCode(id, "early")).status).toBe("not_running"); // no codes before approval

  const staff = await signInAs(browser, "content");
  await staff.getByRole("link", { name: "Sinov: raketkaga −30%" }).click();
  await staff.getByRole("button", { name: "Saqlash va tasdiqlash" }).click();
  await expect(staff.getByText("Saqlandi. Botda")).toBeVisible();

  const shopper = await visitor(browser);
  await shopper.goto("/stores/nord-sport");
  await expect(shopper.getByText("Sinov: raketkaga −30%")).toBeVisible();
  await expect(shopper.getByRole("list", { name: "Kuponlar" }).getByRole("link").first()).toHaveAttribute("href", /t\.me\/.+\?start=coupon_[0-9a-f-]{36}$/);

  const { code } = await takeCode(id, "anna");
  expect((await takeCode(id, "anna")).code).toBe(code); // one per person

  // the cash desk: check, close, and the second time it is refused
  await tenant.goto("/admin/coupons/redeem");
  await tenant.getByLabel("Kupon kodi").fill(`${code.slice(0, 4).toLowerCase()} ${code.slice(4)}`);
  await tenant.getByRole("button", { name: "Tekshirish" }).click();
  await expect(tenant.getByText("−30%", { exact: true })).toBeVisible();
  await tenant.getByRole("button", { name: /kodni yopish/ }).click();
  await expect(tenant.getByText(`Kod ishlatildi: ${code}`)).toBeVisible();
  await tenant.getByLabel("Kupon kodi").fill(code);
  await tenant.getByRole("button", { name: "Tekshirish" }).click();
  await expect(tenant.getByText("Bu kod avval ishlatilgan.")).toBeVisible();

  // once people hold codes the discount cannot shrink
  await staff.goto(`/admin/coupons/${id}`);
  await staff.getByLabel("Chegirma, %").fill("10");
  await staff.getByRole("button", { name: "Saqlash" }).click();
  await expect(staff.getByText("chegirmani kamaytirib bo'lmaydi")).toBeVisible();

  // the mall stops it: the tenant can neither raise the discount nor bring the codes back
  const second = await takeCode(id, "boris");
  await staff.goto(`/admin/coupons/${id}`);
  await staff.getByLabel(/^Botda berilsin/).uncheck();
  await staff.getByRole("button", { name: "Saqlash" }).click();
  await expect(staff.getByText("Saqlandi. Botda")).toBeVisible();
  await tenant.goto(`/admin/coupons/${id}`);
  await tenant.getByLabel("Chegirma, %").fill("90");
  await tenant.getByRole("button", { name: "Saqlash" }).click();
  await expect(tenant.getByText("faqat savdo markazi o'zgartiradi.").first()).toBeVisible();
  await tenant.getByLabel("Chegirma, %").fill("30");
  await tenant.getByRole("button", { name: "Saqlash" }).click();
  await expect(tenant.getByText("Saqlandi. Savdo markazi")).toBeVisible();
  await tenant.goto("/admin/coupons/redeem");
  await tenant.getByLabel("Kupon kodi").fill(second.code);
  await tenant.getByRole("button", { name: "Tekshirish" }).click();
  await expect(tenant.getByText(/muddati tugagan|to'xtatilgan/)).toBeVisible();
});

test("two people edit one record: the second is told, nothing is lost", async ({ browser }) => {
  const [a, b] = [await signInAs(browser, "superadmin"), await signInAs(browser, "content")];
  await a.goto("/admin/stores?q=Yoga Lab");
  await a.getByRole("link", { name: /Yoga Lab/ }).click();
  await a.getByLabel("Ish vaqti").waitFor();
  await b.goto(a.url());
  await b.getByLabel("Ish vaqti").fill("9:00–20:00");
  await b.getByRole("button", { name: "Saqlash" }).click();
  await expect(b.getByText("Saqlandi. Saytda")).toBeVisible();
  await b.getByLabel("Ish vaqti").fill("9:00–21:00"); // saving twice from one page is fine
  await b.getByRole("button", { name: "Saqlash" }).click();
  await expect(b.getByText("Saqlandi. Saytda")).toBeVisible();

  await a.getByLabel("Telefon").fill("+998 00 999 99 99");
  await a.getByRole("button", { name: "Saqlash" }).click();
  await expect(a.getByText("boshqa odam o'zgartirdi")).toBeVisible();
  await a.reload();
  await expect(a.getByLabel("Ish vaqti")).toHaveValue("9:00–21:00");
});

test("contracts, tiers and sales", async ({ browser }) => {
  const boss = await signInAs(browser, "superadmin");
  await boss.goto("/admin/tenants?filtr=silver");
  await boss.getByRole("main").getByRole("listitem").getByRole("link", { name: /MChJ/ }).first().click();
  await boss.waitForURL(/tenants\/[0-9a-f-]{36}$/);
  await boss.getByRole("combobox", { name: "Daraja" }).waitFor();
  const name = await boss.getByRole("heading", { level: 1 }).innerText();
  await boss.getByRole("combobox", { name: "Daraja" }).selectOption("platinum");
  await boss.getByRole("button", { name: "Saqlash" }).click();
  await expect(boss.getByText("Saqlandi.", { exact: true })).toBeVisible();
  const shopper = await visitor(browser);
  await shopper.goto("/");
  await expect(shopper.getByRole("region", { name: /Tanlangan/ }).getByText(name).last()).toBeVisible();

  await boss.goto("/admin/sales");
  await expect(boss.getByRole("img", { name: /Butun savdo markazi: jami [1-9]/ })).toBeVisible();
  const upload = async (text: string) => {
    await boss.getByLabel("Fayl", { exact: true }).setInputFiles({ name: "savdo.csv", mimeType: "text/csv", buffer: Buffer.from(text) });
    await boss.getByRole("button", { name: "Yuklash" }).click();
  };
  await upload("joy;oy;summa\n1-01;2026-01;5000000\n9-99;2026-01;1");
  await expect(boss.getByText("Hech narsa saqlanmadi. 3-qator")).toBeVisible();
  await upload("joy;oy;summa\n1-01;2026-01;5000000\n1-02;2026-01;7000000");
  await expect(boss.getByText("2 ta yozuv saqlandi.")).toBeVisible();
  await boss.goto("/admin/audit?tur=sales");
  await expect(boss.getByText("2 ta yozuv")).toBeVisible();

  for (const path of ["/admin/sales", "/admin/tenants"]) {
    const staff = await signInAs(browser, "content");
    await staff.goto(path);
    await expect(staff.getByRole("alert").filter({ hasText: "rolingiz" })).toBeVisible();
  }
});
