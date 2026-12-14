import { useState, useEffect } from "react";
import {
  change,
  demo,
  feed,
  ranked,
  type Quote,
  type Exchange,
} from "./provider";
import { money, sign, stocks } from "./data";
const load = feed(demo);
export function Explorer() {
  const [rows, set] = useState<Quote[]>(),
    [exchange, choose] = useState<Exchange>("NSE"),
    [q, search] = useState(""),
    [sector, filter] = useState("All"),
    [order, sort] = useState("Volume");
  useEffect(() => {
    let active = true;
    load(exchange).then((data) => {
      if (active) set(data);
    });
    return () => {
      active = false;
    };
  }, [exchange]);
  const list = ranked(rows ?? [], order).filter(
    (r) =>
      (sector === "All" || sector === r.sector) &&
      (r.symbol + " " + stocks.find((s) => s.name === r.symbol)?.company)
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <p>
        DEMO · Synthetic prices and volume · 11 Dec 2026, 3:30 pm IST. Market
        status, India VIX, official quotes, index membership and historical data
        unavailable.
      </p>
      <div className="fields">
        <label>
          Exchange
          <select
            value={exchange}
            onChange={(e) => choose(e.target.value as Exchange)}
          >
            <option>NSE</option>
            <option>BSE</option>
          </select>
        </label>
        <label>
          Company or symbol
          <input
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <label>
          Sector
          <select value={sector} onChange={(e) => filter(e.target.value)}>
            {["All", ...new Set(rows?.map((r) => r.sector))].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      {["Volume", "Gainers", "Losers"].map((k) => (
        <button key={k} aria-pressed={order === k} onClick={() => sort(k)}>
          {k}
        </button>
      ))}
      <div className="tiles">
        {list.map((r) => (
          <div
            key={r.symbol}
            style={{
              background:
                "color-mix(in srgb, var(--" +
                (change(r) > 0 ? "green" : "red") +
                ") " +
                Math.abs(change(r)) * 5 +
                "%,var(--panel))",
            }}
          >
            <b>{r.symbol}</b> {sign(change(r))}
            <div className="w-full">
              ₹{money(r.price)} · Prev ₹{money(r.previous)}
              <br />
              {r.sector} · Vol {r.volume}
            </div>
          </div>
        ))}
      </div>
      {!rows ? "Loading…" : !list.length ? "No matching instruments" : null}
      <a href="#history">Historical returns →</a>
      <p>
        Use dashboard search to star a company or view its illustrative chart.
      </p>
      <Resources />
    </>
  );
}
export function Resources() {
  return (
    <p>
      <a href="https://www.nseindia.com/companies-listing/corporate-filings-announcements">
        NSE announcements ↗
      </a>{" "}
      ·{" "}
      <a href="https://www.bseindia.com/corporates/ann.html">
        BSE disclosures ↗
      </a>{" "}
      ·{" "}
      <a href="https://www.sebi.gov.in/legal/circulars.html">
        SEBI circulars ↗
      </a>{" "}
      · <a href="https://www.rbi.org.in/">RBI ↗</a> ·{" "}
      <a href="https://investor.sebi.gov.in/">Investor awareness ↗</a>
    </p>
  );
}
export function About() {
  return (
    <>
      <h2>Terms & financial education</h2>
      <p>
        Use these exercises for personal study. They offer no personalized
        advice or guaranteed outcome. Prices may fall and leverage can magnify
        losses. Avoid anyone promising assured returns or asking for an OTP.
      </p>
      <h2>Privacy</h2>
      <p>
        Practice orders, manual transactions, preferences, learning progress and
        notes stay in this browser. Anyone sharing it may see them. Delete
        histories inside each tool or clear site storage to remove everything.
        Never enter passwords, PAN or Aadhaar. External sites and GitHub Pages
        have their own logging and privacy practices.
      </p>
      <h2>Market data & calculator accuracy</h2>
      <p>
        Dashboard quotes, volumes, stories and charts are fictional teaching
        material. Check dates, corporate actions and prices with the exchange.
        Calculator examples can omit taxes, fees, slippage and rounding. Confirm
        costs with the broker.
      </p>
      <h2>Affiliate disclosure</h2>
      <p>No commissions, referrals or conversion tracking are active.</p>
      <Resources />
      <h2>Support</h2>
      <a href="https://github.com/automationcodehub/pangukoodam/issues">
        Report a website issue publicly without personal information ↗
      </a>
    </>
  );
}
