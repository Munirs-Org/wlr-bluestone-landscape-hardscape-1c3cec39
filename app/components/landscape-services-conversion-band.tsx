"use client";

import Link from "next/link";

export default function LandscapeServicesConversionBand() {
  return (
    <section
      id="plan-your-yard"
      aria-labelledby="plan-your-yard-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 text-center md:px-12 lg:px-10">
        <h2
          id="plan-your-yard-heading"
          className="text-balance text-3xl font-semibold text-[var(--primary-foreground)] md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Let&rsquo;s Plan Your Yard
        </h2>
        <p className="mx-auto mt-4 max-w-[55ch] text-base font-normal text-[var(--primary-foreground)]/85">
          Tell us what you&rsquo;d like to change and how you want to use your
          outdoor space.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            data-open-quote
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", {
                    detail: { mode: "inquiry" },
                  })
                );
              }
            }}
            className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)] sm:w-auto"
          >
            Request a Design Consultation
          </button>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)] sm:w-auto"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
