const points = [
  "Decide what you want to do outside: dine, gather, play, or move between spaces.",
  "Note where water collects and where slopes may need a retaining wall.",
  "Compare paving and planting choices against sun exposure and upkeep.",
  "Plan access for drip irrigation maintenance and seasonal lighting checks.",
];

export default function BlogPlanningNotes() {
  return (
    <section
      id="research-checklist"
      aria-labelledby="research-checklist-heading"
      className="wlr-bg-editorial-rules bg-surface-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8">
          <div className="min-w-0">
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-primary">
              Planning Notes
            </p>
            <h2
              id="research-checklist-heading"
              className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl"
            >
              Where to Start Your Research
            </h2>
            <p className="mt-4 max-w-[45ch] font-sans text-base font-normal leading-relaxed text-foreground/80">
              Bring these observations to your first design conversation.
            </p>
          </div>

          <ul className="min-w-0 border-t border-border">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-4 border-b border-border py-5"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
                />
                <p className="min-w-0 font-sans text-base font-normal leading-relaxed text-foreground">
                  {point}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
