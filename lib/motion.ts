// True when the visitor has asked their system for less motion; animations are then skipped. Browser only.
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
