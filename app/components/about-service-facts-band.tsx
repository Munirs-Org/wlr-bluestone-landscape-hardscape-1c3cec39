import Link from "next/link";

const facts = [
  {
    value: "2",
    label: "Phases",
    text: "Residential landscape design and installation, handled end to end.",
  },
  {
    value: "5",
    label: "Services",
    text: "Flagstone patios, retaining walls, xeriscape planting, drip irrigation, and outdoor lighting.",
  },
  {
    value: "4",
    label: "Cities",
    text: "Boulder, Louisville, Lafayette, and Longmont.",
  },
];

export default function AboutServiceFactsBand() {
  return (
    <section
      id="about-service-facts-band"
      aria-labelledby="about-service-facts-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-neutral-dark)] text-[var(--color-neutral-dark-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <h2
          id="about-service-facts-heading"
          className="font-heading text-3xl font-bold tracking-tight md:text-4xl"
        >
          What We Do and Where
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="min-w-0 border-t border-white/20 pt-6"
            >
              <p className="flex items-baseline gap-3">
                <span className="font-heading text-4xl font-bold tabular-nums md:text-5xl">
                  {fact.value}
                </span>
                <span className="font-body text-xs font-medium uppercase tracking-widest text-white/70">
                  {fact.label}
                </span>
              </p>
              <p className="mt-4 font-body text-base font-normal leading-relaxed text-white/80">
                {fact.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/landscape-services"
            className="inline-flex items-center justify-center rounded-[8px] bg-[var(--color-primary)] px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
          >
            Explore Landscape Services
          </Link>
        </div>
      </div>
    </section>
  );
}
