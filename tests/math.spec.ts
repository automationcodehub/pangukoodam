import { test, expect } from "@playwright/test";
import { cost, tools } from "../src/math";
test("fee caps and projections", () => {
  expect(cost(1, 100, 110, 1000, 1).brokerage).toBe(40);
  expect(cost(0, 100, 110, 10, 1).stt).toBeCloseTo(2.1);
  expect(tools[1][3](100, 0, 2)).toBe(2400);
  expect(tools[3][3](100, 121, 2)).toBeCloseTo(10);
  expect(tools[16][3](100, 120, 90, 5)).toBeNaN();
});
