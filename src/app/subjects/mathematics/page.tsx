import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Mathematics Tutoring | Thinkly Tutor",
  description:
    "Build a strong foundation in mathematics with personalized one-to-one online tutoring. Learn arithmetic, algebra, geometry, calculus, and more at your own pace.",
};

const topicGroups = [
  {
    title: "Basic Mathematics",
    topics: [
      "Addition and Subtraction",
      "Multiplication and Division",
      "Fractions and Decimals",
      "Percentages",
      "Ratios and Proportions",
      "Number Systems",
    ],
  },
  {
    title: "Algebra",
    topics: [
      "Algebraic Expressions",
      "Equations and Inequalities",
      "Linear Equations",
      "Polynomials",
      "Factorization",
      "Algebraic Functions",
    ],
  },
  {
    title: "Geometry",
    topics: [
      "Shapes and Figures",
      "Angles and Lines",
      "Triangles and Circles",
      "Area and Perimeter",
      "Surface Area and Volume",
      "Coordinate Geometry",
    ],
  },
  {
    title: "Advanced Mathematics",
    topics: [
      "Trigonometry",
      "Calculus",
      "Differentiation",
      "Integration",
      "Probability",
      "Statistics",
      "Matrices",
      "Vectors",
    ],
  },
];

const gradeLevels = [
  {
    level: "Primary School",
    grades: "Grades 1–5",
    description:
      "Develop number sense, arithmetic skills, basic geometry, fractions, and confidence in mathematics.",
  },
  {
    level: "Middle School",
    grades: "Grades 6–8",
    description:
      "Explore algebra, ratios, percentages, geometry, integers, and more complex mathematical concepts.",
  },
  {
    level: "Secondary School",
    grades: "Grades 9–10",
    description:
      "Strengthen algebra, geometry, trigonometry, statistics, and problem-solving skills while preparing for examinations.",
  },
  {
    level: "Senior Secondary",
    grades: "Grades 11–12",
    description:
      "Receive focused support in advanced algebra, calculus, coordinate geometry, probability, and other higher-level mathematical topics.",
  },
  {
    level: "Higher Education",
    grades: "University Level",
    description:
      "Get support in selected university-level mathematics subjects and topics based on tutor availability.",
  },
];

const benefits = [
  {
    title: "One-to-One Attention",
    description:
      "Every lesson focuses on one student, allowing tutors to understand learning difficulties and provide individual guidance.",
  },
  {
    title: "Concept-Based Learning",
    description:
      "Understand why formulas work instead of simply memorizing them.",
  },
  {
    title: "Learn at Your Own Pace",
    description:
      "Take your time with difficult topics and move forward when you feel confident.",
  },
  {
    title: "Step-by-Step Problem Solving",
    description:
      "Learn how to approach problems logically and solve them systematically.",
  },
  {
    title: "Interactive Online Lessons",
    description:
      "Practice mathematics through live sessions, digital whiteboards, examples, and exercises.",
  },
  {
    title: "Build Confidence",
    description:
      "Overcome math anxiety and develop a more positive attitude toward mathematics.",
  },
];

const steps = [
  {
    title: "Understand Your Learning Needs",
    description:
      "We identify your grade, topics, difficulties, and learning goals.",
  },
  {
    title: "Connect with the Right Tutor",
    description:
      "Find a tutor who matches your academic requirements and preferred learning style.",
  },
  {
    title: "Learn Through Personalized Lessons",
    description:
      "Attend live online sessions with explanations, examples, practice, and interactive problem-solving.",
  },
  {
    title: "Practice & Improve",
    description:
      "Strengthen your understanding with exercises, feedback, and continued guidance.",
  },
];

type LearningSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: string[];
  closing?: string;
  cta?: string;
  asHeading?: "h1";
};

const learningSections: LearningSection[] = [
  {
    id: "all-grades",
    heading: "Online Math Tutoring for Students of All Grades",
    paragraphs: [
      "Learn mathematics with personalized online math tutoring designed to help students understand concepts, improve problem-solving skills, and build confidence. Our one-to-one math lessons are tailored to each student's grade, learning pace, and academic goals.",
      "Whether you need help with school mathematics, homework, difficult topics, or exam preparation, our online tutors provide individual guidance from anywhere in the world.",
    ],
    cta: "Book a Free Math Trial",
    asHeading: "h1",
  },
  {
    id: "one-to-one-learning",
    heading: "One-to-One Online Math Tutoring for Personalized Learning",
    paragraphs: [
      "Our one-to-one online math tutoring gives students the opportunity to learn directly with a dedicated tutor. Each lesson is designed according to the student's understanding, strengths, and areas that need improvement.",
      "Students can ask questions freely, revisit difficult concepts, and practice mathematical problems with individual attention.",
    ],
  },
  {
    id: "grades-1-12",
    heading: "Online Mathematics Classes for Grades 1–12",
    paragraphs: [
      "We provide online mathematics classes for students across different grade levels, from foundational arithmetic to advanced mathematics. Our lessons follow the student's curriculum and academic requirements.",
    ],
    items: [
      "Math Classes for Grade 1–5",
      "Math Classes for Grade 6–8",
      "Math Classes for Grade 9–10",
      "Math Classes for Grade 11–12",
    ],
    closing:
      "Students can strengthen their mathematical foundations while preparing for school assignments, assessments, and examinations.",
  },
  {
    id: "best-math-tutor",
    heading: "Find the Best Online Math Tutor for Your Learning Needs",
    paragraphs: [
      "Finding the right math tutor can make learning easier and more enjoyable. Our tutors help students understand mathematical concepts through clear explanations, practical examples, and guided problem-solving.",
      "Students can receive support based on their grade level, curriculum, learning goals, and preferred schedule.",
    ],
  },
  {
    id: "private-lessons",
    heading: "Private Math Lessons to Improve Your Math Skills",
    paragraphs: [
      "Our private math lessons are focused entirely on the individual student. Tutors adjust the pace, teaching approach, and practice exercises according to the student's needs.",
      "From basic calculations to challenging mathematical problems, students receive the guidance they need to improve their skills and understanding.",
    ],
  },
  {
    id: "homework-help",
    heading: "Math Homework Help Online for Students",
    paragraphs: [
      "Need help with math homework? Our online tutors help students understand homework questions, work through problems step by step, and learn the methods behind the answers.",
      "We focus on helping students develop independent problem-solving skills instead of simply providing answers.",
    ],
  },
  {
    id: "exam-preparation",
    heading: "Online Math Exam Preparation and Revision",
    paragraphs: [
      "Prepare for school examinations with personalized math exam preparation. Tutors help students revise important concepts, practice questions, identify weak areas, and improve accuracy.",
      "Lessons can be tailored to the student's syllabus, upcoming examinations, and preparation timeline.",
    ],
  },
  {
    id: "topics-guide",
    heading: "Learn Algebra, Geometry, Calculus and Other Math Topics",
    paragraphs: [
      "Our online mathematics tutoring covers a wide range of topics, including:",
    ],
    items: [
      "Arithmetic and Number Systems",
      "Fractions, Decimals and Percentages",
      "Algebra and Equations",
      "Geometry and Mensuration",
      "Trigonometry",
      "Coordinate Geometry",
      "Statistics and Probability",
      "Calculus",
      "Differentiation and Integration",
      "Matrices and Vectors",
    ],
    closing:
      "Students can focus on individual topics or receive comprehensive support across their mathematics curriculum.",
  },
  {
    id: "confidence",
    heading: "Personalized Math Learning to Build Confidence and Understanding",
    paragraphs: [
      "Every student has a different learning style. Our personalized math learning approach focuses on understanding concepts, practicing regularly, and developing confidence in solving mathematical problems.",
      "Through one-to-one lessons, students can learn at their own pace, ask questions without hesitation, and gradually improve their academic performance.",
    ],
  },
  {
    id: "book-online-classes",
    heading: "Book Online Math Classes with a Private Tutor",
    paragraphs: [
      "Start your learning journey with personalized online math classes. Connect with a tutor who understands your requirements and helps you work toward your academic goals.",
      "Whether you want to improve your grades, strengthen fundamentals, prepare for exams, or learn advanced topics, our online math tutoring offers flexible learning support.",
    ],
    cta: "Book Your Free Math Trial Today",
  },
];

const faqs = [
  {
    question: "Is online mathematics tutoring suitable for beginners?",
    answer:
      "Yes. Our tutoring is suitable for students at different learning levels, including those who need help understanding basic mathematical concepts.",
  },
  {
    question: "Which grades do you teach mathematics for?",
    answer:
      "We offer mathematics tutoring for primary, middle, secondary, and senior secondary students, as well as selected higher education topics depending on tutor availability.",
  },
  {
    question: "Can I get help with homework and assignments?",
    answer:
      "Yes. Tutors can help students understand homework questions, practice problems, and develop the skills needed to solve similar problems independently.",
  },
  {
    question: "Can I prepare for school exams with a tutor?",
    answer:
      "Yes. Tutoring can include revision, practice questions, concept clarification, and exam preparation according to the student's curriculum and requirements.",
  },
  {
    question: "Do you teach students internationally?",
    answer:
      "Yes. Our online tutoring is designed to support students in India and different countries around the world, subject to tutor and schedule availability.",
  },
  {
    question: "Are mathematics classes one-to-one?",
    answer:
      "Yes. Lessons are individually conducted, allowing tutors to focus on the student's specific needs, progress, and learning goals.",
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

function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="site-button site-button--secondary"
    >
      {children}
    </Link>
  );
}

export default function MathematicsPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Mathematics Tutoring
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online Mathematics Tutoring – Learn Math with Confidence
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Build a strong foundation in mathematics with personalized
              one-to-one online tutoring. From basic arithmetic to advanced
              mathematical concepts, our tutors help students understand,
              practice, and master mathematics at their own pace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href="/contact">Book a Free Trial</PrimaryLink>
              <SecondaryLink href="/contact">Find Your Math Tutor</SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Personalized lessons · Expert guidance · Learn at your own pace
            </p>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/maths-tutoring.webp"
                alt="A student wearing headphones and studying equations and diagrams online"
                fill
                preload
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              One student, one dedicated mathematics tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Mathematics Tutoring"
            title="Making Mathematics Easier to Understand"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            <p>
              Mathematics is an essential subject that develops logical
              thinking, problem-solving abilities, and analytical skills.
              However, every student learns mathematical concepts differently.
            </p>
            <p>
              Our one-to-one online mathematics tutoring is designed to make
              learning easier, more engaging, and effective. Tutors focus on
              each student&apos;s understanding, identify areas where they need
              support, and provide personalized lessons to help them build
              confidence.
            </p>
            <p>
              Whether you are learning basic mathematics, working on school
              assignments, preparing for examinations, or exploring advanced
              topics, our personalized tutoring helps you progress step by step.
            </p>
          </div>
        </div>
      </Section>

      <Section id="topics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Topics We Cover"
            title="Explore Mathematics Topics"
            description="Our tutors provide support across a wide range of mathematics topics, helping students strengthen fundamentals and develop advanced problem-solving skills."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {topicGroups.map((group) => (
              <article
                key={group.title}
                className="surface-card p-6"
              >
                <h3 className="text-xl font-bold text-ink">{group.title}</h3>
                <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted">
                  {group.topics.map((topic) => (
                    <li key={topic} className="flex gap-3">
                      <span aria-hidden="true" className="text-gray-400">
                        •
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="grades" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Mathematics for Every Grade"
            title="Math Tutoring for Every Learning Level"
            description="From foundational mathematical skills to advanced concepts, our tutoring supports students throughout their academic journey."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gradeLevels.map((item) => (
              <article
                key={item.level}
                className="surface-card p-6"
              >
                <h3 className="text-xl font-bold text-ink">{item.level}</h3>
                <p className="mt-2 text-sm font-semibold text-gray-500">
                  {item.grades}
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="why-math" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose Our Online Math Tutoring?"
            title="Personalized Mathematics Learning That Works"
            center
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="surface-card p-6 transition hover:border-gray-300"
              >
                <h3 className="text-lg font-bold text-ink">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="how-it-works" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="How Our Math Classes Work"
            title="Your Personalized Math Learning Journey"
            center
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article key={step.title} className="relative">
                <p className="text-3xl font-bold text-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 text-lg font-bold text-ink">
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

      <Section id="cta" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Ready to Make Math Your Strength?
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                Whether you&apos;re struggling with difficult concepts or aiming
                for better grades, personalized mathematics tutoring can help you
                move forward with confidence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">
                  Book Your Free Math Trial
                </PrimaryLink>
                <SecondaryLink href="/contact">
                  Find a Mathematics Tutor
                </SecondaryLink>
              </div>
            </div>
            <div className="relative min-h-72 border-t border-line lg:border-l lg:border-t-0">
              <Image
                src="/images/online-lesson.webp"
                alt="A student greeting an online tutor on a desktop screen"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {learningSections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          className="border-t border-line"
        >
          <div className="mx-auto max-w-4xl px-6 sm:px-8">
            {section.asHeading === "h1" ? (
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {section.heading}
              </h1>
            ) : (
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {section.heading}
              </h2>
            )}
            <div className="mt-6 space-y-5 text-base leading-8 text-muted">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {section.items ? (
              <ul className="mt-6 grid gap-3 text-sm leading-7 text-muted">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-gray-400">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.closing ? (
              <p className="mt-6 text-base leading-8 text-muted">
                {section.closing}
              </p>
            ) : null}
            {section.cta ? (
              <div className="mt-8">
                <PrimaryLink href="/contact">{section.cta}</PrimaryLink>
              </div>
            ) : null}
          </div>
        </Section>
      ))}

      <Section id="faqs" className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            center
          />
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group surface-card p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-gray-400 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
