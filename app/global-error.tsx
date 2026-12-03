"use client";

export default function GlobalError({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <section className="error-page">
          <div className="container error-page-inner">
            <p className="eyebrow">Something went wrong</p>
            <h1>We&apos;re sorry for the interruption.</h1>
            <p>Please try again or return to the home page.</p>
            <div className="error-actions">
              <button className="button" type="button" onClick={reset}>
                Try again
              </button>
              <a className="text-link" href="/">
                Go to home <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
