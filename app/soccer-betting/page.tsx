import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Soccer Betting in India - Soccer Betting on Stake India | Stake India",
  description:
    "Find soccer betting markets on Stake India, explore match options, compare soccer betting odds and follow top international leagues and competitions.",
  alternates: { canonical: "/soccer-betting/" },
};

// matchday-programme condensed type, used for this page's headings only
const barlow = localFont({
  src: [
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2", weight: "700" },
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2", weight: "800" },
  ],
});

const intro = [
  "Soccer is followed by millions of fans who enjoy understanding team performance, match statistics, league standings and live match developments. When researching Soccer Betting on Stake India, users may come across terms such as soccer betting markets, soccer betting odds, live soccer betting and online soccer betting.",
  "This guide explains common soccer betting types, how different markets are described, how odds formats work and what to know about football competitions. It also covers important legal considerations for people researching online betting services in India.",
];

const understanding = [
  "Online soccer betting is a term associated with digital platforms that display soccer-related betting markets. Searches for Soccer Betting Online, Soccer Match Betting and Soccer Betting Guide may lead to information about fixtures, market terminology, odds formats and match-related statistics.",
  "Understanding soccer betting starts with knowing the difference between a match prediction, the odds associated with an outcome and the rules used to settle a market.",
];

// [market, short code shown on the chip, description]
const markets: [string, string, string][] = [
  [
    "Match Winner Betting",
    "1X2",
    "Match winner markets describe possible football match results, such as a home-team win, an away-team win or a draw. The rules determine which match period counts towards the result.",
  ],
  [
    "Over Under Goals Betting",
    "O/U",
    "Over under goals markets focus on the combined number of goals scored by both teams. The market's stated goal line and settlement rules determine how the result is interpreted.",
  ],
  [
    "Both Teams to Score",
    "BTTS",
    "Both Teams to Score, commonly abbreviated as BTTS, concerns whether both teams score at least one goal during the specified match period.",
  ],
  [
    "Correct Score Betting",
    "CS",
    "Correct score markets relate to a specific final score, such as 1–0 or 2–1. The applicable rules determine which match period is considered.",
  ],
  [
    "Half Time Full Time Betting",
    "HT/FT",
    "Half time full time markets describe a combination of the result at half-time and the result at full-time. The precise match period depends on the market rules.",
  ],
  [
    "Draw No Bet",
    "DNB",
    "Draw no bet is a market type in which a draw is generally treated differently from a standard three-way result. The applicable terms explain how the market is settled.",
  ],
  [
    "Handicap Betting Soccer",
    "HCP",
    "Handicap betting soccer involves applying a goal advantage or disadvantage when evaluating a result. The handicap format and settlement rules determine how the final score is interpreted.",
  ],
  [
    "Double Chance Betting",
    "DC",
    "Double chance markets combine two of the three standard match outcomes. The market description identifies which outcomes are covered.",
  ],
  [
    "Total Goals Betting",
    "TG",
    "Total goals markets focus on the number of goals scored by both teams combined. The goal line and settlement rules determine how the outcome is classified.",
  ],
  [
    "First Goal Scorer Betting",
    "FGS",
    "First goal scorer markets concern which player scores the first goal during a specified match period. Rules may explain how own goals, unused players and goalless matches are treated.",
  ],
];

const formats: { title: string; example: string; body: string }[] = [
  {
    title: "Decimal Odds in Soccer",
    example: "1.50 · 2.00 · 3.25",
    body: "Decimal odds are written as numbers such as 1.50, 2.00 or 3.25. Under standard fixed-odds calculations, they represent the total return per unit of stake, including the original stake.",
  },
  {
    title: "Fractional Soccer Odds",
    example: "5/2 · 3/1",
    body: "Fractional soccer odds use fractions such as 5/2 or 3/1. They express potential profit relative to the amount represented by the denominator, excluding the original stake.",
  },
  {
    title: "American Soccer Odds",
    example: "+250 · −200",
    body: "American soccer odds use positive and negative numbers. Positive odds describe potential profit on a standard 100-unit stake, while negative odds indicate the amount required to generate a standard 100-unit profit under the usual format.",
  },
];

// worked conversions (decimal, fractional, American, implied probability = 1 / decimal)
const conversions = [
  ["1.50", "1/2", "−200", "66.7%"],
  ["2.00", "1/1", "+100", "50.0%"],
  ["3.25", "9/4", "+225", "30.8%"],
  ["3.50", "5/2", "+250", "28.6%"],
  ["4.00", "3/1", "+300", "25.0%"],
];

// hero fixture card: each price in [decimal, fractional, American]
const heroPrices: [string, string, [string, string, string]][] = [
  ["1", "Home", ["2.10", "11/10", "+110"]],
  ["X", "Draw", ["3.40", "12/5", "+240"]],
  ["2", "Away", ["3.25", "9/4", "+225"]],
];

// decorative live timeline: [minute as % of 90, label, kind]
const timeline: [number, string, "goal" | "sub" | "red"][] = [
  [26, "23'", "goal"],
  [64, "58'", "sub"],
  [74, "67'", "red"],
  [90, "81'", "goal"],
];

const competitions: [string, string, string][] = [
  [
    "Premier League",
    "England",
    "The Premier League is England's top domestic football league. Searches for Premier League Betting may also lead to information about fixtures, standings, team performance and competition rules.",
  ],
  [
    "Champions League",
    "Europe",
    "The Champions League is a major European club competition. The phrase Champions League Betting appears in searches associated with its fixtures, knockout rounds and match information.",
  ],
  ["La Liga", "Spain", "La Liga is Spain's top domestic football league. La Liga Betting is a related search phrase for information about Spanish league fixtures and competition details."],
  ["Bundesliga", "Germany", "The Bundesliga is Germany's top domestic football league. Bundesliga Betting may appear in searches related to German league matches and standings."],
  [
    "Serie A",
    "Italy",
    "Serie A is Italy's top domestic football league. Serie A Betting is a related term used in searches about Italian football fixtures and competition information.",
  ],
  ["Ligue 1", "France", "Ligue 1 is France's top domestic football league. Ligue 1 Betting is a phrase associated with searches about French league matches and related terminology."],
];

const india = [
  "People searching for Soccer Betting India, Online Soccer Betting or Stake Soccer Betting should understand that online availability does not establish legal permission.",
  "India's Promotion and Regulation of Online Gaming Act, 2025, and the related Rules, which came into force on 1 May 2026, address online money games and associated activities, including promotion and facilitation.",
  "Readers should consult current official government guidance to understand the legal position relevant to their circumstances. They should not assume that a service available internationally is permitted in India.",
];

const app = [
  "People searching for a Soccer Betting App may be looking for information about mobile access, supported devices, account features or available football information.",
  "App availability and functionality can vary by platform and location. Users should check official sources for accurate information and avoid downloading account-related applications from unknown third-party sources.",
  "Mobile accessibility alone does not establish that a betting service is legally permitted in a particular jurisdiction.",
];

const why: [string, string][] = [
  ["Soccer-focused terminology", "Understand how match winner, handicap, total goals and correct score markets differ."],
  ["Odds formats", "Learn how decimal, fractional and American odds are expressed."],
  ["Live match information", "Understand how scores, cards, substitutions and match status relate to live statistics."],
  ["Competition information", "Identify differences between domestic leagues, continental competitions and international tournaments."],
  ["Legal context", "Recognise that the availability of an online service does not establish that it is legally permitted in India."],
];

const faqs: [string, string][] = [
  [
    "What is soccer betting?",
    "Soccer betting is a term associated with markets relating to football match outcomes. Common topics include match results, total goals, handicaps, correct scores and odds formats.",
  ],
  [
    "What is Soccer Betting on Stake India?",
    "This phrase may be used by people searching for information about soccer-related markets associated with Stake. Search results or website accessibility alone do not establish the legal status or availability of a service in India.",
  ],
  [
    "What are soccer betting markets?",
    "Soccer betting markets describe specific match outcomes or events. Examples include match winner, over under goals, both teams to score, correct score and total goals.",
  ],
  [
    "How do soccer betting odds work?",
    "Soccer betting odds display a price associated with an outcome. They may be expressed in decimal, fractional or American formats, but they do not guarantee a result.",
  ],
  [
    "What is live soccer betting?",
    "Live soccer betting is a term associated with markets relating to a match that is already in progress. Live match information and odds may change as events unfold.",
  ],
  [
    "What is the difference between soccer betting types?",
    "Different soccer betting types describe different outcomes or events. For example, match winner markets concern the result, total goals markets concern the combined score, and correct score markets concern a specific scoreline.",
  ],
  [
    "What are Premier League Betting and Champions League Betting?",
    "These are search phrases associated with football-related markets and information about the Premier League and Champions League. The competitions have different formats, fixtures and rules.",
  ],
  [
    "Is online soccer betting legal in India?",
    "The legal position depends on the applicable Indian legislation and the activity involved. Readers should consult current official government guidance rather than assuming that an online service is permitted because it is accessible.",
  ],
  [
    "Is there a soccer betting app?",
    "Mobile applications and compatible websites may offer different features depending on the platform and location. Availability does not establish that a betting service is legally permitted in India.",
  ],
  ["Are soccer betting outcomes guaranteed?", "No. Football matches have uncertain outcomes. Statistics and odds cannot guarantee a particular result."],
];

function Paras({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

// sections are tagged with a match minute, kick-off to full time
function Heading({ min, children }: { min: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-xs font-bold text-accent" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        {min}
      </p>
      <h2 className={`${barlow.className} mt-2 text-5xl font-extrabold uppercase leading-[0.95] text-fg sm:text-6xl`}>{children}</h2>
    </div>
  );
}

function H3({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`${barlow.className} text-2xl font-bold uppercase leading-tight text-fg ${className}`}>{children}</h3>;
}

function Crest({ fill, className = "h-12 w-12" }: { fill: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 46" className={className} aria-hidden="true">
      <path d="M20 2l16 5v14c0 11-7 19-16 23C11 40 4 32 4 21V7z" fill={fill} stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      <circle cx="20" cy="22" r="6.5" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2" />
    </svg>
  );
}

// fixture card whose prices cycle decimal → fractional → American (.fmt in globals.css)
function FixtureCard() {
  return (
    <div className="overflow-hidden rounded-2xl bg-soft shadow-2xl shadow-black/30 ring-1 ring-line" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs font-bold uppercase tracking-[0.16em]">
        <span className="text-white">Match winner · 1X2</span>
        <span className="fmt text-right text-accent">
          <span>Decimal</span>
          <span>Fractional</span>
          <span>American</span>
        </span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-6 text-center">
        <div className="flex flex-col items-center gap-2">
          <Crest fill="#2a62f4" />
          <span className="text-sm font-bold text-white">Home</span>
        </div>
        <span className={`${barlow.className} text-4xl font-extrabold text-ink`}>VS</span>
        <div className="flex flex-col items-center gap-2">
          <Crest fill="#d81f36" />
          <span className="text-sm font-bold text-white">Away</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 px-5 pb-5">
        {heroPrices.map(([pick, label, prices]) => (
          <div key={pick} className="rounded-lg bg-panel px-3 py-3 text-center ring-1 ring-line">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink">
              {pick} · {label}
            </p>
            <p className="fmt mt-1 font-mono text-xl font-bold text-white">
              {prices.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line bg-navy/60 px-5 py-3">
        {["BTTS", "O/U 2.5", "Correct score", "Double chance", "Draw no bet"].map((m) => (
          <span key={m} className="rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-ink">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SoccerBettingPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/soccer-betting/" meta={metadata} faqs={faqs} />
      {/* Hero — plain navy, fixture card */}
      <section className="border-b border-line bg-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-ink">
              <Link href="/" className="transition hover:text-accent">
                Home
              </Link>
              <span className="mx-2 text-ink/40" aria-hidden="true">
                /
              </span>
              <span className="text-fg">Soccer Betting</span>
            </nav>
            <h1
              className={`${barlow.className} rise mt-5 text-6xl font-extrabold uppercase leading-[0.9] text-fg sm:text-7xl lg:text-8xl`}
              style={{ animationDelay: "80ms" }}
            >
              Soccer Betting <span className="text-accent">on Stake India</span>
            </h1>
            {intro.map((p, i) => (
              <p
                key={p}
                className={`rise mt-4 leading-relaxed ${i ? "text-[15px] text-ink" : "text-[17px] font-medium text-fg"}`}
                style={{ animationDelay: `${150 + i * 50}ms` }}
              >
                {p}
              </p>
            ))}
            <div className="rise m-btns mt-7 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
              <a href="#markets" className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110">
                Soccer betting markets →
              </a>
              <a href="#odds" className="rounded-lg border border-line bg-panel px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent">
                Odds formats
              </a>
            </div>
          </div>
          <div className="rise lg:col-span-5" style={{ animationDelay: "200ms" }}>
            <FixtureCard />
          </div>
        </div>

        {/* market codes strip */}
        <div className="border-t border-line bg-soft">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3.5">
            {markets.map(([name, code]) => (
              <a key={code} href="#markets" className="group flex items-center gap-2 text-xs font-semibold text-ink transition hover:text-white">
                <span className="rounded bg-panel px-1.5 py-0.5 font-mono text-[11px] font-bold text-accent group-hover:bg-brand group-hover:text-white">{code}</span>
                {name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Understanding */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="swing" className="lg:col-span-7">
          <Heading min="1'">Understanding Online Soccer Betting</Heading>
          <Paras items={understanding} className="mt-5 text-[16px] text-ink" />
        </div>
        <div data-reveal="swing" className="lg:col-span-5">
          <div className="rounded-2xl border-2 border-brand/50 bg-brand/10 p-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Jurisdiction check</p>
            <p className="mt-3 text-lg font-semibold leading-snug text-fg">
              The availability and legal status of betting services vary by jurisdiction. A website being accessible online does not establish that its services are
              legally permitted in India.
            </p>
          </div>
        </div>
      </section>

      {/* Markets — price-board rows */}
      <section id="markets" className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="swing">
            <Heading min="10'">Explore Soccer Betting Markets</Heading>
          </div>
          <div className="m-scroll mt-8 grid gap-3 lg:grid-cols-2">
            {markets.map(([name, code, body]) => (
              <article key={code} data-reveal="swing" className="card card-hover flex gap-4 p-5 max-md:flex-col max-md:gap-3">
                <span className="grid h-12 w-14 shrink-0 place-items-center rounded-lg bg-navy font-mono text-sm font-bold text-accent ring-1 ring-line">{code}</span>
                <div>
                  <H3>{name}</H3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink">{body}</p>
                </div>
              </article>
            ))}
          </div>
          <p data-reveal="swing" className="mt-5 rounded-lg border-l-4 border-brand bg-panel px-5 py-4 text-[15px] font-medium leading-relaxed text-fg">
            These examples illustrate different Soccer Betting Types. Their descriptions and settlement conditions should be understood separately rather than assumed to
            be interchangeable.
          </p>
        </div>
      </section>

      {/* Odds */}
      <section id="odds" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="swing" className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Heading min="20'">Soccer Betting Odds Explained</Heading>
          <Paras
            items={[
              "Soccer Betting Odds describe the price associated with a particular outcome. The term Soccer Odds Explained refers to educational content about interpreting those prices and understanding implied probability.",
              "Common Soccer Betting Odds Formats include decimal, fractional and American odds. Each format displays prices differently, and odds do not guarantee a match result.",
            ]}
            className="text-[16px] text-ink"
          />
        </div>
        <div className="m-scroll mt-8 grid gap-4 md:grid-cols-3">
          {formats.map((f) => (
            <article key={f.title} data-reveal="swing" className="flex flex-col overflow-hidden rounded-2xl bg-panel">
              <p className="bg-navy px-6 py-5 font-mono text-2xl font-bold text-white" aria-hidden="true">
                {f.example}
              </p>
              <div className="p-6">
                <H3>{f.title}</H3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">{f.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <article data-reveal="swing" className="rounded-2xl bg-brand p-7 text-white lg:col-span-5">
            <H3>How Soccer Betting Odds Work</H3>
            <p className="mt-3 leading-relaxed">
              Odds can change as team news, player availability and match conditions change. Implied probability can be calculated from the displayed odds, but it does
              not necessarily represent the true probability of an outcome.
            </p>
          </article>
          <div data-reveal="swing" className="overflow-hidden rounded-2xl ring-1 ring-line lg:col-span-7" aria-hidden="true">
            <div className="grid grid-cols-4 bg-navy px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-ink">
              <span>Decimal</span>
              <span>Fractional</span>
              <span>American</span>
              <span className="text-right">Implied</span>
            </div>
            {conversions.map((row) => (
              <div key={row[0]} className="grid grid-cols-4 border-t border-line bg-soft px-5 py-2.5 font-mono text-sm font-bold text-white">
                {row.map((v, i) => (
                  <span key={i} className={i === 3 ? "text-right text-accent" : ""}>
                    {v}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="swing" className="lg:col-span-12">
            <Heading min="45'">Live Soccer Betting</Heading>
          </div>
          <div data-reveal="swing" className="rounded-2xl bg-soft p-6 ring-1 ring-line lg:col-span-12" aria-hidden="true">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em]">
              <span className="flex items-center gap-2 text-white">
                <span className="live-dot h-2 w-2 rounded-full bg-[#d81f36]" />
                Live match
              </span>
              <span className="font-mono text-ink">0&apos; — 90&apos;</span>
            </div>
            <div className="relative mt-8 mb-7 h-2 rounded-full bg-panel">
              <div className="progress-run h-full rounded-full bg-brand" />
              <span className="absolute left-1/2 top-1/2 h-5 w-px -translate-y-1/2 bg-ink/60" />
              {timeline.map(([at, min, kind]) => (
                <span key={min} className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${at}%` }}>
                  {kind === "red" ? (
                    <span className="h-5 w-3.5 rounded-[3px] bg-[#d81f36] ring-2 ring-soft" />
                  ) : kind === "sub" ? (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-panel text-xs text-white ring-2 ring-soft">⇄</span>
                  ) : (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white ring-2 ring-soft">
                      <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-navy" />
                    </span>
                  )}
                  <span className="absolute top-7 font-mono text-[11px] font-bold text-ink">{min}</span>
                </span>
              ))}
            </div>
          </div>
          <article data-reveal="swing" className="lg:col-span-6">
            <H3>Understanding In-Play Soccer Betting</H3>
            <Paras
              items={[
                "Live Soccer Betting Explained means understanding markets associated with a match that is already underway. In-Play Soccer Betting is another term used for this concept.",
                "Live match information may include the current score, match time, goals, cards and substitutions. Where live markets exist, Live Match Odds may change as the match develops.",
              ]}
              className="mt-3 text-[16px] text-ink"
            />
          </article>
          <article data-reveal="swing" className="lg:col-span-6">
            <H3>Live Soccer Odds</H3>
            <Paras
              items={[
                "Live Soccer Odds are prices displayed for live-match markets. A goal, penalty, red card or other event may affect the available markets and their prices.",
                "Live markets can change, suspend or close during a match. Match statistics provide context but cannot guarantee what happens next.",
              ]}
              className="mt-3 text-[16px] text-ink"
            />
          </article>
        </div>
      </section>

      {/* Competitions */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="swing">
          <Heading min="55'">Soccer Competitions</Heading>
        </div>
        <div className="m-scroll mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {competitions.map(([name, where, body]) => (
            <article key={name} data-reveal="swing" className="card card-hover p-6">
              <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">{where}</span>
              <H3 className="mt-4 !text-3xl">{name}</H3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{body}</p>
            </article>
          ))}
        </div>
        <article data-reveal="swing" className="mt-4 grid gap-5 rounded-2xl bg-panel p-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">National teams</span>
            <H3 className="mt-4 !text-3xl">International Soccer and World Cup</H3>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <p className="text-[15px] leading-relaxed text-ink">
              International soccer includes matches between national teams, including qualifying competitions and international tournaments. International Soccer Betting
              and World Cup Betting are phrases that may appear in searches about national-team fixtures, tournament formats and competition rules.
            </p>
            <p className="rounded-lg bg-navy px-4 py-3 text-[15px] font-medium leading-relaxed text-fg">
              The rules governing league matches, knockout rounds and international tournaments can differ. Always distinguish competition rules from the rules of an
              individual betting market.
            </p>
          </div>
        </article>
      </section>

      {/* India legal + app */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
          <article data-reveal="swing" className="rounded-2xl border-2 border-brand/50 bg-navy p-7 sm:p-9">
            <Heading min="65'">Soccer Betting India</Heading>
            <H3 className="mt-6">Legal Considerations and Availability</H3>
            <Paras items={india} className="mt-3 text-[16px] text-ink" />
          </article>
          <article data-reveal="swing" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Heading min="75'">Soccer Betting App</Heading>
            <H3 className="mt-6">Mobile Access and Online Platforms</H3>
            <Paras items={app} className="mt-3 text-[16px] text-ink" />
          </article>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="swing" className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Heading min="85'">Why Understand Soccer Betting Markets?</Heading>
          <div>
            <H3>A Clearer Understanding of Match Information</H3>
            <p className="mt-2 text-[16px] leading-relaxed text-ink">
              Learning the terminology associated with soccer markets can help readers interpret the information they encounter online.
            </p>
          </div>
        </div>
        <ul className="m-scroll mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {why.map(([term, desc], i) => (
            <li key={term} data-reveal="swing" className="card p-5">
              <span className="font-mono text-xs font-bold text-accent" aria-hidden="true">
                0{i + 1}
              </span>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">
                <strong className="block font-semibold text-fg">{term}:</strong> {desc}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ — question / answer as a conversation */}
      <section className="bg-soft">
        <div className="mx-auto max-w-4xl px-6 py-12">
          <div data-reveal="swing" className="text-center">
            <Heading min="90'">Frequently Asked Questions</Heading>
          </div>
          <div className="mt-8 space-y-5">
            {faqs.map(([q, a]) => (
              <div key={q} data-reveal="swing" className="space-y-2">
                <h3 className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-5 py-3 font-semibold text-white">{q}</h3>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-panel px-5 py-3 leading-relaxed text-ink">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final thoughts */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="swing" className="lg:col-span-4">
          <Heading min="90+'">Final Thoughts</Heading>
        </div>
        <Paras
          items={[
            "Soccer-related searches cover match markets, odds formats, live match information, football competitions and mobile access. Understanding the terminology helps readers distinguish between different market descriptions and interpret football information more accurately.",
            "Anyone researching online betting services should also understand the applicable legal context. This guide is informational and does not establish that any particular betting service or activity is legally permitted in India.",
          ]}
          className="text-[16px] text-ink lg:col-span-8"
        />
      </section>

      {/* Explore */}
      <section className="bg-[#1d4ed8] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="swing" className="lg:col-span-8">
            <h2 className={`${barlow.className} text-5xl font-extrabold uppercase leading-[0.95]`}>Explore Soccer Betting on Stake India</h2>
            <p className="mt-4 leading-relaxed">
              Learn about soccer betting markets, match odds, live soccer terminology and major football competitions. Understand the available information and check the
              applicable legal requirements in your location.
            </p>
          </div>
          <div data-reveal="swing" className="lg:col-span-4 lg:text-right">
            <a href="#markets" className="inline-block rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#1d4ed8] transition hover:brightness-95">
              Explore Soccer Betting →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
