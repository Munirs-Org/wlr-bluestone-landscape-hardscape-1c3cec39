"use client";

import Link from "next/link";

export default function ProjectsConversionCta() {
  return (
    <section
      id="design-consultation"
      aria-labelledby="projects-cta-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 justify-items-center gap-8 text-center">
          <div className="max-w-2xl">
            <h2
              id="projects-cta-heading"
              className="font-space-grotesk text-3xl font-semibold leading-tight md:text-4xl"
            >
              What Would You Change in Your Yard?
            </h2>
            <p className="mx-auto mt-4 max-w-prose font-dm-sans text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Tell us what you want to use more, whether it&rsquo;s a patio, a
              path, or a steep side yard.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <button
              type="button"
              data-open-quote
              data-quote-mode="inquiry"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "inquiry" },
                    })
                  );
                }
              }}
              className="inline-flex min-h-11 items-center justify-center whitespace-normal rounded-[8px] bg-white px-6 py-3 font-dm-sans text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request a Design Consultation
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-white/60 px-6 py-3 font-dm-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us Directly
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
