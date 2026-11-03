// The live SEO checklist in the post editor. Pure functions (no database, no React), so they're easy to test.
import { slugify } from "./validate";

export type SeoInput = {
  title: string;
  seoTitle: string;
  slug: string;
  metaDescription: string;
  content: string;
  focusKeyword: string;
  coverAlt: string;
  hasCover: boolean;
};

export type SeoCheck = { ok: boolean; text: string };

// HTML → plain words: remove tags, turn common entities back into characters
const plainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z#0-9]+;/gi, " ");

export function seoChecks(p: SeoInput): SeoCheck[] {
  const title = p.seoTitle || p.title; // Google shows the SEO title, or the title when it's empty
  const keyword = p.focusKeyword.trim().toLowerCase();
  const keywordSlug = slugify(keyword);
  const contains = (text: string) => keyword !== "" && text.toLowerCase().includes(keyword);

  const words = plainText(p.content).split(/\s+/).filter(Boolean);
  const slug = p.slug || slugify(p.title);

  const checks: SeoCheck[] = [
    { ok: title.length >= 30 && title.length <= 60, text: `SEO title is 30–60 characters (now ${title.length})` },
    {
      ok: p.metaDescription.length >= 120 && p.metaDescription.length <= 160,
      text: `Meta description is 120–160 characters (now ${p.metaDescription.length})`,
    },
    { ok: keyword !== "", text: "A focus keyword is set" },
    { ok: contains(title), text: "Focus keyword is in the SEO title" },
    { ok: keywordSlug !== "" && slug.includes(keywordSlug), text: "Focus keyword is in the slug" },
    { ok: contains(p.metaDescription), text: "Focus keyword is in the meta description" },
    { ok: contains(words.slice(0, 100).join(" ")), text: "Focus keyword is in the first 100 words" },
    { ok: words.length >= 300, text: `At least 300 words (now ${words.length})` },
    { ok: /<h2[\s>]/i.test(p.content), text: "Uses subheadings (Heading 2)" },
    { ok: /href="\/(?!media\/)/.test(p.content), text: "Links to another page on your site, e.g. /soccer-betting/" },
  ];
  if (/<img\s/i.test(p.content)) {
    // every <img> needs a non-empty alt="…"
    checks.push({ ok: !/<img(?![^>]*\balt="[^"]+")[^>]*>/i.test(p.content), text: "Every image in the article has alt text" });
  }
  if (p.hasCover) checks.push({ ok: p.coverAlt.trim() !== "", text: "Cover image has alt text" });
  return checks;
}
