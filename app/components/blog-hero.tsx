import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules bg-background pt-3 pb-6 md:pt-4 md:pb-8"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-[#22302a]">
          {/* Dusk landscape plate: layered ink gradient fallback (no verified photo asset supplied) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #22302a 0%, #2f5d4e 55%, #1b2620 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 80% at 78% 30%, rgba(244,247,243,0.18) 0%, rgba(244,247,243,0) 55%)",
            }}
          />
          {/* Localized ink gradient behind the copy, stopping partway across */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(20,28,24,0.92) 0%, rgba(20,28,24,0.78) 34%, rgba(20,28,24,0) 62%)",
            }}
          />

          <div className="relative z-10 flex min-h-[calc(100svh-var(--site-header-height))] flex-col justify-center px-6 py-12 md:px-12 md:py-16">
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-[#f4f7f3]/80">
              Bluestone Landscape &amp; Hardscape
            </p>
            <h1
              id="blog-hero-heading"
              className="mt-3 max-w-[12ch] text-balance font-display text-4xl font-semibold leading-[1.05] text-white md:text-6xl"
            >
              Landscape Design Blog
            </h1>
            <p className="mt-4 max-w-[42ch] font-sans text-base font-normal leading-relaxed text-[#f4f7f3] md:text-lg">
              Practical ideas for patios, water-wise planting, and outdoor
              lighting at Front Range homes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Landscape Design Consultation"
                data-quote-mode="book"
                className="inline-flex items-center justify-center rounded-lg bg-[var(--primary)] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#f4f7f3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22302a] focus-visible:outline-none"
              >
                Request a Design Consultation
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[#f4f7f3] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#f4f7f3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#22302a] focus-visible:outline-none"
              >
                Prefer to write to us? Use the contact form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
