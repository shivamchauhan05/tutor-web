import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Biology Classes for Kids | Biology Tutor Class 1–8",
  description:
    "Discover life science with personalized one-to-one online Biology classes for kids. Learn about plants, animals, the human body, cells, food chains, and ecosystems from Class 1 to 8.",
  keywords: [
    "Online Biology Classes for Kids",
    "Biology Tutor for Kids",
    "Online Biology Tutor",
    "Biology Classes for Class 1 to 8",
    "Biology for Kids",
    "Basic Biology for Children",
    "One-to-One Biology Tutoring",
    "Biology Homework Help",
    "Online Science Tutor for Kids",
  ],
};

const heroParagraphs = [
  "Help your child discover the fascinating world of living things with personalized online Biology classes for kids. Our one-to-one online lessons introduce children to plants, animals, the human body, nature, and the environment through simple explanations and engaging learning activities.",
  "From understanding how plants grow to exploring the human body, animal life, food chains, and ecosystems, students can develop a strong foundation in Biology according to their grade level.",
  "Whether your child is learning basic life science concepts or needs additional support with school Biology, personalized online tutoring can make learning easier, more interesting, and enjoyable.",
];

const aboutParagraphs = [
  "Biology is the branch of science that studies living organisms, including humans, animals, and plants. It helps us understand how living things grow, survive, reproduce, and interact with their surroundings.",
  "Children can discover Biology through things they see every day. Learning Biology helps children understand life around them and develop curiosity about nature and the environment.",
];

const everydayExamples = [
  "Plants need sunlight, water, and air to grow.",
  "Humans need food, water, and oxygen to survive.",
  "Animals live in different habitats.",
  "Birds use their wings to fly.",
  "Roots help plants absorb water from the soil.",
  "Our body uses different organs to perform important functions.",
];

const topicGroups = [
  {
    title: "Human Body and Its Functions",
    description:
      "Students learn about the different parts of the human body and how they work together.",
    topics: [
      "External parts of the human body",
      "Internal organs",
      "Skeletal system",
      "Muscular system",
      "Digestive system",
      "Respiratory system",
      "Circulatory system",
      "Nervous system",
      "Brain and its functions",
      "Sense organs",
      "Basic health and hygiene",
    ],
  },
  {
    title: "Plants and Their Parts",
    description:
      "Children explore the world of plants and understand how plants grow and survive.",
    topics: [
      "Different types of plants",
      "Parts of a plant",
      "Roots, stems, leaves, and flowers",
      "Functions of plant parts",
      "Photosynthesis (basic introduction)",
      "Seed germination",
      "Plant growth",
      "Reproduction in plants (age-appropriate introduction)",
      "Uses of plants in everyday life",
    ],
  },
  {
    title: "Animals and Their Habitats",
    description:
      "Students learn about different animals, their characteristics, and the places where they live.",
    topics: [
      "Domestic and wild animals",
      "Types of animals",
      "Herbivores, carnivores, and omnivores",
      "Animal habitats",
      "Adaptations in animals",
      "Land and aquatic animals",
      "Birds and insects",
      "Life cycles of animals",
      "Food habits of animals",
      "Animal protection and conservation",
    ],
  },
  {
    title: "Food and Nutrition",
    description:
      "Students understand why food is important and how different nutrients help the human body.",
    topics: [
      "Importance of food",
      "Sources of food",
      "Plant-based and animal-based foods",
      "Carbohydrates",
      "Proteins",
      "Fats",
      "Vitamins and minerals",
      "Balanced diet",
      "Healthy eating habits",
      "Food digestion (basic introduction)",
    ],
  },
  {
    title: "Cells and Living Organisms",
    description:
      "Students in higher primary and middle school grades can explore the basic building blocks of life.",
    topics: [
      "Living and non-living things",
      "Characteristics of living organisms",
      "Introduction to cells",
      "Basic structure of a cell",
      "Plant and animal cells",
      "Cell membrane, cytoplasm, and nucleus",
      "Unicellular and multicellular organisms",
      "Basic functions of cells",
    ],
  },
  {
    title: "Environment and Ecosystems",
    description:
      "Children learn how living things interact with each other and their surroundings.",
    topics: [
      "Natural environment",
      "Components of the environment",
      "Ecosystems",
      "Food chains",
      "Food webs (basic introduction)",
      "Producers, consumers, and decomposers",
      "Natural resources",
      "Pollution",
      "Environmental protection",
      "Conservation of plants and animals",
    ],
  },
  {
    title: "Microorganisms and Health",
    description:
      "Students explore tiny living organisms and understand their importance in everyday life.",
    topics: [
      "Introduction to microorganisms",
      "Bacteria",
      "Fungi",
      "Viruses (basic educational introduction)",
      "Useful and harmful microorganisms",
      "Personal hygiene",
      "Common diseases and prevention",
      "Cleanliness and healthy habits",
      "Importance of vaccination (age-appropriate introduction)",
    ],
  },
  {
    title: "Reproduction and Life Cycles",
    description:
      "Students learn how living organisms grow and how new life develops.",
    topics: [
      "Growth and development",
      "Life cycle of plants",
      "Life cycle of butterflies",
      "Life cycle of frogs",
      "Reproduction in plants",
      "Basic reproduction in animals",
      "Stages of human growth (age-appropriate and curriculum-based)",
    ],
  },
];

const gradeLevels = [
  {
    level: "Biology for Class 1–2",
    grades: "Early Primary",
    paragraphs: [
      "Young learners begin exploring living things and the natural world through simple observations.",
      "The focus is on observation, curiosity, and understanding the world around them.",
    ],
    topics: [
      "Parts of the human body",
      "Five sense organs",
      "Different types of animals",
      "Common plants and flowers",
      "Food and healthy habits",
      "Living and non-living things",
      "Importance of water and cleanliness",
      "Basic needs of living things",
    ],
  },
  {
    level: "Biology for Class 3–5",
    grades: "Primary School",
    paragraphs: [
      "Students begin learning more organised concepts about plants, animals, the human body, and the environment.",
      "The focus is on building scientific understanding through familiar examples and diagrams.",
    ],
    topics: [
      "Parts and functions of plants",
      "Animal habitats",
      "Food and nutrition",
      "Human body systems (basic introduction)",
      "Food chains",
      "Life cycles of plants and animals",
      "Adaptations in animals",
      "Environmental awareness",
      "Health and hygiene",
    ],
  },
  {
    level: "Biology for Class 6–8",
    grades: "Middle School",
    paragraphs: [
      "Students explore more detailed life science concepts and develop a stronger understanding of living organisms.",
      "Lessons can be aligned with the student's school curriculum and academic requirements.",
    ],
    topics: [
      "Classification of living organisms",
      "Cell structure and functions",
      "Plant and animal cells",
      "Nutrition in plants and animals",
      "Respiration",
      "Transportation in living organisms",
      "Reproduction in plants and animals",
      "Microorganisms",
      "Ecosystems and food chains",
      "Conservation of plants and animals",
      "Human body systems",
    ],
  },
];

const benefits = [
  {
    title: "Individual Attention",
    description:
      "One-to-one lessons allow tutors to focus on a child's questions, understanding, and learning requirements.",
  },
  {
    title: "Simple Concept Explanations",
    description:
      "Complex biological concepts can be explained using familiar examples, diagrams, and illustrations.",
  },
  {
    title: "Visual Learning",
    description:
      "Pictures, labelled diagrams, and visual explanations can help children understand plants, animals, cells, and body systems.",
  },
  {
    title: "Grade-Based Learning",
    description:
      "Lessons can be adjusted according to the student's class, school syllabus, and academic level.",
  },
  {
    title: "Homework Support",
    description:
      "Students can receive guidance with Biology assignments, textbook questions, diagrams, and revision.",
  },
  {
    title: "Build Interest in Science",
    description:
      "Learning about living organisms and nature can encourage children to explore, observe, and ask scientific questions.",
  },
];

const steps = [
  {
    title: "Step 1 – Share Your Child's Learning Requirements",
    description:
      "Tell us your child's class, school curriculum, Biology topics, and areas where they need additional support.",
  },
  {
    title: "Step 2 – Find a Suitable Biology Tutor",
    description:
      "We help match students with a tutor according to their grade level and learning requirements.",
  },
  {
    title: "Step 3 – Attend Personalized Online Lessons",
    description:
      "Students learn through live online sessions with explanations and visual learning resources.",
  },
  {
    title: "Step 4 – Practise and Improve",
    description:
      "Children can revise concepts, practise questions, understand diagrams, and strengthen their knowledge with guided support.",
  },
];

const everydayLearning = [
  {
    title: "Growing Plants",
    description: "Understand how plants need sunlight, water, and air.",
  },
  {
    title: "Eating Food",
    description: "Learn why the human body needs nutrients.",
  },
  {
    title: "Breathing",
    description: "Understand the basic function of the respiratory system.",
  },
  {
    title: "Butterfly Life Cycle",
    description: "Explore how a caterpillar develops into a butterfly.",
  },
  {
    title: "Healthy Habits",
    description: "Learn why cleanliness and hygiene are important.",
  },
  {
    title: "Food Chains",
    description: "Understand how living organisms depend on each other.",
  },
];

const homeworkSupport = [
  "Understanding Biology textbook chapters",
  "Learning important scientific definitions",
  "Labelled diagrams of plants and organs",
  "Understanding life cycles",
  "Answering concept-based questions",
  "Completing school assignments",
  "Practising worksheets",
  "Revising important topics",
  "Preparing for classroom tests",
];

const worldwideParagraphs = [
  "Children from different countries may follow different educational systems and Biology syllabuses.",
  "Our online Biology tutoring is designed for students who want personalized learning support from different locations. Parents can share their child's grade, curriculum, preferred schedule, and learning requirements before starting lessons.",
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

const faqs = [
  {
    question: "What are online Biology classes for kids?",
    answer:
      "Online Biology classes for kids introduce children to living organisms, plants, animals, the human body, and the environment through personalized online lessons.",
  },
  {
    question: "Can my child learn Biology online from Class 1?",
    answer:
      "Yes. Young children can begin learning basic Biology concepts such as body parts, sense organs, plants, animals, and living and non-living things.",
  },
  {
    question: "Do you provide online Biology tutoring for Class 6, 7, and 8?",
    answer:
      "Students in Classes 6, 7, and 8 can explore lessons covering cells, nutrition, respiration, microorganisms, reproduction, and other life science topics according to their school curriculum.",
  },
  {
    question: "Can my child learn about the human body online?",
    answer:
      "Yes. Children can learn about body parts, sense organs, internal organs, and basic body systems through age-appropriate explanations and diagrams.",
  },
  {
    question: "Are online Biology classes suitable for beginners?",
    answer:
      "Yes. Lessons can begin with basic concepts about plants, animals, and living things before gradually introducing more detailed topics.",
  },
  {
    question: "Can my child get help with Biology homework?",
    answer:
      "Yes. Students can receive guidance with textbook questions, diagrams, definitions, worksheets, and school assignments.",
  },
  {
    question: "Can Biology classes follow my child's school syllabus?",
    answer:
      "Parents can share their child's grade, curriculum, and chapter requirements so lessons can be planned according to their academic needs.",
  },
  {
    question: "Are online Biology lessons one-to-one?",
    answer:
      "Our tutoring model focuses on personalized one-to-one learning, subject to tutor availability and lesson arrangements.",
  },
  {
    question: "Can international students join online Biology classes?",
    answer:
      "Students from different countries can explore online Biology tutoring according to their curriculum, time zone, and learning requirements.",
  },
];

const seoSections = [
  {
    id: "world-of-living-things",
    heading: "Online Biology Classes for Kids to Explore the World of Living Things",
    paragraphs: [
      "Biology helps children understand the living world around them. Online Biology classes for kids introduce important concepts about plants, animals, the human body, and nature through simple explanations and visual learning.",
      "Students can develop scientific curiosity and build a strong foundation in life science.",
    ],
  },
  {
    id: "best-biology-tutor",
    heading: "Find the Best Online Biology Tutor for Class 1 to 8",
    paragraphs: [
      "Finding a suitable Biology tutor can help children understand life science concepts more comfortably. A tutor who explains topics through simple examples, labelled diagrams, and age-appropriate activities can make learning more engaging.",
      "Parents can explore personalized online Biology tutoring based on their child's grade and academic requirements.",
    ],
  },
  {
    id: "primary-school",
    heading: "One-to-One Online Biology Tutoring for Primary School Students",
    paragraphs: [
      "One-to-one Biology tutoring gives primary school students individual attention and the opportunity to ask questions freely.",
      "Lessons can focus on plants, animals, human body parts, food, and the environment. Personalized explanations help children learn according to their understanding and pace.",
    ],
  },
  {
    id: "human-body",
    heading: "Online Human Body Lessons for Kids",
    paragraphs: [
      "Learning about the human body helps children understand how different organs and body systems work.",
      "Online lessons can introduce topics such as sense organs, the skeletal system, digestion, breathing, and the circulatory system through simple explanations and visual diagrams.",
    ],
  },
  {
    id: "class-3-4-5",
    heading: "Online Biology Classes for Class 3, 4, and 5",
    paragraphs: [
      "Students in Classes 3, 4, and 5 can explore important Biology concepts through structured online lessons.",
      "Topics may include plants, animals, food and nutrition, human body parts, life cycles, and environmental awareness. Learning through familiar examples helps children develop a better understanding of life science.",
    ],
  },
  {
    id: "class-6",
    heading: "Online Biology Tutor for Class 6 Students",
    paragraphs: [
      "Class 6 students begin developing a stronger foundation in Biology through topics related to living organisms, plants, animals, and the human body.",
      "Personalized online lessons can help students understand basic biological concepts, diagrams, and textbook questions according to their school curriculum.",
    ],
  },
  {
    id: "class-7",
    heading: "Online Biology Classes for Class 7 Students",
    paragraphs: [
      "Class 7 students can explore more detailed topics related to nutrition, respiration, transportation in living organisms, and plant and animal life, depending on their curriculum.",
      "Online Biology tutoring can help students understand scientific terms, biological processes, and chapter-based questions.",
    ],
  },
  {
    id: "class-8",
    heading: "Online Biology Tutor for Class 8 Students",
    paragraphs: [
      "Class 8 Biology may introduce students to cells, microorganisms, reproduction, conservation, and other life science concepts, depending on their school syllabus.",
      "Personalized online tutoring can help students understand important topics and prepare for school assessments.",
    ],
  },
  {
    id: "homework-help",
    heading: "Biology Homework Help Online for Kids",
    paragraphs: [
      "Children may sometimes find Biology diagrams, scientific definitions, and textbook questions difficult to understand.",
      "Online Biology homework help can guide students through assignments, labelled diagrams, worksheets, and chapter exercises while encouraging independent learning.",
    ],
  },
  {
    id: "interactive-lessons",
    heading: "Interactive Biology Lessons for Better Learning",
    paragraphs: [
      "Interactive Biology lessons can make learning more engaging through labelled diagrams, illustrations, visual explanations, and real-life examples.",
      "Students can explore the human body, plant structures, animal habitats, and ecosystems while developing a better understanding of living organisms.",
    ],
  },
  {
    id: "flexible-scheduling",
    heading: "Online Biology Tutoring with Flexible Scheduling",
    paragraphs: [
      "Parents often look for convenient learning options that fit their child's school routine.",
      "Online Biology tutoring allows families to explore suitable lesson timings and personalized academic support. Parents can discuss their child's learning requirements and available tutoring options before arranging lessons.",
    ],
  },
];

const finalCtaParagraphs = [
  "Help your child understand the fascinating world of plants, animals, the human body, and nature through personalized online Biology classes.",
  "Build curiosity, develop scientific understanding, and make learning more enjoyable with one-to-one online tutoring.",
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

export default function BiologyPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Biology Tutoring for Kids
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online Biology Classes for Kids – Learn Biology from Class 1 to 8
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
                Find an Online Biology Tutor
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
                src="/images/primary-tutoring.webp"
                alt="A young student writing in a notebook while a tutor shows a diagram on a laptop"
                fill
                preload
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              One child, one dedicated biology tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Biology for Kids"
            title="What Is Biology? A Simple Introduction for Kids"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 surface-card p-6">
            <h3 className="text-lg font-bold text-ink">
              Children can discover Biology through things they see every day,
              for example:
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
            eyebrow="Biology Topics We Cover"
            title="Biology Topics Covered in Our Online Classes"
            description="Our online Biology tutoring introduces important life science concepts through simple explanations, diagrams, examples, and grade-appropriate activities."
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
            eyebrow="Biology for Every Class"
            title="Online Biology Classes for Different Grade Levels"
            description="Children develop their understanding of life science as they progress through school. Our online Biology tutoring can be adjusted according to the student's grade, curriculum, and learning needs."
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

      <Section id="why-biology" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose One-to-One Online Biology Classes for Kids?"
            title="A Personalized Approach to Biology Learning"
            description="Biology includes many concepts, diagrams, definitions, and processes. Students often understand these topics better when they are explained with visual examples and simple language. Personalized online Biology classes provide an opportunity for children to learn at their own pace."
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
            eyebrow="How Our Online Biology Tutoring Works"
            title="Start Your Child's Biology Learning Journey"
            description="Getting started with online Biology classes is simple."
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

      <Section id="everyday-examples" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Learn Through Everyday Examples"
            title="Learn Biology Through Everyday Examples"
            description="Children can understand Biology more easily when they connect scientific concepts with things they see around them."
            center
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {everydayLearning.map((example) => (
              <article
                key={example.title}
                className="surface-card p-6"
              >
                <h3 className="text-lg font-bold text-ink">
                  {example.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {example.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-8 text-muted">
            These examples make Biology more relatable and help children connect
            classroom learning with everyday life.
          </p>
        </div>
      </Section>

      <Section id="homework-help" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Homework Help"
            title="Biology Homework Help for Class 1–8 Students"
            description="Students sometimes need additional support to understand Biology chapters, scientific terms, diagrams, and textbook questions."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              Personalized online Biology tutoring can provide guidance with:
            </p>
            <div className="mt-4">
              <BulletList items={homeworkSupport} />
            </div>
          </div>
          <p className="mt-8 text-base leading-8 text-muted">
            The focus is on helping children understand biological concepts
            rather than simply memorising answers.
          </p>
        </div>
      </Section>

      <Section id="worldwide" className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Biology Learning for Students Worldwide"
              title="Online Biology Learning for Students Around the World"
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
              src="/images/tablet-tutoring.webp"
              alt="A young student following a tutor’s lesson on a tablet"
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
            title="Frequently Asked Questions About Online Biology Classes for Kids"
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
                Discover the World of Biology with Personalized Learning
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
                <SecondaryLink href="/contact">
                  Explore Online Biology Classes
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
