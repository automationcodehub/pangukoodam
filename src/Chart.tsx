import { useEffect, useRef, useState } from "react";
import { createChart, CandlestickSeries, ColorType } from "lightweight-charts";
import { stocks, sign, money } from "./data";
export function Chart({
  id,
  price,
  light,
  exchange,
}: {
  id: number;
  price: number;
  light: boolean;
  exchange: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState("1M");
  const item = stocks[id];
  useEffect(() => {
    const el = ref.current!;
    const line = light ? "#e5ebf2" : "#1e3046";
    const chart = createChart(el, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: light ? "#465975" : "#a3b3ca",
      },
      grid: { vertLines: { color: line }, horzLines: { color: line } },
      timeScale: { borderVisible: false },
      rightPriceScale: { borderVisible: false },
      handleScroll: false,
      handleScale: false,
    });
    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#10c79b",
      downColor: "#ff6379",
      wickUpColor: "#10c79b",
      wickDownColor: "#ff6379",
      borderVisible: false,
    });
    const count =
      range === "1M" ? 30 : range === "3M" ? 90 : range === "6M" ? 180 : 365;
    let seed = id + 30;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let close = price;
    const data = Array.from({ length: count }, (_, i) => {
      const open =
        i === 0
          ? price / (1 + item.change / 100)
          : close + price * (random() - 0.57) * 0.018;
      const bar = {
        time: new Date(Date.UTC(2026, 11, 11 - i)).toISOString().slice(0, 10),
        open,
        close,
        high: Math.max(open, close) + price * random() * 0.005,
        low: Math.min(open, close) - price * random() * 0.005,
      };
      close = open;
      return bar;
    }).reverse();
    series.setData(data);
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [id, light, range, price, item.change]);
  return (
    <section id="markets">
      <div className="row">
        <h2>Market chart</h2>
        <div className="tabs">
          {["1M", "3M", "6M", "1Y"].map((r) => (
            <button
              key={r}
              aria-pressed={range === r}
              onClick={() => setRange(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3 flex-wrap mb-4">
        <strong>{item.name}</strong>
        <small>{id < 3 ? (id === 1 ? "BSE" : "NSE") : exchange}</small>
        <b>{money(price)}</b>
        <span className={item.change < 0 ? "loss" : "gain"}>
          {sign(item.change)}
        </span>
      </div>
      <div
        ref={ref}
        role="group"
        aria-label={item.name + " simulated daily candles, " + range}
        style={{ height: 276 }}
      />
      <small>
        Sample candles · 11 Dec 2026 ·{" "}
        <a href="https://www.tradingview.com/">Charts by TradingView</a>
      </small>
    </section>
  );
}
