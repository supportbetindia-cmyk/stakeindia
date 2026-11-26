import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "../site-chrome";
import RouletteWheel from "./roulette-wheel";
import Toc from "./toc";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "Stake India Casino – Online Games, Features & Platform Guide",
  description:
    "Explore online casino games on Stake India, discover available game categories, learn about platform features and find useful information about its casino offerings.",
  alternates: { canonical: "/online-casino/" },
};

type Term = { name: string; text: string };

const intro = [
  "Online casino refers to digital platforms that feature casino-style games through websites and mobile interfaces. These games may include slots, roulette, blackjack, baccarat, poker and live dealer formats, each with its own rules and playing format.",
  "Understanding online casino games involves learning how they work, how their outcomes are determined and what their rules mean. This guide covers popular casino game categories, live dealer formats, mobile access, platform information and important considerations for readers researching Stake-related casino content.",
];

const onStake = [
  "People searching for Stake online casino information may want to understand casino game categories, platform terminology and the features associated with digital gaming services.",
  "Stake is a brand associated with online gaming. However, details about a particular service, including available games, supported devices, account requirements and payment features, should be verified through current official documentation.",
  "When researching a casino-related platform, it is important to distinguish general information about casino games from verified details about the service itself. The applicable legal requirements should also be considered separately, as a brand's international presence does not automatically establish its authorisation in every country.",
];

const games: (Term & { id: string; glyph: string; tone: string })[] = [
  {
    id: "slot-games",
    glyph: "7",
    tone: "bg-brand text-white",
    name: "Slot games",
    text: "Slot games use reels containing symbols that appear in different combinations. Depending on the game's design, matching symbols on designated paylines or meeting other specified conditions may determine a result. Some games include features such as wild symbols, scatter symbols, bonus rounds and free spins. The rules explain which combinations count and how the game's features work. Reels, paylines, symbols and bonus mechanics can differ considerably between slot games.",
  },
  {
    id: "roulette",
    glyph: "0",
    tone: "bg-[#c8102e] text-white",
    name: "Roulette",
    text: "Roulette is a wheel-based game in which a ball lands in one of the numbered pockets on a spinning wheel. The wheel layout depends on the variant, with European roulette typically using one zero and American roulette typically using a zero and a double zero. The game's rules define the available outcome categories, including individual numbers, colours and number ranges. Different selections have different probabilities and payout rules.",
  },
  {
    id: "blackjack",
    glyph: "21",
    tone: "bg-navy text-white",
    name: "Blackjack",
    text: "Blackjack is a card game in which the player and dealer each receive cards. The objective is generally to achieve a hand value closer to 21 than the dealer without exceeding 21. Number cards usually count at face value, face cards count as ten, and an ace can count as one or eleven. Players may have options such as hitting, standing, splitting or doubling, depending on the cards and the rules of the particular version.",
  },
  {
    id: "baccarat",
    glyph: "9",
    tone: "bg-[#1d4ed8] text-white",
    name: "Baccarat",
    text: "Baccarat compares two hands, commonly called Player and Banker. The aim is to identify which hand will finish with a value closer to nine, or whether both hands will have the same value. Cards from two through nine generally retain their face values, tens and face cards count as zero, and aces count as one. Only the final digit of a total above nine is used. The dealing rules determine whether additional cards are required.",
  },
  {
    id: "poker",
    glyph: "A♠",
    tone: "bg-[#c8102e] text-white",
    name: "Poker",
    text: "Poker is a family of card games with different formats, including Texas Hold'em and Omaha. In Texas Hold'em, players receive private cards and use them with shared community cards to form the best five-card hand. Common hand rankings include a pair, two pair, three of a kind, a straight, a flush, a full house, four of a kind, a straight flush and a royal flush. The exact rules, betting rounds and hand rankings depend on the poker variant. Unlike many casino games, poker formats may involve players competing against one another rather than simply comparing a hand with a dealer's hand.",
  },
  {
    id: "live-dealer-games",
    glyph: "LIVE",
    tone: "bg-navy text-white",
    name: "Live dealer games",
    text: "Live dealer games present a physical game through a live video stream, usually featuring a human dealer. Examples include live roulette, live blackjack and live baccarat. The dealer manages the physical game, while the digital interface displays relevant information such as cards, wheel results and the current round. Although the streamed presentation differs from an automated game, the underlying rules still depend on the specific game and its variant.",
  },
];

const liveCasino = [
  "Live casino refers to casino-style games presented through a live video stream. A human dealer typically manages the physical game, while a digital interface displays the game and related information.",
  "Live dealer formats can include roulette, blackjack and baccarat. In live roulette, the dealer spins a physical wheel and the ball determines the result. In live blackjack, the dealer manages the cards and follows the rules for dealing and playing the round. In live baccarat, the dealer handles the cards while the game's scoring and dealing rules determine the outcome.",
  "The digital interface allows viewers to follow the game as it happens. Depending on the format, it may display the cards, wheel, game history and other round information. These features explain how the game is presented, but they do not change its core rules.",
  "When researching live casino games, readers should understand how each game progresses, how its outcomes are determined and what its published rules explain. A live stream alone does not establish a platform's reliability, fairness or legal status.",
];

const liveFormats: Term[] = [
  {
    name: "Live roulette",
    text: "A dealer spins a physical roulette wheel and releases the ball. The round ends when the ball settles into a numbered pocket. The result is determined by the wheel and ball, while the interface displays the corresponding number and outcome categories.",
  },
  {
    name: "Live blackjack",
    text: "A dealer handles the cards and manages the round according to the table's rules. The interface shows the player's hand and the dealer's hand, allowing the stages of the game to be followed. The outcome depends on the hand values, the dealer's final hand and the rules governing actions such as hitting, standing and splitting.",
  },
  {
    name: "Live baccarat",
    text: "A dealer handles and reveals the cards for the Player and Banker hands. The card values are calculated according to baccarat's scoring system, and the final values determine whether Player, Banker or Tie is the result. The dealing rules specify whether either hand receives an additional card.",
  },
];

type Chapter = {
  id: string;
  glyph: string;
  title: string;
  before: string[];
  termsLead: string;
  terms: Term[];
  termStyle: "glossary" | "tiles";
  after: string[];
  liveTitle: string;
  live: string[];
};

const chapters: Chapter[] = [
  {
    id: "online-roulette",
    glyph: "0",
    title: "Online Roulette",
    before: [
      "Online roulette is a digital version of a wheel-based game. The result depends on the number where the ball lands, while the available outcome categories depend on the roulette variant.",
      "A roulette round generally begins with the game displaying its wheel and betting layout. The available selections may include a single number, a group of numbers, a colour or a range. Once the betting period ends, the wheel spins and the ball lands in a numbered pocket. The result is then compared with the selections defined by the game's rules.",
      "European roulette typically uses a single zero, while American roulette typically includes both a zero and a double zero. This difference affects the probabilities associated with several outcomes.",
    ],
    termsLead: "Common roulette terms include:",
    terms: [
      { name: "Inside bets", text: "Selections involving individual numbers or small groups of numbers. These include straight-up bets on one number and other selections covering small combinations of numbers." },
      { name: "Outside bets", text: "Selections covering broader categories, such as colours or number ranges. Examples include red or black, odd or even, and low or high numbers, subject to the game's rules." },
      { name: "Red or black", text: "Colour-based outcomes determined by the numbered pocket where the ball lands. Zero is generally treated separately rather than as red or black." },
      { name: "Odd or even", text: "Number-based outcomes in which zero is treated according to the rules. A zero result generally does not count as either odd or even." },
    ],
    termStyle: "glossary",
    after: [
      "Roulette selections have different probabilities because they cover different numbers of possible outcomes. A selection covering one number has a different probability from a selection covering a larger group. Payouts are defined by the game's rules and do not guarantee that a particular outcome will occur.",
      "Understanding the wheel layout and its rules is essential to interpreting roulette probabilities correctly.",
    ],
    liveTitle: "Live Roulette",
    live: [
      "Live roulette presents a dealer-operated wheel through a video stream. The interface may display the wheel, numbered layout, round status and previous results.",
      "A typical live roulette round follows the same basic sequence as standard roulette: the game displays the available selections, the dealer spins the wheel, the ball moves around the wheel and eventually settles into a numbered pocket. The result is then displayed in the digital interface.",
      "The physical wheel determines the outcome, while the digital interface displays game information. Previous results show what happened in earlier rounds but do not reliably predict the next independent spin.",
      "Live roulette may also include a history panel showing recent results. This panel records earlier rounds; it does not change the probabilities associated with the wheel's numbered pockets. The rules and wheel variant determine how each result is interpreted.",
      "The wheel variant and its published rules should be checked when comparing different live roulette formats.",
    ],
  },
  {
    id: "online-blackjack",
    glyph: "21",
    title: "Online Blackjack",
    before: [
      "Online blackjack is a card game based on comparing a hand with the dealer's hand. Number cards generally count at face value, face cards count as ten, and an ace usually counts as one or eleven, depending on which value is more favourable.",
      "A round generally begins with the player and dealer receiving their opening cards. The player then makes decisions according to the available options and the game's rules. Taking another card is known as hitting, while keeping the current hand is called standing. The dealer follows the version's dealing rules, and the final hands are compared to determine the outcome.",
    ],
    termsLead: "Common blackjack terms include:",
    terms: [
      { name: "Hit", text: "Take another card to increase the hand's total. The player must consider whether the additional card could cause the hand to exceed 21." },
      { name: "Stand", text: "Keep the current hand without taking another card. The round then progresses according to the dealer's turn and the game's rules." },
      { name: "Bust", text: "Exceed a total of 21. A busted hand generally loses under the standard rules, regardless of the dealer's eventual total." },
      { name: "Blackjack", text: "An opening hand consisting of an ace and a ten-value card, subject to the game's rules. Its settlement may differ from that of an ordinary hand with the same total." },
      { name: "Split", text: "Divide an eligible opening pair into separate hands where the rules allow it. The conditions for splitting and any subsequent decisions depend on the particular version." },
      { name: "Double down", text: "Increase the original amount under the game's conditions in exchange for a further card. Whether this option is available depends on the rules." },
    ],
    termStyle: "glossary",
    after: [
      "Blackjack also involves comparing hand totals. A total of 21 made with more than two cards is not necessarily treated the same as an opening blackjack. The dealer's required actions, including when to draw or stand, are determined by the game's rules.",
      "Blackjack rules can differ regarding dealer actions, splitting, doubling and payouts. These variations affect the game's mathematical properties, so the rules for a particular version matter.",
    ],
    liveTitle: "Live Blackjack",
    live: [
      "Live blackjack uses a streamed table environment in which a dealer handles the cards. The interface displays the cards and the stages of the round.",
      "At the beginning of a round, the dealer distributes the opening cards according to the table's rules. The player then follows the available options, such as hitting or standing, where permitted. Once the player's decisions are complete, the dealer plays the hand according to the required procedure. The hands are then compared, and the outcome is settled under the rules of that version.",
      "The game's rules determine when the dealer must draw, which player decisions are available and how special hands are settled. These details can vary between versions.",
      "The live format allows viewers to see the physical dealing process, while the digital interface presents the current cards and round information. However, the presence of a live dealer does not mean every blackjack table follows identical rules.",
      "When reviewing live blackjack information, distinguish the general rules of blackjack from platform-specific table conditions. Details about table limits, availability and service features should be verified through official documentation.",
    ],
  },
  {
    id: "online-baccarat",
    glyph: "9",
    title: "Online Baccarat",
    before: [
      "Online baccarat is a card game that compares two hands, commonly called Player and Banker. The objective is to determine which hand finishes with a value closer to nine, or whether both hands have the same value.",
      "A baccarat round begins with cards dealt to the Player and Banker hands. Each card has a defined value: cards from two through nine generally count at face value, tens and face cards count as zero, and aces count as one. If a hand's total exceeds nine, only the final digit is used. For example, a total of 15 has a baccarat value of five.",
      "The game's dealing rules determine whether either hand receives an additional card. Players do not normally make the same sequence of card-by-card decisions found in blackjack; the dealing procedure is governed by the rules of the baccarat variant.",
    ],
    termsLead: "The main outcome categories are:",
    terms: [
      { name: "Player", text: "The Player hand finishes with a value closer to nine than the Banker hand." },
      { name: "Banker", text: "The Banker hand finishes with a value closer to nine than the Player hand." },
      { name: "Tie", text: "Both hands finish with the same value." },
    ],
    termStyle: "tiles",
    after: [
      "The result is determined by comparing the final hand values, not by comparing which hand has the larger raw total. A hand with a final baccarat value of eight is closer to nine than a hand with a value of six.",
      "The game's dealing rules determine how each round progresses. Payout conditions may differ between versions, so the specific rules should always be consulted.",
    ],
    liveTitle: "Live Baccarat",
    live: [
      "Live baccarat presents the card game through a streamed dealer-operated table. The dealer handles the cards, while the interface displays the hands and round results.",
      "A typical round begins with cards dealt to the Player and Banker hands. The cards are valued according to baccarat's scoring system, and the dealer follows the game's rules to determine whether either hand requires an additional card. Once the final hands are established, their values are compared to determine the result.",
      "The game follows baccarat's scoring system, in which the final digit of a hand's total determines its value. For example, a total of 17 counts as seven, while a total of nine remains nine. The dealing rules establish whether additional cards are required.",
      "The live presentation allows viewers to follow the physical dealing process, while the interface communicates the cards and outcome. It does not change baccarat's underlying scoring system.",
      "The live presentation does not change the core scoring system, but the available version, table conditions and published terms may differ. These details should be verified for the specific service being researched.",
    ],
  },
];

const mobile = [
  "Casino-related services may be presented through a mobile-friendly website or a dedicated application. A mobile website runs through a browser, while an app is installed on a compatible device.",
  "Availability, supported operating systems and account features depend on the specific service. These details should be verified through current official documentation.",
  "When researching a mobile application, check its source, review its permissions and privacy policy, and avoid unofficial download pages. Technical compatibility does not establish that a service is authorised or legally permitted in a particular jurisdiction.",
];

const casinoOnline = [
  'The phrase "casino online" is another way users refer to casino-style games and services delivered through the internet. It may appear in searches about game formats, digital interfaces, mobile access and casino terminology.',
  'Although the phrase is similar to "online casino," it does not describe a separate category of games. The relevant differences are the rules of each game, how its outcomes are determined and the terms associated with a particular service.',
  "When researching casino online information, look for clear game rules and reliable documentation. Promotional descriptions alone do not establish fairness, security or legal authorisation.",
];

const evaluate: Term[] = [
  { name: "Understand the game rules.", text: "Check how a round progresses, how results are determined and how outcomes are settled. Rules can differ between versions of the same game." },
  { name: "Learn the terminology.", text: "Terms such as odds, payout, house edge and random-number generation describe different aspects of a game. Understanding them helps prevent misleading interpretations." },
  { name: "Verify platform claims.", text: "Details about games, supported devices, account requirements, payments and customer support should be checked against current official documentation." },
  { name: "Review privacy and service terms.", text: "Understand how personal information is handled and what conditions apply to the service. Published terms alone do not prove legal compliance." },
  { name: "Check local laws.", text: "Online gaming rules vary by jurisdiction and may change over time. Consult relevant official sources before drawing conclusions about a particular activity or platform." },
  { name: "Recognise financial risks.", text: "Money-based gaming can result in losses. No strategy or previous pattern can guarantee a future result." },
];

const stakeInfo = [
  "Stake-related casino searches may reflect an interest in the brand, its terminology or the types of games associated with online casino platforms. However, a search phrase alone does not confirm which services are available to a particular user or whether a specific service is authorised in their location.",
  "For accurate brand-related information, verify the domain and source of any claims. Check current official documentation before relying on details about game availability, mobile access, account requirements, payments or customer support.",
  "Information published for one country may not apply to another. The legal framework should therefore be assessed separately from brand recognition, website accessibility or third-party descriptions.",
];

const rulesChecks = [
  "Read the rules for the specific game or format.",
  "Check current terms and privacy information.",
  "Verify claims about account requirements and service availability.",
  "Review official guidance on the laws applicable to their location.",
  "Avoid treating website access as proof of legal authorisation.",
];

const responsible = [
  "Casino-style games involving money can carry financial risks. Outcomes are uncertain, and no strategy can eliminate the possibility of losing money.",
  "Understanding game rules and probabilities can provide useful context, but it does not make money-based gaming financially safe or establish that participation is lawful.",
  "Gaming should not be treated as a guaranteed source of income or a way to recover previous losses. If gaming begins to affect finances or daily life, stepping away and seeking appropriate support may be helpful.",
  "Responsible decisions also require understanding the laws that apply to the activity and location.",
];

const faqs = [
  ["What is an online casino?", "An online casino is a term for a digital platform associated with casino-style games. These may include slots, roulette, blackjack, baccarat and live dealer formats, each with its own rules and outcome mechanisms."],
  ["Which games are commonly associated with online casinos?", "Common categories include slot games, wheel-based games such as roulette, card games such as blackjack and baccarat, poker variants and live dealer formats. Rules differ by game and version."],
  ["How do online casino games determine results?", "Digital games may use random-number generation, while live dealer games present a physical game through a video stream. The method depends on the specific game and its published rules."],
  ["What is the difference between online casino and live casino games?", "Digital casino games may operate entirely through a software interface. Live casino games typically show a human dealer operating a physical game through a live video stream."],
  ["How do roulette, blackjack and baccarat differ?", "Roulette is based on a numbered wheel, blackjack compares hand values against a dealer's hand, and baccarat compares the final values of two hands. Their scoring systems and rules are different."],
  ["What should readers check before trusting an online casino website?", "Check the website's authenticity, official documentation, privacy policy, service terms and claims about its features. Also consider the applicable laws in your location."],
  ["Is a casino app different from a casino website?", "An app is accessed through an installed application, while a website runs in a browser. The access method does not establish the legal status of a service."],
  ["What do online casino odds and payouts mean?", "Odds describe the likelihood or pricing of an outcome, depending on the context. Payout terms explain how results are settled under a game's rules. Neither guarantees a particular result."],
  ["Can casino games guarantee a win?", "No. Outcomes are not guaranteed, and previous results do not reliably predict future independent outcomes. Money-based gaming can involve financial losses."],
  ["How can readers verify Stake-related information?", "Check the source and domain, and consult current official documentation for claims about services or features. Do not treat a brand name or accessible webpage as proof of availability or legal authorisation in a particular country."],
];

const toc: [string, string][] = [
  ["Online casino on Stake", "stake"],
  ["Casino games", "casino-games"],
  ["Live casino", "live-casino"],
  ["Online roulette", "online-roulette"],
  ["Online blackjack", "online-blackjack"],
  ["Online baccarat", "online-baccarat"],
  ["App & mobile access", "mobile"],
  ["Casino online", "casino-online"],
  ["Evaluating information", "evaluate"],
  ["Stake casino information", "stake-info"],
  ["Rules & requirements", "rules"],
  ["Responsible gaming", "responsible"],
  ["FAQ", "faq"],
  ["Final thoughts", "final"],
];

const heroTiles: [string, string, string][] = [
  ["7", "Slots", "#slot-games"],
  ["0", "Roulette", "#online-roulette"],
  ["21", "Blackjack", "#online-blackjack"],
  ["9", "Baccarat", "#online-baccarat"],
  ["A♠", "Poker", "#poker"],
  ["LIVE", "Live dealer", "#live-casino"],
];

const two = (i: number) => String(i + 1).padStart(2, "0");

function Heading({ no, children }: { no: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-display text-sm font-extrabold text-accent">{no}</span>
      <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-fg sm:text-4xl">{children}</h2>
    </div>
  );
}

function Paras({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-4 text-[16px] leading-[1.75] text-ink ${className}`}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Note({ children, tone = "info" }: { children: React.ReactNode; tone?: "info" | "warn" }) {
  const styles = tone === "warn" ? "border-[#c8102e] bg-[#c8102e]/10" : "border-brand bg-brand/10";
  return <div className={`rounded-r-md border-l-4 px-5 py-4 text-[15px] font-medium leading-relaxed text-fg ${styles}`}>{children}</div>;
}

export default function OnlineCasinoPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/online-casino/" meta={metadata} faqs={faqs} />
      {/* Hero — dark, with a spinning roulette wheel */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-brand/25 blur-[140px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 pb-8 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-white/60">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-white/30">/</span>
              <span className="text-white">Online Casino</span>
            </nav>
            <p
              className="rise mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cbcff]"
              style={{ animationDelay: "60ms" }}
            >
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#6a9fff]" />
              Casino Guide
            </p>
            <h1
              className="rise mt-5 font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              Online Casino on <span className="text-[#6a9fff]">Stake India</span>
            </h1>
            {intro.map((p, i) => (
              <p
                key={p}
                className={`rise mt-4 leading-relaxed ${i ? "text-[15px] text-white/60" : "text-[17px] text-white/80"}`}
                style={{ animationDelay: `${180 + i * 60}ms` }}
              >
                {p}
              </p>
            ))}
            <div className="rise m-btns mt-7 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
              <a href="#casino-games" className="rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110">
                Explore casino games →
              </a>
              <a href="#rules" className="rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60">
                Rules &amp; requirements
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[440px] lg:col-span-5">
            <div className="relative h-full w-full" style={{ transform: "perspective(1000px) rotateX(14deg)" }}>
              <RouletteWheel />
            </div>
          </div>
        </div>

        {/* game tiles */}
        <div className="relative mx-auto max-w-7xl px-6 pb-10">
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-6">
            {heroTiles.map(([glyph, label, href]) => (
              <a key={href} href={href} className="group flex items-center gap-3 bg-navy px-4 py-4 transition hover:bg-[#111c30]">
                <span className="grid h-10 min-w-10 place-items-center rounded-md bg-white/10 px-1.5 font-display text-sm font-extrabold text-[#6a9fff] transition group-hover:bg-brand group-hover:text-white">
                  {glyph}
                </span>
                <span className="text-sm font-semibold text-white group-hover:text-white">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Guide body — sticky contents + article */}
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Toc items={toc} />
          </div>
        </aside>

        <article className="min-w-0 space-y-14">
          {/* Online casino on Stake */}
          <section id="stake" data-reveal="up">
            <Heading no="01">Online Casino on Stake</Heading>
            <Paras items={onStake.slice(0, 2)} className="mt-5" />
            <div className="mt-5">
              <Note>{onStake[2]}</Note>
            </div>
          </section>

          {/* Casino games */}
          <section id="casino-games">
            <div data-reveal="up">
              <Heading no="02">Explore Online Casino Games</Heading>
              <Paras
                items={["Online casino games come in several formats, from automated digital games to card games and live dealer tables. Understanding their differences helps readers learn the terminology and rules associated with each format."]}
                className="mt-5"
              />
              <h3 className="mt-8 font-display text-2xl font-extrabold tracking-[-0.02em] text-fg">Casino Games</h3>
              <Paras
                items={["Casino games include a variety of digital formats, each with its own rules, objectives and outcome mechanisms. Understanding the basic gameplay of each category makes it easier to distinguish between different casino games."]}
                className="mt-3"
              />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {games.map((g) => (
                <div key={g.id} id={g.id} data-reveal="up" className="card card-hover flex gap-4 p-5">
                  <span className={`grid h-12 min-w-12 shrink-0 place-items-center rounded-lg px-2 font-display text-base font-extrabold ${g.tone}`}>
                    {g.glyph}
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold text-fg">{g.name}</h4>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink">{g.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div data-reveal="up" className="mt-5">
              <Note>
                The rules, payout conditions and availability of individual games can vary. The published rules for a specific game provide the most reliable explanation of how it works.
              </Note>
            </div>
          </section>

          {/* Live casino */}
          <section id="live-casino">
            <div data-reveal="up">
              <Heading no="03">Live Casino</Heading>
              <Paras items={liveCasino} className="mt-5" />
            </div>
            <div data-reveal="up" className="mt-8 rounded-2xl bg-navy p-6 text-white sm:p-8">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cbcff]">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#d81f36]" />
                Live
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em]">Live Casino Games</h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Live casino games combine a streamed table environment with a digital interface. The experience depends on the specific game and its rules.
              </p>
              <p className="mt-4 text-sm font-semibold text-white">Common formats include:</p>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {liveFormats.map((f) => (
                  <div key={f.name} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="font-display text-lg font-bold">{f.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{f.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/60">
                Game procedures and table conditions may differ between versions. Readers should refer to the published rules for the specific game rather than assuming every live table works in the same way.
              </p>
            </div>
          </section>

          {/* Game chapters: roulette, blackjack, baccarat — online vs live */}
          {chapters.map((c, ci) => (
            <section key={c.id} id={c.id}>
              <div data-reveal="up" className="flex items-center gap-5">
                <span className="grid h-16 min-w-16 place-items-center rounded-2xl bg-brand px-3 font-display text-2xl font-extrabold text-white shadow-lg shadow-brand/30">
                  {c.glyph}
                </span>
                <Heading no={two(ci + 3)}>{c.title}</Heading>
              </div>
              <Paras items={c.before} className="mt-6" />

              <div data-reveal="up" className="mt-6">
                <p className="font-semibold text-fg">{c.termsLead}</p>
                {c.termStyle === "glossary" ? (
                  <dl className="mt-3 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                    {c.terms.map((t) => (
                      <div key={t.name} className="bg-panel p-5">
                        <dt className="inline-block rounded bg-brand/10 px-2 py-0.5 font-display text-sm font-extrabold text-accent">{t.name}</dt>
                        <dd className="mt-2 text-[15px] leading-relaxed text-ink">{t.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {c.terms.map((t, i) => (
                      <div key={t.name} className={`rounded-xl p-5 ${["bg-brand text-white", "bg-[#c8102e] text-white", "bg-navy text-white"][i]}`}>
                        <p className="font-display text-2xl font-extrabold">{t.name}</p>
                        <p className="mt-2 text-sm leading-relaxed text-white">{t.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Paras items={c.after} className="mt-6" />

              <div data-reveal="up" className="mt-8 overflow-hidden rounded-2xl border border-line">
                <div className="flex items-center justify-between bg-navy px-6 py-4">
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">{c.liveTitle}</h3>
                  <span className="flex items-center gap-1.5 rounded bg-[#d81f36] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-white" />
                    Live
                  </span>
                </div>
                <div className="grid gap-x-8 gap-y-3 bg-soft p-6 text-[15px] leading-relaxed text-ink md:grid-cols-2">
                  {c.live.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </section>
          ))}

          {/* Mobile + casino online */}
          <div className="grid gap-5 md:grid-cols-2">
            <section id="mobile" data-reveal="up" className="card p-7">
              <span className="font-display text-sm font-extrabold text-accent">07</span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-fg">Casino App and Mobile Access</h2>
              <Paras items={mobile} className="mt-4 text-[15px]" />
            </section>
            <section id="casino-online" data-reveal="up" className="card p-7">
              <span className="font-display text-sm font-extrabold text-accent">08</span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-fg">Casino Online</h2>
              <Paras items={casinoOnline} className="mt-4 text-[15px]" />
            </section>
          </div>

          {/* Evaluate — numbered timeline */}
          <section id="evaluate">
            <div data-reveal="up">
              <Heading no="09">How to Evaluate Online Casino Information</Heading>
              <Paras
                items={["Reliable research involves more than comparing descriptions or game lists. The following points can help readers assess the information they find."]}
                className="mt-5"
              />
            </div>
            <ol className="relative mt-6 space-y-5 border-l-2 border-brand/20 pl-8">
              {evaluate.map((s, i) => (
                <li key={s.name} data-reveal="up" className="relative">
                  <span className="absolute -left-[3.05rem] top-0 grid h-9 w-9 place-items-center rounded-full bg-brand font-display text-sm font-extrabold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                  <p className="font-display text-lg font-bold text-fg">
                    {i + 1}. {s.name}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Stake casino information */}
          <section id="stake-info" data-reveal="up">
            <Heading no="10">Stake Online Casino Information</Heading>
            <Paras items={stakeInfo} className="mt-5" />
            <div className="mt-5">
              <Note>
                This section provides context for brand-related searches; it does not confirm the availability or legality of a particular real-money gaming service in India.
              </Note>
            </div>
          </section>

          {/* Rules & requirements */}
          <section id="rules" data-reveal="up" className="rounded-2xl border border-line bg-soft p-6 sm:p-8">
            <Heading no="11">Online Casino Rules and Requirements</Heading>
            <Paras
              items={[
                'The phrase "online casino rules" can refer to the rules of an individual game, a platform\'s terms of service, account conditions or the laws applicable in a particular jurisdiction.',
                "These are different categories. Game rules explain how a result is determined, while platform terms describe the conditions associated with a service. Neither replaces the need to comply with applicable law.",
              ]}
              className="mt-5"
            />
            <p className="mt-5 font-semibold text-fg">When researching a casino-related service, readers should:</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {rulesChecks.map((r) => (
                <li key={r} className="flex items-start gap-3 rounded-lg bg-panel p-4 text-[15px] font-medium text-fg">
                  <Check />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Note>
                For India-specific questions, consult current official government sources and qualified legal guidance rather than relying solely on general website descriptions.
              </Note>
            </div>
          </section>

          {/* Responsible gaming */}
          <section id="responsible" data-reveal="up" className="rounded-2xl border-2 border-[#c8102e]/30 bg-[#c8102e]/10 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="rounded bg-[#c8102e] px-2 py-0.5 text-xs font-bold text-white">18+</span>
              <span className="font-display text-sm font-extrabold text-[#ff6b7a]">12</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg sm:text-4xl">Responsible Gaming and Financial Risks</h2>
            <Paras items={responsible} className="mt-5 text-fg/80" />
          </section>

          {/* FAQ */}
          <section id="faq">
            <div data-reveal="up">
              <Heading no="13">Frequently Asked Questions</Heading>
            </div>
            <div className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {faqs.map(([q, a], i) => (
                <details key={q} data-reveal="up" className="group bg-panel open:bg-soft">
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 font-semibold text-fg transition hover:text-accent">
                    <span className="font-display text-sm font-extrabold text-accent">Q{i + 1}</span>
                    <span className="flex-1">{q}</span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-accent transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="px-5 pb-5 pl-[3.6rem] text-[15px] leading-relaxed text-ink">{a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Final thoughts */}
          <section id="final" data-reveal="up">
            <Heading no="14">Final Thoughts</Heading>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-fg">
              Online casino information covers a range of subjects, from game rules and terminology to live dealer formats, mobile access and platform documentation. Roulette, blackjack and baccarat each work differently, making game-specific explanations more useful than general descriptions.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-ink">
              For Stake-related searches, verify brand claims through reliable sources and assess the applicable legal framework separately. Understanding the games, checking the available information and recognising financial risks are important parts of making informed decisions.
            </p>
          </section>
        </article>
      </div>

      {/* Explore the guide */}
      <section className="bg-navy">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div data-reveal="up" className="max-w-3xl">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">Explore the Online Casino Guide</h2>
            <p className="mt-3 leading-relaxed text-white/75">
              Learn more about casino game formats, rules, terminology and the differences between digital and live dealer games. Review reliable documentation and the legal requirements applicable to your location before relying on information about any online gaming service.
            </p>
          </div>
          <a data-reveal="up" href="#casino-games" className="shrink-0 rounded-md bg-brand px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110">
            Explore casino games →
          </a>
        </div>
      </section>
    </main>
  );
}
