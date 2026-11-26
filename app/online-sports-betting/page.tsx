import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "../site-chrome";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Online Sports Betting India – Odds & Betting Markets | Stake India",
  description:
    "Explore online sports betting markets, compare sports betting odds and discover football, tennis, basketball and horse racing betting options on Stake India.",
  alternates: { canonical: "/online-sports-betting/" },
};

const understanding = [
  "Online sports betting refers to placing predictions or wagers on sporting events through an online platform. It allows users to view sporting events, understand different betting markets and make selections based on the options available to them.",
  "For anyone researching online sports betting, understanding how the process works, what different markets mean and what requirements may apply is an important starting point.",
  "This guide explains online sports betting information in a simple way, covering sports, markets, odds, live events, eligibility, legal considerations and responsible use.",
];

const whatIs = [
  "Online sports betting involves predicting an outcome or occurrence connected to a sporting event.",
  "Depending on the platform and location, users may find markets related to different sports, competitions, teams, players or specific events within a match.",
  "The sports and markets available can vary. Local regulations, platform conditions and the particular event can all affect what is offered.",
];

const steps: [string, string][] = [
  ["Event", "A user first chooses a sporting event or competition. Available sports betting markets may then provide different possible outcomes or selections."],
  ["Market & odds", "Each market has its own conditions and may display sports betting odds associated with the available selections."],
  ["Understand", "Before making a decision, users should understand what the market represents, how the odds are presented and what conditions apply."],
  ["Availability", "The availability of particular markets or features may depend on the user's location and current platform conditions."],
];

const markets = [
  "A betting market describes the possible selections or outcomes associated with a sporting event.",
  "Different markets can focus on different aspects of a match or competition. Some may relate to the final result, while others can relate to particular events, teams or players.",
  "Every market can have different rules and settlement conditions.",
  "Understanding the market before making a selection is therefore important. A familiar sport does not necessarily mean every available market will be easy to understand.",
];

const odds = [
  "Odds are one of the basic elements of online sports betting.",
  "They represent the potential return associated with a particular selection, subject to the relevant conditions and amount involved.",
  "Odds can be displayed in different formats depending on the platform or region. Regardless of the format, they should not be viewed as a guarantee that an outcome will happen.",
  "A sporting event can produce an unexpected result even when one outcome appears more likely than another.",
  "Understanding sports betting odds is therefore an important part of understanding online sports betting itself.",
];

const sportsList = ["Football", "Cricket", "Tennis", "Basketball", "Other sporting competitions"] as const;

const fields = [
  {
    id: "cricket",
    title: "Online Cricket Betting",
    field: "cricket" as const,
    body: [
      "Cricket is one of the sports frequently associated with online sports betting.",
      "Depending on availability, cricket-related markets can relate to matches, teams, players or specific events during a game.",
      "Different formats of cricket can also create different types of markets. A Test match, One Day International and T20 match have different structures, timeframes and playing conditions.",
      "Anyone researching online cricket betting should therefore understand the specific event and market rather than treating every cricket market in the same way.",
    ],
  },
  {
    id: "football",
    title: "Online Football Betting",
    field: "football" as const,
    body: [
      "Football is another major category within online sports betting.",
      "Online football betting can involve different competitions, matches, teams and market types. Domestic leagues, international competitions and tournaments can all have different characteristics.",
      "The availability of a particular football market depends on the platform, event and applicable regional conditions.",
      "As with other sports, users should understand the specific market and its conditions before making a selection.",
    ],
  },
];

const live = [
  "Some online platforms may provide markets while a sporting event is taking place. This is commonly known as live sports betting or in-play betting.",
  "During a live event, scores, player performance, time remaining and other developments can change quickly.",
  "This can also affect the markets and odds that are available.",
  "Live information does not make an outcome predictable. Sporting events can change unexpectedly, and users should understand the additional risks involved in live betting.",
];

const mobile = [
  "Some online platforms may provide mobile access, allowing users to view sports-related information through smartphones or tablets.",
  "The availability and functionality of mobile services can depend on the platform, device and location.",
  "Users should also take care when accessing online services through mobile devices. They should use the correct website or application source, avoid unfamiliar downloads and keep passwords and verification information private.",
];

const stakeInfo = [
  "People searching for Stake India online sports betting may be looking for information about how sports-related services fit within the broader platform.",
  "This website provides general information about online sports betting, including markets, odds, sports, live events and relevant considerations.",
  "The availability of any particular service or market can depend on current platform conditions, location and applicable regulations.",
  "For that reason, users should always review the latest information and relevant terms before relying on specific availability.",
];

const guidePoints = [
  "The sporting event",
  "The specific betting market",
  "The odds associated with a selection",
  "Applicable terms and conditions",
  "Legal and age requirements",
  "Location-based availability",
  "Potential financial risks",
];

const legal = [
  "Online sports betting is regulated differently across countries and regions.",
  "Some jurisdictions permit certain forms of online betting, while others restrict or prohibit them. Rules can also change over time.",
  "The fact that an online service can be accessed does not automatically mean that it is legally available in every location.",
  "Users are responsible for understanding the laws and requirements that apply to them, including applicable age and eligibility conditions.",
];

const responsible = [
  "Online sports betting involves financial risk.",
  "There is no guaranteed prediction, guaranteed outcome or guaranteed return. Even someone with extensive knowledge of a particular sport cannot predict every result.",
  "Users should never treat betting as a guaranteed way to earn money or use it to recover financial losses.",
  "A responsible approach means understanding the risks, staying within personal limits and only participating where legally permitted.",
  "If gambling begins to create financial, personal or emotional difficulties, seeking appropriate support can be an important step.",
];

const consider = [
  "Whether the service is legally available in their location",
  "Applicable age and eligibility requirements",
  "Current terms and conditions",
  "Privacy and account-security information",
  "The rules of individual betting markets",
  "The meaning and format of displayed odds",
  "Potential financial risks",
  "The source of any website or application being accessed",
];

const faqs = [
  ["What is online sports betting?", "Online sports betting involves making predictions or wagers on sporting events through an internet-based platform."],
  ["How does online sports betting work?", "Users generally select a sporting event, review the available markets and understand the relevant odds and conditions before making a selection."],
  ["What are sports betting markets?", "Sports betting markets are different sets of possible selections or outcomes associated with a sporting event. Each market can have its own conditions."],
  ["What are sports betting odds?", "Sports betting odds indicate the potential return associated with a selection under the applicable conditions. They do not guarantee an outcome."],
  ["Which sports are available for online betting?", "Availability varies by platform and location. Football, cricket, tennis and basketball are among the sports commonly associated with online betting."],
  ["What is live sports betting?", "Live sports betting, also called in-play betting, involves markets that are available while a sporting event is taking place."],
  ["Is online sports betting legal everywhere?", "No. Laws and regulations differ between countries and regions. Users should check the rules that apply to their location."],
  ["Is online sports betting risk-free?", "No. Online sports betting involves financial risk and can result in financial loss."],
  ["What should I understand before using an online sports betting platform?", "Users should understand the applicable laws, age requirements, market rules, odds, platform terms and financial risks before participating."],
];

const finalThoughts = [
  "Online sports betting combines sporting events with prediction-based markets, but understanding the subject requires more than simply choosing an outcome.",
  "Sports are unpredictable, markets have specific conditions and regulations can differ significantly between locations.",
  "Taking the time to understand online sports betting, checking applicable requirements and recognising the financial risks can help people approach the subject with greater awareness.",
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

function Title({ kicker, children, light = false }: { kicker: string; children: React.ReactNode; light?: boolean }) {
  return (
    <>
      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-[#9cbcff]" : "text-accent"}`}>{kicker}</p>
      <h2
        className={`mt-2 font-display text-4xl font-extrabold uppercase italic leading-[0.95] tracking-[-0.03em] sm:text-5xl ${light ? "text-white" : "text-fg"}`}
      >
        {children}
      </h2>
    </>
  );
}

// simple line icons for the sports grid
function SportIcon({ sport }: { sport: (typeof sportsList)[number] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      {sport === "Football" && (
        <g {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z" />
          <path d="M12 3v4.5M15.5 10l4.6-1.5M14.2 14l2.8 4.5M9.8 14L7 18.5M8.5 10L3.9 8.5" />
        </g>
      )}
      {sport === "Cricket" && (
        <g {...common}>
          <path d="M4.5 19.5l9-9 2 2-9 9z" />
          <path d="M15.5 8.5l3.5-3.5" />
          <circle cx="18" cy="17" r="2.4" />
        </g>
      )}
      {sport === "Tennis" && (
        <g {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M5.6 5.6c3.2 3.4 3.2 9.4 0 12.8M18.4 5.6c-3.2 3.4-3.2 9.4 0 12.8" />
        </g>
      )}
      {sport === "Basketball" && (
        <g {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18M6 5.5c3.2 3.6 3.2 9.4 0 13M18 5.5c-3.2 3.6-3.2 9.4 0 13" />
        </g>
      )}
      {sport === "Other sporting competitions" && (
        <g {...common}>
          <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
          <path d="M8 6H5a3 3 0 0 0 3 3.5M16 6h3a3 3 0 0 1-3 3.5M12 13v4M8.5 20h7M9.5 17h5" />
        </g>
      )}
    </svg>
  );
}

// field diagrams drawn behind the cricket and football cards
function Field({ kind, className = "" }: { kind: "cricket" | "football"; className?: string }) {
  return kind === "cricket" ? (
    <svg viewBox="0 0 400 300" className={className} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <ellipse cx="200" cy="150" rx="185" ry="135" />
      <ellipse cx="200" cy="150" rx="105" ry="78" strokeDasharray="10 10" />
      <rect x="188" y="112" width="24" height="76" />
      <path d="M182 122h36M182 178h36" />
    </svg>
  ) : (
    <svg viewBox="0 0 400 260" className={className} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <rect x="10" y="10" width="380" height="240" />
      <path d="M200 10v240" />
      <circle cx="200" cy="130" r="36" />
      <rect x="10" y="70" width="58" height="120" />
      <rect x="332" y="70" width="58" height="120" />
      <rect x="10" y="102" width="22" height="56" />
      <rect x="368" y="102" width="22" height="56" />
    </svg>
  );
}

export default function OnlineSportsBettingPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/online-sports-betting/" meta={metadata} faqs={faqs} />
      {/* Hero — stadium stripes + tilted pitch */}
      <section className="bg-soft relative overflow-hidden text-white">
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-white/70">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-white/40">/</span>
              <span className="text-white">Online Sports Betting</span>
            </nav>
            <p className="rise mt-5 inline-block -skew-x-12 bg-brand px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white" style={{ animationDelay: "60ms" }}>
              <span className="inline-block skew-x-12">Online Sports Betting on Stake India</span>
            </p>
            <h1
              className="rise mt-5 font-display text-6xl font-extrabold uppercase italic leading-[0.9] tracking-[-0.04em] sm:text-7xl lg:text-8xl"
              style={{ animationDelay: "120ms" }}
            >
              Online Sports Betting
            </h1>
            <h2 className="rise mt-6 font-display text-xl font-bold uppercase tracking-wide text-white" style={{ animationDelay: "180ms" }}>
              Understanding Online Sports Betting
            </h2>
            {understanding.map((p, i) => (
              <p
                key={p}
                className={`rise mt-3 leading-relaxed ${i ? "text-[15px] text-white/75" : "text-[17px] text-white/90"}`}
                style={{ animationDelay: `${220 + i * 50}ms` }}
              >
                {p}
              </p>
            ))}
            <div className="rise m-btns mt-7 flex flex-wrap gap-3" style={{ animationDelay: "380ms" }}>
              <a href="#how-it-works" className="-skew-x-6 bg-brand px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white max-sm:text-xs max-sm:tracking-normal transition hover:brightness-110">
                <span className="inline-block skew-x-6">How it works →</span>
              </a>
              <a href="#legal" className="-skew-x-6 border-2 border-white px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white max-sm:text-xs max-sm:tracking-normal transition hover:bg-white/15">
                <span className="inline-block skew-x-6">Check requirements</span>
              </a>
            </div>
          </div>

          {/* tilted pitch with a running ball */}
          <div className="relative h-[340px] sm:h-[420px] lg:col-span-6" aria-hidden="true">
            <div
              className="absolute inset-x-2 top-10 bottom-10 rounded-xl border-2 border-white/70 bg-[#14306e]/35 shadow-2xl shadow-[#14306e]/50"
              style={{ transform: "perspective(1100px) rotateX(52deg) rotateZ(-8deg)" }}
            >
              <Field kind="football" className="h-full w-full text-white/75" />
              <span className="ball-run absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_6px_14px_rgba(0,0,0,0.45)]" />
            </div>
            <div className="float-y card absolute left-0 top-2 px-4 py-2.5 text-fg shadow-xl">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent">Event</p>
              <p className="text-sm font-semibold">Choose a sporting event</p>
            </div>
            <div className="float-y card absolute right-0 top-1/3 px-4 py-2.5 text-fg shadow-xl" style={{ animationDelay: "-1.6s" }}>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent">Market</p>
              <p className="text-sm font-semibold">Possible outcomes or selections</p>
            </div>
            <div className="float-y card absolute bottom-2 left-1/4 px-4 py-2.5 text-fg shadow-xl" style={{ animationDelay: "-3.2s" }}>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#ff6b7a]">Odds</p>
              <p className="text-sm font-semibold">Never a guarantee of an outcome</p>
            </div>
          </div>
        </div>
      </section>

      {/* What is it */}
      <section id="what-is" className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12 lg:items-center">
        <div data-reveal="zoom" className="lg:col-span-7">
          <Title kicker="The basics">What Is Online Sports Betting?</Title>
          <Paras items={whatIs} className="mt-5 text-[16px] text-ink" />
        </div>
        <div data-reveal="zoom" className="lg:col-span-5">
          <div className="-skew-y-2 rounded-2xl bg-navy p-8 text-white shadow-2xl shadow-navy/20">
            <div className="skew-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ff6b7a]">Important</p>
              <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-[-0.02em]">
                An important point to understand is that no selection guarantees a particular result. Sporting events are unpredictable, and every form of betting involves risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works — step strip */}
      <section id="how-it-works" className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="zoom" className="max-w-3xl">
            <Title kicker="Step by step">How Online Sports Betting Works</Title>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">
              The exact experience can differ between platforms, but the basic concept is relatively straightforward.
            </p>
          </div>
          <ol className="m-scroll mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([label, text], i) => (
              <li key={label} data-reveal="zoom" className="relative rounded-xl border-t-4 border-brand bg-panel p-6 shadow-sm">
                <span aria-hidden="true" className="font-display text-5xl font-extrabold italic leading-none tracking-[-0.05em] text-accent/15">{two(i)}</span>
                <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.18em] text-accent">{label}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-fg">{text}</p>
                {i < steps.length - 1 && (
                  <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-brand text-xs font-bold text-white lg:grid">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Markets + odds */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
        <article id="markets" data-reveal="zoom" className="rounded-2xl border border-line p-7 sm:p-9">
          <Title kicker="Selections & outcomes">Online Sports Betting Markets</Title>
          <Paras items={markets.slice(0, 3)} className="mt-5 text-[16px] text-ink" />
          <p className="mt-5 border-l-4 border-brand pl-4 font-semibold text-fg">{markets[3]}</p>
        </article>
        <article id="odds" data-reveal="zoom" className="relative overflow-hidden rounded-2xl bg-navy p-7 text-white sm:p-9">
          <span className="pointer-events-none absolute -right-6 -top-10 font-display text-[11rem] font-extrabold italic leading-none text-white/[0.05]">
            %
          </span>
          <div className="relative">
            <Title kicker="Potential returns" light>
              Understanding Sports Betting Odds
            </Title>
            <Paras items={odds.slice(0, 4)} className="mt-5 text-[16px] text-white/75" />
            <p className="mt-5 border-l-4 border-[#6a9fff] pl-4 font-semibold text-white">{odds[4]}</p>
          </div>
        </article>
      </section>

      {/* Sports */}
      <section id="sports" className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="zoom" className="grid gap-4 lg:grid-cols-2 lg:items-end">
            <div>
              <Title kicker="What's covered">Sports Available for Online Betting</Title>
            </div>
            <p className="text-[17px] leading-relaxed text-ink">The range of sports available can vary by platform, event and location.</p>
          </div>
          <p data-reveal="zoom" className="mt-6 font-semibold text-fg">
            Commonly searched sports can include:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-5">
            {sportsList.map((s, i) => (
              <div
                key={s}
                data-reveal="zoom"
                className={`group flex flex-col items-start gap-6 rounded-xl p-5 transition hover:-translate-y-1 ${
                  i === 1 ? "bg-brand text-white" : "bg-panel text-fg hover:text-accent"
                } ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
              >
                <SportIcon sport={s} />
                <p className="font-display text-lg font-extrabold uppercase italic leading-tight tracking-[-0.02em]">{s}</p>
              </div>
            ))}
          </div>
          <div data-reveal="zoom" className="mt-6 grid gap-4 text-[15px] leading-relaxed text-ink md:grid-cols-2">
            <p>Within each sport, availability can also vary. Not every competition, match or market will necessarily be available at every time.</p>
            <p>
              Users should check the current information associated with a particular event rather than assuming that all sports or competitions have the same options.
            </p>
          </div>
        </div>
      </section>

      {/* Cricket + football */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
        {fields.map((f, i) => (
          <article
            key={f.id}
            id={f.id}
            data-reveal="zoom"
            className={`relative overflow-hidden rounded-2xl p-7 sm:p-9 ${i ? "bg-navy text-white" : "border border-line bg-panel"}`}
          >
            <Field kind={f.field} className={`pointer-events-none absolute -right-10 -top-6 w-[22rem] ${i ? "text-white/10" : "text-accent/10"}`} />
            <div className="relative">
              <Title kicker={f.field === "cricket" ? "Test · ODI · T20" : "Leagues · Internationals · Tournaments"} light={i === 1}>
                {f.title}
              </Title>
              <Paras items={f.body} className={`mt-5 text-[16px] ${i ? "text-white/75" : "text-ink"}`} />
            </div>
          </article>
        ))}
      </section>

      {/* Live */}
      <section id="live" className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12 lg:items-center">
          <div data-reveal="zoom" className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded bg-[#d81f36] px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em]">
              <span className="live-dot h-2 w-2 rounded-full bg-white" />
              Live
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase italic leading-[0.95] tracking-[-0.03em] sm:text-5xl">
              Live Sports Betting
            </h2>
            <Paras items={live} className="mt-5 text-[16px] text-white/75" />
          </div>
          <div data-reveal="zoom" className="lg:col-span-5" aria-hidden="true">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">Event in progress</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="progress-run h-full rounded-full bg-brand" />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                {["Scores", "Player performance", "Time remaining"].map((x) => (
                  <div key={x} className="rounded-lg bg-white/[0.06] px-2 py-3 text-xs font-semibold text-white/80">
                    {x}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/50">Developments during a live event can change quickly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile */}
      <section id="mobile" className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="zoom" className="flex justify-center lg:col-span-4" aria-hidden="true">
          <div className="w-56 -rotate-6 rounded-[2.2rem] border-[10px] border-navy bg-panel p-4 shadow-2xl shadow-navy/25">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-navy/80" />
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display text-sm font-extrabold uppercase italic text-fg">Sports</span>
              <span className="rounded bg-[#d81f36] px-1.5 py-0.5 text-[9px] font-bold text-white">LIVE</span>
            </div>
            {[0, 1, 2, 3, 4].map((r) => (
              <div key={r} className="mt-3 flex items-center gap-2 rounded-lg bg-soft p-2.5">
                <span className="h-6 w-6 shrink-0 rounded-full bg-brand/20" />
                <span className="flex-1 space-y-1.5">
                  <span className="block h-1.5 w-4/5 rounded bg-navy/25" />
                  <span className="block h-1.5 w-1/2 rounded bg-navy/15" />
                </span>
                <span className="h-5 w-8 rounded bg-brand/25" />
              </div>
            ))}
          </div>
        </div>
        <div data-reveal="zoom" className="lg:col-span-8">
          <Title kicker="Phones & tablets">Online Sports Betting on Mobile Devices</Title>
          <Paras items={mobile.slice(0, 2)} className="mt-5 text-[16px] text-ink" />
          <p className="mt-4 rounded-xl bg-soft p-5 text-[15px] font-medium leading-relaxed text-fg">{mobile[2]}</p>
        </div>
      </section>

      {/* Stake India info + guide */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
          <article data-reveal="zoom" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Title kicker="Stake India">Stake India Online Sports Betting Information</Title>
            <Paras items={stakeInfo} className="mt-5 text-[16px] text-ink" />
          </article>
          <article data-reveal="zoom" className="rounded-2xl bg-panel p-7 sm:p-9">
            <Title kicker="Guide">Stake India Sports Betting Guide</Title>
            <p className="mt-5 leading-relaxed text-ink">
              A useful Stake India sports betting guide should do more than list sports or markets. It should help explain what those terms mean and what users should consider before making a decision.
            </p>
            <p className="mt-4 font-semibold text-fg">This includes understanding:</p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {guidePoints.map((g, i) => (
                <li key={g} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5 text-sm font-semibold text-fg">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded bg-brand text-[11px] font-extrabold text-white">{i + 1}</span>
                  {g}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[15px] leading-relaxed text-ink">Understanding these points can help users approach the subject with greater awareness.</p>
          </article>
        </div>
      </section>

      {/* Legal + responsible */}
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 lg:grid-cols-2">
        <article id="legal" data-reveal="zoom" className="rounded-2xl border-2 border-brand/30 p-7 sm:p-9">
          <Title kicker="Know the rules">Legal Requirements and Availability</Title>
          <Paras items={legal} className="mt-5 text-[16px] text-ink" />
        </article>
        <article id="responsible" data-reveal="zoom" className="rounded-2xl border-2 border-[#c8102e]/30 bg-[#c8102e]/10 p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <span className="rounded bg-[#c8102e] px-2 py-0.5 text-xs font-bold text-white">18+</span>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff6b7a]">Play safe</p>
          </div>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase italic leading-[0.95] tracking-[-0.03em] text-fg sm:text-5xl">
            Responsible Online Sports Betting
          </h2>
          <Paras items={responsible} className="mt-5 text-[16px] text-fg/80" />
        </article>
      </section>

      {/* What to consider */}
      <section id="consider" className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="zoom" className="lg:col-span-4">
            <Title kicker="Checklist">What to Consider Before Using an Online Sports Betting Platform</Title>
            <p className="mt-5 font-semibold text-fg">Before using an online sports betting service, users should consider:</p>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {consider.map((c) => (
                <li key={c} data-reveal="zoom" className="card flex items-start gap-3 p-4 text-[15px] font-medium text-fg">
                  <Check />
                  {c}
                </li>
              ))}
            </ul>
            <p data-reveal="zoom" className="mt-4 rounded-r-md border-l-4 border-[#c8102e] bg-panel px-5 py-4 text-[15px] font-medium text-fg">
              Users should also avoid sharing passwords, verification codes or other sensitive information with unknown individuals.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ — open answer cards */}
      <section id="faq" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="zoom">
          <Title kicker="FAQ">Frequently Asked Questions</Title>
        </div>
        <div className="m-scroll mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {faqs.map(([q, a], i) => (
            <div key={q} data-reveal="zoom" className="card card-hover p-6">
              <span className="font-display text-sm font-extrabold italic text-accent">Q{two(i)}</span>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-fg">{q}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final thoughts */}
      <section className="bg-soft">
        <div data-reveal="zoom" className="mx-auto max-w-4xl px-6 py-12 text-center">
          <Title kicker="Wrap-up">Final Thoughts</Title>
          <Paras items={finalThoughts} className="mt-5 text-[16px] text-ink" />
          <p className="mx-auto mt-6 max-w-2xl -skew-x-6 bg-navy px-6 py-4 font-display text-xl font-bold text-white">
            <span className="inline-block skew-x-6">
              There are no guaranteed outcomes in sports betting, so understanding the risks should always come before participation.
            </span>
          </p>
        </div>
      </section>

      {/* Explore */}
      <section className="bg-soft text-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="zoom" className="max-w-3xl">
            <h2 className="font-display text-4xl font-extrabold uppercase italic leading-[0.95] tracking-[-0.03em] sm:text-5xl">
              Explore Online Sports Betting Information
            </h2>
            <p className="mt-4 text-lg font-semibold">Want to understand online sports betting in more detail?</p>
            <p className="mt-2 leading-relaxed text-white">
              Explore our related guides to learn more about sports betting markets, odds, live sports betting, cricket and football betting, along with the requirements and risks that can apply.
            </p>
          </div>
          <div data-reveal="zoom" className="m-btns mt-6 flex flex-wrap gap-3">
            <Link href="/#sports" className="-skew-x-6 bg-brand px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white max-sm:text-xs max-sm:tracking-normal transition hover:brightness-110">
              <span className="inline-block skew-x-6">Explore Sports Betting Guide →</span>
            </Link>
            <a href="#legal" className="-skew-x-6 border-2 border-white px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white max-sm:text-xs max-sm:tracking-normal transition hover:bg-white/15">
              <span className="inline-block skew-x-6">Check Betting Requirements →</span>
            </a>
          </div>
          <p data-reveal="zoom" className="mt-6 text-sm text-white/80">
            Take the time to understand the relevant information, applicable laws and potential financial risks before making any decision.
          </p>
        </div>
      </section>
    </main>
  );
}
