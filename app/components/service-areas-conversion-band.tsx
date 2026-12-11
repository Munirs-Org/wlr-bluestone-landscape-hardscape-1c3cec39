"use client";

import Link from "next/link";

export default function ServiceAreasConversionBand() {
  return (
    <section
      aria-labelledby="service-areas-cta-heading"
      className="wlr-bg-editorial-rules bg-[var(--primary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-7">
            <p className="font-body text-xs font-medium uppercase tracking-widest text-[var(--primary-foreground)]/80">
              Service Areas
            </p>
            <h2
              id="service-areas-cta-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[var(--primary-foreground)] md:text-4xl"
            >
              Tell Us Where You&rsquo;re Planning
            </h2>
            <p className="mt-4 max-w-xl font-body text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Share your city and what you&rsquo;d like to change about your yard.
            </p>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
            <button
              type="button"
              data-open-quote
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-body text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              onClick={(e) => {
                const target = e.currentTarget;
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", {
                    detail: { mode: "inquiry", returnFocusTo: target },
                  })
                );
              }}
            >
              Request a Design Consultation
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Bluestone
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
