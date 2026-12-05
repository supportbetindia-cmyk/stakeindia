import { type RefObject, useEffect, useSyncExternalStore } from "react";
import { parseBackup, subscribeToStorage, writeBackup } from "@/lib/posts/backup";

export function useSavedBackup(key: string) {
  const raw = useSyncExternalStore(subscribeToStorage, () => localStorage.getItem(key), () => null);
  return parseBackup(raw);
}


export function useAutoBackup({
  key,
  form,
  html,
  enabled,
  changed,
}: {
  key: string;
  form: RefObject<HTMLFormElement | null>;
  html: string;
  enabled: boolean;
  changed: unknown;
}) {
  useEffect(() => {
    if (!enabled) return;
    const timer = setTimeout(() => form.current && writeBackup(key, form.current, html), 1000);
    return () => clearTimeout(timer);
  }, [enabled, html, changed, key, form]);
}
