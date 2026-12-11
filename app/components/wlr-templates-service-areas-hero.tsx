import Link from "next/link";

const CITY = "Boulder";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      aria-labelledby="area-hero-heading"
      className="wlr-bg-editorial-rules bg-background text-foreground"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 pt-8 pb-12 md:px-10 md:pt-10 md:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="font-body text-sm font-medium text-primary">
              Landscape Design in {CITY}
            </p>
            <h1
              id="area-hero-heading"
              className="font-heading mt-3 text-4xl leading-[1.05] font-semibold text-balance text-foreground md:text-5xl lg:text-6xl"
            >
              Landscape Design in {CITY}
            </h1>
            <p className="font-body mt-4 max-w-[46ch] text-base leading-relaxed text-foreground/80 md:text-lg">
              Residential landscape design and installation for Front Range
              homes.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Landscape Design Consultation"
                data-quote-mode="inquiry"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-transform duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none motion-reduce:transition-none"
              >
                Request a Design Consultation
              </button>
              <Link
                href="/projects"
                className="font-body inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                View Projects
              </Link>
            </div>
          </div>

          {/* CSS-only flagstone joint study (decorative, aria-hidden) */}
          <div
            aria-hidden="true"
            className="min-w-0 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)]"
          >
            <div className="relative aspect-[4/3] w-full">
              {/* irregular flagstone plates with pale joints */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-5 gap-[6px] p-[6px]">
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d8ddd4]" />
                <div className="col-span-2 row-span-1 rounded-[6px] bg-[#cfd5cc]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#dfe3dc]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d3d9d0]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#dce1d9]" />
                <div className="col-span-2 row-span-1 rounded-[6px] bg-[#d0d6cd]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d9ded5]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d4dad1]" />
                <div className="col-span-2 row-span-1 rounded-[6px] bg-[#dee2da]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d7dcd3]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d1d7ce]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#dce0d8]" />
                <div className="col-span-2 row-span-1 rounded-[6px] bg-[#d5dbd2]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#dadfd6]" />
                <div className="col-span-2 row-span-2 rounded-[6px] bg-[#d2d8cf]" />
                <div className="col-span-2 row-span-1 rounded-[6px] bg-[#dde1d9]" />
              </div>
              {/* soft directional light, fading to transparent partway across */}
              <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#22302a]/10 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
