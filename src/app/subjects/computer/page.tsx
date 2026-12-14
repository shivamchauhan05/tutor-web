import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Online Computer Classes for Kids | Computer Basics Class 1–8",
  description:
    "Learn computer basics online with personalized one-to-one tutoring for Class 1–8. Explore computer fundamentals, MS Office, internet safety, HTML, Python, and more.",
  keywords: [
    "Online Computer Classes for Kids",
    "Computer Basics for Kids",
    "Computer Classes for Class 1 to 8",
    "Online Computer Tutor",
    "Computer Education for Students",
    "Learn Computer Online",
    "Computer Science for Kids",
    "Python for Beginners",
    "HTML and CSS for Kids",
    "Cyber Safety for Students",
  ],
};

const heroParagraphs = [
  "Computer education is an important part of modern learning. In today's digital world, computers are used in schools, offices, hospitals, banks, businesses, and almost every field. Learning computers from an early age helps students develop digital skills, logical thinking, creativity, and problem-solving abilities.",
  "Our Computer Learning Program for Class 1 to 8 is designed to help children understand computers in a simple, practical, and interesting way. Students learn everything from basic computer knowledge to programming concepts, internet safety, and digital applications according to their learning levels.",
];

const aboutParagraphs = [
  "Computer education helps children understand technology and prepares them for a digital future. It also improves their creativity, confidence, and ability to solve problems.",
  "Our learning approach focuses on making computer education simple, engaging, and suitable for students from Class 1 to Class 8.",
];

const benefits = [
  {
    title: "Digital Literacy",
    description: "Helps students understand how computers and digital devices work.",
  },
  {
    title: "Problem-Solving Skills",
    description: "Develops logical thinking and analytical abilities.",
  },
  {
    title: "Creativity",
    description:
      "Encourages students to create presentations, drawings, and digital projects.",
  },
  {
    title: "Communication Skills",
    description:
      "Teaches students how to use digital tools for communication.",
  },
  {
    title: "Future Readiness",
    description:
      "Builds a foundation for advanced technology and computer-related careers.",
  },
  {
    title: "Practical Knowledge",
    description:
      "Helps students understand real-world applications of computers.",
  },
];

const classLevels = [
  {
    level: "Computer for Class 1",
    grades: "Early Primary",
    description:
      "Students are introduced to basic computer concepts and learn about different parts of a computer.",
    topics: [
      "Introduction to Computers",
      "Parts of a Computer",
      "Uses of Computers",
      "Keyboard and Mouse",
      "Monitor and CPU",
      "Basic Computer Operations",
      "Drawing Using Paint",
      "Introduction to Computer Safety",
    ],
  },
  {
    level: "Computer for Class 2",
    grades: "Primary",
    description:
      "Students develop a better understanding of computer hardware and basic operations.",
    topics: [
      "Types of Computers",
      "Input and Output Devices",
      "Uses of Keyboard and Mouse",
      "Introduction to MS Paint",
      "Basic Computer Applications",
      "Starting and Shutting Down a Computer",
      "Introduction to Files and Folders",
      "Basic Internet Awareness",
    ],
  },
  {
    level: "Computer for Class 3",
    grades: "Primary",
    description:
      "Students learn about computer components, software, and basic digital applications.",
    topics: [
      "Hardware and Software",
      "Input, Output, and Storage Devices",
      "Introduction to Operating Systems",
      "Introduction to MS Word",
      "Formatting Text",
      "Drawing and Coloring",
      "Introduction to the Internet",
      "Computer Lab Activities",
    ],
  },
  {
    level: "Computer for Class 4",
    grades: "Primary",
    description:
      "Students begin learning practical computer applications and basic internet concepts.",
    topics: [
      "Understanding Computer Memory",
      "Types of Software",
      "Introduction to MS Word",
      "Creating and Formatting Documents",
      "Introduction to MS PowerPoint",
      "Internet and Web Browsers",
      "Introduction to Email",
      "Computer Viruses and Safety",
    ],
  },
  {
    level: "Computer for Class 5",
    grades: "Primary",
    description:
      "Students develop practical skills using common computer applications.",
    topics: [
      "Advanced MS Word Basics",
      "Introduction to MS Excel",
      "Rows, Columns, and Cells",
      "Basic Excel Formulas",
      "Creating PowerPoint Presentations",
      "Internet Search Techniques",
      "Introduction to HTML",
      "Cyber Safety and Digital Responsibility",
    ],
  },
  {
    level: "Computer for Class 6",
    grades: "Middle School",
    description:
      "Students explore more advanced computer concepts and learn the basics of programming.",
    topics: [
      "Computer Generations",
      "Operating Systems and Their Functions",
      "Computer Networks",
      "Introduction to HTML and CSS",
      "Basics of Programming",
      "Introduction to Algorithms",
      "Internet and Cybersecurity",
      "MS Excel and Data Management",
    ],
  },
  {
    level: "Computer for Class 7",
    grades: "Middle School",
    description:
      "Students develop logical thinking and learn more about programming and digital technology.",
    topics: [
      "Number Systems",
      "Computer Networking",
      "HTML and CSS Fundamentals",
      "Introduction to Python Programming",
      "Variables and Data Types",
      "Conditional Statements",
      "Introduction to Database Management",
      "Artificial Intelligence Basics",
      "Cybersecurity and Online Safety",
    ],
  },
  {
    level: "Computer for Class 8",
    grades: "Middle School",
    description:
      "Students explore advanced computer concepts and practical technology applications.",
    topics: [
      "Advanced Python Programming",
      "Loops and Conditional Statements",
      "Functions in Python",
      "Introduction to Web Development",
      "HTML, CSS, and Basic JavaScript",
      "Database Fundamentals",
      "Artificial Intelligence and Machine Learning Basics",
      "Cloud Computing Fundamentals",
      "Computer Ethics and Cybersecurity",
    ],
  },
];

const importantTopics = [
  {
    title: "Computer Fundamentals",
    description:
      "Learn about computers, their history, characteristics, components, and applications.",
  },
  {
    title: "Computer Hardware and Software",
    description:
      "Understand the physical components of a computer and the programs that make it work.",
  },
  {
    title: "Operating Systems",
    description:
      "Learn how operating systems manage computer hardware, software, files, and applications.",
  },
  {
    title: "Microsoft Office",
    description:
      "Develop practical skills in MS Word, MS Excel, and MS PowerPoint.",
  },
  {
    title: "Internet and Networking",
    description:
      "Understand how the internet works, how websites are accessed, and how computers communicate.",
  },
  {
    title: "Programming",
    description:
      "Learn basic programming concepts through languages such as Scratch and Python.",
  },
  {
    title: "Web Development",
    description:
      "Understand how websites are created using HTML, CSS, and basic JavaScript.",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Explore how AI works and how intelligent systems are used in everyday life.",
  },
  {
    title: "Cybersecurity",
    description:
      "Learn how to protect personal information, create strong passwords, and stay safe online.",
  },
  {
    title: "Digital Skills",
    description:
      "Develop the ability to use digital devices, applications, and online learning platforms responsibly.",
  },
];

const practicalActivities = [
  "Drawing pictures using MS Paint.",
  "Creating documents using MS Word.",
  "Preparing presentations using PowerPoint.",
  "Making tables and simple calculations in Excel.",
  "Creating basic web pages using HTML.",
  "Solving beginner-level programming problems.",
  "Learning keyboard shortcuts.",
  "Practising safe internet browsing.",
  "Creating simple digital projects.",
  "Exploring educational applications.",
];

const homeTips = [
  "Practise typing regularly to improve typing speed.",
  "Learn the basic functions of a keyboard and mouse.",
  "Explore educational software and applications.",
  "Practise creating documents and presentations.",
  "Learn basic programming through beginner-friendly exercises.",
  "Watch educational computer tutorials with parental guidance.",
  "Follow safe internet browsing practices.",
  "Complete small computer projects regularly.",
];

const faqs = [
  {
    question: "Why should students learn computers from Class 1?",
    answer:
      "Learning computers from Class 1 helps children become familiar with technology and develop basic digital skills from an early age.",
  },
  {
    question: "What are the basic computer topics for Class 1 to 5?",
    answer:
      "Students generally learn computer fundamentals, hardware, software, keyboard and mouse operations, MS Paint, MS Word, and basic internet concepts.",
  },
  {
    question: "What do students learn in computer for Class 6 to 8?",
    answer:
      "Students explore programming, HTML, CSS, networking, databases, cybersecurity, and introductory artificial intelligence concepts.",
  },
  {
    question: "Which programming language is best for beginners?",
    answer:
      "Scratch is a good visual programming tool for young beginners, while Python is a beginner-friendly text-based programming language.",
  },
  {
    question: "Can students learn computer skills online?",
    answer:
      "Yes, students can learn computer fundamentals, digital applications, programming, and other technology skills through online classes and guided practice.",
  },
  {
    question: "Is computer education important for school students?",
    answer:
      "Yes, computer education develops digital literacy, logical thinking, creativity, and problem-solving skills.",
  },
  {
    question: "What are the main parts of a computer?",
    answer:
      "The main parts include the CPU, monitor, keyboard, and mouse. Other components include storage devices, speakers, and printers.",
  },
  {
    question: "What is the difference between hardware and software?",
    answer:
      "Hardware refers to the physical components of a computer, while software refers to the programs and instructions that run on it.",
  },
  {
    question: "How can children improve their computer knowledge?",
    answer:
      "Children can improve their computer knowledge through regular practice, practical projects, educational activities, and guided online learning.",
  },
  {
    question: "What are the career opportunities in computer science?",
    answer:
      "Computer science offers career opportunities in software development, web development, cybersecurity, artificial intelligence, data science, and many other technology fields.",
  },
];

const finalCtaParagraphs = [
  "Online computer learning gives students an opportunity to understand technology from the comfort of their homes. With structured lessons, practical exercises, and interactive teaching methods, children can develop strong computer skills.",
  "Whether a student is learning basic computer operations or exploring programming and web development, the goal is to build a strong foundation for future learning.",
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

export default function ComputerPage() {
  return (
    <>
      <section id="top" className="subject-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow mb-3">
              Computer Tutoring for Kids
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Learn Computer Basics for Class 1 to 8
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
                Find an Online Computer Tutor
              </SecondaryLink>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              One-to-One Learning · Practical Activities · Flexible Scheduling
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
              One child, one dedicated computer tutor, every session.
            </p>
          </div>
        </div>
      </section>

      <Section id="about">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Introduction to Computer Education"
            title="Why Is Computer Education Important for Students?"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="surface-card p-6"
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

      <Section id="syllabus" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Computer Syllabus for Class 1 to 8"
            title="Learn Computer Step by Step"
            description="Our computer syllabus is divided into different learning levels so that students can understand technology step by step."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {classLevels.map((item) => (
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
                <div className="mt-5">
                  <BulletList items={item.topics} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="important-topics" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Important Computer Science Topics"
            title="Important Topics in Computer Science for Students"
            description="Computer science includes several important topics that help students understand how technology works."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {importantTopics.map((topic, index) => (
              <article
                key={topic.title}
                className="surface-card p-6"
              >
                <p className="text-3xl font-bold text-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  {topic.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="practical-activities" className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Practical Learning"
              title="Practical Computer Activities for Students"
              description="Practical learning makes computer education more interesting and effective. Students get opportunities to apply their knowledge through simple activities."
            />
            <div className="mt-8">
              <BulletList items={practicalActivities} />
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

      <Section id="improve-at-home" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Practice at Home"
            title="How to Improve Computer Skills at Home?"
            description="Students can improve their computer knowledge through regular practice and guided learning."
          />
          <div className="mt-10 surface-card p-6">
            <p className="text-sm font-semibold text-gray-500">
              Here are some useful tips:
            </p>
            <div className="mt-4">
              <BulletList items={homeTips} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="learn-online" className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Learn Computer Online"
            title="Learn Computer Online with Expert Guidance"
            center
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            {finalCtaParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="faqs" className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Computer Education"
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
                Build Strong Computer Skills from an Early Age
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                Help your child develop digital literacy, logical thinking, and
                practical technology skills through personalized one-to-one
                online computer classes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href="/contact">Book a Trial Lesson</PrimaryLink>
                <SecondaryLink href="/contact">
                  Find Your Computer Tutor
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
