import { expect, test } from "@playwright/test";
import { picture, resetMall, signInAs, visitor } from "./helpers";

test.beforeAll(resetMall);

test.describe("access", () => {
  test("no session, no role, wrong password: nobody gets in", async ({ browser }) => {
    const page = await visitor(browser);
    for (const path of ["/admin", "/admin/stores", "/admin/audit"]) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/admin\/login$/);
    }
    await page.getByLabel("Email").fill("superadmin@local.test");
    await page.getByLabel("Parol").fill("wrong-password");
    await page.getByRole("button", { name: "Kirish" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "noto'g'ri" })).toBeVisible();

    const nobody = await signInAs(browser, "nobody");
    await expect(nobody.getByRole("alert").filter({ hasText: "ruxsat berilmagan" })).toBeVisible();
    await nobody.goto("/admin");
    await expect(nobody).toHaveURL(/\/admin\/login$/);
  });

  test("a tenant sees one store and is turned away everywhere else", async ({ browser }) => {
    const boss = await signInAs(browser, "superadmin");
    await boss.goto("/admin/stores?q=Bolajon");
    const other = await boss.getByRole("link", { name: /Bolajon/ }).getAttribute("href");

    const tenant = await signInAs(browser, "tenant");
    await tenant.getByRole("link", { name: "Mening do'konim" }).first().click();
    await expect(tenant.getByRole("main").getByRole("listitem")).toHaveCount(1);
    for (const path of [other!, "/admin/analytics", "/admin/audit", "/admin/stores/new"]) {
      await tenant.goto(path);
      await expect(tenant.getByRole("alert").filter({ hasText: "rolingiz" })).toBeVisible();
    }
    await tenant.goto("/admin/stores");
    await tenant.getByRole("link", { name: /Nord Sport/ }).click();
    await expect(tenant.getByRole("textbox", { name: "Telefon" })).toBeVisible();
    await expect(tenant.getByRole("textbox", { name: "Do'kon nomi" })).toHaveCount(0);
    await expect(tenant.getByRole("button", { name: "O'chirish" })).toHaveCount(0);
  });
});

test("a store from an empty unit to the public site, and out again", async ({ browser }) => {
  const page = await signInAs(browser, "superadmin");
  const shopper = await visitor(browser);

  // Bek Kostyum moves out: gone from the site, its unit is free
  await page.goto("/admin/stores?q=Bek");
  await page.getByRole("link", { name: /Bek Kostyum/ }).click();
  const unit = await page.getByRole("combobox", { name: "Joy" }).inputValue();
  await page.getByRole("combobox", { name: "Holati" }).selectOption("vacant");
  await page.getByRole("button", { name: "Saqlash" }).click();
  await expect(page.getByText("Saqlandi. Saytda")).toBeVisible();
  await shopper.goto("/stores?q=Bek Kostyum");
  await expect(shopper.getByText(/\d+ ta do'kon|topilmadi/).first()).toBeVisible();
  await expect(shopper.getByRole("link", { name: /Bek Kostyum/ })).toHaveCount(0);

  // mistakes are shown next to the field, and nothing typed is lost
  await page.goto("/admin/stores/new");
  await page.getByRole("textbox", { name: "To'liq tavsif" }).fill("Yozilgan matn yo'qolmasin");
  await page.getByRole("button", { name: "Saqlash" }).click();
  await expect(page.getByText("Ba'zi maydonlarni tuzatish kerak.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Do'kon nomi" })).toBeFocused();
  await expect(page.getByRole("textbox", { name: "To'liq tavsif" })).toHaveValue("Yozilgan matn yo'qolmasin");

  await page.getByRole("textbox", { name: "Do'kon nomi" }).fill("Sinov Do'koni");
  await page.getByRole("combobox", { name: "Toifa" }).selectOption({ label: "Sport" });
  await page.getByRole("combobox", { name: "Joy" }).selectOption(unit);
  await page.getByRole("textbox", { name: "Nima sotiladi" }).fill("sinovtovar, koptok");
  await page.getByRole("textbox", { name: "Telefon" }).fill("+998 00 111 22 33");
  await page.setInputFiles('input[type="file"] >> nth=0', await picture(page, "#2350a8"));
  await expect(page.getByAltText("Logotip, 1-rasm")).toBeVisible();
  await page.getByRole("button", { name: "Saqlash" }).click();
  await expect(page.getByText("Do'kon qo'shildi")).toBeVisible();

  // the shopper finds it at once, by product, with the logo
  await shopper.goto("/stores?q=sinovtovar");
  await expect(shopper.getByText("1 ta do'kon")).toBeVisible();
  const logo = shopper.getByRole("main").locator('img[src*="media"]');
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await shopper.goto("/stores/sinov-dokoni");
  await expect(shopper.getByRole("heading", { level: 1, name: "Sinov Do'koni" })).toBeVisible();

  // the old store cannot come back to an occupied unit
  await page.goto("/admin/stores?holat=vacant");
  await page.getByRole("link", { name: /Bek Kostyum/ }).click();
  await page.getByRole("combobox", { name: "Holati" }).selectOption("active");
  await page.getByRole("button", { name: "Saqlash" }).click();
  await expect(page.getByText("Bu joyda boshqa do'kon ishlayapti")).toBeVisible();

  // delete asks first; then the unit is free and the old store returns
  await page.goto("/admin/stores?q=sinovtovar");
  await page.getByRole("link", { name: /Sinov/ }).click();
  await page.getByRole("button", { name: "O'chirish" }).click();
  await page.getByRole("button", { name: "Bekor qilish" }).click();
  await page.getByRole("button", { name: "O'chirish" }).click();
  await page.getByRole("button", { name: "Ha, o'chirish" }).click();
  await expect(page.getByText("Do'kon o'chirildi.")).toBeVisible();
  await page.goto("/admin/stores?holat=vacant");
  await page.getByRole("link", { name: /Bek Kostyum/ }).click();
  await page.getByRole("combobox", { name: "Holati" }).selectOption("active");
  await page.getByRole("button", { name: "Saqlash" }).click();
  await expect(page.getByText("Saqlandi. Saytda")).toBeVisible();

  // and the log has every step, with names
  await page.goto("/admin/audit?tur=stores");
  await expect(page.getByText("Sinov Do'koni o'chirildi")).toBeVisible();
  await expect(page.getByText("superadmin@local.test,").first()).toBeVisible();
  await expect(page.getByText("Holati:").first()).toBeVisible();
});

test("a tenant's promotion is public only after approval", async ({ browser }) => {
  const title = "Sinov: koptoklarga −25%";
  const tenant = await signInAs(browser, "tenant");
  const shopper = await visitor(browser);
  await tenant.goto("/admin/promotions/new");
  await tenant.getByRole("textbox", { name: "Sarlavha" }).fill(title);
  await tenant.getByLabel("Oxirgi kuni").fill("2030-12-31");
  await tenant.getByRole("button", { name: "Saqlash" }).click();
  await expect(tenant.getByText("tasdiqqa yuborildi")).toBeVisible();
  await shopper.goto("/promotions");
  await expect(shopper.getByText(title)).toHaveCount(0);

  const staff = await signInAs(browser, "content");
  await staff.goto("/admin/promotions?holat=pending");
  await staff.getByRole("link", { name: new RegExp("koptoklarga") }).click();
  await staff.getByRole("button", { name: "Saqlash va tasdiqlash" }).click();
  const outcome = staff.getByText(/Saqlandi\. Saytda|aksiya limiti to'lgan/);
  await expect(outcome).toBeVisible();
  if ((await outcome.textContent())!.includes("limiti")) {
    // Nord Sport already runs one promotion and its tier allows one: hide it, then approve
    await staff.goto("/admin/promotions?holat=active");
    await staff.getByRole("link", { name: /Nord Sport/ }).click();
    await staff.getByLabel(/ko'rsatilsin/).uncheck();
    await staff.getByRole("button", { name: "Saqlash" }).click();
    await expect(staff.getByText("Saqlandi. Saytda")).toBeVisible();
    await staff.goto("/admin/promotions?holat=pending");
    await staff.getByRole("link", { name: new RegExp("koptoklarga") }).click();
    await staff.getByRole("button", { name: "Saqlash va tasdiqlash" }).click();
    await expect(staff.getByText("Saqlandi. Saytda")).toBeVisible();
  }
  await shopper.goto("/promotions");
  await expect(shopper.getByText(title)).toBeVisible();
  await expect(shopper.getByText("31-dekabrgacha").first()).toBeVisible();
});
