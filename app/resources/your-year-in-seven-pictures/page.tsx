import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { YearInSevenPicturesKitForm } from "@/components/year-in-seven-pictures-kit-form";
import { pageMetadata } from "@/lib/seo";
import { WORKSHEET_PAGE } from "@/lib/year-in-seven-pictures";
import "../resources.css";

// ─── Your Year in Seven Pictures — signup page ───────────────────────────────
// The link to share on Substack. Same layout and form styling as the homepage Midlife Clarity Check section
// (Mid navy band, two columns, stacked on tablet and phone). The Kit form is double opt-in: the confirmation email
// sends readers to /resources/your-year-in-seven-pictures/download/.

export const metadata: Metadata = pageMetadata({
  title: "Your Year in Seven Pictures — Free Worksheet",
  description:
    "Think back over the year and choose seven moments worth remembering. A free, two-page worksheet with seven prompts.",
  path: "/resources/your-year-in-seven-pictures/",
  ogTitle: "Your Year in Seven Pictures — a free worksheet from SparkLifeLab",
});

export default function YearInSevenPicturesPage() {
  return (
    <>
      <BreadcrumbJsonLd page="Your Year in Seven Pictures" href={WORKSHEET_PAGE} />
      <main className="resource-lead-page">
        <section className="section-lead resource-lead">
          <div className="lead-grid">
            <div>
              <p className="eyebrow-white">A free worksheet</p>
              <h1 className="resource-lead-title">Your Year in Seven Pictures</h1>
              <p className="lead-white resource-lead-intro">
                Think back over the year and choose seven moments worth remembering. This free, two-page
                worksheet gives you seven prompts to help you notice what mattered and decide what you want to
                carry forward.
              </p>
            </div>

            <div className="resource-form">
              <YearInSevenPicturesKitForm />
              <p className="resource-form-note">
                We&rsquo;ll email you a link to get the worksheet and send one short <span className="nowrap">follow-up.</span>{" "}
                <Link href="/privacy-policy/">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
