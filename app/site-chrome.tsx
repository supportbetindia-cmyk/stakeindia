import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { guides, } from "./nav-links";
import { Suspense } from "react";
import SiteMenu, { DesktopNav, MenuPlaceholder, NavLinks } from "./site-menu";

// Shared header, footer and small typography helpers used by every page.

export const n = (i: number) => String(i + 1).padStart(2, "0");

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

export function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#2a62f4" fillOpacity="0.18" />
      <path d="M6 10.5l2.5 2.5L14 7.5" stroke="#6a9fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The logo shows once the file is saved at public/stake-india-logo.png; until then the text wordmark stands in.
const LOGO = "/stake-india-logo.png";
const hasLogo = existsSync(join(process.cwd(), "public", LOGO));

export function Logo({ className, preload = false }: { className: string; preload?: boolean }) {
  return hasLogo ? (
    <img
      src={LOGO}
      alt="Stake India"
      width={1500}
      height={598}
      loading={preload ? "eager" : "lazy"}
      className={className}
    />
  ) : (
    <span className="font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-fg">
      Stake<span className="text-accent">India</span>
    </span>
  );
}

// header buttons point at the home page's login and registration sections (plain <a> so Lenis smooth-scrolls them there)
const headerActions = [
  ["Log In", "/#login"],
  ["Registration", "/#account"],
];

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-navy">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6">
          <Suspense fallback={<MenuPlaceholder />}>
            <SiteMenu />
          </Suspense>
          <Link href="/" aria-label="Stake India home" className="flex min-w-0 items-center">
            <Logo className="h-9 w-auto sm:h-12" preload />
          </Link>
          <Suspense fallback={<NavLinks />}>
            <DesktopNav />
          </Suspense>
          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0 xl:ml-auto">
            {headerActions.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}

// footer columns: the sport guides are the "-betting/" pages
const footerColumns: { title: string; links: string[][]; anchors?: boolean }[] = [
  { title: "Betting guides", links: guides.filter(([, href]) => href.endsWith("-betting/")) },
  { title: "Stake India", links: guides.filter(([, href]) => !href.endsWith("-betting/")) },

];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-navy">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Stake India home" className="inline-flex">
            <Logo className="h-11 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink">
            An independent information guide to the Stake India website, app, sports betting markets, odds, casino games and responsible play.
          </p>
          <div className="mt-6 flex gap-2">
            {headerActions.map(([label, href]) => (
              <a key={href} href={href} className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-8">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    {col.anchors ? (
                      <a href={href} className="text-sm text-ink transition hover:text-white">
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className="text-sm text-ink transition hover:text-white">
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* responsible play */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl items-start gap-4 px-6 py-6">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[#d81f36] text-xs font-extrabold text-white">18+</span>
          <p className="text-sm leading-relaxed text-ink">
            Betting involves financial risk and should not be treated as a guaranteed source of income. Check the laws, age requirements and platform conditions that
            apply in your location before using any betting service, and set personal limits you are comfortable with.
          </p>
        </div>
      </div>

      <div className="border-t border-line bg-[#03070f]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-xs text-ink sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Stake India Info. All rights reserved, <a href="https://digivanta.co/"> Design By Digivanta</a></span>
          <span className="flex items-center gap-2 font-semibold uppercase tracking-[0.14em]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Independent information guide · 18+ only
          </span>
        </div>
      </div>
    </footer>
  );
}
