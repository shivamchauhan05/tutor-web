import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { tutors } from "@/lib/tutors";
import SubjectSymbol from "@/components/learning/subject-symbol";
import { classLinks, subjectHrefs, subjects } from "@/lib/site-data";

const reasons = [
  {
    title: "Personal Attention",
    description: "Every session focuses entirely on the student's needs.",
  },
  {
    title: "Learn at Your Own Pace",
    description: "Take the time to understand concepts without pressure.",
  },
  {
    title: "Build Confidence",
    description: "Feel comfortable asking questions and overcoming challenges.",
  },
  {
    title: "Personalized Approach",
    description: "Lessons adapt to individual strengths and learning goals.",
  },
  {
    title: "Flexible Timings",
    description: "Schedule classes around your routine and time zone.",
  },
  {
    title: "Interactive Learning",
    description: "Engage through live sessions, digital tools, and practice.",
  },
];

const gradeLevels = [
  {
    level: "Primary School",
    grades: "Grades 1–5",
  },
  {
    level: "Middle School",
    grades: "Grades 6–8",
  },
  {
    level: "Secondary School",
    grades: "Grades 9–10",
  },
  {
    level: "Senior Secondary",
    grades: "Grades 11–12",
  },
  {
    level: "Higher Education",
    grades: "Selected subjects and academic support",
  },
];

const steps = [
  {
    title: "Share Your Requirements",
    description: "Tell us about your grade, subject, goals, and preferred timings.",
  },
  {
    title: "Find Your Tutor",
    description: "Get matched with a tutor based on your learning needs.",
  },
  {
    title: "Start Your Classes",
    description: "Learn through live, personalized online sessions.",
  },
  {
    title: "Grow & Improve",
    description:
      "Strengthen your understanding, track progress, and achieve your goals.",
  },
];

const testimonials = [
  {
    quote:
      "The one-to-one sessions helped my child ask questions without hesitation and enjoy learning again.",
    name: "Parent of a Grade 8 student",
    detail: "India",
  },
  {
    quote:
      "My tutor explains concepts at my pace, and I finally feel confident in subjects I used to find difficult.",
    name: "Student",
    detail: "Mathematics and Science",
  },
  {
    quote:
      "We could schedule classes around school and activities, even with the time difference.",
    name: "Parent",
    detail: "International student family",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M10.8 3.3a1 1 0 0 0-1.6 1.4l4.3 5H3a1 1 0 1 0 0 2h10.5l-4.3 5a1 1 0 0 0 1.6 1.4l6-7a1 1 0 0 0 0-1.4l-6-7Z" />
    </svg>
  );
}

function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 ${className}`}>
      {children}
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-8 text-muted">{description}</p>
      ) : null}
    </div>
  );
}

function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="site-button"
    >
      {children}
      <ArrowIcon />
    </Link>
  );
}

function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="site-button site-button--secondary"
    >
      {children}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section id="top" className="home-hero border-b border-line">
        <div className="home-hero__inner">
          <div>
            <h1>Personalized Online Tutoring <em>for Every Student</em></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Learn one-to-one with dedicated tutors who understand your goals,
              support your learning journey, and help you achieve your full
              potential. Quality education, accessible from anywhere in the world.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryLink href="/contact">Book a Free Trial</PrimaryLink>
              <SecondaryLink href="#subjects">Explore Subjects</SecondaryLink>
            </div>
            <p className="home-hero__notes">
              Personalized Learning · Expert Tutors · Flexible Scheduling
            </p>
          </div>
          <figure>
            <div className="home-hero__image">
              <div className="home-hero__photo">
                <Image
                  src="/images/online-lesson.webp"
                  alt="A student greeting an online tutor on a desktop screen"
                  fill
                  preload
                  sizes="(min-width: 1280px) 570px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3 text-sm leading-6 text-muted">
              A session built around you — one student, one dedicated tutor.
            </figcaption>
          </figure>
        </div>
      </section>

        <Section id="subjects" className="subject-directory">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="Subjects"
              title="Explore What You Want to Learn"
              description="Discover a wide range of subjects taught through personalized one-to-one online sessions designed around your learning needs."
            />
            <div className="mt-8 grid gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              {subjects.map((subject) => (
                <Link
                  key={subject}
                  href={subjectHrefs[subject]}
                  className="browse-card flex min-h-[4.75rem] items-center gap-3 px-3 py-3 text-sm font-semibold sm:px-4"
                >
                  <SubjectSymbol name={subject} />
                  <span className="flex-1">{subject}</span>
                  <span className="shrink-0 text-brand">
                    <ArrowIcon />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-10">
              <PrimaryLink href="/subjects">View All Subjects</PrimaryLink>
            </div>
          </div>
        </Section>

        <Section id="classes" className="section-paper border-t border-line">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="Classes & Grade Levels"
              title="Learning for Every Stage"
              description="Personalized academic support for students at every stage of their educational journey."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gradeLevels.map((item) => (
                <article
                  key={item.level}
                  className="surface-card p-6"
                >
                  <h3 className="text-xl font-bold text-ink">{item.level}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.grades}
                  </p>
                </article>
              ))}
            </div>
            <ul aria-label="Classes 1 through 12" className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {classLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="browse-card block px-4 py-3 text-center text-sm font-semibold"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="why-one-to-one" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="Why One-to-One Learning?"
              title="A Learning Experience Designed Around You"
              description="Every student is different. One-to-one tutoring allows students to learn at their own pace, ask questions freely, and receive the attention they need to succeed."
              center
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((reason) => (
                <article
                  key={reason.title}
                  className="surface-card p-6 transition hover:border-gray-300"
                >
                  <h3 className="text-lg font-bold text-ink">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {reason.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section id="how-it-works" className="section-blue border-t border-line">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="How It Works"
              title="Start Learning in 4 Simple Steps"
              center
            />
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <article key={step.title} className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                    {index + 1}
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section id="tutors" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="Featured Tutors"
              title="Meet Your Potential Tutors"
              description="Learn from dedicated tutors who make complex concepts easier, encourage curiosity, and help you grow with confidence."
              center
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tutors.map((tutor) => (
                <article
                  key={tutor.name}
                  className="overflow-hidden surface-card"
                >
                  <div className="p-5">
                    <span className="subject-symbol mb-4" aria-hidden="true">
                      {tutor.name.split(" ").map((part) => part[0]).join("")}
                    </span>
                    <h3 className="font-bold text-ink">{tutor.name}</h3>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {tutor.subject}
                    </p>
                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-gray-500">Qualification</dt>
                        <dd className="text-right text-muted">
                          {tutor.qualification}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-gray-500">Experience</dt>
                        <dd className="text-right text-muted">
                          {tutor.experience}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-gray-500">Languages</dt>
                        <dd className="text-right text-muted">
                          {tutor.languages}
                        </dd>
                      </div>
                    </dl>
                    <Link
                      href={"/tutors#" + tutor.id}
                      className="mt-5 inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-gray-50"
                    >
                      View Profile
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10">
              <PrimaryLink href="/tutors">View All Tutors</PrimaryLink>
            </div>
          </div>
        </Section>

        <Section id="worldwide" className="border-t border-line">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
            <SectionHeading
              eyebrow="Learning for Students Worldwide"
              title="Quality Education Without Borders"
              description="Wherever you are in the world, personalized learning is just a click away. Connect with dedicated tutors online, learn from the comfort of your home, and access education that fits your schedule, goals, and learning style."
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
              <Image
                src="/images/home-study.webp"
                alt="A student using a tablet at home with schoolwork on the table"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Section>

        <Section id="testimonials" className="section-paper border-t border-line">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="Testimonials"
              title="Trusted by Students & Parents"
              description="Real learning experiences, growing confidence, and progress that makes a difference."
              center
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.quote}
                  className="surface-card p-6"
                >
                  <p className="text-lg leading-8 text-muted">
                    “{testimonial.quote}”
                  </p>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <p className="text-sm font-bold text-ink">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {testimonial.detail}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Section>

        <Section id="contact" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="dark-callout grid lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <h2 className="text-3xl tracking-tight text-white sm:text-4xl">
                  Ready to Make Learning Better?
                </h2>
                <p className="mt-5 text-lg leading-8 text-muted">
                  Give yourself or your child the advantage of personalized
                  one-to-one tutoring. Start with a trial session and experience a
                  better way to learn.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="site-button site-button--light">
                    Book a Free Trial <ArrowIcon />
                  </Link>
                  <Link href="/tutors" className="site-button site-button--on-dark">
                    Find Your Tutor
                  </Link>
                </div>
              </div>
              <div className="relative min-h-56 sm:min-h-72">
                <Image
                  src="/images/tablet-tutoring.webp"
                  alt="A young student following a tutor’s lesson on a tablet"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Section>
    </>
  );
}
