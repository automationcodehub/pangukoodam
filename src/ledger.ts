export type Trade = {
  date: string;
  symbol: string;
  units: number;
  price: number;
  mark: number;
  fee: number;
  dividend: number;
  sector: string;
};
export function balance(rows: Trade[], capital: number) {
  const positions = new Map<
    string,
    { units: number; cost: number; mark: number; sector: string }
  >();
  let cash = capital,
    realized = 0,
    fees = 0,
    income = 0;
  for (const { symbol, units, price, mark, sector, fee, dividend } of rows) {
    const p = positions.get(symbol) ?? { units: 0, cost: 0, mark, sector };
    if (units + p.units < 0) throw Error("Insufficient shares");
    if (units < 0) {
      const basis = p.cost / p.units;
      realized += (basis - price) * units;
      p.cost += basis * units;
    } else p.cost += price * units;
    cash -= price * units + fee - dividend;
    fees += fee;
    income += dividend;
    positions.set(symbol, {
      units: p.units + units,
      cost: p.units + units ? p.cost : 0,
      mark,
      sector,
    });
  }
  let value = 0,
    invested = 0;
  for (const p of positions.values()) {
    value += p.units * p.mark;
    invested += p.cost;
  }
  const unrealized = value - invested,
    gross = realized + unrealized + income;
  return {
    positions,
    cash,
    value,
    invested,
    realized,
    unrealized,
    fees,
    income,
    gross,
    net: gross - fees,
  };
}
