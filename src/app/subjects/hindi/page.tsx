import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Hindi Classes for Kids | Hindi Tutor Class 1–8",
  description:
    "Build strong Hindi language skills with personalized one-to-one online Hindi classes for kids. Learn alphabets, grammar, reading, writing, vocabulary, and comprehension from Class 1 to 8.",
  keywords: [
    "Online Hindi Classes for Kids",
    "Hindi Tutor for Kids",
    "Online Hindi Tutor",
    "Hindi Classes for Class 1 to 8",
    "Hindi for Kids",
    "Hindi Grammar Classes",
    "Hindi Reading and Writing Classes",
    "One-to-One Hindi Tutoring",
    "Hindi Homework Help",
  ],
};

const heroParagraphs = [
  "Help your child develop strong Hindi language skills with personalized one-to-one online Hindi classes for kids. Our online lessons help students improve Hindi reading, writing, grammar, vocabulary, spelling, and comprehension through simple explanations and structured learning.",
  "Whether your child is learning Hindi for the first time, improving school performance, or needs additional support with Hindi grammar and writing, personalized online tutoring can make learning easier and more enjoyable.",
  "From basic Hindi alphabets and words to sentence formation, grammar rules, stories, poems, and comprehension, students can learn according to their grade level and academic requirements.",
];

const aboutParagraphs = [
  "Hindi is one of the major languages spoken in India and is an important subject in many school curricula. Learning Hindi helps children develop communication skills, understand literature, express their thoughts, and build confidence in reading and writing.",
  "Our online Hindi classes introduce language concepts step by step according to each child's learning level.",
];

const hindiBenefits = [
  "Read and understand Hindi texts.",
  "Write correct Hindi sentences.",
  "Improve spelling and vocabulary.",
  "Understand Hindi grammar rules.",
  "Develop speaking and communication skills.",
  "Read stories, poems, and literature.",
  "Perform better in school examinations.",
];

const topicGroups = [
  {
    title: "Hindi Alphabets and Basic Words",
    description:
      "Young learners begin by recognising Hindi letters and learning how to use them to form words.",
    topics: [
      "स्वर (Vowels)",
      "व्यंजन (Consonants)",
      "मात्राएँ (Matras)",
      "अक्षर पहचान (Letter Recognition)",
      "सरल शब्द (Simple Words)",
      "शब्द निर्माण (Word Formation)",
      "चित्र देखकर शब्द पहचानना",
      "Basic Hindi vocabulary",
    ],
  },
  {
    title: "Hindi Grammar (हिंदी व्याकरण)",
    description:
      "Hindi grammar helps students understand how words and sentences are structured.",
    topics: [
      "संज्ञा (Noun)",
      "सर्वनाम (Pronoun)",
      "क्रिया (Verb)",
      "विशेषण (Adjective)",
      "क्रिया विशेषण (Adverb)",
      "लिंग (Gender)",
      "वचन (Number)",
      "काल (Tenses)",
      "कारक (Grammatical Relations)",
      "वाक्य रचना (Sentence Formation)",
      "पर्यायवाची शब्द (Synonyms)",
      "विलोम शब्द (Antonyms)",
      "अनेक शब्दों के लिए एक शब्द",
      "मुहावरे और लोकोक्तियाँ (Idioms and Proverbs)",
    ],
  },
  {
    title: "Hindi Reading Skills",
    description:
      "Reading helps children improve pronunciation, fluency, vocabulary, and understanding.",
    topics: [
      "Hindi alphabet reading",
      "Reading simple words and sentences",
      "Paragraph reading",
      "Story reading",
      "Reading comprehension",
      "Reading short passages",
      "Understanding meanings",
      "Reading poems and prose",
      "Improving reading fluency",
    ],
  },
  {
    title: "Hindi Writing Skills",
    description:
      "Writing practice helps students express their thoughts clearly and improve their written language.",
    topics: [
      "Letter and word writing",
      "Sentence formation",
      "Paragraph writing",
      "Picture-based writing",
      "Story writing",
      "Essay writing (निबंध लेखन)",
      "Letter writing (पत्र लेखन)",
      "Application writing (प्रार्थना पत्र)",
      "Creative writing",
      "Basic punctuation",
    ],
  },
  {
    title: "Hindi Vocabulary and Spelling",
    description:
      "Vocabulary development helps students understand and use Hindi words correctly.",
    topics: [
      "नए शब्द सीखना",
      "शब्दों के अर्थ",
      "पर्यायवाची शब्द",
      "विलोम शब्द",
      "शुद्ध-अशुद्ध शब्द",
      "समानार्थी शब्द",
      "शब्दों का सही प्रयोग",
      "वर्तनी सुधार",
      "दैनिक जीवन के हिंदी शब्द",
    ],
  },
  {
    title: "Hindi Literature, Stories, and Poems",
    description:
      "Students can explore Hindi literature through age-appropriate stories, poems, and textbook chapters.",
    topics: [
      "Hindi stories",
      "Short poems and कविता",
      "पाठ का अर्थ समझना",
      "कहानी का सारांश",
      "कविता की व्याख्या",
      "पात्रों का परिचय",
      "पाठ आधारित प्रश्न और उत्तर",
      "नैतिक कहानियाँ",
      "गद्य और पद्य की समझ",
    ],
  },
  {
    title: "Hindi Comprehension",
    description:
      "Comprehension helps students understand written passages and answer questions based on what they read.",
    topics: [
      "अपठित गद्यांश",
      "अपठित पद्यांश",
      "Passage reading",
      "Question and answer practice",
      "Finding important information",
      "Understanding word meanings",
      "Writing answers in complete sentences",
      "Improving reading comprehension",
    ],
  },
];

const gradeLevels = [
  {
    level: "Hindi for Class 1–2",
    grades: "Early Primary",
    paragraphs: [
      "Young learners begin by recognising Hindi letters, reading simple words, and forming basic sentences.",
      "The focus is on developing basic reading, writing, and language recognition skills.",
    ],
    topics: [
      "स्वर और व्यंजन",
      "मात्राएँ",
      "अक्षर पहचान",
      "सरल शब्द और वाक्य",
      "चित्र देखकर शब्द लिखना",
      "Basic Hindi reading",
      "Simple Hindi writing",
      "Everyday vocabulary",
      "छोटी कविताएँ और कहानियाँ",
    ],
  },
  {
    level: "Hindi for Class 3–5",
    grades: "Primary School",
    paragraphs: [
      "Students begin learning more structured Hindi grammar and develop better reading and writing abilities.",
      "The focus is on improving grammar, vocabulary, comprehension, and written expression.",
    ],
    topics: [
      "संज्ञा और सर्वनाम",
      "क्रिया और विशेषण",
      "लिंग और वचन",
      "पर्यायवाची और विलोम शब्द",
      "शब्दों के अर्थ",
      "वाक्य निर्माण",
      "अनुच्छेद लेखन",
      "कहानी लेखन",
      "अपठित गद्यांश",
      "कविता और पाठ की समझ",
    ],
  },
  {
    level: "Hindi for Class 6–8",
    grades: "Middle School",
    paragraphs: [
      "Students explore more advanced Hindi grammar, literature, and writing skills.",
      "Lessons can be aligned with the student's school syllabus and examination requirements.",
    ],
    topics: [
      "संज्ञा, सर्वनाम, विशेषण और क्रिया",
      "काल और कारक",
      "समास और संधि (according to syllabus)",
      "उपसर्ग और प्रत्यय",
      "पर्यायवाची और विलोम शब्द",
      "मुहावरे और लोकोक्तियाँ",
      "अपठित गद्यांश और पद्यांश",
      "निबंध लेखन",
      "पत्र और आवेदन लेखन",
      "कहानी और संवाद लेखन",
      "कविता और गद्य की व्याख्या",
    ],
  },
];

const benefits = [
  {
    title: "Individual Attention",
    description:
      "One-to-one lessons allow tutors to focus on a child's reading, writing, grammar, and learning challenges.",
  },
  {
    title: "Improve Hindi Reading",
    description:
      "Students can practise reading words, sentences, paragraphs, and stories with guided support.",
  },
  {
    title: "Understand Hindi Grammar",
    description:
      "Grammar concepts can be explained through simple examples and structured exercises.",
  },
  {
    title: "Develop Better Writing Skills",
    description:
      "Children can practise sentence formation, paragraphs, essays, and other writing activities.",
  },
  {
    title: "Build Vocabulary",
    description:
      "Regular vocabulary exercises help students understand new words and use them correctly.",
  },
  {
    title: "Improve Academic Confidence",
    description:
      "Personalized practice can help students become more comfortable with Hindi lessons and school assignments.",
  },
];

const steps = [
  {
    title: "Step 1 – Share Your Child's Learning Requirements",
    description:
      "Tell us your child's class, school curriculum, Hindi learning level, and areas where they need support.",
  },
  {
    title: "Step 2 – Find a Suitable Hindi Tutor",
    description:
      "We help match students with a tutor based on their grade and learning requirements.",
  },
  {
    title: "Step 3 – Attend Personalized Online Lessons",
    description:
      "Students learn through live online sessions focused on grammar, reading, writing, and other selected topics.",
  },
  {
    title: "Step 4 – Practise and Improve",
    description:
      "Children can complete reading exercises, grammar worksheets, writing activities, and revision tasks with guided support.",
  },
];

const dailyPractice = [
  "Reading short Hindi stories regularly.",
  "Learning a few new Hindi words every day.",
  "Practising spelling and dictation.",
  "Writing simple sentences and paragraphs.",
  "Reading poems and understanding their meanings.",
  "Practising grammar exercises.",
  "Answering questions based on reading passages.",
];

const homeworkSupport = [
  "Hindi textbook questions and answers",
  "Grammar exercises",
  "शब्दार्थ और विलोम शब्द",
  "पर्यायवाची शब्द",
  "Reading and comprehension",
  "Essay and paragraph writing",
  "Letter and application writing",
  "Story and poem explanations",
  "Dictation and spelling practice",
  "School worksheets and revision",
];

const worldwideParagraphs = [
  "Hindi is an important language for many Indian families living in different parts of the world. Children who live outside India may also want to learn Hindi for communication, cultural understanding, or academic purposes.",
  "Our online Hindi tutoring is designed for students who want personalized language learning support from different locations. Parents can share their child's Hindi learning level, curriculum, preferred schedule, and learning objectives before starting lessons.",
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
    question: "What are online Hindi classes for kids?",
    answer:
      "Online Hindi classes for kids are personalized lessons that help children improve Hindi reading, writing, grammar, vocabulary, comprehension, and communication skills through live online tutoring.",
  },
  {
    question: "Can my child learn Hindi online from Class 1?",
    answer:
      "Yes. Children in Class 1 can begin learning Hindi alphabets, matras, simple words, basic sentences, and reading skills through age-appropriate lessons.",
  },
  {
    question: "Do you provide online Hindi tutoring for Class 6, 7, and 8?",
    answer:
      "Students in Classes 6, 7, and 8 can explore personalized lessons covering Hindi grammar, writing, comprehension, vocabulary, and literature according to their school syllabus.",
  },
  {
    question: "Can my child improve Hindi reading and writing?",
    answer:
      "Yes. Regular reading exercises, writing activities, spelling practice, and grammar lessons can help children improve their Hindi language skills.",
  },
  {
    question: "Do online Hindi classes cover Hindi grammar?",
    answer:
      "Yes. Lessons can cover topics such as संज्ञा, सर्वनाम, क्रिया, विशेषण, लिंग, वचन, काल, पर्यायवाची, and विलोम शब्द according to the student's grade.",
  },
  {
    question: "Can my child get help with Hindi homework?",
    answer:
      "Yes. Students can receive guidance with textbook questions, grammar exercises, essays, comprehension passages, and school assignments.",
  },
  {
    question: "Are online Hindi classes suitable for beginners?",
    answer:
      "Yes. Lessons can begin with Hindi alphabets and basic words before gradually introducing reading, writing, and grammar.",
  },
  {
    question: "Can Hindi lessons follow my child's school syllabus?",
    answer:
      "Parents can share their child's class, curriculum, and chapter requirements so lessons can be planned according to their academic needs.",
  },
  {
    question: "Can international students learn Hindi online?",
    answer:
      "Yes. Students living outside India can explore online Hindi tutoring to develop reading, writing, and communication skills.",
  },
];

const seoSections = [
  {
    id: "language-skills",
    heading: "Online Hindi Classes for Kids to Improve Language Skills",
    paragraphs: [
      "Online Hindi classes for kids help children develop essential language skills through personalized lessons. Students can learn Hindi alphabets, grammar, vocabulary, reading, and writing according to their grade level.",
      "Regular practice and simple explanations can help children build confidence in the Hindi language.",
    ],
  },
  {
    id: "best-hindi-tutor",
    heading: "Find the Best Online Hindi Tutor for Class 1 to 8",
    paragraphs: [
      "Finding a suitable Hindi tutor can help children improve their language skills and understand school lessons more comfortably.",
      "A tutor who explains grammar through simple examples and provides regular reading and writing practice can make learning more effective. Parents can explore online Hindi tutoring based on their child's grade and academic requirements.",
    ],
  },
  {
    id: "primary-school",
    heading: "One-to-One Online Hindi Tutoring for Primary School Students",
    paragraphs: [
      "One-to-one Hindi tutoring gives primary school students individual attention and the opportunity to improve their reading, writing, and grammar skills.",
      "Lessons can focus on alphabets, matras, simple words, sentence formation, and basic comprehension according to the child's learning level.",
    ],
  },
  {
    id: "grammar-classes",
    heading: "Online Hindi Grammar Classes for Kids",
    paragraphs: [
      "Hindi grammar helps students understand how words and sentences are formed.",
      "Online Hindi grammar classes can cover संज्ञा, सर्वनाम, क्रिया, विशेषण, लिंग, वचन, काल, पर्यायवाची, and विलोम शब्द. Simple explanations and practice exercises can help children understand grammar concepts more effectively.",
    ],
  },
  {
    id: "reading-writing",
    heading: "Online Hindi Reading and Writing Classes for Students",
    paragraphs: [
      "Strong reading and writing skills are important for academic success in Hindi.",
      "Online Hindi classes can help children practise reading passages, understanding stories, writing sentences, and developing paragraphs. Regular guided practice can improve fluency, spelling, and written expression.",
    ],
  },
  {
    id: "class-3-4-5",
    heading: "Online Hindi Classes for Class 3, 4, and 5",
    paragraphs: [
      "Students in Classes 3, 4, and 5 can develop their Hindi language skills through structured online lessons.",
      "Learning areas may include basic grammar, vocabulary, reading comprehension, paragraph writing, stories, and poems. Personalized support can help children become more confident in their school Hindi lessons.",
    ],
  },
  {
    id: "class-6",
    heading: "Online Hindi Tutor for Class 6 Students",
    paragraphs: [
      "Class 6 students begin developing more advanced Hindi grammar and writing skills.",
      "Personalized online Hindi tutoring can help students understand grammar rules, textbook chapters, vocabulary, comprehension, and writing activities according to their school curriculum.",
    ],
  },
  {
    id: "class-7",
    heading: "Online Hindi Classes for Class 7 Students",
    paragraphs: [
      "Class 7 Hindi includes more detailed grammar concepts, literature, and written expression.",
      "Online Hindi classes can help students practise comprehension, sentence formation, essays, letters, and textbook questions according to their syllabus.",
    ],
  },
  {
    id: "class-8",
    heading: "Online Hindi Tutor for Class 8 Students",
    paragraphs: [
      "Class 8 students may need additional support with Hindi grammar, literature, comprehension, and writing.",
      "Personalized tutoring can help students understand chapters, practise अपठित गद्यांश, improve vocabulary, and prepare for school examinations.",
    ],
  },
  {
    id: "homework-help",
    heading: "Hindi Homework Help Online for School Students",
    paragraphs: [
      "Students sometimes need additional guidance with Hindi textbook exercises, grammar questions, essays, and comprehension passages.",
      "Online Hindi homework help can explain difficult concepts and guide students through assignments while encouraging independent reading and writing.",
    ],
  },
  {
    id: "flexible-scheduling",
    heading: "Private Online Hindi Lessons with Flexible Scheduling",
    paragraphs: [
      "Private online Hindi lessons allow students to focus on their individual language learning requirements.",
      "Parents can explore lesson schedules that fit their child's school timings and daily routine. Personalized tutoring can help children improve their Hindi skills through regular practice and individual attention.",
    ],
  },
];

const finalCtaParagraphs = [
  "Give your child the opportunity to improve Hindi reading, writing, grammar, and comprehension through personalized online learning.",
  "From basic alphabets to advanced school-level grammar and literature, every lesson can support your child's language development.",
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

export default function HindiPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Hindi Tutoring for Kids
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Online Hindi Classes for Kids – Learn Hindi from Class 1 to 8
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
                Find an Online Hindi Tutor
              </SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              One-to-One Learning · Personalized Lessons · Flexible Scheduling
            </p>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/online-lesson.webp"
                alt="A student greeting an online tutor on a desktop screen"
                fill
                preload
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              One child, one dedicated Hindi tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="About Hindi for Kids"
            title="Why Is Learning Hindi Important for Kids?"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 surface-card p-6">
            <h3 className="text-lg font-bold text-ink">
              A strong foundation in Hindi can help students:
            </h3>
            <div className="mt-4">
              <BulletList items={hindiBenefits} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="topics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Hindi Topics We Cover"
            title="Hindi Topics Covered in Our Online Classes"
            description="Our online Hindi tutoring covers important language skills and grammar topics for students from Class 1 to 8."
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
            eyebrow="Hindi for Every Class"
            title="Online Hindi Classes for Different Grade Levels"
            description="Children develop their Hindi language skills gradually. Our online Hindi tutoring can be adjusted according to the student's class, school syllabus, and learning requirements."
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

      <Section id="why-hindi" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Choose One-to-One Online Hindi Classes for Kids?"
            title="A Personalized Approach to Hindi Learning"
            description="Every child develops language skills at a different pace. Some students need help with Hindi alphabets and reading, while others need additional practice with grammar, writing, or comprehension. Personalized Hindi tutoring provides an opportunity to focus on individual learning needs."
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
            eyebrow="How Our Online Hindi Tutoring Works"
            title="Start Your Child's Hindi Learning Journey"
            description="Getting started with online Hindi classes is simple."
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

      <Section id="daily-practice" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Daily Practice"
            title="Improve Hindi Reading and Writing Through Daily Practice"
            description="Language skills develop through regular reading, writing, and practice."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              Children can improve their Hindi by:
            </p>
            <div className="mt-4">
              <BulletList items={dailyPractice} />
            </div>
          </div>
          <p className="mt-8 text-base leading-8 text-muted">
            Regular practice can help students develop better language skills and
            become more confident in Hindi.
          </p>
        </div>
      </Section>

      <Section id="homework-help" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Homework Help"
            title="Hindi Homework Help for Class 1–8 Students"
            description="Students may sometimes find Hindi grammar, textbook chapters, comprehension passages, or writing assignments difficult."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              Personalized online Hindi tutoring can provide guidance with:
            </p>
            <div className="mt-4">
              <BulletList items={homeworkSupport} />
            </div>
          </div>
          <p className="mt-8 text-base leading-8 text-muted">
            The focus is on helping students understand language concepts and
            improve their independent learning skills.
          </p>
        </div>
      </Section>

      <Section id="worldwide" className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Hindi Learning for Students Worldwide"
              title="Online Hindi Learning for Students Around the World"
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
            title="Frequently Asked Questions About Online Hindi Classes for Kids"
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
                Help Your Child Build Strong Hindi Language Skills
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
                {finalCtaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
                <SecondaryLink href="/contact">
                  Explore Online Hindi Classes
                </SecondaryLink>
              </div>
            </div>
            <div className="relative min-h-72 border-t border-line lg:border-l lg:border-t-0">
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
