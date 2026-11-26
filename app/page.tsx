import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroVisual from "./hero-visual";
import { Body, Check, Eyebrow, H2, n } from "./site-chrome";
import { metadata as siteMetadata } from "./layout";
import { PageSchema } from "./schema";

export const metadata: Metadata = { ...siteMetadata, alternates: { canonical: "/" } };

type Topic = { id: string; title: string; body: string[] };

const access: Topic[] = [
  {
    id: "website",
    title: "Stake India Website",
    body: [
      "The Stake India website is a common navigational search for people looking for information about the platform.",
      "Visitors may be interested in website access, account services, mobile compatibility, sportsbook information or sports-related features. Because search results can contain different types of websites, checking the exact domain before entering personal information is important.",
      "A familiar brand name does not always mean that every search result belongs to the same source. Users should check the website address, review available information and understand the relevant terms and regional requirements before proceeding.",
    ],
  },
  {
    id: "login",
    title: "Stake India Login & Sign In",
    body: [
      "For existing users, Stake India login and Stake India sign in are common searches connected with account access.",
      "Account-related pages should always be approached carefully. Users should avoid entering passwords, verification codes or other sensitive information on unfamiliar websites.",
      "Using a strong password, keeping login details private and being cautious with unexpected messages or links are simple ways to maintain better account security.",
    ],
  },
  {
    id: "app",
    title: "Stake India App & Mobile Experience",
    body: [
      "The Stake India app and Stake India mobile app are searches commonly associated with accessing Stake India from smartphones and other mobile devices.",
      "Mobile access may happen through a browser or through an application, depending on availability. For searches such as Stake India download, users should check the source of an application before installing it.",
      "Unknown APK files, third-party download pages and suspicious links can create unnecessary security and privacy risks. Application availability can also vary depending on operating systems, location and current platform policies.",
    ],
  },
  {
    id: "account",
    title: "Stake India Account & Registration",
    body: [
      "A Stake India account is another important area of search interest. People searching for Stake India registration may be looking for information about account creation, account access or account requirements.",
      "Before creating an account with any online betting service, it is important to understand the terms and conditions, privacy policy, age requirements and regional restrictions.",
      "Users should also consider how their personal information is collected, stored and used before submitting registration details.",
    ],
  },
];

const sports: Topic[] = [
  {
    id: "sportsbook",
    title: "Stake India Sportsbook",
    body: [
      "The term Stake India sportsbook is associated with searches around sports betting services.",
      "A sportsbook generally refers to an online environment where sports, competitions and different betting markets may be presented. The sports, markets and features available can differ depending on the platform and location.",
      "For anyone researching sportsbook services, understanding the terminology is only one part of the process. Current regional rules and legal requirements should also be considered.",
    ],
  },
  {
    id: "sports-betting",
    title: "Stake India Sports Betting",
    body: [
      "Stake India sports betting and Stake India online betting are broader search terms related to online sports betting.",
      "Sports betting can involve different sports, competitions and market types. The terminology and available features can vary between platforms, so users should check the information relevant to the service they are researching.",
      "Most importantly, online betting rules are not identical across all locations. Users should check the current laws and restrictions that apply to them rather than assuming that online availability means legal availability.",
    ],
  },
  {
    id: "live",
    title: "Stake India Live Betting",
    body: [
      "Stake India live betting is a search term associated with betting markets connected to sporting events while they are taking place.",
      "Live markets can change as an event progresses, and the features available may depend on the platform and location.",
      "Anyone researching live betting should understand the relevant terms, restrictions and legal requirements before participating.",
    ],
  },
  {
    id: "cricket",
    title: "Stake India Cricket Betting",
    body: [
      "Cricket is one of the most searched sports in India, making Stake India cricket betting a specific search phrase associated with sports betting.",
      "People may search for information related to cricket matches, tournaments, competitions and sports markets. The availability of particular services can vary depending on the platform and jurisdiction.",
      "It is important to remember that the availability of an online service does not itself determine whether participation is legally permitted in a particular location.",
    ],
  },
  {
    id: "football",
    title: "Stake India Football Betting",
    body: [
      "Stake India football betting is another search term connected with sports-related betting information.",
      "Football-related services may cover domestic and international competitions, depending on the platform and available markets.",
      "As with other sports betting searches, users should consider applicable age requirements, regional restrictions, terms and local regulations before participating.",
    ],
  },
];

const areas: [string, string[], string][] = [
  ["Website access", ["Website", "Login", "Sign in"], "#website"],
  ["Mobile access", ["App", "Mobile app", "Download"], "#app"],
  ["Account information", ["Account", "Registration"], "#account"],
  ["Sports-related services", ["Sportsbook", "Live", "Cricket", "Football"], "#sports"],
];

const checklist = [
  "Check the exact domain or source.",
  "Look for a secure connection.",
  "Avoid unfamiliar download links.",
  "Be cautious with third-party APK files.",
  "Review terms and privacy information.",
  "Never share passwords or verification codes.",
  "Check current regional restrictions.",
  "Verify application availability for your device.",
];

const faqs = [
  ["What is Stake India?", "Stake India is a commonly searched name associated with the Stake brand, including its website, mobile access, account services, sportsbook and sports-related betting information."],
  ["What is Stake India login?", "Stake India login refers to accessing an existing account. Users should only enter account credentials through a trusted and verified source."],
  ["What is Stake India sign in?", "Stake India sign in is another search phrase used by people looking for access to an existing Stake India account."],
  ["Is there a Stake India app?", "Stake India app and Stake India mobile app are searches related to mobile access. Users should verify the application's source and current availability before downloading anything."],
  ["What does Stake India download mean?", "Stake India download generally refers to searches for downloadable software or a mobile application. Users should avoid unknown download pages and unofficial APK files."],
  ["What is Stake India sportsbook?", "Stake India sportsbook is a search term associated with sports betting services and markets. Features and availability may vary according to platform and location."],
  ["What is Stake India sports betting?", "Stake India sports betting refers to searches related to sports betting services associated with the brand. Users should check the laws and restrictions applicable to their location."],
  ["What is Stake India online betting?", "Stake India online betting is a broader search term for online sports betting-related services. Availability and legal requirements depend on the user's jurisdiction."],
  ["What is Stake India live betting?", "Stake India live betting generally refers to betting markets connected with sporting events while they are taking place. Availability and rules may vary."],
  ["Is Stake India cricket betting available?", "Stake India cricket betting relates to searches for cricket-related betting services. Users should check current regional laws and restrictions before participating."],
  ["Is Stake India football betting available?", "Stake India football betting refers to searches for football-related betting services. Availability and legal requirements can vary depending on location."],
];

const legal = [
  "Current local laws and regulations",
  "Minimum age requirements",
  "Regional eligibility",
  "Licensing or regulatory information",
  "Terms and conditions",
  "Privacy policies",
  "Account and payment rules",
];

const side = (i: number) => (i % 2 ? "right" : "left");

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/" meta={metadata} faqs={faqs} />
      {/* Cricket campaign with electric blue and silver artwork. */}
      <section className="lux-hero cricket-hero" aria-labelledby="hero-title">
        <div className="lux-hero-inner mx-auto max-w-7xl px-6">
          <div className="lux-copy">
            <p className="lux-kicker lux-in">
              SPORTS <span>·</span> CASINO <span>·</span> LIVE <span>·</span> AND MORE
            </p>
            <h1 id="hero-title" className="lux-title lux-in font-display" style={{ animationDelay: "80ms" }}>
              STAKE INDIA,
              <br />
              <span>DECODED.</span>
            </h1>
            <p className="lux-desc lux-in" style={{ animationDelay: "160ms" }}>
              Your front-row guide to sports betting, live casino and premium games. Explore every angle.
            </p>
            <div className="lux-actions lux-in" style={{ animationDelay: "240ms" }}>
              <Link href="/online-sports-betting/" className="lux-btn lux-btn-primary">
                Explore Sports <span aria-hidden="true">→</span>
              </Link>
              <Link href="/online-casino/" className="lux-btn lux-btn-glass">
                Discover Casino <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="cricket-benefits">
              {[
                ["M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6", "Play Informed", "Clear, useful guides"],
                ["M13 2L4 14h7l-1 8 10-13h-7z", "Stay Ahead", "Explore the markets"],
                ["M3 7l4 4 5-7 5 7 4-4-3 13H6z", "Premium Games", "Discover your world"],
                ["M4 13v-2a8 8 0 0 1 16 0v2M4 12H2v7h4v-7zM20 12h2v7h-4v-7z", "Always Accessible", "Mobile-ready guides"],
              ].map(([path, title, detail]) => (
                <div className="cricket-benefit" key={title}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
                  <div><strong>{title}</strong><span>{detail}</span></div>
                </div>
              ))}
            </div>
          </div>
          <HeroVisual />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-9">
          <nav className="cricket-categories lux-in" style={{ animationDelay: "320ms" }} aria-label="Explore gaming guides">
            {/* Category portraits: 480px WebP files in public/categories/ (made from the -woman.png originals). */}
            {[
              ["Sports Betting", "Betting guides & markets", "/online-sports-betting/", "sports-betting", "Model in a black and blue cricket kit holding a cricket bat"],
              ["Live Casino", "Real dealers, real action", "/online-casino/#live-casino", "live-casino", "Live casino dealer in a black suit showing a hand of aces"],
              ["Slots", "Explore the reels", "/online-casino/#slot-games", "slots", "Model in a blue blazer presenting a 777 slot machine reel"],
              ["Table Games", "Discover the classics", "/online-casino/#casino-games", "table-games", "Croupier in a black waistcoat holding playing cards"],
              ["Instant Games", "Crash, Mines & more", "/online-casino/", "instant-games", "Gamer in a black and blue jacket holding a game controller"],
              ["Horse Racing", "Get closer to the action", "/horse-racing-betting/", "horse-racing", "Jockey in black and blue racing silks holding a riding crop"],
            ].map(([title, detail, href, art, alt]) => (
              <Link key={title} href={href} className="cricket-category">
                <span className="cricket-category-art" aria-hidden="true">
                  <Image src={`/categories/${art}-woman.webp`} alt={alt} fill sizes="(min-width: 1024px) 200px, 45vw" />
                </span>
                <span className="cricket-category-copy"><strong>{title}</strong><span>{detail}</span></span>
                <span className="cricket-category-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>

      </section>

      {/* Overview */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="left" className="lg:col-span-5">
            <Eyebrow>Overview</Eyebrow>
            <H2>
              Everything You Want to Know About <span className="text-accent">Stake India</span>
            </H2>
            <p className="mt-5 text-[17px] font-medium leading-relaxed text-fg">
              Searching for a sports platform online can lead to many different types of results. One person may be looking for the Stake India website, while another may want to understand the Stake India app, account access or sportsbook terminology.
            </p>
            <p className="mt-3 leading-relaxed text-ink">
              Stake India-related searches can broadly be grouped into four areas: website access, mobile access, account information and sports-related services.
            </p>
            <p className="mt-3 leading-relaxed text-ink">
              The goal here is to make those topics easier to understand in one place, with straightforward information about the terms people commonly search for.
            </p>
          </div>
          <div className="m-scroll grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {areas.map(([title, terms, href], i) => (
              <a key={href} href={href} data-reveal={side(i)} className="card card-hover p-6">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-brand/10 font-display text-sm font-extrabold text-accent">
                  {n(i)}
                </span>
                <p className="mt-4 font-display text-xl font-bold uppercase tracking-[-0.02em] text-fg">{title}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {terms.map((t) => (
                    <span key={t} className="rounded bg-soft px-2 py-1 text-xs font-medium text-ink">
                      Stake India {t.toLowerCase()}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Access — full-width feature rows */}
      <section id="access" className="mx-auto max-w-7xl px-6 py-12">
        <div data-reveal="left">
          <Eyebrow>Access &amp; Account</Eyebrow>
          <H2>
            Website, Login, App <span className="text-accent">&amp; Registration</span>
          </H2>
        </div>
        <div className="mt-8 border-t border-line">
          {access.map((t, i) => (
            <article key={t.id} id={t.id} className="group grid gap-5 border-b border-line py-8 lg:grid-cols-12 lg:gap-10">
              <div data-reveal="left" className="flex items-start gap-5 lg:col-span-4">
                <span aria-hidden="true" className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-accent/40 transition group-hover:text-accent">
                  {n(i)}
                </span>
                <h3 className="pt-1 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em] text-fg transition group-hover:text-accent">
                  {t.title}
                </h3>
              </div>
              <div data-reveal="right" className="lg:col-span-8">
                <p className="text-[17px] font-medium leading-relaxed text-fg">{t.body[0]}</p>
                <div className="mt-3 grid gap-x-8 gap-y-3 text-[15px] leading-relaxed text-ink md:grid-cols-2">
                  {t.body.slice(1).map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sports */}
      <section id="sports" className="bg-soft">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div data-reveal="left">
            <Eyebrow>Sports</Eyebrow>
            <H2>
              Sportsbook, Live, Cricket <span className="text-accent">&amp; Football</span>
            </H2>
          </div>
          <div className="m-scroll mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sports.map((t, i) => (
              <article key={t.id} id={t.id} data-reveal={side(i)} className="card card-hover flex flex-col p-7">
                <span className="font-display text-sm font-extrabold text-accent">{n(i)}</span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em] text-fg">{t.title}</h3>
                <div className="my-4 h-0.5 w-10 bg-brand" />
                <Body body={t.body} className="text-[15px]" />
              </article>
            ))}
            <div data-reveal="right" className="flex flex-col justify-between rounded-[10px] bg-navy p-7 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9cbcff]">Before participating</p>
                <p className="mt-3 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em]">
                  Online availability does not mean legal availability.
                </p>
              </div>
              <a href="#safety" className="mt-6 inline-flex w-fit rounded-md bg-brand px-5 py-2.5 text-sm font-semibold transition hover:brightness-110">
                Safety checklist →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="left" className="lg:col-span-5">
          <Eyebrow>Search Landscape</Eyebrow>
          <H2>
            Why Stake India Searches Cover <span className="text-accent">So Many Topics</span>
          </H2>
        </div>
        <div data-reveal="right" className="lg:col-span-7">
          <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-fg">
            One reason the Stake India search landscape is broad is that people arrive with different questions.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <p className="card p-6 text-[15px] leading-relaxed text-ink">
              Someone searching Stake India website may simply be looking for the platform. Another person searching Stake India login may already have an account. A mobile user may search for Stake India app or Stake India download, while sports fans may search for cricket, football, sportsbook or live betting information.
            </p>
            <p className="card border-l-4 border-l-brand p-6 text-[15px] leading-relaxed text-ink">
              These searches may look different, but they all point toward the same need: finding relevant information quickly and understanding what each service or term means.
            </p>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section id="safety" className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="left" className="lg:col-span-5">
            <Eyebrow>Safety</Eyebrow>
            <H2>
              Before Using a <span className="text-accent">Website or App</span>
            </H2>
            <p className="mt-5 leading-relaxed text-ink">
              When searching for Stake India online, users may encounter multiple websites, applications and download pages. Before entering account information or installing an application, it is sensible to:
            </p>
            <p className="mt-4 rounded-md border-l-4 border-brand bg-panel px-4 py-3 text-sm font-medium text-fg">
              Taking a few moments to check the source can help reduce avoidable security and privacy risks.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {checklist.map((c, i) => (
              <li key={c} data-reveal={side(i)} className="card flex items-start gap-3 p-4 text-[15px] font-medium text-fg">
                <Check />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="left" className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>FAQ</Eyebrow>
            <H2>
              Frequently Asked Questions About <span className="text-accent">Stake India</span>
            </H2>
          </div>
        </div>
        <div className="space-y-2 lg:col-span-8">
          {faqs.map(([q, a], i) => (
            <details key={q} data-reveal={side(i)} className="group card open:border-brand/50">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 font-semibold text-fg transition hover:text-accent">
                {q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-soft text-lg leading-none text-accent transition group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Explore */}
      <section id="explore" className="bg-brand">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div data-reveal="left">
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.035em] text-white sm:text-5xl">Explore Stake India</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-white">
              Looking for more information about Stake India? Explore the different sections of our website to understand the platform, account-related topics, mobile access and sports-related information.
            </p>
          </div>
          <a data-reveal="right" href="#access" className="shrink-0 rounded-md bg-white px-7 py-3.5 text-sm font-bold text-[#1d4ed8] transition hover:bg-[#e6edff]">
            Explore Stake India →
          </a>
        </div>
      </section>

      {/* Legal & responsible use */}
      <section className="bg-navy text-white/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="left" className="lg:col-span-5">
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-white">Legal &amp; Responsible Use</h2>
            <p className="mt-3 text-sm leading-relaxed">
              Online betting regulations can change and may differ between countries, states and jurisdictions. Being able to access a website online does not necessarily mean that its services are legally available everywhere.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Users should also understand the financial risks associated with gambling and use responsible-gambling practices.
            </p>
          </div>
          <div data-reveal="right" className="lg:col-span-6 lg:col-start-7">
            <p className="text-sm font-semibold text-white">Before using an online betting service, users should verify:</p>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              {legal.map((l) => (
                <li key={l} className="rounded-md border border-white/10 px-4 py-3">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
