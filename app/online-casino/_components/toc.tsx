"use client";

import { useActiveSection } from "@/hooks/use-active-section";

// Sticky "on this page" list that highlights the section currently being read.
export default function Toc({ items }: { items: [string, string][] }) {
  const active = useActiveSection(items.map(([, id]) => id));

  return (
    <nav aria-label="On this page" className="rounded-xl border border-line bg-panel p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">In this guide</p>
      <ol className="mt-3 space-y-0.5">
        {items.map(([label, id]) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`block border-l-2 py-1.5 pl-3 text-sm transition ${
                  on ? "border-brand font-semibold text-accent" : "border-line text-ink hover:border-brand/50 hover:text-fg"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
