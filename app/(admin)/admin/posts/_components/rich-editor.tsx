"use client";

// WordPress-style visual editor (Tiptap). Paste from Google Docs, Word or a web page and
// headings, bold/italic, lists, tables, links and quotes come through. Saves as HTML.

import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import { Placeholder } from "@tiptap/extensions";
import { type Editor, EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState } from "react";
import { uploadInlineImage } from "../actions";

const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/avif,image/gif";

// Runs on every paste, before Tiptap reads it: fix heading levels, drop images from other sites
function cleanPaste(html: string, onSkippedImages: (n: number) => void) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const rename = (el: Element, tag: string) => {
    const next = doc.createElement(tag);
    next.append(...el.childNodes); // move the children over (the parsed document is inert, nothing runs)
    el.replaceWith(next);
  };
  doc.querySelectorAll("h1").forEach((h) => rename(h, "h2")); // the post title is already the page's H1
  doc.querySelectorAll("h5, h6").forEach((h) => rename(h, "h4"));
  const foreign = [...doc.querySelectorAll("img")].filter((img) => !img.getAttribute("src")?.startsWith("/media/"));
  foreign.forEach((img) => img.remove());
  if (foreign.length) onSkippedImages(foreign.length);
  return doc.body.innerHTML;
}

export default function RichEditor({ initialHtml, onChange }: { initialHtml: string; onChange: (html: string) => void }) {
  const [notice, setNotice] = useState("");

  const editor = useEditor({
    immediatelyRender: false, // render in the browser only (avoids a server/browser mismatch)
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        // no target/rel here: the server adds them to links that go to other sites
        link: { openOnClick: false, autolink: true, HTMLAttributes: { target: null, rel: null } },
      }),
      TableKit.configure({ table: { resizable: false } }),
      Image,
      Placeholder.configure({ placeholder: "Start writing, or paste your article from Google Docs, Word or a website…" }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        class: "prose prose-invert max-w-none min-h-[28rem] px-5 py-4 focus:outline-none",
        "aria-label": "Post content",
      },
      transformPastedHTML: (html) =>
        cleanPaste(html, (n) => setNotice(`${n} pasted image${n > 1 ? "s were" : " was"} skipped. Add images with the 🖼 button so they're stored on your site.`)),
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  return (
    <div className="mt-1.5 rounded-lg border border-line bg-navy focus-within:border-brand">
      {editor && <Toolbar editor={editor} onNotice={setNotice} />}
      <EditorContent editor={editor} />
      {notice && (
        <p className="flex items-start justify-between gap-3 border-t border-line px-5 py-2.5 text-xs text-ink">
          {notice}
          <button type="button" onClick={() => setNotice("")} className="text-fg hover:text-white" aria-label="Dismiss">
            ✕
          </button>
        </p>
      )}
    </div>
  );
}

function Toolbar({ editor, onNotice }: { editor: Editor; onNotice: (text: string) => void }) {
  // Tiptap v3 doesn't re-render on every keystroke; this picks what the toolbar needs and updates when it changes
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("heading", { level: 2 }) ? "h2" : e.isActive("heading", { level: 3 }) ? "h3" : e.isActive("heading", { level: 4 }) ? "h4" : "p",
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      link: e.isActive("link"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      inTable: e.isActive("table"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });
  const [uploading, setUploading] = useState(false);
  const chain = () => editor.chain().focus();

  function setBlock(value: string) {
    if (value === "p") chain().setParagraph().run();
    else chain().toggleHeading({ level: Number(value.slice(1)) as 2 | 3 | 4 }).run();
  }

  function setLink() {
    const current = editor.getAttributes("link").href as string | undefined;
    const href = prompt("Link address (e.g. /soccer-betting/ or https://…). Leave empty to remove the link.", current ?? "");
    if (href === null) return; // cancelled
    if (href.trim() === "") chain().extendMarkRange("link").unsetLink().run();
    else chain().extendMarkRange("link").setLink({ href: href.trim() }).run();
  }

  async function addImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow choosing the same file again
    if (!file) return;
    setUploading(true);
    const body = new FormData();
    body.append("image", file);
    const { url, error } = await uploadInlineImage(body);
    setUploading(false);
    if (!url) return onNotice(error ?? "Upload failed.");
    const alt = prompt("Describe this image in a few words (alt text for Google and screen readers):") ?? "";
    chain().setImage({ src: url, alt: alt.trim() }).run();
  }

  return (
    <div className="sticky top-16 z-10 flex flex-wrap items-center gap-1 rounded-t-lg border-b border-line bg-soft px-2 py-1.5">
      <select
        value={s.block}
        onChange={(e) => setBlock(e.target.value)}
        aria-label="Text style"
        className="mr-1 rounded-md border border-line bg-navy px-2 py-1.5 text-xs font-semibold text-fg"
      >
        <option value="p">Paragraph</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
        <option value="h4">Heading 4</option>
      </select>
      <Btn label="Bold" active={s.bold} onClick={() => chain().toggleBold().run()}>
        <b>B</b>
      </Btn>
      <Btn label="Italic" active={s.italic} onClick={() => chain().toggleItalic().run()}>
        <i>I</i>
      </Btn>
      <Btn label="Underline" active={s.underline} onClick={() => chain().toggleUnderline().run()}>
        <u>U</u>
      </Btn>
      <Btn label="Strikethrough" active={s.strike} onClick={() => chain().toggleStrike().run()}>
        <s>S</s>
      </Btn>
      <Sep />
      <Btn label="Link" active={s.link} onClick={setLink}>
        🔗
      </Btn>
      <Btn label="Bullet list" active={s.bullet} onClick={() => chain().toggleBulletList().run()}>
        • List
      </Btn>
      <Btn label="Numbered list" active={s.ordered} onClick={() => chain().toggleOrderedList().run()}>
        1. List
      </Btn>
      <Btn label="Quote" active={s.quote} onClick={() => chain().toggleBlockquote().run()}>
        ❝
      </Btn>
      <Btn label="Divider line" onClick={() => chain().setHorizontalRule().run()}>
        ―
      </Btn>
      <Sep />
      <label title="Insert image" className="cursor-pointer rounded-md px-2 py-1.5 text-xs font-semibold text-fg hover:bg-panel">
        {uploading ? "Uploading…" : "🖼 Image"}
        <input type="file" accept={IMAGE_TYPES} onChange={addImage} disabled={uploading} className="sr-only" />
      </label>
      {s.inTable ? (
        <>
          <Btn label="Add row" onClick={() => chain().addRowAfter().run()}>
            + Row
          </Btn>
          <Btn label="Add column" onClick={() => chain().addColumnAfter().run()}>
            + Col
          </Btn>
          <Btn label="Delete row" onClick={() => chain().deleteRow().run()}>
            − Row
          </Btn>
          <Btn label="Delete column" onClick={() => chain().deleteColumn().run()}>
            − Col
          </Btn>
          <Btn label="Delete table" onClick={() => chain().deleteTable().run()}>
            ✕ Table
          </Btn>
        </>
      ) : (
        <Btn label="Insert table" onClick={() => chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>
          ▦ Table
        </Btn>
      )}
      <span className="ml-auto flex gap-1">
        <Btn label="Undo" disabled={!s.canUndo} onClick={() => chain().undo().run()}>
          ↶
        </Btn>
        <Btn label="Redo" disabled={!s.canRedo} onClick={() => chain().redo().run()}>
          ↷
        </Btn>
      </span>
    </div>
  );
}

function Btn({ label, active, disabled, onClick, children }: { label: string; active?: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button" // never submits the post form
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()} // keep the text selection while clicking
      onClick={onClick}
      className={`rounded-md px-2 py-1.5 text-xs font-semibold transition disabled:opacity-30 ${active ? "bg-brand text-white" : "text-fg hover:bg-panel"}`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />;
