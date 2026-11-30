import type { Metadata } from "next";
import { OverviewAutoDownload } from "@/components/identity-lab-v2/overview-auto-download";
import { OVERVIEW_PDF } from "@/lib/identity-lab-overview";
import { pageMetadata } from "@/lib/seo";

// ─── Identity Lab overview download page ─────────────────────────────────────
// Shareable direct-download link: https://sparklifelab.com/identity-lab/overview/
// Opening it starts the two-page PDF download (flyer Version C) and counts as a page view of this path in Vercel
// Web Analytics — the same path the Section 5 button on /identity-lab/ reports on click, so this one entry in
// Analytics → Pages is the download count. Hidden like the waitlist pages: noindex, not in the sitemap or
// navigation. Reuses the calm single-column waitlist-confirmed styles.

export const metadata: Metadata = pageMetadata({
  title: "Identity Lab Overview (PDF)",
  description: "Download the two-page overview of the SparkLifeLab Identity Lab.",
  path: "/identity-lab/overview/",
  noindex: true,
});

export default function IdentityLabOverviewPage() {
  return (
    <main className="waitlist-confirmed-page">
      <OverviewAutoDownload />
      <section className="waitlist-confirmed-section">
        <div className="waitlist-confirmed-inner">
          <p className="eyebrow">IDENTITY LAB</p>
          <h1 className="waitlist-confirmed-title">The Identity Lab on two pages</h1>

          <p className="waitlist-confirmed-copy">Your download should start in a moment.</p>
          <p className="waitlist-confirmed-copy">If it doesn’t, you can download the PDF here.</p>

          <p className="waitlist-confirmed-cta">
            <a className="button button-primary" href={OVERVIEW_PDF.href} download={OVERVIEW_PDF.fileName}>
              Download PDF · {OVERVIEW_PDF.size}
            </a>
          </p>

          <p className="waitlist-confirmed-transition">
            <a className="button-text" href="/identity-lab/">
              Explore the Identity Lab →
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
