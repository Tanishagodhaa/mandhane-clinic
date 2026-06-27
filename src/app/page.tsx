import Link from "next/link";
import {
  clinicFacts,
  clinicName,
  contactDetails,
  navigation,
  reviews,
  services,
} from "@/lib/clinic-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mandhaneclinic.vercel.app";

const highlights = [
  "Trusted dermatologist in Jalna",
  "Minimal, modern clinic website",
  "Reviews available on a separate page",
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="container site-header">
        <div>
          <p className="eyebrow">Mandhane Clinic</p>
          <Link className="site-title" href="/">
            {clinicName}
          </Link>
        </div>
        <nav className="site-nav" aria-label="Primary">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <section className="container hero-section">
        <p className="eyebrow">Dermatology clinic in Jalna</p>
        <h1>{clinicName}</h1>
        <p className="hero-copy">
          A calm, minimal clinic website for skin, hair, and nail care in Jalna.
          Clear information, simple navigation, and patient reviews are kept in separate sections.
        </p>
        <div className="hero-points">
          {highlights.map((item) => (
            <span key={item} className="hero-point">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="container content-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Simple skin and hair care in one place</h2>
        </div>
        <div className="split-grid">
          <div className="info-card">
            <p>
              Mandhane Clinic is led by Dr. Ambarish Mandhane and focuses on practical,
              effective treatment for common dermatology concerns.
            </p>
          </div>
          <div className="info-card subdued">
            <ul>
              {clinicFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container content-section" id="services">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>Focused treatment areas</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service}>
              <span className="service-mark" aria-hidden="true" />
              <p>{service}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container content-section" id="reviews">
        <div className="section-heading">
          <p className="eyebrow">Reviews</p>
          <h2>Client feedback</h2>
        </div>
        <div className="review-grid">
          {reviews.slice(0, 3).map((review) => (
            <article className="review-card" key={review.name}>
              <p className="review-text">“{review.text}”</p>
              <p className="review-name">{review.name}</p>
            </article>
          ))}
        </div>
        <div className="section-link">
          <Link href="/reviews">View all reviews</Link>
        </div>
      </section>

      <section className="container content-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Contact us</p>
          <h2>Phone and address</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <span>Phone</span>
            <strong>{contactDetails.phone}</strong>
          </div>
          <div className="contact-card">
            <span>Address</span>
            <strong>{contactDetails.address}</strong>
          </div>
        </div>
      </section>

      <footer className="container footer-note">
        <p>Mandhane Clinic, Jalna</p>
      </footer>
    </main>
  );
}
