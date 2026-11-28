import type { Metadata } from "next";
import { ReflectionPage } from "@/components/reflection-page";
import { IDENTITY_LAB_INVITATION } from "@/components/reflection-invitation";
import { pageMetadata } from "@/lib/seo";

// ─── Metadata ────────────────────────────────────────────────────────────────
// Subscriber-only reflection for starting point A ("Shifting") in Email 5 of
// the Midlife Clarity Check welcome sequence. Not linked from the header or
// footer, and kept out of search results and sitemap.xml.

export const metadata: Metadata = pageMetadata({
  title: "Rediscovering Fulfillment",
  description:
    "A short SparkLifeLab reflection on how your sources of fulfillment have changed and what matters to you now.",
  path: "/reflections/rediscovering-fulfillment/",
  noindex: true,
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RediscoveringFulfillmentReflectionPage() {
  return (
    <ReflectionPage
      title="Rediscovering Fulfillment"
      standfirst="Understanding what matters to you now"
      intro={[
        "You’ve spent years building a career, developing your abilities, taking on responsibilities, and creating a life that has given you much to appreciate.",
        "Yet some of the things that once motivated or fulfilled you may no longer have quite the same appeal.",
        "This doesn’t diminish what you’ve achieved. It may simply mean that your interests, values, or priorities have changed over time.",
        "Understanding what has changed can help you discover what would make the next chapter of your life more fulfilling.",
      ]}
      exerciseIntro={[
        "Take five to ten minutes to think about how your interests and priorities have evolved over the years.",
      ]}
      questions={[
        {
          question: "What was particularly fulfilling to me ten or fifteen years ago?",
          prompt:
            "Think about the experiences, achievements, activities, or responsibilities that mattered most to you at that time.",
        },
        {
          question:
            "Which of these things are still important to me today, and which have become less important?",
          prompt:
            "Consider what has changed in the way you experience your work, relationships, interests, or everyday life.",
        },
        {
          question: "What matters more to me today than it did ten or fifteen years ago?",
          prompt:
            "Perhaps it’s a different kind of challenge, greater independence, creativity, meaningful relationships, personal growth, or a new way of contributing to others.",
        },
      ]}
      notice={[
        "Look at the differences between what fulfilled you in the past and what matters to you today.",
        "You may discover that your definition of a fulfilling life has changed. What motivated you earlier in life may still be valuable, but it may no longer be everything you want from the years ahead.",
        "Recognizing these changes can help you understand what you want to preserve and what you would like to give more attention to.",
      ]}
      sentenceCompletion={{
        lead: "Complete this sentence:",
        sentences: [
          "Something that has become more important to me over the years, and that I would love to give more room to, is ...",
        ],
      }}
      continueFromHere="Add this insight to your notes on page 10 of your Midlife Clarity Check. It may help you recognize what a more fulfilling next chapter could contain."
      invitation={IDENTITY_LAB_INVITATION}
    />
  );
}
