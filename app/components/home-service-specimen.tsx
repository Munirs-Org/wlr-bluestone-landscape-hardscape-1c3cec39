import Link from "next/link";
import { ArrowRight, Layers, Droplets, Lightbulb, Mountain } from "lucide-react";
import { GeneratedImage_a53_home_service_specimen } from "../../components/generated-assets";

const services = [
  { name: "Retaining walls", icon: Mountain },
  { name: "Xeriscape planting", icon: Layers },
  { name: "Drip irrigation", icon: Droplets },
  { name: "Outdoor lighting", icon: Lightbulb },
];

export default function HomeServiceSpecimen() {
  return (
    <section
      id="landscape-services"
      aria-labelledby="home-service-specimen-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Landscape Services</p>
          <h2
            id="home-service-specimen-heading"
            className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Explore Landscape Design in Boulder
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.65fr_1fr]">
          {/* Left: compact flagstone feature */}
          <div className="min-w-0">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Flagstone patios
              </h3>
              <p className="mt-3 text-base font-normal leading-relaxed text-foreground/80">
                Natural stone set in sand over compacted base, graded for
                drainage and sized to how you actually use the yard. Every
                patio is cut and fitted on site, so joints stay tight and the
                surface stays level through freeze-thaw seasons.
              </p>
              <Link
                href="/landscape-services"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              >
                Explore Landscape Services
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Center: wide specimen photo */}
          <div className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border">
              <GeneratedImage_a53_home_service_specimen className="h-full w-full object-cover" />
            </div>
            <p className="mt-3 text-sm text-foreground/70">
              Flagstone patio with inset step lighting, Boulder, CO
            </p>
          </div>

          {/* Right: ruled service index */}
          <div className="min-w-0">
            <ul className="divide-y divide-border border-y border-border">
              {services.map((service) => (
                <li key={service.name} className="flex items-center gap-3 py-4">
                  <service.icon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[var(--primary)]"
                  />
                  <span className="min-w-0 text-base font-medium text-foreground">
                    {service.name}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70">
              Designed and installed together, so stonework, planting, water,
              and light work as one system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
