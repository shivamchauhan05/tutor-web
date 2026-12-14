import Link from "next/link";
import { Breadcrumbs, LearningSection, TrialCallout } from "@/components/learning/learning-sections";
import { classPath } from "@/lib/learning/catalog";
import { classCatalog } from "@/lib/learning/class-directory";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Online Tutoring for Classes 1–12",
  description: "Browse classes 1 through 12 to find subject guides and plan a one-to-one trial lesson.",
  path: "/classes",
});

export default function ClassesPage() {
  return (
    <>
      <section className="learning-hero" aria-labelledby="classes-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Classes" }]} />
          <h1 id="classes-title" className="mt-8">Online tutoring for Classes 1–12</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Find subjects, sample lesson topics and trial guidance for your learner’s school year.
          </p>
        </div>
      </section>

      <LearningSection id="class-list" title="Choose a class">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classCatalog.map((entry) => (
            <li key={entry.grade}>
              <Link href={classPath(entry)} className="learning-card block h-full p-6">
                <span className="flex justify-between gap-3 text-lg font-semibold">
                  Class {entry.grade} <span aria-hidden="true" className="text-brand">→</span>
                </span>
                <span className="mt-2 block text-sm leading-7 text-muted">{entry.focus}</span>
              </Link>
            </li>
          ))}
        </ul>
      </LearningSection>

      <TrialCallout title="Find support for your school year">
        Share the learner’s grade or year group, curriculum and a recent school topic when you enquire.
      </TrialCallout>
    </>
  );
}
