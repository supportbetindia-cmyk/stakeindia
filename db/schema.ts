import { sql } from "drizzle-orm";
import { boolean, check, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// One row = one blog post.
export const posts = pgTable(
  "posts",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(), // 1, 2, 3… set by Postgres
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(), // the URL part: /blog/<slug>
    excerpt: text("excerpt"), // short summary for blog cards
    content: text("content").notNull(), // the article, in Markdown
    coverImage: text("cover_image"), // file key in the "stake" storage bucket, e.g. blog/<id>.webp
    coverAlt: text("cover_alt"), // describes the cover image for Google and screen readers
    status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
    seoTitle: text("seo_title"),
    metaDescription: text("meta_description"),
    focusKeyword: text("focus_keyword"), // the main search phrase this post targets (SEO checklist + structured data)
    canonicalUrl: text("canonical_url"), // only if the article first appeared on another site; empty = this post's own URL
    noIndex: boolean("no_index").notNull().default(false), // true = ask search engines not to show this post
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()), // Drizzle refreshes this on every update
  },
  (t) => [
    // the database itself refuses any status other than these two
    check("posts_status_check", sql`${t.status} in ('draft', 'published')`),
  ],
);

// TypeScript types for a post read from the database, and for a new post you insert
export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
