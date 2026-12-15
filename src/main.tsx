import { useState, useRef, useEffect, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  Landmark,
  ChartCandlestick,
  Star,
  BriefcaseBusiness,
  Newspaper,
  Calculator,
  History,
  BrainCircuit,
  Menu,
  Sun,
  Moon,
  Search,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  TrendingUp,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { stocks, quote, matches, money, sign } from "./data";
import { Tools } from "./Tools";
import "./style.css";
import { MarketScene, trackDepth, resetDepth } from "./MarketScene";
import "./depth.css";
import "./banner.css";
import { Gallery } from "./Gallery";
const Chart = lazy(() => import("./Chart").then((m) => ({ default: m.Chart })));
const Portfolio = lazy(() => import("./Portfolio"));
import "./hub.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-tamil";
import { HeroArtwork, FeatureRail, Ticker, Mark } from "./Cinematic";
import "./cinematic.css";
const Hub = lazy(() => import("./Hub"));
const modules = [
  ["Stock explorer", "explorer", TrendingUp, "பங்குகள்"],
  ["Practice lab", "practice", ChartCandlestick, "பயிற்சி"],
  ["My holdings", "holdings", BriefcaseBusiness, "முதலீடு"],
  ["Trade journal", "journal", History, "குறிப்புகள்"],
  ["Academy", "academy", Landmark, "கல்வி"],
  ["Calculators", "finance", Calculator, "கணிப்பான்கள்"],
  ["Compare brokers", "brokers", Layers, "தரகர்கள்"],
  ["Dictionary", "dictionary", Newspaper, "அகராதி"],
  ["Learning FAQ", "faq", BrainCircuit, "கேள்விகள்"],
  ["Terms & support", "about", Landmark, "உதவி"],
] as const;
const links = [
  ["Overview", "home", LayoutDashboard],
  modules[0],
  ["Markets", "markets", ChartCandlestick],
  ["Watchlist", "watchlist", Star],
  ["Market gallery", "gallery", Landmark],
  ["Portfolio", "portfolio", BriefcaseBusiness],
  ["Sectors", "sectors", Layers],
  ["Market news", "news", Newspaper],
  ...modules.slice(1, -1),
  ["Calculator", "calculator", Calculator],
  ["Time machine", "history", History],
  ["AI risk analysis", "risk", BrainCircuit],
  modules[modules.length - 1],
] as const;
function Spark({ id }: { id: number }) {
  const down = stocks[id].change < 0;
  const pts = Array.from(
    { length: 46 },
    (_, i) =>
      i +
      "," +
      ((down ? 5 + i * 0.23 : 17 - i * 0.24) +
        2 * Math.sin(i * 0.45 + id) +
        1.5 * Math.sin(i * 2.2) +
        Math.cos(i * 5.5 + id)),
  ).join(" ");
  return (
    <svg aria-hidden className={down ? "loss" : "gain"} viewBox="0 0 45 22">
      <defs>
        <linearGradient id={"g" + id} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".32" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={"0,22 " + pts + " 45,22"} fill={"url(#g" + id + ")"} />
      <polyline
        points={pts}
        fill="none"
        stroke="currentColor"
        strokeWidth=".82"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function App() {
  const [light, theme] = useState(localStorage.theme === "light"),
    [open, toggle] = useState(false),
    [active, select] = useState(location.hash.slice(1) || "home"),
    [id, pick] = useState(0),
    [exchange, setExchange] = useState("NSE"),
    [query, search] = useState(""),
    [losers, sort] = useState(false),
    [watch, save] = useState<number[]>(() =>
      JSON.parse(localStorage.watch ?? "[3,4,5,6,8]"),
    );
  useEffect(() => {
    if (open) document.querySelector<HTMLElement>("aside .brand")?.focus();
  }, [open]);
  const [ta, language] = useState(localStorage.language === "ta");
  const current = modules.find((m) => m[1] === active);
  useEffect(() => {
    if (current) window.scrollTo(0, 0);
    else document.getElementById(active)?.scrollIntoView();
  }, [active, current]);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    localStorage.watch = JSON.stringify(watch);
  }, [watch]);
  useEffect(() => {
    localStorage.theme = light ? "light" : "dark";
    document.documentElement.classList.toggle("light", light);
  }, [light]);
  useEffect(() => {
    const change = () => select(location.hash.slice(1) || "home");
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  function show(i: number) {
    pick(i);
    dialog.current?.close();
    location.hash = "markets";
    document.getElementById("markets")?.scrollIntoView();
  }
  function rows(list: number[], edit = false) {
    return list.map((i) => {
      const s = stocks[i],
        held = watch.includes(i);
      return (
        <div key={i} className="stock">
          <button onClick={() => show(i)}>
            <span className={"badge c" + i}>{s.name[0]}</span>
            <span className="truncate">
              {s.name}
              <small className="truncate">{s.company}</small>
            </span>
            <span className="ml-auto text-right">
              ₹{money(quote(i, exchange))}
              <small className={s.change < 0 ? "loss" : "gain"}>
                {sign(s.change)}
              </small>
            </span>
          </button>
          {edit && (
            <button
              aria-label={(held ? "Remove " : "Watch ") + s.name}
              onClick={() =>
                save(held ? watch.filter((x) => x !== i) : [...watch, i])
              }
            >
              <Star
                size={17}
                color="var(--gold)"
                fill={held ? "var(--gold)" : "none"}
              />
            </button>
          )}
        </div>
      );
    });
  }
  return (
    <MotionConfig reducedMotion="user">
      <div
        id="home"
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            toggle(false);
            document.querySelector<HTMLElement>(".hamb")?.focus();
          }
        }}
      >
        <aside className={open ? "open" : ""}>
          <a className="brand" href="#home" onClick={() => toggle(false)}>
            <Mark />
            <span lang="ta">
              பங்குக்கூடம்<small lang="en">Pangukoodam</small>
            </span>
          </a>
          <nav>
            {links.map(([title, key, Icon, tamil], i) => (
              <div key={key}>
                {(i === 0 || key === "practice" || key === "calculator") && (
                  <small>
                    {i
                      ? key === "practice"
                        ? "Learn & practice"
                        : "Investment tools"
                      : "Menu"}
                  </small>
                )}
                <a
                  aria-current={active === key ? "page" : undefined}
                  href={"#" + key}
                  onClick={() => toggle(false)}
                >
                  <Icon size={19} />
                  {ta && tamil ? tamil : title}
                </a>
              </div>
            ))}
          </nav>
        </aside>
        {open && (
          <button
            className="overlay"
            aria-label="Close navigation"
            onClick={() => toggle(false)}
          />
        )}
        <header>
          <button
            className="hamb"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            <Menu />
          </button>
          <span className="mobile" lang="ta">
            <Mark />
            பங்குக்கூடம்
          </span>
          <button
            className="search"
            aria-label="Search stocks on NSE, BSE…"
            onClick={() => dialog.current?.showModal()}
          >
            <Search size={18} />
            <span>Search stocks on NSE, BSE…</span>
          </button>
          <button
            aria-label={ta ? "EN language" : "தமிழ் language"}
            onClick={() => {
              language(!ta);
              localStorage.language = ta ? "en" : "ta";
            }}
          >
            {ta ? "EN" : "தமிழ்"}
          </button>
          <span className="demo">Demo data</span>
          <button
            className="theme"
            aria-label={light ? "Dark theme" : "Light theme"}
            onClick={() => theme(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
        </header>
        <dialog ref={dialog} aria-label="Search stocks">
          <div className="row">
            <h2>Search stocks</h2>
            <button
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="flex gap-2">
            <select
              aria-label="Market exchange"
              value={exchange}
              onChange={(e) => setExchange(e.target.value)}
            >
              <option>NSE</option>
              <option>BSE</option>
            </select>
            <input
              autoFocus
              type="search"
              aria-label="Ticker"
              placeholder="Company or symbol"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <div className="shortcuts">
            {links
              .filter(([name]) =>
                name.toLowerCase().includes(query.toLowerCase()),
              )
              .map(([name, key]) => (
                <a
                  href={"#" + key}
                  key={key}
                  onClick={() => dialog.current?.close()}
                >
                  {name}
                </a>
              ))}
          </div>
          <p>Demo quotes · Star to update watchlist</p>
          {rows(
            stocks.filter((s) => matches(s, query)).map((s) => s.i),
            true,
          )}
          {!stocks.some((s) => matches(s, query)) && "No matching stocks"}
        </dialog>
        <main>
          {current ? (
            <Suspense
              fallback={
                <section className="skeleton" role="status">
                  Loading…
                </section>
              }
            >
              <Hub
                mode={active}
                title={ta ? current[3] : current[0]}
                ta={ta}
                light={light}
              />
            </Suspense>
          ) : (
            <>
              <motion.div
                className="hero"
                onPointerMove={trackDepth}
                onPointerLeave={resetDepth}
                initial={{ opacity: 0.75 }}
                animate={{ opacity: 1 }}
              >
                <HeroArtwork />
                <h1 lang="ta">பங்குக்கூடம்</h1>
                <div className="strap">Stock Market Hub</div>
                <div className="motto">
                  Analyze <i>•</i> Trade <i>•</i> Invest <i>•</i> Grow
                </div>
                <div className="calls">
                  <a href="#explorer">Explore market ↗</a>
                  <a href="#academy">Start learning</a>
                </div>
                <MarketScene />
              </motion.div>
              <FeatureRail ta={ta} search={() => dialog.current?.showModal()} />
              <Ticker onSelect={show} />
              <div className="row heading">
                <h2>Market overview</h2>
                <small>Demo · 11 Dec 2026 · 15:30 IST</small>
              </div>
              <div className="cards">
                {stocks.slice(0, 3).map((s) => {
                  const Icon = s.change < 0 ? ArrowDownRight : ArrowUpRight;
                  return (
                    <button
                      key={s.i}
                      onPointerMove={trackDepth}
                      onPointerLeave={resetDepth}
                      onClick={() => show(s.i)}
                      aria-pressed={id === s.i}
                    >
                      <span>{s.name}</span>
                      <strong>{money(s.price)}</strong>
                      <div className={s.change < 0 ? "loss" : "gain"}>
                        <Icon size={16} />
                        {s.change > 0 ? "+" : ""}
                        {money((s.price * s.change) / (100 + s.change))} (
                        {sign(s.change)})
                      </div>
                      <Spark id={s.i} />
                    </button>
                  );
                })}
              </div>
              <div className="pair top">
                <Suspense
                  fallback={<section id="markets">Loading chart…</section>}
                >
                  <Chart
                    id={id}
                    light={light}
                    price={quote(id, exchange)}
                    exchange={exchange}
                  />
                </Suspense>
                <section id="watchlist">
                  <div className="row">
                    <h2>Watchlist</h2>
                    <button
                      className="gain"
                      onClick={() => dialog.current?.showModal()}
                    >
                      + Add stock
                    </button>
                  </div>
                  <small>{exchange} · Demo prices</small>
                  {rows(watch, true)}
                  {!watch.length && <p>Add stocks to track them here.</p>}
                </section>
              </div>
              <Gallery />
              <div className="pair">
                <section>
                  <div className="row">
                    <h2>Top movers</h2>
                    <div className="tabs">
                      {["Gainers", "Losers"].map((t, i) => (
                        <button
                          key={t}
                          aria-pressed={!!i === losers}
                          onClick={() => sort(!!i)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  {rows(
                    stocks
                      .slice(3)
                      .filter((s) => s.change < 0 === losers)
                      .sort((a, b) => (losers ? 1 : -1) * (a.change - b.change))
                      .slice(0, 3)
                      .map((s) => s.i),
                  )}
                </section>
                <section id="sectors">
                  <h2>Sector overview</h2>
                  {[
                    "Banking",
                    "Technology",
                    "Energy",
                    "Auto",
                    "Consumer goods",
                  ].map((s, i) => {
                    const v = [1.52, 1.18, 0.62, -0.37, -0.94][i];
                    return (
                      <div className="sector" key={s}>
                        <span>{s}</span>
                        <div
                          className={v < 0 ? "loss" : "gain"}
                          style={{ width: Math.abs(v) * 55 + "%" }}
                        />
                        <span className={v < 0 ? "loss" : "gain"}>
                          {sign(v)}
                        </span>
                      </div>
                    );
                  })}
                </section>
              </div>
              <div className="pair">
                <section id="portfolio">
                  <h2>Portfolio overview</h2>
                  <Suspense>
                    <Portfolio />
                  </Suspense>
                </section>
                <section id="news">
                  <h2>Market news</h2>
                  <a href="#explorer">Official market sources ↗</a>
                  <br />
                  <small>Fictional headlines · Demo session</small>
                  {[
                    "Banking leads sector advances",
                    "Sensex ends the session higher",
                    "Consumer stocks slip",
                  ].map((n, i) => (
                    <details key={n}>
                      <summary>{n}</summary>
                      <p>
                        {
                          [
                            "SBI gained 3.14% in the simulated session.",
                            "The sample index rose 0.62% to 81,765.42.",
                            "The consumer goods basket fell 0.94%, with ITC down 1.22%.",
                          ][i]
                        }
                      </p>
                    </details>
                  ))}
                </section>
              </div>
              <Tools />
            </>
          )}
          <footer>
            <div className="footlinks">
              <Mark />
              <b lang="ta">பங்குக்கூடம்</b>
              <a href="#academy">Academy</a>
              <a href="#dictionary">Dictionary</a>
              <a href="#practice">Practice lab</a>
              <a href="#journal">Journal</a>
              <a href="#risk">Risk awareness</a>
            </div>
            <a href="#about">Terms, privacy, disclosures & support ↗</a>
            <br />
            For educational use only. All quotes, charts, headlines and
            dashboard holdings are simulated. Estimates exclude taxes and actual
            broker charges. This is not investment advice. Returns are not
            guaranteed.
          </footer>
        </main>
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
