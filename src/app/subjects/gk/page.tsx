import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online GK Classes for Kids | GK Tutor Class 1–8",
  description:
    "Improve your child's general knowledge with personalized online GK classes for Class 1–8. Learn Indian GK, world GK, science, history, geography, and current affairs.",
  keywords: [
    "Online GK Classes for Kids",
    "Online GK Tutor for Kids",
    "GK Classes for Class 1 to 8",
    "General Knowledge Classes Online",
    "Online General Awareness Classes",
    "GK Questions and Answers for Kids",
    "Indian GK for Kids",
    "World GK for Students",
    "Current Affairs Classes for Kids",
    "One-to-One GK Tutoring",
    "Online GK Quiz Classes",
  ],
};

const heroParagraphs = [
  "Help your child develop knowledge about the world with personalized online General Knowledge (GK) classes. Our one-to-one GK tutoring helps students learn about India, the world, science, history, geography, current affairs, famous personalities, and everyday life.",
  "Through interactive lessons, quizzes, fun activities, and interesting facts, children can improve their awareness, curiosity, memory, and confidence.",
];

const aboutParagraphs = [
  "General Knowledge helps children understand the world beyond their textbooks. It connects everyday life with important facts about countries, cultures, science, history, and the environment.",
  "Our online GK classes give equal importance to Indian GK and World GK so that children build a balanced understanding of their own country and the wider world. Topics are adjusted according to the student's age, grade, school curriculum, and learning level.",
];

const topicGroups = [
  {
    title: "General Awareness",
    description:
      "Students build a strong base of everyday knowledge that connects school learning with the world around them.",
    topics: [
      "Important facts about everyday life",
      "National symbols and important days",
      "Famous personalities",
      "Countries and their capitals",
      "Important places around the world",
      "Basic facts about India and other countries",
    ],
  },
  {
    title: "Indian General Knowledge",
    description:
      "Students learn about India's culture, heritage, geography, and national identity.",
    topics: [
      "States and union territories of India",
      "Indian states and their capitals",
      "National flag, anthem, and symbols",
      "Indian festivals and traditions",
      "Famous Indian leaders",
      "Important historical monuments",
      "Indian culture and heritage",
    ],
  },
  {
    title: "World General Knowledge",
    description:
      "Students explore the wider world and develop a global perspective from an early age.",
    topics: [
      "Countries and their capitals",
      "Continents and oceans",
      "Famous landmarks around the world",
      "World currencies and languages",
      "International organizations",
      "Famous personalities around the world",
    ],
  },
  {
    title: "Science and Nature",
    description:
      "Students discover how the natural world works through simple science facts and examples.",
    topics: [
      "Human body and its basic functions",
      "Plants and animals",
      "Solar system and planets",
      "Environment and natural resources",
      "Inventions and discoveries",
      "Weather and seasons",
      "Interesting scientific facts",
    ],
  },
  {
    title: "History and Important Personalities",
    description:
      "Students learn about important people and events that shaped India and the world.",
    topics: [
      "Famous Indian historical figures",
      "Important historical events",
      "Freedom fighters",
      "Famous kings and rulers",
      "World history basics",
      "Scientists, inventors, and explorers",
    ],
  },
  {
    title: "Geography",
    description:
      "Students explore the Earth, its landforms, and the places people live.",
    topics: [
      "Continents and oceans",
      "Mountains, rivers, and deserts",
      "Maps and directions",
      "Countries and their locations",
      "Indian geography",
      "Natural wonders of the world",
    ],
  },
  {
    title: "Current Affairs",
    description:
      "Students stay aware of important developments in the world through age-appropriate news and events.",
    topics: [
      "Important national news",
      "International events",
      "Sports news and achievements",
      "Awards and recognitions",
      "Important government initiatives explained at an age-appropriate level",
      "Recent developments in science and technology",
    ],
  },
];

const gradeLevels = [
  {
    level: "GK for Class 1 and 2",
    grades: "Early Primary",
    paragraphs: [
      "Young learners are introduced to general knowledge through pictures, simple facts, and fun activities.",
      "The focus is on observation, curiosity, and recognising the world around them.",
    ],
    topics: [
      "Basic general awareness",
      "Animals, birds, and plants",
      "Colours, shapes, and everyday objects",
      "National symbols",
      "Famous places",
      "Simple quizzes and picture-based learning",
    ],
  },
  {
    level: "GK for Class 3, 4, and 5",
    grades: "Primary School",
    paragraphs: [
      "Students begin learning more structured facts about India, the world, science, history, and geography.",
      "Lessons use quizzes and examples to make general awareness enjoyable and easy to remember.",
    ],
    topics: [
      "Indian states and capitals",
      "Countries and continents",
      "Famous personalities",
      "Important days and festivals",
      "Basic science and technology",
      "History and geography facts",
      "Age-appropriate current affairs",
    ],
  },
  {
    level: "GK for Class 6, 7, and 8",
    grades: "Middle School",
    paragraphs: [
      "Students explore more detailed Indian and world knowledge, current affairs, and quiz-style questions.",
      "Lessons can also support school-level quiz competitions and general awareness practice.",
    ],
    topics: [
      "Indian and world history",
      "Geography and world knowledge",
      "International organizations",
      "Science and technology developments",
      "Sports and important achievements",
      "Current affairs and general awareness",
      "Quiz and competition preparation",
    ],
  },
];

const benefits = [
  {
    title: "Individual Attention from Tutors",
    description:
      "One-to-one lessons let the tutor focus on your child's interests, questions, and learning level.",
  },
  {
    title: "Age-Appropriate Learning Materials",
    description:
      "Facts, examples, and activities are selected to suit the student's grade, curriculum, and understanding.",
  },
  {
    title: "Interactive Quizzes and Activities",
    description:
      "Quizzes, puzzles, pictures, and maps make general knowledge lessons engaging and memorable.",
  },
  {
    title: "Improved Memory and Awareness",
    description:
      "Regular practice with interesting facts helps children remember information and stay aware of the world.",
  },
  {
    title: "Better Confidence in School Activities",
    description:
      "Strong general awareness helps students participate more confidently in class discussions and quizzes.",
  },
  {
    title: "Flexible Online Learning Schedules",
    description:
      "Lessons can be arranged around school timings, study routines, and different time zones.",
  },
  {
    title: "Lessons Based on School Requirements",
    description:
      "Topics can be aligned with the student's school syllabus, country, and academic goals.",
  },
];

const steps = [
  {
    title: "Choose Your Grade",
    description: "Select the student's current class and learning level.",
  },
  {
    title: "Find a Suitable Tutor",
    description:
      "Get matched with a tutor based on your requirements and learning goals.",
  },
  {
    title: "Attend Online Lessons",
    description: "Learn through interactive online sessions.",
  },
  {
    title: "Practice with Quizzes",
    description: "Test knowledge through quizzes and activities.",
  },
  {
    title: "Track Learning Progress",
    description:
      "Review improvement and identify topics that need more attention.",
  },
];

const interestingParagraphs = [
  "General Knowledge does not have to be limited to memorizing facts. Tutors can use maps, pictures, stories, quizzes, puzzles, and real-life examples to make learning more enjoyable.",
  "Children can explore different countries, discover interesting facts about animals, learn about famous inventions, and understand important events happening around the world.",
];

const learningTools = [
  "Maps and globes",
  "Pictures and illustrations",
  "Stories and real-life examples",
  "Quizzes and puzzles",
  "Fun facts and trivia",
  "Age-appropriate current affairs",
];

const homeworkSupport = [
  "School GK homework",
  "General awareness questions",
  "School-level quiz competitions",
  "Basic Olympiad-style GK practice",
  "Revision of important facts",
  "Question-and-answer practice",
];

const worldwideParagraphs = [
  "Students can learn General Knowledge from anywhere through online one-to-one tutoring.",
  "Lessons can include Indian GK, world GK, and topics relevant to the student's country, school curriculum, and age group. This balanced approach helps children understand both their own culture and the wider world.",
];

const faqs = [
  {
    question: "Are online GK classes suitable for Class 1 students?",
    answer:
      "Yes. Classes can start with simple topics such as animals, colours, national symbols, and everyday general awareness.",
  },
  {
    question: "Which topics are covered in GK classes?",
    answer:
      "Students can learn Indian GK, world GK, history, geography, science, current affairs, sports, and famous personalities.",
  },
  {
    question: "Are GK classes available for Class 6 to 8?",
    answer:
      "Yes. Students can learn more detailed topics, current affairs, international knowledge, and quiz-related questions.",
  },
  {
    question: "Can students from other countries join?",
    answer:
      "Yes. Students worldwide can join online GK lessons, with topics adjusted to their country and learning requirements.",
  },
  {
    question: "Do tutors provide quiz practice?",
    answer:
      "Yes. Tutors can use quizzes, question-answer sessions, and practice activities to improve students' general awareness.",
  },
];

const seoSections = [
  {
    id: "improve-general-knowledge",
    heading: "Online GK Classes for Kids to Improve General Knowledge",
    paragraphs: [
      "Online GK classes for kids help children develop awareness about India, the world, science, history, geography, and current affairs through personalized lessons.",
      "Interactive quizzes, interesting facts, and age-appropriate examples make general knowledge easier to understand and remember.",
    ],
  },
  {
    id: "best-gk-tutor",
    heading: "Find the Best Online GK Tutor for Class 1 to 8",
    paragraphs: [
      "A suitable GK tutor can make learning more organised, enjoyable, and effective. Look for a tutor who can explain facts simply and connect topics with the student's grade and curriculum.",
      "Parents can explore online GK tutoring based on their child's class, country, and learning requirements.",
    ],
  },
  {
    id: "one-to-one-classes",
    heading: "One-to-One Online General Knowledge Classes for Students",
    paragraphs: [
      "One-to-one General Knowledge classes give students individual attention and the opportunity to explore topics at their own pace.",
      "The tutor can focus on the child's questions, strengthen weaker areas, and use quizzes and activities that match their learning style.",
    ],
  },
  {
    id: "class-1-2-3",
    heading: "Online GK Classes for Class 1, 2, and 3 Students",
    paragraphs: [
      "Younger students learn through pictures, simple facts, and fun activities that build curiosity about the world.",
      "Topics can include animals, plants, national symbols, famous places, colours, shapes, and basic general awareness.",
    ],
  },
  {
    id: "class-4-5",
    heading: "General Knowledge Classes for Class 4 and 5 Students",
    paragraphs: [
      "Students in Classes 4 and 5 can explore Indian states and capitals, countries and continents, important days, science, history, and geography.",
      "Lessons use quizzes and examples to help children connect facts with the world around them.",
    ],
  },
  {
    id: "class-6",
    heading: "Online GK Tutor for Class 6 Students",
    paragraphs: [
      "Class 6 students can develop a stronger base in Indian and world knowledge, history, geography, and science.",
      "Personalized online lessons help students understand important facts and prepare for school quizzes and general awareness activities.",
    ],
  },
  {
    id: "class-7",
    heading: "Online General Knowledge Classes for Class 7 Students",
    paragraphs: [
      "Class 7 GK can include more detailed history, geography, international organizations, sports, and current affairs.",
      "Online tutoring helps students organise information, remember important facts, and practise question-and-answer sessions.",
    ],
  },
  {
    id: "class-8-quiz",
    heading: "GK Classes for Class 8 Students with Quiz Practice",
    paragraphs: [
      "Class 8 students can explore advanced general awareness topics and prepare for quiz competitions and school assessments.",
      "Quiz practice, revision, and current affairs discussions help students build confidence and improve recall.",
    ],
  },
  {
    id: "questions-answers",
    heading: "Online General Knowledge Questions and Answers for Kids",
    paragraphs: [
      "Practising questions and answers is an effective way to improve general knowledge. Tutors can guide students through topic-wise questions with clear explanations.",
      "Children learn not just the answer, but also the context and meaning behind each fact, which improves understanding and memory.",
    ],
  },
  {
    id: "current-affairs",
    heading: "Online Current Affairs and General Awareness Classes for Students",
    paragraphs: [
      "Current affairs help students stay aware of important events in India and around the world.",
      "Online classes can explain national and international news, sports achievements, awards, and science developments at an age-appropriate level.",
    ],
  },
];

const finalCtaParagraphs = [
  "Give your child an opportunity to explore the world, develop curiosity, and build strong general awareness through personalized online GK classes.",
  "Book a trial lesson today and make learning more interesting!",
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 text-sm leading-7 text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="text-gray-400">
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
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

export default function GkPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              General Knowledge Tutoring
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online GK Classes for Kids – Class 1 to 8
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
              <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
              <SecondaryLink href="/contact">Find an Online GK Tutor</SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Indian GK · World GK · One-to-One Learning · Flexible Scheduling
            </p>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/primary-tutoring.webp"
                alt="A young student writing in a notebook while a tutor shows a diagram on a laptop"
                fill
                preload
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              One child, one dedicated GK tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About GK for Kids"
            title="Learning About India and the World"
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
            eyebrow="GK Topics We Cover"
            title="What Will Students Learn in Online GK Classes?"
            description="Our online GK classes cover different topics according to the student's age, grade, and learning level. Lessons give equal importance to Indian GK and World GK for a balanced understanding."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topicGroups.map((group) => (
              <article
                key={group.title}
                className="surface-card p-6"
              >
                <h3 className="text-xl font-bold text-ink">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {group.description}
                </p>
                <div className="mt-5">
                  <BulletList items={group.topics} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="grades" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="GK for Every Grade"
            title="Online GK Classes According to Grade"
            description="Lessons are designed to grow with the student, from simple general awareness in early classes to detailed Indian and world knowledge in middle school."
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
                <div className="mt-4 space-y-4 text-sm leading-7 text-muted">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-5">
                  <BulletList items={item.topics} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="why-gk" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose One-to-One Online GK Tutoring?"
            title="Personalized Learning at Your Child's Pace"
            description="Every child learns differently. Our personalized GK classes help students learn at their own pace with individual attention and engaging materials."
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
            eyebrow="How Our Online GK Classes Work"
            title="Start Your Child's GK Learning Journey"
            description="Getting started with online GK lessons is simple."
            center
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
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

      <Section id="interesting-learning" className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Make GK Learning Interesting for Kids"
              title="Learning Through Exploration and Fun"
            >
              {interestingParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </SectionHeading>
            <div className="mt-8">
              <BulletList items={learningTools} />
            </div>
          </div>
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

      <Section id="homework-quiz" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Homework and Quiz Preparation"
            title="GK Homework and Quiz Competition Preparation"
            description="Our tutors can help students prepare for school work, quizzes, and general awareness activities."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              Students can receive support with:
            </p>
            <div className="mt-4">
              <BulletList items={homeworkSupport} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="worldwide" className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="GK Learning for Students Worldwide"
            title="Online GK Classes for Students Around the World"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {worldwideParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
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

      <Section id="faqs" className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Online GK Classes"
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

      <Section id="cta" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Start Your Child&apos;s GK Learning Journey
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">Book a Trial Lesson Today</PrimaryLink>
                <SecondaryLink href="/contact">
                  Explore Online GK Classes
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
