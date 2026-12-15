import Image from "next/image";
import Link from "next/link";
import { supportEmail, whatsAppNumber, whatsAppUrl } from "@/lib/contact";
import { regionLinks } from "@/lib/regions/catalog";
import { classLinks, navigation, subjectHrefs } from "@/lib/site-data";
import styles from "./site-footer.module.css";

const quickLinks = [...navigation, { label: "Student Login", href: "/login" }];

const directories = [
  { title: "Classes", label: "All classes", href: "/classes", links: classLinks },
  {
    title: "Subjects",
    label: "All subjects",
    href: "/subjects",
    links: Object.entries(subjectHrefs).map(([label, href]) => ({ label, href })),
  },
  { title: "Regions", label: "All regions", href: "/regions", links: regionLinks },
];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <Link href="/" className={styles.wordmark}>
              <span className={styles.logo}>
                <Image src="/images/logo.jpeg" alt="" width={48} height={48} />
              </span>
              <span>Thinkly Tutor</span>
            </Link>
            <p>One-to-one online tutoring for students in India and around the world.</p>
            <Link href="/contact#enquiry" className={`site-button ${styles.trial}`}>
              Book a free trial <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <nav className={styles.explore} aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul className={styles.quickLinks}>
              {quickLinks.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <section className={styles.contact} aria-labelledby="footer-contact">
            <h2 id="footer-contact">Get in touch</h2>
            <div className={styles.channels}>
              <a href={`mailto:${supportEmail}`} className={styles.channel}>
                <span><small>Email</small><strong>{supportEmail}</strong></span>
                <span className={styles.channelArrow} aria-hidden="true">↗</span>
              </a>
              <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className={styles.channel}>
                <span><small>WhatsApp</small><strong>{whatsAppNumber}</strong></span>
                <span className={styles.channelArrow} aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        </div>

        <nav className={styles.directories} aria-label="Browse classes, subjects, and regions">
          {directories.map(({ title, label, href, links }) => (
            <details key={href} name="footer-directory" className={styles.directory}>
              <summary>{title}<span className={styles.marker} aria-hidden="true" /></summary>
              <ul className={styles.directoryLinks}>
                <li className={styles.directoryOverview}><Link href={href}>{label} <span aria-hidden="true">→</span></Link></li>
                {links.map((link) => (
                  <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}</Link></li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <p className={styles.bottom}>© Thinkly Tutor. All rights reserved.</p>
      </div>
    </footer>
  );
}
