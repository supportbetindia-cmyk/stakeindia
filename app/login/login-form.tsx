"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth/client";

const input =
  "mt-1.5 w-full rounded-lg border border-line bg-navy px-4 py-2.5 text-fg placeholder:text-ink/60 focus:border-brand focus:outline-none";

// Sign-in only. Sign-up is switched off in Neon, so no new accounts can be created.
export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    setBusy(true);
    setError("");
    try {
      const { error } = await authClient.signIn.email({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (error) throw new Error(error.message ?? "Something went wrong. Try again."); // in case one is returned instead
      router.push("/admin/");
    } catch (err) {
      // Neon's auth client THROWS errors like "Invalid email or password" instead of returning them
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false); // runs on success AND failure, so the button can never get stuck on "Please wait…"
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <label className="block text-sm font-semibold text-fg">
        Email
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className="block text-sm font-semibold text-fg">
        Password
        <input name="password" type="password" required autoComplete="current-password" className={input} />
      </label>

      {error && (
        <p role="alert" className="rounded-lg bg-[#d81f36]/15 px-4 py-2.5 text-sm font-medium text-[#ff6b7a]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-lg bg-brand py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
      >
        {busy ? "Please wait…" : "Sign in"}
      </button>
    </form>
  );
}
