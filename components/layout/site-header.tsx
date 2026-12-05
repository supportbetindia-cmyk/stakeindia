import Link from "next/link";
import { Suspense } from "react";
import { headerActions } from "@/config/site";
import { Logo } from "./logo";
import SiteMenu, { DesktopNav, MenuPlaceholder, NavLinks } from "./site-menu";

export function SiteHeader() {
  return (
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
  );
}
