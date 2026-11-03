import { desc } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireAdmin } from "@/lib/auth/admin";
import { deletePost } from "./posts/actions";
import DeleteButton from "./posts/delete-button";
import SavedNotice from "./saved-notice";
import SignOutButton from "./sign-out-button";

// The page shell renders instantly; the part that reads your login cookie and the database waits inside <Suspense>.
// With Cache Components on, reading cookies outside <Suspense> would fail the build.
export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="text-ink">Loading…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

const date = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// ?saved=5 / ?deleted=5 come from the save and delete actions
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const user = await requireAdmin(); // signed out or not your email → redirected away
  const { saved, deleted } = await searchParams;

  // only the columns the table needs, newest edits first
  const list = await db
    .select({ id: posts.id, title: posts.title, slug: posts.slug, status: posts.status, updatedAt: posts.updatedAt })
    .from(posts)
    .orderBy(desc(posts.updatedAt));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-fg">Blog posts</h1>
          <p className="mt-1 text-sm text-ink">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/posts/new/" className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110">
            + New post
          </Link>
          <SignOutButton />
        </div>
      </div>

      <SavedNotice saved={one(saved)} deleted={one(deleted)} />

      {list.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line p-10 text-center text-ink">No posts yet. Create your first one.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-xs uppercase tracking-wider text-ink">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Last edited</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-soft">
              {list.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-fg">{p.title}</p>
                    <p className="font-mono text-xs text-ink">/blog/{p.slug}/</p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${p.status === "published" ? "bg-brand/20 text-accent" : "bg-panel text-ink"}`}
                    >
                      {p.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-ink">{date(p.updatedAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-4">
                      {p.status === "published" && (
                        <Link href={`/blog/${p.slug}/`} target="_blank" className="text-sm font-semibold text-ink transition hover:text-white">
                          View
                        </Link>
                      )}
                      <Link href={`/admin/posts/${p.id}/`} className="text-sm font-semibold text-accent transition hover:text-white">
                        Edit
                      </Link>
                      <DeleteButton action={deletePost.bind(null, p.id)} title={p.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
