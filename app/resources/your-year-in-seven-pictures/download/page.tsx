import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { WORKSHEET_PDF } from "@/lib/year-in-seven-pictures";

// ─── Your Year in Seven Pictures — download page ─────────────────────────────
// Where Kit sends readers after they confirm their email. Hidden: noindex, not in the sitemap or navigation, and the
// PDF itself is served with an X-Robots-Tag: noindex header (next.config.ts). No automatic download and no timed
// redirect. The button opens the PDF in a new tab (served inline, see next.config.ts), so readers can view, save or
// print it with their browser's own controls, and this page stays open with its homepage link. Reuses the calm single-column styles of
// the waitlist-confirmed and Identity Lab overview pages.

export const metadata: Metadata = pageMetadata({
  title: "Your Worksheet Is Ready",
  description: "Download the Your Year in Seven Pictures worksheet (PDF).",
  path: "/resources/your-year-in-seven-pictures/download/",
  noindex: true,
});

export default function YearInSevenPicturesDownloadPage() {
  return (
    <main className="waitlist-confirmed-page">
      <section className="waitlist-confirmed-section">
        <div className="waitlist-confirmed-inner">
          <p className="eyebrow">Your Year in Seven Pictures</p>
          <h1 className="waitlist-confirmed-title">Your worksheet is ready</h1>

          <p className="waitlist-confirmed-copy">
            Download the PDF and give yourself a few quiet minutes to look back on your year.
          </p>

          <p className="waitlist-confirmed-cta">
            <a
              className="button button-primary"
              href={WORKSHEET_PDF.href}
              target="_blank"
              rel="noopener"
              aria-label="Open the worksheet (PDF, opens in a new tab)"
            >
              Open the worksheet (PDF)
            </a>
          </p>

          <p className="waitlist-confirmed-transition">
            <Link className="button-text" href="/">
              Continue to the SparkLifeLab homepage →
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
