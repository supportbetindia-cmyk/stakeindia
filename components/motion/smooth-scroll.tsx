"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion } from "@/lib/motion";

// Momentum smooth scrolling for the whole page, including in-page anchor links.
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // offset keeps anchored sections clear of the sticky header
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -80 }, lerp: 0.1 });
    return () => lenis.destroy();
  }, []);

  return null;
}
