"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useEventListener } from "@/hooks/use-event-listener";
import { guides} from "@/config/site";
  
export function DesktopNav() {
  return <NavLinks pathname={usePathname()} />;
}

// same links, no "current page" highlight: the Suspense fallback
export function NavLinks({ pathname }: { pathname?: string }) {
  return (
    <nav aria-label="Main" className="hidden items-center gap-4 lg:mx-auto lg:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-7">
      {guides.map(([, href, label]) => {
        const on = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? "page" : undefined}
            className={`text-[13px] transition xl:text-sm ${on ? "font-semibold text-white" : "font-medium text-ink hover:text-white"}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

// keeps the hamburger's space so the header doesn't jump while SiteMenu loads
export function MenuPlaceholder() {
  return <span aria-hidden="true" className="h-10 w-10 shrink-0 lg:hidden" />;
}

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // close whenever the page changes (e.g. browser back while open)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEventListener("keydown", (e) => e.key === "Escape" && setOpen(false), { enabled: open });

  // while open: stop the page behind from scrolling, move focus into the menu, and give it back on close
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const toggleEl = toggle.current;
    root.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      root.style.overflow = "";
      toggleEl?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);
  const linkClass = (active: boolean) =>
    `block rounded-lg px-3 py-2.5 text-[15px] font-semibold transition ${
      active ? "bg-brand/15 text-white" : "text-ink hover:bg-panel hover:text-white"
    }`;

  return (
    <>
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label="Open menu"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white transition hover:bg-panel lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {/* overlay + panel; inert while closed so it can't be tabbed into */}
      <div inert={!open} className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}>
        <div
          data-lenis-prevent
          onClick={close}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          id="site-menu"
          aria-label="Main menu"
          data-lenis-prevent
          className={`absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col overflow-y-auto border-r border-line bg-soft shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink">Menu</span>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-lg text-white transition hover:bg-panel"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 space-y-6 p-4">
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Guides</p>
              <ul className="mt-2 space-y-0.5">
                {guides.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={linkClass(pathname === href)}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          
          </div>

          <p className="border-t border-line p-4 text-xs text-ink">18+ · Play responsibly</p>
        </nav>
      </div>
    </>
  );
}
