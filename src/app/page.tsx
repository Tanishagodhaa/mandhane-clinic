const services = [
  "Acne and acne scar treatment",
  "Hair loss, dandruff, and scalp care",
  "Psoriasis and eczema management",
  "Fungal skin infection care",
  "Vitiligo and pigmentation support",
  "Warts, corns, and lichen planus treatment",
];

const reasons = [
  "Led by Dr. Ambarish Mandhane, MBBS, DDV",
  "Trusted public rating of 4.8/5 from 121 ratings",
  "Consultation in English, Hindi, and Marathi",
  "Convenient Jalna location with appointment support",
];

const hours = [
  ["Monday", "11:00 AM - 8:00 PM"],
  ["Tuesday", "11:00 AM - 8:00 PM"],
  ["Wednesday", "11:00 AM - 8:00 PM"],
  ["Thursday", "11:00 AM - 8:00 PM"],
  ["Friday", "11:00 AM - 8:00 PM"],
  ["Saturday", "11:00 AM - 8:00 PM"],
  ["Sunday", "Closed"],
] as const;

const faqs = [
  {
    question: "What conditions does Mandhane Clinic treat?",
    answer:
      "The clinic handles acne, acne scars, hair loss, dandruff, psoriasis, eczema, fungal infections, vitiligo, melasma, warts, corns, and related skin and hair concerns.",
  },
  {
    question: "Who is the doctor at the clinic?",
    answer:
      "Mandhane Clinic is led by Dr. Ambarish Mandhane, who holds MBBS and DDV qualifications and consults in English, Hindi, and Marathi.",
  },
  {
    question: "What are the clinic timings?",
    answer:
      "Public listings show appointments from Monday through Saturday, generally 11:00 AM to 8:00 PM, with Sunday closed.",
  },
  {
    question: "How can patients reach the clinic?",
    answer:
      "The clinic is located opposite Santoshwadi, near Chhabda Hospital, Modikhana, Jalna, Maharashtra 431203. Call 087660 44371 for assistance.",
  },
];

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mandhaneclinic.vercel.app";

export default function HomePage() {
  return (
    <main className="site-shell">
      <section className="container" style={{ paddingTop: 24, paddingBottom: 20 }}>
        <div className="card panel" style={{ borderRadius: 28 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div className="kicker">Dermatology and hair care in Jalna</div>
              <h1
                className="serif"
                style={{ margin: "10px 0 6px", fontSize: "clamp(2.4rem, 5vw, 4.9rem)", lineHeight: 0.92 }}
              >
                Mandhane Clinic
              </h1>
              <p className="muted" style={{ margin: 0, maxWidth: 720, fontSize: "1.05rem" }}>
                Best dermatologist in Jalna for skin, hair, and nail care with a calm, patient-first experience.
              </p>
            </div>
            <div className="pill">
              <strong>4.8</strong>
              <span className="muted">Dermatologist • Public rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <div className="hero-grid">
          <div className="card panel" style={{ position: "relative", overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 20% 20%, rgba(42,140,140,0.16), transparent 28%), radial-gradient(circle at 80% 10%, rgba(215,166,74,0.18), transparent 25%)",
              }}
            />
            <div style={{ position: "relative" }}>
              <div className="pill" style={{ marginBottom: 16 }}>
                Opp. Santoshwadi, near Chhabda Hospital, Modikhana, Jalna
              </div>
              <h2 className="serif" style={{ margin: 0, fontSize: "clamp(2rem, 4vw, 3.7rem)", lineHeight: 0.98 }}>
                Elegant dermatology care for skin confidence, hair health, and lasting results.
              </h2>
              <p className="muted" style={{ fontSize: "1.02rem", lineHeight: 1.75, marginTop: 16, maxWidth: 680 }}>
                Mandhane Clinic focuses on medical dermatology and hair-related treatments in Jalna, with a clear path from diagnosis to treatment and follow-up.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                <a className="btn btn-primary" href="tel:+918766044371">
                  Call 087660 44371
                </a>
                <a
                  className="btn btn-secondary"
                  href="https://www.google.com/maps/dir/?api=1&destination=Mandhane+Clinic+-+Best+Dermatologist+in+Jalna+%7C+Best+Skin+Clinic+in+Jalna+%7C+Best+Hair+Transplant+in+Jalna%2C+Opp+Santoshwadi%2C+near+Chhabda+Hospital%2C+modikhana%2C+Jalna%2C+Maharashtra+431203%2C+India"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions
                </a>
              </div>
              <div className="grid-3" style={{ marginTop: 28 }}>
                <div className="stat">
                  <strong>11 AM - 8 PM</strong>
                  <span className="muted">Monday to Saturday</span>
                </div>
                <div className="stat">
                  <strong>English, Hindi, Marathi</strong>
                  <span className="muted">Comfortable communication</span>
                </div>
                <div className="stat">
                  <strong>Hair transplant focus</strong>
                  <span className="muted">Consultation and guidance</span>
                </div>
              </div>
            </div>
          </div>

          <aside className="card panel" style={{ display: "grid", gap: 18 }}>
            <div>
              <div className="kicker">Doctor profile</div>
              <h3 className="serif" style={{ margin: "8px 0 10px", fontSize: "2rem" }}>Dr. Ambarish Mandhane</h3>
              <p className="muted" style={{ lineHeight: 1.75, margin: 0 }}>
                MBBS, DDV, registered with the Maharashtra Medical Council, with experience including Deenanath Mangeshkar Hospital, Pune, and Alok Clinic, Panvel.
              </p>
            </div>
            <div className="card" style={{ padding: 18, borderRadius: 22, background: "rgba(255,255,255,0.86)" }}>
              <div className="kicker">Best for</div>
              <ul className="list" style={{ marginTop: 12 }}>
                {services.slice(0, 4).map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
            <div className="card" style={{ padding: 18, borderRadius: 22, background: "rgba(255,255,255,0.86)" }}>
              <div className="kicker">Quick facts</div>
              <ul className="list" style={{ marginTop: 12 }}>
                {reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 12, paddingBottom: 24 }}>
        <div className="grid-2">
          <div className="card panel">
            <div className="kicker">Services</div>
            <h2 className="serif" style={{ margin: "8px 0 16px", fontSize: "2.5rem" }}>Focused skin and hair treatments</h2>
            <div className="grid-2">
              {services.map((service) => (
                <div key={service} className="card" style={{ padding: 18, borderRadius: 20, background: "rgba(255,255,255,0.84)" }}>
                  {service}
                </div>
              ))}
            </div>
          </div>

          <div className="card panel">
            <div className="kicker">Visit details</div>
            <h2 className="serif" style={{ margin: "8px 0 16px", fontSize: "2.5rem" }}>Easy to reach, easy to book</h2>
            <div style={{ display: "grid", gap: 12 }}>
              <div className="pill" style={{ justifyContent: "space-between" }}>
                <span>Address</span>
                <span className="muted" style={{ textAlign: "right" }}>Opp. Santoshwadi, near Chhabda Hospital, Modikhana, Jalna</span>
              </div>
              <div className="pill" style={{ justifyContent: "space-between" }}>
                <span>Phone</span>
                <a href="tel:+918766044371">087660 44371</a>
              </div>
              <div className="pill" style={{ justifyContent: "space-between" }}>
                <span>Payments</span>
                <span className="muted">Cash and UPI</span>
              </div>
              <div className="pill" style={{ justifyContent: "space-between" }}>
                <span>Appointment mode</span>
                <span className="muted">Appointment booking available</span>
              </div>
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="tel:+918766044371">
                Book by Call
              </a>
              <a className="btn btn-secondary" href="#faq">
                View FAQs
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 12, paddingBottom: 24 }}>
        <div className="grid-2">
          <div className="card panel">
            <div className="kicker">Why patients choose us</div>
            <h2 className="serif" style={{ margin: "8px 0 16px", fontSize: "2.4rem" }}>Clear treatment, calm environment, strong local trust</h2>
            <ul className="list">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
          <div className="card panel">
            <div className="kicker">Clinic hours</div>
            <h2 className="serif" style={{ margin: "8px 0 16px", fontSize: "2.4rem" }}>Monday to Saturday, 11 AM to 8 PM</h2>
            <div style={{ display: "grid", gap: 10 }}>
              {hours.map(([day, time]) => (
                <div key={day} className="pill" style={{ justifyContent: "space-between" }}>
                  <span>{day}</span>
                  <span className="muted">{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 12, paddingBottom: 24 }}>
        <div className="card panel faq" id="faq">
          <div className="kicker">Frequently asked questions</div>
          <h2 className="serif" style={{ margin: "8px 0 8px", fontSize: "2.5rem" }}>What people want to know before visiting</h2>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p className="muted" style={{ lineHeight: 1.75, marginBottom: 0 }}>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingTop: 12, paddingBottom: 36 }}>
        <div
          className="card panel"
          style={{ background: "linear-gradient(135deg, rgba(31,111,115,0.95) 0%, rgba(16,34,38,0.95) 100%)", color: "#f8f1e6" }}
        >
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <div className="kicker" style={{ color: "#d7a64a" }}>Ready to visit?</div>
              <h2 className="serif" style={{ margin: "8px 0 10px", fontSize: "clamp(2rem, 4vw, 3.4rem)", lineHeight: 1 }}>
                Book a consultation with Mandhane Clinic.
              </h2>
              <p style={{ margin: 0, lineHeight: 1.75, maxWidth: 640, color: "rgba(248,241,230,0.88)" }}>
                For skin, hair, pigmentation, or hair transplant guidance, call the clinic or open directions to the Jalna location.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "flex-start", justifySelf: "end" }}>
              <a className="btn" style={{ background: "#f8f1e6", color: "#102226" }} href="tel:+918766044371">
                Call Now
              </a>
              <a className="btn" style={{ background: "transparent", color: "#f8f1e6", borderColor: "rgba(248,241,230,0.28)" }} href="https://www.google.com/maps/dir/?api=1&destination=Mandhane+Clinic+-+Best+Dermatologist+in+Jalna+%7C+Best+Skin+Clinic+in+Jalna+%7C+Best+Hair+Transplant+in+Jalna%2C+Opp+Santoshwadi%2C+near+Chhabda+Hospital%2C+modikhana%2C+Jalna%2C+Maharashtra+431203%2C+India" target="_blank" rel="noreferrer">
                Open Map
              </a>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            url: siteUrl,
            name: "Mandhane Clinic",
            alternateName: "Best Dermatologist in Jalna",
            description:
              "Dermatology, hair, and skin treatment clinic in Jalna led by Dr. Ambarish Mandhane.",
            telephone: "+91 87660 44371",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Opp Santoshwadi, near Chhabda Hospital, Modikhana",
              addressLocality: "Jalna",
              addressRegion: "Maharashtra",
              postalCode: "431203",
              addressCountry: "IN",
            },
            openingHoursSpecification: hours.map(([day, time]) => ({
              "@type": "OpeningHoursSpecification",
              dayOfWeek: `https://schema.org/${day}`,
              opens: time === "Closed" ? undefined : "11:00",
              closes: time === "Closed" ? undefined : "20:00",
            })),
            physician: {
              "@type": "Physician",
              name: "Dr. Ambarish Mandhane",
              medicalSpecialty: "Dermatology",
              hasCredential: ["MBBS", "DDV"],
            },
          }),
        }}
      />
    </main>
  );
}
