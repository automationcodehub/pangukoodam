import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("hub journeys", async ({ page, browserName }) => {
  test.setTimeout(150000);
  page.setDefaultTimeout(6000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 390, height: 850 });
  const open = async (name: string) => {
    await page.goto("/#" + name);
    await expect(page.locator("nav [aria-current]")).toHaveAttribute(
      "href",
      "#" + name,
    );
    await expect(page.locator(".hub")).toBeVisible();
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(390);
    if (browserName === "chromium") {
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect
        .soft(result.violations.map((x) => [name, x.id, x.nodes[0].target]))
        .toEqual([]);
    }
  };
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  const field = (name: string) => page.getByLabel(name, { exact: true });
  await open("academy");
  await button("No").click();
  await page.reload();
  await expect(page.locator(".hub")).toContainText("1 / 6");
  await button("தமிழ் language").click();
  await expect(page.locator("h1")).toHaveText("கல்வி");
  await button("EN language").click();
  await open("finance");
  await field("Buy").fill("-1");
  await expect(page.getByRole("alert")).toBeVisible();
  await page
    .getByRole("combobox", { name: "Calculator" })
    .selectOption({ label: "SIP" });
  await expect(page.locator("output")).toContainText("Result");
  await open("brokers");
  await button("Dhan").click();
  await expect(page.locator("table")).toContainText("Dhan");
  await expect(page.locator("table a").first()).toHaveAttribute(
    "href",
    "https://zerodha.com/charges/",
  );
  await open("practice");
  await page.getByRole("checkbox").check();
  await button("Simulate order").click();
  await expect(page.locator(".hub")).toContainText("1 shares");
  await open("holdings");
  for (const [label, value] of [
    ["Symbol", "ABC"],
    ["Sector", "Tech"],
    ["price ₹", "100"],
    ["mark ₹", "105"],
  ])
    await field(label).fill(value);
  await button("Record transaction").click();
  await page.reload();
  await expect(page.locator(".hub")).toContainText("ABC");
  for (const name of ["dictionary", "faq", "explorer", "journal", "about"])
    await open(name);
  await page.goto("/#history");
  await page
    .getByRole("combobox", { name: "Price source" })
    .selectOption("Verified");
  await expect(page.locator("#history")).toContainText("UNAVAILABLE");
  expect(errors).toEqual([]);
});
