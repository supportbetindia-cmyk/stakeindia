import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Check } from "../site-chrome";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Stake India Horse Racing | Horse racing betting markets",
  description:
    "Explore horse racing betting markets on Stake India, view race details, compare available odds and discover betting options for upcoming horse racing events.",
  alternates: { canonical: "/horse-racing-betting/" },
};

// racecard-style serif, used for this page's headings only
const playfair = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
});

const intro = [
  "Horse racing betting is built around races, runners, finishing positions and the conditions of individual events. Unlike many team sports, horse racing markets can depend on the performance of a single horse, the number of runners, race conditions and the finishing order.",
  "This horse racing betting guide covers online horse racing betting, horse racing betting markets, horse racing betting odds, different types of horse race betting, live markets, major racing events, rules, requirements and potential risks.",
];

const whatIs = [
  "Horse racing betting involves selecting an outcome connected with a horse race. Depending on the market, this may mean choosing the horse expected to finish first, selecting a horse to finish within specified positions, predicting the order of runners or considering another race-related outcome.",
  "With online horse racing betting, these markets may be available through a horse racing betting website, platform or other horse racing betting sites. The markets and options offered can vary according to the race, jurisdiction, platform and applicable regulations.",
];

const howWorks = [
  "Horse racing betting starts with a specific race rather than a general game or match. Information about the runners, race conditions, available markets and displayed odds can all be relevant when reviewing a market.",
  "For anyone researching how to bet on horse racing, the first step is understanding the race and the rules attached to the selected market.",
];

const steps = [
  "Choosing a race or racing event",
  "Reviewing the participating horses",
  "Looking at the available horse racing betting markets",
  "Checking the displayed horse racing betting odds",
  "Reading the conditions attached to a market",
  "Checking applicable age, location and legal requirements",
  "Considering the potential financial risks",
];

const markets = [
  "Win markets",
  "Place markets",
  "Each way markets",
  "Forecast markets",
  "Handicap markets",
  "Accumulator markets",
  "Race winner markets",
  "Live or in-play markets",
];

const marketEntries: { title: string; body: string[] }[] = [
  {
    title: "Horse Race Betting",
    body: [
      "Horse race betting relates to markets connected with a particular race.",
      "A market may ask you to identify the winning horse, a horse finishing within certain positions or the finishing order of selected runners.",
      "The horse race odds displayed for these markets can differ according to the race, runners, market and conditions attached to it.",
    ],
  },
  {
    title: "Horse Win Betting",
    body: [
      "Horse win betting focuses specifically on whether a selected horse finishes first.",
      "It is a straightforward race market because the result is determined by the official finishing position of the horse selected.",
    ],
  },
  {
    title: "Horse Place Betting",
    body: [
      "Horse place betting focuses on whether a selected horse finishes within the qualifying positions specified by the market.",
      "The number of qualifying positions and other conditions can vary, so the relevant market terms should be checked before interpreting a place market.",
    ],
  },
  {
    title: "Each Way Horse Racing Betting",
    body: [
      "Each way horse racing betting combines two elements: a win component and a place component.",
      "The terms applied to the place portion can vary depending on the race, number of runners and applicable conditions. Understanding those terms is important when looking at an each way market.",
    ],
  },
  {
    title: "Horse Racing Handicap Betting",
    body: [
      "Horse racing handicap betting relates to races or markets where a handicap system affects the conditions under which the horses compete.",
      "Handicap conditions can involve differences between runners, including weight-related factors in certain racing formats. The specific rules depend on the race and governing conditions.",
    ],
  },
  {
    title: "Horse Racing Forecast Betting",
    body: [
      "Horse racing forecast betting focuses on predicting the finishing order of selected horses.",
      "Instead of considering only the winner, a forecast market can require the correct order of runners according to the conditions of that particular market.",
    ],
  },
  {
    title: "Horse Racing Accumulator Betting",
    body: [
      "Horse racing accumulator betting combines multiple selections into one betting option.",
      "Because several selections are linked together, the outcome can depend on the result of each relevant selection and the specific rules governing the accumulator.",
    ],
  },
];

const oddsConsider = [
  "Which horse or runners have been selected",
  "What type of market is being used",
  "The odds displayed for the selection",
  "Race-specific conditions",
  "Settlement rules",
  "Any applicable market terms",
];

// "rows" drive the small finishing-position read-out on each card: [label, highlighted positions]
const types: { title: string; body: [string, string]; rows: [string, number[]][] }[] = [
  {
    title: "Win Betting",
    body: ["Win betting is concerned with the horse that finishes first.", "The market outcome is determined by the official result of the relevant race."],
    rows: [["Win", [1]]],
  },
  {
    title: "Place Betting",
    body: [
      "Place betting is concerned with whether a selected horse finishes within the positions specified by the market.",
      "The qualifying positions and other conditions can differ, making it important to check the rules attached to the specific market.",
    ],
    rows: [["Place", [1, 2, 3]]],
  },
  {
    title: "Each Way Betting",
    body: [
      "Each way betting combines a win selection with a place selection.",
      "The two components have their own conditions, and the applicable terms can vary according to the race and market.",
    ],
    rows: [
      ["Win", [1]],
      ["Place", [1, 2, 3]],
    ],
  },
  {
    title: "Forecast Betting",
    body: [
      "Forecast betting is based on the finishing order of selected runners.",
      "The exact positions that need to be predicted depend on the forecast market being offered.",
    ],
    rows: [["Order", [1, 2]]],
  },
  {
    title: "Handicap Betting",
    body: [
      "Handicap betting is based on the relevant handicap conditions attached to a race or market.",
      "The handicap can affect how the runners are evaluated, so understanding the specific race conditions is important.",
    ],
    rows: [["Field", [1, 2, 3, 4]]],
  },
];

const live = [
  "Live horse racing betting, also known as in-play horse racing betting, refers to markets available while a relevant race or event is taking place.",
  "Because horse races develop quickly, information can change within a short period. As the race progresses, available markets and horse racing betting odds may change accordingly.",
  "Live horse racing betting can therefore involve different conditions from pre-race markets. The market rules and settlement terms should be understood before considering an in-play market.",
];

const events: { title: string; where: string; body: [string, string] }[] = [
  {
    title: "Cheltenham Betting",
    where: "UK",
    body: [
      "Cheltenham betting covers markets connected with races held during the Cheltenham Festival.",
      "Different races during the event can have different runners, conditions and available markets.",
    ],
  },
  {
    title: "Grand National Betting",
    where: "UK",
    body: [
      "Grand National betting relates to markets connected with the Grand National in the UK.",
      "The race has its own field, conditions and market characteristics, so the terms attached to an individual market should be reviewed separately.",
    ],
  },
  {
    title: "Royal Ascot Betting",
    where: "UK",
    body: [
      "Royal Ascot betting covers markets connected with races held during Royal Ascot.",
      "Each race can have different runners and market conditions, meaning available betting options may vary across the event.",
    ],
  },
  {
    title: "Epsom Derby Betting",
    where: "UK",
    body: [
      "Epsom Derby betting refers to markets connected with the Epsom Derby.",
      "The available markets and applicable conditions can depend on the specific race and platform.",
    ],
  },
  {
    title: "Kentucky Derby Betting",
    where: "USA",
    body: [
      "Kentucky Derby betting covers markets associated with the Kentucky Derby in the United States.",
      "As with other racing events, market availability and requirements can vary according to location and platform.",
    ],
  },
  {
    title: "Melbourne Cup Betting",
    where: "Australia",
    body: [
      "Melbourne Cup betting relates to markets associated with the Melbourne Cup in Australia.",
      "The available options can vary according to the event, market and applicable jurisdictional requirements.",
    ],
  },
];

const international = [
  "International horse racing betting covers racing events held across different countries and racing jurisdictions.",
  "This can include horse racing, UK betting, US racing, Australian racing and other international events.",
  "Because betting regulations and market availability can differ between countries, users should check the requirements applicable to their location before accessing any market.",
];

const guideCovers = [
  "Stake India horse racing betting information",
  "Stake India horse racing betting markets",
  "Stake India horse racing betting odds",
  "Horse race betting",
  "Horse win betting",
  "Place betting",
  "Each way horse racing betting",
  "Live horse racing betting",
  "Horse racing betting rules",
  "Horse racing betting requirements",
  "Horse racing betting risks",
];

const rules = [
  "How the selected market is settled",
  "What happens when a race is postponed",
  "How withdrawn horses or non-runners are treated",
  "How dead heats are handled",
  "The conditions for place markets",
  "What happens if race conditions change",
  "Applicable minimum age requirements",
  "Location or jurisdiction restrictions",
];

const legal = [
  "Whether horse racing betting is legal depends on the jurisdiction where a person is located.",
  "Rules governing online betting, horse racing markets, licensing, age restrictions and access can differ between countries and may change over time.",
  "Before using an online horse racing betting platform, check the laws and requirements that apply to your location.",
];

const requirements = [
  "Horse racing betting requirements may include minimum age conditions, location restrictions, account requirements and compliance with applicable laws.",
  "The requirements can differ between platforms and jurisdictions. Relevant terms should therefore be reviewed before accessing or using a horse racing betting website or service.",
];

const risks = [
  "Losing money",
  "Misunderstanding a market",
  "Misinterpreting race or settlement conditions",
  "Making decisions without understanding the available information",
  "Chasing previous losses",
  "Spending more than intended",
  "Underestimating how quickly losses can accumulate",
];

const consider = [
  "Whether horse racing betting is permitted where you are located",
  "Whether you meet the applicable age requirement",
  "What the selected market is actually asking you to predict",
  "How the horse racing betting odds are displayed",
  "What conditions apply to the race",
  "How non-runners, withdrawals or postponements are handled",
  "What the settlement rules say",
  "The potential financial risks",
  "Whether you can remain within a limit you are comfortable with",
];

const faqs: [string, string][] = [
  [
    "What is horse racing betting?",
    "Horse racing betting involves wagering on outcomes connected with horse races. Markets can include win, place, each way, forecast, handicap, accumulator and live betting.",
  ],
  [
    "How does horse racing betting work?",
    "Horse racing betting involves selecting a race, reviewing its runners and available markets, and understanding the odds and settlement conditions connected with the selected market.",
  ],
  [
    "How do you bet on horse racing?",
    "Understanding how to bet on horse racing starts with learning how the selected market works, reviewing the displayed odds and checking the relevant race conditions, age requirements and local regulations.",
  ],
  [
    "How do horse racing betting odds work?",
    "Horse racing betting odds indicate the potential return associated with a particular selection and market. The format and calculation can vary depending on the platform and market.",
  ],
  [
    "What are the most common horse racing betting markets?",
    "Common horse racing betting markets include win, place, each way, forecast, handicap, accumulator and live betting markets.",
  ],
  [
    "How do horse racing betting markets work?",
    "Horse racing betting markets define the specific outcome being considered. The applicable market rules determine how the official race result is used to settle that market.",
  ],
  ["What is horse win betting?", "Horse win betting focuses on whether a selected horse finishes first in the relevant race."],
  [
    "What is horse place betting?",
    "Horse place betting focuses on whether a selected horse finishes within the qualifying positions specified by the market. The exact conditions depend on the market.",
  ],
  [
    "What is each way horse racing betting?",
    "Each way horse racing betting combines a win component with a place component. The applicable place terms and qualifying positions can vary depending on the race and market.",
  ],
  [
    "What is horse racing handicap betting?",
    "Horse racing handicap betting involves a handicap system that affects the conditions under which a race or market is evaluated. The exact conditions depend on the relevant race.",
  ],
  [
    "What is horse racing forecast betting?",
    "Horse racing forecast betting focuses on predicting the finishing order of selected horses according to the rules of the particular forecast market.",
  ],
  [
    "What is live horse racing betting?",
    "Live horse racing betting, or in-play horse racing betting, refers to markets available while a relevant race or event is underway. Market conditions and odds can change as the race develops.",
  ],
  [
    "What are horse racing betting sites and platforms?",
    "Horse racing betting sites and platforms are online services that may provide access to horse racing-related markets. Availability, features, requirements and legal conditions can differ by platform and location.",
  ],
  [
    "What are horse racing betting requirements?",
    "Horse racing betting requirements can include minimum age, location restrictions, account conditions and compliance with applicable laws and regulations.",
  ],
  [
    "Is horse racing betting legal?",
    "The legality of horse racing betting depends on the jurisdiction. Local laws and regulations should always be checked before using an online horse racing betting platform.",
  ],
  [
    "What are the risks of horse racing betting?",
    "Horse racing betting carries financial risks, including losing money and potentially spending more than intended. It should not be viewed as a guaranteed source of income.",
  ],
];

const finalThoughts = [
  "Understanding horse racing betting requires more than looking at the names of horses or the odds displayed for a race.",
  "The type of market, race conditions, runner participation, finishing positions and settlement rules can all affect how a market works.",
  "Whether you are researching horse race betting, horse win betting, place betting, each way horse racing betting, horse racing handicap betting or live horse racing betting, understanding the specific market and its conditions should come first.",
  "Always consider applicable laws, age requirements, platform conditions and potential financial risks before making any decision.",
];

const racecard = [
  ["Markets", "#markets"],
  ["Odds", "#odds"],
  ["Types & live", "#types"],
  ["Racing events", "#events"],
  ["Rules & risks", "#rules"],
  ["FAQ", "#faq"],
];

// jockey silks / saddle-cloth colours [background, number]; no green or gold
const silks = [
  ["#2a62f4", "#fff"],
  ["#d81f36", "#fff"],
  ["#f1f5f9", "#050a14"],
  ["#7c3aed", "#fff"],
  ["#c2410c", "#fff"],
  ["#be185d", "#fff"],
];

// hero race: [finishing spot, pace]. Runner 4 is the closer that wins; runner 1 leads early and fades.
const field: [string, string][] = [
  ["calc(100% - 10rem)", "cubic-bezier(0.1, 0.65, 0.5, 1)"],
  ["calc(100% - 15.5rem)", "cubic-bezier(0.35, 0.3, 0.6, 0.85)"],
  ["calc(100% - 18.25rem)", "cubic-bezier(0.2, 0.5, 0.65, 0.75)"],
  ["calc(100% - 4.5rem)", "cubic-bezier(0.65, 0, 0.35, 1)"],
  ["calc(100% - 12.75rem)", "cubic-bezier(0.3, 0.45, 0.55, 0.9)"],
  ["calc(100% - 7.25rem)", "cubic-bezier(0.45, 0.15, 0.4, 1)"],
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

function Cloth({ i, className = "h-8 w-8 text-sm" }: { i: number; className?: string }) {
  const [bg, fg] = silks[i % silks.length];
  return (
    <span className={`grid shrink-0 place-items-center rounded-md font-display font-extrabold ${className}`} style={{ background: bg, color: fg }}>
      {i + 1}
    </span>
  );
}

function Heading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`${playfair.className} text-4xl font-extrabold leading-[1.05] tracking-[-0.01em] sm:text-[2.75rem] ${light ? "text-white" : "text-fg"}`}>
      {children}
    </h2>
  );
}

function Shoe({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M6 3v8a6 6 0 0 0 12 0V3" stroke="#c9d3df" strokeWidth="3.4" strokeLinecap="round" />
      <g fill="#050a14">
        <circle cx="6" cy="6.5" r="0.8" />
        <circle cx="6" cy="10.5" r="0.8" />
        <circle cx="18" cy="6.5" r="0.8" />
        <circle cx="18" cy="10.5" r="0.8" />
      </g>
    </svg>
  );
}

// six runners racing to the post; positions change mid-race (see .runner in globals.css)
function RaceBoard({ lanes = field, duration }: { lanes?: [string, string][]; duration?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-soft ring-1 ring-line" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs font-bold uppercase tracking-[0.18em]">
        <span className="flex items-center gap-2 text-white">
          <span className="live-dot h-2 w-2 rounded-full bg-[#d81f36]" />
          Race in running
        </span>
        <span className="text-ink">Finish</span>
      </div>
      <div className="relative">
        <span className="absolute inset-y-0 right-10 z-10 w-[3px] bg-white" />
        {lanes.map(([end, pace], i) => (
          <div key={i} className="relative h-10 border-b border-line/60 last:border-b-0">
            <span
              className="runner absolute top-1/2 -translate-y-1/2"
              style={{ "--end": end, animationTimingFunction: pace, animationDuration: duration } as React.CSSProperties}
            >
              <Cloth i={i} className="h-7 w-8 text-xs shadow-lg shadow-black/40" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HorseRacingBettingPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/horse-racing-betting/" meta={metadata} faqs={faqs} />
      {/* Hero — plain navy, racecard + race board */}
      <section className="border-b border-line bg-navy">
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-ink">
                <Link href="/" className="transition hover:text-accent">
                  Home
                </Link>
                <span className="mx-2 text-ink/40" aria-hidden="true">
                  /
                </span>
                <span className="text-fg">Horse Racing Betting</span>
              </nav>
              <h1
                className={`${playfair.className} rise mt-5 text-5xl font-extrabold leading-[1] tracking-[-0.015em] text-fg sm:text-6xl lg:text-7xl`}
                style={{ animationDelay: "80ms" }}
              >
                Horse Racing Betting <span className="italic text-accent">on Stake India</span>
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
                  Horse racing betting markets →
                </a>
                <a href="#events" className="rounded-lg border border-line bg-panel px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent">
                  Major racing events
                </a>
              </div>
            </div>

            <nav aria-label="Guide sections" className="rise lg:col-span-5" style={{ animationDelay: "200ms" }}>
              <div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
                <p className={`${playfair.className} flex items-center justify-between border-b border-line px-5 py-4 text-2xl font-bold text-fg`}>
                  Racecard
                  <Shoe className="h-7 w-7" />
                </p>
                <ol className="divide-y divide-line">
                  {racecard.map(([label, href], i) => (
                    <li key={href}>
                      <a href={href} className="group flex items-center gap-4 px-5 py-3 transition hover:bg-soft">
                        <Cloth i={i} className="h-7 w-7 text-xs" />
                        <span className="flex-1 text-[15px] font-semibold text-fg group-hover:text-accent">{label}</span>
                        <span className="text-ink transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          </div>

          <div className="rise mt-8" style={{ animationDelay: "320ms" }}>
            <RaceBoard />
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="sweep" className="lg:col-span-7">
          <Heading>What Is Horse Racing Betting?</Heading>
          <Paras items={whatIs} className="mt-5 text-[16px] text-ink" />
        </div>
        <div data-reveal="sweep" className="lg:col-span-5">
          <figure className="rounded-2xl border-l-4 border-brand bg-soft p-7">
            <Shoe className="h-9 w-9" />
            <blockquote className={`${playfair.className} mt-4 text-2xl font-bold italic leading-snug text-fg`}>
              Before looking at different horse racing betting options, it helps to understand what each market actually represents and how its result is
              determined.
            </blockquote>
          </figure>
        </div>
      </section>

      {/* How it works — counting down the furlongs */}
      <section className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="sweep" className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <Heading>How Horse Racing Betting Works</Heading>
            <Paras items={howWorks} className="text-[16px] text-ink" />
          </div>
          <p data-reveal="sweep" className="mt-8 font-semibold text-fg">
            A typical horse racing betting process may involve:
          </p>
          <ol className="m-scroll mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {steps.map((s, i) => (
              <li key={s} data-reveal="sweep" className="card flex flex-col p-4">
                <span className="font-mono text-xs font-bold text-accent" aria-hidden="true">
                  {steps.length - i}f
                </span>
                <span className="mt-2 text-[15px] font-medium leading-snug text-fg">{s}</span>
              </li>
            ))}
          </ol>
          <p data-reveal="sweep" className="mt-5 rounded-lg bg-panel px-5 py-4 text-[15px] font-medium leading-relaxed text-fg">
            The markets available can differ from one race to another, so the terms attached to a particular market should always be reviewed.
          </p>
        </div>
      </section>

      {/* Markets — laid out like a racecard */}
      <section id="markets" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="sweep" className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Heading>Horse Racing Betting Markets</Heading>
          <p className="text-[16px] leading-relaxed text-ink">
            Horse racing markets explained means looking at what a market asks you to predict and how the final race result determines its outcome.
          </p>
        </div>
        {/* phones: 2 equal columns; tablet and up: one wrapping row of pills */}
        <div data-reveal="sweep" className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <p className="col-span-2 mb-1 font-semibold text-fg sm:mb-0 sm:mr-2">Common horse racing betting markets include:</p>
          {markets.map((m, i) => (
            <span
              key={m}
              className="flex items-center gap-2 rounded-xl border border-line bg-panel py-2 pl-2 pr-3 text-sm font-semibold leading-tight text-fg sm:rounded-full sm:py-1.5 sm:pl-1.5 sm:pr-4"
            >
              <Cloth i={i} className="h-6 w-6 rounded-full text-[11px]" />
              {m}
            </span>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-line">
          {marketEntries.map((m, i) => (
            <article
              key={m.title}
              data-reveal="sweep"
              className={`grid gap-3 border-line p-5 sm:p-6 md:grid-cols-[3rem_15rem_1fr] md:gap-6 ${i ? "border-t" : ""} ${i % 2 ? "bg-soft" : "bg-panel/40"}`}
            >
              <Cloth i={i} className="h-10 w-10 text-base" />
              <h3 className={`${playfair.className} text-2xl font-bold leading-tight text-fg`}>{m.title}</h3>
              <Paras items={m.body} className="text-[15px] text-ink" />
            </article>
          ))}
        </div>
      </section>

      {/* Odds */}
      <section id="odds" className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="sweep" className="lg:col-span-5">
            <Heading>Horse Racing Betting Odds Explained</Heading>
            <Paras
              items={[
                "Horse racing betting odds indicate the potential return associated with a particular market and selection.",
                "Unlike simply looking at a horse's name, understanding the displayed odds requires considering the market itself, the race conditions and the terms that determine settlement.",
              ]}
              className="mt-5 text-[16px] text-ink"
            />
          </div>
          <div data-reveal="sweep" className="min-w-0 lg:col-span-7">
            <p className="font-semibold text-fg">When reviewing horse racing betting odds, consider:</p>
            <ul className="m-scroll mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {oddsConsider.map((o, i) => (
                <li key={o} className="rounded-xl bg-soft p-4 ring-1 ring-line">
                  <span className={`${playfair.className} text-3xl font-extrabold italic text-accent`} aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-fg">{o}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <p className="rounded-xl bg-brand p-5 font-semibold leading-relaxed text-white">Horse racing odds may change before a race as market conditions develop.</p>
              <p className="rounded-xl bg-panel p-5 leading-relaxed text-ink">
                Understanding how horse racing betting odds work can therefore make it easier to interpret the information shown for different races and markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Types */}
      <section id="types" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="sweep" className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Heading>Types of Horse Racing Betting</Heading>
          <Paras
            items={[
              "Horse racing betting includes several market types, each based on a different aspect of a race.",
              "The available options can depend on the event, race conditions, number of runners and platform.",
            ]}
            className="text-[16px] text-ink"
          />
        </div>
        <div className="m-scroll mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {types.map((t) => (
            <article key={t.title} data-reveal="sweep" className="card card-hover flex flex-col overflow-hidden">
              <div className="space-y-2 bg-navy px-4 py-3" aria-hidden="true">
                {t.rows.map(([label, on]) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <span className="w-11 font-mono text-[10px] font-bold uppercase text-ink">{label}</span>
                    {[1, 2, 3, 4].map((p) => (
                      <span
                        key={p}
                        className={`grid h-6 flex-1 place-items-center rounded font-mono text-[11px] font-bold ${on.includes(p) ? "bg-brand text-white" : "bg-panel text-ink"}`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <div className="p-5">
                <h3 className={`${playfair.className} text-xl font-bold text-fg`}>{t.title}</h3>
                <Paras items={t.body} className="mt-2 text-[15px] text-ink" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Live */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="sweep" className="lg:col-span-6">
            <Heading>Live Horse Racing Betting</Heading>
            <Paras items={live} className="mt-5 text-[16px] text-ink" />
          </div>
          <div data-reveal="sweep" className="lg:col-span-6">
            <RaceBoard lanes={[field[3], field[0], field[5]]} duration="4.5s" />
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="sweep" className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Heading>Horse Racing Events and Competitions</Heading>
          <Paras
            items={[
              "Horse racing takes place across different countries, racing venues and major events. As a result, horse racing betting can cover individual races as well as well-known racing competitions.",
              "The availability of particular markets depends on the race, location, platform and applicable requirements.",
            ]}
            className="text-[16px] text-ink"
          />
        </div>
        <div className="m-scroll mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <article key={e.title} data-reveal="sweep" className="flex flex-col overflow-hidden rounded-2xl bg-panel">
              <span
                className="h-1.5"
                style={{ background: `linear-gradient(90deg, ${silks[i % 6][0]} 50%, ${silks[(i + 3) % 6][0]} 50%)` }}
                aria-hidden="true"
              />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className={`${playfair.className} text-2xl font-bold leading-tight text-fg`}>{e.title}</h3>
                  <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">{e.where}</span>
                </div>
                <Paras items={e.body} className="mt-3 text-[15px] text-ink" />
              </div>
            </article>
          ))}
        </div>
        <article data-reveal="sweep" className="mt-4 grid gap-5 rounded-2xl bg-brand/10 p-6 ring-1 ring-brand/40 lg:grid-cols-12 lg:p-8">
          <h3 className={`${playfair.className} text-3xl font-bold leading-tight text-fg lg:col-span-4`}>International Horse Racing Betting</h3>
          <Paras items={international} className="text-[15px] text-ink lg:col-span-8" />
        </article>
      </section>

      {/* Stake India info */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="sweep" className="lg:col-span-5">
            <Heading>Stake India Horse Racing Betting Information</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">
              For users researching Stake India horse racing betting, understanding horse racing terminology can provide useful context before looking at
              platform-specific information.
            </p>
            <p className="mt-4 rounded-lg border-l-4 border-brand bg-panel px-4 py-3 text-sm font-medium leading-relaxed text-fg">
              The availability of horse racing markets or related services can depend on location, applicable regulations, platform conditions and other requirements.
            </p>
          </div>
          <div data-reveal="sweep" className="lg:col-span-7">
            <p className="font-semibold text-fg">This Stake India horse racing betting guide covers:</p>
            <ol className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {guideCovers.map((g, i) => (
                <li key={g} className="flex items-center gap-3 border-b border-line py-3 text-[15px] font-medium text-fg">
                  <Cloth i={i} className="h-6 w-6 text-[11px]" />
                  {g}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section id="rules" className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="sweep" className="lg:col-span-5">
          <Heading>Horse Racing Betting Rules</Heading>
          <Paras
            items={[
              "Horse racing betting rules can vary according to the race, market and competition.",
              "The horse racing betting rules explained for one market may not necessarily apply to another, so market-specific conditions should be reviewed carefully.",
            ]}
            className="mt-5 text-[16px] text-ink"
          />
        </div>
        <div data-reveal="sweep" className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
            <p className="flex items-center gap-3 border-b border-line bg-navy px-5 py-3.5 text-sm font-semibold text-white">
              <Shoe className="h-5 w-5" />
              Important areas can include:
            </p>
            <ul className="grid sm:grid-cols-2">
              {rules.map((r) => (
                <li key={r} className="flex items-start gap-3 border-b border-line px-5 py-3.5 text-[15px] font-medium leading-snug text-fg sm:odd:border-r">
                  <Check />
                  {r}
                </li>
              ))}
            </ul>
            <p className="px-5 py-4 text-[15px] leading-relaxed text-fg">
              Understanding the relevant rules is particularly important in horse racing because race conditions and runner participation can affect how certain
              markets are settled.
            </p>
          </div>
        </div>
      </section>

      {/* Legal + requirements */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
          <article data-reveal="sweep" className="rounded-2xl bg-soft p-7 ring-1 ring-line sm:p-9">
            <Heading>Is Horse Racing Betting Legal?</Heading>
            <Paras items={legal} className="mt-5 text-[16px] text-ink" />
          </article>
          <article data-reveal="sweep" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Heading>Horse Racing Betting Requirements</Heading>
            <Paras items={requirements} className="mt-5 text-[16px] text-ink" />
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-bold text-fg">
              <span className="rounded-full bg-[#d81f36] px-1.5 text-white">18+</span>
              Age, location and account conditions apply
            </span>
          </article>
        </div>
      </section>

      {/* Risks */}
      <section className="border-y border-[#d81f36]/30 bg-[#d81f36]/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="sweep" className="lg:col-span-5">
            <Heading>Horse Racing Betting Risks</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">Horse racing betting carries financial risk, just like other forms of betting.</p>
            <p className="mt-5 border-l-4 border-[#d81f36] pl-4 text-[15px] font-medium leading-relaxed text-fg">
              Horse racing betting should not be considered a guaranteed source of income. Understanding the risks and maintaining personal limits are important aspects
              of responsible use.
            </p>
          </div>
          <div data-reveal="sweep" className="lg:col-span-7">
            <p className="font-semibold text-fg">Potential risks include:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {risks.map((r) => (
                <li key={r} className="flex items-start gap-3 rounded-xl bg-navy/60 p-4 text-[15px] font-medium leading-snug text-fg">
                  <span className="font-bold text-[#ff6b7a]" aria-hidden="true">
                    ✕
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What to consider */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="sweep" className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Heading>What to Consider Before Horse Racing Betting</Heading>
          <p className="text-[16px] leading-relaxed text-ink">
            Before considering horse racing betting online, take time to understand both the race and the market you are looking at.
          </p>
        </div>
        <p data-reveal="sweep" className="mt-6 font-semibold text-fg">
          Consider:
        </p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {consider.map((c) => (
            <li key={c} data-reveal="sweep" className="card flex items-start gap-3 p-4 text-[15px] font-medium leading-snug text-fg">
              <Check />
              {c}
            </li>
          ))}
        </ul>
        <p data-reveal="sweep" className={`${playfair.className} mt-6 text-xl font-bold italic leading-snug text-fg`}>
          Knowing the race conditions and market rules gives you a clearer understanding of what each horse racing betting option represents.
        </p>
      </section>

      {/* FAQ — all answers open, two columns */}
      <section id="faq" className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="sweep" className="flex flex-wrap items-end justify-between gap-4">
            <Heading>Frequently Asked Questions About Horse Racing Betting</Heading>
            <span className="rounded-full bg-panel px-3 py-1 font-mono text-xs font-bold text-accent">{faqs.length} questions</span>
          </div>
          <div className="mt-8 gap-4 md:columns-2">
            {faqs.map(([q, a], i) => (
              <div key={q} data-reveal="sweep" className="mb-4 break-inside-avoid rounded-xl bg-panel p-5">
                <div className="flex items-start gap-3">
                  <Cloth i={i} className="h-7 w-7 text-xs" />
                  <h3 className={`${playfair.className} text-lg font-bold leading-snug text-fg`}>{q}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-ink">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final thoughts */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="sweep" className="lg:col-span-4">
          <Shoe className="h-14 w-14" />
          <div className="mt-4">
            <Heading>Final Thoughts</Heading>
          </div>
        </div>
        <Paras items={finalThoughts} className="text-[16px] text-ink lg:col-span-8" />
      </section>

      {/* Explore */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-8 border-t border-line px-6 py-12 lg:grid-cols-12">
          <div data-reveal="sweep" className="lg:col-span-8">
            <Heading light>Explore Horse Racing Betting Information</Heading>
            <p className="mt-4 text-lg font-semibold text-fg">Want to understand horse racing betting in more detail?</p>
            <p className="mt-3 leading-relaxed text-ink">
              Explore information about horse racing betting markets, odds, horse race betting, win and place betting, live horse racing betting and major racing events
              to understand how these different areas of horse racing betting work.
            </p>
          </div>
          <div data-reveal="sweep" className="lg:col-span-4 lg:text-right">
            <a href="#markets" className="inline-block rounded-lg bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110">
              Explore Horse Racing Betting Guide →
            </a>
          </div>
          <p data-reveal="sweep" className="border-t border-line pt-5 text-sm text-ink lg:col-span-12">
            Review the applicable laws, age requirements, race and market conditions, and potential financial risks before making any decision.
          </p>
        </div>
      </section>
    </main>
  );
}
