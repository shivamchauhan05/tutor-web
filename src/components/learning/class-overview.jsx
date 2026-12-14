import Image from "next/image";
import Link from "next/link";
import SubjectSymbol from "./subject-symbol";
import { classPath, getSubjectName } from "@/lib/learning/catalog";
import {
  Breadcrumbs, FaqList, LearningList, LearningSection, RelatedTopics, TrialCallout, TrialLink,
} from "./learning-sections";

const classPhotos = {
  primary: { src: "/images/primary-tutoring.webp", alt: "A young student writing in a notebook while a tutor shows a diagram on a laptop" },
  middle: { src: "/images/online-tuition-hero.webp", alt: "Student taking a one-to-one lesson with a tutor on a laptop" },
  secondary: { src: "/images/maths-tutoring.webp", alt: "A student wearing headphones and studying equations and diagrams online" },
};

const lessonSteps = [
  {
    title: "Share your learning goals",
    detail: "Tell us which subject you want to work on and what you are studying at school.",
  },
  {
    title: "Meet your tutor online",
    detail: "Use the trial to discuss your goals and work through an example together.",
  },
  {
    title: "Practise and review",
    detail: "Work through tasks at a suitable pace and use feedback to plan what to practise next.",
  },
];

function SubjectCards({ entry }) {
  return (
    <div className="space-y-8">
      {entry.subjectGroups.map(({ heading, subjects }) => (
        <div key={heading ?? "subjects"}>
          {heading && <h3 className="mb-4 text-xl font-semibold">{heading}</h3>}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map(({ slug, focus }) => (
              <li key={slug} className="learning-subject">
                <Link
                  href={classPath(entry, slug)}
                  className="learning-card block h-full p-5"
                >
                  <span className="flex items-center gap-3 font-semibold">
                    <SubjectSymbol name={getSubjectName(slug)} />
                    <span className="flex-1">{getSubjectName(slug)}</span>
                    <span aria-hidden="true" className="text-brand">→</span>
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-muted">{focus}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function ClassOverview({ entry }) {
  const { grade, focus, description, introduction, topics, objectives, benefit, trial, faqs } = entry;
  const photo = grade <= 5 ? classPhotos.primary : grade <= 8 ? classPhotos.middle : classPhotos.secondary;
  const label = `Class ${grade}`;

  return (
    <>
      <section aria-labelledby="class-title" className="learning-hero">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Classes", href: "/classes" },
            { label },
          ]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h1 id="class-title" className="text-4xl font-bold tracking-tight sm:text-5xl">
                {label} Online Tutoring
              </h1>
              <p className="mt-4 text-xl font-semibold text-gray-900">{focus}</p>
              <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TrialLink />
                <Link href="#subjects" className="site-button site-button--secondary">
                  Explore subjects
                </Link>
              </div>
            </div>
            <div className="home-hero__image">
              <div className="home-hero__photo">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <LearningSection id="introduction" title={`An introduction to ${label}`}>
        <p className="max-w-3xl leading-7 text-muted">{introduction}</p>
      </LearningSection>
      <LearningSection id="what-students-learn" title="What students will learn">
        <p className="mb-4 max-w-3xl leading-7 text-muted">
          These are examples your tutor can adapt to your schoolwork and learning goals.
        </p>
        <LearningList items={topics} />
      </LearningSection>
      <LearningSection id="subjects" title={`Explore ${label} subjects`}>
        <SubjectCards entry={entry} />
      </LearningSection>
      <LearningSection id="learning-objectives" title="Learning objectives">
        <LearningList items={objectives} />
      </LearningSection>
      <LearningSection id="tutoring-benefits" title="Benefits of online one-to-one tutoring">
        <p className="max-w-3xl leading-7 text-muted">{benefit}</p>
      </LearningSection>
      <LearningSection id="how-classes-work" title="How online classes work">
        <ol className="grid gap-4 md:grid-cols-3">
          {lessonSteps.map(({ title, detail }) => (
            <li key={title} className="surface-card p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
            </li>
          ))}
        </ol>
      </LearningSection>
      <LearningSection id="faqs" title={`${label} frequently asked questions`}>
        <FaqList faqs={faqs} />
      </LearningSection>
      <TrialCallout title={`Book a ${label} trial lesson`}>{trial}</TrialCallout>
      <RelatedTopics topics={entry.keywords} />
    </>
  );
}
