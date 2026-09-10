"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container not-found">
      <p className="eyebrow">A SMALL HICCUP</p>
      <h1>
        Let’s give that
        <br />
        another try.
      </h1>
      <p>Something didn’t load as expected.</p>
      <button className="button button-primary" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
