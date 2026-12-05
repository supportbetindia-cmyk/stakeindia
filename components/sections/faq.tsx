import { Eyebrow, H2 } from "@/components/ui/typography";

// FAQ in the home page design. `faqs` is the page's [question, answer] list, the same list its FAQ schema uses.

// The questions on their own (click to open). Used directly where the FAQ sits inside a narrow column (casino guide).
export function FaqList({ faqs, className = "" }: { faqs: string[][]; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {faqs.map(([q, a], i) => (
        <details key={q} data-reveal={i % 2 ? "right" : "left"} className="group card open:border-brand/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 font-semibold text-fg transition hover:text-accent">
            {q}
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-soft text-lg leading-none text-accent transition group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink">{a}</p>
        </details>
      ))}
    </div>
  );
}

// The full FAQ section: title on the left (stays in view while scrolling on desktop), questions on the right.
export function Faq({ faqs, title, className = "" }: { faqs: string[][]; title: React.ReactNode; className?: string }) {
  return (
    <section id="faq" className={className}>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="left" className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>FAQ</Eyebrow>
            <H2>{title}</H2>
          </div>
        </div>
        <FaqList faqs={faqs} className="lg:col-span-8" />
      </div>
    </section>
  );
}
