import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Science Tutoring | Physics, Chemistry & Biology Tutors",
  description:
    "Learn science with personalized one-to-one online tutoring. Get expert help in Physics, Chemistry, Biology, homework, school subjects, and exam preparation.",
  keywords: [
    "Online Science Tutoring",
    "Online Science Tutor",
    "Science Tutoring Online",
    "Online Science Classes",
    "One-to-One Science Tutoring",
    "Physics Tutor Online",
    "Chemistry Tutor Online",
    "Biology Tutor Online",
    "Science Homework Help",
    "Science Exam Preparation",
    "Private Science Lessons",
  ],
};

const heroParagraphs = [
  "Explore science with personalized one-to-one online tutoring designed to make learning easier, engaging, and meaningful. Our online science tutors help students understand scientific concepts, develop critical thinking skills, and build confidence through interactive lessons tailored to their learning needs.",
  "Whether you need help with school science, homework, difficult concepts, practical understanding, or exam preparation, our tutors provide personalized academic support from anywhere in the world.",
];

const aboutParagraphs = [
  "Science helps students understand the world around them through observation, experimentation, exploration, and logical reasoning. However, many students find scientific concepts difficult when they are taught only through textbooks and memorization.",
  "Our online science tutoring provides students with a personalized learning experience where they can explore scientific concepts, ask questions, and develop a deeper understanding of how things work.",
  "Through individual tutoring sessions, students receive explanations suited to their grade level, learning pace, and academic requirements. From understanding basic scientific principles to exploring advanced topics in Physics, Chemistry, and Biology, our tutors help students develop knowledge and confidence in science.",
  "Our goal is to make science learning more interactive, practical, and enjoyable while helping students improve their academic performance.",
];

const topicGroups = [
  {
    title: "Physics",
    topics: [
      "Motion and Force",
      "Laws of Motion",
      "Work, Energy and Power",
      "Gravity",
      "Electricity and Circuits",
      "Magnetism",
      "Waves and Sound",
      "Light and Optics",
      "Heat and Thermodynamics",
      "Modern Physics",
    ],
  },
  {
    title: "Chemistry",
    topics: [
      "Matter and Its Properties",
      "Atoms and Molecules",
      "Elements and Compounds",
      "Periodic Table",
      "Chemical Reactions",
      "Acids, Bases and Salts",
      "Chemical Bonding",
      "Metals and Non-Metals",
      "Organic Chemistry",
      "Solutions and Chemical Calculations",
    ],
  },
  {
    title: "Biology",
    topics: [
      "Cells and Cell Structure",
      "Human Body Systems",
      "Nutrition and Digestion",
      "Respiration",
      "Genetics and Heredity",
      "Reproduction",
      "Plants and Photosynthesis",
      "Ecology and Ecosystems",
      "Evolution",
      "Microorganisms",
    ],
  },
  {
    title: "General Science",
    topics: [
      "Scientific Method",
      "Environmental Science",
      "Earth and Space",
      "Energy and Its Forms",
      "Everyday Science",
      "Scientific Observation",
      "Basic Experiments and Applications",
    ],
  },
];

const gradeLevels = [
  {
    level: "Primary School",
    grades: "Grades 1–5",
    paragraphs: [
      "Introduce children to basic scientific concepts through simple explanations, everyday examples, observation, and curiosity-based learning.",
      "Topics include plants, animals, the human body, weather, environment, materials, energy, and basic scientific understanding.",
    ],
  },
  {
    level: "Middle School",
    grades: "Grades 6–8",
    paragraphs: [
      "Build a stronger foundation in Physics, Chemistry, and Biology. Students explore scientific principles, learn to connect concepts, and develop reasoning and observation skills.",
    ],
  },
  {
    level: "Secondary School",
    grades: "Grades 9–10",
    paragraphs: [
      "Strengthen understanding of Physics, Chemistry, and Biology concepts. Lessons can include numerical problems, scientific explanations, diagrams, important topics, and exam preparation.",
    ],
  },
  {
    level: "Senior Secondary",
    grades: "Grades 11–12",
    paragraphs: [
      "Receive subject-focused tutoring in advanced Physics, Chemistry, and Biology topics, including conceptual understanding, problem-solving, numerical practice, and preparation for academic examinations.",
    ],
  },
  {
    level: "Higher Education",
    grades: "University Level",
    paragraphs: [
      "Students pursuing selected science-related courses may receive academic support in specific subjects and topics depending on tutor expertise and availability.",
    ],
  },
];

const benefits = [
  {
    title: "One-to-One Attention",
    description:
      "Every session focuses on an individual student, allowing tutors to understand their learning difficulties and provide personalized guidance.",
  },
  {
    title: "Concept-Based Teaching",
    description:
      "Learn scientific principles through clear explanations and understanding rather than relying only on memorization.",
  },
  {
    title: "Interactive Learning",
    description:
      "Explore concepts using diagrams, examples, digital whiteboards, illustrations, and interactive learning tools.",
  },
  {
    title: "Learn at Your Own Pace",
    description:
      "Spend more time on difficult topics and move forward when you understand the concepts.",
  },
  {
    title: "Academic Support",
    description:
      "Get assistance with school lessons, assignments, revision, scientific concepts, and exam preparation.",
  },
  {
    title: "Build Curiosity and Confidence",
    description:
      "Encourage students to ask questions, explore ideas, think critically, and develop an interest in science.",
  },
];

const steps = [
  {
    title: "Step 1 – Share Your Learning Requirements",
    description:
      "Tell us your grade, science subject, curriculum, topics you need help with, and learning goals.",
  },
  {
    title: "Step 2 – Find a Suitable Science Tutor",
    description:
      "We help connect you with a tutor whose expertise and teaching approach match your academic requirements.",
  },
  {
    title: "Step 3 – Attend Personalized Online Lessons",
    description:
      "Learn through live one-to-one sessions with explanations, examples, diagrams, interactive activities, and practice questions.",
  },
  {
    title: "Step 4 – Practice, Review and Improve",
    description:
      "Review concepts, work on challenging questions, strengthen weak areas, and continue improving your understanding through regular guidance.",
  },
];

const worldwideParagraphs = [
  "Science education should not be limited by location. Our online science tutoring is designed to support students in India and internationally through personalized online learning.",
  "Students can attend classes from home, connect with tutors online, and receive academic support according to their curriculum, learning goals, and preferred schedule.",
  "Whether you are studying in India or following an international curriculum, you can explore science learning opportunities and receive individual guidance based on your needs and tutor availability.",
];

const faqs = [
  {
    question: "What is online science tutoring?",
    answer:
      "Online science tutoring is a live learning experience where students study science topics with a tutor through online video sessions. Lessons may include concept explanations, diagrams, examples, practice questions, and academic guidance.",
  },
  {
    question: "Which science subjects do you teach?",
    answer:
      "We provide science tutoring covering General Science, Physics, Chemistry, Biology, and related topics according to students' grade levels and tutor availability.",
  },
  {
    question: "Do you offer science tutoring for Grades 1–12?",
    answer:
      "Yes, our science tutoring is designed for students across primary, middle, secondary, and senior secondary levels, subject to subject and tutor availability.",
  },
  {
    question: "Can I get help with science homework?",
    answer:
      "Yes, students can receive help understanding homework questions, scientific concepts, diagrams, numerical problems, and assignments while developing independent learning skills.",
  },
  {
    question: "Do you offer Physics, Chemistry, and Biology tutoring separately?",
    answer:
      "Yes, students can request individual tutoring in Physics, Chemistry, or Biology depending on their grade, academic requirements, and available tutors.",
  },
  {
    question: "Can science tutoring help me prepare for exams?",
    answer:
      "Yes, tutoring sessions can include concept revision, practice questions, numerical problems, syllabus review, and exam preparation based on your curriculum and goals.",
  },
  {
    question: "Are online science classes one-to-one?",
    answer:
      "Our tutoring model is designed around individual one-to-one lessons, allowing students to receive focused attention and personalized learning support.",
  },
  {
    question: "Can international students join online science classes?",
    answer:
      "Yes, students from different countries can enquire about online science tutoring. Availability and scheduling depend on tutor availability, time zones, and academic requirements.",
  },
];

const seoSections = [
  {
    id: "personalized-learning",
    heading: "Online Science Tutoring for Personalized Learning",
    paragraphs: [
      "Our online science tutoring provides students with an individual learning experience tailored to their academic needs. Tutors explain difficult scientific concepts, help students identify learning gaps, and provide guidance through interactive lessons.",
      "Students can learn comfortably, ask questions freely, and develop a deeper understanding of science with personalized support.",
    ],
  },
  {
    id: "best-science-tutor",
    heading: "Find the Best Online Science Tutor for Your Grade",
    paragraphs: [
      "Finding the right science tutor can help students understand concepts more effectively and develop confidence in their academic abilities. Our tutors provide guidance according to students' grade levels, curriculum, learning pace, and academic goals.",
      "Whether you need support in General Science, Physics, Chemistry, or Biology, you can explore tutoring options based on your requirements.",
    ],
  },
  {
    id: "one-to-one-classes",
    heading: "One-to-One Online Science Classes for Students",
    paragraphs: [
      "Our one-to-one online science classes allow tutors to focus entirely on an individual student's learning needs. Each session can be adjusted according to the student's understanding, strengths, weaknesses, and progress.",
      "Students get the opportunity to ask questions, revisit difficult topics, and participate actively in lessons instead of simply listening to lectures.",
    ],
  },
  {
    id: "online-physics-tutoring",
    heading: "Online Physics Tutoring to Understand Scientific Concepts",
    paragraphs: [
      "Physics explains how the world works through principles related to motion, energy, force, electricity, light, waves, and matter.",
      "Our online Physics tutoring helps students understand concepts through clear explanations, real-world examples, numerical practice, diagrams, and step-by-step problem-solving.",
      "Students can receive support with school Physics, conceptual difficulties, numerical questions, and examination preparation.",
    ],
  },
  {
    id: "online-chemistry-tutoring",
    heading: "Online Chemistry Tutoring for Better Conceptual Understanding",
    paragraphs: [
      "Chemistry involves understanding matter, chemical reactions, elements, compounds, atoms, molecules, and the properties of different substances.",
      "Our online Chemistry tutoring helps students understand chemical concepts, equations, reactions, bonding, periodic trends, and calculations through personalized explanations and practice.",
      "Students can focus on specific Chemistry topics or receive support across their school curriculum.",
    ],
  },
  {
    id: "online-biology-tutoring",
    heading: "Online Biology Tutoring to Explore Life Sciences",
    paragraphs: [
      "Biology helps students understand living organisms, cells, the human body, plants, genetics, ecosystems, and life processes.",
      "Our online Biology tutoring makes complex topics easier through explanations, diagrams, examples, visual learning, and structured revision.",
      "Students can strengthen their understanding of Biology while developing the knowledge required for school lessons, assignments, and examinations.",
    ],
  },
  {
    id: "science-homework-help",
    heading: "Online Science Homework Help for School Students",
    paragraphs: [
      "Students often need additional support when working through scientific concepts, assignments, diagrams, numerical problems, and homework questions.",
      "Our online science homework help provides guidance to understand the problem, learn the correct approach, and develop the ability to solve similar questions independently.",
      "The focus is on learning and understanding rather than simply completing homework.",
    ],
  },
  {
    id: "science-exam-preparation",
    heading: "Online Science Exam Preparation and Revision",
    paragraphs: [
      "Preparing for science examinations requires conceptual understanding, regular practice, and effective revision.",
      "Our online science exam preparation sessions help students review important topics, practice questions, understand difficult concepts, revise their syllabus, and identify areas that require additional attention.",
      "Tutoring can be tailored to the student's examination schedule, curriculum, and academic goals.",
    ],
  },
  {
    id: "private-science-lessons",
    heading: "Private Science Lessons to Improve Academic Performance",
    paragraphs: [
      "Our private science lessons offer individual academic support to students who want to strengthen their understanding, improve grades, or develop a stronger foundation in scientific subjects.",
      "Tutors adapt their teaching methods according to students' needs and provide explanations, practice, and feedback throughout their learning journey.",
      "With personalized guidance and consistent practice, students can develop better learning habits and greater confidence in science.",
    ],
  },
  {
    id: "affordable-flexible-tutoring",
    heading: "Affordable Online Science Tutoring with Flexible Scheduling",
    paragraphs: [
      "Access personalized science tutoring through online lessons that can be scheduled according to your learning requirements and tutor availability.",
      "Our online learning model helps students connect with tutors without travelling, making academic support accessible from different locations around the world.",
      "Students and parents can enquire about tutoring options, schedules, and pricing according to their subject, grade, and learning needs.",
    ],
  },
];

const finalCtaParagraphs = [
  "Every student has the potential to understand science and develop a genuine interest in learning. With the right guidance, interactive lessons, and personalized attention, difficult scientific concepts can become easier to understand.",
  "Start learning with a dedicated science tutor and take the next step toward achieving your academic goals.",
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

export default function SciencePage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Science Tutoring
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online Science Tutoring for Students of All Grades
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
              <SecondaryLink href="/contact">Find a Science Tutor</SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Personalized Lessons · One-to-One Learning · Flexible Scheduling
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
              One student, one dedicated science tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Online Science Tutoring"
            title="Making Science Easier to Understand"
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
            eyebrow="Science Topics We Cover"
            title="Explore Different Areas of Science"
            description="Our online science lessons cover a wide range of topics across different scientific disciplines. Students can receive help with individual topics, school curriculum, assignments, revision, and exam preparation."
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
            eyebrow="Science Tutoring for Every Grade"
            title="Science Learning from Primary to Senior Secondary"
            description="We provide science learning support for students at different academic levels, helping them understand concepts progressively as they advance through school."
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
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="why-science" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose Our Online Science Tutoring?"
            title="A Personalized Approach to Science Learning"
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
            eyebrow="How Our Online Science Classes Work"
            title="Start Your Science Learning Journey"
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
            eyebrow="Science Learning for Students Worldwide"
            title="Learn Science from Anywhere in the World"
            center
          >
            {worldwideParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </SectionHeading>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/tablet-tutoring.webp"
              alt="A young student following a tutor’s lesson on a tablet"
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
            title="Frequently Asked Questions About Science Tutoring"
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
                Build a Strong Foundation in Science with Personalized Learning
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">
                  Book Your Free Science Trial
                </PrimaryLink>
                <SecondaryLink href="/contact">
                  Find Your Science Tutor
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
