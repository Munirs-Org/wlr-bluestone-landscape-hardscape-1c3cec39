import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogEditorialCardGrid() {
  return (
    <section
      id="landscape-guides"
      aria-labelledby="landscape-guides-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-primary">
              Field Notes
            </p>
            <h2
              id="landscape-guides-heading"
              className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl"
            >
              Explore Landscape Design Blog
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-base font-normal leading-relaxed text-foreground/80">
              Start with three details that shape how a yard feels and works:
              the stone underfoot, the planting around it, and the light after
              dark.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 font-sans text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            View Landscape Projects
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
