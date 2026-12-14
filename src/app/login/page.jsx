import Link from "next/link";
import { Breadcrumbs } from "@/components/learning/learning-sections";

export const metadata = {
  title: "Student Login | Thinkly Tutor",
  description: "Find your Thinkly Tutor student portal or contact the team for access to your lessons.",
  robots: { index: false },
};

function getPortalUrl() {
  const value = process.env.THINKLY_STUDENT_PORTAL_URL?.trim();
  if (!value) return null;

  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password ? url.href : null;
}

export default function LoginPage() {
  const portalUrl = getPortalUrl();

  return (
    <section className="learning-hero" aria-labelledby="login-title">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:px-8 sm:pb-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Login" }]} />
        <h1 id="login-title" className="mt-8">Student login</h1>
        <div className="surface-card mt-6 max-w-xl p-6 sm:p-8">
          <p className="leading-7 text-muted">
            {portalUrl
              ? "Open the student portal to access your account. If you need help signing in, contact the Thinkly Tutor team."
              : "Use the lesson link shared by your tutor. If you need the link again, contact the Thinkly Tutor team."}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {portalUrl && <a href={portalUrl} className="site-button">Open student portal</a>}
            <Link href="/contact" className={portalUrl ? "site-button site-button--secondary" : "site-button"}>
              Get help with access
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
