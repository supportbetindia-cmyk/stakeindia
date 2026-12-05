import Link from "next/link";
import { guides, headerActions } from "@/config/site";
import { Logo } from "./logo";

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
