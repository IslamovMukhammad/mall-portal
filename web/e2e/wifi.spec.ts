import { expect, test } from "@playwright/test";
import { signInAs, visitor } from "./helpers";

test("the network page says it is a simulation and shows each floor", async ({ browser }) => {
  const page = await signInAs(browser, "analyst");
  await page.goto("/admin/wifi");
  await expect(page.getByText("Simulyatsiya:")).toBeVisible();
  await page.getByRole("link", { name: /^3-qavat/ }).click();
  await expect(page.getByRole("img", { name: /^3-qavat: AP-31 / })).toBeVisible();
  await expect(page.getByRole("img", { name: /eng ko'pi \d+ kishi/ })).toBeVisible();
});

test("the guest login demo asks for consent and sends nothing", async ({ browser }) => {
  const page = await visitor(browser);
  await page.goto("/wifi");
  await page.waitForLoadState("networkidle");
  const sent: string[] = [];
  page.on("request", (r) => r.method() !== "GET" && sent.push(r.url()));
  await page.getByLabel("Telefon raqamingiz").fill("+998 00 123 45 67");
  await page.getByRole("button", { name: "Kod olish" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "rozilik" })).toBeVisible();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Kod olish" }).click();
  const code = await page.locator("b").innerText();
  await page.getByLabel("4 xonali kod").fill("0000");
  await page.getByRole("button", { name: "Ulanish" }).click();
  await expect(page.getByText("Kod mos kelmadi")).toBeVisible();
  await page.getByLabel("4 xonali kod").fill(code);
  await page.getByRole("button", { name: "Ulanish" }).click();
  await expect(page.getByText("Internetga ulandingiz.")).toBeVisible();
  expect(sent.filter((u) => !u.includes("_next") && !u.includes("__next"))).toEqual([]);
});
