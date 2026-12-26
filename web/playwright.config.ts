import { defineConfig } from "@playwright/test";

/**
 * Browser tests of the whole chain: page → server action → database → public site.
 * They run against npm run dev:local (an in-memory database), never the live project.
 * Uses the Chrome already on the computer, so no browser is downloaded.
 */
export default defineConfig({
  testDir: "e2e",
  workers: 1, // the tests share one database
  timeout: 45_000,
  expect: { timeout: 6_000 },
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3200", channel: "chrome", locale: "uz-UZ", timezoneId: "Asia/Tashkent", trace: "retain-on-failure" },
  webServer: { command: "npm run dev:local", url: "http://localhost:3200/api/health", reuseExistingServer: true, timeout: 60_000 },
});
