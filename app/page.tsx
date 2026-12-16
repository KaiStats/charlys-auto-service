"use client";

import { useState } from "react";
import MayaChat from "./components/MayaChat";

const PHONE_DISPLAY = "(702) 647-1920";
const PHONE_TEL = "+17026471920";
const ADDRESS = "1498 N Nellis Blvd #100, Las Vegas, NV 89110";
const ADDRESS_SHORT = "1498 N Nellis Blvd #100, Las Vegas";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Charly%27s+Auto+Service+1498+N+Nellis+Blvd+%23100+Las+Vegas+NV+89110";

const SERVICES = [
  {
    num: "01",
    name: "Engine & diagnostics",
    desc: "Check-engine lights, strange noises, leaks, no-starts — we’ll look into it carefully and explain what we find.",
    key: "engine",
  },
  {
    num: "02",
    name: "Transmission & drivetrain",
    desc: "Rough shifting, slipping, or leaks deserve a clear answer before they become a bigger problem.",
    key: "transmission",
  },
  {
    num: "03",
    name: "Brakes & suspension",
    desc: "Squeaks, vibration, pulling, or a rough ride — the things that keep your car safe and comfortable.",
    key: "brakes",
  },
  {
    num: "04",
    name: "Air conditioning & heating",
    desc: "In Las Vegas, A/C matters. We’ll help get your cabin comfortable again.",
    key: "ac",
  },
  {
    num: "05",
    name: "Electrical & starting",
    desc: "Batteries, starters, lights, and electrical issues that can leave you stuck at the worst time.",
    key: "electrical",
  },
  {
    num: "06",
    name: "Maintenance & inspections",
    desc: "Oil changes, routine care, tires, and pre-purchase inspections to help you avoid surprises.",
    key: "maintenance",
  },
] as const;

type ServiceKey = (typeof SERVICES)[number]["key"];

const STUDIO: Record<ServiceKey, { title: string; text: string; image: string; alt: string; note: string }> = {
  engine: {
    title: "Engine & diagnostics",
    text: "When something feels off, the answer starts with a careful look. We take time to understand what your car is doing before recommending repairs.",
    image: "/images/challenger/renders/challenger-hero.jpg",
    alt: "Vehicle front detail in a warm studio render (illustrative)",
    note: "Illustrative 3D render — not a photo of your vehicle.",
  },
  transmission: {
    title: "Transmission & drivetrain",
    text: "Transmission concerns can be stressful. We’ll walk you through what we see and help you decide on the right next step.",
    image: "/images/challenger/renders/challenger-sidewarm.jpg",
    alt: "Vehicle side profile in a warm studio render (illustrative)",
    note: "Illustrative 3D render — not a photo of your vehicle.",
  },
  brakes: {
    title: "Brakes & suspension",
    text: "Your brakes and suspension do the quiet work of keeping you safe. If something sounds or feels wrong, it’s worth having checked.",
    image: "/images/challenger/renders/challenger-detailwarm.jpg",
    alt: "Wheel and brake detail in a warm studio render (illustrative)",
    note: "Illustrative 3D render — not a photo of your vehicle.",
  },
  ac: {
    title: "Air conditioning & heating",
    text: "When the heat hits, a working A/C isn’t a luxury. We’ll diagnose the issue and explain the options clearly.",
    image: "/images/challenger/renders/challenger-hero.jpg",
    alt: "Vehicle front angle in a warm studio render (illustrative)",
    note: "Illustrative 3D render — not a photo of your vehicle.",
  },
  electrical: {
    title: "Electrical & starting",
    text: "Electrical problems can be tricky. We use practical diagnostics to track down the cause instead of guessing.",
    image: "/images/challenger/renders/challenger-sidewarm.jpg",
    alt: "Vehicle side profile in a warm studio render (illustrative)",
    note: "Illustrative 3D render — not a photo of your vehicle.",
  },
  maintenance: {
    title: "Maintenance & inspections",
    text: "Regular care keeps small issues from turning into big ones. We can also take a look before you buy a used car.",
    image: "/images/challenger/renders/challenger-rearwarm.jpg",
    alt: "Vehicle rear angle in a warm studio render (illustrative)",
    note: "Illustrative 3D render — not a photo of your vehicle.",
  },
};

export default function Home() {
  const [active, setActive] = useState<ServiceKey>("engine");
  const [mobileNav, setMobileNav] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "",
    service: "Not sure yet",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const studio = STUDIO[active];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setStatusMsg("");
    try {
      const text = `Website booking request. Name: ${form.name}. Phone: ${form.phone}. Vehicle: ${form.vehicle || "Not provided"}. Service: ${form.service}. Details: ${form.message}.`;
      let res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
      });
      let data = await res.json().catch(() => ({}));
      if (!res.ok) {
        res = await fetch("/api/request", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Request failed");
      }
      const reply =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply
          : "Thanks — we got your request. We’ll follow up by phone to confirm.";
      setStatus("ok");
      setStatusMsg(reply);
      setForm({ name: "", phone: "", vehicle: "", service: "Not sure yet", message: "" });
    } catch (err) {
      setStatus("err");
      setStatusMsg(err instanceof Error ? err.message : "Something went wrong. Please call (702) 647-1920.");
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="nav">
          <a className="brand" href="#" aria-label="Charly's Auto Service home">
            <span className="brand-name">Charly&apos;s</span>
            <span className="brand-sub">Independent Auto Service</span>
          </a>

          <button className="nav-toggle" aria-label="Open menu" aria-expanded={mobileNav} onClick={() => setMobileNav(!mobileNav)}>
            <span /><span />
          </button>

          <nav className={`nav-links ${mobileNav ? "open" : ""}`} aria-label="Primary">
            <a className="nav-link" href="#services" onClick={() => setMobileNav(false)}>Services</a>
            <a className="nav-link" href="#about" onClick={() => setMobileNav(false)}>About</a>
            <a className="nav-link" href="#visit" onClick={() => setMobileNav(false)}>Contact</a>
          </nav>

          <div className="nav-actions">
            <a className="nav-phone" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <a className="nav-cta" href="#visit">Book a visit</a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero" aria-label="Introduction">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Your neighborhood auto shop</p>
              <h1>
                <span className="line">Good people.</span>
                <span className="line"><em>Great car care.</em></span>
              </h1>
              <p className="hero-lead">
                Honest advice, thoughtful service, and the care your car deserves.
                Right here in Las Vegas.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#visit">Schedule a visit</a>
                <a className="btn btn-text" href={`tel:${PHONE_TEL}`}>Prefer to talk? {PHONE_DISPLAY} <span className="arrow" aria-hidden="true">→</span></a>
              </div>
              <div className="hero-trust" aria-label="Highlights">
                <span className="trust-item">Locally operated</span>
                <span className="trust-item">Domestic &amp; import vehicles</span>
                <span className="trust-item">Clear communication</span>
              </div>
            </div>

            <div className="hero-visual">
              <img
                src="/images/challenger/renders/challenger-hero.jpg"
                alt="A vehicle rendered in a warm, studio-style scene (illustrative visual)"
                fetchPriority="high"
                decoding="async"
              />
              <span className="visual-caption">Illustrative studio render</span>
            </div>
          </div>
        </section>

        {/* About / human */}
        <section className="about" id="about" aria-label="About Charly's">
          <div className="wrap about-grid">
            <div className="about-visual">
              <div className="about-photo">
                <img
                  src="/images/challenger/renders/challenger-sidewarm.jpg"
                  alt="Vehicle detail in warm light (illustrative visual)"
                  loading="lazy"
                  decoding="async"
                />
                <div className="photo-overlay" aria-hidden="true" />
              </div>
              <div className="about-inset">
                <img
                  src="/images/challenger/renders/challenger-detailwarm.jpg"
                  alt="Wheel and brake detail (illustrative visual)"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="about-copy">
              <p className="eyebrow">A mechanic you can feel good about</p>
              <h2>Real people.<br />Real care.</h2>
              <p>
                Car trouble shouldn&apos;t mean confusing explanations or unnecessary stress.
                At Charly&apos;s, we take the time to look carefully, tell you what we see,
                and help you decide what makes sense for your car.
              </p>
              <p>
                Whether you drive a daily commuter, a family SUV, or something you love
                working on, you deserve straight answers and work done with care.
              </p>
              <div className="about-signature">
                <div className="signature-mark" aria-hidden="true">C</div>
                <div className="signature-text">
                  <strong>Charly&apos;s Auto Service</strong>
                  <span>Independent auto repair in Las Vegas, Nevada. Photos of the team and shop can be added here when available.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="services" id="services" aria-label="Services">
          <div className="wrap">
            <div className="services-header">
              <div>
                <p className="eyebrow">What we can help with</p>
                <h2>Care for the car<br />you rely on.</h2>
              </div>
              <p>
                From routine maintenance to the problems that are hard to pin down,
                we work on domestic and import vehicles with practical, honest care.
              </p>
            </div>

            <div className="service-list">
              {SERVICES.map((s) => (
                <a className="service-row" key={s.key} href="#visit" onClick={() => setActive(s.key)}>
                  <div className="service-num">{s.num}</div>
                  <div className="service-name">{s.name}</div>
                  <div className="service-desc">{s.desc}</div>
                  <div className="service-link" aria-hidden="true">↗</div>
                </a>
              ))}
            </div>

            <div className="services-foot">
              <p>Not sure which service you need? That&apos;s okay — tell Maya what the car is doing, or give us a call.</p>
              <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>

        {/* Interactive service studio */}
        <section className="studio" id="service-studio" aria-label="Service studio">
          <div className="wrap">
            <div className="studio-header">
              <div>
                <p className="eyebrow">A closer look</p>
                <h2>Your car.<br />In good hands.</h2>
              </div>
              <p>
                Choose an area of service to see where we focus. It&apos;s a simple guide —
                when you&apos;re ready, we&apos;ll look at your actual vehicle in person.
              </p>
            </div>

            <div className="studio-layout">
              <div className="studio-visual">
                <span className="studio-visual-label">{studio.title}</span>
                <img src={studio.image} alt={studio.alt} loading="lazy" decoding="async" />
                <div className="studio-overlay" aria-hidden="true" />
                <p className="studio-visual-note">{studio.note}</p>
              </div>

              <div className="studio-panel">
                <p className="studio-panel-label">Select a service area</p>
                <div className="service-tabs" role="tablist" aria-label="Service areas">
                  {SERVICES.map((s) => (
                    <button
                      key={s.key}
                      role="tab"
                      aria-selected={active === s.key}
                      className={`service-tab ${active === s.key ? "active" : ""}`}
                      onClick={() => setActive(s.key)}
                    >
                      <span className="service-tab-num">{s.num}</span>
                      <span className="service-tab-name">{s.name}</span>
                    </button>
                  ))}
                </div>

                <div className="studio-detail" aria-live="polite">
                  <h3>{studio.title}</h3>
                  <p>{studio.text}</p>
                  <a className="btn btn-primary" href="#visit">Schedule a visit</a>
                  <p className="studio-disclosure">
                    Visual guide only. We&apos;ll confirm what your vehicle needs after an in-person inspection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="process" id="process" aria-label="How we take care of you">
          <div className="wrap">
            <div className="process-header">
              <p className="eyebrow">How we take care of you</p>
              <h2>Car care, without<br />the complications.</h2>
              <p>
                You don&apos;t need to know the technical name for what&apos;s wrong.
                Just tell us what you&apos;re noticing — we&apos;ll take it from there.
              </p>
            </div>

            <div className="process-grid">
              <div className="process-photo">
                <img
                  src="/images/challenger/renders/challenger-rearwarm.jpg"
                  alt="Vehicle in warm studio light (illustrative visual)"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="process-steps">
                <div className="process-step">
                  <div className="step-num">1</div>
                  <div className="step-body">
                    <h3>Tell us what&apos;s happening.</h3>
                    <p>Call, book online, or message Maya. A noise, a light, a smell, a feeling — whatever you&apos;ve noticed is enough to start.</p>
                  </div>
                </div>
                <div className="process-step">
                  <div className="step-num">2</div>
                  <div className="step-body">
                    <h3>We take a careful look.</h3>
                    <p>We inspect your vehicle and work to understand the real issue, not just the symptom.</p>
                  </div>
                </div>
                <div className="process-step">
                  <div className="step-num">3</div>
                  <div className="step-body">
                    <h3>We explain your options.</h3>
                    <p>Before any work moves forward, we&apos;ll walk you through what we found and what makes sense next.</p>
                  </div>
                </div>
                <div className="process-cta">
                  <a className="btn btn-primary" href="#visit">Schedule a visit</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Maya concierge */}
        <section className="concierge" id="concierge" aria-label="Service concierge">
          <div className="wrap concierge-grid">
            <div className="concierge-copy">
              <p className="eyebrow">Meet Maya</p>
              <h2>Not sure where to start?<br /><em>We&apos;re here to help.</em></h2>
              <p>
                Tell Maya what your car is doing. She&apos;ll help gather the details and get
                your service request to our team. If you&apos;d rather talk to a person, just give us a call.
              </p>
              <div className="concierge-actions">
                <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`}>Call the shop</a>
                <p className="concierge-phone">Or keep it simple — <a href="#visit">send a request below</a>.</p>
              </div>
            </div>

            <MayaChat />
          </div>
        </section>

        {/* Visit / appointment */}
        <section className="visit" id="visit" aria-label="Visit and appointment request">
          <div className="wrap visit-grid">
            <div className="visit-copy">
              <p className="eyebrow">Come see us</p>
              <h2>Right here in<br />your neighborhood.</h2>
              <p>
                Drop by, give us a call, or send a request. We&apos;ll confirm availability and next steps by phone.
              </p>

              <div className="visit-details">
                <div className="visit-row">
                  <div className="visit-k">Address</div>
                  <div className="visit-v">
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                      1498 N Nellis Blvd #100<br />Las Vegas, NV 89110
                    </a>
                  </div>
                </div>
                <div className="visit-row">
                  <div className="visit-k">Phone</div>
                  <div className="visit-v"><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></div>
                </div>
                <div className="visit-row">
                  <div className="visit-k">Hours</div>
                  <div className="visit-v">
                    Monday – Friday: 9:00 AM – 6:00 PM<br />
                    Saturday: 9:00 AM – 3:00 PM<br />
                    Sunday: Closed
                  </div>
                </div>
              </div>

              <div className="visit-actions">
                <a className="btn btn-secondary" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Get directions</a>
                <a className="btn btn-text" href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY} <span className="arrow" aria-hidden="true">→</span></a>
              </div>
            </div>

            <div className="form-card">
              <div className="form-head">
                <h3>Schedule a visit</h3>
                <p>Tell us a bit about what you need. We’ll follow up to confirm the details.</p>
              </div>

              <form onSubmit={submit} className="visit-form">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" inputMode="tel" />
                </div>
                <div className="field">
                  <label htmlFor="vehicle">Vehicle <span className="optional">(optional)</span></label>
                  <input id="vehicle" value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })} placeholder="Year, make, model" autoComplete="off" />
                </div>
                <div className="field">
                  <label htmlFor="service">What do you need help with?</label>
                  <select id="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                    <option>Not sure yet</option>
                    <option>Engine / check engine light</option>
                    <option>Transmission</option>
                    <option>Brakes / suspension</option>
                    <option>A/C or heat</option>
                    <option>Electrical / won’t start</option>
                    <option>Oil change / maintenance</option>
                    <option>Pre-purchase inspection</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="message">What’s going on?</label>
                  <textarea id="message" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="A noise, a light on the dash, something that feels off..." />
                </div>

                <button className="btn btn-primary submit-btn" type="submit" disabled={status === "loading"}>
                  {status === "loading" ? "Sending..." : "Request a visit"}
                </button>

                <p className="form-note">
                  By sending, you agree we can contact you about this request. We’ll confirm appointments by phone.
                </p>

                {statusMsg && (
                  <div className={`form-status ${status}`} role="status" aria-live="polite">
                    {statusMsg}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <div className="footer-name">Charly&apos;s Auto Service</div>
            <p>Independent auto repair, done with care.<br />Las Vegas, Nevada.</p>
          </div>
          <div className="footer-col">
            <div className="footer-label">Visit</div>
            <p>{ADDRESS}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
          <div className="footer-col">
            <div className="footer-label">Call</div>
            <p><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
            <p className="footer-small">Mon–Fri 9AM–6PM<br />Sat 9AM–3PM<br />Sun Closed</p>
          </div>
          <div className="footer-col">
            <div className="footer-label">Services</div>
            <p className="footer-small">Diagnostics, engine, transmission, brakes, suspension, A/C, electrical, maintenance, inspections.</p>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 Charly&apos;s Auto Service. All rights reserved.</span>
          <span>1498 N Nellis Blvd #100, Las Vegas, NV 89110</span>
        </div>
      </footer>

      <div className="mobile-bar" aria-label="Quick actions">
        <a className="mobile-bar-call" href={`tel:${PHONE_TEL}`}>Call shop</a>
        <a className="mobile-bar-book" href="#visit">Book a visit</a>
      </div>
    </>
  );
}
