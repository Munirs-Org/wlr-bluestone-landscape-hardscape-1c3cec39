import Link from "next/link";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      id="service-areas-hero"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height))] items-center overflow-hidden bg-[#22302a]"
    >
      {/* Full-bleed photograph background layer */}
      <div className="absolute inset-0 -z-10">
        <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Localized left ink gradient: solid at the left edge, fading out partway across */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1a241f]/95 via-[#1a241f]/70 to-transparent md:to-transparent"
          style={{ backgroundSize: "100% 100%" }}
        />
        {/* Narrow-screen deepened scrim for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1a241f]/80 via-transparent to-[#1a241f]/40 md:hidden"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-10">
        <div className="relative grid grid-cols-12 items-center gap-8 [&>div]:min-w-0">
          <div className="col-span-12 py-20 md:py-28 lg:col-span-7">
            <p className="font-body text-xs font-medium uppercase tracking-widest text-[#f4f7f3]/80">
              Boulder County, Colorado
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
              Landscape Design
              <br />
              Service Areas
            </h1>
            <p className="mt-5 max-w-xl font-body text-base font-normal leading-relaxed text-[#f4f7f3] md:text-lg">
              Residential landscape design and installation in Boulder,
              Louisville, Lafayette, and Longmont.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                data-open-quote="Landscape Design Consultation"
                data-quote-mode="inquiry"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#f4f7f3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a241f] focus-visible:outline-none"
              >
                Request a Design Consultation
              </button>
              <Link
                href="/service-areas#explore-service-areas"
                className="inline-flex items-center justify-center rounded-[8px] border border-[#f4f7f3]/60 px-6 py-3 font-body text-sm font-medium text-white transition-colors duration-200 hover:bg-[#f4f7f3]/10 focus-visible:ring-2 focus-visible:ring-[#f4f7f3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a241f] focus-visible:outline-none"
              >
                Explore Service Areas
              </Link>
            </div>
          </div>
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
