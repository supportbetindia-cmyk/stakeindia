import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/lib/storage-url";
import { formatDate, getPublishedPosts } from "@/lib/posts/queries";

export const metadata: Metadata = {
  title: "Blog – Betting Guides, Tips & News | Stake India",
  description: "Read the Stake India blog for betting guides, tips and explainers on cricket, football, tennis, casino games, odds and responsible play.",
  alternates: { canonical: "/blog/" },
};

// Built once and cached; it refreshes when you save a post in the admin
export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <main className="flex-1">
      <section className="border-b border-line bg-navy">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink">
            <Link href="/" className="transition hover:text-accent">
              Home
            </Link>
            <span className="mx-2 text-ink/40" aria-hidden="true">
              /
            </span>
            <span className="text-fg">Blog</span>
          </nav>
          <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.03em] text-fg sm:text-6xl">Blog</h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink">
            Betting guides, tips and explainers on cricket, football, tennis, casino games, odds and responsible play.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        {posts.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-10 text-center text-ink">New articles are on the way. Check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <article key={p.slug} className="card card-hover flex flex-col overflow-hidden">
                <Link href={`/blog/${p.slug}/`} className="flex flex-1 flex-col">
                  {p.coverImage ? (
                    <Image
                      src={mediaUrl(p.coverImage)}
                      alt={p.coverAlt ?? ""}
                      width={800}
                      height={450}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      preload={i === 0} // the first card is usually the biggest thing on screen
                      className="aspect-video w-full object-cover"
                    />
                  ) : (
                    <div className="aspect-video w-full bg-panel" aria-hidden="true" />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    {p.publishedAt && (
                      <time dateTime={p.publishedAt.toISOString()} className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {formatDate(p.publishedAt)}
                      </time>
                    )}
                    <h2 className="mt-2 font-display text-xl font-bold leading-snug text-fg">{p.title}</h2>
                    {p.excerpt && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink">{p.excerpt}</p>}
                    <span className="mt-auto pt-4 text-sm font-semibold text-accent">Read article →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
