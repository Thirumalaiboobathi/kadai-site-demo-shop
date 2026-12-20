import offers from "../content/offers.json";
import products from "../content/products.json";
import hours from "../content/hours.json";
import contact from "../content/contact.json";
import { OpenBadge, Offers } from "./live";
import { Saree } from "./saree";

const TA_CATEGORY: Record<string, string> = { silk: "பட்டு", cotton: "பருத்தி", kids: "குழந்தைகள்", men: "ஆண்கள்" };

function time12(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}
function digits(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
}

export default function Home() {
  const tel = contact.phone ? `tel:+${digits(contact.phone)}` : null;
  const wa = contact.phone ? `https://wa.me/${digits(contact.phone)}?text=${encodeURIComponent(`Hello ${contact.shop_name}, I saw your website.`)}` : null;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.shop_name} ${contact.address}`)}`;
  return (
    <>
      <header className="hero">
        <div className="zari" aria-hidden="true" />
        <div className="hero-in">
          <p className="kicker">Sarees · Silks · Cotton <span lang="ta">· புடவைகள் · பட்டு · பருத்தி</span></p>
          <h1>{contact.shop_name}</h1>
          <p className="addr">{contact.address}</p>
          <p className="hrs"><OpenBadge opening={hours.opening} closing={hours.closing} /></p>
          <div className="actions" role="group" aria-label="Contact">
            {tel && <a className="btn call" href={tel}>Call <span lang="ta">அழை</span></a>}
            {wa && <a className="btn wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
            <a className="btn map" href={map} target="_blank" rel="noopener noreferrer">Map <span lang="ta">வரைபடம்</span></a>
          </div>
        </div>
        <div className="zari" aria-hidden="true" />
      </header>
      <main>
        <Offers offers={offers.offers} />
        <section aria-labelledby="coll-h">
          <h2 id="coll-h">Our collection <span lang="ta">· எங்கள் தொகுப்பு</span></h2>
          <div className="grid">
            {products.products.map((p) => (
              <article className="card" key={p.id}>
                <Saree id={p.id} color={p.color ?? ""} category={p.category ?? ""} />
                <div className="body">
                  <h3 className="name">{p.name}</h3>
                  <div className="cat">{p.category}{TA_CATEGORY[p.category ?? ""] && <span lang="ta"> · {TA_CATEGORY[p.category ?? ""]}</span>}</div>
                  {p.price_inr != null && <div className="price">&#8377;{p.price_inr.toLocaleString("en-IN")}</div>}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="visit-h" className="visit">
          <h2 id="visit-h">Visit us <span lang="ta">· வருகை தாருங்கள்</span></h2>
          <dl>
            <div><dt>Address <span lang="ta">· முகவரி</span></dt><dd>{contact.address}</dd></div>
            <div><dt>Hours <span lang="ta">· நேரம்</span></dt><dd>{time12(hours.opening)} to {time12(hours.closing)} <span className="every">every day <span lang="ta">· தினமும்</span></span> <OpenBadge opening={hours.opening} closing={hours.closing} /></dd></div>
            {contact.phone && <div><dt>Phone <span lang="ta">· தொலைபேசி</span></dt><dd><a href={tel ?? "#"}>{contact.phone}</a></dd></div>}
          </dl>
          <div className="actions row">
            {tel && <a className="btn call" href={tel}>Call now <span lang="ta">அழை</span></a>}
            {wa && <a className="btn wa" href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
            <a className="btn map" href={map} target="_blank" rel="noopener noreferrer">Open in Maps <span lang="ta">வரைபடம்</span></a>
          </div>
        </section>
      </main>
      <footer>
        <div className="zari" aria-hidden="true" />
        <p>{contact.shop_name} · {contact.address}</p>
      </footer>
      <nav className="dock" aria-label="Quick contact">
        {tel && <a href={tel}>Call</a>}
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        <a href={map} target="_blank" rel="noopener noreferrer">Map</a>
      </nav>
    </>
  );
}
