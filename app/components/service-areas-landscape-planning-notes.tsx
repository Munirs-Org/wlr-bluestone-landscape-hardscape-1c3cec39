import { Compass, Layers, Droplets, Lightbulb } from "lucide-react";

const notes = [
  {
    icon: Compass,
    label: "Site assessment",
    text: "Note slopes, drainage, and where you get sun and shade.",
  },
  {
    icon: Layers,
    label: "Hardscape planning",
    text: "Map patio space, walking routes, and changes in grade.",
  },
  {
    icon: Droplets,
    label: "Planting and irrigation",
    text: "Match water-wise plants to site conditions and plan drip irrigation around them.",
  },
  {
    icon: Lightbulb,
    label: "Outdoor lighting",
    text: "Identify steps, paths, and seating areas that need light after dark.",
  },
];

export default function ServiceAreasLandscapePlanningNotes() {
  return (
    <section
      id="planning-your-yard"
      aria-labelledby="planning-your-yard-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-body text-xs font-medium uppercase tracking-widest text-[var(--color-primary)]">
            Planning notes
          </p>
          <h2
            id="planning-your-yard-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl"
          >
            Planning a Yard in Boulder County
          </h2>
          <p className="mt-4 font-body text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
            Start with how you use the yard, then plan the stonework, planting,
            and lighting together.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-12 md:gap-8">
          <ul className="grid grid-cols-1 gap-6 md:col-span-7 md:grid-cols-2 md:gap-8 [&>*]:min-w-0">
            {notes.map((note) => (
              <li
                key={note.label}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                  >
                    <note.icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-heading text-base font-semibold text-[var(--color-foreground)]">
                    {note.label}
                  </h3>
                </div>
                <p className="mt-3 font-body text-sm leading-relaxed text-[var(--color-foreground)]/75">
                  {note.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="md:col-span-5">
            <div
              aria-hidden="true"
              className="relative h-64 w-full overflow-hidden rounded-xl border border-[var(--color-border)] md:h-full md:min-h-[420px]"
              style={{
                background:
                  "linear-gradient(160deg, #e2e6e0 0%, #ccd3cc 45%, #b9c2b8 100%)",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "repeating-linear-gradient(115deg, rgba(47,93,78,0.08) 0px, rgba(47,93,78,0.08) 2px, transparent 2px, transparent 26px)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[var(--color-primary)]/25 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
