import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumbs, FaqList, LearningList, LearningSection, TrialCallout, TrialLink,
} from "@/components/learning/learning-sections";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "How Online Tutoring Works",
  description: "See how Thinkly Tutor’s one-to-one online tuition works, from sharing schoolwork and finding a tutor to trying a lesson and reviewing progress.",
  path: "/how-it-works",
});

const steps = [
  {
    title: "Share what the student needs",
    detail: "Tell us the student’s class or year, subject, school topic and availability. If you live outside India, include your local time zone and two possible times for a trial.",
    outcome: "A clear starting point and a preferred time.",
  },
  {
    title: "Discuss a tutor match",
    detail: "We use the subject, school level, preferred language and schedule to discuss suitable tutors. Tell us if you want to request someone from the tutor directory.",
    outcome: "A tutor and a trial time to confirm.",
  },
  {
    title: "Try one lesson together",
    detail: "Bring a short piece of schoolwork. For example, a student who understands ratios in a table could try explaining the same relationship on a graph. The tutor can see where a hint helps.",
    outcome: "A specific skill to work on next.",
  },
  {
    title: "Plan and review regular lessons",
    detail: "If you continue, agree on a regular time and one goal at a time. Practise independently between lessons and bring a fresh example or teacher feedback to review progress.",
    outcome: "A schedule and a way to check improvement.",
  },
];

const lessonFaqs = [
  {
    question: "What should the student bring to the trial?",
    answer: "Bring one recent school question, reading passage or marked answer. Include what the student can already do and the part they would like to work on.",
  },
  {
    question: "Can lessons follow the student’s schoolwork?",
    answer: "Yes. Share the course name, teacher instructions and the current topic. The tutor can work from those materials while the student completes their own assignments.",
  },
  {
    question: "Can I arrange lessons outside India?",
    answer: "Yes. Our tutors are based in India and teach online. Give your city or time zone with your preferred times so we can check a suitable slot.",
  },
  {
    question: "How can I check whether lessons are helping?",
    answer: "Ask the student to try a new example that uses the same skill. Compare what they can do independently with the first attempt and use that to set the next goal.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="learning-hero" aria-labelledby="how-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How It Works" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h1 id="how-title">How online tutoring works</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
                From your first enquiry to regular one-to-one lessons, here’s what to share, how to prepare for a trial
                and how to check what the student learns.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <TrialLink />
                <Link href="#lesson-steps" className="site-button site-button--secondary">See the four steps</Link>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/online-lesson.webp"
                alt="A student meeting a tutor on a desktop screen"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <LearningSection id="lesson-steps" title="Four steps from enquiry to regular lessons">
        <ol className="grid gap-4 sm:grid-cols-2">
          {steps.map(({ title, detail, outcome }, index) => (
            <li key={title} className="surface-card p-6">
              <span className="mb-4 grid size-9 place-items-center rounded-full bg-brand text-sm font-bold text-on-brand" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 leading-7 text-muted">{detail}</p>
              <p className="mt-4 border-t border-line pt-3 text-sm font-semibold text-ink">{outcome}</p>
            </li>
          ))}
        </ol>
      </LearningSection>

      <LearningSection id="trial-preparation" title="What to have ready for the trial">
        <LearningList items={[
          "A device with a reliable connection and working audio.",
          "One textbook example, recent marked answer or school assignment.",
          "The school’s course name or the topic you’re working on now.",
          "Your teaching-language preference, local time zone and two available times.",
        ]} />
        <p className="mt-5 max-w-3xl leading-7 text-muted">
          You can <Link href="/tutors" className="font-medium text-brand underline underline-offset-4">browse tutor profiles</Link>{" "}
          first or <Link href="/regions" className="font-medium text-brand underline underline-offset-4">find your region guide</Link>{" "}
          if you need help choosing what school or scheduling details to share.
        </p>
      </LearningSection>

      <LearningSection id="faqs" title="Frequently asked questions">
        <FaqList faqs={lessonFaqs} />
      </LearningSection>

      <TrialCallout title="Start with a one-to-one trial">
        Tell us which subject you need, where the student is studying and when they can attend in their local time.
      </TrialCallout>
    </>
  );
}
