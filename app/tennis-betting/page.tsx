import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "../site-chrome";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Tennis Betting in India – Tennis betting markets | Stake India",
  description:
    "Discover tennis betting on Stake India with match schedules, player matchups, competitive odds and betting markets covering major international tennis tournaments.",
  alternates: { canonical: "/tennis-betting/" },
};

const intro = [
  "Tennis betting involves making predictions or selections related to tennis matches, tournaments, players or specific events through a betting service. Depending on the platform and location, users may find different tennis betting markets covering match winners, sets, games and other match-related outcomes.",
  "Understanding tennis betting requires more than choosing a player. Different markets have different rules, odds and settlement conditions, while the availability of betting services can depend on the platform, event and applicable regulations.",
  "This guide provides tennis betting information covering markets, odds, match betting, live betting, tournaments, rules, legal considerations and potential risks.",
];

const whatIs = [
  "Tennis betting is the process of making a prediction or selection connected with a tennis match or competition.",
  "A market may focus on the winner of a match, the outcome of a particular set, the number of games played or another event associated with the match.",
  "The markets available can vary depending on the platform, tournament and location.",
  "Tennis matches can also change quickly. A player who starts strongly may lose momentum, while factors such as injuries, serving performance and match conditions can influence the outcome.",
];

const understand = [
  "The tennis match or tournament",
  "The specific betting market",
  "How the displayed odds work",
  "The conditions attached to the market",
  "Applicable platform terms",
  "Age and eligibility requirements",
  "Potential financial risks",
];

const markets = [
  "Match winner",
  "Set winner",
  "Game-related markets",
  "Total games",
  "Player-related markets",
  "Set score",
  "Match-related events",
  "Live or in-play markets",
];

const odds = [
  "Tennis betting odds indicate the potential return associated with a particular selection under the applicable conditions.",
  "Odds can be displayed in different formats depending on the platform or region. They should be understood as an indication of potential return, not as a guarantee of a particular result.",
  "A player with shorter odds is not guaranteed to win. Tennis can produce unexpected results, and momentum can change during a match.",
  "Understanding how odds are displayed is therefore an important part of understanding tennis betting.",
];

const match = [
  "Tennis match betting focuses on individual matches between players or teams.",
  "Before considering a match, users may encounter information about the players, tournament, playing surface and available markets.",
  "Different matches can have different characteristics. A Grand Slam match, an ATP event and a WTA event may involve different tournament structures and playing conditions.",
  "The available betting markets can also vary from one match to another.",
  "Users should therefore review the specific market rules rather than assuming that the same options apply to every tennis match.",
];

const types: { title: string; mark: string; body: [string, string] }[] = [
  {
    title: "Match Winner Betting",
    mark: "W",
    body: [
      "A match-winner market relates to which player or team will win the match.",
      "The exact settlement conditions should always be checked because rules can differ depending on the platform and event.",
    ],
  },
  {
    title: "Set Betting",
    mark: "S",
    body: [
      "Set betting focuses on the outcome of an individual set or the overall set score of a match.",
      "The market conditions determine how the selection is settled.",
    ],
  },
  {
    title: "Games Betting",
    mark: "G",
    body: [
      "Games-related markets focus on the number of games won or played during a match.",
      "These markets can have different conditions from match-winner or set markets.",
    ],
  },
  {
    title: "Player Betting Markets",
    mark: "P",
    body: [
      "Some markets focus on individual players or specific match events involving them.",
      "Availability can depend on the tournament, match and platform.",
    ],
  },
];

const live = [
  "Live tennis betting, also known as in-play betting, involves markets that are available while a tennis match is taking place.",
  "During a live match, the score, set position, serving performance and momentum can change quickly. Available markets and odds may also change as the match progresses.",
  "Live information does not make the outcome predictable.",
  "A player can lose a lead, recover from a difficult position or change the direction of a match unexpectedly. Live betting can therefore involve additional financial risks.",
  "Anyone researching in-play tennis betting should understand the relevant market conditions and applicable restrictions before participating.",
];

const tournaments = [
  "Grand Slam tournaments",
  "ATP tournaments",
  "WTA tournaments",
  "International tennis events",
  "Major professional competitions",
];

// in the order the guide covers them; colours suggest each event's court surface
const slams: { title: string; body: [string, string]; style: string }[] = [
  {
    title: "Wimbledon Betting",
    body: [
      "Wimbledon is one of the major tournaments in professional tennis.",
      "Wimbledon betting can refer to markets associated with individual matches, players or tournament outcomes. Availability and applicable conditions depend on the platform and location.",
    ],
    style: "bg-[#f8f6f0] text-[#08101e]",
  },
  {
    title: "US Open Betting",
    body: [
      "The US Open is another major tennis tournament.",
      "US Open betting can involve different markets connected with matches and tournament events. Users should review the specific market conditions before making any selection.",
    ],
    style: "bg-[#1d4f91] text-white",
  },
  {
    title: "French Open Betting",
    body: [
      "The French Open is a major professional tennis tournament played on clay.",
      "French Open betting refers to markets associated with matches and tournament events, subject to platform availability and applicable regional requirements.",
    ],
    style: "bg-[#b9532f] text-white",
  },
  {
    title: "Australian Open Betting",
    body: [
      "The Australian Open is one of the four Grand Slam tournaments.",
      "Australian Open betting can include different markets associated with matches and tournament events. Availability can vary according to the platform and location.",
    ],
    style: "bg-[#1c6fb0] text-white",
  },
];

const atpWta = [
  "Professional tennis includes both men's and women's tours, with ATP and WTA competitions taking place throughout the season.",
  "ATP tennis betting and WTA tennis betting can cover individual matches, tournaments and different market types.",
  "The available markets can vary depending on the competition, match and platform.",
  "Users should check the specific event information rather than assuming that every tournament has the same betting options.",
];

const stake = [
  "People searching for Stake India tennis betting may be looking for information about tennis-related services associated with the broader platform.",
  "Tennis betting can involve different matches, tournaments, markets and odds, but availability can depend on current platform conditions, location and applicable regulations.",
  "Access to an online service does not automatically mean that participation is legally permitted in every location.",
  "Users should check the laws, age requirements and regional restrictions that apply to them before participating.",
];

const rules = [
  "What the selected market represents",
  "How the market is settled",
  "Which match or tournament is covered",
  "How the odds are displayed",
  "What happens if a match is postponed or cancelled",
  "Applicable platform terms",
  "Local legal and eligibility requirements",
];

const legal = [
  "Tennis betting laws differ between countries and regions.",
  "Some jurisdictions permit certain forms of betting, while others restrict or prohibit them. Regulations can also change over time.",
  "The ability to access an online service does not automatically mean that it is legally available in a particular location.",
  "Users are responsible for understanding the laws, age requirements and eligibility conditions that apply to them.",
];

const risks = [
  "Tennis betting involves financial risk.",
  "There are no guaranteed tennis betting outcomes, regardless of how much information someone has about a player, tournament or previous results.",
  "Past performance does not guarantee future results, and matches can change unexpectedly.",
  "Users should never treat tennis betting as a guaranteed way to make money or use it to recover previous losses.",
  "Only participate where legally permitted and within limits that do not create financial or personal difficulties.",
];

const consider = [
  "Whether the service is legally available in their location",
  "Minimum age and eligibility requirements",
  "Current terms and conditions",
  "The specific rules of each market",
  "How tennis betting odds are displayed",
  "Match and tournament conditions",
  "Privacy and account-security information",
  "Potential financial losses",
  "The source of the website or application",
];

const faqs = [
  ["What is tennis betting?", "Tennis betting involves making predictions or selections connected with tennis matches, tournaments, players or specific events."],
  ["How does tennis betting work?", "Users generally select a tennis match or tournament, review the available markets and understand the relevant odds and conditions before making a selection."],
  ["What are tennis betting markets?", "Tennis betting markets are different sets of possible outcomes or events associated with a tennis match. Each market can have its own rules and settlement conditions."],
  ["What are tennis betting odds?", "Tennis betting odds indicate the potential return associated with a particular selection under the applicable conditions. They do not guarantee that the selected outcome will occur."],
  ["What is live tennis betting?", "Live tennis betting, also called in-play betting, involves markets that are available while a tennis match is taking place."],
  ["What is Grand Slam betting?", "Grand Slam betting refers to tennis betting markets associated with the Australian Open, French Open, Wimbledon and US Open."],
  ["What is ATP tennis betting?", "ATP tennis betting refers to betting markets associated with men's professional tennis competitions. Availability varies by event, platform and location."],
  ["What is WTA tennis betting?", "WTA tennis betting refers to betting markets associated with women's professional tennis competitions. Available markets can vary by tournament and platform."],
  ["Is tennis betting legal everywhere?", "No. Tennis betting laws differ between countries and regions. Users should check the regulations that apply to their location."],
  ["Is tennis betting risk-free?", "No. Tennis betting involves financial risk and can result in financial loss. There are no guaranteed outcomes."],
  ["What should I understand before using a tennis betting platform?", "Users should understand the applicable laws, age requirements, market rules, odds, platform terms, tournament conditions and potential financial risks before participating."],
];

const finalThoughts = [
  "Tennis betting covers a wide range of matches, tournaments and markets, but understanding the subject requires more than simply choosing a player.",
  "Different markets have different rules, odds can change, and tennis matches can shift quickly. Tournament conditions and legal requirements can also vary depending on the location and service being researched.",
  "Taking the time to understand tennis betting, the relevant markets and the potential risks can help users approach the subject with greater awareness.",
];

const slamRibbon = ["Australian Open", "French Open", "Wimbledon", "US Open"];

function Paras({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Heading({ set, children, light = false }: { set: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div>
      <p className={`text-xs font-bold uppercase tracking-[0.22em] ${light ? "text-[#9cbcff]" : "text-accent"}`}>
        <span className={`mr-2 inline-block rounded-full px-2 py-0.5 ${light ? "bg-white/10" : "bg-accent/10"}`}>{set}</span>
      </p>
      <h2 className={`mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl ${light ? "text-white" : "text-fg"}`}>
        {children}
      </h2>
    </div>
  );
}

// tennis-ball bullet with its seam
function Ball({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="#f4e04d" />
      <path d="M3.2 4.6c3 2.4 3 8.4 0 10.8M16.8 4.6c-3 2.4-3 8.4 0 10.8" fill="none" stroke="#fff" strokeWidth="1.4" />
    </svg>
  );
}

// top-down hard court with a ball rallying across the net
function Court() {
  return (
    <div className="relative aspect-[13/6] w-full overflow-hidden rounded-2xl bg-[#1d4ed8] shadow-2xl shadow-navy/25">
      <svg viewBox="0 0 780 360" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="30" y="30" width="720" height="300" fill="#2a62f4" />
        <g fill="none" stroke="#fff" strokeWidth="3">
          <rect x="30" y="30" width="720" height="300" />
          <path d="M30 67.5h720M30 292.5h720M196 67.5v225M584 67.5v225M196 180h388M30 180h12M738 180h12" />
        </g>
        <path d="M390 18v324" stroke="#fff" strokeWidth="6" />
        <path d="M390 18v324" stroke="#08101e" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
      <div className="rally-x absolute inset-y-0">
        <div className="rally-top absolute left-0">
          <span className="absolute h-4 w-6 -translate-x-1/2 translate-y-1 rounded-full bg-black/25 blur-[2px]" />
          <span className="rally-arc absolute block h-5 w-5 rounded-full bg-[#f4e04d] shadow-md" />
        </div>
      </div>
    </div>
  );
}

export default function TennisBettingPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/tennis-betting/" meta={metadata} faqs={faqs} />
      {/* Hero — net texture, top-down court */}
      <section className="bg-soft border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-ink">
              <Link href="/" className="transition hover:text-accent">
                Home
              </Link>
              <span className="mx-2 text-ink/40">/</span>
              <span className="text-fg">Tennis Betting</span>
            </nav>
            <h1
              className="rise mt-5 font-display text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-fg sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              Tennis Betting <span className="text-accent">on Stake India</span>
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
            <div className="rise m-btns mt-7 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
              <a href="#markets" className="rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110">
                Tennis betting markets →
              </a>
              <a href="#grand-slam" className="rounded-lg border border-line bg-panel px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent">
                Grand Slam betting
              </a>
            </div>
          </div>

          <div className="rise lg:col-span-6" style={{ animationDelay: "200ms" }}>
            <Court />
            <div className="mt-4 flex flex-wrap gap-2">
              {["Match winner", "Set betting", "Games", "In-play"].map((m) => (
                <span key={m} className="flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-semibold text-fg">
                  <Ball className="h-3.5 w-3.5" />
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Grand Slam ribbon */}
        <div className="border-t border-line bg-panel">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 md:grid-cols-4">
            {slamRibbon.map((s, i) => (
              <a
                key={s}
                href="#grand-slam"
                className="group flex items-center gap-3 border-line py-4 pr-4 transition md:border-l md:pl-5 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-display text-sm font-bold text-accent">GS{i + 1}</span>
                <span className="text-sm font-semibold text-fg group-hover:text-accent">{s}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="tilt" className="lg:col-span-8">
          <Heading set="Set 1">What Is Tennis Betting?</Heading>
          <Paras items={whatIs} className="mt-5 text-[16px] text-ink" />
        </div>
        <div data-reveal="tilt" className="lg:col-span-4">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-7 text-white">
            <Ball className="absolute -right-6 -top-6 h-28 w-28 opacity-90" />
            <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-[#9cbcff]">Line call</p>
            <p className="relative mt-3 max-w-[14rem] font-display text-2xl font-bold leading-snug">
              No tennis betting selection guarantees a particular result.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="tilt" className="lg:col-span-5">
            <Heading set="Set 2">How Tennis Betting Works</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">
              The basic process can vary between platforms, but tennis betting online generally involves selecting a match or tournament and reviewing the markets available for that event.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-ink">Each market can have its own possible outcomes and tennis betting odds.</p>
            <p className="mt-5 rounded-lg border-l-4 border-accent bg-panel px-4 py-3 text-sm font-semibold text-fg">
              Market availability can change depending on the event, platform and location.
            </p>
          </div>
          <div data-reveal="tilt" className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-panel">
              <p className="border-b border-line bg-navy px-5 py-3 text-sm font-semibold text-white">Before considering a selection, users should understand:</p>
              <ol className="divide-y divide-line">
                {understand.map((u, i) => (
                  <li key={u} className="flex items-center gap-4 px-5 py-3.5 text-[15px] font-medium text-fg">
                    <span className="w-6 font-display text-sm font-bold text-accent">{i + 1}</span>
                    <Ball />
                    {u}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Markets — seeded */}
      <section id="markets" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="tilt" className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading set="Set 3">Tennis Betting Markets</Heading>
          <p className="text-[17px] leading-relaxed text-ink">Tennis betting markets are different sets of possible outcomes associated with a tennis match.</p>
        </div>
        <p data-reveal="tilt" className="mt-6 font-semibold text-fg">
          Common markets can include:
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {markets.map((m, i) => (
            <div key={m} data-reveal="tilt" className="card card-hover flex items-center gap-3 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border-2 border-accent font-display text-sm font-bold text-accent">
                [{i + 1}]
              </span>
              <span className="text-[15px] font-semibold leading-snug text-fg">{m}</span>
            </div>
          ))}
        </div>
        <div data-reveal="tilt" className="mt-6 grid gap-4 md:grid-cols-2">
          <p className="text-[16px] leading-relaxed text-ink">Each market can have its own rules and settlement conditions.</p>
          <p className="rounded-xl bg-soft p-5 font-medium leading-relaxed text-fg">
            For example, a match-winner market is different from a total-games market. Understanding what a particular market represents is important before making any selection.
          </p>
        </div>
      </section>

      {/* Odds + match betting */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-2">
          <div data-reveal="tilt">
            <Heading set="Set 4" light>
              Tennis Betting Odds Explained
            </Heading>
            <Paras items={odds} className="mt-5 text-[16px] text-white/75" />
          </div>
          <div data-reveal="tilt" className="rounded-2xl bg-white/[0.05] p-7 ring-1 ring-white/10">
            <Heading set="Set 5" light>
              Tennis Match Betting
            </Heading>
            <Paras items={match} className="mt-5 text-[16px] text-white/75" />
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="tilt" className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading set="Set 6">Types of Tennis Betting</Heading>
          <p className="text-[17px] leading-relaxed text-ink">Tennis betting can cover several different types of markets.</p>
        </div>
        <div className="m-scroll mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <article key={t.title} data-reveal="tilt" className="card card-hover relative overflow-hidden p-6">
              <span className="pointer-events-none absolute -right-3 -top-6 font-display text-[7rem] font-bold leading-none text-accent/[0.07]">{t.mark}</span>
              <Ball className="h-8 w-8" />
              <h3 className="relative mt-4 font-display text-xl font-bold tracking-[-0.02em] text-fg">{t.title}</h3>
              <p className="relative mt-3 text-[15px] font-medium leading-relaxed text-fg">{t.body[0]}</p>
              <p className="relative mt-2 text-sm leading-relaxed text-ink">{t.body[1]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Live — momentum line */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="tilt" className="lg:col-span-7">
            <Heading set="Set 7">Live Tennis Betting</Heading>
            <Paras items={live} className="mt-5 text-[16px] text-ink" />
          </div>
          <div data-reveal="tilt" className="lg:col-span-5" aria-hidden="true">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink">Momentum</p>
                <span className="flex items-center gap-1.5 rounded bg-[#d81f36] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-white" />
                  In-play
                </span>
              </div>
              <svg viewBox="0 0 400 180" className="mt-4 w-full">
                <path d="M0 90h400" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="4 6" />
                <path
                  d="M0 120 L40 100 L70 60 L100 70 L130 40 L160 85 L190 130 L220 145 L250 110 L280 70 L310 90 L340 50 L370 75 L400 35"
                  fill="none"
                  stroke="#2a62f4"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="draw-run"
                />
              </svg>
              <div className="mt-3 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-ink">
                <span>Score</span>
                <span>Set position</span>
                <span>Serving</span>
                <span>Momentum</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tournaments + Grand Slams */}
      <section id="grand-slam" className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div data-reveal="tilt" className="lg:col-span-5">
            <Heading set="Set 8">Tennis Tournament Betting</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">Tennis betting can cover a wide range of tournaments and competitions.</p>
            <p className="mt-3 font-semibold text-fg">These can include:</p>
            <ul className="mt-3 space-y-2">
              {tournaments.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] font-medium text-fg">
                  <Ball />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-ink">
              The availability of particular tournaments and markets depends on the platform, event and location.
            </p>
          </div>
          <div data-reveal="tilt" className="rounded-2xl bg-navy p-7 text-white lg:col-span-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9cbcff]">The four majors</p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em]">Grand Slam Betting</h3>
            <p className="mt-4 leading-relaxed text-white/80">
              Grand Slam betting refers to betting markets associated with the four major tennis tournaments.
            </p>
            <p className="mt-2 font-semibold">These include the Australian Open, French Open, Wimbledon and US Open.</p>
            <p className="mt-2 leading-relaxed text-white/70">
              The available markets can vary between tournaments and individual matches. Users should check the specific conditions associated with each market.
            </p>
          </div>
        </div>
        <div className="m-scroll mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {slams.map((s) => (
            <article key={s.title} data-reveal="tilt" className={`flex flex-col rounded-2xl p-6 ${s.style}`}>
              <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
              <div className="my-4 h-px w-full bg-current opacity-25" />
              <p className="text-[15px] font-medium leading-relaxed">{s.body[0]}</p>
              <p className="mt-2 text-sm leading-relaxed opacity-80">{s.body[1]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ATP & WTA — split by a net line */}
      <section className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="tilt" className="grid overflow-hidden rounded-2xl border border-line bg-panel md:grid-cols-[1fr_auto_1fr]">
            <div className="p-7 sm:p-9">
              <Heading set="Set 9">ATP and WTA Tennis Betting</Heading>
              <Paras items={atpWta.slice(0, 2)} className="mt-5 text-[16px] text-ink" />
            </div>
            <div className="hidden w-1.5 bg-[repeating-linear-gradient(180deg,#ffffff_0_6px,transparent_6px_12px)] opacity-20 md:block" />
            <div className="flex flex-col justify-end gap-3 bg-soft/60 p-7 sm:p-9">
              <div className="flex gap-2">
                <span className="rounded-md bg-navy px-3 py-1.5 font-display text-lg font-bold text-white">ATP</span>
                <span className="rounded-md bg-[#1d4ed8] px-3 py-1.5 font-display text-lg font-bold text-white">WTA</span>
              </div>
              <Paras items={atpWta.slice(2)} className="text-[16px] text-ink" />
            </div>
          </div>
        </div>
      </section>

      {/* Stake India + rules */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
        <article data-reveal="tilt" className="rounded-2xl border border-line p-7 sm:p-9">
          <Heading set="Set 10">Stake India Tennis Betting Information</Heading>
          <Paras items={stake} className="mt-5 text-[16px] text-ink" />
        </article>
        <article data-reveal="tilt" className="rounded-2xl bg-navy p-7 text-white sm:p-9">
          <Heading set="Set 11" light>
            Tennis Betting Rules
          </Heading>
          <p className="mt-5 leading-relaxed text-white/80">Tennis betting rules can differ depending on the market, event and platform.</p>
          <p className="mt-3 font-semibold">Before considering a selection, users should understand:</p>
          <ol className="mt-3 space-y-2">
            {rules.map((r, i) => (
              <li key={r} className="flex items-center gap-3 rounded-lg bg-white/[0.06] px-3 py-2.5 text-[15px] font-medium">
                <span className="w-5 font-display text-sm font-bold text-[#9cbcff]">{i + 1}</span>
                {r}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">
            Understanding the specific conditions can help prevent confusion about how a market works.
          </p>
        </article>
      </section>

      {/* Legal + risks */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
          <article data-reveal="tilt" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Heading set="Set 12">Is Tennis Betting Legal?</Heading>
            <Paras items={legal} className="mt-5 text-[16px] text-ink" />
          </article>
          <article data-reveal="tilt" className="rounded-2xl border-2 border-[#c8102e]/25 bg-[#c8102e]/10 p-7 sm:p-9">
            <span className="rounded bg-[#c8102e] px-2 py-0.5 text-xs font-bold text-white">18+</span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-fg sm:text-5xl">Tennis Betting Risks</h2>
            <Paras items={risks} className="mt-5 text-[16px] text-fg/80" />
          </article>
        </div>
      </section>

      {/* What to consider */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="tilt" className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading set="Set 13">What to Consider Before Tennis Betting</Heading>
          <p className="font-semibold text-fg">Before using a tennis betting platform, users should consider:</p>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {consider.map((c) => (
            <li key={c} data-reveal="tilt" className="card flex items-start gap-3 p-4 text-[15px] font-medium text-fg">
              <Check />
              {c}
            </li>
          ))}
        </ul>
        <p data-reveal="tilt" className="mt-4 rounded-r-md border-l-4 border-[#c8102e] bg-[#c8102e]/10 px-5 py-4 text-[15px] font-medium text-fg">
          Users should also avoid sharing passwords, verification codes or other sensitive information with unknown individuals.
        </p>
      </section>

      {/* FAQ — open question / answer table */}
      <section className="bg-soft border-y border-line">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="tilt">
            <Heading set="Tie-break">Frequently Asked Questions</Heading>
          </div>
          <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
            {faqs.map(([q, a]) => (
              <div key={q} data-reveal="tilt" className="grid gap-2 p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
                <dt className="flex items-start gap-3 font-display text-lg font-bold leading-snug text-fg">
                  <Ball className="mt-1 h-4 w-4" />
                  {q}
                </dt>
                <dd className="text-[15px] leading-relaxed text-ink">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Final thoughts */}
      <section className="mx-auto max-w-4xl px-6 py-12 text-center">
        <div data-reveal="tilt">
          <Ball className="mx-auto h-12 w-12" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-fg sm:text-5xl">Final Thoughts</h2>
          <Paras items={finalThoughts} className="mt-5 text-[16px] text-ink" />
          <p className="mt-6 rounded-2xl bg-navy px-6 py-5 font-display text-xl font-bold leading-snug text-white">
            There are no guaranteed outcomes in tennis betting, so understanding the market, its conditions and its risks should always come before participation.
          </p>
        </div>
      </section>

      {/* Explore */}
      <section className="bg-[#1d4ed8] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="tilt" className="lg:col-span-8">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Explore Tennis Betting Information</h2>
            <p className="mt-4 text-lg font-semibold">Want to understand tennis betting in more detail?</p>
            <p className="mt-2 leading-relaxed text-white/80">
              Explore information about tennis betting markets, odds, match betting, live tennis betting and major tennis tournaments to better understand how these different areas work.
            </p>
            <p className="mt-6 text-sm text-white/65">
              Review the applicable laws, age requirements, market conditions and potential financial risks before making any decision.
            </p>
          </div>
          <div data-reveal="tilt" className="lg:col-span-4 lg:text-right">
            <a href="#markets" className="inline-block rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110">
              Explore Tennis Betting Guide →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
