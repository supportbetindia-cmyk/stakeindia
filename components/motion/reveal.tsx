"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";

// Animates [data-reveal="left" | "right" | "up" | "zoom" | "flip" | "tilt" | "drop" | "sweep" | "swing"] elements in as they scroll into view.
// Elements entering together are staggered in DOM order. Re-runs on every page navigation.
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready"); // hides not-yet-revealed elements (see globals.css)

    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("is-visible");
          const from = {
            up: "translateY(36px)",
            zoom: "scale(0.92)",
            flip: "perspective(900px) rotateX(-24deg) translateY(28px)",
            tilt: "rotate(-2.5deg) translateY(32px)",
            right: "translateX(56px)",
            drop: "translateY(-36px) scale(0.97)",
            sweep: "translateX(-72px) skewX(8deg)",
            swing: "perspective(900px) rotateY(20deg) translateX(-24px)",
          }[el.dataset.reveal ?? ""] ?? "translateX(-56px)";
          // fill "backwards" only: once done the element is back to its own CSS, so hover effects still work
          el.animate(
            [
              { opacity: 0, transform: from },
              { opacity: 1, transform: "none" },
            ],
            { duration: 750, delay: i++ * 90, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "backwards" },
          );
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    // cards inside a phone swipe row (.m-scroll) just show; animating them in mid-swipe looks broken
    const swipeRows = window.matchMedia("(max-width: 767px)").matches;
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (swipeRows && el.closest(".m-scroll")) el.classList.add("is-visible");
      else io.observe(el);
    });
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
