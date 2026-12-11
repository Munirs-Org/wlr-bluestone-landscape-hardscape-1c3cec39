"use client";

import Link from "next/link";

export default function HomeConversionCta() {
  return (
    <section
      id="design-consultation"
      aria-labelledby="design-consultation-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="design-consultation-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Tell Us What You Want to Change
          </h2>
          <p className="max-w-prose text-pretty text-base font-normal leading-relaxed text-foreground/80">
            Share what you have in mind, from a new patio to a full yard
            redesign.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", {
                    detail: { mode: "inquiry" },
                  })
                );
              }}
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Request a Design Consultation
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--border)] bg-background px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
