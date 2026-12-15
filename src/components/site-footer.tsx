import Image from "next/image";
import Link from "next/link";
import { supportEmail, whatsAppUrl } from "@/lib/contact";
import { regionLinks } from "@/lib/regions/catalog";
import { classLinks, navigation, subjectHrefs } from "@/lib/site-data";

const footerGroups = [
  { title: "Explore", links: navigation },
  {
    title: "Classes",
    compact: true,
    links: [...classLinks, { label: "All classes", href: "/classes" }],
  },
  {
    title: "Subjects",
    links: [
      ...Object.entries(subjectHrefs).map(([label, href]) => ({ label, href })),
      { label: "All subjects", href: "/subjects" },
    ],
  },
  {
    title: "Regions",
    compact: true,
    links: [...regionLinks, { label: "All regions", href: "/regions" }],
  },
];

function FooterLinks({ group }: { group: (typeof footerGroups)[number] }) {
  return (
    <ul className={group.compact ? "footer-links footer-links--compact" : "footer-links"}>
      {group.links.map(({ label, href }) => (
        <li key={href}>
          <Link href={href}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 sm:px-8 sm:pb-12 sm:pt-14">
        <div className="grid items-center gap-6 border-b border-line pb-8 md:grid-cols-2 md:gap-12 md:pb-10">
          <div>
            <Link href="/" className="site-wordmark inline-flex items-center gap-3 text-xl">
              <span className="header-mark">
                <Image src="/images/logo.jpeg" alt="" width={48} height={48} className="site-logo" />
              </span>
              <span>Thinkly Tutor</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
              One-to-one online tuition from India for students at home and abroad.
            </p>
          </div>

          <div className="footer-trial">
            <p>Tell us the subject and a time that works for you.</p>
            <Link href="/contact#enquiry" className="site-button site-button--light">
              Book a Free Trial <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="mt-6 grid gap-2 lg:mt-9 lg:grid-cols-[.8fr_1fr_1fr_1.3fr] lg:gap-8">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <div className="hidden lg:block">
                <h2 className="mb-3 text-sm font-semibold text-ink">{group.title}</h2>
                <FooterLinks group={group} />
              </div>
              <details className="footer-disclosure lg:hidden" name="footer-navigation">
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-3 text-sm font-semibold text-ink">
                  {group.title}
                  <span aria-hidden="true" className="nav-chevron" />
                </summary>
                <div className="px-3 pb-3">
                  <FooterLinks group={group} />
                </div>
              </details>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4 text-xs sm:px-8 sm:text-sm">
          <p>© Thinkly Tutor. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a href={`mailto:${supportEmail}`} className="break-all underline-offset-4 hover:underline">
              {supportEmail}
            </a>
            <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
