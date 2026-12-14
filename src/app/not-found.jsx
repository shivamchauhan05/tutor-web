import Link from "next/link";

export default function NotFound() {
  return (
    <section className="learning-hero" aria-labelledby="missing-title">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <h1 id="missing-title">Page not found</h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          The address may have changed. Explore classes and subjects, or return to the home page.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="site-button">Return home</Link>
          <Link href="/classes" className="site-button site-button--secondary">Browse classes</Link>
          <Link href="/subjects" className="site-button site-button--secondary">Browse subjects</Link>
        </div>
      </div>
    </section>
  );
}
