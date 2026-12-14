import { stocks, quote } from "./data";
export type State =
  "LIVE" | "DELAYED" | "END-OF-DAY" | "DEMO" | "STALE" | "UNAVAILABLE";
export type Exchange = "NSE" | "BSE";
export type Quote = {
  symbol: string;
  price: number;
  previous: number;
  volume: number;
  sector: string;
  asOf: string;
  state: State;
};
export interface MarketDataProvider {
  kind: "licensed" | "exchange" | "delayed" | "eod" | "demo";
  snapshot(exchange: Exchange): Promise<Quote[]>;
  adjustedClose(
    exchange: Exchange,
    symbol: string,
    date: string,
  ): Promise<number | null>;
}
export const demo: MarketDataProvider = {
  kind: "demo",
  async snapshot(exchange) {
    return stocks.slice(3).map((s, i) => {
      const price = quote(s.i, exchange);
      return {
        symbol: s.name,
        price,
        previous: price / (1 + s.change / 100),
        volume: [32100, 52800, 72100, 25100, 94100, 31200, 51000, 48900][i],
        sector: [
          "Energy",
          "Technology",
          "Banking",
          "Technology",
          "Consumer goods",
          "Banking",
          "Technology",
          "Auto",
        ][i],
        asOf: "2026-12-11T15:30:00+05:30",
        state: "DEMO",
      };
    });
  },
  async adjustedClose() {
    return null;
  },
};
export const change = (q: Quote) => 100 * (q.price / q.previous - 1);
export function ranked(rows: Quote[], sort: string) {
  return [...rows].sort((a, b) =>
    sort === "Volume"
      ? b.volume - a.volume
      : (sort === "Losers" ? -1 : 1) * (change(b) - change(a)),
  );
}
export function feed(provider: MarketDataProvider, ttl = 60000) {
  const cache = new Map<Exchange, { until: number; rows: Quote[] }>();
  return async (exchange: Exchange) => {
    const hit = cache.get(exchange);
    if (hit && hit.until > Date.now()) return hit.rows;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const rows = await provider.snapshot(exchange);
        if (
          !rows.length ||
          rows.some(
            (q) =>
              ![q.price, q.previous, q.volume, Date.parse(q.asOf)].every(
                Number.isFinite,
              ) ||
              q.price <= 0 ||
              q.previous <= 0 ||
              q.volume < 0,
          )
        )
          throw Error("Invalid quote");
        cache.set(exchange, { until: Date.now() + ttl, rows });
        return rows;
      } catch {
        if (attempt === 1 && hit)
          return hit.rows.map((q) => ({ ...q, state: "STALE" as const }));
      }
    }
    return [];
  };
}
export function returns(
  a: number,
  b: number,
  n: number,
  fees: number,
  days: number,
) {
  const invested = a * n,
    value = b * n,
    gross = value - invested,
    net = gross - fees;
  return {
    invested,
    value,
    gross,
    fees,
    net,
    percent: (100 * net) / invested,
    cagr:
      days >= 365 && value >= fees
        ? 100 * ((1 + net / invested) ** (365 / days) - 1)
        : null,
  };
}
