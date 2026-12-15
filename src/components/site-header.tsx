import Image from "next/image";
import Link from "next/link";
import NavigationDisclosure from "./navigation-disclosure";
import { classLinks, navigation, subjectHrefs, subjects } from "@/lib/site-data";
import { regionLinks } from "@/lib/regions/catalog";

const home = navigation[0];
const quickLinks = navigation.slice(1);
const menus = [
  {
    label: "Classes",
    layout: "nav-links--classes",
    items: classLinks,
    browse: { label: "View all classes", href: "/classes" },
  },
  {
    label: "Subjects",
    layout: "nav-links--subjects",
    items: subjects.map((label) => ({ label, href: subjectHrefs[label] })),
    browse: { label: "View all subjects", href: "/subjects" },
  },
  {
    label: "Regions",
    layout: "",
    items: regionLinks,
    browse: { label: "View all regions", href: "/regions" },
  },
];

function MenuLinks({ menu }: { menu: (typeof menus)[number] }) {
  return (
    <>
      <ul className={`nav-links ${menu.layout}`}>
        {menu.items.map(({ label, href }) => (
          <li key={label}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
      {menu.browse && (
        <Link href={menu.browse.href} className="nav-browse">
          {menu.browse.label}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50">
      <nav aria-label="Main navigation" className="header-shell">
        <Link href="/" className="site-wordmark header-brand">
          <span className="header-mark">
            <Image src="/images/logo.jpeg" alt="" width={48} height={48} className="site-logo" />
          </span>
          <span>Thinkly Tutor</span>
        </Link>

        <div className="header-desktop">
          {menus.map((menu) => (
            <NavigationDisclosure key={menu.label} name="desktop-nav" className="nav-disclosure header-item">
              <summary className="nav-trigger">
                {menu.label}
                <span aria-hidden="true" className="nav-chevron" />
              </summary>
              <div className="nav-panel header-dropdown">
                <MenuLinks menu={menu} />
              </div>
            </NavigationDisclosure>
          ))}
          {quickLinks.map(({ label, href }) => (
            <Link key={href} href={href} className="nav-trigger">{label}</Link>
          ))}
        </div>

        <div className="header-actions">
          <Link href="/login" className="header-login nav-trigger">Login</Link>
          <Link href="/contact#enquiry" className="site-button header-trial">
            Book a Trial
            <span aria-hidden="true" className="header-trial-arrow">→</span>
          </Link>
          <NavigationDisclosure className="nav-disclosure header-mobile">
            <summary className="header-toggle" aria-label="Menu">
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </summary>
            <div className="nav-panel header-mobile-panel">
              <Link href={home.href} className="nav-trigger">{home.label}</Link>
              {menus.map((menu) => (
                <NavigationDisclosure key={menu.label} name="mobile-nav" className="nav-disclosure">
                  <summary className="nav-trigger">
                    {menu.label}
                    <span aria-hidden="true" className="nav-chevron" />
                  </summary>
                  <div className="mobile-submenu">
                    <MenuLinks menu={menu} />
                  </div>
                </NavigationDisclosure>
              ))}
              {quickLinks.map(({ label, href }) => (
                <Link key={href} href={href} className="nav-trigger">{label}</Link>
              ))}
              <Link href="/login" className="nav-trigger">Login</Link>
            </div>
          </NavigationDisclosure>
        </div>
      </nav>
    </header>
  );
}
