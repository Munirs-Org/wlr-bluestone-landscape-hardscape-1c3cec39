import Link from "next/link";

const serviceAreas = [
  { label: "Boulder, CO", href: "/service-areas/boulder-co" },
  { label: "Louisville, CO", href: "/service-areas/louisville-co" },
  { label: "Lafayette, CO", href: "/service-areas/lafayette-co" },
  { label: "Longmont, CO", href: "/service-areas/longmont-co" },
];

export default function ContactServiceAreaBand() {
  return (
    <section
      id="service-area"
      aria-labelledby="service-area-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="border-t border-[var(--color-border)] pt-12 md:pt-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
            {/* Text column */}
            <div className="min-w-0">
              <p className="font-body text-xs font-medium uppercase tracking-widest text-[var(--color-primary)]">
                Service Area
              </p>
              <h2
                id="service-area-heading"
                className="mt-3 font-heading text-3xl font-bold tracking-tight text-[var(--color-foreground)]"
              >
                Where We Design and Install
              </h2>
              <p className="mt-4 max-w-[65ch] font-body text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
                We design and install residential landscapes in these Front
                Range communities.
              </p>

              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                {serviceAreas.map((area) => (
                  <li key={area.label} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <Link
                      href={area.href}
                      className="font-body text-base font-medium text-[var(--color-foreground)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
                    >
                      {area.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/service-areas"
                  className="inline-flex items-center rounded-[8px] bg-[var(--color-primary)] px-6 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
                >
                  See Service Areas
                </Link>
              </div>
            </div>

            {/* Quiet stone-detail panel */}
            <div className="min-w-0">
              <div
                aria-hidden="true"
                className="h-64 w-full rounded-[14px] border border-[var(--color-border)] bg-gradient-to-br from-[#eef0ec] via-[#e2e6e0] to-[#ccd3cc] md:h-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
