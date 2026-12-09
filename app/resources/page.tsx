import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { pageMetadata } from "@/lib/seo";
import { WORKSHEET_PAGE } from "@/lib/year-in-seven-pictures";
import "./resources.css"; // Page-scoped styles for /resources/ and its resource pages.

// ─── Resources index ─────────────────────────────────────────────────────────
// A simple listing of the free resources. Not in the main navigation yet, and kept noindex (out of sitemap.xml)
// while it lists only two items; each resource page is indexable on its own. Add a card per new resource.
// (Replaces the earlier placeholder "Library" page, Dec 2026.)

export const metadata: Metadata = pageMetadata({
  title: "Free Resources",
  description:
    "Free reflection resources from SparkLifeLab: the Midlife Clarity Check and the Your Year in Seven Pictures worksheet.",
  path: "/resources/",
  noindex: true,
});

const resources = [
  {
    title: "Midlife Clarity Check",
    description:
      "Your life works on paper, but something no longer quite fits? Six questions help you see where you stand and what deserves your attention next.",
    href: "/resources/midlife-clarity-check/",
    cta: "Take the check",
  },
  {
    title: "Your Year in Seven Pictures",
    description:
      "Most year-end reviews ask what you achieved. This one asks what you loved, and what you want more of next year.",
    href: WORKSHEET_PAGE,
    cta: "Get the worksheet",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <BreadcrumbJsonLd page="Resources" href="/resources/" />
      <main className="resources-page">
        <section className="resources-section">
          <div className="resources-inner">
            <p className="eyebrow">Start where you are</p>
            <h1 className="resources-title">Free resources</h1>

            <ul className="resources-list">
              {resources.map((resource) => (
                <li key={resource.href}>
                  <Link className="resource-card" href={resource.href}>
                    <h2 className="resource-card-title">{resource.title}</h2>
                    <p className="resource-card-text">{resource.description}</p>
                    <span className="resource-card-link" aria-hidden="true">
                      {resource.cta} →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
