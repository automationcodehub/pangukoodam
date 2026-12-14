import { PieChart, Pie } from "recharts";
export default function Portfolio() {
  const data = [
    { name: "Equity", value: 65, fill: "#13bb96" },
    { name: "Debt", value: 25, fill: "#578eff" },
    { name: "Cash", value: 10, fill: "#eeba54" },
  ];
  return (
    <>
      <small>Demo holdings</small>
      <strong>₹5,20,000</strong>
      <div className="flex flex-wrap items-center gap-4">
        <PieChart width={132} height={132} accessibilityLayer={false}>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={43}
            outerRadius={61}
            stroke="none"
            isAnimationActive={false}
          />
        </PieChart>
        <div>
          {data.map((s) => (
            <p key={s.name}>
              <span style={{ color: s.fill }}>●</span> {s.name} {s.value}%
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
