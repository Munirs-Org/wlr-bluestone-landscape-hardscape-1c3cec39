import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasFeaturedAreaGrid() {
  return (
    <section
      id="explore-service-areas"
      aria-labelledby="explore-service-areas-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-xs font-medium uppercase tracking-widest text-[#2f5d4e]">
            Service Areas
          </p>
          <h2
            id="explore-service-areas-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#22302a] md:text-4xl"
          >
            Explore Landscape Design Service Areas
          </h2>
          <p className="mt-4 font-body text-base font-normal leading-relaxed text-[#22302a]/80">
            Bluestone Landscape &amp; Hardscape designs and installs patios,
            retaining walls, xeriscape planting, drip irrigation, and outdoor
            lighting for homes across Boulder County. Choose your city to start
            a conversation about your yard.
          </p>
        </div>
        <div className="mt-10 md:mt-12">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
