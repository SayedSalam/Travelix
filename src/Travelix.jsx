import React, { useState, useEffect, useRef } from "react";
import {
  Plane, Search, MapPin, Star, Heart, Sun, Moon, Users, Calendar,
  ArrowRight, ArrowLeft, Wifi, Waves, Dumbbell, Coffee, Utensils,
  ShieldCheck, Sparkles, Check, Quote, Globe, Filter, Crown, Wind, Compass,
} from "lucide-react";

/* ============================================================
   TRAVELIX — editorial luxury travel platform
   Palette: Midnight #0C1B24 · Porcelain #FBF9F4 · Lagoon #16667F
            Golden Hour #C98A2B
   Type:    Fraunces (display) · Hanken Grotesk (body) · IBM Plex Mono (ticket/data)
   Signature: boarding-pass search card
   ============================================================ */

const THEME_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Hanken+Grotesk:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

  .tvx { --lagoon:#16667F; --lagoon-deep:#0E4A5D; --gold:#C98A2B; --gold-soft:#E3B15C; }
  .tvx[data-theme="light"] {
    --bg:#FBF9F4; --card:#FFFFFF; --ink:#0C1B24; --muted:#5C6B73;
    --line:rgba(12,27,36,.12); --line-soft:rgba(12,27,36,.07);
    --wash:#F1EDE3;
    --shadow:0 30px 70px -30px rgba(12,27,36,.35);
    --elev:0 10px 34px -16px rgba(12,27,36,.22);
  }
  .tvx[data-theme="dark"] {
    --bg:#0A141B; --card:#122029; --ink:#F2EEE6; --muted:#8FA0A8;
    --line:rgba(242,238,230,.14); --line-soft:rgba(242,238,230,.07);
    --wash:#0F1B23;
    --shadow:0 30px 80px -30px rgba(0,0,0,.75);
    --elev:0 12px 36px -16px rgba(0,0,0,.6);
  }
  .tvx {
    font-family:'Hanken Grotesk',system-ui,sans-serif;
    background:var(--bg); color:var(--ink);
    -webkit-font-smoothing:antialiased;
    transition:background .5s ease,color .3s ease;
  }
  .tvx *::selection { background:var(--gold); color:#fff; }
  .serif { font-family:'Fraunces',Georgia,serif; }
  .mono  { font-family:'IBM Plex Mono',monospace; }
  .eyebrow {
    font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:500;
    letter-spacing:.28em; text-transform:uppercase; color:var(--gold);
  }
  .display { font-family:'Fraunces',Georgia,serif; font-weight:500; letter-spacing:-.015em; line-height:1.04; }
  .display em { font-style:italic; font-weight:400; color:var(--gold); }

  @keyframes tvxUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes tvxFade { from{opacity:0} to{opacity:1} }
  @keyframes tvxKen { from{transform:scale(1.06)} to{transform:scale(1)} }
  .up   { animation:tvxUp .9s cubic-bezier(.16,1,.3,1) both; }
  .fade { animation:tvxFade 1.2s ease both; }

  .card-lift { transition:transform .55s cubic-bezier(.16,1,.3,1),box-shadow .55s; }
  .card-lift:hover { transform:translateY(-6px); box-shadow:var(--shadow); }
  .zoom-img { overflow:hidden; }
  .zoom-img img { transition:transform 1.2s cubic-bezier(.16,1,.3,1); }
  .zoom-img:hover img { transform:scale(1.05); }

  .tvx :focus-visible { outline:2px solid var(--gold); outline-offset:3px; border-radius:6px; }
  .tvx input, .tvx select { font-family:inherit; }

  /* boarding pass */
  .bpass {
    display:grid; grid-template-columns:1fr 190px; border-radius:18px;
    background:var(--card); box-shadow:var(--shadow); overflow:hidden;
    border:1px solid var(--line-soft);
  }
  .bpass-perf { position:relative; border-left:2px dashed var(--line); }
  .bpass-perf::before, .bpass-perf::after {
    content:""; position:absolute; left:-13px; width:24px; height:24px;
    border-radius:50%; background:var(--bg);
  }
  .bpass-perf::before { top:-12px; } .bpass-perf::after { bottom:-12px; }
  .bpass-fields { display:grid; grid-template-columns:1.1fr 1.1fr 1fr 1fr auto; }
  .bfield { padding:20px 22px; border-right:1px solid var(--line-soft); }
  .bfield label {
    display:block; font-family:'IBM Plex Mono',monospace; font-size:10px;
    letter-spacing:.22em; text-transform:uppercase; color:var(--muted); margin-bottom:8px;
  }
  .bfield input, .bfield select {
    width:100%; border:none; background:transparent; color:var(--ink);
    font-size:15.5px; font-weight:600; outline:none;
  }
  .barcode {
    background:repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 5px,
      var(--ink) 5px 6px, transparent 6px 10px, var(--ink) 10px 13px, transparent 13px 16px);
    height:44px; opacity:.85;
  }

  .gridDest { display:grid; grid-template-columns:repeat(4,1fr); grid-auto-rows:260px; gap:18px; }
  .gd-hero { grid-column:span 2; grid-row:span 2; }
  .gridHotels { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; }
  .gridExp { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
  .gridRev { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
  .gridPlans { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
  .resultsLayout { display:grid; grid-template-columns:280px 1fr; gap:32px; }
  .detailGrid { display:grid; grid-template-columns:1.6fr 1fr; gap:32px; }
  .footGrid { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:40px; }

  @media (max-width:1024px){
    .gridDest{grid-template-columns:repeat(2,1fr);} .gridHotels{grid-template-columns:repeat(2,1fr);}
    .gridExp{grid-template-columns:repeat(2,1fr);} .bpass-fields{grid-template-columns:1fr 1fr;}
    .bfield{border-bottom:1px solid var(--line-soft);}
    .resultsLayout{grid-template-columns:1fr;} .detailGrid{grid-template-columns:1fr;}
    .gridRev{grid-template-columns:1fr;} .gridPlans{grid-template-columns:1fr;}
    .footGrid{grid-template-columns:1fr 1fr;}
  }
  @media (max-width:640px){
    .gridDest{grid-template-columns:1fr;grid-auto-rows:300px;} .gd-hero{grid-column:span 1;grid-row:span 1;}
    .gridHotels{grid-template-columns:1fr;} .gridExp{grid-template-columns:1fr;}
    .bpass{grid-template-columns:1fr;} .bpass-perf{border-left:none;border-top:2px dashed var(--line);}
    .bpass-perf::before{left:-12px;top:-12px;} .bpass-perf::after{left:auto;right:-12px;top:-12px;bottom:auto;}
    .hero-title{font-size:clamp(42px,11vw,64px)!important;}
    .resultCard{grid-template-columns:1fr!important;}
  }
  @media (prefers-reduced-motion:reduce){ .tvx *{animation:none!important;transition:none!important} }
`;

/* ---------------- imagery (Unsplash, graceful gradient fallback) ---------------- */
const U = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

function Photo({ src, alt, g = ["#16667F", "#0C1B24"], style, className = "", imgStyle }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`zoom-img ${className}`} style={{ position: "relative", ...style }}>
      {failed ? (
        <div role="img" aria-label={alt}
          style={{ position: "absolute", inset: 0, background: `linear-gradient(150deg, ${g[0]}, ${g[1]})` }} />
      ) : (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...imgStyle }} />
      )}
    </div>
  );
}

/* ---------------- data ---------------- */
const DESTINATIONS = [
  { id: "maldives", city: "Maldives", country: "Indian Ocean", code: "MLE", price: 1240, rating: 5.0,
    blurb: "Overwater villas above impossibly clear lagoons.",
    img: U("1514282401047-d79a71a590e8"), g: ["#4fd1c5", "#0E4A5D"] },
  { id: "paris", city: "Paris", country: "France", code: "CDG", price: 640, rating: 4.9,
    blurb: "Cafés, couture and the eternal glow of the Seine.",
    img: U("1502602898657-3e91760cbb34"), g: ["#9795ef", "#3b3b7a"] },
  { id: "tokyo", city: "Tokyo", country: "Japan", code: "HND", price: 910, rating: 4.9,
    blurb: "Neon nights, silent shrines, endless discovery.",
    img: U("1540959733332-eab4deabeeaf"), g: ["#ff8fa3", "#3a2140"] },
  { id: "santorini", city: "Santorini", country: "Greece", code: "JTR", price: 680, rating: 4.9,
    blurb: "White cliffs, blue domes, sunsets worth the flight.",
    img: U("1570077188670-e3a8d69ac5ff"), g: ["#38bdf8", "#0c4a6e"] },
  { id: "dubai", city: "Dubai", country: "UAE", code: "DXB", price: 820, rating: 4.8,
    blurb: "Skylines that scrape gold, deserts that shimmer.",
    img: U("1512453979798-5ea266f8880c"), g: ["#f0b46a", "#8a3b00"] },
  { id: "nyc", city: "New York", country: "USA", code: "JFK", price: 720, rating: 4.7,
    blurb: "The city that turns ambition into a skyline.",
    img: U("1496442226666-8d4d0e62e6e9"), g: ["#5b8def", "#12203a"] },
];

const HOTELS = [
  { id: "h1", name: "Aurelia Lagoon Resort", loc: "Malé, Maldives", stars: 5, price: 640, rating: 4.9,
    amen: ["wifi", "pool", "gym", "spa"], img: U("1520250497591-112f2f40a3f4", 900), g: ["#4fd1c5", "#0E4A5D"] },
  { id: "h2", name: "The Meridian Sky", loc: "Downtown Dubai, UAE", stars: 5, price: 410, rating: 4.8,
    amen: ["wifi", "pool", "gym", "dining"], img: U("1566073771259-6a8506099945", 900), g: ["#f0b46a", "#8a3b00"] },
  { id: "h3", name: "Maison Lumière", loc: "1st arr., Paris, France", stars: 4, price: 280, rating: 4.7,
    amen: ["wifi", "dining", "spa"], img: U("1582719508461-905c673771fd", 900), g: ["#9795ef", "#3b3b7a"] },
  { id: "h4", name: "Sakura Garden Ryokan", loc: "Shibuya, Tokyo, Japan", stars: 4, price: 230, rating: 4.9,
    amen: ["wifi", "spa", "dining"], img: U("1571896349842-33c89424de2d", 900), g: ["#ff8fa3", "#3a2140"] },
];

const EXPERIENCES = [
  { t: "Dawn over Cappadocia", d: "Hot-air balloons, valley light, silence at altitude.",
    img: U("1527838832700-5059252407fa", 1000), g: ["#f0b46a", "#7c2d12"], tag: "Adventure" },
  { t: "The blue-water day", d: "Snorkel reefs and sandbars from a private dhoni.",
    img: U("1544551763-46a013bb70d5", 1000), g: ["#2dd4bf", "#0f766e"], tag: "Ocean" },
  { t: "Chasing the aurora", d: "Arctic skies, glass cabins, and patient nights.",
    img: U("1483347756197-71ef80e95f73", 1000), g: ["#38bdf8", "#1e1b4b"], tag: "Wonder" },
];

const REVIEWS = [
  { name: "Lina Farouk", country: "Saudi Arabia", rating: 5,
    text: "Booked a Maldives villa in under two minutes. The whole trip felt handled before I even landed." },
  { name: "Marco Rossi", country: "Italy", rating: 5,
    text: "The boarding-pass search and the digital ticket are gorgeous. First travel app that actually felt premium." },
  { name: "Aisha Noor", country: "UAE", rating: 4,
    text: "Loved the map view for hotels. Found a rooftop place near everything I wanted to see." },
];

const PLANS = [
  { name: "Explorer", price: 0, tag: "Start here",
    perks: ["Unlimited search", "Save destinations", "Standard support", "Basic price alerts"] },
  { name: "Gold Traveler", price: 19, tag: "Most popular", featured: true,
    perks: ["Everything in Explorer", "Member-only fares", "Priority support", "Flexible cancellation"] },
  { name: "Elite Traveler", price: 49, tag: "VIP",
    perks: ["Everything in Gold", "Airport lounge access", "Dedicated concierge", "Luxury upgrades"] },
];

const AMENITY = {
  wifi: { i: Wifi, l: "Wi-Fi" }, pool: { i: Waves, l: "Pool" }, gym: { i: Dumbbell, l: "Gym" },
  spa: { i: Sparkles, l: "Spa" }, dining: { i: Utensils, l: "Dining" }, coffee: { i: Coffee, l: "Café" },
};

/* ---------------- shared ---------------- */
function Logo({ light }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <span style={{
        width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center",
        background: "var(--gold)", color: "#fff",
      }}>
        <Plane size={16} style={{ transform: "rotate(-20deg)" }} />
      </span>
      <span className="serif" style={{
        fontSize: 22, fontWeight: 600, letterSpacing: "-.01em",
        color: light ? "#fff" : "var(--ink)",
      }}>
        Travelix
      </span>
    </span>
  );
}

function Stars({ n, size = 13 }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }} aria-label={`${n} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < Math.round(n) ? "var(--gold)" : "none"}
          color={i < Math.round(n) ? "var(--gold)" : "var(--muted)"} />
      ))}
    </span>
  );
}

function CTA({ children, variant = "primary", onClick, style }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 10, cursor: "pointer",
    padding: "15px 28px", borderRadius: 999, fontSize: 14.5, fontWeight: 600,
    border: "1px solid transparent", transition: "all .3s ease", fontFamily: "inherit",
  };
  const kinds = {
    primary: { background: "var(--gold)", color: "#fff" },
    dark: { background: "var(--ink)", color: "var(--bg)" },
    ghost: { background: "transparent", color: "var(--ink)", border: "1px solid var(--line)" },
    light: { background: "#fff", color: "#0C1B24" },
  };
  return (
    <button onClick={onClick} style={{ ...base, ...kinds[variant], ...style }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
      {children}
    </button>
  );
}

const Wrap = ({ children, style }) => (
  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", ...style }}>{children}</div>
);

function SectionHead({ eyebrow, title, sub, align = "left" }) {
  return (
    <div style={{ marginBottom: 44, textAlign: align, maxWidth: align === "center" ? 620 : 720,
      marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0 }}>
      <div className="eyebrow" style={{ marginBottom: 14 }}>{eyebrow}</div>
      <h2 className="display" style={{ fontSize: "clamp(30px,4vw,44px)", margin: 0 }}
        dangerouslySetInnerHTML={{ __html: title }} />
      {sub && <p style={{ color: "var(--muted)", fontSize: 16.5, lineHeight: 1.65, marginTop: 14 }}>{sub}</p>}
    </div>
  );
}

/* ---------------- nav ---------------- */
function Nav({ theme, setTheme, onHome, overHero }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f); f();
    return () => window.removeEventListener("scroll", f);
  }, []);
  const solid = scrolled || !overHero;
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 60,
      background: solid ? "var(--bg)" : "transparent",
      borderBottom: solid ? "1px solid var(--line-soft)" : "1px solid transparent",
      transition: "background .4s ease, border .4s ease",
    }}>
      <Wrap style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <button onClick={onHome} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <Logo light={!solid} />
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="mono" style={{
            fontSize: 11, letterSpacing: ".2em", color: solid ? "var(--muted)" : "rgba(255,255,255,.8)",
            marginRight: 8,
          }}>
            EST. ELSEWHERE
          </span>
          <button aria-label="Toggle theme"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            style={{
              width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center",
              cursor: "pointer", border: `1px solid ${solid ? "var(--line)" : "rgba(255,255,255,.35)"}`,
              background: "transparent", color: solid ? "var(--ink)" : "#fff",
            }}>
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </Wrap>
    </nav>
  );
}

/* ---------------- boarding pass search ---------------- */
function BoardingPass({ onSearch }) {
  const [from, setFrom] = useState("Riyadh (RUH)");
  const [to, setTo] = useState("Malé (MLE)");
  return (
    <div className="bpass up" style={{ animationDelay: ".5s" }}>
      <div>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 22px", borderBottom: "1px solid var(--line-soft)",
        }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".24em", color: "var(--muted)" }}>
            TVX · BOARDING PASS
          </span>
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".18em", color: "var(--gold)" }}>
            FIRST CLASS SEARCH
          </span>
        </div>
        <div className="bpass-fields">
          <div className="bfield">
            <label htmlFor="tvx-from">From</label>
            <input id="tvx-from" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="bfield">
            <label htmlFor="tvx-to">To</label>
            <input id="tvx-to" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="bfield">
            <label htmlFor="tvx-dates">Dates</label>
            <input id="tvx-dates" defaultValue="12 – 19 Oct" />
          </div>
          <div className="bfield">
            <label htmlFor="tvx-pax">Travelers</label>
            <select id="tvx-pax" defaultValue="2 adults">
              {["1 adult", "2 adults", "2 adults · 1 child", "Family (4+)"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div style={{ display: "grid", placeItems: "center", padding: "14px 18px" }}>
            <CTA onClick={onSearch}><Search size={16} /> Search</CTA>
          </div>
        </div>
      </div>
      <div className="bpass-perf" style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: "16px 18px", gap: 12,
      }}>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: ".2em", color: "var(--muted)" }}>FLIGHT</div>
          <div className="mono" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>TVX 001</div>
        </div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: ".15em", color: "var(--muted)" }}>
          GATE OPENS WHEN YOU DO
        </div>
        <div className="barcode" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ---------------- hero ---------------- */
function Hero({ onSearch }) {
  return (
    <header style={{ position: "relative", minHeight: "94vh", display: "flex", alignItems: "flex-end" }}>
      <div className="fade" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <img src={U("1507525428034-b723cf961d3e", 2200)} alt="Golden hour over a quiet turquoise beach"
          style={{ width: "100%", height: "100%", objectFit: "cover", animation: "tvxKen 8s ease both" }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement.style.background =
              "linear-gradient(160deg,#16667F 0%,#0C1B24 70%)";
          }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(12,27,36,.35) 0%, rgba(12,27,36,.15) 40%, rgba(12,27,36,.78) 100%)",
        }} />
      </div>

      <Wrap style={{ position: "relative", width: "100%", paddingBottom: 56, paddingTop: 160 }}>
        <div className="mono up" style={{
          fontSize: 12, letterSpacing: ".3em", color: "rgba(255,255,255,.85)",
          marginBottom: 20, animationDelay: ".1s",
        }}>
          NOW BOARDING · 140+ COUNTRIES
        </div>
        <h1 className="display hero-title up" style={{
          fontSize: "clamp(48px,7.5vw,96px)", color: "#fff", margin: 0,
          maxWidth: 900, animationDelay: ".2s",
          textShadow: "0 4px 40px rgba(0,0,0,.35)",
        }}>
          The season for <em>elsewhere</em>.
        </h1>
        <p className="up" style={{
          color: "rgba(255,255,255,.88)", fontSize: 18, lineHeight: 1.6, maxWidth: 520,
          margin: "22px 0 40px", animationDelay: ".35s", fontWeight: 300,
        }}>
          Flights, stays and experiences — curated like a first-class cabin,
          booked in the time it takes to finish your coffee.
        </p>
        <BoardingPass onSearch={onSearch} />
      </Wrap>
    </header>
  );
}

/* ---------------- destinations ---------------- */
function DestCard({ d, onOpen, hero }) {
  const [fav, setFav] = useState(false);
  return (
    <article className={`card-lift ${hero ? "gd-hero" : ""}`}
      style={{ position: "relative", borderRadius: 16, overflow: "hidden", cursor: "pointer" }}
      onClick={() => onOpen(d)}>
      <Photo src={d.img} alt={`${d.city}, ${d.country}`} g={d.g} style={{ position: "absolute", inset: 0 }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(180deg, rgba(12,27,36,0) 35%, rgba(12,27,36,.82) 100%)",
      }} />
      <button aria-label="Save destination"
        onClick={(e) => { e.stopPropagation(); setFav(!fav); }}
        style={{
          position: "absolute", top: 14, right: 14, width: 38, height: 38, borderRadius: "50%",
          display: "grid", placeItems: "center", cursor: "pointer", border: "none",
          background: "rgba(255,255,255,.18)", backdropFilter: "blur(8px)", color: "#fff", zIndex: 2,
        }}>
        <Heart size={16} fill={fav ? "#fff" : "none"} />
      </button>
      <div className="mono" style={{
        position: "absolute", top: 16, left: 16, fontSize: 11, letterSpacing: ".2em",
        color: "rgba(255,255,255,.9)", background: "rgba(12,27,36,.4)",
        backdropFilter: "blur(6px)", padding: "6px 10px", borderRadius: 6,
      }}>
        {d.code}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: hero ? 26 : 18 }}>
        <h3 className="serif" style={{ color: "#fff", fontSize: hero ? 34 : 22, fontWeight: 500, margin: 0 }}>
          {d.city}
        </h3>
        <div style={{
          display: "flex", alignItems: "baseline", justifyContent: "space-between",
          marginTop: 6, gap: 10,
        }}>
          <span style={{ color: "rgba(255,255,255,.75)", fontSize: 13.5 }}>{d.country}</span>
          <span className="mono" style={{ color: "#fff", fontSize: 13.5 }}>
            from <b style={{ color: "var(--gold-soft)" }}>${d.price}</b>
          </span>
        </div>
        {hero && (
          <p style={{ color: "rgba(255,255,255,.8)", fontSize: 14.5, marginTop: 10, maxWidth: 380 }}>
            {d.blurb}
          </p>
        )}
      </div>
    </article>
  );
}

function Destinations({ onOpen }) {
  return (
    <section style={{ padding: "110px 0 90px" }}>
      <Wrap>
        <SectionHead eyebrow="Destinations" title={`Places that don't<br/>need a filter.`}
          sub="Hand-picked cities and shores, priced from real fares this season." />
        <div className="gridDest">
          {DESTINATIONS.map((d, i) => (
            <DestCard key={d.id} d={d} onOpen={onOpen} hero={i === 0} />
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- experiences ---------------- */
function Experiences() {
  return (
    <section style={{ padding: "90px 0", background: "var(--wash)" }}>
      <Wrap>
        <SectionHead eyebrow="Experiences" title={`Trips measured in <em>stories</em>,<br/>not nights.`} />
        <div className="gridExp">
          {EXPERIENCES.map((x) => (
            <article key={x.t} className="card-lift" style={{
              borderRadius: 16, overflow: "hidden", background: "var(--card)",
              border: "1px solid var(--line-soft)",
            }}>
              <Photo src={x.img} alt={x.t} g={x.g} style={{ height: 240 }} />
              <div style={{ padding: "20px 22px 24px" }}>
                <div className="eyebrow" style={{ fontSize: 10, marginBottom: 10 }}>{x.tag}</div>
                <h3 className="serif" style={{ fontSize: 21, fontWeight: 500, margin: 0 }}>{x.t}</h3>
                <p style={{ color: "var(--muted)", fontSize: 14.5, lineHeight: 1.6, marginTop: 8 }}>{x.d}</p>
              </div>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- hotels ---------------- */
function HotelCard({ h, onOpen }) {
  return (
    <article className="card-lift" onClick={() => onOpen(h)} style={{
      borderRadius: 16, overflow: "hidden", background: "var(--card)",
      border: "1px solid var(--line-soft)", cursor: "pointer",
    }}>
      <Photo src={h.img} alt={h.name} g={h.g} style={{ height: 190 }} />
      <div style={{ padding: "18px 20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Stars n={h.stars} />
          <span className="mono" style={{ fontSize: 12.5, color: "var(--muted)" }}>
            <Star size={11} fill="var(--gold)" color="var(--gold)" style={{ verticalAlign: -1 }} /> {h.rating}
          </span>
        </div>
        <h3 className="serif" style={{ fontSize: 19, fontWeight: 500, margin: "10px 0 4px" }}>{h.name}</h3>
        <div style={{ color: "var(--muted)", fontSize: 13.5, display: "flex", alignItems: "center", gap: 5 }}>
          <MapPin size={13} /> {h.loc}
        </div>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--line-soft)",
        }}>
          <div style={{ display: "flex", gap: 10 }}>
            {h.amen.slice(0, 3).map((a) => {
              const A = AMENITY[a];
              return <A.i key={a} size={15} color="var(--muted)" aria-label={A.l} />;
            })}
          </div>
          <div className="mono" style={{ fontSize: 14 }}>
            <b style={{ color: "var(--gold)" }}>${h.price}</b>
            <span style={{ color: "var(--muted)", fontSize: 11.5 }}> /night</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function Hotels({ onOpen }) {
  return (
    <section style={{ padding: "110px 0 90px" }}>
      <Wrap>
        <SectionHead eyebrow="Stays" title={`Rooms with a point<br/>of <em>view</em>.`} />
        <div className="gridHotels">
          {HOTELS.map((h) => <HotelCard key={h.id} h={h} onOpen={onOpen} />)}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section style={{ padding: "90px 0", background: "var(--wash)" }}>
      <Wrap>
        <SectionHead align="center" eyebrow="Field notes"
          title={`Written from the <em>window seat</em>.`} />
        <div className="gridRev">
          {REVIEWS.map((r) => (
            <figure key={r.name} style={{
              margin: 0, background: "var(--card)", borderRadius: 16, padding: "28px 26px",
              border: "1px solid var(--line-soft)",
            }}>
              <Quote size={22} color="var(--gold)" />
              <blockquote className="serif" style={{
                margin: "14px 0 20px", fontSize: 17.5, lineHeight: 1.55, fontWeight: 400,
                fontStyle: "italic",
              }}>
                {r.text}
              </blockquote>
              <figcaption style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{r.name}</div>
                  <div className="mono" style={{ color: "var(--muted)", fontSize: 11, letterSpacing: ".12em", marginTop: 3 }}>
                    {r.country.toUpperCase()}
                  </div>
                </div>
                <Stars n={r.rating} size={12} />
              </figcaption>
            </figure>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- membership ---------------- */
function Membership() {
  return (
    <section style={{ padding: "110px 0", background: "#0C1B24", color: "#F2EEE6" }}>
      <Wrap>
        <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 50px" }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Membership</div>
          <h2 className="display" style={{ fontSize: "clamp(30px,4vw,44px)", margin: 0, color: "#F2EEE6" }}>
            Fly like it's <em>routine</em>.
          </h2>
        </div>
        <div className="gridPlans">
          {PLANS.map((p) => (
            <div key={p.name} style={{
              borderRadius: 18, padding: "32px 28px", position: "relative",
              background: p.featured ? "linear-gradient(160deg,#C98A2B,#8a5a12)" : "rgba(255,255,255,.05)",
              border: p.featured ? "1px solid rgba(255,255,255,.25)" : "1px solid rgba(255,255,255,.1)",
              transform: p.featured ? "scale(1.03)" : "none",
            }}>
              <div className="mono" style={{
                fontSize: 10.5, letterSpacing: ".22em",
                color: p.featured ? "#fff" : "var(--gold-soft)",
              }}>
                {p.tag.toUpperCase()}
              </div>
              <h3 className="serif" style={{ fontSize: 26, fontWeight: 500, margin: "12px 0 4px" }}>{p.name}</h3>
              <div className="mono" style={{ fontSize: 30, fontWeight: 600, margin: "8px 0 22px" }}>
                ${p.price}<span style={{ fontSize: 13, opacity: .7 }}>/mo</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
                {p.perks.map((k) => (
                  <li key={k} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14.5, opacity: .95 }}>
                    <Check size={15} color={p.featured ? "#fff" : "#C98A2B"} /> {k}
                  </li>
                ))}
              </ul>
              <CTA variant={p.featured ? "light" : "ghost"}
                style={{ marginTop: 28, width: "100%", justifyContent: "center",
                  color: p.featured ? "#0C1B24" : "#F2EEE6",
                  borderColor: p.featured ? "transparent" : "rgba(255,255,255,.25)" }}>
                Choose {p.name}
              </CTA>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- footer ---------------- */
function Footer() {
  const cols = [
    { h: "Company", l: ["About", "Careers", "Press", "Partners"] },
    { h: "Explore", l: ["Destinations", "Hotels", "Experiences", "Deals"] },
    { h: "Support", l: ["Help center", "Cancellation", "Travel alerts", "Contact"] },
  ];
  return (
    <footer style={{ background: "#08121A", color: "#8FA0A8", padding: "70px 0 40px" }}>
      <Wrap>
        <div className="footGrid">
          <div>
            <Logo light />
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginTop: 18 }}>
              A booking platform built like a good itinerary: everything where you expect it,
              nothing you don't need.
            </p>
            <div className="mono" style={{ fontSize: 11, letterSpacing: ".18em", marginTop: 22 }}>
              <ShieldCheck size={13} style={{ verticalAlign: -2 }} /> IATA-GRADE SECURE PAYMENTS
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <div className="mono" style={{
                fontSize: 11, letterSpacing: ".22em", color: "#F2EEE6", marginBottom: 18,
              }}>
                {c.h.toUpperCase()}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
                {c.l.map((x) => (
                  <li key={x}><a href="#" style={{ color: "inherit", textDecoration: "none", fontSize: 14 }}>{x}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          borderTop: "1px solid rgba(255,255,255,.08)", marginTop: 50, paddingTop: 26,
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".15em" }}>
            © {new Date().getFullYear()} TRAVELIX
          </span>
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".15em" }}>
            MADE FOR THE WINDOW SEAT
          </span>
        </div>
      </Wrap>
    </footer>
  );
}

/* ---------------- results ---------------- */
function Results({ onBack, onOpen }) {
  const [loading, setLoading] = useState(true);
  const [maxPrice, setMaxPrice] = useState(700);
  const [minStars, setMinStars] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);
  const list = HOTELS.filter((h) => h.price <= maxPrice && h.stars >= minStars);
  return (
    <div style={{ paddingTop: 110, minHeight: "100vh" }}>
      <Wrap style={{ paddingBottom: 90 }}>
        <button onClick={onBack} style={{
          display: "inline-flex", alignItems: "center", gap: 8, background: "none",
          border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 14, marginBottom: 26,
          fontFamily: "inherit",
        }}>
          <ArrowLeft size={15} /> Back to home
        </button>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Results · Malé, Maldives</div>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,40px)", margin: "0 0 36px" }}>
          {list.length} stays for your dates
        </h1>
        <div className="resultsLayout">
          <aside style={{
            background: "var(--card)", border: "1px solid var(--line-soft)",
            borderRadius: 16, padding: 24, height: "fit-content",
          }}>
            <div className="mono" style={{
              fontSize: 11, letterSpacing: ".22em", color: "var(--muted)",
              display: "flex", alignItems: "center", gap: 8, marginBottom: 22,
            }}>
              <Filter size={13} /> REFINE
            </div>
            <label htmlFor="price" style={{ fontSize: 13.5, fontWeight: 600 }}>
              Max price · <span className="mono" style={{ color: "var(--gold)" }}>${maxPrice}</span>
            </label>
            <input id="price" type="range" min={200} max={700} value={maxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)}
              style={{ width: "100%", margin: "12px 0 26px", accentColor: "var(--gold)" }} />
            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 12 }}>Star rating</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[0, 4, 5].map((s) => (
                <button key={s} onClick={() => setMinStars(s)} style={{
                  padding: "8px 14px", borderRadius: 999, fontSize: 12.5, cursor: "pointer",
                  fontFamily: "'IBM Plex Mono',monospace",
                  border: `1px solid ${minStars === s ? "var(--gold)" : "var(--line)"}`,
                  background: minStars === s ? "var(--gold)" : "transparent",
                  color: minStars === s ? "#fff" : "var(--ink)",
                }}>
                  {s === 0 ? "ANY" : `${s}★+`}
                </button>
              ))}
            </div>
          </aside>
          <div style={{ display: "grid", gap: 18 }}>
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} style={{
                  height: 160, borderRadius: 16, background: "var(--wash)",
                  border: "1px solid var(--line-soft)", opacity: .7,
                }} />
              ))
              : list.map((h) => (
                <article key={h.id} className="card-lift resultCard" onClick={() => onOpen(h)} style={{
                  display: "grid", gridTemplateColumns: "240px 1fr", borderRadius: 16,
                  overflow: "hidden", background: "var(--card)", cursor: "pointer",
                  border: "1px solid var(--line-soft)",
                }}>
                  <Photo src={h.img} alt={h.name} g={h.g} style={{ minHeight: 170 }} />
                  <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Stars n={h.stars} />
                        <span className="mono" style={{ fontSize: 12.5, color: "var(--muted)" }}>{h.rating} / 5</span>
                      </div>
                      <h3 className="serif" style={{ fontSize: 21, fontWeight: 500, margin: "10px 0 4px" }}>{h.name}</h3>
                      <div style={{ color: "var(--muted)", fontSize: 13.5, display: "flex", alignItems: "center", gap: 5 }}>
                        <MapPin size={13} /> {h.loc}
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
                      <div style={{ display: "flex", gap: 10 }}>
                        {h.amen.map((a) => {
                          const A = AMENITY[a];
                          return <A.i key={a} size={15} color="var(--muted)" aria-label={A.l} />;
                        })}
                      </div>
                      <div className="mono" style={{ fontSize: 15 }}>
                        <b style={{ color: "var(--gold)" }}>${h.price}</b>
                        <span style={{ color: "var(--muted)", fontSize: 12 }}> /night</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            {!loading && list.length === 0 && (
              <div style={{
                padding: 50, textAlign: "center", border: "1px dashed var(--line)",
                borderRadius: 16, color: "var(--muted)",
              }}>
                No stays match these filters. Raise the max price or clear the star rating to see more.
              </div>
            )}
          </div>
        </div>
      </Wrap>
    </div>
  );
}

/* ---------------- details ---------------- */
function Details({ item, onBack }) {
  const d = item || HOTELS[0];
  const isHotel = !!d.amen;
  const [nights, setNights] = useState(5);
  const price = d.price * (isHotel ? nights : 1);
  return (
    <div style={{ paddingTop: 110, minHeight: "100vh" }}>
      <Wrap style={{ paddingBottom: 100 }}>
        <button onClick={onBack} style={{
          display: "inline-flex", alignItems: "center", gap: 8, background: "none",
          border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 14,
          marginBottom: 26, fontFamily: "inherit",
        }}>
          <ArrowLeft size={15} /> Back
        </button>
        <Photo src={d.img} alt={d.name || d.city} g={d.g}
          style={{ height: "46vh", minHeight: 320, borderRadius: 20 }} />
        <div className="detailGrid" style={{ marginTop: 36 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              {isHotel ? "Stay" : "Destination"}
            </div>
            <h1 className="display" style={{ fontSize: "clamp(30px,4.5vw,48px)", margin: 0 }}>
              {d.name || d.city}
            </h1>
            <div style={{
              display: "flex", alignItems: "center", gap: 14, marginTop: 14,
              color: "var(--muted)", fontSize: 14.5, flexWrap: "wrap",
            }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <MapPin size={14} /> {d.loc || d.country}
              </span>
              <Stars n={d.stars || d.rating} />
              <span className="mono" style={{ fontSize: 13 }}>{d.rating} / 5</span>
            </div>
            <p style={{ fontSize: 16.5, lineHeight: 1.75, color: "var(--muted)", marginTop: 24, maxWidth: 560 }}>
              {d.blurb ||
                "Floor-to-ceiling light, service that anticipates, and a location that puts the best of the city within a short walk. Breakfast runs late; checkout runs later."}
            </p>
            {isHotel && (
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                {d.amen.map((a) => {
                  const A = AMENITY[a];
                  return (
                    <span key={a} style={{
                      display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5,
                      border: "1px solid var(--line)", borderRadius: 999, padding: "9px 16px",
                    }}>
                      <A.i size={14} /> {A.l}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
          <aside style={{
            background: "var(--card)", borderRadius: 18, padding: 28,
            border: "1px solid var(--line-soft)", boxShadow: "var(--elev)", height: "fit-content",
          }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: ".22em", color: "var(--muted)" }}>
              {isHotel ? "PER NIGHT" : "FLIGHTS FROM"}
            </div>
            <div className="mono" style={{ fontSize: 34, fontWeight: 600, margin: "8px 0 20px" }}>
              ${d.price}
            </div>
            {isHotel && (
              <>
                <label htmlFor="nights" style={{ fontSize: 13.5, fontWeight: 600 }}>
                  Nights · <span className="mono" style={{ color: "var(--gold)" }}>{nights}</span>
                </label>
                <input id="nights" type="range" min={1} max={14} value={nights}
                  onChange={(e) => setNights(+e.target.value)}
                  style={{ width: "100%", margin: "12px 0 18px", accentColor: "var(--gold)" }} />
              </>
            )}
            <div style={{
              display: "flex", justifyContent: "space-between", padding: "16px 0",
              borderTop: "1px solid var(--line-soft)", fontSize: 14.5,
            }}>
              <span style={{ color: "var(--muted)" }}>Total</span>
              <b className="mono">${price.toLocaleString()}</b>
            </div>
            <CTA style={{ width: "100%", justifyContent: "center" }}>
              Reserve <ArrowRight size={15} />
            </CTA>
            <div className="mono" style={{
              fontSize: 10.5, letterSpacing: ".14em", color: "var(--muted)",
              textAlign: "center", marginTop: 14,
            }}>
              FREE CANCELLATION · 48H
            </div>
          </aside>
        </div>
      </Wrap>
    </div>
  );
}

/* ---------------- app ---------------- */
export default function Travelix() {
  const [theme, setTheme] = useState("light");
  const [route, setRoute] = useState({ page: "home", item: null });
  const go = (page, item = null) => {
    setRoute({ page, item });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <div className="tvx" data-theme={theme} style={{ minHeight: "100vh" }}>
      <style>{THEME_CSS}</style>
      <Nav theme={theme} setTheme={setTheme} onHome={() => go("home")} overHero={route.page === "home"} />
      {route.page === "home" && (
        <>
          <Hero onSearch={() => go("results")} />
          <Destinations onOpen={(d) => go("details", d)} />
          <Experiences />
          <Hotels onOpen={(h) => go("details", h)} />
          <Reviews />
          <Membership />
          <Footer />
        </>
      )}
      {route.page === "results" && (
        <Results onBack={() => go("home")} onOpen={(h) => go("details", h)} />
      )}
      {route.page === "details" && <Details item={route.item} onBack={() => go("results")} />}
    </div>
  );
}
