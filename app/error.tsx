"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="py-24">
      <h2>We couldn’t load this page.</h2>
      <button className="pill mt-6" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
