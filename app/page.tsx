"use client";

import { useEffect, useMemo, useState } from "react";
import MayaChat from "./components/MayaChat";

const PHONE_DISPLAY = "(702) 647-1920";
const PHONE_TEL = "+17026471920";
const PHONE2_DISPLAY = "(702) 647-1945";
const PHONE2_TEL = "+17026471945";
const ADDRESS = "1498 N Nellis Blvd #100, Las Vegas, NV 89110";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Charly%27s+Auto+Service+1498+N+Nellis+Blvd+%23100+Las+Vegas+NV+89110";

type SystemKey = "engine" | "transmission" | "suspension" | "climate" | "diagnostics";

const SYSTEMS: Record<
  SystemKey,
  { index: string; name: string; summary: string; services: string[] }
> = {
  engine: {
    index: "01",
    name: "Engine",
    summary:
      "From warning lights to performance problems, we start with real diagnostics before recommending engine work.",
    services: ["Auto engine repair", "Check engine light diagnosis", "Engine oil light diagnosis", "Oil changes"],
  },
  transmission: {
    index: "02",
    name: "Transmission",
    summary:
      "Shifting issues and leaks need careful inspection. We explain what we find and what the next step should be.",
    services: ["Auto transmission repair", "Transmission leak inspection", "Routine automotive maintenance"],
  },
  suspension: {
    index: "03",
    name: "Steering & Suspension",
    summary:
      "Clunks, vibration, and unstable handling affect safety. We inspect the parts that keep your vehicle controlled and comfortable.",
    services: ["Auto steering & suspension repair", "Auto vibration diagnosis", "Auto noise diagnosis"],
  },
  climate: {
    index: "04",
    name: "Climate Control",
    summary:
      "Las Vegas heat makes A/C problems urgent. We diagnose HVAC issues so you get cold air back without guesswork.",
    services: ["Auto HVAC (A/C & heat) repair", "Auto general diagnosis"],
  },
  diagnostics: {
    index: "05",
    name: "Diagnostics",
    summary:
      "Not sure what’s wrong? Good repairs start with good diagnostics. We locate the issue before parts are replaced.",
    services: [
      "Auto general diagnosis",
      "Auto no-start diagnosis",
      "Auto noise diagnosis",
      "Auto vibration diagnosis",
      "Tire Pressure Monitoring System (TPMS) diagnosis",
      "Auto pre-purchase inspection",
    ],
  },
};

const CHAPTERS = [
  {
    num: "01 / DIAGNOSE",
    title: "Find the problem first.",
    text: "A warning light or strange noise is a symptom, not a diagnosis. We inspect, test, and explain the finding before recommending repairs.",
    image:
      "/images/photos/diagnose.webp",
    alt: "Mechanic reading a diagnostic scan tool over an open engine bay (illustrative image)",
    label: "Illustrative workshop photography",
    services: [
      "General automotive diagnosis",
      "No-start diagnosis",
      "Noise & vibration diagnosis",
      "Check engine / oil light diagnosis",
      "TPMS diagnosis",
      "Free computer diagnostic (ask the shop)",
    ],
  },
  {
    num: "02 / REPAIR",
    title: "Fix it with care.",
    text: "From engines and transmissions to A/C, exhaust, steering, and suspension — we handle the mechanical work that keeps daily drivers dependable.",
    image:
      "/images/photos/repair.webp",
    alt: "Mechanic tightening a brake caliper next to the suspension strut (illustrative image)",
    label: "Illustrative service photography",
    services: [
      "Engine & diesel engine repair",
      "Transmission & differential repair",
      "Steering & suspension repair",
      "Mufflers, exhaust & catalytic converters",
      "Automotive HVAC / A/C repair",
      "Brakes & electrical repair",
    ],
  },
  {
    num: "03 / MAINTAIN",
    title: "Keep it on the road.",
    text: "Routine maintenance and pre-purchase inspections help you avoid surprises. Straight answers, practical service, no pressure.",
    image:
      "/images/photos/maintain.webp",
    alt: "Mechanic mounting a tire on a wheel balancing machine (illustrative image)",
    label: "Illustrative maintenance photography",
    services: ["Oil changes", "Routine automotive maintenance", "Pre-purchase inspections", "Tires, rims, alignment & balancing"],
  },
];

function VehicleAnatomy({
  active,
  onSelect,
}: {
  active: SystemKey;
  onSelect: (k: SystemKey) => void;
}) {
  const is = (k: SystemKey) => active === k;
  return (
    <svg viewBox="0 0 1000 420" role="img" aria-label="Illustrative vehicle diagram with selectable service areas">
      <defs>
        <style>{`
          .car-body{fill:#2a2d31;stroke:#7a7d81;stroke-width:2}
          .car-glass{fill:#8fa3b3;fill-opacity:.18;stroke:#9aaab6;stroke-width:1.5}
          .car-wheel{fill:#141618;stroke:#6f7378;stroke-width:5}
          .car-wheel-inner{fill:#2f3337;stroke:#a5a7aa;stroke-width:2}
          .hl{fill:#2a2d31;stroke:#666a6f;stroke-width:1.5}
        `}</style>
      </defs>
      {/* base car */}
      <g transform="translate(70,120)">
        <ellipse cx="170" cy="185" rx="210" ry="18" fill="#000" opacity=".35" />
        <ellipse cx="690" cy="185" rx="210" ry="18" fill="#000" opacity=".35" />
        <path className="car-body" d="M60 150 L120 70 L300 28 L560 20 L730 60 L860 92 L880 150 Z" />
        <path className="car-glass" d="M315 40 L545 32 L700 68 L700 100 L315 100 Z" />
        <line x1="470" y1="34" x2="470" y2="100" stroke="#9aaab6" strokeWidth="1.5" />
        <path d="M820 105 L875 118 L868 145 L812 140 Z" fill="#d7c98a" stroke="#b9aa63" />
        <path d="M65 108 L105 102 L110 132 L72 138 Z" fill="#b86a6a" stroke="#8f4f4f" />
        <rect x="420" y="132" width="90" height="16" rx="4" fill="#17191b" stroke="#6f7378" />
        <g>
          <circle className="car-wheel" cx="210" cy="165" r="72" />
          <circle className="car-wheel-inner" cx="210" cy="165" r="40" />
          <circle cx="210" cy="165" r="9" fill="#a5a7aa" />
        </g>
        <g>
          <circle className="car-wheel" cx="730" cy="165" r="72" />
          <circle className="car-wheel-inner" cx="730" cy="165" r="40" />
          <circle cx="730" cy="165" r="9" fill="#a5a7aa" />
        </g>

        {/* interactive zones */}
        <g className={`car-part ${is("engine") ? "active" : ""}`}>
          <path d="M650 78 L835 108 L845 145 L650 145 Z" fill={is("engine") ? "rgba(215,44,53,0.20)" : "rgba(255,255,255,0.02)"} stroke={is("engine") ? "#D72C35" : "#666a6f"} strokeWidth="1.5" />
          <text x="748" y="122" textAnchor="middle" fill={is("engine") ? "#f2f0ea" : "#a5a7aa"} fontSize="11" fontFamily="var(--font-mono), monospace" letterSpacing="2">ENGINE</text>
        </g>
        <g className={`car-part ${is("transmission") ? "active" : ""}`}>
          <rect x="430" y="112" width="170" height="42" rx="4" fill={is("transmission") ? "rgba(215,44,53,0.20)" : "rgba(255,255,255,0.02)"} stroke={is("transmission") ? "#D72C35" : "#666a6f"} strokeWidth="1.5" />
          <text x="515" y="138" textAnchor="middle" fill={is("transmission") ? "#f2f0ea" : "#a5a7aa"} fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="2">DRIVETRAIN</text>
        </g>
        <g className={`car-part ${is("suspension") ? "active" : ""}`}>
          <circle cx="210" cy="165" r="84" fill="none" stroke={is("suspension") ? "#D72C35" : "#666a6f"} strokeWidth="1.5" />
          <circle cx="730" cy="165" r="84" fill="none" stroke={is("suspension") ? "#D72C35" : "#666a6f"} strokeWidth="1.5" />
          <line x1="294" y1="165" x2="646" y2="165" stroke={is("suspension") ? "#D72C35" : "#666a6f"} strokeDasharray="6 6" />
          <text x="470" y="190" textAnchor="middle" fill={is("suspension") ? "#f2f0ea" : "#a5a7aa"} fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="2">SUSPENSION</text>
        </g>
        <g className={`car-part ${is("climate") ? "active" : ""}`}>
          <path d="M315 44 L470 36 L470 96 L315 96 Z" fill={is("climate") ? "rgba(215,44,53,0.20)" : "rgba(255,255,255,0.02)"} stroke={is("climate") ? "#D72C35" : "#666a6f"} strokeWidth="1.5" />
          <text x="392" y="73" textAnchor="middle" fill={is("climate") ? "#f2f0ea" : "#a5a7aa"} fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="2">HVAC</text>
        </g>
        <g className={`car-part ${is("diagnostics") ? "active" : ""}`}>
          <rect x="120" y="30" width="120" height="34" rx="2" fill={is("diagnostics") ? "rgba(215,44,53,0.20)" : "rgba(255,255,255,0.02)"} stroke={is("diagnostics") ? "#D72C35" : "#666a6f"} strokeWidth="1.5" />
          <text x="180" y="52" textAnchor="middle" fill={is("diagnostics") ? "#f2f0ea" : "#a5a7aa"} fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="2">DIAG</text>
          <line x1="240" y1="52" x2="320" y2="80" stroke={is("diagnostics") ? "#D72C35" : "#777"} strokeDasharray="4 5" />
        </g>
      </g>

      {/* hotspots */}
      {(
        [
          ["engine", 860, 300],
          ["transmission", 585, 340],
          ["suspension", 280, 345],
          ["climate", 460, 150],
          ["diagnostics", 250, 140],
        ] as [SystemKey, number, number][]
      ).map(([k, x, y]) => (
        <g key={k} className={`hotspot ${is(k) ? "active" : ""}`} onClick={() => onSelect(k)} role="button" tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(k); } }}>
          <circle cx={x} cy={y} r={is(k) ? 18 : 14} fill={is(k) ? "rgba(215,44,53,0.22)" : "rgba(16,17,18,0.6)"} stroke={is(k) ? "#D72C35" : "#A5A7AA"} strokeWidth="1.5" />
          <circle cx={x} cy={y} r="3" fill={is(k) ? "#D72C35" : "#A5A7AA"} />
          <text x={x + 24} y={y + 4}>{SYSTEMS[k].index}</text>
        </g>
      ))}
      <text x="70" y="395" fill="#6f7378" fontSize="11" fontFamily="var(--font-mono), monospace" letterSpacing="2">
        ILLUSTRATIVE DIAGRAM — SELECT A SYSTEM
      </text>
    </svg>
  );
}

export default function Home() {
  const [solid, setSolid] = useState(false);
  const [section, setSection] = useState("");
  const [active, setActive] = useState<SystemKey>("engine");
  const [form, setForm] = useState({
    name: "", phone: "", vehicle: "", service: "General diagnosis", message: "",
  });
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "ok" | "err"; msg: string }>({
    type: "idle", msg: "",
  });

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", "systems", "process", "maya", "appointment"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const activeSystem = SYSTEMS[active];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ type: "loading", msg: "" });
    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Request failed");
      setStatus({
        type: "ok",
        msg:
          "Request received. We’ll follow up using the phone number you provided. For fastest scheduling, call (702) 647-1920. (This is a request, not a confirmed appointment.)",
      });
      setForm({ name: "", phone: "", vehicle: "", service: "General diagnosis", message: "" });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Something went wrong. Please call (702) 647-1920.",
      });
    }
  }

  return (
    <>
      <header className={`site-header ${solid ? "solid" : ""}`}>
        <div className="wrap nav">
          <a className="brand" href="#top">
            Charly&apos;s <span>Auto Service</span>
            <small>Las Vegas / Automotive</small>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a className="navlink" href="#systems" aria-current={section === "systems" ? "true" : undefined}>Services</a>
            <a className="navlink" href="#process" aria-current={section === "process" ? "true" : undefined}>Process</a>
            <a className="navlink" href="#maya" aria-current={section === "maya" ? "true" : undefined}>Ask Maya</a>
            <a className="navlink" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <a className="btn btn-primary" href="#appointment">Schedule Service <span className="btn-arrow" aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <img
              src="/images/photos/hero-graded-2000.webp"
              srcSet="/images/photos/hero-graded-1100.webp 1100w, /images/photos/hero-graded-2000.webp 2000w"
              sizes="100vw"
              width={2000}
              height={1125}
              alt=""
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">Charly&apos;s Auto Service / Las Vegas, NV</div>
              <h1>
                <span className="line"><span>Precision.</span></span>
                <span className="line"><span>Not Guesswork.</span></span>
              </h1>
              <p className="hero-lead">
                Real diagnostics. Straight answers. Professional automotive repair for the
                vehicles Las Vegas drivers depend on every day.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#appointment">Schedule Service <span className="btn-arrow" aria-hidden="true">↗</span></a>
                <a className="btn btn-ghost" href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
              </div>
              <div className="hero-meta">
                <div>
                  <div className="meta-label">Location</div>
                  <div className="meta-value">1498 N Nellis Blvd #100<br />Las Vegas, NV 89110</div>
                </div>
                <div>
                  <div className="meta-label">Hours</div>
                  <div className="meta-value">Mon–Fri 9:00 AM – 6:00 PM<br />Sat 9:00 AM – 3:00 PM · Sun Closed</div>
                </div>
                <div>
                  <div className="meta-label">Capability</div>
                  <div className="meta-value">Diagnostics, repair &amp; maintenance<br />Import, domestic &amp; diesel vehicles</div>
                </div>
              </div>
            </div>
            <div className="hero-aside">
              <div className="scroll-cue"><span className="rule" /> Scroll</div>
            </div>
          </div>
        </section>

        <section className="section-dark" id="systems">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">02 / Vehicle Anatomy</div>
                <h2>Know what<br />needs attention.</h2>
              </div>
              <p>
                Select a system to see the services behind it. This is an illustrative guide
                to help you find the right repair — not a remote diagnosis.
              </p>
            </div>

            <div className="anatomy-layout">
              <div className="anatomy-visual">
                <div className="visual-label">Interactive service explorer / illustrative</div>
                <VehicleAnatomy active={active} onSelect={setActive} />
              </div>
              <div className="anatomy-panel" aria-live="polite">
                <div className="anatomy-index">{activeSystem.index} / {activeSystem.name}</div>
                <h3>{activeSystem.name}.</h3>
                <p>{activeSystem.summary}</p>
                <ul className="anatomy-services">
                  {activeSystem.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a className="btn btn-primary" href="#appointment">Schedule Service <span className="btn-arrow" aria-hidden="true">↗</span></a>
                <div className="anatomy-tabs" aria-label="Select vehicle system">
                  {(Object.keys(SYSTEMS) as SystemKey[]).map((k) => (
                    <button
                      key={k}
                      className={`tab-btn ${active === k ? "active" : ""}`}
                      onClick={() => setActive(k)}
                      aria-pressed={active === k}
                    >
                      {SYSTEMS[k].index} {SYSTEMS[k].name}
                    </button>
                  ))}
                </div>
                <p className="anatomy-note">
                  For an accurate diagnosis, bring the vehicle in or describe the symptom to
                  Maya / our team.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-light" id="services" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow dark">03 / Services</div>
                <h2>Built around<br />the real issue.</h2>
              </div>
              <p>
                Complete auto repair for import, domestic, and diesel vehicles. We handle diagnostics,
                major repairs, and the routine maintenance that prevents bigger problems.
                Military discount, price matching, and promotions every week. Se habla español.
              </p>
            </div>
          </div>

          {CHAPTERS.map((c, i) => (
            <article className={`chapter ${i === 1 ? "reverse" : ""}`} key={c.num}>
              <div className="chapter-media">
                <img src={c.image} alt={c.alt} loading="lazy" decoding="async" />
                <div className="img-label">{c.label}</div>
              </div>
              <div className="chapter-content">
                <div className="chapter-num">{c.num}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul className="service-list">
                  {c.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div>
                  <a className="btn btn-dark" href="#appointment">Request Appointment <span className="btn-arrow" aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="section-dark" id="process">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">04 / The Process</div>
                <h2>Good repairs start<br />with good diagnostics.</h2>
              </div>
              <p>
                Auto trouble is stressful enough. We keep the process clear: find the real
                issue, explain it plainly, then do the work the right way.
              </p>
            </div>
            <div className="process-grid">
              <div className="process-step">
                <div className="step-num">01</div>
                <h3>Tell us what’s happening.</h3>
                <p>Call, book online, or describe the symptom to Maya. A noise, light, leak, or no-start — start there.</p>
              </div>
              <div className="process-step">
                <div className="step-num">02</div>
                <h3>We inspect &amp; diagnose.</h3>
                <p>We check the vehicle and look for the actual cause, not just the obvious symptom.</p>
              </div>
              <div className="process-step">
                <div className="step-num">03</div>
                <h3>We explain the findings.</h3>
                <p>You get a straight answer about what’s wrong and what it takes to fix it before work moves forward.</p>
              </div>
              <div className="process-step">
                <div className="step-num">04</div>
                <h3>You approve the next step.</h3>
                <p>Once you’re comfortable, we handle the repair or maintenance and get you back on the road.</p>
              </div>
            </div>
            <p className="process-note">
              *Service process shown for clarity. Final timing, diagnosis, and repair
              recommendations depend on the vehicle and inspection findings.
            </p>
          </div>
        </section>

        <section className="section-titanium" id="maya">
          <div className="wrap maya-layout">
            <div className="maya-copy">
              <div className="eyebrow">05 / Service Advisor</div>
              <h2>Not sure what’s wrong?<br />Ask Maya.</h2>
              <p>
                Tell us what your vehicle is doing, and Maya can help you prepare a service
                request. She’ll collect the details so the shop has a clear starting point.
              </p>
              <ul className="maya-points">
                <li>Describe the symptom in plain language.</li>
                <li>Get help organizing the right service request.</li>
                <li>Request a time — we’ll confirm by phone.</li>
              </ul>
              <div className="maya-disclosure">
                <strong style={{ color: "#eceae5" }}>AI disclosure:</strong> Maya is an
                automated assistant for Charly&apos;s Auto Service. She can help gather
                information and request an appointment, but she does not provide definitive
                mechanical diagnoses, guaranteed pricing, or confirmed appointments without
                shop confirmation. For urgent issues, call{" "}
                <a href={`tel:${PHONE_TEL}`} style={{ textDecoration: "underline" }}>{PHONE_DISPLAY}</a>.
              </div>
            </div>

            <div className="maya-shell" aria-label="Maya service advisor">
              <div className="maya-shell-head">
                <div className="title">Maya / Service Intake</div>
                <div className="status">Available online</div>
              </div>
              <MayaChat />
            </div>
          </div>
        </section>

        <section className="section-light" id="appointment">
          <div className="wrap contact-layout">
            <div className="contact-copy">
              <div className="eyebrow dark">06 / Appointment</div>
              <h2>Let’s get it<br />handled.</h2>
              <p>
                Request service online or call the shop. We’ll confirm availability and next
                steps by phone. No pressure, no guesswork.
              </p>

              <div className="contact-details">
                <div className="contact-row">
                  <div className="k">Phone</div>
                  <div className="v"><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a><br /><a href={`tel:${PHONE2_TEL}`}>{PHONE2_DISPLAY}</a></div>
                </div>
                <div className="contact-row">
                  <div className="k">Address</div>
                  <div className="v">
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                      {ADDRESS}
                    </a>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="k">Hours</div>
                  <div className="v">
                    Monday – Friday: 9:00 AM – 6:00 PM<br />
                    Saturday: 9:00 AM – 3:00 PM<br />
                    Sunday: Closed
                  </div>
                </div>
                <div className="contact-row">
                  <div className="k">Services</div>
                  <div className="v">Computer diagnosis, engine, diesel, transmission, differentials, A/C, brakes, suspension, electrical, tires, alignment, mufflers, maintenance, inspections.</div>
                </div>
                <div className="contact-row">
                  <div className="k">Offers</div>
                  <div className="v">Military discount. We match or beat competitors&apos; prices. Promotions every week. Ask about our free computer diagnostic.</div>
                </div>
              </div>

              <div className="contact-actions">
                <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>Call the Shop</a>
                <a className="btn btn-dark" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Get Directions <span className="btn-arrow" aria-hidden="true">↗</span></a>
              </div>
            </div>

            <div className="form-card">
              <h3>Request service.</h3>
              <p>
                Send the details and we’ll follow up. This form submits a request — the shop
                confirms appointments by phone.
              </p>
              <form onSubmit={submit}>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone number</label>
                    <input id="phone" name="phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="vehicle">Vehicle (year / make / model)</label>
                    <input id="vehicle" name="vehicle" placeholder="e.g. 2016 Honda Accord" value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })} />
                  </div>
                  <div className="field">
                    <label htmlFor="service">Requested service</label>
                    <select id="service" name="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                      <option>General diagnosis</option>
                      <option>Check engine light</option>
                      <option>No-start / battery</option>
                      <option>Engine repair</option>
                      <option>Transmission</option>
                      <option>Brakes / suspension</option>
                      <option>A/C & heat</option>
                      <option>Oil change / maintenance</option>
                      <option>Pre-purchase inspection</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label htmlFor="message">What’s going on?</label>
                    <textarea id="message" name="message" required placeholder="Describe the symptom, noise, warning light, or service you need." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                </div>
                <div className="form-foot">
                  <p className="form-note">
                    By submitting, you agree to be contacted about this request. Don’t include
                    sensitive personal information. For emergencies, call the shop.
                  </p>
                  <button className="btn btn-primary" type="submit" disabled={status.type === "loading"}>
                    {status.type === "loading" ? "Sending..." : <>Send Request <span className="btn-arrow" aria-hidden="true">↗</span></>}
                  </button>
                </div>
                {status.type === "ok" && <div className="form-status success" role="status">{status.msg}</div>}
                {status.type === "err" && <div className="form-status error" role="alert">{status.msg}</div>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <div className="footer-brand">Charly&apos;s <span>Auto Service</span></div>
            <div style={{ marginTop: 10, fontSize: 13, color: "#8f9295", lineHeight: 1.8 }}>
              {ADDRESS}<br />
              <a href={`tel:${PHONE_TEL}`} style={{ color: "#c9cbcd" }}>{PHONE_DISPLAY}</a>{" · "}
              <a href={`tel:${PHONE2_TEL}`} style={{ color: "#c9cbcd" }}>{PHONE2_DISPLAY}</a>
            </div>
          </div>
          <div className="footer-meta">
            <div>Mon–Fri 9:00 AM – 6:00 PM · Sat 9:00 AM – 3:00 PM · Sun Closed</div>
            <div style={{ marginTop: 8 }}>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Directions</a>
              {" · "}
              <a href="https://www.yelp.com/biz/charlys-auto-repair-service-las-vegas" target="_blank" rel="noopener noreferrer">Yelp</a>
            </div>
            <div style={{ marginTop: 8 }}>© {new Date().getFullYear()} Charly&apos;s Auto Service. Las Vegas, NV.</div>
          </div>
        </div>
      </footer>

      <div className="mobile-bar" aria-label="Quick actions">
        <a href={`tel:${PHONE_TEL}`}>Call</a>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Directions</a>
        <a href="#appointment">Book</a>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoRepair",
            name: "Charly's Auto Service",
            description:
              "Auto repair shop in Las Vegas, NV offering diagnostics, engine and transmission repair, A/C service, brakes, suspension, and maintenance.",
            telephone: PHONE_TEL,
            address: {
              "@type": "PostalAddress",
              streetAddress: "1498 N Nellis Blvd #100",
              addressLocality: "Las Vegas",
              addressRegion: "NV",
              postalCode: "89110",
              addressCountry: "US",
            },
            areaServed: "Las Vegas, NV",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "18:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "09:00",
                closes: "15:00",
              },
            ],
            url: "https://charlys-auto-services.vercel.app",
          }),
        }}
      />
    </>
  );
}
