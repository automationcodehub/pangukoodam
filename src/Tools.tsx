import { useState } from "react";
import { stocks, quote, matches, money, sign } from "./data";
import { returns } from "./provider";
export function Tools() {
  const [mode, select] = useState("Demo"),
    [purchase, buy] = useState(""),
    [mark, sell] = useState(""),
    [charges, charge] = useState("0");
  const manual = mode === "Manual",
    available = mode !== "Verified";
  const [exchange, setExchange] = useState("NSE"),
    [id, setId] = useState(3),
    [date, setDate] = useState("2024-01-01"),
    [qty, setQty] = useState("10"),
    [query, setQuery] = useState(""),
    [risk, setRisk] = useState(3),
    [amount, setAmount] = useState("10000"),
    [rate, setRate] = useState("8"),
    [years, setYears] = useState("5");
  const filtered = stocks.filter((s) => matches(s, query));
  const stock = filtered.find((s) => s.i === id) ?? filtered[0];
  const days = (Date.parse("2026-12-11") - Date.parse(date)) / 86400000;
  const current = manual
    ? +mark
    : stock && available
      ? quote(stock.i, exchange)
      : 0;
  const past = manual
    ? +purchase
    : Math.round(
        current *
          (1 + Math.sin(days / 120 + (stock?.i ?? 0)) * 0.19 - days * 0.00008) *
          100,
      ) / 100;
  const gross = (current - past) * +qty,
    fees = manual ? +charges : (current + past) * +qty * 0.001,
    net = gross - fees;
  const stats = returns(past, current, +qty, fees, days);
  const valid =
    available &&
    past > 0 &&
    current > 0 &&
    (!manual || charges !== "") &&
    fees >= 0 &&
    Number.isFinite(net) &&
    stock &&
    days > 0 &&
    date >= "2020-01-01" &&
    +qty > 0 &&
    +qty <= 1000000 &&
    Number.isInteger(+qty);
  const move = Math.abs(stocks[risk].change);
  return (
    <>
      <section id="history">
        <h2>Historical investment analysis</h2>
        <p>
          Reference date 11 Dec 2026. Demo includes weekends and fictional fees
          of 0.1% per side. A closing price is a reference, not an execution
          price. For manual entry, confirm the trading day and adjust prices and
          units for splits and bonuses.
        </p>
        <label>
          Price source
          <select value={mode} onChange={(e) => select(e.target.value)}>
            <option>Demo</option>
            <option>Manual</option>
            <option>Verified</option>
          </select>
        </label>
        {!available && (
          <p>
            UNAVAILABLE · No authorized historical feed.{" "}
            <a href="#explorer">Official sources</a>
          </p>
        )}
        {manual && (
          <div className="fields">
            <label>
              Purchase ₹
              <input
                type="number"
                value={purchase}
                onChange={(e) => buy(e.target.value)}
              />
            </label>
            <label>
              Valuation price ₹
              <input
                type="number"
                value={mark}
                onChange={(e) => sell(e.target.value)}
              />
            </label>
            <label>
              All charges ₹
              <input
                type="number"
                value={charges}
                onChange={(e) => charge(e.target.value)}
              />
            </label>
          </div>
        )}
        <div className="fields">
          <label>
            Exchange
            <select
              value={exchange}
              onChange={(e) => setExchange(e.target.value)}
            >
              <option>NSE</option>
              <option>BSE</option>
            </select>
          </label>
          <label>
            Stock search
            <input
              type="search"
              placeholder="Company or symbol"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label>
            Stock
            <select
              value={stock?.i ?? ""}
              onChange={(e) => setId(+e.target.value)}
            >
              {filtered.length ? (
                filtered.map((s) => (
                  <option key={s.i} value={s.i}>
                    {s.name}
                  </option>
                ))
              ) : (
                <option value="">No matches</option>
              )}
            </select>
          </label>
          <label>
            Previous purchase date
            <input
              type="date"
              min="2020-01-01"
              max="2026-12-10"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            Historical purchase price
            <input
              readOnly
              value={
                stock &&
                available &&
                past > 0 &&
                days > 0 &&
                date >= "2020-01-01"
                  ? "₹" + money(past)
                  : "—"
              }
            />
          </label>
          <label>
            Quantity
            <input
              type="number"
              min="1"
              max="1000000"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
          </label>
          <label>
            Current price
            <input
              readOnly
              value={
                stock && available && current > 0 ? "₹" + money(current) : "—"
              }
            />
          </label>
        </div>
        {valid && (
          <p>
            {days} days · Invested ₹{money(stats.invested)} · Value ₹
            {money(stats.value)} · Net CAGR{" "}
            {stats.cagr === null ? "—" : sign(stats.cagr)}
          </p>
        )}
        <div aria-live="polite">
          {valid ? (
            <div className="fields results">
              {[
                "Gross profit / loss",
                "Estimated transaction charges",
                "Net profit / loss",
                "Return percentage",
              ].map((label, i) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>
                    {i === 3
                      ? sign((net / (past * +qty)) * 100)
                      : "₹" + money([gross, fees, net][i])}
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <p>
              Select a stock, a date from 1 Jan 2020 to 10 Dec 2026 and
              1–1,000,000 whole shares.
            </p>
          )}
        </div>
      </section>
      <div className="pair">
        <section id="calculator">
          <h2>Investment calculator</h2>
          {[
            ["Initial investment (₹)", amount, setAmount],
            ["Annual return (%)", rate, setRate],
            ["Years", years, setYears],
          ].map(([name, value, set]) => (
            <label key={String(name)}>
              {String(name)}
              <input
                type="number"
                value={String(value)}
                onChange={(e) => (set as (s: string) => void)(e.target.value)}
              />
            </label>
          ))}
          <p>Illustrative value with annual compounding</p>
          <strong>
            {+amount > 0 &&
            +amount <= 1e12 &&
            rate &&
            +rate >= -100 &&
            +rate <= 100 &&
            +years > 0 &&
            +years <= 100 &&
            Number.isInteger(+years)
              ? "₹" + money(+amount * (1 + +rate / 100) ** +years)
              : "Enter ₹1–1 trillion, −100 to 100% and 1–100 whole years."}
          </strong>
        </section>
        <section id="risk">
          <h2>AI risk analysis</h2>
          <p>Interface preview · No AI model connected</p>
          <label>
            Company
            <select value={risk} onChange={(e) => setRisk(+e.target.value)}>
              {stocks.slice(3).map((s) => (
                <option key={s.i} value={s.i}>
                  {s.company}
                </option>
              ))}
            </select>
          </label>
          <strong>
            {move >= 2 ? "High" : move >= 1 ? "Moderate" : "Low"} price movement
          </strong>
          <p>
            Absolute demo change of {move.toFixed(2)}%. This rule uses
            thresholds of 1% and 2% for a single session. It cannot assess
            overall investment risk.
          </p>
        </section>
      </div>
    </>
  );
}
