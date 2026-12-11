import Link from "next/link";

const notes = [
  {
    title: "Flagstone Patios",
    body: "Natural stone patios sized and graded for how you actually use the yard, with joints set to handle Front Range freeze-thaw.",
  },
  {
    title: "Retaining Walls",
    body: "Segmented and boulder walls that hold slope, manage drainage, and turn an awkward grade into usable terraced space.",
  },
  {
    title: "Xeriscape Planting",
    body: "Low-water beds built around native and drought-tolerant plants that stay presentable through hot, dry summers.",
  },
  {
    title: "Drip Irrigation",
    body: "Zoned drip systems that water beds efficiently, cut waste, and keep new plantings established without daily attention.",
  },
  {
    title: "Outdoor Lighting",
    body: "Path, step, and accent lighting that makes patios and walkways safe and usable after the sun drops behind the Flatirons.",
  },
];

export default function WlrTemplatesServiceAreasServiceSpecimens() {
  return (
    <section
      id="area-services"
      aria-labelledby="area-services-heading"
      className="w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-body text-sm font-medium text-[var(--color-primary)]">
              What we build
            </p>
            <h2
              id="area-services-heading"
              className="mt-3 font-heading text-3xl font-semibold text-balance text-[var(--color-foreground)] md:text-4xl"
            >
              Landscape Services in {`{city}`}
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-[var(--color-foreground)]/80">
              Explore options for patios, planting beds and the paths between
              them.
            </p>
            <Link
              href="/landscape-services"
              className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-5 py-3 font-body text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
            >
              Explore Landscape Services
            </Link>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
            {notes.map((note) => (
              <div
                key={note.title}
                className="min-w-0 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-background)] p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-[var(--color-foreground)]">
                  {note.title}
                </h3>
                <p className="mt-2 font-body text-base leading-relaxed text-[var(--color-foreground)]/80">
                  {note.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
