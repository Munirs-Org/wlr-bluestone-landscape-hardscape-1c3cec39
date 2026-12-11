import Link from "next/link";

const cities = [
  { name: "Boulder, CO", href: "/service-areas/boulder-co" },
  { name: "Louisville, CO", href: "/service-areas/louisville-co" },
  { name: "Lafayette, CO", href: "/service-areas/lafayette-co" },
  { name: "Longmont, CO", href: "/service-areas/longmont-co" },
];

export default function AboutServiceAreaList() {
  return (
    <section
      id="where-we-work"
      aria-labelledby="where-we-work-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div className="min-w-0">
            <h2
              id="where-we-work-heading"
              className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Where We Work
            </h2>
          </div>
          <div className="min-w-0">
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {cities.map((city) => (
                <li key={city.name} className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span className="font-body text-base font-normal leading-relaxed text-foreground">
                    {city.name}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 font-body text-base font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View Service Areas
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
