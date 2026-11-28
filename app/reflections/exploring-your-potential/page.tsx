import type { Metadata } from "next";
import { ReflectionPage } from "@/components/reflection-page";
import { IDENTITY_LAB_INVITATION } from "@/components/reflection-invitation";
import { pageMetadata } from "@/lib/seo";

// ─── Metadata ────────────────────────────────────────────────────────────────
// Subscriber-only reflection for starting point B ("Missing") in Email 5 of
// the Midlife Clarity Check welcome sequence. Not linked from the header or
// footer, and kept out of search results and sitemap.xml.

export const metadata: Metadata = pageMetadata({
  title: "Exploring Your Potential",
  description:
    "A short SparkLifeLab reflection on what you still want to develop, experience, or contribute.",
  path: "/reflections/exploring-your-potential/",
  noindex: true,
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ExploringYourPotentialReflectionPage() {
  return (
    <ReflectionPage
      title="Exploring Your Potential"
      standfirst="Discovering what you still want to develop, experience, or contribute"
      intro={[
        "Over the years, you’ve developed abilities, pursued interests, and gained valuable experience. But not every part of your potential may have had the opportunity to develop as fully as you would have liked.",
        "Perhaps there’s something you’ve always enjoyed doing but rarely had enough time for. A strength you’d love to use in a different way. Or an ambition that has become more important to you over the years.",
        "The second half of your life offers an opportunity to explore what else you could make of the abilities, interests, and experience you already have.",
      ]}
      exerciseIntro={[
        "Take five to ten minutes to consider what you would love to develop or experience more fully in the years ahead.",
      ]}
      questions={[
        {
          question: "What is something I enjoy or do well that I would love to develop further?",
          prompt:
            "It could be a creative ability, a professional strength, a personal interest, or a way of contributing to others.",
        },
        {
          question: "What would I find exciting or rewarding about giving this more attention?",
          prompt:
            "Think about what it could bring into your life: new experiences, personal growth, meaningful connections, or a different kind of contribution.",
        },
        {
          question:
            "If I gave this part of my potential more room over the next few years, what could it become?",
          prompt:
            "Allow yourself to imagine possibilities beyond the way you are using it today.",
        },
      ]}
      notice={[
        "Pay attention to the possibilities that genuinely excite you. You may discover that something you’ve considered a minor interest or an underused strength could become a much more fulfilling part of your future.",
        "You don’t necessarily have to start from scratch. Some of your most promising opportunities may grow out of what is already there.",
      ]}
      sentenceCompletion={{
        lead: "Complete this sentence:",
        sentences: ["One part of my potential I would love to develop further is ..."],
      }}
      continueFromHere="Add this insight to your notes on page 10 of your Midlife Clarity Check. It could be the starting point for something you would find genuinely fulfilling."
      invitation={IDENTITY_LAB_INVITATION}
    />
  );
}
