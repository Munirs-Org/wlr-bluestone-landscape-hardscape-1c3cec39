import Link from "next/link";
import Image from "next/image";
import { Layers, Mountain, Sprout } from "lucide-react";

const projects = [
  {
    badge: "Flagstone Patios",
    icon: Layers,
    title: "A Level Place to Sit and Gather",
    body: "A flagstone patio set flush into the grade gives this Boulder yard a flat, dry surface for dining and lounging, with planting softening the edges.",
    src: "/images/projects-flagstone-patio.jpg",
    alt: "Flagstone patio with seating area and layered planting in a Boulder County backyard",
  },
  {
    badge: "Retaining Walls",
    icon: Mountain,
    title: "Usable Areas on a Sloped Lot",
    body: "Stone retaining walls turn a steep Louisville backyard into terraced levels, holding the slope while creating room for play and planting.",
    src: "/images/projects-retaining-wall.jpg",
    alt: "Stone retaining wall terracing a sloped Front Range residential yard",
  },
  {
    badge: "Xeriscape Planting",
    icon: Sprout,
    title: "Water-Wise Plants Along Paths and Slopes",
    body: "Layered drought-tolerant planting lines a Lafayette walkway, replacing high-water turf with texture, color, and far less irrigation.",
    src: "/images/projects-xeriscape.jpg",
    alt: "Xeriscape garden bed with water-wise plants along a stone path",
  },
];

export default function ProjectsProjectGallery() {
  return (
    <section
      id="project-gallery"
      aria-labelledby="project-gallery-heading"
      className="w-full bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <h2
            id="project-gallery-heading"
            className="font-space-grotesk text-3xl font-semibold leading-tight text-foreground md:text-4xl"
          >
            Explore Boulder County Landscape Projects
          </h2>
          <p className="mt-4 font-dm-sans text-base leading-relaxed text-foreground/80">
            See how stonework and planting can make a Front Range yard easier
            to use.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ badge, icon: Icon, title, body, src, alt }) => (
            <article
              key={title}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background"
            >
              <div className="aspect-video w-full overflow-hidden bg-surface-alt">
                <Image
                  src={src}
                  alt={alt}
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="sync"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                  <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-md border border-border bg-surface px-2.5 py-1 font-dm-sans text-xs font-medium text-primary">
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    {badge}
                  </span>
                </div>
                <h3 className="font-space-grotesk text-xl font-semibold leading-snug text-foreground">
                  {title}
                </h3>
                <p className="mt-3 font-dm-sans text-sm leading-relaxed text-foreground/80">
                  {body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 font-dm-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
