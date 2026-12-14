type Tool = [string, string, string, (...args: number[]) => number];
export const tools: Tool[] = [
  [
    "Profit and loss",
    "Buy,Sell,Units,Charges",
    "₹ • Spread × units less charges",
    (a, b, c, d) => (b - a) * c - d,
  ],
  [
    "SIP",
    "Monthly deposit,Rate %,Years",
    "₹ • End-month deposits compounded monthly",
    (a, b, c) =>
      b
        ? (a * Math.expm1(12 * c * Math.log1p(b / 1200))) / (b / 1200)
        : a * 12 * c,
  ],
  [
    "Lump sum",
    "Principal,Rate %,Years",
    "₹ • Principal × (1 + annual rate) ^ years",
    (a, b, c) => a * (1 + b / 100) ** c,
  ],
  [
    "CAGR",
    "Initial,Final,Years",
    "% • Annualized growth from final / initial",
    (a, b, c) => 100 * ((b / a) ** (1 / c) - 1),
  ],
  [
    "Compound interest",
    "Principal,Rate %,Years",
    "₹ • Annual compounded balance less principal",
    (a, b, c) => a * ((1 + b / 100) ** c - 1),
  ],
  [
    "Simple interest",
    "Principal,Rate %,Years",
    "₹ • Principal × rate × years",
    (a, b, c) => (a * b * c) / 100,
  ],
  [
    "Inflation",
    "Cost,Rate %,Years",
    "₹ • Future cost at constant annual inflation",
    (a, b, c) => a * (1 + b / 100) ** c,
  ],
  [
    "Investment return",
    "Initial,Final",
    "% • Gain / initial",
    (a, b) => (100 * (b - a)) / a,
  ],
  [
    "Dividend yield",
    "Price,Annual dividend",
    "% • Dividend / share price",
    (a, b) => (100 * b) / a,
  ],
  ["Risk reward", "Risk,Reward", "× • Reward / risk", (a, b) => b / a],
  [
    "Position sizing",
    "Risk budget,Risk per share",
    "Shares • Budget / risk rounded down",
    (a, b) => Math.floor(a / b),
  ],
  [
    "Stop loss",
    "Entry,Risk %",
    "₹ • Long entry less risk percentage",
    (a, b) => a * (1 - b / 100),
  ],
  [
    "Target",
    "Entry,Gain %",
    "₹ • Long entry plus gain percentage",
    (a, b) => a * (1 + b / 100),
  ],
  [
    "Average share price",
    "Price A,Units A,Price B,Units B",
    "₹ • Total cost / shares",
    (a, b, c, d) => (a * b + c * d) / (b + d),
  ],
  [
    "Options break-even",
    "Strike,Premium",
    "₹ • Long call strike plus premium",
    (a, b) => a + b,
  ],
  [
    "Long straddle",
    "Expiry spot,Strike,Combined premium",
    "₹ • Absolute move from strike less premiums per unit",
    (a, b, c) => Math.abs(a - b) - c,
  ],
  [
    "Long strangle",
    "Expiry spot,Put strike,Call strike,Combined premium",
    "₹ • Combined intrinsic value less premiums per unit",
    (a, b, c, d) => (b < c ? Math.max(0, b - a, a - c) - d : NaN),
  ],
  [
    "Option strategy payoff",
    "Expiry spot,Strike,Premium",
    "₹ • Long put intrinsic value less premium per unit",
    (a, b, c) => Math.max(b - a, 0) - c,
  ],
  [
    "Futures P&L",
    "Entry,Exit,Lot size,Lots",
    "₹ • Long spread × lot size × lots",
    (a, b, c, d) => (b - a) * c * d,
  ],
  [
    "Portfolio allocation",
    "Asset,Total",
    "% • Asset value / portfolio",
    (a, b) => (a <= b ? (100 * a) / b : NaN),
  ],
  [
    "Trading expense",
    "Cost per order,Orders",
    "₹ • Flat charge × orders",
    (a, b) => a * b,
  ],
  [
    "Drawdown",
    "Peak,Trough",
    "% • Decline from peak",
    (a, b) => (a >= b ? 100 * (1 - b / a) : NaN),
  ],
  [
    "Recovery",
    "Peak,Trough",
    "% • Gain needed from trough",
    (a, b) => (a >= b ? 100 * (a / b - 1) : NaN),
  ],
  [
    "Goal planning",
    "Goal,Rate %,Years",
    "₹ • Present lump sum discounted annually",
    (a, b, c) => a / (1 + b / 100) ** c,
  ],
];
export const segments = ["Delivery", "Intraday", "Futures", "Options"];
export const tariff = {
  source: "https://zerodha.com/charges/",
  verified: "2026-12-14",
  effective: null,
  exchange: [0.00307, 0.00307, 0.00183, 0.03553],
  stamp: [0.015, 0.003, 0.002, 0.003],
  stt: [0.1, 0.025, 0.05, 0.15],
};
export function cost(
  i: number,
  buy: number,
  sell: number,
  units: number,
  orders: number,
) {
  const a = buy * units,
    b = sell * units,
    t = a + b;
  const fee = (x: number) =>
    i === 0 ? 0 : i === 3 ? 20 * orders : Math.min(x * 0.0003, 20 * orders);
  const brokerage = fee(a) + fee(b),
    exchange = (t * tariff.exchange[i]) / 100,
    sebi = t / 1e6,
    gst = 0.18 * (brokerage + exchange + sebi),
    stamp = (a * tariff.stamp[i]) / 100,
    stt = ((i ? b : t) * tariff.stt[i]) / 100,
    total = brokerage + exchange + sebi + gst + stamp + stt;
  return {
    buy: a,
    sell: b,
    turnover: t,
    brokerage,
    exchange,
    sebi,
    gst,
    stamp,
    stt,
    subtotal: total,
    gross: b - a,
    net: b - a - total,
  };
}
