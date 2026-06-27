import Link from "next/link";
import { clinicName, navigation, reviews } from "@/lib/clinic-data";

export const metadata = {
  title: "Reviews",
  description: "Client reviews for Mandhane Clinic in Jalna.",
};

export default function ReviewsPage() {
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

      <section className="container hero-section compact">
        <p className="eyebrow">Reviews</p>
        <h1>Client reviews</h1>
        <p className="hero-copy">
          A minimal page for the public feedback shared by clients of Mandhane Clinic.
        </p>
      </section>

      <section className="container content-section">
        <div className="review-grid full">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <p className="review-text">“{review.text}”</p>
              <p className="review-name">{review.name}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
