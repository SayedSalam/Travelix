import React, { useState, useEffect, useRef } from "react";
import {
  Plane, Search, MapPin, Star, Heart, Sun, Moon, Compass, Users,
  Calendar, ArrowRight, ArrowLeft, Wifi, Waves, Dumbbell, Coffee,
  Utensils, Wind, ShieldCheck, Sparkles, ChevronDown, Globe, Filter,
  Crown, Check, Quote,
} from "lucide-react";

/* ============================================================
   TRAVELIX — premium travel platform (landing + results + details)
   Design system from brief:
   Ocean Blue #0284C7 · Sunset Orange #F97316 · Golden Sand #D4A017
   ============================================================ */

const THEME_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cairo:wght@400;600;700;800&display=swap');

  .tvx { --ocean:#0284C7; --ocean-deep:#0369A1; --sunset:#F97316; --sand:#D4A017; }
  .tvx[data-theme="light"] {
    --bg:#F8FAFC; --card:#FFFFFF; --text:#0F172A; --muted:#64748B;
    --border:rgba(15,23,42,.08); --glass:rgba(255,255,255,.55); --glass-brd:rgba(255,255,255,.7);
    --shadow:0 24px 60px -20px rgba(15,23,42,.25); --elev:0 8px 30px -12px rgba(15,23,42,.18);
  }
  .tvx[data-theme="dark"] {
    --bg:#020617; --card:#0F172A; --text:#F8FAFC; --muted:#94A3B8;
    --border:rgba(255,255,255,.08); --glass:rgba(15,23,42,.45); --glass-brd:rgba(255,255,255,.12);
    --shadow:0 24px 70px -20px rgba(0,0,0,.7); --elev:0 10px 34px -14px rgba(0,0,0,.6);
  }
  .tvx { font-family:'Inter',system-ui,sans-serif; background:var(--bg); color:var(--text);
         transition:background .5s ease,color .3s ease; }
  .tvx *::selection { background:var(--sunset); color:#fff; }
  .tvx-display { font-weight:800; letter-spacing:-.03em; line-height:1.02; }
  .glass { background:var(--glass); backdrop-filter:blur(20px) saturate(140%);
           -webkit-backdrop-filter:blur(20px) saturate(140%); border:1px solid var(--glass-brd); }
  @keyframes tvxFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
  @keyframes tvxDrift { from{transform:translateX(0)} to{transform:translateX(-60px)} }
  @keyframes tvxUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  @keyframes tvxShimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
  .up { animation:tvxUp .8s cubic-bezier(.16,1,.3,1) both; }
  .card-lift { transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .5s; }
  .card-lift:hover { transform:translateY(-8px); box-shadow:var(--shadow); }
  .skel { background:linear-gradient(90deg,var(--card) 25%,rgba(148,163,184,.18) 50%,var(--card) 75%);
          background-size:800px 100%; animation:tvxShimmer 1.4s infinite linear; }
  .tvx :focus-visible { outline:2px solid var(--sunset); outline-offset:3px; border-radius:8px; }
  @media (prefers-reduced-motion:reduce){ .tvx *{animation:none!important;transition:none!important} }
`;

/* ---------------- mock data ---------------- */
const DESTINATIONS = [
  { id:"paris", city:"Paris", country:"France", price:640, rating:4.9,
    blurb:"Cafés, couture and the eternal glow of the Seine.",
    g:["#f9c5d1","#9795ef","#3b3b7a"], scene:"eiffel" },
  { id:"dubai", city:"Dubai", country:"UAE", price:820, rating:4.8,
    blurb:"Skylines that scrape gold and deserts that shimmer.",
    g:["#ffd89b","#f97316","#8a3b00"], scene:"burj" },
  { id:"tokyo", city:"Tokyo", country:"Japan", price:910, rating:4.9,
    blurb:"Neon nights, silent shrines, endless discovery.",
    g:["#ffe1e6","#ff8fa3","#3a2140"], scene:"fuji" },
  { id:"maldives", city:"Maldives", country:"Indian Ocean", price:1240, rating:5.0,
    blurb:"Overwater villas above impossibly clear lagoons.",
    g:["#a8edea","#4fd1c5","#0369a1"], scene:"palm" },
  { id:"nyc", city:"New York", country:"USA", price:720, rating:4.7,
    blurb:"The city that turns ambition into a skyline.",
    g:["#c2e9fb","#5b8def","#12203a"], scene:"skyline" },
  { id:"santorini", city:"Santorini", country:"Greece", price:680, rating:4.9,
    blurb:"White cliffs, blue domes, and sunsets worth the flight.",
    g:["#e0f7ff","#38bdf8","#0c4a6e"], scene:"skyline" },
];

const HOTELS = [
  { id:"h1", name:"Aurelia Lagoon Resort", loc:"Malé, Maldives", stars:5, price:640, rating:4.9,
    amen:["wifi","pool","gym","spa"], g:["#a8edea","#0369a1"], scene:"palm" },
  { id:"h2", name:"The Meridian Sky", loc:"Downtown Dubai, UAE", stars:5, price:410, rating:4.8,
    amen:["wifi","pool","gym","dining"], g:["#ffd89b","#8a3b00"], scene:"burj" },
  { id:"h3", name:"Maison Lumière", loc:"1st arr., Paris, France", stars:4, price:280, rating:4.7,
    amen:["wifi","dining","spa"], g:["#f9c5d1","#3b3b7a"], scene:"eiffel" },
  { id:"h4", name:"Sakura Garden Ryokan", loc:"Shibuya, Tokyo, Japan", stars:4, price:230, rating:4.9,
    amen:["wifi","spa","dining"], g:["#ffe1e6","#3a2140"], scene:"fuji" },
];

const EXPERIENCES = [
  { t:"Adventure", d:"Summits, dives & open trails", g:["#f97316","#7c2d12"], i:Wind },
  { t:"Luxury", d:"Private villas & fine service", g:["#d4a017","#713f12"], i:Crown },
  { t:"Family", d:"Trips that everyone remembers", g:["#38bdf8","#075985"], i:Users },
  { t:"Beaches", d:"Turquoise water, zero rush", g:["#2dd4bf","#0f766e"], i:Waves },
  { t:"Culture", d:"Museums, ruins & living cities", g:["#a78bfa","#5b21b6"], i:Compass },
  { t:"Food Tours", d:"Eat your way through a place", g:["#fb7185","#9f1239"], i:Utensils },
];

const REVIEWS = [
  { name:"Lina Farouk", country:"🇸🇦 Saudi Arabia", rating:5,
    text:"Booked a Maldives villa in under two minutes. The whole trip felt handled before I even landed." },
  { name:"Marco Rossi", country:"🇮🇹 Italy", rating:5,
    text:"The seat map and the digital ticket are gorgeous. First travel app that actually felt premium." },
  { name:"Aisha Noor", country:"🇦🇪 UAE", rating:4,
    text:"Loved the map view for hotels. Found a rooftop place near everything I wanted to see." },
];

const PLANS = [
  { name:"Explorer", price:0, tag:"Start here", accent:"var(--ocean)",
    perks:["Unlimited search","Save destinations","Standard support","Basic price alerts"] },
  { name:"Gold Traveler", price:19, tag:"Most popular", accent:"var(--sand)", featured:true,
    perks:["Everything in Explorer","Member-only discounts","Priority support","Flexible cancellation"] },
  { name:"Elite Traveler", price:49, tag:"VIP", accent:"var(--sunset)",
    perks:["Everything in Gold","Airport lounge access","Dedicated concierge","Luxury upgrades"] },
];

const AMENITY = {
  wifi:{ i:Wifi, l:"Wi-Fi" }, pool:{ i:Waves, l:"Pool" }, gym:{ i:Dumbbell, l:"Gym" },
  spa:{ i:Sparkles, l:"Spa" }, dining:{ i:Utensils, l:"Dining" }, coffee:{ i:Coffee, l:"Café" },
};

/* ---------------- SVG scenery (reliable, no external images) ---------------- */
function Scene({ kind, g }) {
  const [a, b, c] = g.length === 3 ? g : [g[0], g[0], g[1]];
  const sky = `linear-gradient(160deg, ${a} 0%, ${b} 55%, ${c} 100%)`;
  return (
    <div style={{ position:"absolute", inset:0, background:sky, overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"14%", right:"16%", width:52, height:52,
        borderRadius:"50%", background:"rgba(255,255,255,.85)", filter:"blur(1px)",
        boxShadow:"0 0 60px 20px rgba(255,255,255,.35)" }} />
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice"
        style={{ position:"absolute", inset:0, width:"100%", height:"100%" }}>
        <g fill="rgba(255,255,255,.16)">
          <ellipse cx="70" cy="60" rx="34" ry="12" />
          <ellipse cx="300" cy="42" rx="44" ry="14" />
        </g>
        <g fill="rgba(0,0,0,.28)">
          {kind === "eiffel" && (
            <path d="M200 60 L188 200 L212 200 Z M182 200 L218 200 L222 232 L178 232 Z M194 120 L206 120 L206 200 L194 200Z" />
          )}
          {kind === "burj" && (
            <path d="M198 40 L206 40 L214 232 L190 232 Z M150 232 L172 130 L182 232 Z M222 232 L232 150 L250 232 Z" />
          )}
          {kind === "fuji" && (
            <>
              <path d="M120 232 L200 96 L280 232 Z" />
              <path d="M176 140 L200 96 L224 140 L212 150 L200 138 L188 150 Z" fill="rgba(255,255,255,.65)" />
            </>
          )}
          {kind === "palm" && (
            <>
              <path d="M200 232 C196 180 200 150 206 138 L214 140 C208 156 206 186 210 232 Z" />
              <g stroke="rgba(0,0,0,.3)" strokeWidth="8" fill="none" strokeLinecap="round">
                <path d="M208 140 C180 120 150 122 132 138" />
                <path d="M208 140 C236 120 266 122 284 138" />
                <path d="M208 140 C196 108 196 92 204 74" />
              </g>
            </>
          )}
          {(kind === "skyline") && (
            <path d="M110 232 L110 150 L130 150 L130 120 L150 120 L150 170 L170 170 L170 100 L192 100 L192 232 Z
                     M210 232 L210 130 L230 130 L230 160 L250 160 L250 110 L270 110 L270 232 Z
                     M280 232 L280 150 L300 150 L300 232 Z" />
          )}
        </g>
      </svg>
    </div>
  );
}

function Stars({ n, size=13 }) {
  return (
    <span style={{ display:"inline-flex", gap:2 }}>
      {Array.from({ length:5 }).map((_, i) => (
        <Star key={i} size={size}
          fill={i < Math.round(n) ? "var(--sand)" : "transparent"}
          color={i < Math.round(n) ? "var(--sand)" : "var(--muted)"} strokeWidth={1.6} />
      ))}
    </span>
  );
}

function Logo() {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ position:"relative", width:38, height:38, borderRadius:12,
        background:"linear-gradient(140deg,var(--ocean),var(--ocean-deep))",
        display:"grid", placeItems:"center",
        boxShadow:"0 8px 22px -8px rgba(2,132,199,.7)" }}>
        <Compass size={17} color="#fff" strokeWidth={2.4} />
        <span style={{ position:"absolute", right:-3, bottom:-3, width:16, height:16, borderRadius:"50%",
          background:"var(--sunset)", display:"grid", placeItems:"center",
          border:"2px solid var(--bg)" }}>
          <Plane size={8} color="#fff" strokeWidth={3} />
        </span>
      </div>
      <span style={{ fontWeight:800, fontSize:20, letterSpacing:"-.03em" }}>
        Travel<span style={{ color:"var(--ocean)" }}>ix</span>
      </span>
    </div>
  );
}

/* ---------------- shared bits ---------------- */
function Pill({ children }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:6, fontSize:12, fontWeight:600,
      color:"var(--ocean)", background:"color-mix(in srgb,var(--ocean) 12%,transparent)",
      padding:"6px 12px", borderRadius:999 }}>{children}</span>
  );
}

function CTA({ children, variant="primary", onClick, style }) {
  const base = { border:"none", cursor:"pointer", fontWeight:700, fontSize:15,
    padding:"14px 26px", borderRadius:14, display:"inline-flex", alignItems:"center", gap:9,
    transition:"transform .25s, box-shadow .25s, opacity .2s", ...style };
  const skins = {
    primary:{ background:"linear-gradient(135deg,var(--sunset),#ea580c)", color:"#fff",
      boxShadow:"0 14px 30px -10px rgba(249,115,22,.6)" },
    ocean:{ background:"linear-gradient(135deg,var(--ocean),var(--ocean-deep))", color:"#fff",
      boxShadow:"0 14px 30px -10px rgba(2,132,199,.55)" },
    ghost:{ background:"var(--glass)", color:"var(--text)", border:"1px solid var(--glass-brd)",
      backdropFilter:"blur(14px)" },
  };
  return (
    <button onClick={onClick} style={{ ...base, ...skins[variant] }}
      onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; }}>
      {children}
    </button>
  );
}

/* ============================================================
   HERO + SEARCH
   ============================================================ */
function SearchBar({ onSearch }) {
  const tabs = [
    { k:"flights", l:"Flights", i:Plane },
    { k:"hotels", l:"Hotels", i:MapPin },
    { k:"tours", l:"Tours", i:Compass },
  ];
  const [tab, setTab] = useState("hotels");
  const fields = {
    flights:[["From","Cairo (CAI)"],["To","Paris (CDG)"],["Dates","Jul 12 – Jul 20"],["Class","Business"]],
    hotels:[["City","Maldives"],["Check-in","Jul 12"],["Check-out","Jul 20"],["Guests","2 adults"]],
    tours:[["Destination","Tokyo"],["Activity","Culture"],["Duration","5 days"],["Travelers","2"]],
  };
  return (
    <div className="glass up" style={{ borderRadius:24, padding:8, boxShadow:"var(--shadow)",
      maxWidth:960, width:"100%", animationDelay:".25s" }}>
      <div style={{ display:"flex", gap:6, padding:"6px 6px 12px" }}>
        {tabs.map(t => {
          const on = tab === t.k;
          return (
            <button key={t.k} onClick={() => setTab(t.k)} style={{ cursor:"pointer",
              display:"inline-flex", alignItems:"center", gap:7, fontWeight:700, fontSize:14,
              padding:"9px 16px", borderRadius:12, border:"none",
              color: on ? "#fff" : "var(--text)",
              background: on ? "linear-gradient(135deg,var(--ocean),var(--ocean-deep))" : "transparent",
              transition:"all .3s" }}>
              <t.i size={16} /> {t.l}
            </button>
          );
        })}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr)) auto",
        gap:8, background:"var(--card)", borderRadius:18, padding:10 }}>
        {fields[tab].map(([label, val], i) => (
          <div key={i} style={{ padding:"10px 14px", borderRadius:12,
            borderRight:"1px solid var(--border)" }}>
            <div style={{ fontSize:11, fontWeight:700, color:"var(--muted)", textTransform:"uppercase",
              letterSpacing:".05em" }}>{label}</div>
            <div style={{ fontSize:15, fontWeight:600, marginTop:3 }}>{val}</div>
          </div>
        ))}
        <button onClick={onSearch} aria-label="Search"
          style={{ border:"none", cursor:"pointer", borderRadius:14, minWidth:56, padding:"0 22px",
            background:"linear-gradient(135deg,var(--sunset),#ea580c)", color:"#fff",
            display:"grid", placeItems:"center", boxShadow:"0 12px 26px -10px rgba(249,115,22,.7)" }}>
          <Search size={22} strokeWidth={2.6} />
        </button>
      </div>
    </div>
  );
}

function Hero({ onSearch }) {
  return (
    <section style={{ position:"relative", minHeight:"92vh", display:"flex", alignItems:"center",
      overflow:"hidden" }}>
      {/* immersive sky/ocean backdrop */}
      <div style={{ position:"absolute", inset:0,
        background:"linear-gradient(180deg,#0ea5e9 0%,#0284C7 40%,#0369A1 70%,#0c4a6e 100%)" }} />
      <div style={{ position:"absolute", inset:0, opacity:.5,
        background:"radial-gradient(1200px 500px at 75% 10%, rgba(249,115,22,.55), transparent 60%)" }} />
      {/* drifting clouds */}
      <svg viewBox="0 0 1200 300" preserveAspectRatio="none"
        style={{ position:"absolute", top:"8%", left:0, width:"140%", height:200, opacity:.25,
          animation:"tvxDrift 40s linear infinite alternate" }}>
        <g fill="#fff">
          <ellipse cx="200" cy="120" rx="120" ry="34" />
          <ellipse cx="620" cy="80" rx="150" ry="40" />
          <ellipse cx="1000" cy="150" rx="130" ry="36" />
        </g>
      </svg>
      {/* floating plane */}
      <div style={{ position:"absolute", top:"22%", right:"12%",
        animation:"tvxFloat 6s ease-in-out infinite", opacity:.9 }}>
        <Plane size={64} color="#fff" strokeWidth={1.4}
          style={{ transform:"rotate(28deg)", filter:"drop-shadow(0 14px 22px rgba(0,0,0,.35))" }} />
      </div>
      {/* ocean curve at bottom */}
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none"
        style={{ position:"absolute", bottom:-1, left:0, width:"100%", height:120 }}>
        <path d="M0 80 C360 20 1080 140 1440 60 L1440 140 L0 140 Z" fill="var(--bg)" />
      </svg>

      <div style={{ position:"relative", width:"100%", maxWidth:1160, margin:"0 auto",
        padding:"0 24px", zIndex:2, display:"flex", flexDirection:"column", alignItems:"center",
        textAlign:"center" }}>
        <span className="glass up" style={{ display:"inline-flex", alignItems:"center", gap:8,
          padding:"8px 16px", borderRadius:999, fontSize:13, fontWeight:600, color:"#fff",
          marginBottom:26 }}>
          <Sparkles size={14} /> 12,000+ destinations · 4M+ happy travelers
        </span>
        <h1 className="tvx-display up" style={{ color:"#fff", fontSize:"clamp(38px,7vw,84px)",
          maxWidth:900, animationDelay:".08s", textShadow:"0 20px 50px rgba(0,0,0,.25)" }}>
          Explore the World<br />
          <span style={{ background:"linear-gradient(120deg,#fde68a,var(--sunset))",
            WebkitBackgroundClip:"text", backgroundClip:"text", color:"transparent" }}>
            Without Limits
          </span>
        </h1>
        <p className="up" style={{ color:"rgba(255,255,255,.9)", fontSize:"clamp(16px,2vw,20px)",
          maxWidth:620, marginTop:22, animationDelay:".16s", lineHeight:1.6 }}>
          Thousands of destinations, hotels, flights and unforgettable experiences —
          planned in minutes, remembered for a lifetime.
        </p>
        <div className="up" style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center",
          margin:"32px 0 46px", animationDelay:".22s" }}>
          <CTA onClick={onSearch}>Start Exploring <ArrowRight size={18} /></CTA>
          <CTA variant="ghost" style={{ color:"#fff", borderColor:"rgba(255,255,255,.4)" }}>
            Plan Your Journey
          </CTA>
        </div>
        <SearchBar onSearch={onSearch} />
      </div>
    </section>
  );
}

/* ---------------- section header ---------------- */
function SectionHead({ eyebrow, title, sub }) {
  return (
    <div style={{ maxWidth:640, margin:"0 auto 44px", textAlign:"center" }}>
      <Pill>{eyebrow}</Pill>
      <h2 className="tvx-display" style={{ fontSize:"clamp(28px,4vw,44px)", marginTop:14 }}>{title}</h2>
      {sub && <p style={{ color:"var(--muted)", marginTop:12, fontSize:17, lineHeight:1.6 }}>{sub}</p>}
    </div>
  );
}

const Wrap = ({ children, style }) => (
  <div style={{ maxWidth:1180, margin:"0 auto", padding:"0 24px", ...style }}>{children}</div>
);

/* ---------------- destinations ---------------- */
function Destinations({ onOpen }) {
  return (
    <section style={{ padding:"90px 0" }}>
      <Wrap>
        <SectionHead eyebrow="Trending now" title="Popular destinations"
          sub="Hand-picked places our travelers are falling in love with this season." />
        <div style={{ display:"grid", gap:22,
          gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))" }}>
          {DESTINATIONS.map(d => (
            <button key={d.id} onClick={() => onOpen(d)} className="card-lift"
              style={{ textAlign:"left", cursor:"pointer", border:"1px solid var(--border)",
                borderRadius:22, overflow:"hidden", background:"var(--card)", padding:0 }}>
              <div style={{ position:"relative", height:210 }}>
                <Scene kind={d.scene} g={d.g} />
                <div style={{ position:"absolute", inset:0,
                  background:"linear-gradient(180deg,transparent 45%,rgba(0,0,0,.55))" }} />
                <span style={{ position:"absolute", top:14, right:14, display:"inline-flex",
                  alignItems:"center", gap:5, fontSize:13, fontWeight:700, color:"#fff",
                  background:"rgba(0,0,0,.35)", padding:"5px 10px", borderRadius:999,
                  backdropFilter:"blur(6px)" }}>
                  <Star size={13} fill="var(--sand)" color="var(--sand)" /> {d.rating}
                </span>
                <div style={{ position:"absolute", left:16, bottom:14, color:"#fff" }}>
                  <div style={{ fontSize:22, fontWeight:800, letterSpacing:"-.02em" }}>{d.city}</div>
                  <div style={{ fontSize:13, opacity:.85, display:"flex", alignItems:"center", gap:4 }}>
                    <MapPin size={12} /> {d.country}
                  </div>
                </div>
              </div>
              <div style={{ padding:"16px 18px 18px" }}>
                <p style={{ color:"var(--muted)", fontSize:14, lineHeight:1.55, minHeight:44 }}>{d.blurb}</p>
                <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between",
                  marginTop:12 }}>
                  <span style={{ fontSize:12, color:"var(--muted)" }}>from</span>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:6, color:"var(--ocean)",
                    fontWeight:700, fontSize:14 }}>Explore <ArrowRight size={15} /></span>
                </div>
                <div style={{ fontSize:26, fontWeight:800, marginTop:-18 }}>
                  ${d.price}<span style={{ fontSize:13, fontWeight:500, color:"var(--muted)" }}> /trip</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- experiences ---------------- */
function Experiences() {
  return (
    <section style={{ padding:"20px 0 90px" }}>
      <Wrap>
        <SectionHead eyebrow="Find your vibe" title="Travel experiences"
          sub="However you like to travel, there's a whole world shaped around it." />
        <div style={{ display:"grid", gap:18,
          gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))" }}>
          {EXPERIENCES.map((e, i) => (
            <div key={i} className="card-lift" style={{ position:"relative", height:180, borderRadius:20,
              overflow:"hidden", cursor:"pointer",
              background:`linear-gradient(145deg,${e.g[0]},${e.g[1]})` }}>
              <div style={{ position:"absolute", inset:0,
                background:"radial-gradient(120px 120px at 80% 0%,rgba(255,255,255,.28),transparent)" }} />
              <div style={{ position:"absolute", left:18, top:18, width:42, height:42, borderRadius:12,
                background:"rgba(255,255,255,.22)", display:"grid", placeItems:"center",
                backdropFilter:"blur(6px)" }}>
                <e.i size={20} color="#fff" />
              </div>
              <div style={{ position:"absolute", left:18, bottom:16, color:"#fff" }}>
                <div style={{ fontSize:20, fontWeight:800 }}>{e.t}</div>
                <div style={{ fontSize:13, opacity:.9 }}>{e.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- hotels ---------------- */
function Hotels({ onOpen }) {
  const [fav, setFav] = useState({});
  return (
    <section style={{ padding:"0 0 90px" }}>
      <Wrap>
        <SectionHead eyebrow="Where you'll stay" title="Featured stays"
          sub="From overwater villas to city hideaways — each one vetted for you." />
        <div style={{ display:"grid", gap:22,
          gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))" }}>
          {HOTELS.map(h => (
            <div key={h.id} className="card-lift" style={{ border:"1px solid var(--border)",
              borderRadius:22, overflow:"hidden", background:"var(--card)" }}>
              <div style={{ position:"relative", height:180 }}>
                <Scene kind={h.scene} g={h.g} />
                <button onClick={() => setFav(f => ({ ...f, [h.id]:!f[h.id] }))} aria-label="Save"
                  style={{ position:"absolute", top:12, right:12, width:38, height:38, borderRadius:"50%",
                    border:"none", cursor:"pointer", background:"rgba(255,255,255,.9)",
                    display:"grid", placeItems:"center" }}>
                  <Heart size={18} strokeWidth={2.2}
                    fill={fav[h.id] ? "var(--sunset)" : "transparent"}
                    color={fav[h.id] ? "var(--sunset)" : "#334155"} />
                </button>
              </div>
              <div style={{ padding:"16px 18px 18px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <Stars n={h.stars} />
                  <span style={{ fontSize:12, fontWeight:700, color:"var(--ocean)",
                    background:"color-mix(in srgb,var(--ocean) 12%,transparent)", padding:"3px 8px",
                    borderRadius:8 }}>{h.rating} ★</span>
                </div>
                <div style={{ fontSize:18, fontWeight:800, marginTop:8 }}>{h.name}</div>
                <div style={{ fontSize:13, color:"var(--muted)", display:"flex", alignItems:"center",
                  gap:5, marginTop:3 }}><MapPin size={13} /> {h.loc}</div>
                <div style={{ display:"flex", gap:8, marginTop:12, flexWrap:"wrap" }}>
                  {h.amen.map(a => { const A = AMENITY[a]; return (
                    <span key={a} style={{ display:"inline-flex", alignItems:"center", gap:4, fontSize:12,
                      color:"var(--muted)" }}><A.i size={13} /> {A.l}</span>
                  ); })}
                </div>
                <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between",
                  marginTop:16 }}>
                  <div>
                    <span style={{ fontSize:24, fontWeight:800 }}>${h.price}</span>
                    <span style={{ fontSize:13, color:"var(--muted)" }}> /night</span>
                  </div>
                  <CTA variant="ocean" onClick={() => onOpen(h)}
                    style={{ padding:"10px 16px", fontSize:14 }}>View</CTA>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section style={{ padding:"0 0 90px" }}>
      <Wrap>
        <SectionHead eyebrow="Loved by travelers" title="Stories from the road" />
        <div style={{ display:"grid", gap:22,
          gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))" }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{ background:"var(--card)", border:"1px solid var(--border)",
              borderRadius:22, padding:26, position:"relative" }}>
              <Quote size={34} color="var(--ocean)" style={{ opacity:.18, marginBottom:6 }} />
              <p style={{ fontSize:16, lineHeight:1.65 }}>{r.text}</p>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:20 }}>
                <div style={{ width:44, height:44, borderRadius:"50%",
                  background:`linear-gradient(135deg,var(--ocean),var(--sunset))`, color:"#fff",
                  display:"grid", placeItems:"center", fontWeight:800 }}>
                  {r.name.split(" ").map(w => w[0]).join("")}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:15 }}>{r.name}</div>
                  <div style={{ fontSize:13, color:"var(--muted)" }}>{r.country}</div>
                </div>
                <Stars n={r.rating} />
              </div>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ---------------- membership ---------------- */
function Membership() {
  return (
    <section style={{ padding:"0 0 100px" }}>
      <Wrap>
        <SectionHead eyebrow="Premium membership" title="Travel like a regular"
          sub="Perks that pay for themselves the moment your next trip begins." />
        <div style={{ display:"grid", gap:22,
          gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", alignItems:"stretch" }}>
          {PLANS.map(p => (
            <div key={p.name} style={{ position:"relative", borderRadius:24, padding:"30px 26px",
              background:"var(--card)",
              border: p.featured ? "1.5px solid var(--sand)" : "1px solid var(--border)",
              boxShadow: p.featured ? "0 24px 60px -22px rgba(212,160,23,.5)" : "var(--elev)",
              transform: p.featured ? "translateY(-8px)" : "none" }}>
              {p.featured && (
                <span style={{ position:"absolute", top:-13, left:"50%", transform:"translateX(-50%)",
                  background:"linear-gradient(135deg,var(--sand),#b45309)", color:"#fff", fontSize:12,
                  fontWeight:700, padding:"5px 14px", borderRadius:999, whiteSpace:"nowrap" }}>
                  ★ {p.tag}
                </span>
              )}
              {!p.featured && <Pill>{p.tag}</Pill>}
              <div style={{ display:"flex", alignItems:"center", gap:9, marginTop:14 }}>
                <Crown size={22} color={p.accent} />
                <span style={{ fontSize:22, fontWeight:800 }}>{p.name}</span>
              </div>
              <div style={{ margin:"14px 0 20px" }}>
                <span style={{ fontSize:40, fontWeight:800 }}>${p.price}</span>
                <span style={{ color:"var(--muted)" }}> /month</span>
              </div>
              <div style={{ display:"grid", gap:12 }}>
                {p.perks.map(perk => (
                  <div key={perk} style={{ display:"flex", gap:10, alignItems:"center", fontSize:14.5 }}>
                    <span style={{ width:22, height:22, borderRadius:"50%", flexShrink:0,
                      background:`color-mix(in srgb,${p.accent} 16%,transparent)`,
                      display:"grid", placeItems:"center" }}>
                      <Check size={13} color={p.accent} strokeWidth={3} />
                    </span>
                    {perk}
                  </div>
                ))}
              </div>
              <CTA variant={p.featured ? "primary" : "ocean"}
                style={{ width:"100%", justifyContent:"center", marginTop:24 }}>
                {p.price === 0 ? "Get started" : "Choose plan"}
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
  const cols = {
    Company:["About us","Careers","Press","Partners"],
    Explore:["Destinations","Hotels","Flights","Experiences"],
    Support:["Help center","Cancellation","Contact","Safety"],
  };
  return (
    <footer style={{ background:"var(--card)", borderTop:"1px solid var(--border)", padding:"56px 0 34px" }}>
      <Wrap style={{ display:"grid", gap:34, gridTemplateColumns:"1.4fr repeat(3,1fr)" }}>
        <div>
          <Logo />
          <p style={{ color:"var(--muted)", fontSize:14, lineHeight:1.6, marginTop:14, maxWidth:280 }}>
            The smart way to book flights, hotels and unforgettable journeys — all in one place.
          </p>
        </div>
        {Object.entries(cols).map(([h, items]) => (
          <div key={h}>
            <div style={{ fontWeight:700, marginBottom:14 }}>{h}</div>
            {items.map(x => (
              <a key={x} href="#" style={{ display:"block", color:"var(--muted)", fontSize:14,
                textDecoration:"none", marginBottom:10 }}>{x}</a>
            ))}
          </div>
        ))}
      </Wrap>
      <Wrap style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
        borderTop:"1px solid var(--border)", marginTop:34, paddingTop:22, flexWrap:"wrap", gap:12 }}>
        <span style={{ color:"var(--muted)", fontSize:13 }}>© 2026 Travelix. All rights reserved.</span>
        <span style={{ color:"var(--muted)", fontSize:13, display:"flex", gap:6, alignItems:"center" }}>
          <Globe size={14} /> English · العربية · 40+ currencies
        </span>
      </Wrap>
    </footer>
  );
}

/* ============================================================
   SEARCH RESULTS PAGE
   ============================================================ */
function Results({ onBack, onOpen }) {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("grid");
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t); }, []);
  const list = [...HOTELS, ...HOTELS.map(h => ({ ...h, id:h.id+"b", price:h.price+70 }))];

  return (
    <div style={{ paddingTop:92, minHeight:"100vh" }}>
      <Wrap style={{ padding:"22px 24px" }}>
        <button onClick={onBack} style={{ display:"inline-flex", alignItems:"center", gap:6,
          border:"none", background:"none", color:"var(--muted)", cursor:"pointer", fontSize:14,
          fontWeight:600 }}><ArrowLeft size={16} /> Back to home</button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end",
          flexWrap:"wrap", gap:16, marginTop:12 }}>
          <div>
            <h1 className="tvx-display" style={{ fontSize:32 }}>Stays in the Maldives</h1>
            <p style={{ color:"var(--muted)", marginTop:6 }}>
              {loading ? "Searching best rates…" : `${list.length} properties · Jul 12 – Jul 20 · 2 guests`}
            </p>
          </div>
          <div style={{ display:"flex", gap:8, background:"var(--card)", border:"1px solid var(--border)",
            padding:5, borderRadius:12 }}>
            {["grid","map"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{ cursor:"pointer", border:"none",
                padding:"8px 16px", borderRadius:9, fontWeight:600, fontSize:14, textTransform:"capitalize",
                color: view===v ? "#fff" : "var(--text)",
                background: view===v ? "var(--ocean)" : "transparent" }}>{v} view</button>
            ))}
          </div>
        </div>
      </Wrap>

      <Wrap style={{ display:"grid", gridTemplateColumns:"260px 1fr", gap:26, paddingBottom:80 }}>
        {/* filters */}
        <aside style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:20,
          padding:22, height:"fit-content", position:"sticky", top:100 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, fontWeight:800, marginBottom:18 }}>
            <Filter size={18} /> Filters
          </div>
          <FilterBlock title="Price range">
            <input type="range" min="100" max="1500" defaultValue="700"
              style={{ width:"100%", accentColor:"var(--ocean)" }} />
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13,
              color:"var(--muted)" }}><span>$100</span><span>$1,500</span></div>
          </FilterBlock>
          <FilterBlock title="Star rating">
            {[5,4,3].map(s => (
              <label key={s} style={{ display:"flex", alignItems:"center", gap:9, fontSize:14,
                marginBottom:9, cursor:"pointer" }}>
                <input type="checkbox" defaultChecked={s>=4} style={{ accentColor:"var(--ocean)" }} />
                <Stars n={s} size={12} />
              </label>
            ))}
          </FilterBlock>
          <FilterBlock title="Amenities">
            {Object.entries(AMENITY).slice(0,4).map(([k,A]) => (
              <label key={k} style={{ display:"flex", alignItems:"center", gap:9, fontSize:14,
                marginBottom:9, cursor:"pointer" }}>
                <input type="checkbox" style={{ accentColor:"var(--ocean)" }} />
                <A.i size={14} /> {A.l}
              </label>
            ))}
          </FilterBlock>
        </aside>

        {/* body */}
        <div>
          {view === "map" ? (
            <div style={{ position:"relative", height:560, borderRadius:20, overflow:"hidden",
              border:"1px solid var(--border)",
              background:"linear-gradient(160deg,#bae6fd,#7dd3fc,#38bdf8)" }}>
              <div style={{ position:"absolute", inset:0, opacity:.4,
                backgroundImage:"repeating-linear-gradient(0deg,rgba(255,255,255,.4) 0 1px,transparent 1px 44px),repeating-linear-gradient(90deg,rgba(255,255,255,.4) 0 1px,transparent 1px 44px)" }} />
              {[[24,32,640],[58,50,410],[40,70,280],[72,26,520],[64,66,350]].map(([x,y,p],i) => (
                <div key={i} style={{ position:"absolute", left:`${x}%`, top:`${y}%`,
                  transform:"translate(-50%,-100%)" }}>
                  <div style={{ background:"var(--sunset)", color:"#fff", fontWeight:800, fontSize:13,
                    padding:"6px 12px", borderRadius:999, boxShadow:"0 8px 18px -6px rgba(0,0,0,.5)",
                    whiteSpace:"nowrap" }}>${p}</div>
                  <div style={{ width:0, height:0, margin:"0 auto",
                    borderLeft:"7px solid transparent", borderRight:"7px solid transparent",
                    borderTop:"9px solid var(--sunset)" }} />
                </div>
              ))}
              <div className="glass" style={{ position:"absolute", left:16, bottom:16, padding:"10px 14px",
                borderRadius:12, fontSize:13, fontWeight:600 }}>
                <MapPin size={14} style={{ verticalAlign:-2 }} /> 5 stays in view
              </div>
            </div>
          ) : (
            <div style={{ display:"grid", gap:16 }}>
              {loading
                ? Array.from({ length:4 }).map((_, i) => (
                    <div key={i} style={{ display:"grid", gridTemplateColumns:"220px 1fr",
                      gap:16, border:"1px solid var(--border)", borderRadius:18, overflow:"hidden",
                      background:"var(--card)" }}>
                      <div className="skel" style={{ height:170 }} />
                      <div style={{ padding:"18px 18px 18px 0" }}>
                        <div className="skel" style={{ height:22, width:"60%", borderRadius:8 }} />
                        <div className="skel" style={{ height:14, width:"40%", borderRadius:8, marginTop:12 }} />
                        <div className="skel" style={{ height:14, width:"80%", borderRadius:8, marginTop:20 }} />
                      </div>
                    </div>
                  ))
                : list.map(h => (
                    <div key={h.id} className="card-lift" style={{ display:"grid",
                      gridTemplateColumns:"220px 1fr", border:"1px solid var(--border)", borderRadius:18,
                      overflow:"hidden", background:"var(--card)" }}>
                      <div style={{ position:"relative", minHeight:170 }}>
                        <Scene kind={h.scene} g={h.g} />
                      </div>
                      <div style={{ padding:18, display:"flex", flexDirection:"column" }}>
                        <div style={{ display:"flex", justifyContent:"space-between" }}>
                          <div>
                            <Stars n={h.stars} size={12} />
                            <div style={{ fontSize:18, fontWeight:800, marginTop:6 }}>{h.name}</div>
                            <div style={{ fontSize:13, color:"var(--muted)", display:"flex",
                              gap:4, alignItems:"center", marginTop:3 }}>
                              <MapPin size={13} /> {h.loc}</div>
                          </div>
                          <div style={{ textAlign:"right" }}>
                            <div style={{ fontSize:12, fontWeight:700, color:"#fff",
                              background:"var(--ocean)", padding:"4px 8px", borderRadius:8,
                              display:"inline-block" }}>{h.rating} ★</div>
                          </div>
                        </div>
                        <div style={{ display:"flex", gap:12, marginTop:12, flexWrap:"wrap" }}>
                          {h.amen.map(a => { const A = AMENITY[a]; return (
                            <span key={a} style={{ fontSize:12, color:"var(--muted)",
                              display:"inline-flex", gap:4, alignItems:"center" }}>
                              <A.i size={13} /> {A.l}</span>); })}
                        </div>
                        <div style={{ marginTop:"auto", display:"flex", justifyContent:"space-between",
                          alignItems:"flex-end", paddingTop:14 }}>
                          <div><span style={{ fontSize:24, fontWeight:800 }}>${h.price}</span>
                            <span style={{ fontSize:13, color:"var(--muted)" }}> /night</span></div>
                          <CTA variant="ocean" onClick={() => onOpen(h)}
                            style={{ padding:"10px 18px", fontSize:14 }}>View deal</CTA>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          )}
        </div>
      </Wrap>
    </div>
  );
}
const FilterBlock = ({ title, children }) => (
  <div style={{ borderTop:"1px solid var(--border)", paddingTop:16, marginTop:16 }}>
    <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>{title}</div>{children}
  </div>
);

/* ============================================================
   HOTEL DETAILS PAGE
   ============================================================ */
function Details({ item, onBack }) {
  const h = item?.stars ? item : {
    name:item?.city ? `${item.city} Grand Hotel` : "Aurelia Lagoon Resort",
    loc:item?.country ? `${item.city}, ${item.country}` : "Malé, Maldives",
    stars:5, price:item?.price || 640, rating:item?.rating || 4.9,
    amen:["wifi","pool","gym","spa","dining"], g:item?.g || ["#a8edea","#0369a1"], scene:item?.scene || "palm",
  };
  const [nights] = useState(8);
  const facilities = ["Infinity pool","Private beach","Spa & wellness","Fine dining",
    "Free airport transfer","24/7 concierge","Fitness center","Water sports"];
  return (
    <div style={{ paddingTop:92, minHeight:"100vh" }}>
      <Wrap style={{ paddingTop:20 }}>
        <button onClick={onBack} style={{ display:"inline-flex", alignItems:"center", gap:6,
          border:"none", background:"none", color:"var(--muted)", cursor:"pointer", fontSize:14,
          fontWeight:600 }}><ArrowLeft size={16} /> Back</button>
      </Wrap>

      {/* gallery */}
      <Wrap style={{ marginTop:14 }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:10, height:340,
          borderRadius:22, overflow:"hidden" }}>
          <div style={{ position:"relative", gridRow:"1 / span 2" }}><Scene kind={h.scene} g={h.g} /></div>
          {[["#38bdf8","#0369a1"],["#fbbf24","#b45309"],["#f9a8d4","#831843"],["#5eead4","#0f766e"]].map((g,i)=>(
            <div key={i} style={{ position:"relative" }}>
              <Scene kind={h.scene} g={g} />
              {i===3 && <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.45)",
                display:"grid", placeItems:"center", color:"#fff", fontWeight:700 }}>+18 photos</div>}
            </div>
          ))}
        </div>
      </Wrap>

      <Wrap style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:34, marginTop:30,
        paddingBottom:80 }}>
        <div>
          <Stars n={h.stars} />
          <h1 className="tvx-display" style={{ fontSize:34, marginTop:8 }}>{h.name}</h1>
          <div style={{ display:"flex", alignItems:"center", gap:14, color:"var(--muted)", marginTop:8,
            flexWrap:"wrap" }}>
            <span style={{ display:"inline-flex", gap:5, alignItems:"center" }}>
              <MapPin size={15} /> {h.loc}</span>
            <span style={{ display:"inline-flex", gap:5, alignItems:"center", color:"var(--ocean)",
              fontWeight:700 }}><Star size={15} fill="var(--ocean)" /> {h.rating} · 1,284 reviews</span>
          </div>

          <p style={{ marginTop:22, lineHeight:1.75, fontSize:16, color:"var(--text)" }}>
            A serene escape where the horizon never ends. Wake to the sound of the lagoon, spend
            days between the infinity pool and your private stretch of sand, and let the concierge
            handle everything from sunset cruises to candlelit dinners on the reef.
          </p>

          <h3 style={{ fontSize:20, fontWeight:800, marginTop:32, marginBottom:16 }}>Facilities</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
            {facilities.map(f => (
              <div key={f} style={{ display:"flex", gap:10, alignItems:"center", fontSize:15 }}>
                <ShieldCheck size={17} color="var(--ocean)" /> {f}
              </div>
            ))}
          </div>

          <h3 style={{ fontSize:20, fontWeight:800, marginTop:32, marginBottom:14 }}>Guest reviews</h3>
          <div style={{ display:"grid", gap:14 }}>
            {REVIEWS.slice(0,2).map((r,i)=>(
              <div key={i} style={{ background:"var(--card)", border:"1px solid var(--border)",
                borderRadius:16, padding:18 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontWeight:700 }}>{r.name}</span><Stars n={r.rating} size={12} />
                </div>
                <p style={{ color:"var(--muted)", fontSize:14.5, lineHeight:1.6 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* booking card */}
        <div style={{ position:"sticky", top:100, height:"fit-content" }}>
          <div className="glass" style={{ borderRadius:22, padding:24, boxShadow:"var(--shadow)" }}>
            <div style={{ display:"flex", alignItems:"baseline", gap:6 }}>
              <span style={{ fontSize:32, fontWeight:800 }}>${h.price}</span>
              <span style={{ color:"var(--muted)" }}>/ night</span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1,
              background:"var(--border)", border:"1px solid var(--border)", borderRadius:14,
              overflow:"hidden", marginTop:18 }}>
              {[["Check-in","Jul 12"],["Check-out","Jul 20"]].map(([l,v])=>(
                <div key={l} style={{ background:"var(--card)", padding:"12px 14px" }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"var(--muted)",
                    textTransform:"uppercase" }}>{l}</div>
                  <div style={{ fontWeight:700, marginTop:2, display:"flex", gap:6, alignItems:"center" }}>
                    <Calendar size={14} /> {v}</div>
                </div>
              ))}
              <div style={{ background:"var(--card)", padding:"12px 14px", gridColumn:"1 / -1",
                borderTop:"1px solid var(--border)" }}>
                <div style={{ fontSize:11, fontWeight:700, color:"var(--muted)",
                  textTransform:"uppercase" }}>Room · Guests</div>
                <div style={{ fontWeight:700, marginTop:2, display:"flex", gap:6, alignItems:"center" }}>
                  <Users size={14} /> Deluxe Villa · 2 adults</div>
              </div>
            </div>

            <div style={{ marginTop:18, fontSize:14, color:"var(--muted)" }}>
              {[["$"+h.price+" × "+nights+" nights", "$"+h.price*nights],
                ["Service fee","$"+Math.round(h.price*nights*0.08)],
                ["Taxes","$"+Math.round(h.price*nights*0.05)]].map(([l,v])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span>{l}</span><span style={{ color:"var(--text)", fontWeight:600 }}>{v}</span></div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", borderTop:"1px solid var(--border)",
                paddingTop:12, marginTop:4, color:"var(--text)" }}>
                <span style={{ fontWeight:800, fontSize:16 }}>Total</span>
                <span style={{ fontWeight:800, fontSize:16 }}>
                  ${Math.round(h.price*nights*1.13)}</span>
              </div>
            </div>

            <CTA style={{ width:"100%", justifyContent:"center", marginTop:18 }}>
              Reserve now <ArrowRight size={18} />
            </CTA>
            <p style={{ textAlign:"center", fontSize:12, color:"var(--muted)", marginTop:10 }}>
              Free cancellation before Jul 5 · You won't be charged yet
            </p>
          </div>
        </div>
      </Wrap>
    </div>
  );
}

/* ============================================================
   NAV + APP SHELL
   ============================================================ */
function Nav({ theme, setTheme, onHome }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <nav className={scrolled ? "glass" : ""} style={{ position:"fixed", top:0, left:0, right:0, zIndex:50,
      transition:"all .4s", padding:"14px 0",
      background: scrolled ? undefined : "transparent",
      boxShadow: scrolled ? "0 8px 30px -18px rgba(0,0,0,.3)" : "none" }}>
      <Wrap style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <button onClick={onHome} style={{ border:"none", background:"none", cursor:"pointer" }}>
          <div style={{ filter: scrolled ? "none" : "drop-shadow(0 2px 6px rgba(0,0,0,.3))" }}>
            <Logo />
          </div>
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:26 }}>
          <div className="tvx-nav-links" style={{ display:"flex", gap:24,
            color: scrolled ? "var(--text)" : "#fff", fontWeight:600, fontSize:15 }}>
            {["Destinations","Hotels","Flights","Experiences"].map(x => (
              <a key={x} href="#" style={{ color:"inherit", textDecoration:"none", opacity:.9 }}>{x}</a>
            ))}
          </div>
          <button onClick={() => setTheme(t => t==="dark"?"light":"dark")} aria-label="Toggle theme"
            style={{ width:40, height:40, borderRadius:"50%", cursor:"pointer", display:"grid",
              placeItems:"center", border:"1px solid",
              borderColor: scrolled ? "var(--border)" : "rgba(255,255,255,.4)",
              background: scrolled ? "var(--card)" : "rgba(255,255,255,.15)",
              color: scrolled ? "var(--text)" : "#fff", backdropFilter:"blur(8px)" }}>
            {theme==="dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <CTA variant={scrolled ? "ocean" : "ghost"} style={{ padding:"10px 20px", fontSize:14,
            color: scrolled ? "#fff" : "#fff", borderColor:"rgba(255,255,255,.4)" }}>
            Sign in
          </CTA>
        </div>
      </Wrap>
    </nav>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  const [route, setRoute] = useState({ page:"home", item:null });
  const top = useRef(null);

  useEffect(() => { window.scrollTo({ top:0, behavior:"smooth" }); }, [route]);

  const go = (page, item=null) => setRoute({ page, item });

  return (
    <div className="tvx" data-theme={theme} ref={top} style={{ minHeight:"100vh" }}>
      <style>{THEME_CSS}</style>
      <Nav theme={theme} setTheme={setTheme} onHome={() => go("home")} />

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
      {route.page === "details" && (
        <Details item={route.item} onBack={() => go("results")} />
      )}
    </div>
  );
}
