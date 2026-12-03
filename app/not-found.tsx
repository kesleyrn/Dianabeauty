import Link from "next/link";

export default function NotFound() {
  return (
    <section className="error-page">
      <div className="container error-page-inner">
        <p className="eyebrow">404 · Page not found</p>
        <h1>Let&apos;s get you back to beauty.</h1>
        <p>The page you&apos;re looking for may have moved or no longer exists.</p>
        <Link className="button" href="/">
          Back to home <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
