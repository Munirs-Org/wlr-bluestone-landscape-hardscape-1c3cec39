import Link from "next/link";
import { GeneratedImage_a53_about__hero_1 } from "../../components/generated-assets";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-10 md:pt-8 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="min-h-[calc(100svh-var(--site-header-height))] flex flex-col justify-center">
          <h1 className="font-heading text-[clamp(1.75rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-foreground">
            About Bluestone
            <br className="hidden md:block" /> Landscape &amp; Hardscape
          </h1>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-end">
            <div className="min-w-0">
              <p className="font-body max-w-sm text-base font-normal leading-relaxed text-foreground md:text-lg">
                Residential landscape design and installation for Front Range
                homes.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  data-open-quote="Design Consultation"
                  data-quote-mode="inquiry"
                  className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Request a Design Consultation
                </button>
                <Link
                  href="/contact"
                  className="font-body text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Or send a full inquiry
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <div className="aspect-video w-full overflow-hidden rounded-[14px] border border-[var(--color-border)]">
                <GeneratedImage_a53_about__hero_1
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
