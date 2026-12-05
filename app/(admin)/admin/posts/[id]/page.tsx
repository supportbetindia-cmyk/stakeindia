import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireAdmin } from "@/lib/auth/admin";
import { updatePost } from "../actions";
import PostForm from "../_components/post-form";

export default function EditPostPage({ params }: PageProps<"/admin/posts/[id]">) {
  return (
    <>
      <h1 className="mb-8 font-display text-3xl font-extrabold text-fg">Edit post</h1>
      <Suspense fallback={<p className="text-ink">Loading…</p>}>
        <EditPost params={params} />
      </Suspense>
    </>
  );
}

async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound(); // /admin/posts/abc/ → 404

  const [post] = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  if (!post) notFound();

  // bind fixes the post id into the action, so the form can't save over a different post
  return <PostForm action={updatePost.bind(null, post.id)} post={post} />;
}
