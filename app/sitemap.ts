import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts/queries";
import { SITE_URL, guides } from "@/config/site";

// Every page in the site menu, plus every published blog post that isn't hidden from Google.
// Cached like the blog itself, so it updates when you save a post.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = guides.map(([, href]) => ({
    url: SITE_URL + href,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));

  const blogPosts: MetadataRoute.Sitemap = (await getPublishedPosts())
    .filter((p) => !p.noIndex)
    .map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.updatedAt, changeFrequency: "weekly", priority: 0.7 }));

  return [...pages, ...blogPosts];
}
