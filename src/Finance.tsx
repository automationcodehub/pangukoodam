import { useState } from "react";
import { tools, segments, cost, tariff } from "./math";
import { money } from "./data";
export function Finance() {
  const [index, set] = useState(0),
    [values, edit] = useState<string[]>([]),
    [segment, choose] = useState(0);
  const broker = index === tools.length;
  const [, fields, description, calculate] = tools[index] ?? [
    "",
    "Buy,Sell,Units,Orders per side",
    "₹ • Zerodha standard online NSE round trip, equal fills on each side. Enter premium for options and total units for derivatives. Excludes exercise, DP, IPFT, rounding and special charges. Indicative only. Historical tariffs unavailable.",
    () => 0,
  ];
  const labels = fields.split(","),
    v = labels.map(
      (k, i) =>
        values[i] ??
        String(
          /Orders/.test(k)
            ? 1
            : /%/.test(k)
              ? 8
              : /Years/.test(k)
                ? 5
                : /Units/.test(k)
                  ? 10
                  : k === "Trough"
                    ? 80
                    : [100, 120, 150, 5][i],
        ),
    );
  const nums = v.map(Number),
    [a, b, c, d] = nums;
  const estimate = cost(segment, a, b, c, d);
  const result = broker ? estimate.net : calculate(...nums);
  const valid =
    Number.isFinite(result) &&
    v.every(
      (x, i) =>
        x !== "" &&
        +x <= 1e12 &&
        (+x > 0 || (+x === 0 && /Rate|Charges|Final|Expiry/.test(labels[i]))) &&
        (!/Units|Orders|Lot|Years/.test(labels[i]) || Number.isInteger(+x)) &&
        (!/Years|Risk %/.test(labels[i]) || +x <= 100),
    ) &&
    (!broker || d <= c);
  return (
    <>
      <label>
        Calculator
        <select
          value={index}
          onChange={(e) => {
            set(+e.target.value);
            edit([]);
          }}
        >
          {[...tools.map((t) => t[0]), "Brokerage"].map((t, i) => (
            <option key={t} value={i}>
              {t}
            </option>
          ))}
        </select>
      </label>
      {broker && (
        <label>
          Segment
          <select onChange={(e) => choose(+e.target.value)} value={segment}>
            {segments.map((s, i) => (
              <option key={s} value={i}>
                {s}
              </option>
            ))}
          </select>
        </label>
      )}
      <p>{description}</p>
      <div className="fields">
        {labels.map((k, i) => (
          <label key={k}>
            {k}
            <input
              type="number"
              value={v[i]}
              onChange={(e) =>
                edit(v.map((x, j) => (i === j ? e.target.value : x)))
              }
            />
          </label>
        ))}
      </div>
      {valid ? (
        <>
          <output className={result < 0 ? "loss" : "gain"}>
            {broker ? "Estimated net P&L" : "Result"} · {money(result)}{" "}
            {description.split(" ")[0]}
          </output>
          <meter
            aria-label="Absolute result relative to first input plus absolute result"
            value={Math.abs(result)}
            max={a + Math.abs(result)}
          />
          {broker && (
            <div className="tiles">
              {Object.entries(estimate).map(([k, x]) => (
                <div key={k}>
                  {k} <b>₹{money(x)}</b>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <p role="alert">
          Check positive inputs, whole counts, strike order and bounds.
        </p>
      )}
      <p>
        Change the sample values to recalculate. Assume constant rates and no
        additional costs or tax. Educational estimates only.
      </p>
      <button
        onClick={() => {
          edit([]);
          choose(0);
        }}
      >
        Reset example
      </button>
      <button onClick={() => window.print()}>Print</button>
    </>
  );
}
const directory = [
  "Zerodha zerodha.com",
  "Groww groww.in",
  "Upstox upstox.com",
  "Angel_One angelone.in",
  "Dhan dhan.co",
  "5paisa 5paisa.com",
  "Fyers fyers.in",
  "Shoonya shoonya.com",
  "Kotak_Neo kotaksecurities.com",
  "ICICI_Direct icicidirect.com",
  "HDFC_Securities hdfcsec.com",
  "Mirae_Asset_Sharekhan sharekhan.com",
  "Motilal_Oswal motilaloswal.com",
  "Paytm_Money paytmmoney.com",
  "SBI_Securities sbisecurities.in",
  "IIFL_Capital_Services indiainfoline.com",
  "Axis_Direct simplehai.axisdirect.in",
].map((x, i) => {
  const [name, domain] = x.split(" ");
  return {
    name: name.replaceAll("_", " "),
    site: "https://" + domain,
    apps: [
      [
        "https://play.google.com/store/apps/details?id=com.zerodha.kite3",
        "https://apps.apple.com/in/app/zerodha-kite-trade-invest/id1449453802",
      ],
      [
        "https://play.google.com/store/apps/details?id=com.nextbillion.groww",
        "https://apps.apple.com/in/app/groww-stocks-mutual-fund-ipo/id1404871703",
      ],
    ][i],
    partner: "Not Applied",
    pricing: [tariff.source, "https://groww.in/pricing"][i],
    fees: [
      ["Zero", "Lower of ₹20 or 0.03%", "Lower of ₹20 or 0.03%", "₹20"],
      [
        "Lower of ₹20 or 0.1%, ₹5 minimum*",
        "Lower of ₹20 or 0.1%, ₹5 minimum*",
      ],
    ][i],
  };
});
export function Brokers() {
  const [ids, pick] = useState([0, 1]),
    [q, search] = useState(""),
    [sort, order] = useState(false);
  const rows = [
    ["Broker", ...segments, "Pricing"],
    ...ids.map((i) => {
      const b = directory[i];
      return [
        b.name,
        ...segments.map((_, j) => b.fees?.[j] ?? "Unavailable"),
        b.pricing ?? "Unavailable",
      ];
    }),
  ];
  const list = directory
    .map((b, i) => ({ ...b, i }))
    .filter((b) => b.name.toLowerCase().includes(q.toLowerCase()));
  if (sort) list.sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <label>
        Find a broker
        <input
          type="search"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <button aria-pressed={sort} onClick={() => order(!sort)}>
        A–Z
      </button>{" "}
      Select up to four
      <div className="tiles">
        {list.map(({ name, i, site, apps }) => (
          <div key={i}>
            <button
              disabled={ids.length === 4 && !ids.includes(i)}
              aria-pressed={ids.includes(i)}
              onClick={() =>
                pick(ids.includes(i) ? ids.filter((x) => x !== i) : [...ids, i])
              }
            >
              {name}
            </button>
            <a href={site}>Website ↗</a>
            {apps && (
              <div className="w-full">
                <a href={apps[0]}>Google Play ↗</a> ·{" "}
                <a href={apps[1]}>App Store ↗</a>
              </div>
            )}
          </div>
        ))}
      </div>
      {!list.length && "No matches"}
      {ids.length > 0 && (
        <>
          <div className="scroll">
            <table>
              <tbody>
                {rows[0].map((k, j) => (
                  <tr key={k}>
                    {rows.map((r, i) => (
                      <td key={i}>
                        {i && j === 5 && r[j].startsWith("https:") ? (
                          <a href={r[j]}>Source ↗</a>
                        ) : (
                          r[j]
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a
            download="comparison.csv"
            href={
              "data:text/csv;charset=utf-8," +
              encodeURIComponent(
                rows
                  .map((r) => r.map((x) => '"' + x + '"').join(","))
                  .join("\r\n"),
              )
            }
          >
            Export CSV
          </a>{" "}
          <button onClick={() => window.print()}>Print</button>
        </>
      )}
      <p>
        Online brokerage per executed order · checked {tariff.verified}.
        *Standard Groww equity only, special funding and small-order exceptions
        may apply. Verify full charges, registration and apps directly before
        opening an account. No affiliate links.
      </p>
    </>
  );
}
