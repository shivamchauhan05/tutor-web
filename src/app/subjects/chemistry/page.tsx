import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Chemistry Classes for Kids | Chemistry Tutor Class 1–8",
  description:
    "Make Chemistry simple and fun with personalized one-to-one online Chemistry classes for kids. Learn materials, states of matter, atoms, molecules, elements, and chemical changes from Class 1 to 8.",
  keywords: [
    "Online Chemistry Classes for Kids",
    "Chemistry Tutor for Kids",
    "Online Chemistry Tutor",
    "Chemistry Classes for Class 1 to 8",
    "Chemistry for Kids",
    "Basic Chemistry for Children",
    "One-to-One Chemistry Tutoring",
    "Chemistry Homework Help",
    "Online Science Tutor for Kids",
  ],
};

const heroParagraphs = [
  "Make learning Chemistry simple, fun, and interesting with personalized online Chemistry classes for kids. Our one-to-one online lessons introduce young students to the basic concepts of Chemistry through simple explanations, everyday examples, and interactive learning activities.",
  "From understanding solids, liquids, and gases to exploring atoms, molecules, elements, and chemical changes, students can develop a strong foundation in Chemistry according to their grade level.",
  "Whether your child is learning basic science concepts or needs additional support with school Chemistry, personalized online tutoring can make learning easier and more engaging.",
];

const aboutParagraphs = [
  "Chemistry is a branch of science that helps us understand the materials and substances around us. It explains what things are made of, how they behave, and how they can change.",
  "Children experience Chemistry in everyday life, even when they do not realise it. Learning these simple examples helps children become curious about the world and understand basic scientific ideas.",
  "Our online Chemistry lessons introduce these concepts in an age-appropriate way so students can learn comfortably and build confidence.",
];

const everydayExamples = [
  "Ice melts into water when it gets warmer.",
  "Water changes into steam when heated.",
  "Sugar dissolves in water.",
  "Iron can develop rust over time.",
  "Cooking food causes changes in its properties.",
];

const topicGroups = [
  {
    title: "Basic Materials Around Us",
    description:
      "Children begin by learning about the different materials they see and use every day.",
    topics: [
      "Common materials around us",
      "Natural and man-made materials",
      "Properties of different materials",
      "Hard and soft materials",
      "Transparent, translucent, and opaque objects",
      "Uses of materials in everyday life",
    ],
  },
  {
    title: "States of Matter",
    description:
      "Students learn that matter exists in different forms and that materials can change from one state to another.",
    topics: [
      "Solids, liquids, and gases",
      "Properties of solids",
      "Properties of liquids",
      "Properties of gases",
      "Melting and freezing",
      "Evaporation and condensation",
      "Changes caused by heating and cooling",
    ],
  },
  {
    title: "Water and Air",
    description:
      "Water and air are essential parts of everyday life. Students learn about their basic properties and importance.",
    topics: [
      "Properties and uses of water",
      "Importance of clean water",
      "Different forms of water",
      "Water cycle",
      "Basic properties of air",
      "Importance of air",
      "Air and combustion (at an appropriate grade level)",
    ],
  },
  {
    title: "Elements, Compounds, and Mixtures",
    description:
      "Students are introduced to the basic building blocks of matter and how different substances are formed.",
    topics: [
      "Introduction to elements",
      "Introduction to compounds",
      "What are mixtures?",
      "Differences between elements and compounds",
      "Homogeneous and heterogeneous mixtures (introductory)",
      "Examples of mixtures in everyday life",
    ],
  },
  {
    title: "Atoms and Molecules",
    description:
      "Students in higher primary and middle school grades can explore the basic structure of matter.",
    topics: [
      "Introduction to atoms",
      "Introduction to molecules",
      "Basic atomic structure",
      "Protons, neutrons, and electrons (age-appropriate introduction)",
      "Simple molecular models",
      "Examples of common molecules",
    ],
  },
  {
    title: "Physical and Chemical Changes",
    description:
      "Students learn how materials can change and how physical changes differ from chemical changes.",
    topics: [
      "Introduction to physical changes",
      "Introduction to chemical changes",
      "Melting of ice",
      "Freezing of water",
      "Dissolving substances",
      "Rusting of iron",
      "Burning and cooking as examples of chemical changes",
      "Reversible and irreversible changes",
    ],
  },
  {
    title: "Acids, Bases, and Indicators",
    description:
      "Students explore the basic properties of acids and bases through simple examples and age-appropriate demonstrations.",
    topics: [
      "Introduction to acids",
      "Introduction to bases",
      "Common examples of acids and bases",
      "Natural and synthetic indicators",
      "Litmus paper",
      "Basic introduction to the pH scale",
      "Everyday uses of acidic and basic substances",
    ],
  },
  {
    title: "Metals and Non-Metals",
    description:
      "Students learn about different types of materials and their common properties.",
    topics: [
      "Introduction to metals",
      "Introduction to non-metals",
      "Common properties of metals",
      "Common properties of non-metals",
      "Uses of metals in everyday life",
      "Uses of non-metals in everyday life",
      "Difference between metals and non-metals",
    ],
  },
];

const gradeLevels = [
  {
    level: "Chemistry for Class 1–2",
    grades: "Early Primary",
    paragraphs: [
      "Young learners are introduced to Chemistry through simple observations, everyday materials, and curiosity-based activities.",
      "The focus is on recognising materials, noticing changes around them, and asking simple scientific questions.",
    ],
    topics: [
      "Materials around us",
      "Hard and soft things",
      "Solids and liquids",
      "Water and air",
      "Simple everyday changes",
    ],
  },
  {
    level: "Chemistry for Class 3–5",
    grades: "Primary School",
    paragraphs: [
      "Students explore basic Chemistry concepts through examples, demonstrations, and age-appropriate explanations.",
      "Lessons help children understand states of matter, water, air, and simple physical and chemical changes.",
    ],
    topics: [
      "States of matter",
      "Melting and freezing",
      "Evaporation and condensation",
      "Water cycle",
      "Physical and chemical changes",
      "Basic materials and their uses",
    ],
  },
  {
    level: "Chemistry for Class 6–8",
    grades: "Middle School",
    paragraphs: [
      "Students begin learning more structured Chemistry concepts, including elements, compounds, atoms, molecules, and simple chemical reactions.",
      "Lessons focus on conceptual clarity, scientific vocabulary, and connecting classroom topics with everyday examples.",
    ],
    topics: [
      "Elements, compounds, and mixtures",
      "Atoms and molecules",
      "Acids, bases, and indicators",
      "Metals and non-metals",
      "Physical and chemical changes",
      "Simple chemistry experiments and applications",
    ],
  },
];

const benefits = [
  {
    title: "One-to-One Attention",
    description:
      "Every lesson focuses on one child, allowing the tutor to match explanations to the student's level and learning pace.",
  },
  {
    title: "Beginner-Friendly Explanations",
    description:
      "Concepts are introduced with simple language, everyday examples, and age-appropriate activities that make Chemistry easy to understand.",
  },
  {
    title: "Interactive Online Lessons",
    description:
      "Children learn through visuals, demonstrations, digital whiteboards, and interactive activities that keep lessons engaging.",
  },
  {
    title: "Learn at Your Own Pace",
    description:
      "Students can spend more time on difficult topics and revise concepts whenever additional support is needed.",
  },
  {
    title: "School and Homework Support",
    description:
      "Tutoring can help children understand classroom topics, complete practice questions, and prepare for school assessments.",
  },
  {
    title: "Build Curiosity and Confidence",
    description:
      "Encouraging questions and exploring everyday science helps children develop interest and confidence in Chemistry.",
  },
];

const steps = [
  {
    title: "Step 1 – Share Your Child's Learning Requirements",
    description:
      "Tell us your child's class, curriculum, Chemistry topics, and the areas where support is needed.",
  },
  {
    title: "Step 2 – Find a Suitable Chemistry Tutor",
    description:
      "We help match your child with a tutor based on their academic level and learning goals.",
  },
  {
    title: "Step 3 – Attend Personalized Online Lessons",
    description:
      "Learn through live online sessions with simple explanations, examples, and interactive activities.",
  },
  {
    title: "Step 4 – Practise and Improve",
    description:
      "Reinforce concepts through practice questions, revision, and concept-based activities to strengthen understanding.",
  },
];

const faqs = [
  {
    question: "What is online Chemistry tutoring for kids?",
    answer:
      "Online Chemistry tutoring for kids is a live learning service where children study basic Chemistry concepts with a tutor through one-to-one online lessons. Lessons use simple explanations, everyday examples, and interactive activities suitable for their age and grade.",
  },
  {
    question: "Which classes do these Chemistry classes cover?",
    answer:
      "Our online Chemistry classes are designed for students from Class 1 to Class 8, with lessons adapted to their grade level and school syllabus.",
  },
  {
    question: "Is Chemistry suitable for young children?",
    answer:
      "Yes. Chemistry can be introduced to young children through simple observations, everyday examples, and age-appropriate explanations without complex formulas or equations.",
  },
  {
    question: "Are the lessons one-to-one?",
    answer:
      "Yes. Our tutoring model is built around individual one-to-one lessons so the tutor can focus on your child's questions, learning pace, and academic needs.",
  },
  {
    question: "Can my child get help with school Chemistry and homework?",
    answer:
      "Yes. Students can receive support with classroom topics, homework questions, practice activities, and concept revision based on their syllabus.",
  },
  {
    question: "Do lessons follow my child's school syllabus?",
    answer:
      "Yes. You can share your child's curriculum, class, and chapter requirements so lessons can be planned around their academic syllabus.",
  },
  {
    question: "Can beginners join online Chemistry classes?",
    answer:
      "Yes. Lessons start with fundamental concepts and gradually move towards more advanced topics according to the student's understanding and grade level.",
  },
  {
    question: "Can international students attend online Chemistry classes?",
    answer:
      "Students from different countries can explore online Chemistry tutoring based on their curriculum, time zone, and learning requirements.",
  },
];

const seoSections = [
  {
    id: "personalized-learning",
    heading: "Online Chemistry Tutoring for Personalized Learning",
    paragraphs: [
      "Every child learns differently. Some students need help understanding basic concepts, while others want to explore scientific ideas in more depth.",
      "Online Chemistry tutoring provides lessons based on individual academic needs, so children can focus on difficult topics, ask questions, and practise concepts with personalized guidance.",
    ],
  },
  {
    id: "best-chemistry-tutor",
    heading: "Find the Best Online Chemistry Tutor for Your Child",
    paragraphs: [
      "Choosing a suitable Chemistry tutor can make learning more organised and enjoyable. Look for a tutor who can explain concepts clearly, understand your child's syllabus, and make lessons engaging.",
      "A suitable tutor can help children develop better learning habits and a stronger understanding of Chemistry.",
    ],
  },
  {
    id: "one-to-one-classes",
    heading: "One-to-One Online Chemistry Classes for Kids",
    paragraphs: [
      "One-to-one online Chemistry classes allow children to learn with individual attention instead of following a fixed group pace.",
      "The tutor can focus on the child's questions, explain challenging concepts simply, and provide practice based on their current understanding.",
    ],
  },
  {
    id: "class-1-to-8",
    heading: "Online Chemistry Classes for Class 1 to 8 Students",
    paragraphs: [
      "Chemistry concepts become more detailed as students move from primary to middle school. Our tutoring approach grows with the student at each stage.",
      "Younger students learn through observation and everyday examples, while older students explore elements, compounds, atoms, molecules, and simple chemical changes according to their syllabus.",
    ],
  },
  {
    id: "homework-help",
    heading: "Chemistry Homework Help for School Students",
    paragraphs: [
      "Children may find some Chemistry assignments and questions difficult to solve independently.",
      "Online Chemistry homework help provides step-by-step explanations so students understand the ideas behind the answers instead of simply copying them.",
    ],
  },
  {
    id: "exam-preparation",
    heading: "Online Chemistry Exam Preparation and Revision",
    paragraphs: [
      "Effective Chemistry preparation requires conceptual understanding, regular revision, and practice with different types of questions.",
      "Online tutoring can help students revise important topics, practise questions, and identify areas that need more attention before examinations.",
    ],
  },
  {
    id: "flexible-scheduling",
    heading: "Online Chemistry Tutoring with Flexible Scheduling",
    paragraphs: [
      "Students have different school timings, study routines, and time zones. Online Chemistry tutoring makes it possible to explore learning schedules that suit individual requirements.",
      "Students and parents can discuss preferred lesson timings and academic goals when arranging tutoring sessions.",
    ],
  },
];

const finalCtaParagraphs = [
  "Chemistry becomes easier and more enjoyable when children understand the concepts behind the everyday changes they see around them.",
  "Start learning with personalized one-to-one online Chemistry tutoring and help your child build a strong scientific foundation.",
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

export default function ChemistryPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Chemistry Tutoring for Kids
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online Chemistry Classes for Kids – Learn Chemistry from Class 1
              to 8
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
              <SecondaryLink href="/contact">
                Find an Online Chemistry Tutor
              </SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              One-to-One Learning · Beginner-Friendly Lessons · Flexible
              Scheduling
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
              One child, one dedicated chemistry tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Chemistry for Kids"
            title="What Is Chemistry? A Simple Introduction for Kids"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 surface-card p-6">
            <h3 className="text-lg font-bold text-ink">
              Children experience Chemistry in everyday life, for example:
            </h3>
            <div className="mt-4">
              <BulletList items={everydayExamples} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="topics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Chemistry Topics We Cover"
            title="Chemistry Topics Covered in Our Online Classes"
            description="Our online Chemistry classes introduce important concepts through simple explanations, visual examples, and activities suitable for students in Classes 1–8."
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
            eyebrow="Chemistry for Every Class"
            title="Online Chemistry Classes for Class 1 to 8 Students"
            description="Chemistry concepts become more detailed as students move from primary to middle school. Our tutoring approach can be adapted to each academic level."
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

      <Section id="why-chemistry" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose Our Online Chemistry Classes?"
            title="A Personalized Approach to Chemistry Learning for Kids"
            description="Simple explanations, everyday examples, and individual attention help children learn Chemistry comfortably and build confidence."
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
            eyebrow="How Our Online Chemistry Classes Work"
            title="Start Your Child's Chemistry Learning Journey"
            description="Getting started with online Chemistry lessons is simple."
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
            eyebrow="Chemistry Learning for Students Worldwide"
            title="Online Chemistry Classes for Students Around the World"
            center
          >
            <p>
              Students from different countries follow different educational
              systems and syllabuses. Personalized online Chemistry tutoring can
              help children study according to their curriculum and academic
              requirements.
            </p>
            <p>
              Students can discuss their curriculum, class level, and preferred
              schedule before starting lessons.
            </p>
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
            title="Frequently Asked Questions About Online Chemistry Classes"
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
                Build a Strong Foundation in Chemistry
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
                <SecondaryLink href="/contact">
                  Find Your Chemistry Tutor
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
