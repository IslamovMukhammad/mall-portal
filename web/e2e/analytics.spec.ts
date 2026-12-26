import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { resetMall, signInAs } from "./helpers";

test.beforeAll(resetMall);

test("the analyst reads and exports the report, and sees nothing to edit", async ({ browser }) => {
  const page = await signInAs(browser, "analyst");
  await expect(page.getByRole("navigation", { name: "Admin menyu" }).getByRole("link")).toHaveText(["Bosh panel", "Savdo", "Wi-Fi", "Analitika"]);
  await page.goto("/admin/analytics?davr=oy");
  const searches = page.getByRole("listitem").filter({ hasText: "Saytda va botda" }).or(page.getByRole("listitem").filter({ hasText: "Qidiruvlar" })).first();
  await expect(searches).toBeVisible();
  await expect(page.getByRole("img", { name: /Qidiruvlar: jami [1-9]/ })).toBeVisible();

  const file = async (name: string) => {
    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name }).click()]);
    return { name: download.suggestedFilename(), data: readFileSync((await download.path())!) };
  };
  const xlsx = await file("Excel yuklab olish");
  expect(xlsx.name).toMatch(/^infinity-mall-hisobot-oy-\d{4}-\d{2}-01\.xlsx$/);
  expect(xlsx.data.subarray(0, 2).toString()).toBe("PK"); // an .xlsx file is a zip
  const csv = (await file("CSV")).data.toString("utf8");
  expect(csv).toContain(`"Ko'rsatkich";"Shu davrda";`);

  // the page and the file show the same number
  const total = csv.match(/"Qidiruvlar";(\d+);/)![1];
  await expect(page.getByRole("img", { name: new RegExp(`Qidiruvlar: jami ${total} `) })).toBeVisible();

  for (const path of ["/admin/stores", "/admin/promotions", "/admin/audit"]) {
    await page.goto(path);
    await expect(page.getByRole("alert").filter({ hasText: "rolingiz" })).toBeVisible();
  }
});

test("a content manager sees the report but cannot take it away", async ({ browser }) => {
  const page = await signInAs(browser, "content");
  await page.goto("/admin/analytics?davr=hafta");
  await expect(page.getByRole("heading", { name: "Analitika" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Excel yuklab olish" })).toHaveCount(0);
  await page.goto("/admin/analytics/export?davr=hafta&tur=csv");
  await expect(page.getByRole("alert").filter({ hasText: "rolingiz" })).toBeVisible();
});
