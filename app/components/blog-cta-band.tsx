"use client";

import Link from "next/link";

export default function BlogCtaBand() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      id="design-consultation"
      aria-labelledby="design-consultation-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 justify-items-center gap-6 px-6 text-center md:px-12">
        <h2
          id="design-consultation-heading"
          className="font-display text-3xl font-semibold text-[var(--primary-foreground)] md:text-4xl"
        >
          Ready to Plan Your Yard?
        </h2>
        <p className="max-w-prose font-sans text-base font-normal leading-relaxed text-[var(--primary-foreground)]">
          Tell us what you want to change about your Front Range landscape.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote
            onClick={openQuote}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-sans text-sm font-medium text-[var(--primary)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Request a Design Consultation
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Contact Bluestone
          </Link>
        </div>
      </div>
    </section>
  );
}
