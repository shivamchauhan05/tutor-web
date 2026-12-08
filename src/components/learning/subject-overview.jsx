import Link from "next/link";
import { Breadcrumbs, FaqList, LearningSection, TrialCallout, TrialLink } from "./learning-sections";
import SubjectSymbol from "./subject-symbol";

export default function SubjectOverview({ name, intro, topics, exercise, faqs }) {
  return (
    <>
      <section className="learning-hero" aria-labelledby="subject-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Subjects", href: "/subjects" }, { label: name }]} />
          <div className="mt-8">
            <SubjectSymbol name={name} />
            <h1 id="subject-title" className="mt-4">{name} tutoring</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <TrialLink />
              <Link href="#lesson-topics" className="site-button site-button--secondary">Explore lesson topics</Link>
            </div>
          </div>
        </div>
      </section>

      <LearningSection id="lesson-topics" title="What you can work on">
        <ul className="grid gap-4 md:grid-cols-3">
          {topics.map(({ title, description }) => (
            <li key={title} className="surface-card p-6">
              <h3 className="text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 leading-7 text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </LearningSection>

      <LearningSection id="sample-lesson" title="A sample lesson">
        <p className="max-w-3xl leading-7 text-muted">{exercise}</p>
      </LearningSection>

      <LearningSection id="faqs" title="Frequently asked questions">
        <FaqList faqs={faqs} />
      </LearningSection>

      <TrialCallout title={`Plan a trial for ${name}`}>
        Tell us the learner’s level, the topic they want to practise and a time that works in your time zone.
      </TrialCallout>
    </>
  );
}
