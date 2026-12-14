import Image from "next/image";
import Link from "next/link";
import RegionPlanningGuide from "@/components/learning/region-planning-guide";
import { Breadcrumbs, LearningSection, RelatedTopics } from "@/components/learning/learning-sections";
import { buildPageMetadata } from "@/lib/page-metadata";
import { regionGuides, regionPath } from "@/lib/regions/catalog";
import { directoryGuide } from "@/lib/regions/directory-guide";

const directoryKeywords = [
  "India-based online tutors",
  "Online tuition from India for students abroad",
  "One-to-one tutoring for international students",
  "Online tuition for NRI students",
  "Online Maths tutoring from India",
  "English and Science lessons for students overseas",
  "Schoolwork support for families abroad",
  "Online tutoring across local time zones",
  "Study support after moving countries",
  "Trial lessons with India-based tutors"
];

export const metadata = buildPageMetadata({
  title: "Online Tutoring by Region",
  description: "Find one-to-one online tutoring from India for students abroad. Browse region guides for school subjects, local lesson times and trial preparation.",
  path: "/regions",
});

export default function RegionsDirectory() {
  return (
    <>
      <section className="learning-hero" aria-labelledby="regions-title">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Regions" }]} />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h1 id="regions-title">Online tutoring by region</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
                Our India-based tutors teach students abroad one-to-one online. Find local guidance on choosing a subject, preparing school materials for a trial and scheduling lessons in your time zone.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="#region-list" className="site-button">Browse regions</Link>
                <Link href="#planning-guide" className="site-button site-button--secondary">Read the planning guide</Link>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/online-lesson.webp"
                alt="A student greeting an online tutor on a desktop screen"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <LearningSection id="region-list" title="Choose your region">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regionGuides.map((region) => (
            <li key={region.slug}>
              <Link href={regionPath(region)} className="learning-card block h-full p-6">
                <span className="flex justify-between gap-3 text-lg font-semibold">
                  {region.name} <span aria-hidden="true" className="text-brand">→</span>
                </span>
                <span className="mt-2 block text-sm leading-7 text-muted">{region.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </LearningSection>
      <RegionPlanningGuide title="How to choose and plan online tutoring" entries={directoryGuide} />
      <RelatedTopics topics={directoryKeywords} />
    </>
  );
}
