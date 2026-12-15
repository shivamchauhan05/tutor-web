import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/contact-form";
import { Breadcrumbs, FaqList, LearningSection } from "@/components/learning/learning-sections";
import { supportEmail, whatsAppNumber, whatsAppUrl } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Contact Us and Book a Free Trial",
  description: "Contact Thinkly Tutor about one-to-one online tuition. Share the student’s subject, grade and local time to enquire about a free trial lesson.",
  path: "/contact",
});

const contactFaqs = [
  {
    question: "Can I ask about tuition before arranging a trial?",
    answer: "Yes. Use the form to ask about subjects, teaching languages or availability. Mention the student’s school level and local time zone so we have the right context.",
  },
  {
    question: "Do I need to choose a tutor before enquiring?",
    answer: "No. Share the subject and your priorities first. If a tutor profile interests you, include their name in your message.",
  },
  {
    question: "How do I share my available times from outside India?",
    answer: "Give the name of your city or time zone and two times in your local hours. If the student will be travelling, mention the dates and the time zone they’ll be using.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero border-b border-line" aria-labelledby="contact-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h1 id="contact-title">Contact Thinkly Tutor</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
                Ask about one-to-one online lessons or request a free trial. Tell us what the student is studying,
                what they need help with and when they can attend in their local time.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="#enquiry" className="site-button">Go to the enquiry form</Link>
                <Link href="/how-it-works" className="site-button site-button--secondary">How it works</Link>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/tablet-tutoring.webp"
                alt="A student following an online tutor’s lesson on a tablet"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="lesson-sheet py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-[1.65fr_1fr] lg:gap-12">
          <div>
            <h2 id="enquiry-title" className="text-3xl text-ink sm:text-4xl">Trial and tuition enquiries</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              If you’re enquiring for a child, use a parent or guardian’s contact details. You can include a tutor’s name
              and a recent school topic in your message.
            </p>
            <div className="mt-6"><ContactForm email={supportEmail} /></div>
          </div>

          <aside className="space-y-5">
            <div className="surface-card p-6">
              <h3 className="text-lg font-semibold text-ink">What happens next</h3>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-muted">
                <li>Send your enquiry with the student’s subject and availability.</li>
                <li>Discuss a tutor match and confirm a local time for the trial.</li>
                <li>Bring a school example to the trial and decide whether to continue.</li>
              </ol>
              <Link href="/tutors" className="mt-4 inline-block text-sm font-semibold text-brand underline underline-offset-4">Browse tutor profiles</Link>
            </div>
            <div className="surface-card p-6">
              <h3 className="text-lg font-semibold text-ink">Email or WhatsApp</h3>
              <ul className="mt-3 grid gap-2 text-sm font-medium text-brand">
                <li><a href={`mailto:${supportEmail}`} className="break-all underline underline-offset-4">{supportEmail}</a></li>
                <li><a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp {whatsAppNumber}</a></li>
              </ul>
            </div>
            <div className="surface-card p-6">
              <h3 className="text-lg font-semibold text-ink">Families outside India</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Our tutors are based in India. To help us coordinate a time, give the learner’s city and local availability.
                The <Link href="/regions" className="font-medium text-brand underline underline-offset-4">region guides</Link>{" "}
                explain what to share about schoolwork and scheduling.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <LearningSection id="faqs" title="Frequently asked questions">
        <FaqList faqs={contactFaqs} />
      </LearningSection>
    </>
  );
}
