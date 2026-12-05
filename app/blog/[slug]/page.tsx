import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/config/site";
import { BlogPostSchema } from "@/components/seo/schema";
import { formatDate, getPost, getPublishedPosts, readingMinutes } from "@/lib/posts/queries";
import { mediaUrl } from "@/lib/storage-url";

// Build every published post ahead of time. Posts published later are built on their first visit, then cached.
// Next.js 16 needs at least one entry here, so with no posts yet we give a placeholder (it simply shows the 404 page).
export async function generateStaticParams() {
  const slugs = (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: "no-posts-yet" }];
}

// <title>, description, canonical, robots and social-share tags, from the post's SEO settings
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Article not found | Stake India", robots: { index: false } };

  const title = post.seoTitle || post.title;
  const description = post.metaDescription || post.excerpt || undefined;
  const image = post.coverImage ? { url: mediaUrl(post.coverImage), alt: post.coverAlt ?? "" } : undefined;

  return {
    title,
    description,
    alternates: { canonical: post.canonicalUrl || `/blog/${post.slug}/` },
    robots: post.noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}/`,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description },
  };
}

// Look the post up BEFORE anything is sent, so a missing or draft post gets a real 404 status (not a "soft 404").
// That means this route waits for its data instead of streaming a placeholder first: instant = false says that's intended.
export const instant = false;

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const updated = post.publishedAt && post.updatedAt.getTime() - post.publishedAt.getTime() > 24 * 60 * 60 * 1000; // edited a day+ later
  const moreGuides = guides.filter(([, href]) => href.endsWith("-betting/") || href === "/online-casino/");

  return (
    <main className="flex-1">
      <BlogPostSchema post={post} />

      <header className="border-b border-line bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink">
            <Link href="/" className="transition hover:text-accent">
              Home
            </Link>
            <span className="mx-2 text-ink/40" aria-hidden="true">
              /
            </span>
            <Link href="/blog/" className="transition hover:text-accent">
              Blog
            </Link>
          </nav>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.025em] text-fg sm:text-5xl">{post.title}</h1>
          <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink">
            {post.publishedAt && (
              <span>
                Published <time dateTime={post.publishedAt.toISOString()}>{formatDate(post.publishedAt)}</time>
              </span>
            )}
            {updated && (
              <span>
                · Updated <time dateTime={post.updatedAt.toISOString()}>{formatDate(post.updatedAt)}</time>
              </span>
            )}
            <span>· {readingMinutes(post.content)} min read</span>
          </p>
        </div>
      </header>

      {post.coverImage && (
        <div className="mx-auto max-w-4xl px-6 pt-10">
          <Image
            src={mediaUrl(post.coverImage)}
            alt={post.coverAlt ?? ""}
            width={1600}
            height={900}
            sizes="(min-width: 1024px) 896px, 100vw"
            preload // the cover is the biggest thing on screen: load it first
            className="aspect-video w-full rounded-2xl object-cover ring-1 ring-line"
          />
        </div>
      )}

      {/* the article: HTML from the editor, cleaned on save and again when read (lib/posts.ts) */}
      <article
        className="prose prose-lg prose-invert mx-auto max-w-3xl px-6 py-10 prose-headings:font-display prose-headings:tracking-[-0.02em] prose-img:rounded-xl"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* internal links to the main guides: helps readers and SEO */}
      <aside className="border-t border-line bg-soft">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <h2 className="font-display text-xl font-bold text-fg">Explore our guides</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {moreGuides.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="block rounded-full border border-line px-4 py-2 text-sm font-semibold text-fg transition hover:border-brand hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </main>
  );
}
