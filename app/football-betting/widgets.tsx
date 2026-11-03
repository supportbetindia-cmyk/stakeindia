"use client";

import { useEffect, useRef, useState } from "react";

// Split-flap scoreboard that cycles through football market types.
const WORDS = ["MATCH RESULT", "GOALS", "TEAMS", "PLAYERS", "IN-PLAY"];
const LEN = 12;

export function FlapBoard() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex gap-1" aria-label={WORDS[i]} role="img">
      {[...WORDS[i].padEnd(LEN, " ")].map((ch, k) => (
        // keyed by word so every tile re-runs its flip animation when the word changes
        <span
          key={`${i}-${k}`}
          className="flap h-9 w-[clamp(1.1rem,2.2vw,1.9rem)] text-[clamp(0.8rem,1.6vw,1.25rem)] sm:h-11"
          style={{ animationDelay: `${k * 45}ms` }}
        >
          {ch}
        </span>
      ))}
    </div>
  );
}

// Thin bar under the header that fills as the page is read.
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="sticky top-16 z-40 h-1 bg-navy/10" aria-hidden="true">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-brand" />
    </div>
  );
}
