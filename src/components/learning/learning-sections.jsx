import Link from "next/link";

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map(({ label, href }, index) => (
          <li key={label} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {href ? (
              <Link href={href} className="underline-offset-4 hover:underline">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-ink">
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TrialLink() {
  return (
    <Link
      href="/contact"
      className="site-button"
    >
      Book a Trial Lesson
    </Link>
  );
}

export function LearningSection({ id, title, children }) {
  return (
    <section aria-labelledby={id} className={id === "subjects" || id === "related-topics" ? "learning-section learning-section--emphasis py-12 sm:py-16" : "learning-section py-10 sm:py-14"}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function LearningList({ items }) {
  return (
    <ul className="learning-list max-w-3xl list-disc space-y-3 pl-5 leading-7 text-muted">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function FaqList({ faqs }) {
  return (
    <div className="grid max-w-4xl gap-3">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="surface-card learning-faq">
          <summary className="flex cursor-pointer items-center justify-between rounded-xl p-5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">
            {question}
          </summary>
          <p className="px-5 pb-5 leading-7 text-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function TrialCallout({ title, children }) {
  return (
    <section aria-labelledby="book-trial" className="border-t border-line px-6 py-12 sm:px-8 sm:py-16">
      <div className="dark-callout mx-auto max-w-7xl p-6 sm:p-10">
        <h2 id="book-trial" className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted">{children}</p>
        <div className="mt-6"><Link href="/contact" className="site-button site-button--light">Book a Trial Lesson</Link></div>
      </div>
    </section>
  );
}

export function RelatedTopics({ topics }) {
  return (
    <LearningSection id="related-topics" title="Related topics">
      <ul className="flex max-w-4xl flex-wrap gap-2">
        {topics.map((topic) => (
          <li key={topic} className="topic-chip rounded-full px-3 py-1.5 text-sm">
            {topic}
          </li>
        ))}
      </ul>
    </LearningSection>
  );
}
