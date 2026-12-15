import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { stocks, sign } from "./data";
export const Mark = () => (
  <img
    className="mark"
    src="assets/brand/mark-112.png"
    width="48"
    height="48"
    alt=""
  />
);
const sources = (mobile: boolean, type: string) =>
  (mobile ? [480, 768, 1080] : [768, 1080, 1440, 1914])
    .map(
      (w) =>
        "assets/banners/" +
        (mobile ? "mobile" : "hero") +
        "-" +
        w +
        "." +
        type +
        " " +
        w +
        "w",
    )
    .join(", ");
export function HeroArtwork() {
  return (
    <picture className="panorama">
      {[true, false].flatMap((mobile) =>
        ["avif", "webp"].map((format) => (
          <source
            key={String(mobile) + format}
            type={"image/" + format}
            media={mobile ? "(max-width:650px)" : undefined}
            sizes="(min-width:1151px) min(80vw, 1660px), 96vw"
            srcSet={sources(mobile, format)}
          />
        )),
      )}
      <img
        src="assets/banners/hero-1080.webp"
        alt=""
        width="1914"
        height="822"
        fetchPriority="high"
      />
    </picture>
  );
}
const features = [
  ["search", "Stock search", "தேடல்", ""],
  ["candles", "Market analysis", "சந்தை", "markets"],
  ["portfolio", "My holdings", "முதலீடு", "holdings"],
  ["calculator", "Calculators", "கணிப்பான்கள்", "finance"],
  ["star", "Watchlist", "பட்டியல்", "watchlist"],
  ["comparison", "Compare brokers", "தரகர்கள்", "brokers"],
  ["education", "Academy", "கல்வி", "academy"],
  ["terminal", "Practice lab", "பயிற்சி", "practice"],
];
export function FeatureRail({
  ta,
  search,
}: {
  ta: boolean;
  search: () => void;
}) {
  return (
    <div className="features">
      {features.map(([icon, text, tamil, key]) => {
        const content = (
          <>
            <img
              src={"assets/illustrations/" + icon + ".webp"}
              alt=""
              width="48"
              height="48"
            />
            <span lang={ta ? "ta" : "en"}>{ta ? tamil : text}</span>
          </>
        );
        return key ? (
          <a key={key} href={"#" + key}>
            {content}
          </a>
        ) : (
          <button key={icon} onClick={search}>
            {content}
          </button>
        );
      })}
    </div>
  );
}
export function Ticker({ onSelect }: { onSelect: (id: number) => void }) {
  const [start, set] = useState(0);
  const tickers = stocks.slice(3);
  const up = tickers.filter((s) => s.change > 0).length;
  return (
    <div className="tape">
      <span title="Advances and declines in the eight-stock demo">
        Demo · {up}↑ {tickers.length - up}↓
      </span>
      <button
        aria-label="Previous ticker"
        onClick={() => set((start + tickers.length - 1) % tickers.length)}
      >
        <ChevronLeft size={16} />
      </button>
      <div key={start}>
        {Array.from(
          { length: 5 },
          (_, i) => tickers[(i + start) % tickers.length],
        ).map((s) => (
          <button
            key={s.i}
            title={s.company + " · simulated"}
            onClick={() => onSelect(s.i)}
          >
            {s.name}{" "}
            <b className={s.change > 0 ? "gain" : "loss"}>{sign(s.change)}</b>
          </button>
        ))}
      </div>
      <button
        aria-label="Next ticker"
        onClick={() => set((start + 1) % tickers.length)}
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
