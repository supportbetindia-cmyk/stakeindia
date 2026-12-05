"use client";

import { useEffect } from "react";
import { backupKey, clearBackup } from "@/lib/posts/backup";

// Shown on the post list after a save or delete. The server only redirects here when the save really
// worked, so this is the safe moment to delete that post's browser backup.
export default function SavedNotice({ saved, deleted }: { saved?: string; deleted?: string }) {
  useEffect(() => {
    const id = saved ?? deleted;
    if (id) clearBackup(backupKey(id));
  }, [saved, deleted]);

  if (!saved && !deleted) return null;
  return (
    <p role="status" className="mt-6 rounded-lg bg-brand/15 px-4 py-3 text-sm font-semibold text-accent">
      {deleted ? "Post deleted." : "Saved ✓ Your post is stored."}
    </p>
  );
}
