import Link from "next/link";
import {
  Breadcrumbs, FaqList, LearningSection, TrialCallout, TrialLink,
} from "@/components/learning/learning-sections";
import { buildPageMetadata } from "@/lib/page-metadata";
import { tutors } from "@/lib/tutors";

export const metadata = buildPageMetadata({
  title: "Meet Our India-Based Online Tutors",
  description: "Meet Thinkly Tutor’s online tutors in Mathematics, Science, English and Coding. Compare subjects and teaching languages and request a one-to-one trial.",
  path: "/tutors",
});

const tutorFaqs = [
  {
    question: "How do I choose a tutor for my child?",
    answer: "Start with the subject and the student’s current year or grade. Check the profiles for relevant subjects and languages, then share an example from school so we can discuss a suitable match.",
  },
  {
    question: "Can I request one of these tutors?",
    answer: "Yes. Include the tutor’s name and two possible local times in your enquiry. We can check their availability and discuss a different match if needed.",
  },
  {
    question: "Do you teach students who live outside India?",
    answer: "Yes. Thinkly Tutor is based in India and teaches students abroad online. Share your city or time zone and the course your school is following when you get in touch.",
  },
];

export default function TutorsPage() {
  return (
    <>
      <section className="learning-hero" aria-labelledby="tutors-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tutors" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <div>
              <h1 id="tutors-title">Meet our online tutors</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
                Our India-based tutors work one-to-one with school students at home and abroad.
                Browse by subject, then share what the student is learning and where they need help.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="#tutor-profiles" className="site-button">Browse tutors</Link>
                <Link href="/how-it-works" className="site-button site-button--secondary">How lessons work</Link>
              </div>
            </div>
            <nav aria-label="Tutor subjects" className="surface-card p-6 sm:p-8">
              <h2 className="text-2xl text-ink sm:text-3xl">Find a tutor by subject</h2>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {tutors.map(({ id, subject }) => (
                  <li key={id}>
                    <Link href={`#${id}`} className="learning-card block px-3 py-2.5 text-sm font-medium hover:underline">
                      {subject}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <LearningSection id="tutor-profiles" title="Tutor profiles">
        <div className="grid gap-5 md:grid-cols-2">
          {tutors.map(({ id, name, subject, qualification, experience, languages, focus, href }) => (
            <article key={id} id={id} aria-labelledby={`${id}-name`} className="surface-card flex scroll-mt-28 flex-col p-5 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="subject-symbol" aria-hidden="true">{name.split(" ").map((part) => part[0]).join("")}</span>
                <div>
                  <h3 id={`${id}-name`} className="text-lg font-semibold text-ink">{name}</h3>
                  <p className="text-sm font-medium text-brand">{subject}</p>
                </div>
              </div>
              <p className="mt-4 leading-7 text-muted">{focus}</p>
              <dl className="my-5 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-ink">Qualification</dt>
                  <dd className="mt-1 text-muted">{qualification}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Experience</dt>
                  <dd className="mt-1 text-muted">{experience}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Languages</dt>
                  <dd className="mt-1 text-muted">{languages}</dd>
                </div>
              </dl>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3">
                <Link href="/contact#enquiry" className="site-button">Request a trial</Link>
                <Link href={href} className="text-sm font-semibold text-brand underline underline-offset-4">Explore {subject}</Link>
              </div>
            </article>
          ))}
        </div>
      </LearningSection>

      <LearningSection id="tutor-match" title="What to share for a tutor match">
        <p className="max-w-3xl leading-8 text-muted">
          Include the student’s grade or year, course name, a recent question and one goal. For example, say that your
          child can solve an equation but needs help choosing the right first step in a word problem. If the student lives
          outside India, include their city or time zone, preferred lesson language and two times they can attend.
        </p>
        <div className="mt-5"><TrialLink /></div>
      </LearningSection>

      <LearningSection id="faqs" title="Frequently asked questions">
        <FaqList faqs={tutorFaqs} />
      </LearningSection>

      <TrialCallout title="Find the right tutor for your schoolwork">
        Share a current topic and the times you can attend. If a profile suits your needs, mention the tutor’s name in the enquiry.
      </TrialCallout>
    </>
  );
}
