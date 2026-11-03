"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function SignOutButton() {
  const router = useRouter();

  async function signOut() {
    await authClient.signOut();
    router.push("/login/");
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-brand"
    >
      Sign out
    </button>
  );
}
