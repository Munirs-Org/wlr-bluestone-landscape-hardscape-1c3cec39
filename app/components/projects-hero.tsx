import Link from "next/link";
import { ArrowRight, ThumbsUp } from "lucide-react";
import { GeneratedImage_a53_projects__hero_1 } from "../../components/generated-assets";

export default function ProjectsHero() {
  return (
    <section
      id="projects-hero"
      className="wlr-bg-editorial-rules relative overflow-hidden bg-[var(--color-background,#eef0ec)]"
    >
      {/* Hero background layer: one wide dusk photograph, subject held to the right */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
          <GeneratedImage_a53_projects__hero_1 className="h-full w-full object-cover object-right" />
          {/* Directional edge gradient: pale ground fades in from the left, stopping partway across */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef0ec] via-[#eef0ec]/85 to-transparent md:via-[#eef0ec]/40 md:to-transparent" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#eef0ec] via-transparent to-transparent md:block" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--site-header-height,72px))] max-w-7xl flex-col justify-center px-6 pt-8 pb-20 md:px-10 md:pt-10 md:pb-28">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:items-center">
          <div className="min-w-0 max-w-xl">
            <p className="font-dm-sans text-sm font-medium tracking-wide text-[#2f5d4e]">
              Boulder County Landscape Projects
            </p>
            <h1 className="mt-3 font-space-grotesk text-4xl font-semibold leading-tight tracking-tight text-[#22302a] sm:text-5xl md:max-w-[13ch]">
              Built for Front Range Yards
            </h1>
            <p className="mt-4 max-w-[38ch] font-dm-sans text-base font-normal leading-relaxed text-[#22302a]/80 md:text-lg">
              See how flagstone, water-wise planting, and outdoor lighting shape
              spaces for everyday life.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                data-open-quote="Landscape Design Consultation"
                data-quote-mode="inquiry"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary,#2f5d4e)] px-6 py-3 font-dm-sans text-sm font-medium text-[var(--color-primary-foreground,#f4f7f3)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Request a Design Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="#project-gallery"
                className="inline-flex items-center gap-2 font-dm-sans text-sm font-medium text-[#22302a] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:outline-none"
              >
                <ThumbsUp className="h-4 w-4 text-[#2f5d4e]" aria-hidden="true" />
                View Projects
              </Link>
            </div>
          </div>
          {/* Right column stays open so the photograph reads cleanly beside the copy */}
          <div className="hidden min-w-0 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
