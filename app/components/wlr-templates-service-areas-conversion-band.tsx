"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesServiceAreasConversionBand() {
  return (
    <section
      aria-labelledby="plan-your-yard-heading"
      className="wlr-bg-editorial-rules bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-[var(--primary-foreground)]/80">
            Next Step
          </p>
          <h2
            id="plan-your-yard-heading"
            className="font-heading text-3xl font-semibold text-balance text-[var(--primary-foreground)] md:text-4xl"
          >
            Plan Your Boulder Yard
          </h2>
          <p className="max-w-xl font-body text-base leading-relaxed text-[var(--primary-foreground)]/90">
            Tell us what you want to change, from a new patio to water-wise
            planting.
          </p>
          <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
            <button
              type="button"
              data-open-quote
              onDoubleClick={undefined}
              className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-body text-sm font-medium text-[var(--primary)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request a Design Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[var(--primary-foreground)]/40 px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-200 hover:border-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us Directly
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
