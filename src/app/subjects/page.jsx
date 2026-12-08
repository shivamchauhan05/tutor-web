import Link from "next/link";
import { Breadcrumbs, LearningSection, TrialCallout } from "@/components/learning/learning-sections";
import SubjectSymbol from "@/components/learning/subject-symbol";
import { buildPageMetadata } from "@/lib/page-metadata";
import { subjectHrefs } from "@/lib/site-data";

export const metadata = buildPageMetadata({
  title: "Online Tutoring Subjects",
  description: "Explore one-to-one lessons in mathematics, sciences, languages, computing, humanities and business subjects.",
  path: "/subjects",
});

export default function SubjectsPage() {
  return (
    <>
      <section className="learning-hero" aria-labelledby="subjects-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Subjects" }]} />
          <h1 id="subjects-title" className="mt-8">Online tutoring subjects</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Explore the topics you can work on in one-to-one lessons, from school fundamentals to exam preparation.
          </p>
        </div>
      </section>

      <LearningSection id="subjects" title="Choose a subject">
        <ul className="grid gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {Object.entries(subjectHrefs).map(([name, href]) => (
            <li key={href}>
              <Link href={href} className="browse-card flex h-full min-h-[4.75rem] items-center gap-3 px-4 py-3 text-sm font-semibold">
                <SubjectSymbol name={name} />
                <span className="flex-1">{name}</span>
                <span aria-hidden="true" className="text-brand">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </LearningSection>

      <TrialCallout title="Ask about a topic you are studying">
        Share a recent chapter, assignment or exam question to help us plan your trial lesson.
      </TrialCallout>
    </>
  );
}
