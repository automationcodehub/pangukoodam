import "./gallery.css";
const venues = [
  ["NSE", "Exchange Plaza"],
  ["BSE", "Phiroze Jeejeebhoy Towers"],
];
const goods = [
  ["Gold", "Precious metal"],
  ["Silver", "Precious metal"],
  ["Crude oil", "Energy"],
  ["Copper", "Industrial metal"],
];
export function Gallery() {
  return (
    <div id="gallery">
      <div className="row">
        <h2>Stock exchanges</h2>
        <small>Mumbai · 3D illustrations</small>
      </div>
      <div className="venues">
        {venues.map(([symbol, name], i) => (
          <figure key={symbol}>
            <div
              className="art"
              role="img"
              aria-label={name + " in Mumbai at dusk"}
              style={{ backgroundPosition: i ? "center bottom" : "center top" }}
            />
            <figcaption>
              <strong>{symbol}</strong>
              {name}
            </figcaption>
          </figure>
        ))}
      </div>
      <h2>Commodities</h2>
      <div className="goods">
        {goods.map(([name, category], i) => (
          <figure key={name}>
            <div
              className="art"
              role="img"
              aria-label={name + " illustration"}
              style={{
                backgroundPosition:
                  (i % 2 ? "right" : "left") + (i < 2 ? " top" : " bottom"),
              }}
            />
            <figcaption>
              <b>{name}</b>
              <small>{category}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
