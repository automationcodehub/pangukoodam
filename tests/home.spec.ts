import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [1440, 768, 390])
  test("Dashboard " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.locator("#markets canvas").first().waitFor();
    await page.locator("#portfolio svg").first().waitFor();
    for (const mode of ["dark", "light"]) {
      if (mode === "light") await page.getByLabel("Light theme").click();
      await expect(page.locator("html")).toHaveClass(
        mode === "light" ? "light" : "",
      );
      await page.waitForTimeout(350);
      await page.screenshot({
        path: "design/screenshots/" + width + "-" + mode + ".png",
        fullPage: true,
      });
      expect
        .soft(await page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width);
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect
        .soft(
          audit.violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        )
        .toEqual([]);
    }
    await page.getByText("3M", { exact: true }).click();
    await expect(page.getByRole("group", { name: /3M/ })).toBeVisible();
    await page.getByRole("button", { name: /Search stocks/ }).click();
    await page.getByLabel("Market exchange").selectOption("BSE");
    await page
      .getByRole("searchbox", { name: "Ticker", exact: true })
      .fill("wipro");
    await page.getByLabel("Watch WIPRO").click();
    await page.locator("dialog .stock button").first().press("Enter");
    await expect(page.locator("#markets")).toContainText("BSE");
    await expect(page.locator("#watchlist")).toContainText("WIPRO");
    await page.getByText("Losers", { exact: true }).click();
    await expect(page.getByText("Losers", { exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    if (width < 1000) {
      await page.getByLabel("Menu", { exact: true }).click();
      await page.getByText("Time machine").click();
    }
    const value = async (label: string) =>
      Number(
        (await page.getByLabel(label, { exact: true }).inputValue()).replace(
          /[₹,]/g,
          "",
        ),
      );
    await page.getByLabel("Quantity").fill("5");
    const a = await value("Historical purchase price"),
      b = await value("Current price");
    await expect(page.locator(".results strong").nth(2)).toHaveText(
      "₹" +
        ((b - a - (a + b) * 0.001) * 5).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
    );
    await page.getByLabel("Quantity").fill("-1");
    await expect(page.locator(".results")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
