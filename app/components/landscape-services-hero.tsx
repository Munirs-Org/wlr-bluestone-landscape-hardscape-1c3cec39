import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function LandscapeServicesHero() {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-8 md:pt-8 md:pb-10"
    >
      <div className="mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-start px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:gap-8 text-center">
          <p className="text-sm font-medium text-[#2f5d4e]">
            Residential landscaping in Boulder, CO
          </p>
          <h1
            id="services-hero-heading"
            className="mx-auto max-w-[18ch] text-balance text-4xl font-semibold leading-tight text-[#22302a] md:text-6xl"
            style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
          >
            Landscape Design and Installation
          </h1>
          <p className="mx-auto max-w-[60ch] text-pretty text-base font-normal text-[#22302a] md:text-lg">
            Flagstone patios, water-wise planting and outdoor lighting for Front
            Range homes.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              data-open-quote="Landscape Design Consultation"
              data-quote-mode="inquiry"
              className="inline-flex items-center justify-center rounded-[8px] bg-[#2f5d4e] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Request a Design Consultation
            </button>
          </div>
        </div>

        <div className="mt-6 md:mt-8">
          <div className="relative mx-auto aspect-video w-full max-h-[400px] overflow-hidden rounded-[14px] border border-[#ccd3cc] bg-[#e2e6e0]">
            <GeneratedImage_a53_services__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
