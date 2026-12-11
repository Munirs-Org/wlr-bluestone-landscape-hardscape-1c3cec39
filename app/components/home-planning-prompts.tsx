import { Layout, Droplets, Sprout } from "lucide-react";

const prompts = [
  {
    icon: Layout,
    title: "How would you like to use the yard?",
    body: "Dining, play, gardening, or quiet evenings. The way you live outdoors shapes every layout decision.",
  },
  {
    icon: Droplets,
    title: "Where does water collect after rain?",
    body: "Noting low spots and runoff paths early helps us plan grading, drainage, and planting zones.",
  },
  {
    icon: Sprout,
    title: "What would you like to keep?",
    body: "Mature trees, existing stonework, or favorite beds can anchor the new design instead of being removed.",
  },
];

export default function HomePlanningPrompts() {
  return (
    <section
      id="planning-notes"
      aria-labelledby="planning-notes-heading"
      className="w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="planning-notes-heading"
          className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl"
        >
          Before You Start Planning
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {prompts.map((prompt, i) => (
            <li
              key={prompt.title}
              className={
                i < prompts.length - 1
                  ? "md:border-r md:border-[var(--color-border)] md:pr-8"
                  : ""
              }
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)]"
                >
                  <prompt.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-[var(--color-foreground)]">
                    {prompt.title}
                  </h3>
                  <p className="mt-2 text-base font-medium leading-relaxed text-[var(--color-foreground)]/75">
                    {prompt.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
