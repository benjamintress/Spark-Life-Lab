import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import "./newsletter-confirmed.css";

// ─── Life in Full — newsletter confirmation page (hidden) ────────────────────
// Where Kit sends new subscribers after they click the double opt-in button in
// the confirmation email, replacing Kit's generic "Subscription confirmed!"
// page. Kit runs the whole double opt-in; this page holds no form and no
// subscription logic.
//
// Evergreen: names no edition or date. Deliberately hidden: not in the header,
// footer or sitemap.xml, and noindex/nofollow. It stays directly reachable by
// URL so Kit's redirect resolves. Reuses the calm single-column styles of the
// Identity Lab waitlist and worksheet download confirmation pages.

export const metadata: Metadata = pageMetadata({
  title: "Welcome to Life in Full",
  description:
    "Your subscription to Life in Full, the monthly SparkLifeLab newsletter, is confirmed.",
  path: "/newsletter-confirmed/",
  noindex: true,
});

const NEWSLETTER_URL = "https://sparklifelab.kit.com";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NewsletterConfirmedPage() {
  return (
    <main className="waitlist-confirmed-page newsletter-confirmed-page">
      <section className="waitlist-confirmed-section">
        <div className="waitlist-confirmed-inner">

          {/* The genuine SparkLifeLab spark (brand asset), coloured via CSS mask. */}
          <span className="newsletter-confirmed-mark" aria-hidden="true">
            <span className="newsletter-confirmed-spark" />
          </span>

          <p className="eyebrow">The SparkLifeLab Newsletter</p>
          <h1 className="waitlist-confirmed-title">Welcome to Life in&nbsp;Full!</h1>

          <p className="newsletter-confirmed-status">
            <svg
              className="newsletter-confirmed-check"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="12" cy="12" r="10.5" />
              <path d="M7.5 12.4l3 3 6-6.4" />
            </svg>
            <span>Your subscription is confirmed.</span>
          </p>

          <p className="waitlist-confirmed-copy">
            We’re delighted to have you with us. Once a month, we’ll share fresh perspectives,
            practical reflections, and inspiring discoveries for a more fulfilling life.
          </p>
          <p className="waitlist-confirmed-copy">
            While you wait for our next edition, why not explore what we’ve shared so far?
          </p>

          <p className="waitlist-confirmed-cta newsletter-confirmed-cta">
            <a
              className="button button-primary"
              href={NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore our newsletter (opens in a new tab)"
            >
              Explore our newsletter
            </a>
          </p>

          <div className="newsletter-confirmed-signoff">
            <p className="newsletter-confirmed-names">Bärbel, Gunther, and Scott</p>
            <p className="newsletter-confirmed-role">Co-founders of SparkLifeLab</p>
          </div>

          <p className="newsletter-confirmed-back">
            <Link className="button-text" href="/">
              Back to SparkLifeLab
            </Link>
          </p>

        </div>
      </section>
    </main>
  );
}
