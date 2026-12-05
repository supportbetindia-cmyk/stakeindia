// Section label, section heading and paragraph list shared by the pages.

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
      <span className="h-px w-10 bg-accent/40" />
    </p>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-fg sm:text-5xl">
      {children}
    </h2>
  );
}

export function Body({ body, className = "" }: { body: string[]; className?: string }) {
  return (
    <div className={`space-y-3 leading-relaxed text-ink ${className}`}>
      {body.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}
