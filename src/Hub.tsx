import { Explorer, About } from "./Explorer";
import { Lab, Journal } from "./Lab";
import { Academy } from "./Academy";
import { Brokers, Finance } from "./Finance";
export default function Hub({
  mode,
  light,
  title,
  ta,
}: {
  mode: string;
  light: boolean;
  title: string;
  ta: boolean;
}) {
  return (
    <section className="hub">
      <a href="#home">Overview</a> / {title}
      <div className="module-heading">
        <h1>{title}</h1>
        <picture>
          <img
            src={
              "assets/banners/" +
              (light ? "light" : "dark") +
              "/" +
              mode +
              ".webp"
            }
            width="640"
            height="360"
            alt=""
          />
        </picture>
      </div>
      {mode === "explorer" ? (
        <Explorer />
      ) : mode === "about" ? (
        <About />
      ) : mode === "journal" ? (
        <Journal />
      ) : mode === "practice" || mode === "holdings" ? (
        <Lab key={mode} practice={mode === "practice"} />
      ) : mode === "finance" ? (
        <Finance />
      ) : mode === "brokers" ? (
        <Brokers />
      ) : (
        <Academy key={mode} mode={mode} ta={ta} />
      )}
    </section>
  );
}
