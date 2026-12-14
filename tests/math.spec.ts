import { test, expect } from "@playwright/test";
import { balance } from "../src/ledger";
test("weighted cost and oversell", () => {
  const row = {
    symbol: "X",
    units: 2,
    price: 100,
    mark: 110,
    fee: 1,
    sector: "Demo",
    dividend: 0,
    date: "2026-01-01",
  };
  const b = balance([row, { ...row, units: -1, price: 120 }], 1000);
  expect([b.cash, b.net, b.realized, b.unrealized]).toEqual([918, 28, 20, 10]);
  expect(() => balance([{ ...row, units: -1 }], 1000)).toThrow();
});
import { returns, ranked, demo, feed } from "../src/provider";
test("returns and market sorting", async () => {
  expect(returns(100, 110, 10, 10, 365).cagr).toBeCloseTo(9);
  const rows = await feed(demo)("NSE");
  expect(ranked(rows, "Gainers")[0].symbol).toBe("SBIN");
  expect(ranked(rows, "Losers")[0].symbol).toBe("WIPRO");
  expect(await demo.adjustedClose("BSE", "ITC", "2026-12-11")).toBeNull();
});
import { cost, tools } from "../src/math";
test("fee caps and projections", () => {
  expect(cost(1, 100, 110, 1000, 1).brokerage).toBe(40);
  expect(cost(0, 100, 110, 10, 1).stt).toBeCloseTo(2.1);
  expect(tools[1][3](100, 0, 2)).toBe(2400);
  expect(tools[3][3](100, 121, 2)).toBeCloseTo(10);
  expect(tools[16][3](100, 120, 90, 5)).toBeNaN();
});
