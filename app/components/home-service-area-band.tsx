import Link from "next/link";

const cities = [
  { name: "Boulder, CO", href: "/service-areas/boulder-co" },
  { name: "Louisville, CO", href: "/service-areas/louisville-co" },
  { name: "Lafayette, CO", href: "/service-areas/lafayette-co" },
  { name: "Longmont, CO", href: "/service-areas/longmont-co" },
];

export default function HomeServiceAreaBand() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <div>
            <p className="text-sm font-medium text-[#2f5d4e]">Service Areas</p>
            <h2
              id="service-areas-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#22302a] md:text-4xl"
            >
              Where We Work
            </h2>
            <p className="mt-4 max-w-sm text-base font-normal leading-relaxed text-[#22302a]/80">
              Residential landscape design and installation for Front Range
              homes.
            </p>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-2 rounded-md text-sm font-medium text-[#2f5d4e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="md:border-l md:border-[#ccd3cc] md:pl-12">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {cities.map((city) => (
                <li key={city.name}>
                  <Link
                    href={city.href}
                    className="group inline-flex items-center gap-3 rounded-md text-base font-medium text-[#22302a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[#2f5d4e] transition-transform group-hover:scale-125"
                    />
                    <span className="underline-offset-4 group-hover:underline">
                      {city.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
