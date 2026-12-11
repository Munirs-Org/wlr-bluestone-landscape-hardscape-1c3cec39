import Link from "next/link";

const planningNotes = [
  "Lay out patios and walls around the grade and paths of travel.",
  "Plan drip irrigation alongside water-wise planting.",
  "Choose lighting locations around steps, paths and seating.",
];

const detailCards = [
  {
    title: "Stone joints",
    caption:
      "Flagstone set in stabilized joints that stay level and drain cleanly through Front Range freeze-thaw cycles.",
    gradient: "linear-gradient(135deg, #ccd3cc 0%, #a9b3a7 55%, #8b978a 100%)",
  },
  {
    title: "Planting texture",
    caption:
      "Layered xeriscape beds mixing ornamental grasses, groundcovers and seasonal color that hold up with low water.",
    gradient: "linear-gradient(135deg, #e2e6e0 0%, #b9c4b6 50%, #7d8f7c 100%)",
  },
  {
    title: "Path lighting",
    caption:
      "Low-voltage fixtures placed at steps, path edges and seating so the yard stays usable after dark.",
    gradient: "linear-gradient(135deg, #22302a 0%, #3c4f45 55%, #2f5d4e 100%)",
  },
];

export default function LandscapeServicesLandscapeSpecimens() {
  return (
    <section
      id="yard-details"
      aria-labelledby="yard-details-heading"
      className="w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12">
          {/* Heading + planning notes */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2f5d4e]">
              Materials and planning
            </p>
            <h2
              id="yard-details-heading"
              className="mt-3 text-balance text-3xl font-semibold text-[#22302a] md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What Can Go Into Your Yard?
            </h2>
            <p className="mt-4 max-w-[45ch] text-base font-normal text-[#22302a]/80">
              Start with how you want to use the space, then choose the details
              that make it work.
            </p>
            <ul className="mt-8 space-y-4">
              {planningNotes.map((note) => (
                <li key={note} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#2f5d4e]"
                  />
                  <span className="text-base font-normal text-[#22302a]">
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Wide project view, single anchor to /projects */}
          <div className="lg:col-span-7">
            <Link
              href="/projects"
              className="group relative block overflow-hidden rounded-xl border border-[#ccd3cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e2e6e0]"
              aria-label="Explore landscape projects by Bluestone Landscape & Hardscape"
            >
              <div
                className="aspect-[16/10] w-full"
                style={{
                  background:
                    "linear-gradient(120deg, #eef0ec 0%, #ccd3cc 30%, #7d8f7c 65%, #2f5d4e 100%)",
                }}
                role="img"
                aria-label="Wide view of a completed Front Range landscape project"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ccd3cc] bg-white px-5 py-4">
                <p className="min-w-0 text-base font-medium text-[#22302a]">
                  A complete Front Range yard, start to finish
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#2f5d4e]">
                  Explore Landscape Projects
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Three equally cropped detail cards, static */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {detailCards.map((card) => (
            <figure key={card.title} className="min-w-0">
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#ccd3cc]"
                style={{ background: card.gradient }}
                role="img"
                aria-label={`${card.title} detail`}
              />
              <figcaption className="mt-3 min-w-0">
                <h3
                  className="text-lg font-semibold text-[#22302a]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {card.title}
                </h3>
                <p className="mt-1 text-sm font-normal leading-relaxed text-[#22302a]/75">
                  {card.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
