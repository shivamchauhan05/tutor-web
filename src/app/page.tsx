import Image from "next/image";
import Link from "next/link";
import HomeMotion from "@/components/home-motion";
import StudyPathPicker from "@/components/study-path-picker";
import SubjectSymbol from "@/components/learning/subject-symbol";
import { classPath, getSubjectName } from "@/lib/learning/catalog";
import { classCatalog } from "@/lib/learning/class-directory";
import { subjectHrefs, subjects } from "@/lib/site-data";
import { tutors } from "@/lib/tutors";
import styles from "./home.module.css";

const featuredSubjects = [
  { name: "Mathematics", summary: "Build confidence with numbers, algebra and problem solving.", theme: "lavender" },
  { name: "Science", summary: "Explore how things work through examples and experiments.", theme: "mint" },
  { name: "English", summary: "Read closely, write clearly and express ideas with confidence.", theme: "peach" },
  { name: "Coding & Programming", summary: "Learn to write, test and improve your own programs.", theme: "sky" },
];

const otherSubjects = subjects.filter((name) => !featuredSubjects.some((subject) => subject.name === name));

const studyPaths = classCatalog.map((entry) => ({
  grade: entry.grade,
  href: classPath(entry),
  focus: entry.focus,
  subjects: entry.subjectGroups.flatMap(({ subjects }) => subjects.map(({ slug }) => ({
    label: getSubjectName(slug),
    href: classPath(entry, slug),
  }))),
}));

const benefits = [
  { title: "Room to ask questions", detail: "Work through a tricky idea with a tutor who can slow down, try another example or give you time to think." },
  { title: "Lessons tied to your schoolwork", detail: "Bring a class topic, a recent assignment or an upcoming exam so each session starts with what matters to you." },
  { title: "A schedule that fits", detail: "Plan online lessons around school, activities and your local time zone." },
];

const steps = [
  { title: "Share your learning goals", description: "Tell us your class, subject and preferred times." },
  { title: "Meet your tutor", description: "We match you with a tutor based on what you want to work on." },
  { title: "Try a live lesson", description: "Bring a school topic or a question to your free trial." },
  { title: "Build on your progress", description: "Plan what to practise next and set a regular lesson time." },
];

const testimonials = [
  { quote: "The one-to-one sessions helped my child ask questions without hesitation and enjoy learning again.", name: "Parent of a Grade 8 student", detail: "India" },
  { quote: "My tutor explains concepts at my pace, and I finally feel confident in subjects I used to find difficult.", name: "Student", detail: "Mathematics and Science" },
  { quote: "We could schedule classes around school and activities, even with the time difference.", name: "Parent", detail: "International student family" },
];

function Arrow() {
  return <span aria-hidden="true" className={styles.arrow}>→</span>;
}

export default function Home() {
  return (
    <div className={styles.home} data-home>
      <section id="top" className={styles.hero} aria-labelledby="home-title">
        <div className={`${styles.shell} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.label}><span className={styles.liveDot} aria-hidden="true" /> Live one-to-one tutoring</p>
            <h1 id="home-title" className={styles.heroTitle}>Big ideas. <em>Small steps.</em></h1>
            <p className={styles.heroDescription}>
              Work with a dedicated tutor who adapts each lesson to your schoolwork, your goals and the way you learn.
            </p>
            <div className={styles.actions}>
              <Link href="/contact#enquiry" className="site-button">Book a free trial <Arrow /></Link>
              <Link href="#subjects" className="site-button site-button--secondary">Explore subjects</Link>
            </div>
            <ul className={styles.heroFacts} aria-label="Tutoring options">
              <li>Classes 1–12</li>
              <li>Flexible timings</li>
              <li>Learn from anywhere</li>
            </ul>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroPhoto}>
              <Image
                src="/images/study-session-hero.webp"
                alt="A student working through geometry in a notebook during an online tutoring session"
                fill
                preload
                sizes="(min-width: 1280px) 590px, (min-width: 850px) 49vw, 94vw"
                className={styles.cover}
              />
            </div>
            <Link href="/how-it-works" className={styles.lessonLink}>
              <span className={styles.lessonIcon} aria-hidden="true">↗</span>
              <span>See how lessons work</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="subjects" className={styles.section} aria-labelledby="subjects-title">
        <div className={styles.shell} data-home-reveal>
          <div className={styles.sectionRow}>
            <div>
              <p className={styles.label}>Subjects</p>
              <h2 id="subjects-title" className={styles.sectionTitle}>What would you like to learn?</h2>
            </div>
            <Link href="/subjects" className={styles.textLink}>Browse all subjects <Arrow /></Link>
          </div>

          <div className={styles.subjectGrid}>
            {featuredSubjects.map(({ name, summary, theme }) => (
              <Link href={subjectHrefs[name]} className={`${styles.subjectTile} study-hover-card`} data-tone={theme} key={name}>
                <div className={styles.tileTop}><SubjectSymbol name={name} /><Arrow /></div>
                <div><h3>{name}</h3><p>{summary}</p></div>
              </Link>
            ))}
          </div>
          <ul className={styles.subjectLinks} aria-label="More subjects">
            {otherSubjects.map((name) => <li key={name}><Link href={subjectHrefs[name]}>{name}</Link></li>)}
          </ul>
        </div>
      </section>

      <section id="classes" className={`${styles.section} ${styles.classSection}`} aria-labelledby="classes-title">
        <div className={`${styles.shell} ${styles.classGrid}`} data-home-reveal>
          <div className={styles.classIntro}>
            <p className={styles.label}>Classes 1–12</p>
            <h2 id="classes-title" className={styles.sectionTitle}>Find the right starting point.</h2>
            <p>Choose a school year to see the subjects you can explore and what a lesson can cover.</p>
            <Link href="/classes" className={styles.textLink}>Browse all classes <Arrow /></Link>
            <p className={styles.higherEducation}>Studying beyond school? <Link href="/contact#enquiry">Ask about higher-education tutoring.</Link></p>
          </div>
          <StudyPathPicker paths={studyPaths} />
        </div>
      </section>

      <section id="why-one-to-one" className={styles.section} aria-labelledby="benefits-title">
        <div className={`${styles.shell} ${styles.benefitsGrid}`} data-home-reveal>
          <div className={styles.benefitsPhoto}>
            <Image src="/images/home-study.webp" alt="A student using a tablet beside their schoolwork" fill sizes="(min-width: 880px) 44vw, 94vw" className={styles.cover} />
          </div>
          <div>
            <p className={styles.label}>Why one-to-one?</p>
            <h2 id="benefits-title" className={styles.sectionTitle}>More time for the way you learn.</h2>
            <ul className={styles.benefits}>
              {benefits.map(({ title, detail }) => (
                <li key={title}>
                  <span aria-hidden="true">✓</span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="how-it-works" className={`${styles.section} ${styles.stepsSection}`} aria-labelledby="steps-title">
        <div className={styles.shell} data-home-reveal>
          <div className={styles.sectionRow}>
            <div><p className={styles.label}>How it works</p><h2 id="steps-title" className={styles.sectionTitle}>From first enquiry to first lesson.</h2></div>
            <Link href="/how-it-works" className={styles.textLink}>See the full process <Arrow /></Link>
          </div>
          <ol className={styles.steps}>
            {steps.map(({ title, description }, index) => (
              <li key={title}>
                <span aria-hidden="true" className={styles.stepNumber}>{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="tutors" className={styles.section} aria-labelledby="tutors-title">
        <div className={styles.shell} data-home-reveal>
          <div className={styles.sectionRow}>
            <div><p className={styles.label}>Tutors</p><h2 id="tutors-title" className={styles.sectionTitle}>Meet the people you could learn with.</h2></div>
            <Link href="/tutors" className={styles.textLink}>View all tutors <Arrow /></Link>
          </div>
          <div className={styles.tutorGrid}>
            {tutors.map((tutor) => (
              <article key={tutor.id} className={`${styles.tutorCard} study-hover-card`}>
                <span className={styles.tutorInitials} aria-hidden="true">{tutor.name.split(" ").map((part) => part[0]).join("")}</span>
                <p className={styles.tutorSubject}>{tutor.subject}</p>
                <h3>{tutor.name}</h3>
                <p>{tutor.qualification}</p>
                <p>{tutor.experience} of experience</p>
                <Link href={`/tutors#${tutor.id}`} className={styles.textLink} aria-label={`View ${tutor.name}'s profile`}>View profile <Arrow /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className={`${styles.section} ${styles.voicesSection}`} aria-labelledby="testimonials-title">
        <div className={styles.shell} data-home-reveal>
          <p className={styles.label}>Student and parent stories</p>
          <h2 id="testimonials-title" className={styles.sectionTitle}>What families say about their lessons.</h2>
          <div className={styles.voices}>
            {testimonials.map(({ quote, name, detail }) => (
              <figure className="study-hover-card" key={quote}>
                <span aria-hidden="true" className={styles.quoteMark}>“</span>
                <blockquote>{quote}</blockquote>
                <figcaption><strong>{name}</strong><span>{detail}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="worldwide" className={`${styles.section} ${styles.finalSection}`} aria-labelledby="contact-title">
        <div className={styles.shell} data-home-reveal>
          <div id="contact" className={styles.finalCallout}>
            <div>
              <h2 id="contact-title">Try a lesson from wherever you learn.</h2>
              <p>Tell us what you want to work on and when you’re free. We’ll help you plan a one-to-one trial in your local time.</p>
            </div>
            <div className={styles.actions}>
              <Link href="/contact#enquiry" className="site-button">Book a free trial <Arrow /></Link>
              <Link href="/regions" className="site-button site-button--secondary">Find your region</Link>
            </div>
          </div>
        </div>
      </section>
      <HomeMotion />
    </div>
  );
}
