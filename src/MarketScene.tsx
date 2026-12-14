import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";

const slides = [
  "Bull and bear",
  "NSE",
  "BSE",
  "Gold",
  "Silver",
  "Crude oil",
  "Copper",
];

export function trackDepth(event: PointerEvent<HTMLElement>) {
  const node = event.currentTarget;
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    node.querySelector(".paused")
  )
    return;
  const rect = node.getBoundingClientRect();
  node.style.setProperty(
    "--x",
    String((event.clientX - rect.left) / rect.width - 0.5),
  );
  node.style.setProperty(
    "--y",
    String((event.clientY - rect.top) / rect.height - 0.5),
  );
}
export function resetDepth(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--x");
  event.currentTarget.style.removeProperty("--y");
}
export function MarketScene() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  const [paused, setPaused] = useState(() => localStorage.scene === "paused");
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scene.current!;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("offscreen", !entry.isIntersecting);
      setVisible(entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || reduced || !visible) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      6000,
    );
    return () => clearInterval(timer);
  }, [paused, reduced, visible]);
  return (
    <>
      <div className="banner-picks" role="group" aria-label="Banner images">
        {slides.map((name, i) => (
          <button
            key={name}
            className={"picture p" + i}
            title={name}
            aria-label={"Show " + name}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              if (!reduced) setPaused(true);
            }}
          />
        ))}
      </div>
      <div
        ref={scene}
        className={paused ? "scene paused" : "scene"}
        aria-hidden="true"
      >
        {index === 0 ? (
          <>
            <div className="illumination bull" />
            <div className="illumination bear" />
            <div className="dust" />
            <div className="dust far" />
            <div className="medallion">
              <div className="coin">
                {Array.from({ length: 7 }, (_, i) => (
                  <span
                    key={i}
                    style={{ transform: "translateZ(" + (i - 3) + "px)" }}
                  >
                    {i === 6 ? "₹" : ""}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div key={index} className="feature-art">
            <div className={"picture p" + index} />
            <span>{slides[index]}</span>
          </div>
        )}
      </div>
      <button
        className="motion-control"
        aria-label={paused ? "Play artwork" : "Pause artwork"}
        onClick={() => {
          localStorage.scene = paused ? "playing" : "paused";
          setPaused(!paused);
        }}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </>
  );
}
