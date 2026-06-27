const services = [
  "Acne and acne scars",
  "Hair loss and dandruff",
  "Psoriasis",
  "Eczema",
  "Fungal skin infections",
  "Vitiligo and pigmentation disorders",
  "Melasma",
  "Warts, corns, and lichen planus",
];

const highlights = [
  { value: "4.8/5", label: "patient rating" },
  { value: "121", label: "public ratings" },
  { value: "Mon-Sat", label: "clinic days" },
  { value: "English, Hindi, Marathi", label: "consultation languages" },
];

const visitDetails = [
  {
    title: "Address",
    value:
      "Opp. Santoshwadi, near Chhabda Hospital, Modikhana, Jalna, Maharashtra 431203, India",
  },
  {
    title: "Phone",
    value: "087660 44371",
    href: "tel:+918766044371",
  },
  {
    title: "Hours",
    value: "Monday to Saturday, 11:00 AM to 8:00 PM",
  },
  {
    title: "Payments",
    value: "Cash and UPI",
  },
];

const faqs = [
  {
    question: "What conditions does Mandhane Clinic treat?",
    answer:
      "The clinic focuses on acne, acne scars, hair loss, dandruff, psoriasis, eczema, fungal infections, vitiligo, melasma, and other common skin and hair concerns.",
  },
  {
    question: "Who leads the clinic?",
    answer:
      "Mandhane Clinic is associated with Dr. Ambarish Mandhane, who holds MBBS and DDV qualifications and consults in English, Hindi, and Marathi.",
  },
  {
    question: "When is the clinic open?",
    answer:
      "Public listings show availability from Monday through Saturday, generally between 11:00 AM and 8:00 PM. The clinic is closed on Sundays.",
  },
];

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Mandhane+Clinic+-+Best+Dermatologist+in+Jalna+%7C+Best+Skin+Clinic+in+Jalna+%7C+Best+Hair+Transplant+in+Jalna%2C+Opp+Santoshwadi%2C+near+Chhabda+Hospital%2C+modikhana%2C+Jalna%2C+Maharashtra+431203%2C+India";
const phoneHref = "tel:+918766044371";

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Mandhane Clinic",
    description:
      "Dermatology, skin care, hair loss treatment, and hair transplant consultation in Jalna, Maharashtra.",
    url: siteUrl,
    telephone: "+91 87660 44371",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Opp Santoshwadi, near Chhabda Hospital, Modikhana",
      addressLocality: "Jalna",
      addressRegion: "Maharashtra",
      postalCode: "431203",
      addressCountry: "IN",
    },
    medicalSpecialty: ["Dermatology", "Hair Restoration"],
    openingHours: ["Mo-Sa 11:00-20:00"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "121",
    },
    image: `${siteUrl}/icon.svg`,
  };

  return (
    <main className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="topbar">
        <div>
          <p className="eyebrow">Mandhane Clinic</p>
          <p className="topbar-copy">Best Dermatologist in Jalna</p>
        </div>
        <nav className="topbar-nav" aria-label="Primary">
          <a href="#services">Services</a>
          <a href="#doctor">Doctor</a>
          <a href="#visit">Visit</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="pill">4.8 rating • Dermatologist</span>
          <h1>
            Modern skin and hair care, with trusted dermatology expertise in
            Jalna.
          </h1>
          <p className="lead">
            Mandhane Clinic provides expert diagnosis and treatment for acne,
            pigmentation, hair loss, dandruff, psoriasis, eczema, fungal skin
            infections, vitiligo, and hair restoration consultations.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href={phoneHref}>
              Call Now
            </a>
            <a className="button button-secondary" href={directionsUrl} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>

          <div className="hero-metrics" aria-label="Clinic highlights">
            {highlights.map((item) => (
              <div key={item.label} className="metric-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-panel" aria-label="Clinic summary">
          <div className="summary-card">
            <p className="summary-label">Open today</p>
            <p className="summary-value">Until 8:00 PM</p>
            <p className="summary-note">Monday to Saturday appointments</p>
          </div>
          <div className="summary-card accent">
            <p className="summary-label">Clinic focus</p>
            <p className="summary-value">Skin, hair, nails</p>
            <p className="summary-note">Medical dermatology and hair care</p>
          </div>
        </aside>
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>Focused treatment for common skin and hair concerns</h2>
          <p>
            The clinic handles everyday dermatology needs with a calm, precise,
            and consultation-first approach.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service}>
              <span className="service-mark" aria-hidden="true" />
              <p>{service}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split" id="doctor">
        <div className="section-heading narrow">
          <p className="eyebrow">Medical team</p>
          <h2>Led by Dr. Ambarish Mandhane</h2>
          <p>
            Dr. Ambarish Mandhane holds MBBS and DDV qualifications, is
            registered with the Maharashtra Medical Council, and has experience
            that includes Deenanath Mangeshkar Hospital, Pune, and Alok Clinic,
            Panvel.
          </p>
        </div>

        <div className="profile-card">
          <div className="profile-header">
            <div>
              <p className="profile-name">Dr. Ambarish Mandhane</p>
              <p className="profile-meta">MBBS, DDV</p>
            </div>
            <span className="pill subtle">Dermatology • Hair restoration</span>
          </div>
          <ul className="profile-list">
            <li>Consults in English, Hindi, and Marathi</li>
            <li>Supports acne, pigmentation, and hair-loss consultations</li>
            <li>Offers treatment planning based on clinic assessment</li>
          </ul>
        </div>
      </section>

      <section className="section" id="visit">
        <div className="section-heading">
          <p className="eyebrow">Visit</p>
          <h2>Easy to reach, easy to contact</h2>
          <p>
            The clinic is open Monday through Saturday, accepts cash and UPI,
            and is located near Chhabda Hospital in Modikhana, Jalna.
          </p>
        </div>

        <div className="visit-grid">
          {visitDetails.map((item) => (
            <article className="visit-card" key={item.title}>
              <p className="visit-title">{item.title}</p>
              {item.href ? (
                <a className="visit-value" href={item.href}>
                  {item.value}
                </a>
              ) : (
                <p className="visit-value">{item.value}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-heading narrow">
          <p className="eyebrow">FAQ</p>
          <h2>Helpful details for new patients</h2>
        </div>

        <div className="faq-grid">
          {faqs.map((faq) => (
            <article className="faq-card" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <p className="eyebrow">Book a visit</p>
          <h2>Need expert skin or hair care in Jalna?</h2>
          <p>
            Call Mandhane Clinic or open the directions link to plan your visit.
          </p>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href={phoneHref}>
            Call 087660 44371
          </a>
          <a className="button button-secondary" href={directionsUrl} target="_blank" rel="noreferrer">
            Navigate to Clinic
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>Mandhane Clinic, Jalna • Dermatology, skin care, hair care, and hair transplant consultation.</p>
      </footer>
    </main>
  );
}
