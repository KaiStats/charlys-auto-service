import MayaChat from "./components/MayaChat";

const PHONE_DISPLAY = "(702) 647-1920";
const PHONE_TEL = "+17026471920";
const EMAIL = "";
const ADDRESS = "1498 N Nellis Blvd #100, Las Vegas, NV 89110";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Charly%27s+Auto+Service+1498+N+Nellis+Blvd+%23100+Las+Vegas+NV+89110";

const serviceGroups = [
  {
    title: "Diagnostics",
    items: [
      "Auto general diagnosis",
      "Auto no-start diagnosis",
      "Auto noise diagnosis",
      "Auto vibration diagnosis",
      "Check engine light",
      "Engine oil light diagnosis",
      "Tire Pressure Monitoring System (TPMS) diagnosis",
    ],
  },
  {
    title: "Repairs",
    items: [
      "Auto engine repair",
      "Auto transmission repair",
      "Transmission leak inspection",
      "Auto steering & suspension repair",
      "Auto exhaust repair",
      "Auto HVAC (A/C & heat) repair",
      "Auto light repair",
    ],
  },
  {
    title: "Maintenance & Inspection",
    items: [
      "Oil changes",
      "Routine automotive maintenance",
      "Auto pre-purchase inspection",
    ],
  },
];

const jobDiagrams = [
  {
    src: "/images/general-mechanic.svg",
    title: "General Mechanic",
    desc: "Domestic & import • complete auto repair",
  },
  {
    src: "/images/engine-repair.svg",
    title: "Engine Repair",
    desc: "Engine diagnostics, performance, leaks & overheating",
  },
  {
    src: "/images/transmission.svg",
    title: "Transmission Service",
    desc: "Transmission repair, shifting issues & leak inspection",
  },
  {
    src: "/images/brakes-suspension.svg",
    title: "Brakes & Suspension",
    desc: "Steering, suspension, vibration & noise diagnosis",
  },
  {
    src: "/images/ac-hvac.svg",
    title: "A/C & HVAC",
    desc: "Auto HVAC repair, cold-air and heating diagnosis",
  },
  {
    src: "/images/electrical-diagnostics.svg",
    title: "Electrical & Diagnostics",
    desc: "Check engine light, no-start, lights & scanning",
  },
  {
    src: "/images/tires-alignment.svg",
    title: "Tires, Rims & Alignment",
    desc: "New tires & rims, wheel alignment, TPMS diagnosis",
  },
  {
    src: "/images/maintenance-oil-change.svg",
    title: "Oil Change & Maintenance",
    desc: "Oil changes, fluids, filters & routine maintenance",
  },
  {
    src: "/images/exhaust-repair.svg",
    title: "Exhaust Repair",
    desc: "Muffler, catalytic converter, leaks & exhaust noise",
  },
  {
    src: "/images/pre-purchase-inspection.svg",
    title: "Pre-Purchase Inspection",
    desc: "Full vehicle check before you buy a used car",
  },
];

export default function Home() {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <span style={{ color: "#55657d" }}> · </span>
            <span>{ADDRESS}</span>
          </div>
          <div>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Get Directions
            </a>
            {" · "}
            <a href="#contact">Book Appointment</a>
          </div>
        </div>
      </div>

      <header>
        <div className="wrap nav">
          <a className="brand" href="#">
            Charly&apos;s <span>Auto Service</span>
          </a>
          <nav className="navlinks" aria-label="Primary">
            <a className="hide-m" href="#services">
              Services
            </a>
            <a className="hide-m" href="#why">
              Why Us
            </a>
            <a className="hide-m" href="#reviews">
              Reviews
            </a>
            <a className="hide-m" href="#contact">
              Contact
            </a>
            <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>
              Call Now
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="kicker">Las Vegas, Nevada</div>
            <h1>
              Honest auto repair,
              <br />
              <em>from diagnosis to done.</em>
            </h1>
            <p className="lead">
              Charly&apos;s Auto Services handles everything from check engine lights and
              no-start issues to engine, transmission, and A/C repairs. Clear answers,
              solid work — so you can get back on the road safely.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>
                Call {PHONE_DISPLAY}
              </a>
              <a className="btn btn-outline" href="#contact">
                Book Appointment
              </a>
              <a className="btn btn-outline" href="#services">
                View Services
              </a>
            </div>
            <div className="trust">
              <div>
                <b>Hours</b> Mon–Fri 9AM–6PM · Sat 9AM–3PM
              </div>
              <div>
                <b>Location</b> 1498 N Nellis Blvd #100
              </div>
              <div>
                <b>Services</b> Diagnostics, repairs &amp; maintenance
              </div>
              <div>
                <b>Book fast</b> Chat with Maya 24/7
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="section-kicker">What we do</div>
            <h2>Auto repair services</h2>
            <p className="sub">
              Not sure what&apos;s wrong? Start with a diagnosis. We&apos;ll find the real
              issue before recommending repairs.
            </p>
            <div className="grid3">
              {serviceGroups.map((group) => (
                <div className="card" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 42 }}>
              <div className="section-kicker">Service diagrams</div>
              <h3 style={{ fontSize: 28, margin: "6px 0 8px", color: "#f8fafc" }}>
                Automotive jobs we handle
              </h3>
              <p className="sub" style={{ marginBottom: 18 }}>
                General mechanic for domestic &amp; import vehicles — complete auto repair,
                new tires &amp; rims, and wheel alignment.
              </p>
              <div className="job-diagrams">
                {jobDiagrams.map((job) => (
                  <figure className="job-card" key={job.src}>
                    <img src={job.src} alt={`${job.title} diagram`} loading="lazy" />
                    <figcaption>
                      <strong>{job.title}</strong>
                      <span>{job.desc}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="section-kicker">The Charly&apos;s difference</div>
            <h2>Straightforward service</h2>
            <p className="sub">The way auto repair should be.</p>
            <div className="badges">
              <div className="badge">
                <div className="icon">🔎</div>
                <h3>Diagnosis first</h3>
                <p>We find the real problem before recommending repairs.</p>
              </div>
              <div className="badge">
                <div className="icon">🛠️</div>
                <h3>Full-service repair</h3>
                <p>From oil changes to engines, transmissions, and A/C.</p>
              </div>
              <div className="badge">
                <div className="icon">📍</div>
                <h3>Local Las Vegas shop</h3>
                <p>Proudly serving drivers across Las Vegas, NV.</p>
              </div>
              <div className="badge">
                <div className="icon">💬</div>
                <h3>Easy booking</h3>
                <p>Call us or book in minutes with Maya, our intake assistant.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="why">
          <div className="wrap grid2">
            <div>
              <div className="section-kicker">Why Charly&apos;s</div>
              <h2>A shop you can trust</h2>
              <p className="sub">
                Auto trouble is stressful enough. We keep the process simple: diagnose it,
                explain it, fix it right.
              </p>
              <ul className="checklist">
                <li>
                  <strong>Clear communication.</strong> You&apos;ll know what&apos;s wrong and
                  what it takes to fix it.
                </li>
                <li>
                  <strong>Wide range of work.</strong> Diagnostics, routine maintenance,
                  and major repairs under one roof.
                </li>
                <li>
                  <strong>Pre-purchase inspections.</strong> Buying a used car? Get it
                  checked before you sign.
                </li>
                <li>
                  <strong>Convenient scheduling.</strong> Book by phone or chat with Maya
                  anytime to get on the schedule.
                </li>
              </ul>
            </div>
            <div className="photo" aria-label="Charly's Auto Service">
              <div className="photo-inner">
                <div className="ph-icon">🚗</div>
                <p>
                  <strong style={{ color: "#f8fafc" }}>Charly&apos;s Auto Service</strong>
                  <br />
                  <span style={{ color: "#9fb0c7" }}>
                    Trusted local auto repair in Las Vegas, NV.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="wrap">
            <div className="section-kicker">Reviews</div>
            <h2>Trusted by Las Vegas drivers</h2>
            <p className="sub">Real feedback matters. Here&apos;s where we stand today.</p>
            <div className="card review-card">
              <div className="stars" aria-label="3 out of 5 stars">
                ★★★☆☆
              </div>
              <div className="review-meta">
                <strong style={{ color: "#f8fafc" }}>3.0</strong> (2 reviews) on Yelp
              </div>
              <p className="review-note">
                We&apos;re a local shop focused on earning trust one repair at a time. If
                we&apos;ve worked on your vehicle, we&apos;d appreciate your honest review.
              </p>
              <div className="cta" style={{ marginBottom: 0 }}>
                <a
                  className="btn btn-outline"
                  href="https://www.yelp.com/biz/charlys-auto-repair-service-las-vegas"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See us on Yelp
                </a>
                <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>
                  Call the Shop
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap contact-grid">
            <div>
              <div className="section-kicker">Contact</div>
              <h2>Visit or call</h2>
              <p className="sub">
                Ready to get your car checked out? Call, get directions, or book with
                Maya.
              </p>

              <div className="label">Phone</div>
              <div className="value">
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              </div>

              <div className="label">Rating</div>
              <div className="value" style={{ fontSize: 18 }}>
                3.0 ★ <span style={{ color: "#9fb0c7", fontWeight: 500 }}>(2 reviews)</span>
              </div>

              <div className="label">Address</div>
              <div className="value" style={{ fontSize: 20 }}>{ADDRESS}</div>
              <div className="hours-note">Serving Las Vegas and surrounding areas.</div>

              <div className="label">Hours</div>
              <div className="value" style={{ fontSize: 20, lineHeight: 1.7 }}>
                Mon–Fri: 9:00 AM – 6:00 PM<br />
                Sat: 9:00 AM – 3:00 PM<br />
                Sun: Closed
              </div>
              <div className="hours-note">Call to confirm same-day availability.</div>

              <div className="cta" style={{ marginTop: 24, marginBottom: 0 }}>
                <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>
                  Call Now
                </a>
                <a className="btn btn-outline" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </div>
            </div>

            <div className="map">
              <div>
                <div style={{ fontSize: 36, marginBottom: 10 }}>📍</div>
                <p style={{ margin: 0, maxWidth: 340 }}>
                  <strong style={{ color: "#f8fafc" }}>Charly&apos;s Auto Service</strong>
                  <br />
                  <span style={{ color: "#9fb0c7" }}>
                    1498 N Nellis Blvd #100<br />Las Vegas, NV 89110
                  </span>
                </p>
                <p style={{ marginTop: 18 }}>
                  <a className="btn btn-outline" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                    Open in Google Maps
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-row">
          <div>© {new Date().getFullYear()} Charly&apos;s Auto Service · 1498 N Nellis Blvd #100, Las Vegas, NV 89110</div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </footer>

      <div className="mobilebar" aria-label="Quick actions">
        <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>
          Call
        </a>
        <a className="btn btn-outline" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          Directions
        </a>
      </div>

      <MayaChat />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoRepair",
            name: "Charly's Auto Service",
            description:
              "Auto repair shop in Las Vegas, NV offering diagnostics, engine and transmission repair, A/C service, oil changes, and maintenance.",
            telephone: PHONE_TEL,
            address: {
              "@type": "PostalAddress",
              streetAddress: "1498 N Nellis Blvd #100",
              addressLocality: "Las Vegas",
              addressRegion: "NV",
              postalCode: "89110",
              addressCountry: "US",
            },
            geo: {
              "@type": "GeoCoordinates",
              addressCountry: "US",
            },
            areaServed: "Las Vegas, NV",
            openingHoursSpecification: [
              { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
              { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "15:00" }
            ],
            aggregateRating: { "@type": "AggregateRating", ratingValue: "3.0", reviewCount: "2" },
            priceRange: "$$",
          }),
        }}
      />
    </>
  );
}
