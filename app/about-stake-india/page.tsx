import type { Metadata } from "next";
import Link from "next/link";
import { Check, Eyebrow, H2, n } from "../site-chrome";
import { PageSchema } from "../schema";

export const metadata: Metadata = {
  title: "About Stake India – Platform, Services & Information",
  description:
    "Learn about Stake India, its platform, services, features and user information, with details on availability, requirements and responsible use.",
  alternates: { canonical: "/about-stake-india/" },
};

type Topic = { id: string; title: string; body: string[] };

const rows: Topic[] = [
  {
    id: "platform",
    title: "Understanding the Stake India Platform",
    body: [
      "An online platform can include different sections, services and features, and understanding how they fit together can sometimes take time.",
      "Our Stake India platform information is organised around the topics people may want to understand when researching the platform.",
      "From general platform details to individual services and features, we aim to present information in a straightforward format that is easy to follow.",
    ],
  },
  {
    id: "services",
    title: "Stake India Services & Features",
    body: [
      "The platform includes different services and features that may be relevant to users depending on their location, eligibility and current platform availability.",
      "Our Stake India services and Stake India features sections are designed to explain these areas clearly and provide useful context.",
      "Because platform services and features can change, availability should always be checked against the latest information and applicable terms.",
    ],
  },
  {
    id: "better-way",
    title: "A Better Way to Understand the Platform",
    body: [
      "We believe a good online experience starts with clear information.",
      "That is why our content focuses on explaining the platform in a simple way rather than filling pages with unnecessary terminology.",
      "Our Stake India user information is written from a visitor's perspective, helping people understand the subjects they are researching without making the process unnecessarily complicated.",
    ],
  },
  {
    id: "brand",
    title: "About the Stake India Brand",
    body: [
      "Stake India is the central brand covered throughout this website.",
      "Our Stake India brand information focuses on the platform, its services and its features, giving visitors a broader understanding of what they are researching.",
      "For someone discovering the brand for the first time, an overview can be useful. For someone already familiar with the platform, individual sections can provide additional context.",
    ],
  },
];

const learn = [
  "The Stake India platform",
  "Available services and features",
  "General platform information",
  "User-focused information",
  "Important terminology",
  "Availability and eligibility considerations",
  "Responsible use and relevant risks",
];

const steps = ["Understand the subject.", "Organise the information.", "Explain it clearly."];

const infoCards: Topic[] = [
  {
    id: "why-exists",
    title: "Why This Website Exists",
    body: [
      "We created this website around a simple idea: useful information should be easy to understand.",
      "When people search for information about a platform, they can have very different questions. Some may want a general introduction, while others may be researching a particular service or feature.",
      "Rather than treating every visitor the same, we organise information around different subjects so people can find the context that is relevant to them.",
      "Our Stake India information guide is built with that purpose in mind.",
    ],
  },
  {
    id: "current",
    title: "Keeping Information Current",
    body: [
      "Online platforms can change over time.",
      "Services may be updated, features may change, and availability can depend on location, applicable regulations and current platform conditions.",
      "For this reason, information on this website should be considered alongside the latest available details and applicable terms.",
      "We aim to keep our Stake India service information clear and useful while recognising that some details may change.",
    ],
  },
];

const important: Topic[] = [
  {
    id: "availability",
    title: "Availability & Requirements",
    body: [
      "Access to online services can depend on several factors, including location, age, eligibility and applicable laws or regulations.",
      "Users should determine whether the relevant services are legally available to them and review the requirements that apply to their location.",
      "Where a service is restricted by local law or regulation, those requirements take precedence.",
    ],
  },
  {
    id: "responsible-use",
    title: "Responsible Use",
    body: [
      "Some services discussed on this website can involve financial risk.",
      "Users should understand the nature of any service they choose to use, consider the applicable requirements and avoid treating gambling as a guaranteed way to make money.",
      "Gambling can result in financial loss, and users should only participate where they are legally permitted and meet the applicable age and eligibility requirements.",
    ],
  },
];

const faqs = [
  ["What is Stake India?", "Stake India is the central brand and platform covered throughout this website. This site provides information about its platform, services, features and related topics."],
  ["What can I find on this website?", "You can find a Stake India overview, platform information, service-related information, feature explanations and general user-focused content."],
  ["What is the purpose of this Stake India information guide?", "The purpose is to bring relevant information together and make it easier for visitors to understand the platform and the topics associated with it."],
  ["Can Stake India services change?", "Yes. Online services and features can change over time. Availability may also depend on location, applicable regulations and current platform conditions."],
  ["Does availability depend on location?", "Availability of online services can vary according to location and applicable laws or regulations. Users should check the requirements that apply to them."],
  ["Is online betting risk-free?", "No. Gambling and betting can involve financial loss. There are no guaranteed outcomes, and users should understand the risks before participating."],
];

const onThisPage = [
  ["The platform", "#platform"],
  ["Services & features", "#services"],
  ["What you can learn", "#learn"],
  ["Our approach", "#approach"],
  ["Availability & requirements", "#availability"],
  ["Responsible use", "#responsible-use"],
  ["FAQ", "#faq"],
];

const side = (i: number) => (i % 2 ? "right" : "left");

export default function AboutPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageSchema path="/about-stake-india/" meta={metadata} faqs={faqs} />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="relative mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rise text-xs font-medium text-ink">
              <Link href="/" className="transition hover:text-accent">
                Home
              </Link>
              <span className="mx-2 text-ink/50">/</span>
              <span className="text-fg">About Us</span>
            </nav>
            <div className="rise mt-5" style={{ animationDelay: "60ms" }}>
              <Eyebrow>About Us</Eyebrow>
            </div>
            <h1
              className="rise mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-fg sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              About <span className="text-accent">Stake India</span>
            </h1>
            <p className="rise mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-fg" style={{ animationDelay: "180ms" }}>
              Welcome to Stake India.
            </p>
            <p className="rise mt-3 text-[17px] leading-relaxed text-ink" style={{ animationDelay: "220ms" }}>
              Stake India is an online platform that brings different services and features together in one place. This website provides clear Stake India information for people who want to understand the platform, its services, features and overall user experience.
            </p>
            <p className="rise mt-3 text-[15px] leading-relaxed text-ink/85" style={{ animationDelay: "260ms" }}>
              The purpose of this website is to make information easier to find and easier to understand. Instead of having to look through different sources, visitors can use this site to get a broader Stake India overview and learn about the different areas associated with the platform.
            </p>
          </div>

          {/* On this page */}
          <div className="rise lg:col-span-5" style={{ animationDelay: "200ms" }}>
            <div className="card p-6 shadow-lg shadow-navy/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">On this page</p>
              <ul className="mt-3 border-t border-line">
                {onThisPage.map(([label, href], i) => (
                  <li key={href}>
                    <a href={href} className="group flex items-center gap-4 border-b border-line py-3 transition">
                      <span className="font-display text-sm font-extrabold text-ink transition group-hover:text-accent">{n(i)}</span>
                      <span className="flex-1 text-[15px] font-semibold text-fg transition group-hover:text-accent">{label}</span>
                      <span className="text-ink/40 transition group-hover:translate-x-1 group-hover:text-accent">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Platform, services, approach, brand — full-width rows */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="border-t border-line">
          {rows.map((t, i) => (
            <article key={t.id} id={t.id} className="group grid gap-5 border-b border-line py-8 lg:grid-cols-12 lg:gap-10">
              <div data-reveal="left" className="flex items-start gap-5 lg:col-span-4">
                <span aria-hidden="true" className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-accent/40 transition group-hover:text-accent">
                  {n(i)}
                </span>
                <h2 className="pt-1 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em] text-fg transition group-hover:text-accent">
                  {t.title}
                </h2>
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

      {/* What you can learn */}
      <section id="learn" className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="left" className="lg:col-span-5">
            <Eyebrow>Inside this guide</Eyebrow>
            <H2>
              What You Can <span className="text-accent">Learn Here</span>
            </H2>
            <p className="mt-5 text-[17px] font-medium leading-relaxed text-fg">
              This website is organised to make different areas of Stake India easier to understand.
            </p>
            <p className="mt-3 leading-relaxed text-ink">Visitors can find information covering:</p>
            <p className="mt-4 rounded-md border-l-4 border-brand bg-panel px-4 py-3 text-sm font-medium text-fg">
              The exact availability of services and features may vary, so visitors should always consider current platform information and applicable requirements.
            </p>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
            {learn.map((item, i) => (
              <li key={item} data-reveal={side(i)} className="card flex items-start gap-3 p-4 text-[15px] font-medium text-fg">
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div data-reveal="left" className="lg:col-span-6">
            <Eyebrow>Our Approach</Eyebrow>
            <H2>
              Designed Around <span className="text-accent">Clear Information</span>
            </H2>
          </div>
          <div data-reveal="right" className="lg:col-span-6">
            <p className="text-[17px] leading-relaxed text-ink">
              A platform with multiple sections can sometimes feel difficult to navigate when information is presented without context.
            </p>
            <p className="mt-3 font-semibold text-fg">Our approach is straightforward:</p>
          </div>
        </div>
        <ol className="m-scroll mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step} data-reveal={side(i)} className="card card-hover relative overflow-hidden p-7">
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em] text-accent/[0.07]">
                {n(i)}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-md bg-brand font-display text-sm font-extrabold text-white">{n(i)}</span>
              <p className="relative mt-5 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em] text-fg">{step}</p>
            </li>
          ))}
        </ol>
        <p data-reveal="left" className="mt-6 max-w-3xl leading-relaxed text-ink">
          We want visitors to be able to move from a general Stake India platform overview to more specific information without feeling lost along the way.
        </p>
      </section>

      {/* Why this site exists + keeping current */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-12 md:grid-cols-2">
          {infoCards.map((t, i) => (
            <article key={t.id} id={t.id} data-reveal={side(i)} className="card p-7">
              <span className="font-display text-sm font-extrabold text-accent">{n(i)}</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight tracking-[-0.03em] text-fg">{t.title}</h2>
              <div className="my-4 h-0.5 w-10 bg-brand" />
              <p className="text-[17px] font-medium leading-relaxed text-fg">{t.body[0]}</p>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink">
                {t.body.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Availability + responsible use */}
      <section className="bg-navy text-white/75">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2">
          {important.map((t, i) => (
            <article key={t.id} id={t.id} data-reveal={side(i)}>
              <div className="flex items-center gap-3">
                <span className="rounded border border-white/30 px-2 py-0.5 text-xs font-semibold text-white">{i ? "18+" : n(i)}</span>
                <h2 className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-white">{t.title}</h2>
              </div>
              <div className="mt-5 space-y-3 leading-relaxed">
                {t.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why information matters */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
        <div data-reveal="left" className="lg:col-span-5">
          <Eyebrow>Clarity</Eyebrow>
          <H2>
            Why Stake India Information <span className="text-accent">Matters</span>
          </H2>
        </div>
        <div data-reveal="right" className="lg:col-span-7">
          <p className="text-[17px] leading-relaxed text-ink">
            Having access to clear information can make it easier to understand an online platform before making a decision.
          </p>
          <p className="mt-5 border-l-4 border-brand pl-5 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-fg">
            Our focus is not simply on providing more content. It is about providing information that has context and is easy to follow.
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-ink">
            That is why our Stake India user guide, platform information and service-related content are organised around practical topics rather than unnecessary repetition.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-soft">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12">
          <div data-reveal="left" className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Eyebrow>FAQ</Eyebrow>
              <H2>
                Frequently Asked <span className="text-accent">Questions</span>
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
        </div>
      </section>

      {/* Our goal */}
      <section id="goal" className="mx-auto max-w-4xl px-6 py-14 text-center">
        <div data-reveal="left">
          <H2>
            Our <span className="text-accent">Goal</span>
          </H2>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-ink">Our goal is simple:</p>
          <p className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-fg sm:text-4xl">
            Make Stake India information easier to find, easier to understand and{" "}
            <span className="text-accent">easier to navigate.</span>
          </p>
        </div>
        <div data-reveal="right" className="mt-6 space-y-3 leading-relaxed text-ink">
          <p>
            From the platform overview to information about its services, features and user experience, we want every section of this website to provide useful context without unnecessary complexity.
          </p>
          <p>We believe that better information starts with clarity and that is what we aim to provide.</p>
        </div>
      </section>

      {/* Find the information you need */}
      <section className="bg-brand">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div data-reveal="left" className="max-w-3xl">
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.035em] text-white sm:text-5xl">Find the Information You Need</h2>
            <p className="mt-3 text-lg font-semibold text-white">Looking for a specific part of Stake India?</p>
            <p className="mt-2 leading-relaxed text-white">
              Start with the topic that matches what you want to understand. You can browse our platform information, explore service and feature details, or read the relevant guides and FAQs to find the context you need.
            </p>
            <p className="mt-2 leading-relaxed text-white">
              Take your time to review the information that matters to you, and make sure you understand the applicable terms, requirements, availability and potential risks before making any decision.
            </p>
          </div>
          <Link
            data-reveal="right"
            href="/"
            className="shrink-0 rounded-md bg-white px-7 py-3.5 text-sm font-bold text-[#1d4ed8] transition hover:bg-[#e6edff]"
          >
            Explore Stake India Information →
          </Link>
        </div>
      </section>
    </main>
  );
}
