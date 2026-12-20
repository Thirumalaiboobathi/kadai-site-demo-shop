"use client";
// The only client code on the page: things that depend on "now" (shop open/closed, offer dates), computed in Indian time.
import { useEffect, useState } from "react";

const TA_MONTHS = ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"];
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function istNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}
const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

export function OpenBadge({ opening, closing }: { opening: string; closing: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => { const n = istNow().minutes; setOpen(n >= mins(opening) && n < mins(closing)); };
    tick(); const t = setInterval(tick, 60_000); return () => clearInterval(t);
  }, [opening, closing]);
  if (open === null) return <span className="badge pending" aria-hidden="true">&nbsp;</span>;
  return open
    ? <span className="badge open" role="status">Open now <span lang="ta">· இப்போது திறந்திருக்கிறது</span></span>
    : <span className="badge closed" role="status">Closed now <span lang="ta">· இப்போது மூடியிருக்கிறது</span></span>;
}

export type Offer = { id: string; title: string; text: string; discount_percent: number | null; valid_until: string | null };

function validText(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return { en: `Valid till ${day} ${EN_MONTHS[m - 1]} ${y}`, ta: `${day} ${TA_MONTHS[m - 1]} ${y} வரை` };
}
function daysLeft(d: string, today: string) { return Math.round((Date.parse(d) - Date.parse(today)) / 86_400_000); }

/** Offers, best discount first. Offers whose date has passed are hidden. The first one is the big banner. */
export function Offers({ offers }: { offers: Offer[] }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(istNow().day), []);
  const live = offers.filter((o) => !today || !o.valid_until || o.valid_until >= today).sort((a, b) => (b.discount_percent ?? 0) - (a.discount_percent ?? 0));
  if (live.length === 0) return null;
  const card = (o: Offer, big: boolean) => {
    const v = o.valid_until ? validText(o.valid_until) : null;
    const left = o.valid_until && today ? daysLeft(o.valid_until, today) : null;
    return (
      <article className={big ? "offer big" : "offer"} key={o.id}>
        {o.discount_percent ? <div className="pct" aria-label={`${o.discount_percent} percent off`}><b>{o.discount_percent}%</b><span>OFF</span></div> : <div className="pct star" aria-hidden="true">★</div>}
        <div className="otext">
          <h3>{o.title}</h3>
          <p>{o.text}</p>
          {v && <p className="valid"><span>{v.en}</span> <span lang="ta">· {v.ta}</span>{left !== null && left >= 0 && left <= 7 && <em>{left === 0 ? "Last day!" : `${left} day${left === 1 ? "" : "s"} left`}</em>}</p>}
        </div>
      </article>
    );
  };
  return (
    <section aria-labelledby="offers-h" className="offers-sec">
      <h2 id="offers-h">Offers <span lang="ta">· சலுகைகள்</span></h2>
      {card(live[0], true)}
      {live.length > 1 && <div className="offers-rest">{live.slice(1).map((o) => card(o, false))}</div>}
    </section>
  );
}
