import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GeneratedImage_a53_home_project_gallery } from "../../components/generated-assets";

const projects = [
  {
    title: "Stepped flagstone patio with foothills view",
    detail: "A grade-stepped stone terrace that turns a sloped Boulder lot into usable seating.",
    alt: "Wide view of a stepped flagstone patio with seating and foothills beyond",
  },
  {
    title: "Terraced slope with native planting",
    detail: "Retaining walls and xeriscape planting that hold a hillside and cut watering.",
    alt: "Terraced slope with retaining walls and xeriscape planting",
  },
];

const details = [
  { label: "Outdoor lighting detail", alt: "Low-voltage lighting washing over stone steps at dusk" },
  { label: "Planting detail", alt: "Drip-irrigated native grasses and perennials along a stone edge" },
];

export default function HomeProjectGallery() {
  return (
    <section id="project-ideas" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2f5d4e]">Project ideas</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#22302a] md:text-4xl">
              Ideas for Your Yard
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#22302a]/80">
              See how stonework, planting, and lighting can work together.
            </p>
            <Link
              href="/projects"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#2f5d4e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 md:hidden"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <Link
            href="/projects"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#2f5d4e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 md:inline-flex"
          >
            View Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-xl border border-[#ccd3cc] bg-white"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#e2e6e0]">
                <GeneratedImage_a53_home_project_gallery
                  className="h-full w-full object-cover"
                  alt={project.alt}
                />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="line-clamp-2 text-balance text-lg font-semibold text-[#22302a]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#22302a]/75">{project.detail}</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {details.map((d) => (
                    <figure key={d.label} className="min-w-0">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#e2e6e0]">
                        <GeneratedImage_a53_home_project_gallery
                          className="h-full w-full object-cover"
                          alt={d.alt}
                        />
                      </div>
                      <figcaption className="mt-2 truncate text-xs text-[#22302a]/60">
                        {d.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
