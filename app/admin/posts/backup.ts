// Browser backup of the post form (localStorage), so a crash, closed tab, expired login or failed save
// never loses your writing. Only ever stored in your own browser; the server copy changes only when you click Save.

export type Backup = { savedAt: number; fields: Record<string, string> };

// One backup per post; "new" for the New post page
export const backupKey = (postId?: number | string) => `post-backup:${postId ?? "new"}`;

// Copies every text field of the form, plus the editor's HTML
export function writeBackup(key: string, form: HTMLFormElement, html: string) {
  const fields: Record<string, string> = {};
  for (const [name, value] of new FormData(form)) {
    if (typeof value === "string" && !name.startsWith("$")) fields[name] = value; // files and React's own "$…" fields are skipped
  }
  fields.content = html;
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), fields } satisfies Backup));
  } catch {
    // storage full or blocked (e.g. private mode): skip quietly, the leave-warning still protects you
  }
}

export function parseBackup(raw: string | null): Backup | null {
  try {
    const backup = raw ? JSON.parse(raw) : null;
    return typeof backup?.savedAt === "number" && backup.fields ? backup : null;
  } catch {
    return null; // damaged backup: ignore it
  }
}

export const clearBackup = (key: string) => localStorage.removeItem(key);

// lets React re-read the backup when another tab changes it
export function subscribeToStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
