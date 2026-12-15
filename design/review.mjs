/* global PerformanceObserver, document, Image */
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import console from "node:console";
const server = await preview({
  base: "/pangukoodam/",
  preview: { host: "127.0.0.1", port: 4186, strictPort: true },
});
const browser = await chromium.launch();
const url = "http://127.0.0.1:4186/pangukoodam/";
const results = [],
  errors = [];
try {
  for (const width of [390, 1440, 768, 320, 650, 651, 860, 1152, 2560]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      hasTouch: width < 800,
      reducedMotion: "reduce",
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.addInitScript(() => {
      globalThis.vitals = { cls: 0, lcp: 0 };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) globalThis.vitals.cls += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        globalThis.vitals.lcp = list.getEntries().at(-1).startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.locator("#markets canvas").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    const stats = await page.evaluate(() => ({
      ...globalThis.vitals,
      load: globalThis.performance.getEntriesByType("navigation")[0]
        .loadEventEnd,
      transfer: globalThis.performance
        .getEntriesByType("resource")
        .reduce((n, r) => n + r.transferSize, 0),
      hero: document.querySelector(".panorama img").currentSrc.split("/").pop(),
      heap: globalThis.performance.memory?.usedJSHeapSize,
    }));
    results.push({ width, ...stats });
    for (const theme of ["dark", "light"]) {
      if (theme === "light") await page.getByLabel("Light theme").click();
      const scroll = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      if (scroll > width) errors.push([width, scroll, theme]);
      await page.evaluate(() =>
        Promise.all([...document.images].map((i) => i.decode())),
      );
      if ([320, 390, 651, 768, 1440, 2560].includes(width))
        await page.screenshot({
          path: "design/screenshots/home-" + width + "-" + theme + ".png",
        });
    }
    if (width === 390 || width === 1440) {
      const next = page.getByLabel("Next ticker");
      if (width === 390) await next.tap();
      else await next.press("Enter");
      await page.locator(".features a[href='#academy']").click();
      await page.locator(".hub article").waitFor();
      await page.reload({ waitUntil: "networkidle" });
      await page.locator(".module-heading img").evaluate((i) => i.decode());
      await page.screenshot({
        path: "design/screenshots/academy-" + width + ".png",
      });
    }
    if (width === 1440) {
      const assets = JSON.parse(
        readFileSync("design/asset-manifest.json", "utf8"),
      ).map((a) => a.name);
      await page.evaluate(async (names) => {
        for (const name of names) {
          const img = new Image();
          img.src = "assets/" + name;
          await img.decode();
        }
      }, assets);
    }
    await page.close();
  }
  console.log(results, errors);
  writeFileSync(
    "design/measurements.json",
    JSON.stringify({ results, errors }, null, 2),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
