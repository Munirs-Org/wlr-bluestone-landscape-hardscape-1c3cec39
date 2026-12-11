import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-editorial-rules relative flex w-full items-end overflow-hidden bg-background"
    >
      <div className="absolute inset-0 min-h-[120px]">
        <GeneratedImage_a53_contact__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* localized ink scrim behind the copy panel only */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full md:w-[58%] bg-[#111315]/70"
          style={{
            maskImage:
              "linear-gradient(to right, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, black 55%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid min-h-[calc(100svh-var(--site-header-height))] grid-cols-1 items-end gap-8 py-8 md:grid-cols-12 md:py-12">
          <div className="md:col-span-7">
            <div className="max-w-xl rounded-lg bg-[#111315]/80 p-6 text-white backdrop-blur-sm md:p-8">
              <p className="font-body text-xs font-medium uppercase tracking-widest text-[#f4f7f3]/80">
                Boulder County, Colorado
              </p>
              <h1
                id="contact-hero-heading"
                className="mt-3 font-heading text-[clamp(1.5rem,4vw,3.25rem)] font-bold leading-[1.06] tracking-tight text-balance text-white md:max-w-[18ch]"
              >
                Contact Bluestone Landscape &amp; Hardscape
              </h1>
              <p className="mt-4 max-w-[44ch] font-body text-base font-normal leading-relaxed text-pretty text-[#f4f7f3]/90">
                Tell us what you have in mind for your Front Range yard, from a
                flagstone patio to water-wise planting.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  data-open-quote="Design Consultation"
                  data-quote-mode="inquiry"
                  className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-transform duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#f4f7f3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111315] active:scale-[0.98] motion-reduce:transition-none"
                >
                  Request a Design Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
