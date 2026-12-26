import { expect, test } from "@playwright/test";
import { visitor } from "./helpers";

test("a shopper finds a store by a Cyrillic name and sees it on the map", async ({ browser }) => {
  const page = await visitor(browser);
  await page.goto("/stores");
  await page.getByPlaceholder("Do'kon yoki mahsulot").fill("норд");
  await expect(page).toHaveURL(/q=/);
  // the field sits on a dark band: the typed text must not inherit the band's white
  const [text, field] = await page.getByPlaceholder("Do'kon yoki mahsulot").evaluate((e) => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor]);
  expect(text).not.toBe(field);
  const main = page.getByRole("main");
  await main.getByRole("link", { name: /Nord Sport/ }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Nord Sport" })).toBeVisible();
  await page.locator('main a[href="/map?store=nord-sport"]:visible').first().click();
  await expect(page).toHaveURL(/\/map\?store=nord-sport/);
  await expect(page.getByRole("button", { name: /^3-qavat/ }).first()).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: /^Nord Sport, .*3-04-joy/ })).toBeVisible();
});

test("the health check names the released version", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  expect(await res.json()).toMatchObject({ status: "ok", version: process.env.npm_package_version ?? expect.any(String) });
});
