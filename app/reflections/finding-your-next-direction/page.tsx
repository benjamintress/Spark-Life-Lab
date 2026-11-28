import type { Metadata } from "next";
import { ReflectionPage } from "@/components/reflection-page";
import { IDENTITY_LAB_INVITATION } from "@/components/reflection-invitation";
import { pageMetadata } from "@/lib/seo";

// ─── Metadata ────────────────────────────────────────────────────────────────
// Subscriber-only reflection for starting point C ("Searching") in Email 5 of
// the Midlife Clarity Check welcome sequence. Not linked from the header or
// footer, and kept out of search results and sitemap.xml.

export const metadata: Metadata = pageMetadata({
  title: "Finding Your Next Direction",
  description:
    "A short SparkLifeLab reflection on what a more fulfilling future could look like, even before the destination is clear.",
  path: "/reflections/finding-your-next-direction/",
  noindex: true,
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function FindingYourNextDirectionReflectionPage() {
  return (
    <ReflectionPage
      title="Finding Your Next Direction"
      standfirst="Exploring what a more fulfilling future could look like"
      intro={[
        "Knowing that you want something different is not the same as knowing what you want instead.",
        "After years of working toward clear goals and making important decisions, it can feel unfamiliar to be uncertain about your own future.",
        "Rather than trying to find the right answer immediately, it can help to explore what you would want a more fulfilling life to contain. This gives you something to work toward, even before you know exactly what form it might take.",
      ]}
      exerciseIntro={[
        "Imagine yourself three years from now. Your life has become noticeably more fulfilling. You haven’t necessarily made dramatic changes, but something important is different.",
        "Take five to ten minutes to explore these three questions:",
      ]}
      questions={[
        {
          question: "What would I be looking forward to when I start my day?",
          prompt:
            "Think about the activities, challenges, people, or experiences that would make you excited about the day ahead.",
        },
        {
          question: "What would be different about the way I spend my time?",
          prompt:
            "Consider what you would be doing more often, what you would be doing less, and what might have become a new part of your life.",
        },
        {
          question:
            "What is one possibility I could explore today that might bring me closer to that kind of life?",
          prompt:
            "It could be a conversation, a new experience, an opportunity to learn, or something you’ve been curious about for a while.",
        },
      ]}
      notice={[
        "Look at the kind of life you’ve described rather than searching for a specific job, role, or major decision.",
        "Perhaps you’re looking for greater independence, more creativity, a new intellectual challenge, deeper connections, or a different way of making a contribution.",
        "Recognizing what you want to experience more of can help you identify possibilities you might not have considered before.",
      ]}
      sentenceCompletion={{
        lead: "Complete these two sentences:",
        sentences: [
          "In my next chapter, I would love to experience more ...",
          "One possibility I would like to explore is ...",
        ],
      }}
      continueFromHere="Add these insights to your notes on page 10 of your Midlife Clarity Check. You now have a starting point for exploring your future, even if the destination is not yet clear."
      invitation={IDENTITY_LAB_INVITATION}
    />
  );
}
