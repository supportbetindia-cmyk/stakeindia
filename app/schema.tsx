import type { Metadata } from "next";
import { SITE_URL, guides } from "./nav-links";

// JSON-LD structured data (schema.org). "<" is escaped so page text can't break out of the script tag.

const SITE_NAME = "Stake India Info";

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

// site-wide: WebSite + publisher, rendered once in the root layout
export function SiteSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            inLanguage: "en-IN",
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/stake-india-logo.png`,
          },
        ],
      }}
    />
  );
}

// per page: WebPage (from the page's SEO title/description) + breadcrumb + FAQPage (from the page's FAQ list)
export function PageSchema({ path, meta, faqs }: { path: string; meta: Metadata; faqs: string[][] }) {
  const url = SITE_URL + path;
  const label = guides.find(([, href]) => href === path)?.[0] ?? String(meta.title);
  const crumbs = [{ name: "Home", item: `${SITE_URL}/` }, ...(path === "/" ? [] : [{ name: label, item: url }])];

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: String(meta.title),
            description: meta.description,
            inLanguage: "en-IN",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            breadcrumb: { "@id": `${url}#breadcrumb` },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          },
        ],
      }}
    />
  );
}

// blog post: BlogPosting (headline, dates, image, keyword) + breadcrumb Home › Blog › Post
type PostForSchema = {
  slug: string;
  title: string;
  seoTitle: string | null;
  metaDescription: string | null;
  excerpt: string | null;
  focusKeyword: string | null;
  coverImage: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
};

export function BlogPostSchema({ post }: { post: PostForSchema }) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            mainEntityOfPage: url,
            headline: post.seoTitle || post.title,
            description: post.metaDescription || post.excerpt || undefined,
            ...(post.coverImage ? { image: `${SITE_URL}/media/${post.coverImage}` } : {}),
            datePublished: post.publishedAt?.toISOString(),
            dateModified: post.updatedAt.toISOString(),
            ...(post.focusKeyword ? { keywords: post.focusKeyword } : {}),
            inLanguage: "en-IN",
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      }}
    />
  );
}
