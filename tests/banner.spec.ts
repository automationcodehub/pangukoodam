import { test, expect } from "@playwright/test";
test("banner pictures on desktop and mobile", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator(".hero");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const name of [
      "NSE",
      "BSE",
      "Gold",
      "Silver",
      "Crude oil",
      "Copper",
      "Bull and bear",
    ]) {
      const button = hero.getByRole("button", { name: "Show " + name });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      if (name !== "Bull and bear")
        await expect(hero.locator(".feature-art span")).toHaveText(name);
      if (width === 390) {
        const tagline = await hero.getByText(/Analyze/).boundingBox();
        const art = await hero.locator(".scene").boundingBox();
        expect(art!.y).toBeGreaterThanOrEqual(tagline!.y + tagline!.height);
      }
      if (["NSE", "Gold", "Bull and bear"].includes(name))
        await hero.screenshot({
          path:
            "design/screenshots/banner-" + width + "-" + name.split(" ")[0] + ".png",
        });
    }
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(hero.locator(".feature-art span")).toHaveText("NSE", {
    timeout: 9000,
  });
  await hero.getByLabel("Show Silver").click();
  await expect(hero.getByLabel("Play artwork")).toBeVisible();
});
