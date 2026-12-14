import { useState } from "react";
import { balance, type Trade } from "./ledger";
import { stocks, money } from "./data";
const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
function Summary({ data }: { data: Record<string, number> }) {
  return (
    <div className="tiles">
      {Object.entries(data).map(([k, x]) => (
        <div key={k}>
          {k}
          <b>{money(x)}</b>
        </div>
      ))}
    </div>
  );
}
function erase(key: string) {
  if (confirm("Delete this local history permanently?")) {
    localStorage.removeItem(key);
    location.reload();
  }
}
export function Lab({ practice }: { practice: boolean }) {
  const key = practice ? "practice" : "manual";
  const [account, update] = useState<{ capital: number; rows: Trade[] }>(() =>
    JSON.parse(localStorage[key] || '{"capital":100000,"rows":[]}'),
  );
  const { capital, rows } = account;
  const [symbol, pick] = useState("RELIANCE"),
    [side, choose] = useState("Buy"),
    [error, report] = useState(""),
    [tick, step] = useState(Number(sessionStorage.tick || 0));
  const demo = (name: string) =>
    Math.round(
      stocks.find((s) => s.name === name)!.price *
        (1 + 0.025 * Math.sin(tick)) *
        100,
    ) / 100;
  const { positions, cash, ...metrics } = balance(
    practice ? rows.map((r) => ({ ...r, mark: demo(r.symbol) })) : rows,
    capital,
  );
  function save(next: typeof account) {
    localStorage[key] = JSON.stringify(next);
    update(next);
    report("");
  }
  return (
    <>
      <p>
        {practice
          ? "PRACTICE MODE · Synthetic fills, 0.1% fee per side. Unfilled limits expire immediately."
          : "Manual prices in ₹. Enter transactions in date order. Latest entry sets each symbol’s mark. Enter dividends received once. No fees modeled."}
      </p>
      {practice && (
        <>
          <label>
            Practice capital ₹
            <input
              type="number"
              disabled={!!rows.length}
              value={capital}
              onChange={(e) => save({ capital: Number(e.target.value), rows })}
            />
          </label>
          <button
            onClick={() => {
              sessionStorage.tick = String(tick + 1);
              step(tick + 1);
            }}
          >
            Next demo price
          </button>
        </>
      )}
      <Summary data={practice ? { cash, ...metrics } : metrics} />
      {Array.from(positions).map(
        ([s, p]) =>
          p.units > 0 && (
            <p key={s}>
              {s} · {p.sector} · {p.units} shares @ ₹{money(p.mark)} ·{" "}
              {money((100 * p.units * p.mark) / metrics.value)}%
            </p>
          ),
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const name = practice
              ? symbol
              : String(data.get("symbol")).trim().toUpperCase(),
            price = practice ? demo(name) : Number(data.get("price")),
            units = Number(data.get("units")) * (side === "Buy" ? 1 : -1),
            limit = Number(data.get("limit")),
            date = String(data.get("date"));
          if (
            !name ||
            !Number.isSafeInteger(units) ||
            !units ||
            !price ||
            date < (rows.at(-1)?.date ?? "")
          )
            return report("Check inputs and date order.");
          if (limit && (units > 0 ? price > limit : price < limit))
            return report("Limit expired without a fill.");
          if (units < 0 && (positions.get(name)?.units ?? 0) < -units)
            return report("Insufficient shares.");
          const fee = practice ? Math.abs(price * units) * 0.001 : 0;
          if (
            practice &&
            (capital <= 0 || capital > 1e12 || cash < price * units + fee)
          )
            return report("Check capital and available cash.");
          save({
            capital,
            rows: [
              ...rows,
              {
                symbol: name,
                price,
                units,
                date,
                mark: practice ? price : Number(data.get("mark")),
                sector: String(data.get("sector") ?? "Demo"),
                fee,
                dividend: Number(data.get("dividend")),
              },
            ],
          });
        }}
      >
        <div className="fields">
          <label>
            Trade date
            <input
              required
              name="date"
              type="date"
              defaultValue={today()}
              max={today()}
            />
          </label>
          {practice ? (
            <label>
              Instrument
              <select value={symbol} onChange={(e) => pick(e.target.value)}>
                {stocks.slice(3).map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ₹{money(demo(s.name))}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <>
              <label>
                Symbol
                <input
                  name="symbol"
                  required
                  pattern="[A-Za-z0-9][A-Za-z0-9.]*"
                />
              </label>
              <label>
                Sector
                <input name="sector" required />
              </label>
            </>
          )}
          <label>
            Side
            <select value={side} onChange={(e) => choose(e.target.value)}>
              <option>Buy</option>
              <option>Sell</option>
            </select>
          </label>
          <label>
            Units
            <input
              required
              name="units"
              type="number"
              min="1"
              max="1000000"
              defaultValue="1"
            />
          </label>
          {(practice ? ["limit"] : ["price", "mark", "dividend"]).map((k) => (
            <label key={k}>
              {k === "limit" ? "Limit ₹ (blank for market)" : k + " ₹"}
              <input
                type="number"
                name={k}
                min={k === "dividend" ? 0 : 0.01}
                max="1000000000"
                step=".01"
                required={k !== "limit" && k !== "dividend"}
              />
            </label>
          ))}
        </div>
        {practice && (
          <label>
            <input style={{ width: "auto" }} type="checkbox" required /> I
            reviewed my downside and exit plan
          </label>
        )}
        <button>{practice ? "Simulate order" : "Record transaction"}</button>
        <span role="alert">{error}</span>
      </form>
      <h2>Transactions</h2>
      {rows.length === 0
        ? "No trades yet"
        : rows.map((r, i) => (
            <p key={i}>
              {r.date} · {r.symbol} · {r.units} @ ₹{r.price} · fees ₹
              {money(r.fee)} · dividends ₹{r.dividend}
            </p>
          ))}
      <button onClick={() => erase(key)}>Delete history</button>
      <a
        download={key + ".csv"}
        href={
          "data:text/csv;charset=utf-8," +
          encodeURIComponent(
            [
              "Date,Symbol,Units,Price,Mark,Fee,Dividend",
              ...rows.map((r) =>
                [
                  r.date,
                  r.symbol,
                  r.units,
                  r.price,
                  r.mark,
                  r.fee,
                  r.dividend,
                ].join(","),
              ),
            ].join("\n"),
          )
        }
      >
        Export CSV
      </a>
    </>
  );
}
const prompts = [
  "Instrument",
  "Strategy",
  "Entry reason",
  "Exit reason",
  "Mistakes",
  "Emotion",
  "Lesson",
];
type Entry = {
  date: string;
  result: number;
  notes: string[];
  buy: number;
  sell: number;
  units: number;
  risk: number;
  limit: number;
};
export function Journal() {
  const [entries, save] = useState<Entry[]>(() =>
    JSON.parse(localStorage.journal || "[]"),
  );
  const results = entries.map((e) => e.result),
    wins = results.filter((x) => x > 0),
    losses = results.filter((x) => x < 0);
  const avg = (a: number[]) => a.reduce((s, x) => s + x, 0) / (a.length || 1);
  let peak = 0,
    sum = 0,
    drawdown = 0;
  const monthly: Record<string, number> = {};
  for (const e of entries) {
    sum += e.result;
    peak = Math.max(peak, sum);
    drawdown = Math.max(drawdown, peak - sum);
    const m = e.date.slice(0, 7);
    monthly[m] = (monthly[m] || 0) + e.result;
  }
  return (
    <>
      <p>
        Closed long trades in ₹ before charges. Drawdown measures the largest
        decline in cumulative profit. Keep personal details out of notes.
      </p>
      <Summary
        data={{
          "Win %": (100 * wins.length) / (entries.length || 1),
          "Average profit": avg(wins),
          "Average loss": avg(losses),
          drawdown,
          ...monthly,
        }}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget),
            next = [
              ...entries,
              {
                date: String(f.get("date")),
                buy: Number(f.get("Buy")),
                sell: Number(f.get("Sell")),
                units: Number(f.get("Units")),
                notes: prompts.map((k) => String(f.get(k))),
                result:
                  (Number(f.get("Sell")) - Number(f.get("Buy"))) *
                  Number(f.get("Units")),
                risk: Number(f.get("Planned risk")),
                limit: Number(f.get("Daily loss limit")),
              },
            ].sort((a, b) => a.date.localeCompare(b.date));
          localStorage.journal = JSON.stringify(next);
          save(next);
          e.currentTarget.reset();
        }}
      >
        <div className="fields">
          <label>
            Date
            <input
              type="date"
              name="date"
              required
              max={today()}
              defaultValue={today()}
            />
          </label>
          {["Buy", "Sell", "Units", "Planned risk", "Daily loss limit"].map(
            (k) => (
              <label key={k}>
                {k}
                <input
                  type="number"
                  min={k === "Units" ? 1 : 0.01}
                  step={k === "Units" ? "1" : ".01"}
                  required
                  name={k}
                />
              </label>
            ),
          )}
          {prompts.map((k) => (
            <label key={k}>
              {k}
              <input name={k} required />
            </label>
          ))}
        </div>
        <button>Save journal entry</button>
      </form>
      {entries.map((e, i) => (
        <details key={i}>
          <summary>
            {e.date} · {e.notes[0]} · ₹{money(e.result)}{" "}
            {e.result < -e.risk && "Risk exceeded"}
          </summary>
          Buy ₹{e.buy} · Sell ₹{e.sell} · Units {e.units} · Risk ₹{e.risk} ·
          Daily limit ₹{e.limit}
          {e.notes.map((s, j) => (
            <p key={j}>
              {prompts[j]} · {s}
            </p>
          ))}
        </details>
      ))}
      <button onClick={() => erase("journal")}>Delete history</button>
    </>
  );
}
