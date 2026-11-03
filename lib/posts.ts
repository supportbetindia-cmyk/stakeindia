import { and, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { cleanPostHtml } from "@/lib/html";

// Public blog data. "use cache" keeps each result until you save a post in the admin:
// the admin's Server Actions call updateTag("posts"), which throws these cached copies away.

const isPublished = eq(posts.status, "published");

// Every published post, newest first (blog list + sitemap). Only the columns those pages need.
export async function getPublishedPosts() {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  return db
    .select({
      slug: posts.slug,
      title: posts.title,
      excerpt: posts.excerpt,
      coverImage: posts.coverImage,
      coverAlt: posts.coverAlt,
      noIndex: posts.noIndex,
      publishedAt: posts.publishedAt,
      updatedAt: posts.updatedAt,
    })
    .from(posts)
    .where(isPublished)
    .orderBy(desc(posts.publishedAt));
}

// One published post by its slug, or null (drafts are never shown publicly)
export async function getPost(slug: string) {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  const [post] = await db
    .select()
    .from(posts)
    .where(and(isPublished, eq(posts.slug, slug)))
    .limit(1);
  // cleaned again on the way out too (it's also cleaned on save), in case anything ever writes to the table directly
  return post ? { ...post, content: cleanPostHtml(post.content) } : null;
}

// About 220 words per minute, at least 1 minute
export const readingMinutes = (html: string) =>
  Math.max(1, Math.round(html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length / 220));

export const formatDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
