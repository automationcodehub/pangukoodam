import { test, expect } from "@playwright/test";
test("Exchange and commodity artwork", async ({ page }) => {
  await page.goto("/");
  const gallery = page.locator("#gallery");
  await expect(gallery.getByRole("img")).toHaveCount(6);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await gallery.scrollIntoViewIfNeeded();
    await gallery.evaluate(async (el) =>
      Promise.all(
        [...el.querySelectorAll(".art")].map((node) => {
          const image = new Image();
          image.src = getComputedStyle(node).backgroundImage.slice(5, -2);
          return image.decode();
        }),
      ),
    );
    await gallery.screenshot({ path: "design/screenshots/gallery-" + width + ".png" });
  }
});
