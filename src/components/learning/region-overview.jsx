import Link from "next/link";
import RegionPlanningGuide from "./region-planning-guide";
import {
  Breadcrumbs, FaqList, LearningSection, RelatedTopics, TrialCallout, TrialLink,
} from "./learning-sections";

const practiceRecord = {
  "heading": "Keep a short lesson and practice record",
  "paragraphs": [
    "Write one sentence before the next meeting that names the skill you want to check. Use an action the learner can show, such as setting up a measurement comparison, identifying what an essay prompt asks for or checking whether an answer is reasonable. Add the school topic and the date if the work is tied to an assessment. Bring the first attempt, including any working the student crossed out, because the tutor can see more from the route the learner took than from a rewritten correct answer.",
    "After the session, agree on a small follow-up example that calls for the same kind of thinking. A parent can ask the student what they decided on their own and where they paused, then record one question for the next meeting. There is no need to score every task. At the next lesson, compare the new attempt with the original example and note whether the same hint was needed. A progress note can also include an upcoming school deadline or a change to the local timetable. Keep the record limited to details that help plan a lesson, and review it with the tutor when choosing the next target."
  ]
};

export default function RegionOverview({ region }) {
  return (
    <>
      <section className="learning-hero" aria-labelledby="region-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Regions", href: "/regions" },
            { label: region.name },
          ]} />
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <h1 id="region-title">{region.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{region.tutoringFromIndia}</p>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{region.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <TrialLink />
                <Link href="#lesson-flow" className="site-button site-button--secondary">
                  See how lessons work
                </Link>
              </div>
            </div>
            <aside className="surface-card p-6 sm:p-8">
              <h2 className="text-2xl text-ink sm:text-3xl">{region.scheduleTitle}</h2>
              <p className="mt-3 leading-7 text-muted">{region.schedule}</p>
            </aside>
          </div>
        </div>
      </section>

      <LearningSection id="subjects" title="Choose where to start">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {region.paths.map(({ title, href, detail }) => (
            <li key={href}>
              <Link href={href} className="learning-card block h-full p-5 sm:p-6">
                <span className="flex justify-between gap-3 font-semibold text-ink">
                  {title} <span aria-hidden="true" className="text-brand">→</span>
                </span>
                <span className="mt-2 block text-sm leading-6 text-muted">{detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </LearningSection>

      <LearningSection id="example" title={region.exampleTitle}>
        <p className="max-w-3xl leading-8 text-muted">{region.example}</p>
      </LearningSection>

      <LearningSection id="lesson-flow" title="How online tuition works">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {region.steps.map(({ title, detail }, index) => (
            <li key={title} className="surface-card p-5">
              <span aria-hidden="true" className="mb-4 grid size-9 place-items-center rounded-full bg-brand text-sm font-bold text-on-brand">
                {index + 1}
              </span>
              <h3 className="font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{detail}</p>
            </li>
          ))}
        </ol>
      </LearningSection>

      <RegionPlanningGuide
        title="Planning guide for families"
        entries={[...region.planningGuide, practiceRecord]}
      />

      <LearningSection id="faqs" title="Frequently asked questions">
        <FaqList faqs={region.faqs} />
        <Link href="/regions" className="mt-6 inline-block font-medium text-brand underline underline-offset-4">
          Browse all regions
        </Link>
      </LearningSection>

      <TrialCallout title="Book a one-to-one trial lesson">
        In the enquiry form, share the subject, the student’s current school level and a preferred time in your local time zone.
      </TrialCallout>
      <RelatedTopics topics={region.keywords} />
    </>
  );
}
