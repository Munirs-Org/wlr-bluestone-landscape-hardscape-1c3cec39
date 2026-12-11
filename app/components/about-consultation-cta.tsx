"use client";

import Link from "next/link";

export default function AboutConsultationCta() {
  return (
    <section
      aria-labelledby="about-consultation-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <p className="font-body text-xs font-medium uppercase tracking-widest text-[var(--primary-foreground)]/80">
            Start the conversation
          </p>
          <h2
            id="about-consultation-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[var(--primary-foreground)] md:text-4xl"
          >
            Tell Us About Your Yard
          </h2>
          <p className="font-body max-w-lg text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
            Tell us how you want to use the space and what you&rsquo;d like to change.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              data-open-quote
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", { detail: { mode: "inquiry" } })
                  );
                }
              }}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-body text-sm font-medium text-[var(--primary)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request a Design Consultation
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[var(--primary-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
