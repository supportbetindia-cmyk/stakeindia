import { useEffect, useState } from "react";

// Scroll-spy: returns the id of the section currently being read, for "on this page" menus.
// A section counts as current while it crosses the upper part of the screen.
export function useActiveSection(ids: string[], rootMargin = "-20% 0px -70% 0px") {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(" "); // stable dependency even when the caller passes a new array each render

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin },
    );
    for (const id of key.split(" ")) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [key, rootMargin]);

  return active;
}
