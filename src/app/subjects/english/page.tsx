import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online English Tutoring | Grammar, Writing & Speaking Tutors",
  description:
    "Improve your English with personalized one-to-one online tutoring in grammar, reading, writing, vocabulary, comprehension, speaking, and school curriculum.",
  keywords: [
    "Online English Tutoring",
    "Online English Tutor",
    "English Tutoring Online",
    "Online English Classes",
    "English Grammar Classes",
    "Online Spoken English Classes",
    "English Writing Classes",
    "English Homework Help",
  ],
};

const heroParagraphs = [
  "Improve your English skills with personalized one-to-one online tutoring. Our English tutors help students develop strong grammar, reading, writing, vocabulary, comprehension, and communication skills through interactive lessons tailored to their learning needs.",
  "Whether you need help with school English, grammar, essay writing, reading comprehension, literature, or speaking confidently, our online English classes help you learn at your own pace from anywhere in the world.",
];

const aboutParagraphs = [
  "English is an important language for education, communication, academic development, and future opportunities. However, every student has a different level of understanding, vocabulary, grammar knowledge, and confidence when using English.",
  "Our online English tutoring provides personalized learning sessions designed to help students strengthen their language skills and overcome learning difficulties.",
  "Through one-to-one lessons, students receive individual attention, practice important language concepts, improve their writing, develop reading comprehension, and learn to communicate more confidently.",
  "Whether you are learning basic English, improving school performance, preparing for examinations, or developing advanced language skills, our tutors provide guidance according to your learning goals and academic requirements.",
];

const topicGroups = [
  {
    title: "English Grammar",
    topics: [
      "Parts of Speech",
      "Nouns and Pronouns",
      "Verbs and Adjectives",
      "Adverbs and Prepositions",
      "Tenses",
      "Articles and Determiners",
      "Subject-Verb Agreement",
      "Active and Passive Voice",
      "Direct and Indirect Speech",
      "Sentence Structure",
      "Punctuation",
      "Conjunctions",
    ],
  },
  {
    title: "Reading & Comprehension",
    topics: [
      "Reading Skills",
      "Reading Comprehension",
      "Understanding Passages",
      "Identifying Main Ideas",
      "Vocabulary in Context",
      "Interpretation and Analysis",
      "Critical Reading",
    ],
  },
  {
    title: "Writing Skills",
    topics: [
      "Sentence Formation",
      "Paragraph Writing",
      "Essay Writing",
      "Creative Writing",
      "Story Writing",
      "Letter Writing",
      "Formal and Informal Writing",
      "Report Writing",
      "Descriptive Writing",
      "Argumentative Writing",
    ],
  },
  {
    title: "Vocabulary & Language Development",
    topics: [
      "Vocabulary Building",
      "Synonyms and Antonyms",
      "Word Meanings",
      "Idioms and Phrases",
      "Spelling",
      "Word Usage",
      "Everyday English Expressions",
    ],
  },
  {
    title: "Speaking & Communication",
    topics: [
      "Spoken English",
      "Conversation Practice",
      "Pronunciation",
      "Fluency Development",
      "Listening Skills",
      "Communication Confidence",
    ],
  },
  {
    title: "English Literature",
    topics: [
      "Poetry",
      "Prose",
      "Stories and Novels",
      "Literary Devices",
      "Character Analysis",
      "Theme and Interpretation",
      "Textual Analysis",
    ],
  },
];

const gradeLevels = [
  {
    level: "Primary School",
    grades: "Grades 1–5",
    description:
      "Build a strong foundation in English through vocabulary, reading, spelling, grammar, sentence formation, basic writing, and comprehension. Lessons encourage children to develop interest in reading and communicate using simple English.",
  },
  {
    level: "Middle School",
    grades: "Grades 6–8",
    description:
      "Strengthen grammar, vocabulary, reading comprehension, paragraph writing, creative writing, communication, and English literature. Students develop the ability to express ideas clearly and understand increasingly complex texts.",
  },
  {
    level: "Secondary School",
    grades: "Grades 9–10",
    description:
      "Improve academic English through grammar, writing, comprehension, literature, analytical reading, vocabulary, and examination preparation. Students receive support with essays, textual questions, and school assignments.",
  },
  {
    level: "Senior Secondary",
    grades: "Grades 11–12",
    description:
      "Receive subject-focused guidance in advanced English writing, comprehension, literature, analytical skills, academic expression, and examination preparation according to the student's curriculum.",
  },
  {
    level: "Higher Education",
    grades: "University Level",
    description:
      "Get support with selected academic English subjects, academic writing, reading, comprehension, and language development depending on tutor expertise and availability.",
  },
];

const benefits = [
  {
    title: "One-to-One Attention",
    description:
      "Every lesson is focused on an individual student, allowing tutors to understand their language skills, difficulties, and learning goals.",
  },
  {
    title: "Improve Grammar & Vocabulary",
    description:
      "Develop a stronger understanding of English grammar rules, sentence structure, vocabulary, and correct word usage.",
  },
  {
    title: "Reading & Writing Development",
    description:
      "Improve reading comprehension, writing structure, sentence formation, and the ability to express ideas clearly.",
  },
  {
    title: "Build Speaking Confidence",
    description:
      "Practice English conversation, pronunciation, communication, and fluency in a supportive learning environment.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through reading activities, writing exercises, conversations, examples, practice questions, and interactive online tools.",
  },
  {
    title: "Learn at Your Own Pace",
    description:
      "Spend more time on difficult topics, ask questions freely, and progress according to your understanding.",
  },
];

const steps = [
  {
    title: "Step 1 – Share Your Learning Requirements",
    description:
      "Tell us your grade, English proficiency level, learning goals, areas where you need help, and preferred schedule.",
  },
  {
    title: "Step 2 – Find a Suitable English Tutor",
    description:
      "We help connect you with an English tutor whose teaching approach and expertise match your academic requirements.",
  },
  {
    title: "Step 3 – Attend Personalized Online Lessons",
    description:
      "Learn through live one-to-one sessions covering grammar, reading, writing, vocabulary, speaking, comprehension, and other relevant topics.",
  },
  {
    title: "Step 4 – Practice and Improve",
    description:
      "Continue practicing, receive feedback, improve your language skills, and develop greater confidence in using English.",
  },
];

const worldwideParagraphs = [
  "English is used across education, communication, business, and international opportunities. Our online English tutoring is designed to help students in India and around the world develop their English language skills through personalized learning.",
  "Students can attend lessons from home, connect with tutors online, and receive academic support according to their grade, curriculum, language proficiency, and preferred schedule.",
  "Whether you are studying in India or following an international curriculum, you can explore online English tutoring that fits your learning requirements and academic goals.",
];

const faqs = [
  {
    question: "What is online English tutoring?",
    answer:
      "Online English tutoring is a personalized learning experience where students attend live online lessons with a tutor to improve grammar, vocabulary, reading, writing, comprehension, speaking, and other language skills.",
  },
  {
    question: "Which English skills can I improve with a tutor?",
    answer:
      "Students can improve grammar, vocabulary, reading comprehension, writing, spelling, pronunciation, spoken English, listening, communication, and English literature according to their learning needs.",
  },
  {
    question: "Do you provide English tutoring for Grades 1–12?",
    answer:
      "Yes, tutoring is available for students across primary, middle, secondary, and senior secondary levels, depending on tutor availability and the student's requirements.",
  },
  {
    question: "Can I get help with English grammar and homework?",
    answer:
      "Yes, students can receive personalized help with grammar, sentence formation, writing assignments, comprehension questions, schoolwork, and other English-related topics.",
  },
  {
    question: "Do you offer English speaking classes online?",
    answer:
      "Students can enquire about spoken English lessons, conversation practice, pronunciation, vocabulary, fluency, and communication development based on tutor availability.",
  },
  {
    question: "Can online English tutoring help improve school grades?",
    answer:
      "Personalized tutoring can help students strengthen their language understanding, improve writing and comprehension, address learning gaps, and prepare for school assessments.",
  },
  {
    question: "Are English classes one-to-one?",
    answer:
      "Our tutoring model is designed around individual one-to-one lessons, allowing tutors to focus on the student's learning pace, language level, and specific requirements.",
  },
  {
    question: "Do you teach international students?",
    answer:
      "Yes, students from different countries can enquire about online English tutoring. Tutors, schedules, and curriculum support depend on availability and student requirements.",
  },
];

const seoSections = [
  {
    id: "personalized-learning",
    heading: "Online English Tutoring for Personalized Language Learning",
    paragraphs: [
      "Our online English tutoring helps students improve their language skills through lessons designed around their individual learning needs. Tutors focus on areas such as grammar, reading, writing, vocabulary, comprehension, and communication.",
      "Students receive personalized explanations, practice activities, and feedback to help them understand English more effectively and develop confidence in their language abilities.",
    ],
  },
  {
    id: "best-english-tutor",
    heading: "Find the Best Online English Tutor for Your Grade",
    paragraphs: [
      "Finding the right English tutor can help students improve their language understanding and academic performance. Our tutors provide guidance according to students' grade levels, proficiency, curriculum, and learning goals.",
      "Students can explore tutoring support for grammar, writing, reading, literature, comprehension, and communication skills based on their requirements.",
    ],
  },
  {
    id: "one-to-one-classes",
    heading: "One-to-One Online English Classes for Students",
    paragraphs: [
      "Our one-to-one online English classes provide students with individual attention throughout each lesson. Tutors can adapt teaching methods, activities, and practice exercises according to the student's language level.",
      "Students can ask questions freely, practice English regularly, receive individual feedback, and work on areas where they need improvement.",
    ],
  },
  {
    id: "english-grammar-classes",
    heading: "Online English Grammar Classes to Improve Language Skills",
    paragraphs: [
      "English grammar plays an important role in speaking, writing, and understanding the language correctly.",
      "Our online English grammar classes help students learn tenses, parts of speech, sentence structure, articles, prepositions, punctuation, subject-verb agreement, and other grammar concepts through explanations and practice.",
      "Students develop a better understanding of grammar rules and learn how to apply them in everyday communication and academic writing.",
    ],
  },
  {
    id: "english-writing-classes",
    heading: "Online English Writing Classes for Students",
    paragraphs: [
      "Develop better writing skills with personalized online English writing classes. Students learn how to organize ideas, structure sentences, use appropriate vocabulary, and express themselves clearly in written English.",
      "Lessons can cover paragraph writing, essay writing, creative writing, formal letters, reports, descriptive writing, argumentative writing, and school assignments.",
      "Tutors provide feedback to help students improve clarity, grammar, structure, and overall writing quality.",
    ],
  },
  {
    id: "reading-comprehension",
    heading: "Online English Reading and Comprehension Tutoring",
    paragraphs: [
      "Reading comprehension helps students understand written information, identify important ideas, interpret meaning, and develop vocabulary.",
      "Our online reading and comprehension tutoring helps students practice reading passages, understand unfamiliar words, identify main ideas, answer comprehension questions, and develop critical reading skills.",
      "Students receive guidance according to their reading level, grade, and academic requirements.",
    ],
  },
  {
    id: "spoken-english-classes",
    heading: "Online Spoken English Classes for Students",
    paragraphs: [
      "Our online spoken English classes help students develop communication skills, improve pronunciation, practice conversation, and become more comfortable speaking English.",
      "Through interactive lessons, guided conversations, vocabulary practice, and speaking exercises, students can gradually develop fluency and confidence in expressing their thoughts.",
      "Lessons are tailored to students' language levels and individual learning goals.",
    ],
  },
  {
    id: "english-homework-help",
    heading: "English Homework Help Online for School Students",
    paragraphs: [
      "Students often need additional support with English grammar exercises, writing assignments, comprehension passages, literature questions, vocabulary, and school homework.",
      "Our online English homework help provides guidance to understand questions, improve writing, learn grammar concepts, and develop the skills needed to complete assignments independently.",
      "Tutors focus on helping students learn and understand rather than simply providing answers.",
    ],
  },
  {
    id: "english-exam-preparation",
    heading: "Online English Exam Preparation and Revision",
    paragraphs: [
      "Prepare for English examinations with personalized tutoring focused on your curriculum and academic requirements.",
      "Our online English exam preparation sessions can include grammar revision, reading comprehension, writing practice, literature review, vocabulary, important questions, and practice exercises.",
      "Students can focus on areas where they need additional support while developing better preparation and examination skills.",
    ],
  },
  {
    id: "private-english-lessons",
    heading: "Private English Lessons to Build Confidence and Fluency",
    paragraphs: [
      "Our private English lessons provide individual support to students who want to improve their language skills, strengthen academic English, develop fluency, or become more confident communicators.",
      "Tutors adapt their teaching approach according to each student's strengths, learning difficulties, proficiency level, and goals.",
      "Through personalized lessons and consistent practice, students can develop stronger English skills for academics, communication, and everyday use.",
    ],
  },
];

const finalCtaParagraphs = [
  "Every student can develop stronger English skills with the right guidance, regular practice, and personalized attention. Whether you want to improve grammar, writing, reading, speaking, vocabulary, or school performance, our tutors can help you take the next step in your learning journey.",
  "Start learning with a dedicated English tutor and build the confidence to communicate, learn, and succeed.",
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
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
  children?: ReactNode;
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
      {children ? (
        <div className="mt-5 space-y-5 text-base leading-8 text-muted">
          {children}
        </div>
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

export default function EnglishPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              English Tutoring
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online English Tutoring for Students of All Grades
            </h1>
            {heroParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 max-w-2xl text-lg leading-8 text-muted"
              >
                {paragraph}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href="/contact">Book a Free Trial</PrimaryLink>
              <SecondaryLink href="/contact">Find an English Tutor</SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Personalized Lessons · One-to-One Learning · Flexible Scheduling
            </p>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/english-study.webp"
                alt="A student looking at an English proficiency chart beside a stack of books"
                fill
                preload
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_24%]"
              />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              One student, one dedicated English tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Online English Tutoring"
            title="Helping Students Build Strong English Language Skills"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="topics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="English Topics We Cover"
            title="Explore Different Areas of English Learning"
            description="Our online English lessons cover different language skills and academic topics, helping students improve their understanding and use of English."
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
            eyebrow="English Tutoring for Every Grade"
            title="English Learning from Primary to Senior Secondary"
            description="We provide personalized English tutoring for students at different academic levels, helping them develop language skills progressively throughout their educational journey."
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

      <Section id="why-english" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose Our Online English Tutoring?"
            title="A Personalized Approach to English Learning"
            center
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="surface-card p-6 transition hover:border-gray-300"
              >
                <h3 className="text-lg font-bold text-ink">
                  {benefit.title}
                </h3>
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
            eyebrow="How Our Online English Classes Work"
            title="Start Your English Learning Journey"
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

      <Section id="worldwide" className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="English Learning for Students Worldwide"
            title="Learn English from Anywhere in the World"
            center
          >
            {worldwideParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </SectionHeading>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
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

      <Section id="faqs" className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About English Tutoring"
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

      {seoSections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          className="border-t border-line"
        >
          <div className="mx-auto max-w-4xl px-6 sm:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {section.heading}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-muted">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Section>
      ))}

      <Section id="cta" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Improve Your English with Personalized Online Learning
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">
                  Book Your Free English Trial
                </PrimaryLink>
                <SecondaryLink href="/contact">
                  Find Your English Tutor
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
    </>
  );
}
