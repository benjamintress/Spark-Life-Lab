import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { ClarityCheckCard } from "@/components/clarity-check-card";
import { pageMetadata } from "@/lib/seo";
import "../resources.css";

// ─── Midlife Clarity Check — resource page ───────────────────────────────────
// The Clarity Check's own page for the Resources index. It repeats the homepage #clarity-check section (approved
// copy) with the same live Kit form (62b878a91d), so both places use one signup flow and one welcome journey.
// The homepage section stays the main entry point; keep the copy here in step with app/page.tsx Section 5.

const PATH = "/resources/midlife-clarity-check/";

export const metadata: Metadata = pageMetadata({
  title: "The Midlife Clarity Check",
  description:
    "A free, short self-reflection to help you understand where you are and what you might want to change. Six questions, 20–30 minutes.",
  path: "/resources/midlife-clarity-check/",
  ogTitle: "The Midlife Clarity Check — free from SparkLifeLab",
});

export default function MidlifeClarityCheckPage() {
  return (
    <>
      <BreadcrumbJsonLd page="Midlife Clarity Check" href={PATH} />
      <main className="resource-lead-page">
        <section className="section-lead resource-lead">
          <div className="lead-grid">
            <div>
              <p className="eyebrow-white">A free first step</p>
              <h1 className="resource-lead-title">The Midlife Clarity Check</h1>
              <p className="lead-white" style={{ marginBottom: "1.25rem" }}>
                A short self-reflection to help you understand where you are and what you might want to change.
              </p>
              <p style={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.72, marginBottom: "1.5rem" }}>
                Answer six questions about your priorities, motivation and sense of direction. Take 20–30 minutes
                to reflect at your own pace.
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                What you&rsquo;ll discover:
              </p>
              <ol className="lead-benefits-numbered">
                <li>What still feels right in your life and what no longer does</li>
                <li>Which area of your life needs the most attention</li>
                <li>What to explore next</li>
              </ol>
            </div>

            <ClarityCheckCard />
          </div>
        </section>
      </main>
    </>
  );
}
