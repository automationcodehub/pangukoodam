export const indices = ["Nifty 50", "Sensex", "Bank Nifty"];
export const names = [
  ...indices,
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ITC",
  "SBIN",
  "WIPRO",
  "TATAMOTORS",
];
export const companies = [
  "",
  "",
  "",
  "Reliance Industries",
  "Tata Consultancy Services",
  "HDFC Bank",
  "Infosys",
  "ITC Limited",
  "State Bank of India",
  "Wipro",
  "Tata Motors",
];
export const stocks = names.map((name, i) => ({
  name,
  i,
  company: companies[i],
  price: [
    24836.85, 81765.42, 51317.6, 1425, 3420, 890, 1560, 435, 825, 245, 710,
  ][i],
  change: [
    0.74, 0.62, -0.38, 1.42, -0.86, 0.54, 2.35, -1.22, 3.14, -2.05, 1.84,
  ][i],
}));
export const money = (v: number) =>
  v.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
export const sign = (v: number) => (v > 0 ? "+" : "") + v.toFixed(2) + "%";
export const quote = (i: number, exchange: string) =>
  stocks[i].price * (exchange === "BSE" && i >= 3 ? 1.002 : 1);
export const matches = (s: (typeof stocks)[number], q: string) =>
  s.i >= 3 &&
  (s.name + " " + s.company).toLowerCase().includes(q.trim().toLowerCase());
