import type { Metadata } from "next";
import Link from "next/link";
import { Check, n } from "../site-chrome";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Stake India Basketball – Game Odds, Markets & Match Action",
  description:
    "Follow basketball matchups on Stake India, explore game-specific betting markets, check available odds and discover action from leading basketball leagues.",
  alternates: { canonical: "/basketball-betting/" },
};

const intro = [
  "Basketball betting covers a wide range of markets based on games, teams, players, scores and match outcomes. Understanding how basketball betting works, how odds are presented and what different markets mean can make sports betting information easier to follow.",
  "This basketball betting guide explains online basketball betting, common basketball betting markets, basketball betting odds, live basketball betting, NBA betting, competition-based markets, rules, requirements and potential risks.",
];

const whatIs = [
  "Basketball betting means placing a wager on an outcome or event connected with a basketball game. Depending on the market, this can involve the winning team, the points scored, the margin of victory, individual player performance or other events during a game.",
  "Online basketball betting allows these markets to be viewed through a basketball betting website, platform or other basketball betting sites. The available options can vary depending on the competition, location, platform and applicable regulations.",
];

const howWorks = [
  "Basketball betting generally starts with selecting a basketball game or competition and reviewing the available markets and odds.",
  "For people researching how to bet on basketball, understanding the market, odds and settlement conditions is an important starting point.",
];

const steps = [
  "Selecting a basketball match or competition",
  "Reviewing available basketball betting markets",
  "Comparing the displayed basketball betting odds",
  "Understanding the terms associated with a market",
  "Checking applicable age, location and legal requirements",
  "Considering the potential financial risks",
];

const markets = [
  "Match or game winner",
  "Point spread",
  "Total points",
  "Team points",
  "Player performance",
  "Handicap markets",
  "Quarter or half markets",
  "Live or in-play markets",
];

const marketTypes: { title: string; body: [string, string] }[] = [
  {
    title: "Basketball Match Betting",
    body: [
      "Basketball match betting focuses on the outcome of a particular game. The most straightforward market generally involves identifying which team will win.",
      "Other basketball match betting options can focus on the winning margin, basketball match odds, total points or other game-related outcomes.",
    ],
  },
  {
    title: "Basketball Spread Betting",
    body: [
      "Basketball spread betting uses a points difference to create a more balanced market between two teams.",
      "The spread represents the margin by which one team is expected to perform relative to another. Understanding how the spread is applied is important before interpreting basketball betting odds connected with this market.",
    ],
  },
  {
    title: "Basketball Totals Betting",
    body: [
      "Basketball totals betting focuses on the combined points scored by both teams.",
      "A market may use a specified total, with the available options based on whether the final combined score is above or below that number.",
    ],
  },
  {
    title: "Basketball Handicap Betting",
    body: [
      "Basketball handicap betting applies a points adjustment to one or both teams for the purpose of the market.",
      "The exact calculation depends on the market rules. Always check how a particular handicap is defined before interpreting the displayed odds.",
    ],
  },
  {
    title: "Basketball Player Betting",
    body: [
      "Basketball player betting focuses on individual player-related outcomes.",
      "Depending on the competition and available markets, these may relate to points, rebounds, assists or other statistical performances. Basketball points betting can therefore be connected with markets based on a player's scoring performance.",
    ],
  },
];

const oddsLook = [
  "The selected market",
  "The available outcome",
  "The odds displayed",
  "Any applicable market conditions",
  "How the final result determines the outcome",
];

// each type gets a small decorative scoreboard read-out
const types: { title: string; body: [string, string]; board: [string, string][] }[] = [
  {
    title: "Game Winner Betting",
    body: [
      "Game winner betting focuses on which team wins the basketball game.",
      "It is one of the simpler basketball betting markets because the market is directly connected to the final result.",
    ],
    board: [
      ["Home", "W"],
      ["Away", "–"],
    ],
  },
  {
    title: "Point Spread Betting",
    body: [
      "Point spread betting uses a points margin rather than simply focusing on the winning team.",
      "The final score is compared with the relevant spread to determine how the market is settled.",
    ],
    board: [
      ["Home", "−5.5"],
      ["Away", "+5.5"],
    ],
  },
  {
    title: "Total Points Betting",
    body: [
      "Total points betting relates to the combined score of both teams.",
      "This type of market is often referred to as totals betting and can be available for full games or specific periods.",
    ],
    board: [
      ["Over", "210.5"],
      ["Under", "210.5"],
    ],
  },
  {
    title: "Player Performance Betting",
    body: [
      "Player performance markets relate to individual statistics.",
      "Depending on the competition, available markets may include points, rebounds, assists or other player statistics.",
    ],
    board: [
      ["Player", "PTS"],
      ["Player", "REB · AST"],
    ],
  },
];

const live = [
  "Live basketball betting, also called in-play basketball betting, refers to markets available while a game is taking place.",
  "During a live basketball game, the displayed markets and basketball betting odds can change as the score, time remaining and game situation change.",
  "Live basketball betting can involve additional complexity because information changes quickly. Understanding the market conditions and settlement rules is particularly important when reviewing in-play markets.",
];

// decorative scoring-run bars for the live panel: [height %, home team?]
const runBars: [number, boolean][] = [
  [40, true], [65, true], [30, false], [80, true], [55, false], [90, false], [45, true], [70, true],
  [35, false], [60, false], [85, true], [50, true], [75, false], [40, false], [95, true], [60, true],
];

const nbaMarkets = [
  "NBA game betting",
  "NBA betting odds",
  "NBA match winner markets",
  "NBA point spread markets",
  "NBA totals markets",
  "NBA player markets",
  "NBA live betting",
];

const competitions: { title: string; tag: string; body: [string, string] }[] = [
  {
    title: "NCAA Basketball Betting",
    tag: "NCAA",
    body: [
      "NCAA basketball betting refers to basketball betting markets connected with college basketball competitions in the United States.",
      "College basketball betting can involve game results, point spreads, totals and other competition-specific markets.",
    ],
  },
  {
    title: "EuroLeague Betting",
    tag: "EURO",
    body: [
      "EuroLeague betting covers basketball games played within the EuroLeague competition.",
      "Markets can vary by game and platform, so the relevant terms and settlement conditions should always be reviewed.",
    ],
  },
  {
    title: "International Basketball Betting",
    tag: "INTL",
    body: [
      "International basketball betting can cover games involving national teams or international competitions.",
      "Availability may depend on the competition, jurisdiction and applicable regulations.",
    ],
  },
  {
    title: "Basketball Tournament Betting",
    tag: "CUP",
    body: [
      "Basketball tournament betting refers to markets connected with basketball competitions involving multiple teams and stages.",
      "These markets can differ from individual game betting and may include competition-level outcomes where available.",
    ],
  },
];

const guideTopics = [
  "Stake India basketball betting information",
  "Stake India basketball betting markets",
  "Stake India basketball betting odds",
  "Basketball match betting",
  "Live basketball betting",
  "NBA betting",
  "Basketball betting rules",
  "Basketball betting requirements",
  "Basketball betting risks",
];

const rules = [
  "How the selected market is settled",
  "What happens if a game is postponed",
  "How overtime is treated",
  "Whether player markets have specific conditions",
  "What happens when a player does not participate",
  "Any minimum age requirements",
  "Any location or jurisdiction restrictions",
];

const legal = [
  "Whether basketball betting is legal depends on the country or jurisdiction where a person is located.",
  "Laws and regulations can differ and may change over time. Age restrictions, licensing requirements and limitations on online betting can also vary.",
  "Before using an online basketball betting platform, check the laws and requirements that apply to your location.",
];

const requirements = [
  "Basketball betting requirements may include age restrictions, location requirements, identity or account conditions and compliance with applicable laws.",
  "Requirements can differ depending on the platform and jurisdiction. Users should review the relevant terms and requirements before accessing or using any basketball betting website or service.",
];

const risks = [
  "Losing money",
  "Misunderstanding betting markets",
  "Making decisions based on incomplete information",
  "Chasing previous losses",
  "Spending more than intended",
  "Underestimating how quickly losses can accumulate",
];

const consider = [
  "Whether basketball betting is permitted in your location",
  "Whether you meet the applicable age requirement",
  "How the selected market works",
  "How basketball betting odds are displayed",
  "What rules apply to the competition",
  "What happens in overtime or postponed games",
  "The potential financial risks",
  "Whether you can stay within a limit you are comfortable with",
];

const faqs: [string, string][] = [
  [
    "What is basketball betting?",
    "Basketball betting involves wagering on outcomes or events connected with basketball games. Markets can include game winners, point spreads, totals, player statistics and live betting.",
  ],
  [
    "How does basketball betting work?",
    "Basketball betting works by selecting a game or competition, reviewing available markets and understanding the odds and settlement conditions attached to the selected outcome.",
  ],
  [
    "How do you bet on basketball?",
    "Understanding how to bet on basketball starts with learning how the relevant market works, reviewing the displayed odds and checking the applicable settlement conditions, age requirements and local regulations.",
  ],
  [
    "How do basketball betting odds work?",
    "Basketball betting odds indicate the potential return associated with an outcome. The exact format and calculation can vary depending on the platform and market.",
  ],
  [
    "What are the most common basketball betting markets?",
    "Common basketball betting markets include game winner, point spread, total points, team points, player performance, handicap and live betting markets.",
  ],
  [
    "How do basketball betting markets work?",
    "Basketball betting markets define the specific outcome or event being considered. The market rules determine how the final game result or relevant statistic is used to settle the market.",
  ],
  [
    "What is basketball spread betting?",
    "Basketball spread betting uses a points margin between two teams. The final result is evaluated against the relevant spread to determine the market outcome.",
  ],
  [
    "What is basketball totals betting?",
    "Basketball totals betting focuses on the combined points scored by both teams. The market generally uses a specified total against which the final score is compared.",
  ],
  [
    "What is basketball handicap betting?",
    "Basketball handicap betting applies a points adjustment to a team for the purpose of determining the market outcome. The exact rules depend on the selected market.",
  ],
  [
    "What is live basketball betting?",
    "Live basketball betting, or in-play basketball betting, takes place while a basketball game is underway. Markets and odds can change as the game develops.",
  ],
  [
    "What is NBA betting?",
    "NBA betting refers to basketball betting markets connected with NBA games. These can include game winners, spreads, totals, player markets and live betting.",
  ],
  [
    "Is NBA betting the same as basketball betting?",
    "NBA betting is a type of basketball betting focused specifically on NBA games. Basketball betting can also cover other leagues, competitions and international games.",
  ],
  [
    "What are NBA betting markets?",
    "NBA betting markets can include game winners, point spreads, totals, player statistics and live betting. The markets available can vary depending on the game and applicable requirements.",
  ],
  [
    "Can you bet on college basketball?",
    "College basketball betting, including NCAA basketball betting, may be available in certain markets and jurisdictions. Availability and legality depend on the applicable requirements.",
  ],
  [
    "What are basketball betting sites and platforms?",
    "Basketball betting sites and platforms are online services that may provide access to basketball-related markets. Availability, features, requirements and legal conditions can vary by platform and location.",
  ],
  [
    "What are basketball betting requirements?",
    "Basketball betting requirements can include minimum age, location restrictions, account conditions and compliance with applicable laws and regulations.",
  ],
  [
    "Is basketball betting legal?",
    "The legality of basketball betting depends on the jurisdiction. Local laws and regulations should always be checked before using an online basketball betting platform.",
  ],
  [
    "What are the risks of basketball betting?",
    "Basketball betting carries financial risks, including losing money and potentially spending more than intended. Betting should not be viewed as a guaranteed source of income.",
  ],
];

const finalThoughts = [
  "Understanding basketball betting starts with understanding the sport-specific markets, odds, rules and terminology.",
  "Whether you are researching NBA betting, basketball match betting, basketball spread betting, basketball totals betting or live basketball betting, the important thing is to understand how each market works and what conditions apply.",
  "Always consider applicable laws, age requirements, platform conditions and potential financial risks before making any decision.",
];

// the page reads like a game: quarters jump to each part of the guide
const quarters = [
  ["Q1", "Markets", "#markets"],
  ["Q2", "Odds & live", "#odds"],
  ["Q3", "NBA & leagues", "#nba"],
  ["Q4", "Rules & risks", "#rules"],
  ["OT", "FAQ", "#faq"],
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

function Heading({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-3" aria-hidden="true">
        <span className="rounded-md bg-brand px-2 py-1 font-mono text-[11px] font-bold text-white">{q}</span>
        <span className="h-px w-14 bg-line" />
      </p>
      <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-fg sm:text-[2.75rem]">{children}</h2>
    </div>
  );
}

// basketball bullet with its seams
function Ball({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9.2" fill="#e8742c" />
      <path
        d="M10 .8v18.4M.8 10h18.4M3.5 3.5c2.8 2.8 2.8 10.2 0 13M16.5 3.5c-2.8 2.8-2.8 10.2 0 13"
        fill="none"
        stroke="#2a1608"
        strokeWidth="1.1"
      />
    </svg>
  );
}

// side-view hoop with a ball arcing in; front rim + net are layered over the ball so it drops through
function ShotScene() {
  return (
    <div className="@container relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-soft ring-1 ring-line" aria-hidden="true">
      <svg viewBox="0 0 600 400" className="absolute inset-0 h-full w-full">
        <rect y="350" width="600" height="50" fill="#111c30" />
        <path d="M0 350h600" stroke="#1f2c44" strokeWidth="3" />
        <rect x="560" y="120" width="12" height="230" fill="#1f2c44" />
        <rect x="528" y="134" width="34" height="8" fill="#1f2c44" />
        <rect x="520" y="78" width="9" height="128" rx="2" fill="#e6edf5" />
        <rect x="520" y="140" width="9" height="34" fill="#2a62f4" />
      </svg>
      <div className="shot-x absolute inset-y-0 z-10">
        <div className="shot-y absolute left-0">
          <Ball className="shot-ball absolute size-[9cqw] -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
      <svg viewBox="0 0 600 400" className="absolute inset-0 z-20 h-full w-full">
        <path
          d="M450 174l18 56h34l18-56M462 174l20 56M478 174l12 56M492 174l-10 56M508 174l-20 56M456 192h58M462 212h46"
          fill="none"
          stroke="#e6edf5"
          strokeOpacity="0.75"
          strokeWidth="2"
        />
        <rect x="444" y="168" width="80" height="7" rx="3.5" fill="#6a9fff" />
      </svg>
      <div className="absolute left-4 top-4 z-20 flex items-center gap-3 rounded-lg bg-navy/80 px-3 py-2 font-mono text-white ring-1 ring-line">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink">Shot clock</span>
        <span className="text-xl font-bold text-[#ff6b7a]">24</span>
      </div>
    </div>
  );
}

export default function BasketballBettingPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/basketball-betting/" meta={metadata} faqs={faqs} />
      {/* Hero — plain navy, shot arcing into the hoop */}
      <section className="border-b border-line bg-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-ink">
              <Link href="/" className="transition hover:text-accent">
                Home
              </Link>
              <span className="mx-2 text-ink/40" aria-hidden="true">/</span>
              <span className="text-fg">Basketball Betting</span>
            </nav>
            <h1
              className="rise mt-5 font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] text-fg sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              Basketball Betting <span className="text-accent">on Stake India</span>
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
                Basketball betting markets →
              </a>
              <a href="#nba" className="rounded-lg border border-line bg-panel px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent">
                NBA betting
              </a>
            </div>
          </div>

          <div className="rise lg:col-span-6" style={{ animationDelay: "200ms" }}>
            <ShotScene />
          </div>
        </div>

        {/* quarter ribbon */}
        <nav aria-label="Guide sections" className="border-t border-line bg-soft">
          <div className="mx-auto grid max-w-7xl grid-cols-5 px-6">
            {quarters.map(([q, label, href]) => (
              <a
                key={q}
                href={href}
                className="group flex flex-col gap-1 border-line py-3.5 pr-2 transition sm:flex-row sm:items-center sm:gap-3 md:border-l md:pl-5 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-mono text-xs font-bold text-accent">{q}</span>
                <span className="text-xs font-semibold text-fg group-hover:text-accent sm:text-sm">{label}</span>
              </a>
            ))}
          </div>
        </nav>
      </section>

      {/* What is it */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="drop" className="lg:col-span-7">
          <Heading q="Q1">What Is Basketball Betting?</Heading>
          <Paras items={whatIs} className="mt-5 text-[16px] text-ink" />
        </div>
        <div data-reveal="drop" className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-panel p-7">
            <Ball className="absolute -bottom-8 -right-8 h-32 w-32 opacity-90" />
            <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-accent">Know the terms</p>
            <p className="relative mt-3 max-w-[17rem] font-display text-2xl font-bold leading-snug text-fg">
              Understanding the terminology is important before considering any basketball betting options.
            </p>
          </div>
        </div>
      </section>

      {/* How it works — the process as a possession */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="drop" className="lg:col-span-5">
            <Heading q="Q1">How Basketball Betting Works</Heading>
            <Paras items={howWorks} className="mt-5 text-[16px] text-ink" />
            <p className="mt-5 rounded-lg border-l-4 border-brand bg-panel px-4 py-3 text-sm font-semibold text-fg">
              The exact basketball betting markets available can differ between competitions and platforms.
            </p>
          </div>
          <div data-reveal="drop" className="lg:col-span-7">
            <p className="font-semibold text-fg">A typical basketball betting process may involve:</p>
            <ol className="relative mt-4 space-y-3 before:absolute before:inset-y-4 before:left-[1.2rem] before:w-px before:bg-line">
              {steps.map((s, i) => (
                <li key={s} className="relative flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand font-mono text-sm font-bold text-white ring-4 ring-soft">
                    {i + 1}
                  </span>
                  <span className="card flex-1 px-4 py-3 text-[15px] font-medium text-fg">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Markets */}
      <section id="markets" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="drop" className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading q="Q1">Basketball Betting Markets</Heading>
          <p className="text-[16px] leading-relaxed text-ink">
            Basketball betting markets explained simply means understanding what each market measures and how its outcome is determined. Some markets focus on the
            final result, while others relate to points, margins or individual performances.
          </p>
        </div>
        <p data-reveal="drop" className="mt-6 font-semibold text-fg">
          Common basketball betting markets include:
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {markets.map((m, i) => (
            <div key={m} data-reveal="drop" className="card card-hover relative overflow-hidden p-4">
              <span className="absolute -right-1 -top-3 font-display text-6xl font-extrabold text-white/[0.06]" aria-hidden="true">
                {n(i)}
              </span>
              <Ball className="h-5 w-5" />
              <p className="relative mt-3 text-[15px] font-semibold leading-snug text-fg">{m}</p>
            </div>
          ))}
        </div>

        <div className="m-scroll mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {marketTypes.map((t, i) => (
            <article
              key={t.title}
              data-reveal="drop"
              className={`rounded-2xl border border-line bg-soft p-6 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <p className="font-mono text-xs font-bold text-accent">M{i + 1}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-fg">{t.title}</h3>
              <Paras items={t.body} className="mt-3 text-[15px] text-ink" />
            </article>
          ))}
        </div>
      </section>

      {/* Odds */}
      <section id="odds" className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="drop" className="lg:col-span-6">
            <Heading q="Q2">Basketball Betting Odds Explained</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">
              Basketball betting odds represent the potential return associated with a particular market and outcome. Different platforms may display odds in different
              formats.
            </p>
            <p className="mt-5 rounded-xl bg-panel p-5 font-medium leading-relaxed text-fg">
              Basketball betting odds can change before or during a game as circumstances develop.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink">
              Understanding how basketball betting odds work is therefore an important part of understanding basketball betting information.
            </p>
          </div>
          <div data-reveal="drop" className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <p className="bg-brand px-5 py-3 text-sm font-semibold text-white">Understanding basketball betting odds involves looking at:</p>
              <ol className="divide-y divide-line bg-soft">
                {oddsLook.map((o, i) => (
                  <li key={o} className="flex items-center gap-4 px-5 py-4 text-[15px] font-medium text-fg">
                    <span className="font-mono text-sm font-bold text-accent">{n(i)}</span>
                    {o}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="drop" className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading q="Q2">Types of Basketball Betting</Heading>
          <p className="text-[16px] leading-relaxed text-ink">
            Basketball betting includes several different types of markets. The exact selection can depend on the competition, game and platform.
          </p>
        </div>
        <div className="m-scroll mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <article key={t.title} data-reveal="drop" className="card card-hover flex flex-col overflow-hidden">
              <div className="divide-y divide-line bg-navy font-mono text-sm" aria-hidden="true">
                {t.board.map(([a, b]) => (
                  <div key={a + b} className="flex items-center justify-between px-4 py-2">
                    <span className="font-bold uppercase text-ink">{a}</span>
                    <span className="font-bold text-white">{b}</span>
                  </div>
                ))}
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-fg">{t.title}</h3>
                <Paras items={t.body} className="mt-2 text-[15px] text-ink" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Live */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="drop" className="lg:col-span-7">
            <Heading q="Q2">Live Basketball Betting</Heading>
            <Paras items={live} className="mt-5 text-[16px] text-ink" />
          </div>
          <div data-reveal="drop" className="lg:col-span-5" aria-hidden="true">
            <div className="rounded-2xl bg-navy p-6 ring-1 ring-line">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  <span className="live-dot h-2 w-2 rounded-full bg-[#d81f36]" />
                  Live · scoring runs
                </span>
                <span className="font-mono text-xs font-bold text-ink">Q3 · 06:42</span>
              </div>
              <div className="mt-6 flex h-36 items-end gap-1.5">
                {runBars.map(([h, home], i) => (
                  <span
                    key={i}
                    className={`run-bar flex-1 rounded-t-sm ${home ? "bg-brand" : "bg-[#6b778c]"}`}
                    style={{ height: `${h}%`, animationDelay: `${(i % 5) * 160}ms` }}
                  />
                ))}
              </div>
              <div className="mt-3 grid grid-cols-4 border-t border-line pt-3 text-center font-mono text-xs font-bold text-ink">
                {["Q1", "Q2", "Q3", "Q4"].map((q) => (
                  <span key={q}>{q}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-5 text-xs font-semibold text-ink">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-brand" />
                  Home
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#6b778c]" />
                  Away
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NBA */}
      <section id="nba" className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="drop" className="lg:col-span-7">
          <Heading q="Q3">NBA Betting</Heading>
          <p className="mt-5 text-[16px] leading-relaxed text-ink">
            NBA betting covers basketball betting markets connected with National Basketball Association games.
          </p>
          <div className="mt-6 rounded-2xl border border-line bg-soft p-6 sm:p-7">
            <h3 className="font-display text-2xl font-bold text-fg">NBA Betting Markets Explained</h3>
            <Paras
              items={[
                "NBA betting markets explained can cover both pre-game and live situations. Common markets may relate to game winners, points, spreads, totals and player statistics.",
                "When reviewing NBA betting markets, it is important to understand exactly what each market measures rather than relying only on the team names or displayed odds.",
              ]}
              className="mt-3 text-[15px] text-ink"
            />
          </div>
        </div>
        <div data-reveal="drop" className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl bg-panel">
            <p className="flex items-center justify-between border-b border-line px-5 py-3.5 text-sm font-semibold text-fg">
              NBA betting markets can include:
              <Ball className="h-5 w-5" />
            </p>
            <ul className="divide-y divide-line">
              {nbaMarkets.map((m, i) => (
                <li key={m} className="flex items-center gap-4 px-5 py-3 text-[15px] font-medium text-fg">
                  <span className="w-7 font-display text-lg font-extrabold text-accent">{i + 1}</span>
                  {m}
                </li>
              ))}
            </ul>
            <p className="border-t border-line bg-soft px-5 py-4 text-sm leading-relaxed text-ink">
              The availability of specific markets can vary depending on the game, competition and applicable requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Other competitions */}
      <section className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="drop" className="grid gap-4 lg:grid-cols-2 lg:items-end">
            <Heading q="Q3">Other Basketball Competitions</Heading>
            <p className="text-[16px] leading-relaxed text-ink">
              Basketball betting is not limited to the NBA. Markets may also exist around other domestic and international competitions.
            </p>
          </div>
          <div className="m-scroll mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {competitions.map((c) => (
              <article key={c.title} data-reveal="drop" className="relative overflow-hidden rounded-2xl bg-panel p-6">
                <span className="absolute -right-2 top-1 font-display text-5xl font-extrabold tracking-[-0.04em] text-white/[0.06]" aria-hidden="true">
                  {c.tag}
                </span>
                <span className="block h-1 w-10 rounded-full bg-brand" />
                <h3 className="relative mt-4 font-display text-lg font-bold text-fg">{c.title}</h3>
                <Paras items={c.body} className="relative mt-2 text-[15px] text-ink" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stake India info */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="drop" className="lg:col-span-5">
          <Heading q="Q3">Stake India Basketball Betting Information</Heading>
          <p className="mt-5 text-[16px] leading-relaxed text-ink">
            For users looking for Stake India basketball betting information, it is useful to understand the terminology surrounding basketball markets before
            considering any platform-specific information.
          </p>
          <p className="mt-4 rounded-lg border-l-4 border-brand bg-soft px-4 py-3 text-sm font-medium leading-relaxed text-fg">
            The availability of any basketball betting market or service can depend on location, applicable regulations, platform conditions and other requirements.
          </p>
        </div>
        <div data-reveal="drop" className="lg:col-span-7">
          <p className="font-semibold text-fg">This Stake India basketball betting guide covers topics such as:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {guideTopics.map((t) => (
              <li key={t} className="card flex items-start gap-3 p-4 text-sm font-semibold leading-snug text-fg">
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rules */}
      <section id="rules" className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="drop" className="lg:col-span-5">
            <Heading q="Q4">Basketball Betting Rules</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">
              Basketball betting rules can differ depending on the market and competition. Understanding the basketball betting rules explained for a particular market
              is important before considering any option.
            </p>
            <p className="mt-5 rounded-xl bg-brand p-5 font-semibold leading-relaxed text-white">
              Market-specific rules should always be checked before making a decision.
            </p>
          </div>
          <div data-reveal="drop" className="lg:col-span-7">
            <p className="font-semibold text-fg">Before considering any basketball betting option, it is important to understand:</p>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {rules.map((r, i) => (
                <li key={r} className="flex items-start gap-3 rounded-xl bg-soft p-4 text-[15px] font-medium leading-snug text-fg ring-1 ring-line">
                  <span className="rounded bg-panel px-1.5 py-0.5 font-mono text-xs font-bold text-accent">R{i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Legal + requirements */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
        <article data-reveal="drop" className="rounded-2xl border border-line bg-soft p-7 sm:p-9">
          <Heading q="Q4">Is Basketball Betting Legal?</Heading>
          <Paras items={legal} className="mt-5 text-[16px] text-ink" />
        </article>
        <article data-reveal="drop" className="rounded-2xl bg-panel p-7 sm:p-9">
          <Heading q="Q4">Basketball Betting Requirements</Heading>
          <Paras items={requirements} className="mt-5 text-[16px] text-ink" />
          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-bold text-fg">
            <span className="rounded-full bg-[#d81f36] px-1.5 text-white">18+</span>
            Age, location and account conditions apply
          </span>
        </article>
      </section>

      {/* Risks + what to consider */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
          <article data-reveal="drop" className="rounded-2xl border-2 border-[#d81f36]/30 bg-[#d81f36]/10 p-7 sm:p-9">
            <Heading q="Q4">Basketball Betting Risks</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">Like other forms of betting, basketball betting involves financial risk.</p>
            <p className="mt-4 font-semibold text-fg">Possible risks include:</p>
            <ul className="mt-3 space-y-2">
              {risks.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[15px] font-medium text-fg">
                  <span className="mt-0.5 font-bold text-[#ff6b7a]" aria-hidden="true">
                    ✕
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#d81f36]/30 pt-5 text-[15px] leading-relaxed text-fg">
              Basketball betting should not be treated as a guaranteed way to make money. Understanding the risks and setting personal limits are important parts of
              responsible use.
            </p>
          </article>
          <article data-reveal="drop" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Heading q="Q4">What to Consider Before Basketball Betting</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">
              Before considering basketball betting online, take time to understand the market and the conditions that apply.
            </p>
            <p className="mt-4 font-semibold text-fg">Consider:</p>
            <ul className="mt-3 space-y-2">
              {consider.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[15px] font-medium text-fg">
                  <Check />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-5 text-[15px] leading-relaxed text-fg">
              A clear understanding of the information can help you make more informed decisions.
            </p>
          </article>
        </div>
      </section>

      {/* FAQ — sticky heading, accordion */}
      <section id="faq" className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="drop" className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Heading q="OT">Frequently Asked Questions About Basketball Betting</Heading>
            <p className="mt-4 font-mono text-sm font-bold text-accent">{faqs.length} questions</p>
          </div>
        </div>
        <div className="space-y-2 lg:col-span-8">
          {faqs.map(([q, a], i) => (
            <details key={q} data-reveal="drop" className="group card open:border-brand/60">
              <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:px-5">
                <span className="font-mono text-xs font-bold text-accent">{n(i)}</span>
                <span className="flex-1 font-semibold text-fg">{q}</span>
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-lg leading-none text-white transition group-open:rotate-45 group-open:bg-brand"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-4 pb-5 pl-[3.25rem] leading-relaxed text-ink sm:px-5 sm:pl-[3.6rem]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final thoughts */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
          <div data-reveal="drop" className="flex items-center gap-5 lg:col-span-4">
            <Ball className="h-16 w-16" />
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-fg">Final Thoughts</h2>
          </div>
          <Paras items={finalThoughts} className="text-[16px] text-ink lg:col-span-8" />
        </div>
      </section>

      {/* Explore */}
      <section className="bg-[#1d4ed8] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="drop" className="lg:col-span-8">
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em]">Explore Basketball Betting Information</h2>
            <p className="mt-4 text-lg font-semibold">Want to understand basketball betting in more detail?</p>
            <p className="mt-3 leading-relaxed">
              Explore information about basketball betting markets, odds, NBA betting, live basketball betting, basketball match betting and competition-based markets
              to better understand how these different areas work.
            </p>
          </div>
          <div data-reveal="drop" className="lg:col-span-4 lg:text-right">
            <a
              href="#markets"
              className="inline-block rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#1d4ed8] transition hover:brightness-95"
            >
              Explore Basketball Betting Guide →
            </a>
          </div>
          <p data-reveal="drop" className="border-t border-white/25 pt-5 text-sm lg:col-span-12">
            Review the applicable laws, age requirements, market conditions and potential financial risks before making any decision.
          </p>
        </div>
      </section>
    </main>
  );
}
