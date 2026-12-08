import Link from "next/link";
import { classPath, getSubjectName } from "@/lib/learning/catalog";
import {
  Breadcrumbs, FaqList, LearningSection, RelatedTopics, TrialCallout, TrialLink,
} from "./learning-sections";

export default function ClassSubjectOverview({ entry, subject }) {
  const name = getSubjectName(subject.slug);
  const className = `Class ${entry.grade}`;
  const title = `${className} ${name} Tutoring`;

  return (
    <>
      <section className="learning-hero"><div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
        <Breadcrumbs items={[
          { label: "Home", href: "/" },
          { label: "Classes", href: "/classes" },
          { label: className, href: classPath(entry) },
          { label: name },
        ]} />
        <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 text-xl font-semibold text-gray-900">{subject.focus}</p>
        <p className="mt-4 max-w-3xl leading-7 text-muted">
          {subject.introduction}
        </p>
        <div className="mt-6"><TrialLink /></div>
      </div></section>
      <LearningSection id="practice" title="What a practice task could look like">
        <p className="max-w-3xl leading-7 text-muted">{subject.activity}</p>
      </LearningSection>
      <LearningSection id="objective" title="Learning objective">
        <p className="max-w-3xl leading-7 text-muted">{subject.objective}</p>
      </LearningSection>
      <LearningSection id="faqs" title="Frequently asked questions">
        <FaqList faqs={[
          {
            question: "Can the lesson follow what I am studying at school?",
            answer: "Share a recent assignment, the current topic or your school’s course outline. Your tutor can use that material to choose suitable practice.",
          },
        ]} />
      </LearningSection>
      <LearningSection id="related" title="Keep exploring">
        <ul className="flex flex-wrap gap-x-6 gap-y-3 font-medium underline underline-offset-4">
          <li><Link href={`${classPath(entry)}#subjects`}>All {className} subjects</Link></li>
          <li><Link href={`/subjects/${subject.slug}`}>{name} tutoring overview</Link></li>
        </ul>
      </LearningSection>
      <TrialCallout title={`Book a ${className} ${name} trial lesson`}>
        Bring a recent question or an example from school to give your tutor a starting point.
      </TrialCallout>
      <RelatedTopics topics={subject.keywords} />
    </>
  );
}
