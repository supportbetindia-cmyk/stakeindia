import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { createPost } from "../actions";
import PostForm from "../_components/post-form";

export default function NewPostPage() {
  return (
    <>
      <h1 className="mb-8 font-display text-3xl font-extrabold text-fg">New post</h1>
      <Suspense fallback={<p className="text-ink">Loading…</p>}>
        <NewPost />
      </Suspense>
    </>
  );
}

async function NewPost() {
  await requireAdmin();
  return <PostForm action={createPost} />;
}
