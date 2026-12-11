import Link from "next/link";
import { ArrowRight, Lightbulb, Droplets, Layers } from "lucide-react";

type Note = {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  body: string;
  tone: string;
};

const notes: Note[] = [
  {
    icon: Layers,
    title: "Stone joints",
    body: "Fit flagstone around changes in path width and direction.",
    tone: "from-[#ccd3cc] via-[#e2e6e0] to-[#eef0ec]",
  },
  {
    icon: Droplets,
    title: "Planting and drip irrigation",
    body: "Route water to planting beds and leave room for plants to fill in.",
    tone: "from-[#2f5d4e]/25 via-[#e2e6e0] to-[#eef0ec]",
  },
  {
    icon: Lightbulb,
    title: "Path lighting",
    body: "Place fixtures near turns and steps to make changes in level easier to see after dusk.",
    tone: "from-[#22302a]/20 via-[#e2e6e0] to-[#eef0ec]",
  },
];

export default function ProjectsInstallationDetails() {
  return (
    <section
      id="installation-details"
      aria-labelledby="installation-details-heading"
      className="w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-start md:gap-12">
          {/* Compact intro column */}
          <div className="min-w-0">
            <p className="font-dm-sans text-sm font-medium text-[#2f5d4e]">
              Installation Details
            </p>
            <h2
              id="installation-details-heading"
              className="mt-3 font-space-grotesk text-3xl font-semibold leading-tight text-[#22302a] md:text-4xl"
            >
              A Closer Look at the Work
            </h2>
            <p className="mt-4 max-w-[65ch] font-dm-sans text-base font-normal leading-relaxed text-[#22302a]/80">
              Look closely at how stone, plants, and lighting meet along a path.
            </p>
            <Link
              href="/landscape-services"
              className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-5 py-3 font-dm-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e2e6e0]"
            >
              Explore Landscape Services
              <ArrowRight className="h-4 w-4" aria-hidden={true} />
            </Link>
          </div>

          {/* Three stacked specimen rows, alternating photo placement */}
          <div className="grid grid-cols-1 gap-6 min-w-0">
            {notes.map((note, i) => {
              const photoFirst = i % 2 === 0;
              const Icon = note.icon;
              return (
                <article
                  key={note.title}
                  className="grid grid-cols-1 gap-6 overflow-hidden rounded-[14px] border border-[#ccd3cc] bg-[var(--color-surface)] p-4 sm:grid-cols-2 sm:items-center"
                >
                  <div
                    className={`min-h-[160px] min-w-[120px] overflow-hidden rounded-[10px] bg-gradient-to-br ${note.tone} ${
                      photoFirst ? "sm:order-1" : "sm:order-2"
                    }`}
                    aria-hidden={true}
                  />
                  <div
                    className={`min-w-0 ${
                      photoFirst ? "sm:order-2" : "sm:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f5d4e]/10 text-[#2f5d4e]">
                        <Icon className="h-4 w-4" aria-hidden={true} />
                      </span>
                      <h3 className="min-w-0 font-space-grotesk text-lg font-semibold leading-snug text-[#22302a]">
                        {note.title}
                      </h3>
                    </div>
                    <p className="mt-3 font-dm-sans text-base font-normal leading-relaxed text-[#22302a]/80">
                      {note.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
