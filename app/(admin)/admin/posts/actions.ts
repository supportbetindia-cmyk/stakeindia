"use server";

// Server Actions: functions that run on the server when a form is submitted.
// Anyone can call them directly, so each one checks requireAdmin() first.

import { eq, sql } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireAdmin } from "@/lib/auth/admin";
import { cleanPostHtml, isEmptyHtml } from "@/lib/html";
import { deleteImage, ImageError, mediaUrl, saveImage } from "@/lib/storage";
import { readPostForm } from "@/lib/posts/validate";

export type PostFormState = { error?: string; values?: Record<string, string> } | undefined;

// Turns a failed save into a message for the form
function saveError(e: unknown, values: Record<string, string>): PostFormState {
  if (e instanceof ImageError) return { error: e.message, values };
  const code = (e as { cause?: { code?: string } }).cause?.code;
  if (code === "23505") return { error: "That slug is already used by another post. Choose a different one.", values };
  console.error("Saving post failed:", e);
  return { error: "Could not save the post. Please try again.", values };
}

// Validates the form, then cleans the article HTML (pasted content can carry scripts and junk markup)
function readForm(formData: FormData) {
  const result = readPostForm(formData);
  if (result.data) {
    result.data.content = cleanPostHtml(result.data.content);
    if (isEmptyHtml(result.data.content)) return { error: "Content is required.", values: result.values };
  }
  return result;
}

// The chosen cover file, or null when the file input was left empty
function coverFile(formData: FormData) {
  const file = formData.get("cover");
  return file instanceof File && file.size > 0 ? file : null;
}

export async function createPost(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  await requireAdmin();
  const { data, error, values } = readForm(formData);
  if (!data) return { error, values };

  let coverImage: string | null = null;
  try {
    const file = coverFile(formData);
    if (file) coverImage = await saveImage(file);
    await db.insert(posts).values({ ...data, coverImage, publishedAt: data.status === "published" ? new Date() : null });
  } catch (e) {
    await deleteImage(coverImage); // the post wasn't saved, so don't keep its image
    return saveError(e, values);
  }
  updateTag("posts"); // the public blog (step 5) shows the change immediately
  redirect("/admin/?saved=new"); // the list page then clears this post's browser backup
}

// `id` is fixed in advance with updatePost.bind(null, id) on the edit page
export async function updatePost(id: number, _prev: PostFormState, formData: FormData): Promise<PostFormState> {
  await requireAdmin();
  const { data, error, values } = readForm(formData);
  if (!data) return { error, values };

  const [current] = await db.select({ coverImage: posts.coverImage }).from(posts).where(eq(posts.id, id)).limit(1);
  if (!current) return { error: "This post no longer exists.", values };

  let newCover: string | null = null;
  try {
    const file = coverFile(formData);
    if (file) newCover = await saveImage(file);
    const removeCover = formData.get("removeCover") === "on";

    await db
      .update(posts)
      .set({
        ...data,
        // new upload wins; "remove" clears it; otherwise keep the current cover
        coverImage: newCover ?? (removeCover ? null : current.coverImage),
        // keep the first publish date; clear it when moved back to draft
        publishedAt: data.status === "published" ? sql`coalesce(${posts.publishedAt}, now())` : null,
      })
      .where(eq(posts.id, id));

    if (newCover || removeCover) await deleteImage(current.coverImage); // old file is no longer used
  } catch (e) {
    await deleteImage(newCover);
    return saveError(e, values);
  }
  updateTag("posts");
  redirect(`/admin/?saved=${id}`);
}

export async function deletePost(id: number) {
  await requireAdmin();
  const [deleted] = await db.delete(posts).where(eq(posts.id, id)).returning({ coverImage: posts.coverImage });
  await deleteImage(deleted?.coverImage);
  updateTag("posts");
  redirect(`/admin/?deleted=${id}`);
}

// "Insert image" button in the editor: uploads one image and returns its address for the Markdown
// ponytail: images inside the article aren't tracked in the database, so removing one from the text
// (or deleting the post) leaves its file in storage. Track them in a table if storage cost ever matters.
export async function uploadInlineImage(formData: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image first." };
  try {
    return { url: mediaUrl(await saveImage(file)) };
  } catch (e) {
    if (e instanceof ImageError) return { error: e.message };
    console.error("Image upload failed:", e);
    return { error: "Upload failed. Please try again." };
  }
}
