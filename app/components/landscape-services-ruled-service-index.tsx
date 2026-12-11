const services = [
  {
    name: "Landscape Design",
    description:
      "A complete planting and stonework plan for your yard, drawn to fit your lot and how you live outdoors.",
  },
  {
    name: "Flagstone Patios",
    description:
      "Natural stone patios laid on a properly prepared base so they stay level and drain well through Front Range winters.",
  },
  {
    name: "Retaining Walls",
    description:
      "Segmental and boulder walls that hold grade on sloped Boulder County lots and turn awkward hillsides into usable space.",
  },
  {
    name: "Xeriscape Planting",
    description:
      "Low-water beds with native and drought-tolerant plants that look full from spring through fall without heavy irrigation.",
  },
  {
    name: "Drip Irrigation & Outdoor Lighting",
    description:
      "Efficient drip zones for new beds and low-voltage lighting that makes paths and patios usable after dark.",
  },
];

export default function LandscapeServicesRuledServiceIndex() {
  return (
    <section
      id="service-index"
      aria-labelledby="service-index-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#2f5d4e]">Landscape services</p>
          <h2
            id="service-index-heading"
            className="mt-3 text-balance text-3xl font-semibold text-[#22302a] md:text-4xl"
          >
            Explore Boulder Landscape Design and Hardscaping
          </h2>
          <p className="mt-4 text-base text-[#22302a]/75">
            Plan the stonework, planting and utilities together so each part of
            the yard serves a purpose.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-8 md:mt-16">
          {services.map((service) => (
            <li
              key={service.name}
              className="border-t border-[#ccd3cc] pt-6 md:pt-8"
            >
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10">
                <h3 className="flex min-w-0 items-center gap-3 text-lg font-semibold text-[#22302a]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#2f5d4e]"
                  />
                  {service.name}
                </h3>
                <p className="min-w-0 text-base leading-relaxed text-[#22302a]/75">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
