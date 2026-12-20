import offers from "../content/offers.json";
import products from "../content/products.json";
import hours from "../content/hours.json";
import contact from "../content/contact.json";

const COLORS: Record<string, string> = {
  maroon: "#7a1f3d", green: "#2e7d4f", pink: "#d6648f", blue: "#2f5d9e",
  yellow: "#e2b93b", white: "#eeeae4", red: "#c0392b", orange: "#e67e22",
  black: "#222222", purple: "#6c3a8c",
};

function time12(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

export default function Home() {
  return (
    <>
      <header className="hero">
        <h1>{contact.shop_name}</h1>
        <p>{contact.address}</p>
        <p>Open {time12(hours.opening)} to {time12(hours.closing)}</p>
      </header>
      <main>
        {offers.offers.length > 0 && (
          <section>
            <h2>Offers</h2>
            <div className="offers">
              {offers.offers.map((o) => (
                <div className="offer" key={o.id}>
                  <b>{o.title}</b>
                  {o.text}
                  {o.valid_until && <small> (till {o.valid_until})</small>}
                </div>
              ))}
            </div>
          </section>
        )}
        <section>
          <h2>Our collection</h2>
          <div className="grid">
            {products.products.map((p) => (
              <div className="card" key={p.id}>
                <div className="swatch" style={{ background: COLORS[p.color ?? ""] ?? "#cccccc" }} />
                <div className="body">
                  <div className="name">{p.name}</div>
                  <div className="cat">{p.category}</div>
                  {p.price_inr != null && <div className="price">&#8377;{p.price_inr.toLocaleString("en-IN")}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div>{contact.address}</div>
        {contact.phone && <div>Call us: <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></div>}
      </footer>
    </>
  );
}
