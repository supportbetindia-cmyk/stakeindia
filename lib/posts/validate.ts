// Pure helpers for the post form: no database and no Next.js, so they are easy to test on their own.

export const STATUSES = ["draft", "published"] as const;
export type Status = (typeof STATUSES)[number];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/; // my-first-post

// "IPL Betting: Guide 2026!" → "ipl-betting-guide-2026"
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // drop accents: é → e
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type PostInput = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  status: Status;
  seoTitle: string | null;
  metaDescription: string | null;
  coverAlt: string | null;
  focusKeyword: string | null;
  canonicalUrl: string | null;
  noIndex: boolean;
};

const isWebAddress = (v: string) => /^https?:\/\//.test(v) && URL.canParse(v);

// Reads and checks the submitted form. Always returns the typed values, so the form can refill itself on error.
export function readPostForm(formData: FormData): { data?: PostInput; error?: string; values: Record<string, string> } {
  const values: Record<string, string> = {};
  for (const [key, value] of formData) {
    if (!key.startsWith("$") && typeof value === "string") values[key] = value.trim(); // "$…" keys are React's own; files are skipped
  }

  const title = values.title ?? "";
  const content = values.content ?? "";
  const slug = values.slug || slugify(title);
  const status = values.status as Status;

  if (!title) return { error: "Title is required.", values };
  if (!content) return { error: "Content is required.", values };
  if (!SLUG.test(slug)) return { error: "Slug can only use lowercase letters, numbers and dashes, like my-first-post.", values };
  if (!STATUSES.includes(status)) return { error: "Status must be draft or published.", values };
  if (values.canonicalUrl && !isWebAddress(values.canonicalUrl)) {
    return { error: "Canonical URL must be a full web address starting with https://", values };
  }

  return {
    data: {
      title,
      slug,
      excerpt: values.excerpt || null,
      content,
      status,
      seoTitle: values.seoTitle || null,
      metaDescription: values.metaDescription || null,
      coverAlt: values.coverAlt || null,
      focusKeyword: values.focusKeyword || null,
      canonicalUrl: values.canonicalUrl || null,
      noIndex: values.noIndex === "on", // a ticked checkbox sends "on"; an unticked one sends nothing
    },
    values,
  };
}
