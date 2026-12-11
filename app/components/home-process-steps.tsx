import {
  GeneratedImage_a53_home__features_1,
  GeneratedImage_a53_home__features_2_1,
  GeneratedImage_a53_home__features_2_2,
  GeneratedImage_a53_home__features_2_3,
  GeneratedImage_a53_home__features_2_4,
} from "../../components/generated-assets";

const steps = [
  {
    title: "Walk the yard together",
    body: "We visit your property, listen to what you want to change, and note sun, slope, drainage, and existing stonework.",
    image: GeneratedImage_a53_home__features_1,
    alt: "Low-angle view across a residential flagstone patio with crisp stone joints and an inset step light in the foreground",
  },
  {
    title: "Design and estimate",
    body: "You receive a clear plan covering patios, walls, planting, irrigation, and lighting, with a straightforward scope and price.",
    image: GeneratedImage_a53_home__features_2_1,
    alt: "Wide view of a stepped flagstone patio with seating and foothills beyond",
  },
  {
    title: "Build the hardscape",
    body: "Our crew sets the stone first: patios, retaining walls, and pathways graded correctly for Front Range winters.",
    image: GeneratedImage_a53_home__features_2_2,
    alt: "Wide view of a planted residential slope with stone terraces, mulch, ornamental grasses, and a low path light",
  },
  {
    title: "Plant, irrigate, light",
    body: "Xeriscape planting, drip irrigation, and outdoor lighting are installed and tuned so the yard works from day one.",
    image: GeneratedImage_a53_home__features_2_3,
    alt: "Close-up of a warm path light grazing a flagstone joint at dusk",
  },
  {
    title: "Walkthrough and care",
    body: "We finish with a full walkthrough, watering guidance, and simple seasonal care notes for your new landscape.",
    image: GeneratedImage_a53_home__features_2_4,
    alt: "Close-up of fine grass blades and low foliage at the edge of a stone terrace",
  },
];

export default function HomeProcessSteps() {
  return (
    <section
      id="design-process"
      aria-labelledby="design-process-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium tabular-nums text-[#2f5d4e]">
          01 &middot; Process
        </p>
        <h2
          id="design-process-heading"
          className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#22302a] md:text-4xl"
        >
          From First Conversation to Installation
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#22302a]/80">
          Five straightforward steps, the same for every Front Range yard. You
          always know what happens next and who is doing it.
        </p>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Image = step.image;
            return (
              <li
                key={step.title}
                className="relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#ccd3cc] bg-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e2e6e0]">
                  <Image
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="sync"
                    alt={step.alt}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f5d4e] text-sm font-semibold text-[#f4f7f3]"
                    >
                      {i + 1}
                    </span>
                    <span className="sr-only">Step {i + 1}</span>
                    <h3 className="min-w-0 text-lg font-semibold tracking-tight text-[#22302a]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-[#22302a]/80">
                    {step.body}
                  </p>
                </div>
                {i < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[-16px] top-1/2 hidden h-px w-8 bg-[#ccd3cc] lg:block"
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
