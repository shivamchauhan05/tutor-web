import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Physics Tutoring | One-to-One Physics Tutors",
  description:
    "Learn Physics with personalized one-to-one online tutoring. Get help with mechanics, electricity, magnetism, optics, waves, thermodynamics, modern physics, homework, and exam preparation.",
  keywords: [
    "Online Physics Tutoring",
    "Online Physics Tutor",
    "Physics Tutoring Online",
    "Online Physics Classes",
    "One-to-One Physics Tutoring",
    "Physics Homework Help",
    "Physics Exam Preparation",
    "Online Mechanics Tutoring",
    "Electricity and Magnetism Tutor",
    "Physics Tutor for Class 11 and 12",
    "Private Physics Lessons",
  ],
};

const heroParagraphs = [
  "Learn Physics with personalized one-to-one online tutoring designed to make complex scientific concepts easier to understand. Our online physics lessons help students develop strong fundamentals, improve problem-solving skills, and build confidence in the subject.",
  "Whether you need help with school Physics, numerical problems, important formulas, homework, or exam preparation, personalized online tutoring can support your learning goals.",
];

const aboutParagraphs = [
  "Physics is a branch of science that helps us understand how the natural world works. It explains the behaviour of matter, energy, motion, forces, light, sound, electricity, and many other phenomena we experience in everyday life.",
  "From understanding how vehicles move to learning how electricity powers our homes, Physics helps explain the principles behind modern technology and everyday activities.",
  "A strong foundation in Physics can also help students prepare for higher education and careers in engineering, technology, research, and other scientific fields.",
];

const physicsSkills = [
  "Logical and analytical thinking",
  "Mathematical and numerical problem-solving",
  "Scientific reasoning and observation",
  "Understanding of real-world applications",
  "Ability to solve complex academic problems",
];

const topicGroups = [
  {
    title: "Mechanics",
    description:
      "Mechanics explains the motion of objects and the forces that affect them. It is one of the most important areas of Physics.",
    topics: [
      "Motion and its types",
      "Distance, displacement, speed, and velocity",
      "Acceleration and equations of motion",
      "Newton's laws of motion",
      "Force and momentum",
      "Work, energy, and power",
      "Gravitation and gravity",
      "Circular motion",
      "Friction and equilibrium",
    ],
  },
  {
    title: "Electricity and Magnetism",
    description:
      "This area of Physics explains electric charges, electrical circuits, magnetic fields, and their practical applications.",
    topics: [
      "Electric charge and electric current",
      "Voltage and resistance",
      "Ohm's law",
      "Series and parallel circuits",
      "Electrical power and energy",
      "Magnetic fields",
      "Electromagnetism",
      "Electromagnetic induction",
      "Electric motors and generators",
    ],
  },
  {
    title: "Light and Optics",
    description:
      "Optics focuses on the behaviour of light and how it interacts with different materials.",
    topics: [
      "Reflection of light",
      "Refraction of light",
      "Laws of reflection and refraction",
      "Mirrors and lenses",
      "Image formation",
      "Dispersion of light",
      "Human eye and vision",
      "Optical instruments",
    ],
  },
  {
    title: "Waves and Sound",
    description:
      "Waves and sound help students understand how energy travels through different mediums and through space.",
    topics: [
      "Types of waves",
      "Transverse and longitudinal waves",
      "Wave speed, frequency, and wavelength",
      "Sound waves",
      "Echo and reflection of sound",
      "Characteristics of sound",
      "Resonance",
      "Doppler effect (at relevant levels)",
    ],
  },
  {
    title: "Heat and Thermodynamics",
    description:
      "Thermodynamics explains heat, temperature, and the relationship between heat and energy.",
    topics: [
      "Heat and temperature",
      "Thermal expansion",
      "Specific heat capacity",
      "Change of state",
      "Heat transfer",
      "Conduction, convection, and radiation",
      "Laws of thermodynamics",
      "Internal energy",
    ],
  },
  {
    title: "Modern Physics",
    description:
      "Modern Physics introduces students to important scientific ideas that explain matter and energy at atomic and subatomic levels.",
    topics: [
      "Atomic structure",
      "Photoelectric effect",
      "Quantum theory basics",
      "Nuclear physics",
      "Radioactivity",
      "Nuclear fission and fusion",
      "Semiconductor basics",
      "Introduction to relativity",
    ],
  },
];

const gradeLevels = [
  {
    level: "Physics for Grades 6–8",
    grades: "Middle School",
    paragraphs: [
      "Students begin learning the fundamental concepts of science and Physics.",
      "The focus is on building curiosity and understanding basic concepts through simple explanations and examples.",
    ],
    topics: [
      "Force and motion",
      "Light and sound",
      "Electricity and circuits",
      "Heat and temperature",
      "Basic scientific measurements",
      "Everyday applications of Physics",
    ],
  },
  {
    level: "Physics for Grades 9–10",
    grades: "Secondary School",
    paragraphs: [
      "Students study more detailed Physics concepts and begin solving numerical problems.",
      "Tutoring can focus on conceptual clarity, formula application, numerical practice, and school examinations.",
    ],
    topics: [
      "Motion and equations of motion",
      "Laws of motion",
      "Gravitation",
      "Work and energy",
      "Sound",
      "Light and reflection",
      "Electricity",
      "Magnetic effects of electric current",
    ],
  },
  {
    level: "Physics for Grades 11–12",
    grades: "Senior Secondary",
    paragraphs: [
      "Senior secondary Physics requires a deeper understanding of concepts, mathematical applications, and problem-solving techniques.",
      "Students can receive support with difficult concepts, numerical questions, revision, and examination preparation according to their syllabus.",
    ],
    topics: [
      "Kinematics",
      "Laws of motion",
      "Work, energy, and power",
      "Rotational motion",
      "Gravitation",
      "Thermodynamics",
      "Oscillations and waves",
      "Electrostatics",
      "Current electricity",
      "Magnetism",
      "Electromagnetic induction",
      "Optics",
      "Dual nature of matter",
      "Atoms and nuclei",
      "Semiconductor electronics",
    ],
  },
  {
    level: "Physics for Higher Education",
    grades: "University Level",
    paragraphs: [
      "Students studying introductory college-level Physics may need help with selected topics such as classical mechanics, electromagnetism, thermodynamics, waves, optics, and modern Physics.",
      "Lesson availability can be matched to the student's specific course and learning requirements.",
    ],
    topics: [],
  },
];

const benefits = [
  {
    title: "Individual Attention",
    description:
      "One-to-one lessons allow the tutor to focus on one student's questions, academic level, and learning requirements.",
  },
  {
    title: "Clear Concept Explanations",
    description:
      "Difficult topics can be explained step by step with examples, diagrams, and practical applications.",
  },
  {
    title: "Numerical Problem-Solving",
    description:
      "Students can practise Physics numericals and learn how to select the correct formulas and apply them accurately.",
  },
  {
    title: "Learn at Your Own Pace",
    description:
      "Students can spend more time on challenging topics and revise concepts whenever additional support is needed.",
  },
  {
    title: "Academic and Homework Support",
    description:
      "Tutoring can help students understand classroom topics, complete practice questions, and prepare for school assessments.",
  },
  {
    title: "Build Confidence in Physics",
    description:
      "Regular practice and clear explanations can help students become more comfortable with Physics concepts.",
  },
];

const steps = [
  {
    title: "Step 1 – Share Your Learning Requirements",
    description:
      "Tell us your grade, curriculum, Physics topics, and the areas where you need support.",
  },
  {
    title: "Step 2 – Find a Suitable Physics Tutor",
    description:
      "We help match students with a tutor based on their academic requirements and learning goals.",
  },
  {
    title: "Step 3 – Attend Personalized Online Lessons",
    description:
      "Learn through live online sessions focused on your selected topics and questions.",
  },
  {
    title: "Step 4 – Practise and Improve",
    description:
      "Work on numerical problems, assignments, revision exercises, and concept-based questions to strengthen your understanding.",
  },
];

const worldwideParagraphs = [
  "Students from different countries may follow different educational systems and Physics syllabuses. Personalized online tutoring can help learners study according to their school curriculum and academic requirements.",
  "Students can discuss their curriculum, grade level, preferred schedule, and learning objectives before starting lessons.",
];

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Other international locations",
];

const problemSolvingSkills = [
  "Understand the meaning behind Physics formulas.",
  "Identify the correct information in numerical questions.",
  "Choose suitable equations for different problems.",
  "Understand diagrams, graphs, and scientific representations.",
  "Connect theoretical concepts with real-life examples.",
  "Practise questions from different difficulty levels.",
];

const homeworkSupport = [
  "Understanding Physics homework questions",
  "Solving numerical problems step by step",
  "Revising important formulas and concepts",
  "Practising chapter-wise questions",
  "Understanding diagrams and derivations",
  "Preparing for school tests and examinations",
  "Identifying topics that need more practice",
];

const faqs = [
  {
    question: "What is online Physics tutoring?",
    answer:
      "Online Physics tutoring is a learning service where students study Physics with a tutor through live online lessons. Students can receive individual guidance, understand difficult concepts, practise numerical problems, and prepare for examinations.",
  },
  {
    question: "Can I find an online Physics tutor for Class 11 and 12?",
    answer:
      "Yes. Students in Classes 11 and 12 can look for personalized Physics tutoring covering topics such as Mechanics, Thermodynamics, Electricity, Magnetism, Optics, and Modern Physics.",
  },
  {
    question: "Do online Physics classes cover numerical problems?",
    answer:
      "Yes. Lessons can include step-by-step numerical problem-solving, formula application, mathematical calculations, and practice questions.",
  },
  {
    question: "Can I get help with Physics homework?",
    answer:
      "Students can receive guidance with Physics assignments, textbook questions, numerical problems, and difficult concepts.",
  },
  {
    question: "Are one-to-one Physics classes suitable for beginners?",
    answer:
      "Yes. Personalized lessons can start with fundamental concepts and gradually move towards more advanced topics according to the student's learning level.",
  },
  {
    question: "Can I study Physics according to my school syllabus?",
    answer:
      "Students can share their curriculum, grade, and chapter requirements so that lessons can be planned around their academic syllabus.",
  },
  {
    question: "Can online Physics tutoring help with exam preparation?",
    answer:
      "Yes. Students can revise chapters, practise important questions, strengthen concepts, and work on numerical problems as part of their examination preparation.",
  },
  {
    question: "Can international students attend online Physics classes?",
    answer:
      "Students from different countries can explore online tutoring based on their curriculum, time zone, and learning requirements.",
  },
];

const seoSections = [
  {
    id: "personalized-learning",
    heading: "Online Physics Tutoring for Personalized Learning",
    paragraphs: [
      "Every student learns Physics differently. Some students need help understanding basic concepts, while others want to improve their numerical problem-solving skills.",
      "Online Physics tutoring provides an opportunity to receive lessons based on individual academic needs. Students can focus on difficult chapters, ask questions, and practise concepts with personalized guidance.",
    ],
  },
  {
    id: "best-physics-tutor",
    heading: "Find the Best Online Physics Tutor for Your Learning Needs",
    paragraphs: [
      "Choosing a suitable Physics tutor can make learning more organised and effective. Students should look for a tutor who can explain concepts clearly, understand their academic syllabus, and provide support with numerical questions.",
      "A suitable tutor can help students develop better learning habits and improve their understanding of Physics.",
    ],
  },
  {
    id: "one-to-one-classes",
    heading: "One-to-One Online Physics Classes for Students",
    paragraphs: [
      "One-to-one online Physics classes allow students to learn through individual attention instead of following a fixed group learning pace.",
      "The tutor can focus on the student's questions, explain challenging concepts, and provide practice based on their current understanding. This approach is useful for students who need additional academic support.",
    ],
  },
  {
    id: "online-mechanics-tutoring",
    heading: "Online Mechanics Tutoring to Understand Motion and Forces",
    paragraphs: [
      "Mechanics is a fundamental part of Physics that explains motion, force, energy, and the behaviour of objects.",
      "Online Mechanics tutoring can help students understand topics such as Newton's laws, velocity, acceleration, momentum, gravitation, and rotational motion. Step-by-step explanations and numerical practice can help make these concepts easier to understand.",
    ],
  },
  {
    id: "electricity-magnetism-tutoring",
    heading: "Online Electricity and Magnetism Tutoring",
    paragraphs: [
      "Electricity and Magnetism are important Physics topics that explain electric charges, circuits, magnetic fields, and electromagnetic effects.",
      "Students can receive support with Ohm's law, resistance, current electricity, electric power, magnetic fields, and electromagnetic induction. Personalized lessons can help students understand formulas and their practical applications.",
    ],
  },
  {
    id: "class-9-10",
    heading: "Online Physics Classes for Class 9 and 10 Students",
    paragraphs: [
      "Students in Classes 9 and 10 study important Physics concepts that build the foundation for senior secondary science.",
      "Online Physics classes can cover motion, force, gravitation, work and energy, sound, light, electricity, and magnetism according to the student's syllabus. Regular practice can help students improve their conceptual understanding and examination preparation.",
    ],
  },
  {
    id: "class-11-12",
    heading: "Online Physics Tutoring for Class 11 and 12 Students",
    paragraphs: [
      "Class 11 and 12 Physics includes advanced concepts that require logical thinking and regular numerical practice.",
      "Students can receive support with Mechanics, Thermodynamics, Electrostatics, Current Electricity, Magnetism, Optics, and Modern Physics. Personalized tutoring can help learners understand difficult chapters and prepare for school-level examinations.",
    ],
  },
  {
    id: "homework-help",
    heading: "Physics Homework Help Online for School Students",
    paragraphs: [
      "Students may find certain Physics assignments and numerical questions difficult to solve independently.",
      "Online Physics homework help can provide step-by-step explanations so students understand the methods used to reach an answer. The focus should be on learning the concepts rather than simply copying solutions.",
    ],
  },
  {
    id: "exam-preparation",
    heading: "Online Physics Exam Preparation and Revision",
    paragraphs: [
      "Effective Physics exam preparation requires conceptual understanding, formula revision, and consistent problem-solving practice.",
      "Online tutoring can help students revise important chapters, practise numerical questions, understand derivations, and identify areas that require additional attention before examinations.",
    ],
  },
  {
    id: "private-lessons",
    heading: "Private Physics Lessons to Improve Problem-Solving Skills",
    paragraphs: [
      "Private Physics lessons provide students with an opportunity to focus on their individual learning challenges.",
      "Students can work on difficult numerical problems, understand scientific principles, and practise questions with guidance. Lessons can be adjusted to match the student's current academic level and learning objectives.",
    ],
  },
  {
    id: "flexible-scheduling",
    heading: "Online Physics Tutoring with Flexible Scheduling",
    paragraphs: [
      "Students have different school timings, study routines, and time zones. Online Physics tutoring makes it possible to explore learning schedules that suit individual requirements.",
      "Students can discuss their preferred lesson timings and academic goals when arranging tutoring sessions.",
    ],
  },
];

const finalCtaParagraphs = [
  "Physics becomes easier when students understand the concepts behind the formulas and learn how to apply them to real-world problems.",
  "Start learning with personalized one-to-one online Physics tutoring and take the next step towards stronger scientific understanding.",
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

export default function PhysicsPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Physics Tutoring
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online Physics Tutoring for Students of All Grades
            </h1>
            {heroParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 max-w-2xl text-lg leading-8 text-muted"
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
              Study important Physics topics such as Mechanics, Motion, Force,
              Electricity, Magnetism, Light, Waves, Thermodynamics, and Modern
              Physics with lessons based on your academic level and learning
              requirements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
              <SecondaryLink href="/contact">
                Find an Online Physics Tutor
              </SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Personalized Learning · One-to-One Classes · Flexible Scheduling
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
              One student, one dedicated physics tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Physics"
            title="What Is Physics and Why Is It Important?"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 surface-card p-6">
            <h3 className="text-lg font-bold text-ink">
              Learning Physics develops several important skills:
            </h3>
            <div className="mt-4">
              <BulletList items={physicsSkills} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="topics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Physics Topics We Cover"
            title="Physics Topics Covered in Our Online Classes"
            description="Our online Physics tutoring covers important topics from basic concepts to advanced school-level subjects. Lessons can be adjusted according to the student's grade, syllabus, and learning needs."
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
            eyebrow="Physics for Every Grade"
            title="Online Physics Tutoring for Different Grade Levels"
            description="Physics concepts become more advanced as students progress through school. Our tutoring approach can be adapted to different academic levels."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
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
                {item.topics.length > 0 ? (
                  <div className="mt-5">
                    <BulletList items={item.topics} />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="why-physics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose One-to-One Online Physics Tutoring?"
            title="A Personalized Approach to Physics Learning"
            description="Physics can become challenging when students try to memorise formulas without understanding the concepts behind them. Personalized tutoring gives students an opportunity to learn at a pace that suits them."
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
            eyebrow="How Our Online Physics Tutoring Works"
            title="Start Your Physics Learning Journey"
            description="Getting started with online Physics lessons is simple."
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
          <div>
            <SectionHeading
              eyebrow="Physics Learning for Students Worldwide"
              title="Online Physics Learning for Students Around the World"
            >
              {worldwideParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </SectionHeading>
            <div className="mt-8">
              <BulletList items={countries} />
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

      <Section id="problem-solving" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Problem-Solving Skills"
            title="Improve Your Physics Problem-Solving Skills"
            description="Physics is not only about remembering definitions and formulas. It is about understanding why something happens and applying scientific principles to solve problems."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              A structured learning approach can help students:
            </p>
            <div className="mt-4">
              <BulletList items={problemSolvingSkills} />
            </div>
          </div>
          <p className="mt-8 text-base leading-8 text-muted">
            Consistent practice and concept-based learning can make Physics
            easier to understand over time.
          </p>
        </div>
      </Section>

      <Section id="homework-exam" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Homework Help and Exam Preparation"
            title="Physics Homework Help and Exam Preparation"
            description="Students often need additional support when preparing for school examinations, completing assignments, or revising difficult chapters."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              Online Physics tutoring can provide guidance with:
            </p>
            <div className="mt-4">
              <BulletList items={homeworkSupport} />
            </div>
          </div>
          <p className="mt-8 text-base leading-8 text-muted">
            The learning approach can be adjusted according to the student&apos;s
            examination pattern and syllabus.
          </p>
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
            title="Frequently Asked Questions About Online Physics Tutoring"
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
                Build a Strong Foundation in Physics
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
                <SecondaryLink href="/contact">Find Your Physics Tutor</SecondaryLink>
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
