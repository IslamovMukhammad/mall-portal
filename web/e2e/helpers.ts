import { expect, type Browser, type Page } from "@playwright/test";
import { LOCAL, LOCAL_USERS } from "../local/accounts";

/** A new browser session. Each gets its own address, so the login limit (5 a minute per IP) is per test. */
export async function visitor(browser: Browser): Promise<Page> {
  const ip = `10.${[0, 0, 0].map(() => Math.floor(Math.random() * 255)).join(".")}`;
  return (await browser.newContext({ extraHTTPHeaders: { "x-real-ip": ip } })).newPage();
}

export async function signInAs(browser: Browser, role: keyof typeof LOCAL_USERS): Promise<Page> {
  const page = await visitor(browser);
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(LOCAL_USERS[role]);
  await page.getByLabel("Parol").fill(LOCAL.password);
  await page.getByRole("button", { name: "Kirish" }).click();
  if (role !== "nobody") await expect(page.getByRole("heading", { name: "Bosh panel" })).toBeVisible();
  return page;
}

/** A real 2000×1000 PNG made in the browser, bigger than the upload limit on its side length. */
export async function picture(page: Page, colour: string): Promise<{ name: string; mimeType: string; buffer: Buffer }> {
  const base64 = await page.evaluate((c) => {
    const canvas = document.createElement("canvas");
    canvas.width = 2000;
    canvas.height = 1000;
    const g = canvas.getContext("2d")!;
    g.fillStyle = c;
    g.fillRect(0, 0, 2000, 1000);
    return canvas.toDataURL("image/png").split(",")[1];
  }, colour);
  return { name: "surat.png", mimeType: "image/png", buffer: Buffer.from(base64, "base64") };
}

export async function resetMall() {
  await fetch(`http://127.0.0.1:${LOCAL.port}/local/reset`, { method: "POST", headers: { apikey: LOCAL.secret } });
}
