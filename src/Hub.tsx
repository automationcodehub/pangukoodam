import { Explorer, About } from "./Explorer";
import { Lab, Journal } from "./Lab";
import { Academy } from "./Academy";
import { Brokers, Finance } from "./Finance";
export default function Hub({
  mode,
  title,
  ta,
}: {
  mode: string;
  title: string;
  ta: boolean;
}) {
  return (
    <section className="hub">
      <a href="#home">Overview</a> / {title}
      <h1>{title}</h1>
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
