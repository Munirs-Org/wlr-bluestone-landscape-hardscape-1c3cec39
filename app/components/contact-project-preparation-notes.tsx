import { PenLine, Droplets, Sun } from "lucide-react";

const prompts = [
  {
    icon: PenLine,
    title: "What do you want to change about your yard?",
    body: "Name the features you would like to add or replace, such as a flagstone patio, a retaining wall, or new planting beds.",
  },
  {
    icon: Droplets,
    title: "Where does water collect after rain?",
    body: "Note any low spots, runoff paths, or drainage trouble areas so the design can address grading and irrigation from the start.",
  },
  {
    icon: Sun,
    title: "How do you want to use the space?",
    body: "Describe how your household lives outdoors, from dining and entertaining to play areas and low-water gardens.",
  },
];

export default function ContactProjectPreparationNotes() {
  return (
    <section
      id="consultation-notes"
      aria-labelledby="consultation-notes-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="consultation-notes-heading"
          className="font-heading text-3xl font-bold tracking-tight text-foreground"
        >
          What to Include in Your Inquiry
        </h2>
        <p className="mt-3 max-w-2xl font-body text-base font-normal leading-relaxed text-foreground/80">
          Three quick notes help us prepare before the first conversation. Share what you can and we will take it from there.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {prompts.map((prompt, index) => (
            <li
              key={prompt.title}
              className={
                index > 0
                  ? "border-t border-border pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0"
                  : ""
              }
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary"
              >
                <prompt.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-foreground">
                {prompt.title}
              </h3>
              <p className="mt-2 font-body text-base font-normal leading-relaxed text-foreground/80">
                {prompt.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
