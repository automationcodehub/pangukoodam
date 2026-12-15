import { useState } from "react";
import { VisualGuide } from "./VisualGuide";
const lessons = [
  [
    "Share",
    "பங்கு",
    "pangu",
    "A share represents part ownership in a company.",
    "ஒரு நிறுவனத்தின் உரிமையில் ஒரு சிறிய பகுதியே பங்கு.",
    "A bakery has 100 equal shares. You own",
    "shares",
    "Ownership %",
    1,
    "Doubling your shares at fixed total doubles your stake.",
    "A stake gives no guaranteed dividend.",
    "Does owning 10 of 100 shares guarantee a profit?",
    "No",
  ],
  [
    "Inflation",
    "பணவீக்கம்",
    "panaveekkam",
    "Rising general prices reduce purchasing power.",
    "விலைகள் பொதுவாக உயரும்போது பணத்தின் வாங்கும் திறன் குறையும்.",
    "A ₹200 grocery basket rises in price by",
    "percent",
    "Extra cost ₹",
    2,
    "Multiply price by the rate as a fraction.",
    "One product alone cannot measure economy-wide inflation.",
    "At 5%, does this basket cost ₹210?",
    "Yes",
  ],
  [
    "EPS",
    "ஒரு பங்குக்கான லாபம்",
    "laabam",
    "Basic earnings per share divides profit available to ordinary shareholders by weighted average shares.",
    "சாதாரண பங்குதாரர்களுக்கான லாபத்தை சராசரி பங்கு எண்ணிக்கையால் வகுக்கவும்.",
    "A shop with 1,000 unchanged shares earns",
    "thousand rupees",
    "EPS ₹",
    1,
    "Earnings go above the share count.",
    "EPS can rise after a buyback even with flat earnings.",
    "Is EPS always paid out as cash?",
    "No",
  ],
  [
    "Volume",
    "வர்த்தக அளவு",
    "alavu",
    "Volume counts units traded during a period.",
    "ஒரு காலத்தில் கைமாறிய பங்குகளின் எண்ணிக்கை.",
    "Each trade transfers 10 shares. Count",
    "trades",
    "Volume",
    10,
    "Count each transfer once.",
    "High volume alone says nothing about direction.",
    "Should you count both buyer and seller twice?",
    "No",
  ],
  [
    "Position risk",
    "இழப்பு அபாயம்",
    "izhappu",
    "A planned exit distance times units estimates loss before costs.",
    "ஒரு பங்கின் திட்டமிட்ட இழப்பை பங்குகளின் எண்ணிக்கையால் பெருக்கவும்.",
    "A practice position risks ₹3 per share across",
    "shares",
    "Planned risk ₹",
    3,
    "Distance times size.",
    "A gap can cause fills below a stop.",
    "Can actual losses exceed the plan?",
    "Yes",
  ],
  [
    "Call option",
    "வாங்கும் உரிமை",
    "vaangum urimai",
    "A long call gives the buyer a right to buy at the strike.",
    "குறிப்பிட்ட விலையில் வாங்கும் உரிமையை வாங்குபவர் பெறுகிறார்.",
    "A call expires below its strike. The buyer paid ₹5 per unit for",
    "units",
    "Premium lost ₹",
    5,
    "Below strike means no intrinsic value.",
    "The entire premium can be lost. Selling options has different risks.",
    "Does the buyer recover the premium here?",
    "No",
  ],
] as const;
export function Academy({ mode, ta }: { mode: string; ta: boolean }) {
  const [q, search] = useState(""),
    [id, pick] = useState(0),
    [n, set] = useState(10),
    [answer, check] = useState("");
  const [done, save] = useState(
    (localStorage.progress || "").split(",").filter(Boolean),
  );
  const [
    term,
    tamil,
    ,
    en,
    translation,
    example,
    unit,
    key,
    factor,
    trick,
    risk,
    question,
    right,
  ] = lessons[id];
  const matches = lessons
    .map((l, i) => ({ l, i }))
    .filter(
      ({ l }) =>
        !q.trim() ||
        (q.length === 1
          ? l[0].startsWith(q.toUpperCase())
          : q
              .toLowerCase()
              .trim()
              .split(/\s+/)
              .some((w) => l.slice(0, 3).join(" ").toLowerCase().includes(w))),
    );
  function open(i: number) {
    pick(i);
    check("");
    set(10);
  }
  return (
    <>
      {mode !== "academy" && (
        <>
          <label>
            {mode === "faq"
              ? "Local FAQ · Search by keyword, no AI connected"
              : "English, தமிழ் or Tanglish"}
            <input
              type="search"
              placeholder="Share, பங்கு, pangu"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c) => (
            <button key={c} onClick={() => search(c)}>
              {c}
            </button>
          ))}
        </>
      )}
      <p>
        {done.length} / {lessons.length} passed
      </p>
      {matches.map(({ l, i }) => (
        <button key={i} aria-pressed={id === i} onClick={() => open(i)}>
          {done.includes(String(i)) ? "✓ " : ""}
          {i + 1}. {ta ? l[1] : l[0]}
        </button>
      ))}
      {!matches.length ? (
        "No matching terms"
      ) : matches.some((m) => m.i === id) ? (
        <article>
          <h2>
            {term} · {tamil}
          </h2>
          <p>{ta ? translation : en}</p>
          <p>{ta ? en : translation}</p>
          <label>
            {example} {n} {unit}
            <input
              type="range"
              min="1"
              max="100"
              value={n}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
          <strong>
            {key} · {factor * n}
          </strong>
          <meter min={0} max={100} value={n} aria-label={key} />
          <p>
            {trick} {risk}
          </p>
          <h3>{question}</h3>
          {["Yes", "No"].map((a) => (
            <button
              key={a}
              aria-pressed={answer === a}
              onClick={() => {
                check(a);
                if (a === right && !done.includes(String(id))) {
                  const next = [...done, String(id)];
                  save(next);
                  localStorage.progress = next.join(",");
                }
              }}
            >
              {a}
            </button>
          ))}
          <span role="status">
            {answer &&
              (answer === right ? "Correct" : "Review the example and retry")}
          </span>
          <p />
          <button
            onClick={() => {
              search("");
              open((id + 1) % lessons.length);
            }}
          >
            Next · {lessons[(id + 1) % lessons.length][0]}
          </button>
        </article>
      ) : (
        "Select a matching term."
      )}
      {mode === "academy" && <VisualGuide />}
    </>
  );
}
