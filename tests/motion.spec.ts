import { test, expect } from "@playwright/test";
test("3D interaction, pause and motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const coin = page.locator(".coin");
  const matrix = () => coin.evaluate((el) => getComputedStyle(el).transform);
  const initial = await matrix();
  await expect.poll(matrix).not.toBe(initial);
  await page.getByLabel("Pause artwork").click();
  const still = await matrix();
  await page.waitForTimeout(300);
  expect(await matrix()).toBe(still);
  await page.reload();
  await page.getByLabel("Play artwork").click();
  const card = page.locator(".cards button").first();
  await card.hover({ position: { x: 35, y: 35 } });
  await expect
    .poll(() => card.evaluate((el) => getComputedStyle(el).transform))
    .toContain("matrix3d");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.mouse.move(0, 0);
    await page.waitForTimeout(500);
    await page.screenshot({ path: "design/screenshots/motion-" + width + ".png" });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(coin).toHaveCSS("animation-name", "none");
  await expect(page.locator(".motion-control")).toBeHidden();
});
