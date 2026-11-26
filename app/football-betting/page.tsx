import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "../site-chrome";
import { FlapBoard, ReadingProgress } from "./widgets";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Football Betting in India – Odds & Markets | Stake India",
  description:
    "Discover football betting on Stake India, explore upcoming matches, compare football betting odds and browse diverse markets across major football leagues.",
  alternates: { canonical: "/football-betting/" },
};

const intro = [
  "Football betting is the practice of predicting outcomes or events connected to football matches and competitions through a betting service. Depending on the platform and location, users may find different football betting markets covering match results, goals, teams, players and other events.",
  "Understanding how football betting works involves more than choosing a team. Different markets have different rules, odds and settlement conditions, while the availability of services can depend on location and applicable regulations.",
  "This guide explains football betting information in a straightforward way, covering football betting markets, odds, match types, live betting, competitions, legal considerations and potential risks.",
];

const whatIs = [
  "Football betting involves making a prediction or selection related to a football match or competition.",
  "A market may focus on the final result, the number of goals, a particular team or player, or another event connected with the match. The available options can vary between platforms and competitions.",
  "Before considering any football betting market, it is important to understand exactly what the market represents and what conditions apply to it.",
];

const understand = [
  "The football match or competition",
  "The specific betting market",
  "The meaning of the displayed odds",
  "The conditions attached to the market",
  "Any applicable terms",
  "The legal and age requirements in their location",
  "The potential financial risk",
];

const marketTypes = [
  "Match result",
  "Draw or win markets",
  "Goals-related markets",
  "Team-related markets",
  "Player-related markets",
  "Match event markets",
  "Live or in-play markets",
];

const odds = [
  "Football betting odds indicate the potential return associated with a particular selection under the applicable conditions.",
  "Odds can be displayed in different formats depending on the platform or region. Their presentation does not change the basic point that odds represent a potential return rather than a guaranteed result.",
  "A selection with shorter odds does not mean that the outcome is certain. Football can produce unexpected results, and even apparently strong predictions can fail.",
  "Understanding how odds are presented is therefore an important part of understanding football betting.",
];

const match = [
  "Football match betting focuses on specific matches rather than football as a general category.",
  "Users may research domestic league matches, international fixtures, tournament games or other competitions.",
  "The available markets can differ from one match to another. Factors such as the competition, teams involved, event status and platform availability can affect which options are presented.",
  "Users should always check the specific market conditions rather than assuming that the same options apply to every football match.",
];

const types: { title: string; icon: "ft" | "goal" | "team" | "player"; body: [string, string] }[] = [
  {
    title: "Match Result Betting",
    icon: "ft",
    body: [
      "This type of market relates to the outcome of a football match.",
      "The possible selections and settlement rules should be checked carefully because terminology can vary between platforms.",
    ],
  },
  {
    title: "Goals Betting",
    icon: "goal",
    body: [
      "Goals-related markets focus on events involving the number of goals scored during a match.",
      "The exact market conditions determine what counts toward settlement.",
    ],
  },
  {
    title: "Team Betting Markets",
    icon: "team",
    body: [
      "Some markets focus on the performance or outcome associated with a particular team.",
      "The conditions can vary depending on the competition and market selected.",
    ],
  },
  {
    title: "Player Betting Markets",
    icon: "player",
    body: [
      "Player-related markets can focus on specific events or performance-related outcomes.",
      "Availability depends on the platform, competition and individual match.",
    ],
  },
];

const live = [
  "Live football betting, also known as in-play betting, involves markets that are available while a football match is taking place.",
  "During a live match, the score, time remaining, player performance and other events can change quickly. Markets and odds may also change as the match develops.",
  "Live access does not make an outcome predictable. Football matches can change direction unexpectedly, and live betting can involve additional financial risks.",
  "Anyone researching in-play football betting should understand the specific market conditions and applicable restrictions before participating.",
];

const competitions = [
  "Domestic leagues",
  "International competitions",
  "Cup competitions",
  "Club tournaments",
  "National team competitions",
  "Major football tournaments",
];

const featured: { title: string; body: [string, string] }[] = [
  {
    title: "Premier League Betting",
    body: [
      "Premier League betting refers to football betting markets associated with Premier League matches.",
      "Market availability and applicable rules can vary, so users should check the specific information associated with each event.",
    ],
  },
  {
    title: "Champions League Betting",
    body: [
      "Champions League betting relates to markets connected with UEFA Champions League fixtures.",
      "Different matches can have different available markets, and users should review the relevant conditions before making any selection.",
    ],
  },
];

const stake = [
  "People searching for Stake India football betting may be looking for information about football-related services associated with the broader platform.",
  "Football betting can involve different matches, competitions, markets and odds, but availability can depend on location and current platform conditions.",
  "Users should not assume that an online service is legally available simply because it can be accessed. Applicable laws, age requirements and regional restrictions should always be checked.",
];

const rules = [
  "What the selected market represents",
  "How the market is settled",
  "Which match or event is covered",
  "How odds are displayed",
  "What happens if an event changes or is cancelled",
  "Any applicable platform terms",
  "Local legal and eligibility requirements",
];

const legal = [
  "Football betting laws differ between countries and regions.",
  "Some jurisdictions permit certain forms of betting, while others restrict or prohibit them. Regulations can also change over time.",
  "The ability to access a website does not automatically mean that its services are legally available in a particular location.",
  "Users are responsible for understanding the laws, age requirements and eligibility conditions that apply to them.",
];

const risks = [
  "Football betting involves financial risk.",
  "There are no guaranteed football betting outcomes, regardless of how familiar someone may be with a team, competition or sport.",
  "Past results do not guarantee future results, and football matches can produce unexpected outcomes.",
  "Users should never treat football betting as a guaranteed way to make money or use betting to recover previous losses.",
  "Only participate where legally permitted and within limits that do not create financial or personal difficulties.",
];

const consider = [
  "Whether the service is legally available in their location",
  "Minimum age and eligibility requirements",
  "Current terms and conditions",
  "The specific rules of each market",
  "How football betting odds are displayed",
  "Privacy and account-security information",
  "Potential financial losses",
  "The source of the website or application",
];

const faqs = [
  ["What is football betting?", "Football betting involves making predictions or selections connected with football matches, competitions or specific events."],
  ["How does football betting work?", "Users generally select a football match or competition, review the available markets and understand the relevant odds and conditions before making a selection."],
  ["What are football betting markets?", "Football betting markets are different sets of possible outcomes or events associated with a football match. Each market can have its own rules and settlement conditions."],
  ["What are football betting odds?", "Football betting odds indicate the potential return associated with a particular selection under the applicable conditions. They do not guarantee that the predicted outcome will occur."],
  ["What is live football betting?", "Live football betting, also called in-play betting, involves markets that are available while a football match is taking place."],
  ["Can I bet on Premier League matches?", "Availability of Premier League betting markets depends on the platform, location and applicable conditions. Users should check the current information and legal requirements that apply to them."],
  ["What is Champions League betting?", "Champions League betting refers to football betting markets associated with UEFA Champions League matches and events. The markets available can vary by match and platform."],
  ["Is football betting legal everywhere?", "No. Football betting laws differ between countries and regions. Users should check the regulations that apply to their location."],
  ["Is football betting risk-free?", "No. Football betting involves financial risk and can result in financial loss. There are no guaranteed outcomes."],
  ["What should I understand before using a football betting platform?", "Users should understand the relevant laws, age requirements, market rules, odds, platform terms, availability and potential financial risks before participating."],
];

const finalThoughts = [
  "Football betting covers a wide range of matches, competitions and markets, but understanding the subject requires more than simply choosing a team.",
  "Different markets have different rules, odds can change, and football matches remain unpredictable. Legal requirements and service availability can also vary depending on location.",
  "Taking the time to understand football betting, the relevant markets and the potential risks can help users approach the subject with greater awareness.",
];

const two = (i: number) => String(i + 1).padStart(2, "0");

function Paras({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Heading({ label, children, light = false }: { label: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div>
      <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-[#9cbcff]" : "text-accent"}`}>
        <span className={`inline-block h-3 w-3 rounded-full border-2 ${light ? "border-[#9cbcff]" : "border-brand"}`} />
        {label}
      </p>
      <h2 className={`mt-2 font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl ${light ? "text-white" : "text-fg"}`}>
        {children}
      </h2>
    </div>
  );
}

// shirt with a squad number
function Shirt({ no }: { no: number }) {
  return (
    <span className="relative grid h-12 w-12 shrink-0 place-items-center text-accent">
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full" fill="currentColor" aria-hidden="true">
        <path d="M8 2.5 3 5.5l2 4 2-1v13h10v-13l2 1 2-4-5-3c-.6 1.6-2.1 2.6-4 2.6S8.6 4.1 8 2.5z" />
      </svg>
      <span className="relative mt-1 font-display text-sm font-extrabold text-white">{no}</span>
    </span>
  );
}

function Shield({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5 19.5 5v6c0 4.8-3.2 8.6-7.5 10.5C7.7 19.6 4.5 15.8 4.5 11V5z" />
      <path d="M12 7v9M8 11.5h8" opacity="0.5" />
    </svg>
  );
}

function TypeIcon({ icon }: { icon: "ft" | "goal" | "team" | "player" }) {
  if (icon === "ft") return <span className="font-display text-lg font-extrabold">FT</span>;
  if (icon === "team") return <Shield className="h-7 w-7" />;
  if (icon === "player")
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M8 2.5 3 5.5l2 4 2-1v13h10v-13l2 1 2-4-5-3c-.6 1.6-2.1 2.6-4 2.6S8.6 4.1 8 2.5z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M2.5 19V6h19v13" />
      <path d="M2.5 10h19M2.5 14h19M7 6v13M12 6v13M17 6v13" opacity="0.45" />
    </svg>
  );
}

export default function FootballBettingPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/football-betting/" meta={metadata} faqs={faqs} />
      <ReadingProgress />

      {/* Hero — floodlit night pitch with a split-flap scoreboard */}
      <section className="relative overflow-hidden bg-[#050a14] text-white">
        <svg
          viewBox="0 0 1200 600"
          className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.06]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M600 0v600" />
          <circle cx="600" cy="300" r="120" />
          <circle cx="600" cy="300" r="6" fill="currentColor" />
          <rect x="-2" y="150" width="170" height="300" />
          <rect x="1032" y="150" width="170" height="300" />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-8 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-white/60">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-white/30">/</span>
              <span className="text-white">Football Betting</span>
            </nav>
            <h1
              className="rise mt-5 font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              Football Betting <span className="block text-[#6a9fff]">on Stake India</span>
            </h1>
            {intro.map((p, i) => (
              <p
                key={p}
                className={`rise mt-4 leading-relaxed ${i ? "text-[15px] text-white/60" : "text-[17px] text-white"}`}
                style={{ animationDelay: `${150 + i * 50}ms` }}
              >
                {p}
              </p>
            ))}
            <div className="rise m-btns mt-7 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
              <a href="#markets" className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:brightness-110">
                Football betting markets →
              </a>
              <a href="#legal" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:border-white">
                Is football betting legal?
              </a>
            </div>
          </div>

          {/* scoreboard */}
          <div className="rise lg:col-span-5" style={{ animationDelay: "200ms" }}>
            <div className="rounded-2xl border border-white/10 bg-[#08101e] p-5 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
                <span>Football betting markets</span>
                <span className="flex items-center gap-1.5 text-[#ff6b7a]">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#d81f36]" />
                  Board
                </span>
              </div>
              <div className="mt-4 rounded-xl bg-black/30 p-3">
                <FlapBoard />
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">Common market types can include:</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {marketTypes.map((m) => (
                  <span key={m} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-xs font-semibold text-white/80">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* competitions ticker */}
        <div className="relative overflow-hidden border-t border-white/10 bg-black/25 py-3">
          <div className="marquee flex w-max gap-10" aria-hidden="true">
            {[...competitions, ...competitions].map((c, i) => (
              <span key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-white/70">
                <Shield className="h-4 w-4 text-[#6a9fff]" />
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What is football betting — with a red card */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="flip" className="lg:col-span-8">
          <Heading label="The basics">What Is Football Betting?</Heading>
          <Paras items={whatIs} className="mt-5 text-[16px] text-ink" />
        </div>
        <div data-reveal="flip" className="flex justify-center lg:col-span-4">
          <div className="w-60 rotate-6 rounded-xl bg-[#c8102e] p-6 text-white shadow-2xl shadow-[#c8102e]/30">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">Remember</p>
            <p className="mt-3 font-display text-xl font-bold leading-snug">
              Football matches are unpredictable, and no selection guarantees a particular result.
            </p>
          </div>
        </div>
      </section>

      {/* How it works — squad numbers */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="flip" className="lg:col-span-5">
            <Heading label="The process">How Football Betting Works</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">
              The basic process can vary between platforms, but football betting generally involves selecting a match or competition and reviewing the markets available for that event.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-ink">Each market can have different possible outcomes and football betting odds.</p>
            <p className="mt-5 rounded-xl border border-line bg-panel p-4 text-sm font-semibold text-fg">
              Market availability can change depending on the event, platform and location.
            </p>
          </div>
          <div className="lg:col-span-7">
            <p data-reveal="flip" className="font-semibold text-fg">
              Before making any selection, users should understand:
            </p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {understand.map((u, i) => (
                <li key={u} data-reveal="flip" className="flex items-center gap-3 rounded-xl bg-panel p-3 pr-4 text-[15px] font-semibold text-fg shadow-sm">
                  <Shirt no={i + 1} />
                  {u}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Markets — league-table list */}
      <section id="markets" className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="flip" className="lg:col-span-5">
          <Heading label="Markets">Football Betting Markets</Heading>
          <p className="mt-5 text-[16px] leading-relaxed text-ink">Football betting markets are different sets of possible outcomes associated with a match.</p>
          <p className="mt-3 text-[16px] leading-relaxed text-ink">Each market can have its own rules and settlement conditions.</p>
          <p className="mt-5 border-l-4 border-brand pl-4 font-semibold text-fg">
            For example, a market concerning the final match result is different from one concerning the number of goals scored. Understanding that difference is important before making any selection.
          </p>
        </div>
        <div data-reveal="flip" className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="flex items-center justify-between bg-navy px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
              <span>Common market types can include:</span>
              <span>Pos</span>
            </div>
            <ol>
              {marketTypes.map((m, i) => (
                <li
                  key={m}
                  className={`flex items-center justify-between px-5 py-3.5 font-display text-lg font-bold text-fg ${i % 2 ? "bg-soft" : "bg-panel"}`}
                >
                  <span className="flex items-center gap-4">
                    <span className={`h-8 w-1 rounded-full ${i < 3 ? "bg-brand" : "bg-navy/15"}`} />
                    {m}
                  </span>
                  <span className="text-sm text-ink">{two(i)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Odds + match betting */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-2">
          <div data-reveal="flip">
            <Heading label="Odds" light>
              Football Betting Odds Explained
            </Heading>
            <Paras items={odds} className="mt-5 text-[16px] text-white/75" />
          </div>
          <div data-reveal="flip" className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <Heading label="Matches" light>
              Football Match Betting
            </Heading>
            <Paras items={match} className="mt-5 text-[16px] text-white/75" />
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="flip" className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading label="Market types">Types of Football Betting</Heading>
          <p className="text-[17px] leading-relaxed text-ink">Football betting can cover several different types of markets.</p>
        </div>
        <div className="m-scroll mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <article key={t.title} data-reveal="flip" className="card card-hover flex flex-col p-6">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white">
                <TypeIcon icon={t.icon} />
              </span>
              <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-fg">{t.title}</h3>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-fg">{t.body[0]}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">{t.body[1]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Live — in-play ring */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="flip" className="flex justify-center lg:col-span-4" aria-hidden="true">
            <div className="relative h-56 w-56">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="6" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#2a62f4"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="283"
                  className="ring-run"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <span className="mx-auto flex w-fit items-center gap-1.5 rounded bg-[#d81f36] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-white" />
                    Live
                  </span>
                  <p className="mt-2 font-display text-2xl font-extrabold text-fg">In-play</p>
                </div>
              </div>
            </div>
          </div>
          <div data-reveal="flip" className="lg:col-span-8">
            <Heading label="In-play">Live Football Betting</Heading>
            <Paras items={live} className="mt-5 text-[16px] text-ink" />
          </div>
        </div>
      </section>

      {/* Competitions — crests */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="flip" className="max-w-3xl">
          <Heading label="Competitions">Football Betting Competitions</Heading>
          <p className="mt-5 text-[16px] leading-relaxed text-ink">Football betting can be associated with different types of competitions.</p>
          <p className="mt-3 font-semibold text-fg">These may include:</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {competitions.map((c) => (
            <div key={c} data-reveal="flip" className="group flex flex-col items-center gap-3 rounded-xl border border-line p-5 text-center transition hover:border-brand">
              <Shield className="h-12 w-12 text-fg transition group-hover:text-accent" />
              <p className="text-sm font-bold leading-snug text-fg">{c}</p>
            </div>
          ))}
        </div>
        <p data-reveal="flip" className="mt-5 text-[15px] leading-relaxed text-ink">
          The availability of a particular competition or market depends on the platform, event and applicable regional conditions.
        </p>
        <div className="m-scroll mt-6 grid gap-4 md:grid-cols-2">
          {featured.map((f, i) => (
            <article key={f.title} data-reveal="flip" className={`relative overflow-hidden rounded-2xl p-7 text-white ${i ? "bg-panel" : "bg-brand"}`}>
              <Shield className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-white/10" />
              <h3 className="relative font-display text-3xl font-extrabold tracking-[-0.03em]">{f.title}</h3>
              <p className="relative mt-3 font-medium leading-relaxed text-white/90">{f.body[0]}</p>
              <p className="relative mt-2 text-sm leading-relaxed text-white/75">{f.body[1]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Stake India + rules */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
          <article data-reveal="flip" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Heading label="Stake India">Football Betting Information for Stake India</Heading>
            <Paras items={stake} className="mt-5 text-[16px] text-ink" />
          </article>
          <article data-reveal="flip" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Heading label="Rules">Football Betting Rules</Heading>
            <p className="mt-5 text-[16px] leading-relaxed text-ink">Football betting rules can differ depending on the market and platform.</p>
            <p className="mt-3 font-semibold text-fg">Before making a selection, users should understand:</p>
            <ol className="mt-3 space-y-2">
              {rules.map((r, i) => (
                <li key={r} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5 text-[15px] font-medium text-fg">
                  <span className="shrink-0 rounded bg-navy px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">Rule {i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[15px] leading-relaxed text-ink">Reading the specific market conditions can help avoid misunderstandings.</p>
          </article>
        </div>
      </section>

      {/* Legal + risks */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
        <article id="legal" data-reveal="flip" className="rounded-2xl border-2 border-brand/25 p-7 sm:p-9">
          <Heading label="The law">Is Football Betting Legal?</Heading>
          <Paras items={legal} className="mt-5 text-[16px] text-ink" />
        </article>
        <article data-reveal="flip" className="rounded-2xl bg-[#c8102e]/10 p-7 ring-2 ring-[#c8102e]/25 sm:p-9">
          <div className="flex items-center gap-3">
            <span className="h-7 w-5 rotate-6 rounded-sm bg-[#c8102e]" aria-hidden="true" />
            <span className="rounded bg-[#c8102e] px-2 py-0.5 text-xs font-bold text-white">18+</span>
          </div>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] text-fg sm:text-5xl">Football Betting Risks</h2>
          <Paras items={risks} className="mt-5 text-[16px] text-fg/80" />
        </article>
      </section>

      {/* What to consider */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="flip" className="lg:col-span-4">
            <Heading label="Checklist" light>
              What to Consider Before Football Betting
            </Heading>
            <p className="mt-5 font-semibold">Before using a football betting platform, users should consider:</p>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {consider.map((c) => (
                <li key={c} data-reveal="flip" className="flex items-start gap-3 rounded-xl bg-panel p-4 text-[15px] font-medium text-fg">
                  <Check />
                  {c}
                </li>
              ))}
            </ul>
            <p data-reveal="flip" className="mt-4 rounded-xl border border-[#ff6b7a]/40 bg-white/[0.04] px-5 py-4 text-[15px] font-medium text-white">
              Users should also avoid sharing passwords, verification codes or other sensitive information with unknown individuals.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ — two-column accordion */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="flip">
          <Heading label="FAQ">Frequently Asked Questions</Heading>
        </div>
        <div className="mt-8 grid items-start gap-3 md:grid-cols-2">
          {faqs.map(([q, a], i) => (
            <details key={q} data-reveal="flip" className="group rounded-xl border border-line bg-panel open:border-brand open:shadow-lg open:shadow-brand/10">
              <summary className="flex cursor-pointer list-none items-start gap-3 p-5 font-semibold text-fg transition hover:text-accent">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white transition group-open:bg-brand">
                  {i + 1}
                </span>
                <span className="flex-1 pt-0.5">{q}</span>
                <span className="pt-0.5 text-accent transition group-open:rotate-180">⌄</span>
              </summary>
              <p className="px-5 pb-5 pl-[3.75rem] text-[15px] leading-relaxed text-ink">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final thoughts — full time */}
      <section className="bg-soft">
        <div data-reveal="flip" className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <div className="mx-auto grid h-32 w-32 place-items-center rounded-2xl bg-navy font-display text-5xl font-extrabold text-white shadow-xl lg:mx-0">
              FT
            </div>
          </div>
          <div className="lg:col-span-9">
            <Heading label="Full time">Final Thoughts</Heading>
            <Paras items={finalThoughts} className="mt-5 text-[16px] text-ink" />
            <p className="mt-5 rounded-xl bg-navy px-6 py-4 font-display text-lg font-bold text-white">
              There are no guaranteed outcomes in football betting, so understanding the market and its risks should always come before participation.
            </p>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="relative overflow-hidden bg-[#050a14] text-white">
        <svg viewBox="0 0 1200 300" className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.06]" fill="none" stroke="currentColor" strokeWidth="3" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="1050" cy="150" r="110" />
          <path d="M1050 0v300" />
        </svg>
        <div className="relative mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="flip" className="max-w-3xl">
            <h2 className="font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl">Explore Football Betting Information</h2>
            <p className="mt-4 text-lg font-semibold">Want to understand football betting in more detail?</p>
            <p className="mt-2 leading-relaxed text-white/75">
              Explore related information about football betting markets, odds, live football betting, match betting and football competitions to better understand how these different areas work.
            </p>
            <Link
              href="/online-sports-betting/#football"
              className="mt-6 inline-block rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
            >
              Explore Football Betting Guide →
            </Link>
            <p className="mt-6 text-sm text-white/60">
              Review the applicable laws, requirements, market conditions and potential financial risks before making any decision.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
