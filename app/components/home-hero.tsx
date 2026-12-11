import Link from "next/link";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      id="home-hero"
      aria-labelledby="home-hero-heading"
      className="wlr-bg-editorial-rules relative flex min-h-[calc(100svh-var(--site-header-height))] w-full items-start overflow-hidden bg-[#22302a]"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <GeneratedImage_a53_home__hero_1 />
      </div>

      {/* Localized ink gradient behind the copy and CTA group, fading out toward the right */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-full md:w-[62%]"
        style={{
          background:
            "linear-gradient(90deg, rgba(17,24,20,0.88) 0%, rgba(17,24,20,0.72) 38%, rgba(17,24,20,0.35) 68%, rgba(17,24,20,0) 100%)",
        }}
      />
      {/* Subtle bottom scrim for legibility on narrow crops */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(17,24,20,0) 0%, rgba(17,24,20,0.55) 100%)",
        }}
      />

      {/* Copy container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 content-start gap-6 px-6 pb-10 pt-10 md:px-12 md:pb-14 md:pt-16">
        <div className="col-span-12 md:col-span-7">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-[#dfe7e1]">
            Bluestone Landscape &amp; Hardscape
          </p>
          <h1
            id="home-hero-heading"
            className="max-w-[15ch] text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-white md:text-6xl"
          >
            Landscape Design in Boulder
          </h1>
          <p className="mt-5 max-w-[42ch] text-base font-normal leading-relaxed text-[#e6ece7] md:text-lg">
            We design and install Front Range landscapes with flagstone
            patios, retaining walls, and water-wise planting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-open-quote="Landscape Design Consultation"
              data-quote-mode="inquiry"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#22302a] focus-visible:outline-none"
            >
              Request a Design Consultation
            </button>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] border border-white/60 px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#22302a] focus-visible:outline-none"
            >
              View Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
