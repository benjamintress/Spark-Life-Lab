import type { ReactNode } from "react";
import Link from "next/link";

// Shared shell for the hidden subscriber reflection pages under /reflections/.
// Every topic renders through this component so the pages cannot drift
// apart structurally — the handover notes require "exactly the same design
// language" across the series. Copy stays in each page file; only the
// structure lives here.
//
// Two generations of pages use this shell:
// - The original five topic pages (Email 5, 2026) pass plain strings and a
//   single paragraph per section. Their markup is unchanged.
// - The starting-point pages (Rediscovering Fulfillment, Exploring Your
//   Potential, Finding Your Next Direction) additionally use questions with an
//   explanatory prompt, several paragraphs per section, a sentence-completion
//   exercise and a closing invitation. Each of these is optional, so the
//   markup only changes where a page opts in.

/** A question with an explanatory prompt shown beneath it in regular weight. */
export type ReflectionQuestion = {
  question: string;
  prompt: string;
};

export type ReflectionSentenceCompletion = {
  /** Lead-in line, e.g. "Complete this sentence:" */
  lead: string;
  /** One or more sentence openings for the reader to finish privately. */
  sentences: string[];
};

export type ReflectionInvitation = {
  text: ReactNode;
  linkLabel: string;
  href: string;
};

export type ReflectionPageProps = {
  /** Topic name, rendered as the h1. */
  title: ReactNode;
  /** Standfirst line under the heading. */
  standfirst: ReactNode;
  /** Opening paragraph, or several paragraphs. */
  intro: ReactNode | ReactNode[];
  /** Lead-in above the questions. One paragraph per entry. */
  exerciseIntro: ReactNode[];
  /**
   * Exactly three reflection questions — the visual centre of the page.
   * Plain strings (original pages) or questions with an explanatory prompt.
   */
  questions: string[] | ReflectionQuestion[];
  /** "What to notice" body copy: one paragraph, or several. */
  notice: ReactNode | ReactNode[];
  /** "Continue from here" body copy (follows the exercise when there is one). */
  continueFromHere: ReactNode;
  /** Optional sentence-completion exercise at the start of "Continue from here". */
  sentenceCompletion?: ReflectionSentenceCompletion;
  /** Optional understated invitation after the reflection, before the return link. */
  invitation?: ReflectionInvitation;
};

const asParagraphs = (content: ReactNode | ReactNode[]): ReactNode[] =>
  Array.isArray(content) ? content : [content];

export function ReflectionPage({
  title,
  standfirst,
  intro,
  exerciseIntro,
  questions,
  notice,
  continueFromHere,
  sentenceCompletion,
  invitation,
}: ReflectionPageProps) {
  const detailedQuestions = questions.some((q) => typeof q !== "string");

  return (
    <main className="reflection-page">
      <article className="reflection-shell">
        <div className="reflection-inner">

          <p className="eyebrow">A SparkLifeLab reflection</p>
          <h1 className="reflection-title">{title}</h1>
          <p className="reflection-standfirst">{standfirst}</p>

          {asParagraphs(intro).map((paragraph, i) => (
            <p className="reflection-intro" key={i}>
              {paragraph}
            </p>
          ))}

          <section className="reflection-block">
            <h2 className="reflection-heading">A short reflection</h2>
            {exerciseIntro.map((line, i) => (
              <p className="reflection-copy" key={i}>
                {line}
              </p>
            ))}

            {detailedQuestions ? (
              <ol className="reflection-questions reflection-questions--detailed">
                {(questions as ReflectionQuestion[]).map(({ question, prompt }) => (
                  <li className="reflection-question" key={question}>
                    <strong className="reflection-question-text">{question}</strong>
                    <span className="reflection-question-prompt">{prompt}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <ol className="reflection-questions">
                {(questions as string[]).map((question) => (
                  <li className="reflection-question" key={question}>
                    {question}
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className="reflection-block">
            <h2 className="reflection-heading">What to notice</h2>
            {asParagraphs(notice).map((paragraph, i) => (
              <p className="reflection-copy" key={i}>
                {paragraph}
              </p>
            ))}
          </section>

          <section className="reflection-block">
            <h2 className="reflection-heading">Continue from here</h2>
            {sentenceCompletion ? (
              <>
                <p className="reflection-copy">{sentenceCompletion.lead}</p>
                <div className="reflection-completion">
                  {sentenceCompletion.sentences.map((sentence) => (
                    <p className="reflection-completion-sentence" key={sentence}>
                      {sentence}
                    </p>
                  ))}
                </div>
              </>
            ) : null}
            <p className="reflection-copy">{continueFromHere}</p>
          </section>

          {invitation ? (
            <div className="reflection-invitation">
              <p className="reflection-copy">{invitation.text}</p>
              <p className="reflection-invitation-link-wrap">
                <Link className="reflection-invitation-link" href={invitation.href}>
                  {invitation.linkLabel}
                </Link>
              </p>
            </div>
          ) : null}

          <p className="reflection-return">
            <Link className="button-text" href="/">
              Return to SparkLifeLab →
            </Link>
          </p>

        </div>
      </article>
    </main>
  );
}
