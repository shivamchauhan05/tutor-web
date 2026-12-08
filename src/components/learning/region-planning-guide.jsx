import { LearningSection, TrialLink } from "./learning-sections";

function GuideLinks({ topics }) {
  return (
    <nav aria-label="Planning guide sections">
      <ol className="space-y-2 text-sm leading-5">
        {topics.map(({ id, heading }) => (
          <li key={id}>
            <a href={`#${id}`} className="block rounded-md px-2 py-1.5 text-muted hover:bg-paper hover:text-brand focus-visible:text-brand">
              {heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function RegionPlanningGuide({ title, entries }) {
  const topics = entries.map((entry, index) => ({
    ...entry,
    id: `planning-topic-${index + 1}`,
  }));

  return (
    <LearningSection id="planning-guide" title={title}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 xl:gap-16">
        <details className="surface-card learning-faq lg:hidden">
          <summary className="flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 font-semibold text-ink">
            On this page
          </summary>
          <div className="px-3 pb-3">
            <GuideLinks topics={topics} />
          </div>
        </details>

        <div className="max-w-3xl space-y-8 sm:space-y-10">
          {topics.map(({ id, heading, paragraphs }) => (
            <article key={id}>
              <h3 id={id} tabIndex={-1} className="scroll-mt-28 text-lg font-semibold text-ink target:text-brand sm:text-xl">
                {heading}
              </h3>
              <div className="mt-3 space-y-4 leading-8 text-muted">
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </div>

        <aside aria-label="Planning guide navigation" className="sticky top-24 hidden self-start lg:block">
          <div className="surface-card flex max-h-[calc(100dvh-7rem)] flex-col p-5">
            <p className="mb-3 font-semibold text-ink">On this page</p>
            <div className="min-h-0 overflow-y-auto overscroll-contain pr-1">
              <GuideLinks topics={topics} />
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <TrialLink />
            </div>
          </div>
        </aside>
      </div>
    </LearningSection>
  );
}
