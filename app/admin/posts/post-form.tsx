"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Post } from "@/db/schema";
import { mediaUrl } from "@/lib/storage-url";
import type { PostFormState } from "./actions";
import { type Backup, backupKey, clearBackup, parseBackup, subscribeToStorage, writeBackup } from "./backup";
import { type SeoInput, seoChecks } from "./seo";

// The editor only runs in the browser (it can't be pre-rendered on the server), so load it there.
// The placeholder keeps its space while it loads.
const RichEditor = dynamic(() => import("./rich-editor"), {
  ssr: false,
  loading: () => <div className="mt-1.5 min-h-[31rem] rounded-lg border border-line bg-navy" />,
});

type Props = {
  action: (state: PostFormState, formData: FormData) => Promise<PostFormState>;
  post?: Post; // given when editing, empty when creating
};

const field = "mt-1.5 w-full rounded-lg border border-line bg-navy px-4 py-2.5 text-fg placeholder:text-ink/50 focus:border-brand focus:outline-none";
const label = "block text-sm font-semibold text-fg";
const hint = "mt-1 block text-xs font-normal text-ink";
const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/avif,image/gif"; // cover image

// Reads the fields the SEO checklist needs straight from the form (the content comes from the editor instead)
function readSeo(form: HTMLFormElement, hadCover: boolean): Omit<SeoInput, "content"> {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "");
  const file = data.get("cover");
  return {
    title: text("title"),
    seoTitle: text("seoTitle"),
    slug: text("slug"),
    metaDescription: text("metaDescription"),
    focusKeyword: text("focusKeyword"),
    coverAlt: text("coverAlt"),
    hasCover: (file instanceof File && file.size > 0) || (hadCover && data.get("removeCover") !== "on"),
  };
}

// "12 / 60" that turns red when outside the good range
function Counter({ length, min, max }: { length: number; min: number; max: number }) {
  const good = length >= min && length <= max;
  return (
    <span className={`font-mono text-xs font-normal ${good ? "text-accent" : "text-[#ff6b7a]"}`}>
      {length} / {max}
    </span>
  );
}

// Outer part: offers to restore an unsaved browser backup, then shows the editor
export default function PostForm({ action, post }: Props) {
  const key = backupKey(post?.id);
  // read the backup from localStorage (browser only; the server sees "no backup")
  const raw = useSyncExternalStore(subscribeToStorage, () => localStorage.getItem(key), () => null);
  const [choice, setChoice] = useState<"ask" | "decided">("ask");
  const [restored, setRestored] = useState<Backup | null>(null);

  const backup = parseBackup(raw);
  // only offer it if it's newer than the saved post (otherwise the post was saved after it)
  const offer = choice === "ask" && backup && backup.savedAt > (post?.updatedAt.getTime() ?? 0);

  return (
    <>
      {offer && (
        <div role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-brand/60 bg-brand/10 p-4">
          <p className="text-sm text-fg">
            <span className="font-semibold">You have unsaved changes</span> from{" "}
            {new Date(backup.savedAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}, kept in this
            browser.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setRestored(backup);
                setChoice("decided");
              }}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Restore them
            </button>
            <button
              type="button"
              onClick={() => {
                clearBackup(key);
                setChoice("decided");
              }}
              className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-fg transition hover:border-brand"
            >
              Discard
            </button>
          </div>
        </div>
      )}
      {/* a new key after "Restore" rebuilds the editor so it starts from the restored text */}
      <PostEditor
        key={restored?.savedAt ?? "saved"}
        action={action}
        post={post}
        restored={restored?.fields}
        backupKey={key}
        onEdit={() => setChoice("decided")}
      />
    </>
  );
}

type EditorProps = Props & { restored?: Record<string, string>; backupKey: string; onEdit: () => void };

function PostEditor({ action, post, restored, backupKey: key, onEdit }: EditorProps) {
  const [state, formAction, pending] = useActionState(action, undefined);

  // Starting values, in order: what was typed before a failed save (state.values), a restored backup, the saved post.
  // (A chosen cover file can't be refilled by the browser; pick it again after an error.)
  const value = (name: keyof Post) => state?.values?.[name] ?? restored?.[name] ?? String(post?.[name] ?? "");
  const noIndex = state?.values ? state.values.noIndex === "on" : restored ? restored.noIndex === "on" : (post?.noIndex ?? false);

  // "dirty" = there are changes that aren't saved on the server yet (a restored backup counts as unsaved)
  const [dirty, setDirty] = useState(Boolean(restored));
  const markDirty = () => {
    setDirty(true);
    onEdit(); // once you start typing, stop offering an old backup
  };

  // The article as HTML, kept up to date by the editor and sent with the form in a hidden field
  const [html, setHtml] = useState(() => value("content"));

  // Live SEO checklist: re-read the form on every keystroke
  const form = useRef<HTMLFormElement>(null);
  const hadCover = Boolean(post?.coverImage);
  const [seo, setSeo] = useState<Omit<SeoInput, "content">>(() => ({
    title: value("title"),
    seoTitle: value("seoTitle"),
    slug: value("slug"),
    metaDescription: value("metaDescription"),
    focusKeyword: value("focusKeyword"),
    coverAlt: value("coverAlt"),
    hasCover: hadCover,
  }));
  const refreshSeo = () => form.current && setSeo(readSeo(form.current, hadCover));
  const checks = seoChecks({ ...seo, content: html });
  const passed = checks.filter((c) => c.ok).length;

  // Auto-backup: 1 second after you stop typing, copy the form into this browser
  useEffect(() => {
    if (!dirty) return;
    const timer = setTimeout(() => form.current && writeBackup(key, form.current, html), 1000);
    return () => clearTimeout(timer);
  }, [dirty, html, seo, key]); // seo changes on every keystroke in any field

  // Leave-warning: closing the tab, reloading, or clicking any link while there are unsaved changes
  useEffect(() => {
    if (!dirty || pending) return; // while saving, the page moves on by itself
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault(); // the browser shows its own "Leave site?" box
    const onLinkClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest("a[href]");
      if (link && link.getAttribute("target") !== "_blank" && !confirm("You have unsaved changes. Leave without saving?")) {
        e.preventDefault(); // runs before Next.js's own link handler, so the page doesn't change
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onLinkClick, true);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onLinkClick, true);
    };
  }, [dirty, pending]);

  return (
    <form
      ref={form}
      action={formAction}
      onInput={() => {
        refreshSeo();
        markDirty();
      }}
      className="space-y-6"
    >
      <label className={label}>
        Title
        <input name="title" required defaultValue={value("title")} className={field} />
      </label>

      <label className={label}>
        Slug
        <input name="slug" defaultValue={value("slug")} placeholder="leave empty to make it from the title" className={`${field} font-mono`} />
        <span className={hint}>The address of the post: /blog/your-slug/. Lowercase letters, numbers and dashes.</span>
      </label>

      {/* Cover image */}
      <fieldset className="rounded-xl border border-line p-5">
        <legend className="px-2 text-sm font-semibold text-fg">Cover image</legend>
        <div className="flex flex-wrap items-start gap-5">
          {post?.coverImage && (
            <div>
              <Image
                src={mediaUrl(post.coverImage)}
                alt={post.coverAlt ?? ""}
                width={240}
                height={135}
                className="aspect-video w-60 rounded-lg object-cover ring-1 ring-line"
              />
              <label className="mt-2 flex items-center gap-2 text-sm text-ink">
                <input type="checkbox" name="removeCover" className="accent-brand" /> Remove this image
              </label>
            </div>
          )}
          <div className="min-w-60 flex-1 space-y-4">
            <label className={label}>
              {post?.coverImage ? "Replace with a new image" : "Choose an image"}
              <input
                type="file"
                name="cover"
                accept={IMAGE_TYPES}
                className="mt-1.5 block w-full text-sm text-ink file:mr-4 file:rounded-lg file:border-0 file:bg-panel file:px-4 file:py-2 file:font-semibold file:text-fg hover:file:bg-line"
              />
              <span className={hint}>JPG, PNG, WebP, AVIF or GIF, up to 5 MB. Wide images (16:9) look best. Also used when the post is shared on social media.</span>
            </label>
            <label className={label}>
              Alt text
              <input name="coverAlt" defaultValue={value("coverAlt")} placeholder="e.g. Cricket fans watching an IPL match" className={field} />
              <span className={hint}>Describe the picture in a few words. Google and screen readers use it.</span>
            </label>
          </div>
        </div>
      </fieldset>

      <label className={label}>
        Excerpt
        <textarea name="excerpt" rows={2} defaultValue={value("excerpt")} className={field} />
        <span className={hint}>One or two sentences shown on the blog list.</span>
      </label>

      <div>
        <p className="text-sm font-semibold text-fg">Content</p>
        <RichEditor
          initialHtml={value("content")}
          onChange={(next) => {
            setHtml(next);
            markDirty();
          }}
        />
        <input type="hidden" name="content" value={html} />
        <span className={hint}>
          Paste from Google Docs, Word or a website: headings, lists, tables and links are kept. Use 🖼 Image to add pictures (pasted images
          from other sites are skipped).
        </span>
      </div>

      {/* SEO settings + live checklist */}
      <fieldset className="rounded-xl border border-line p-5">
        <legend className="px-2 text-sm font-semibold text-fg">SEO settings</legend>
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-5">
            <label className={label}>
              <span className="flex justify-between">
                SEO title <Counter length={(seo.seoTitle || seo.title).length} min={30} max={60} />
              </span>
              <input name="seoTitle" defaultValue={value("seoTitle")} placeholder="defaults to the title" className={field} />
              <span className={hint}>The blue headline in Google. Put the focus keyword near the start.</span>
            </label>

            <label className={label}>
              <span className="flex justify-between">
                Meta description <Counter length={seo.metaDescription.length} min={120} max={160} />
              </span>
              <textarea name="metaDescription" rows={3} defaultValue={value("metaDescription")} className={field} />
              <span className={hint}>The grey text under the headline in Google. Make people want to click.</span>
            </label>

            <label className={label}>
              Focus keyword
              <input name="focusKeyword" defaultValue={value("focusKeyword")} placeholder="e.g. ipl betting tips" className={field} />
              <span className={hint}>The main phrase people search for that this post should rank for. One per post.</span>
            </label>

            <label className={label}>
              Canonical URL <span className="font-normal text-ink">(advanced, usually leave empty)</span>
              <input name="canonicalUrl" type="url" defaultValue={value("canonicalUrl")} placeholder="https://…" className={`${field} font-mono`} />
              <span className={hint}>
                Empty = this post&apos;s own address (correct for almost every post). Fill in only if the article was first published on
                another site.
              </span>
            </label>

            <label className="flex items-start gap-3 rounded-lg bg-navy p-4 text-sm text-fg">
              <input type="checkbox" name="noIndex" defaultChecked={noIndex} className="mt-0.5 accent-brand" />
              <span>
                <span className="font-semibold">Hide from Google (noindex)</span>
                <span className={hint}>The post stays on your site, but search engines are asked not to list it.</span>
              </span>
            </label>
          </div>

          <div className="rounded-lg bg-navy p-4" aria-live="polite">
            <p className="flex items-center justify-between text-sm font-semibold text-fg">
              SEO checklist
              <span className={`font-mono ${passed === checks.length ? "text-accent" : "text-ink"}`}>
                {passed}/{checks.length}
              </span>
            </p>
            <ul className="mt-3 space-y-2">
              {checks.map((c) => (
                <li key={c.text} className={`flex gap-2 text-xs leading-snug ${c.ok ? "text-fg" : "text-ink"}`}>
                  <span className={c.ok ? "text-accent" : "text-[#ff6b7a]"} aria-hidden="true">
                    {c.ok ? "✓" : "✗"}
                  </span>
                  <span>
                    <span className="sr-only">{c.ok ? "Done: " : "To do: "}</span>
                    {c.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </fieldset>

      <label className={`${label} max-w-xs`}>
        Status
        <select name="status" defaultValue={value("status") || "draft"} className={field}>
          <option value="draft">Draft (hidden)</option>
          <option value="published">Published (live on the site)</option>
        </select>
      </label>

      {state?.error && (
        <p role="alert" className="rounded-lg bg-[#d81f36]/15 px-4 py-3 text-sm font-medium text-[#ff6b7a]">
          {state.error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Saving…" : post ? "Save changes" : "Create post"}
        </button>
        <Link href="/admin/" className="rounded-lg border border-line px-6 py-3 text-sm font-semibold text-fg transition hover:border-brand">
          Cancel
        </Link>
      </div>
    </form>
  );
}
