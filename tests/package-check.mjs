import process from "node:process"
import console from "node:console"
import { chromium } from "@playwright/test";
import { preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await preview({
      base: "/pangukoodam/",
      preview: { host: "127.0.0.1", port: 4174, strictPort: true },
    });
const url = live
  ? "https://automationcodehub.github.io/pangukoodam/"
  : "http://127.0.0.1:4174/pangukoodam/";
const browser = await chromium.launch();
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const response = await page.goto(url);
    assert.equal(response.status(), 200);
    await page.locator("#markets canvas").first().waitFor();
    await page.locator("#portfolio svg").first().waitFor();
    await page.waitForLoadState("networkidle");
    await page.screenshot({
      path:
        "design/screenshots/" +
        (live ? "production" : "candidate") +
        "-" +
        width +
        ".png",
    });
    console.log(
      url,
      response.status(),
      width,
      await page.evaluate(
        () => globalThis.performance.getEntriesByType("navigation")[0].loadEventEnd,
      ),
    );
    if (!live) {
      await page.goto(url + "#academy");
      await page.reload();
      await page.locator(".hub article").waitFor();
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  await server?.close();
}
