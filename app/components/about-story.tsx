const processNotes = [
  {
    title: "Design",
    body: "Plan where to gather, how to move through the yard, and what to plant.",
  },
  {
    title: "Installation",
    body: "Bring stonework, planting, irrigation, and lighting together on site.",
  },
];

export default function AboutStory() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="min-w-0">
          <p className="font-body text-xs font-medium uppercase tracking-widest text-[#2f5d4e]">
            The Yard Comes First
          </p>
          <h2
            id="our-story-heading"
            className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-[#22302a] md:text-4xl"
          >
            About Bluestone Landscape &amp; Hardscape Story
          </h2>
          <p className="mt-4 max-w-prose font-body text-base font-normal leading-relaxed text-[#22302a]/80">
            We design and install outdoor spaces around how you want to use
            your yard.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:gap-10">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-[#ccd3cc]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about-story-wide.jpg"
                alt="Wide view of a completed Bluestone landscape and hardscape installation"
                className="aspect-[16/10] w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
            <div className="mt-6 overflow-hidden rounded-xl border border-[#ccd3cc]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about-story-detail.jpg"
                alt="Detail of stonework and planting from a Bluestone installation"
                className="aspect-[16/9] w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>

          <div className="min-w-0">
            <ul className="space-y-8">
              {processNotes.map((note) => (
                <li key={note.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#2f5d4e]"
                  />
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold text-[#22302a]">
                      {note.title}
                    </h3>
                    <p className="mt-2 max-w-prose font-body text-base font-normal leading-relaxed text-[#22302a]/80">
                      {note.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
