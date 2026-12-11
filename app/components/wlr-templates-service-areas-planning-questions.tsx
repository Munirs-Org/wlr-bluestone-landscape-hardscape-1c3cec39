import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    q: "What should I have ready before we talk?",
    a: "A few photos of your yard, a rough sense of how you want to use the space, and any notes about slopes, steps or access are enough to frame a productive first conversation.",
  },
  {
    q: "Do you work with small city yards?",
    a: "Yes. Much of our work in Boulder, Louisville, Lafayette and Longmont is on compact residential lots where patios, planting beds and lighting need to work together in a tight footprint.",
  },
  {
    q: "How early should I start planning?",
    a: "Reaching out a season ahead of when you want work installed gives room for design, material selection and scheduling without rushing decisions.",
  },
  {
    q: "Can you phase a larger project?",
    a: "We can plan a full design up front and install it in stages, so hardscape, planting and lighting can be sequenced to fit your priorities.",
  },
];

const prepNotes = [
  "Photos of your yard",
  "How you want to use the space",
  "Slopes, steps or access constraints",
];

export default function WlrTemplatesServiceAreasPlanningQuestions() {
  return (
    <section
      id="area-planning"
      aria-labelledby="area-planning-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
          {/* Ruled accordion on the left at desktop */}
          <div className="order-2 md:order-1">
            <Accordion type="single" collapsible className="w-full">
              {questions.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`q-${i}`}
                  className="border-b border-[var(--color-border)]"
                >
                  <h3>
                    <AccordionTrigger className="text-left font-heading text-lg font-semibold text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2">
                      {item.q}
                    </AccordionTrigger>
                  </h3>
                  <AccordionContent className="font-body text-base leading-relaxed text-[var(--color-foreground)]/80">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Heading and preparation notes on the right at desktop */}
          <div className="order-1 md:order-2">
            <p className="font-body text-sm font-medium text-[var(--color-primary)]">
              Planning
            </p>
            <h2
              id="area-planning-heading"
              className="mt-2 font-heading text-3xl font-semibold text-balance text-[var(--color-foreground)] md:text-4xl"
            >
              Before You Start
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-[var(--color-foreground)]/80">
              A few details about your yard can help frame the first
              conversation.
            </p>
            <ul className="mt-6 space-y-3">
              {prepNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 font-body text-base text-[var(--color-foreground)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
